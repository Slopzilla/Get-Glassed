#!/usr/bin/env node
'use strict';

/*
 * Build the release ZIP using only Node's standard library.
 *
 *   node scripts/package-release.cjs
 *   node scripts/package-release.cjs --out artifacts/custom.zip
 *
 * The archive contains the same installable payload as previous releases plus
 * every relative image/file referenced by README.md. All docs/screenshots/v2
 * gallery assets are included, so the README images resolve inside the ZIP.
 *
 * Output is deterministic: entries are sorted, timestamps are fixed, and file
 * contents come only from the repository (no generated/host-specific data).
 */

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const ARCHIVE_ROOT = 'Get-Glassed';
const FIXED_DATE = new Date(Date.UTC(2026, 11, 20, 0, 0, 0));

// The prior release payload. Directories are included recursively.
const ROOT_FILES = [
  '.gitignore',
  'CHANGELOG.md',
  'LICENSE',
  'README.md',
  'client.js',
  'cordis.patch.yml',
  'icon.svg',
  'index.js',
  'package.json',
];
const ROOT_DIRS = ['assets', 'locale', 'scripts', 'src', 'tests'];
// README's Gallery uses these relative images. Referenced files are also
// discovered from README below, so new relative assets cannot be forgotten.
const EXTRA_DIRS = ['docs/screenshots/v2'];
const SKIP_NAMES = new Set(['.DS_Store', 'Thumbs.db']);

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  const year = date.getUTCFullYear();
  if (year < 1980 || year > 2107) throw new Error(`ZIP timestamp year out of range: ${year}`);
  const time = (date.getUTCHours() << 11) | (date.getUTCMinutes() << 5) | Math.floor(date.getUTCSeconds() / 2);
  const day = ((year - 1980) << 9) | ((date.getUTCMonth() + 1) << 5) | date.getUTCDate();
  return { time, day };
}

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function safeRelative(value, label) {
  const cleaned = String(value).replace(/\\/g, '/').replace(/^\.\//, '');
  const normalized = path.posix.normalize(cleaned);
  if (!normalized || normalized === '.' || normalized === '..' || normalized.startsWith('../') || normalized.startsWith('/')) {
    throw new Error(`Unsafe ${label} path: ${value}`);
  }
  return normalized.replace(/\/+$/, '');
}

function readmeLocalReferences(text) {
  const refs = new Set();
  const patterns = [
    /<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi,
    /!\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g,
    /\[[^\]]+\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      let ref = match[1].trim().replace(/^<|>$/g, '');
      if (!ref || ref.startsWith('#') || ref.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(ref)) continue;
      ref = ref.split('#')[0].split('?')[0];
      try { ref = decodeURIComponent(ref); } catch (_) { /* keep literal */ }
      refs.add(safeRelative(ref, 'README reference'));
    }
  }
  return [...refs].sort();
}

function collectEntries(root) {
  const entries = new Map();

  function addDirectory(rel) {
    const normalized = rel === '' ? '' : safeRelative(rel, 'directory');
    if (entries.has(normalized)) return;
    const absolute = normalized === '' ? root : path.join(root, normalized);
    const stat = fs.lstatSync(absolute);
    if (!stat.isDirectory()) throw new Error(`Expected directory: ${normalized}`);
    entries.set(normalized, { rel: normalized, type: 'dir' });
    // The archive root is only a folder entry. Payload directories are
    // allow-listed explicitly below; never walk the whole working tree.
    if (normalized === '') return;
    const children = fs.readdirSync(absolute, { withFileTypes: true })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const child of children) {
      // Test/tool runs may create hidden scratch files and temp folders beside
      // source files. They are never payload; root dotfiles are allow-listed.
      if (SKIP_NAMES.has(child.name) || child.name.startsWith('.')) continue;
      const childRel = normalized ? `${normalized}/${child.name}` : child.name;
      if (child.isSymbolicLink()) throw new Error(`Refusing to package symbolic link: ${childRel}`);
      if (child.isDirectory()) addDirectory(childRel);
      else if (child.isFile()) addFile(childRel);
      else throw new Error(`Unsupported filesystem entry: ${childRel}`);
    }
  }

  function addFile(rel, required = true) {
    const normalized = safeRelative(rel, 'file');
    if (entries.has(normalized)) return;
    const absolute = path.join(root, normalized);
    if (!fs.existsSync(absolute)) {
      if (required) throw new Error(`Required payload file is missing: ${normalized}`);
      return;
    }
    const stat = fs.lstatSync(absolute);
    if (stat.isSymbolicLink() || !stat.isFile()) throw new Error(`Expected regular file: ${normalized}`);
    entries.set(normalized, { rel: normalized, type: 'file' });
  }

  addDirectory('');
  for (const rel of ROOT_FILES) addFile(rel);
  for (const rel of ROOT_DIRS) addDirectory(rel);
  for (const rel of EXTRA_DIRS) addDirectory(rel);

  // Discover and include every local file the README points at. This keeps the
  // relative Gallery images and ordinary docs links valid inside the ZIP.
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const references = readmeLocalReferences(readme);
  for (const ref of references) {
    const absolute = path.join(root, ref);
    if (!fs.existsSync(absolute)) throw new Error(`README references a missing relative path: ${ref}`);
    const stat = fs.statSync(absolute);
    if (stat.isDirectory()) {
      if (!entries.has(ref) && !ROOT_DIRS.includes(ref)) addDirectory(ref);
    } else if (stat.isFile()) {
      if (!entries.has(ref)) addFile(ref, true);
    }
  }

  // Verify every README reference is represented in the archive.
  for (const ref of references) {
    const included = [...entries.keys()].some((key) => key === ref || ref.startsWith(`${key}/`));
    if (!included) throw new Error(`README reference is not covered by the release payload: ${ref}`);
  }
  const gallery = [...entries.values()].filter((entry) => entry.type === 'file'
    && entry.rel.startsWith('docs/screenshots/v2/') && /\.(?:webp|png|jpe?g|gif|avif)$/i.test(entry.rel));
  if (gallery.length === 0) throw new Error('No Gallery screenshots were found under docs/screenshots/v2');
  return { entries: [...entries.values()], references, galleryCount: gallery.length };
}

function makeEntry(root, entry, dos) {
  const name = entry.type === 'dir'
    ? `${ARCHIVE_ROOT}/${entry.rel ? `${entry.rel}/` : ''}`
    : `${ARCHIVE_ROOT}/${entry.rel}`;
  const nameBuffer = Buffer.from(name, 'utf8');
  let data = Buffer.alloc(0);
  if (entry.type === 'file') data = fs.readFileSync(path.join(root, entry.rel));
  let payload = data;
  let method = 0;
  if (data.length > 0) {
    const deflated = zlib.deflateRawSync(data, { level: 9 });
    if (deflated.length < data.length) {
      payload = deflated;
      method = 8;
    }
  }
  if (nameBuffer.length > 0xffff) throw new Error(`ZIP entry name too long: ${name}`);
  if (data.length > 0xffffffff || payload.length > 0xffffffff) throw new Error(`ZIP entry too large: ${name}`);
  return {
    name,
    nameBuffer,
    isDir: entry.type === 'dir',
    data,
    payload,
    method,
    crc: data.length ? crc32(data) : 0,
    flags: 0x0800, // UTF-8 names
    dosTime: dos.time,
    dosDate: dos.day,
    localOffset: 0,
  };
}

function buildZip(items) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const item of items) {
    item.localOffset = offset;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(item.flags, 6);
    local.writeUInt16LE(item.method, 8);
    local.writeUInt16LE(item.dosTime, 10);
    local.writeUInt16LE(item.dosDate, 12);
    local.writeUInt32LE(item.crc, 14);
    local.writeUInt32LE(item.payload.length, 18);
    local.writeUInt32LE(item.data.length, 22);
    local.writeUInt16LE(item.nameBuffer.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, item.nameBuffer, item.payload);
    offset += local.length + item.nameBuffer.length + item.payload.length;
    if (offset > 0xffffffff) throw new Error('ZIP32 archive exceeded 4 GiB');
  }

  const centralOffset = offset;
  for (const item of items) {
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4); // made by: MS-DOS, ZIP 2.0
    central.writeUInt16LE(20, 6); // needed: ZIP 2.0
    central.writeUInt16LE(item.flags, 8);
    central.writeUInt16LE(item.method, 10);
    central.writeUInt16LE(item.dosTime, 12);
    central.writeUInt16LE(item.dosDate, 14);
    central.writeUInt32LE(item.crc, 16);
    central.writeUInt32LE(item.payload.length, 20);
    central.writeUInt32LE(item.data.length, 24);
    central.writeUInt16LE(item.nameBuffer.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(item.isDir ? 0x10 : 0x20, 38);
    central.writeUInt32LE(item.localOffset, 42);
    centralParts.push(central, item.nameBuffer);
    offset += central.length + item.nameBuffer.length;
    if (offset > 0xffffffff) throw new Error('ZIP32 archive exceeded 4 GiB');
  }

  if (items.length > 0xfffe) throw new Error('Too many entries for a non-ZIP64 archive');
  const centralSize = centralParts.reduce((total, part) => total + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(items.length, 8);
  end.writeUInt16LE(items.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(centralOffset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, ...centralParts, end]);
}

function buildReleaseArchive(options = {}) {
  const root = options.root ? path.resolve(options.root) : PROJECT_ROOT;
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const version = options.version || pkg.version;
  if (typeof version !== 'string' || !/^[0-9A-Za-z][0-9A-Za-z._-]*$/.test(version)) {
    throw new Error(`Invalid package version for release filename: ${version}`);
  }
  const filename = `get-glassed-v${version}.zip`;
  const defaultOut = path.join(root, 'artifacts', `release-v${version}`, filename);
  const outPath = options.outPath ? path.resolve(options.outPath) : defaultOut;
  const { entries, references, galleryCount } = collectEntries(root);
  const dos = dosDateTime(FIXED_DATE);
  const items = entries
    .map((entry) => makeEntry(root, entry, dos))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const archive = buildZip(items);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const temporary = `${outPath}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(temporary, archive);
    try {
      fs.renameSync(temporary, outPath);
    } catch (error) {
      // Windows can refuse replacing an existing destination; replace explicitly.
      if (error && (error.code === 'EEXIST' || error.code === 'EPERM')) {
        fs.rmSync(outPath, { force: true });
        fs.renameSync(temporary, outPath);
      } else {
        throw error;
      }
    }
  } finally {
    if (fs.existsSync(temporary)) fs.rmSync(temporary, { force: true });
  }
  return {
    version,
    outPath,
    relativeOutput: toPosix(path.relative(root, outPath)),
    bytes: archive.length,
    sha256: crypto.createHash('sha256').update(archive).digest('hex'),
    files: items.filter((item) => !item.isDir).length,
    directories: items.filter((item) => item.isDir).length,
    galleryCount,
    references,
  };
}

function parseArgs(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') return { help: true };
    if (arg === '--out') {
      const value = argv[i + 1];
      if (!value) throw new Error('--out needs a destination path');
      options.outPath = value;
      i += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log('Usage: node scripts/package-release.cjs [--out <path-to.zip>]');
    return;
  }
  const result = buildReleaseArchive(options);
  console.log(`Packed Get Glassed! v${result.version}`);
  console.log(`Release ZIP: ${result.relativeOutput}`);
  console.log(`Contents: ${result.files} files, ${result.directories} directories, ${result.galleryCount} Gallery screenshots`);
  console.log(`README local references checked: ${result.references.length}`);
  console.log(`Size: ${result.bytes} bytes`);
  console.log(`SHA-256: ${result.sha256}`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(`package-release failed: ${error && error.message ? error.message : error}`);
    process.exitCode = 1;
  }
}

module.exports = {
  ARCHIVE_ROOT,
  FIXED_DATE,
  buildReleaseArchive,
  crc32,
  dosDateTime,
  readmeLocalReferences,
};
