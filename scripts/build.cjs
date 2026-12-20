// Assemble the Get Glassed! browser module. client.js is generated; this
// script inlines the editable runtime, stylesheet and host token maps.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const { DARK_TOKENS, LIGHT_TOKENS } = require('../src/palettes.cjs');
const SCHEMA = require('../src/schema.cjs');
const { expandCss, unresolvedAliases, HOST_VERSION } = require('../src/host-selectors.cjs');
const CHIME_EMBEDS = [
  { marker: '__GET_GLASSED_CHIME_NOVA_BLIP_B64__', path: 'assets/chimes/nova-blip.wav' },
  { marker: '__GET_GLASSED_CHIME_PULSE_COURIER_B64__', path: 'assets/chimes/pulse-courier.wav' },
];
const chimeBase64 = {};
for (const { marker, path: assetPath } of CHIME_EMBEDS) {
  let bytes;
  try {
    bytes = fs.readFileSync(path.join(root, assetPath));
  } catch (error) {
    throw new Error(`embedded chime asset ${assetPath} is unreadable: ${error.message}`);
  }
  if (bytes.length < 44 || bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error(`embedded chime asset ${assetPath} must be a PCM RIFF/WAVE file`);
  }
  chimeBase64[marker] = bytes.toString('base64');
}
const runtime = read('src/runtime.js').trimEnd();
const cssSource = read('src/get-glassed.css').trimEnd();
const unresolvedHostAliases = unresolvedAliases(cssSource);
if (unresolvedHostAliases.length) throw new Error(`unknown host selector aliases: ${unresolvedHostAliases.join(', ')}`);
const css = expandCss(cssSource);
const pkg = JSON.parse(read('package.json'));
if (pkg.version !== SCHEMA.version) {
  throw new Error(`version mismatch: package ${pkg.version}, schema ${SCHEMA.version}`);
}
const changelog = read('CHANGELOG.md');
if (!changelog.includes(`## [${pkg.version}]`)) throw new Error('CHANGELOG version heading mismatch');
const MANIFEST = /^window\.__ModuleLoader__\.load\(\{[\s\S]*?\n\}\);\s*$/;
if (!MANIFEST.test(runtime)) throw new Error('src/runtime.js must be one __ModuleLoader__.load({...}); statement');
for (const marker of ['__GET_GLASSED_CSS__', '__GET_GLASSED_SCHEMA__', '__DARK_TOKENS__', '__LIGHT_TOKENS__',
  ...CHIME_EMBEDS.map(({ marker }) => marker)]) {
  if (!runtime.includes(marker)) throw new Error(`runtime marker ${marker} missing`);
}
if (!css.trim() || css.includes('</style')) throw new Error('stylesheet is empty or unsafe to inline');
let output = runtime
  .replace('"__GET_GLASSED_CSS__"', () => JSON.stringify(css))
  .replace('__GET_GLASSED_SCHEMA__', () => JSON.stringify(SCHEMA))
  .replace('__DARK_TOKENS__', () => JSON.stringify(DARK_TOKENS))
  .replace('__LIGHT_TOKENS__', () => JSON.stringify(LIGHT_TOKENS));
for (const { marker } of CHIME_EMBEDS) {
  const quoted = `"${marker}"`;
  if (!output.includes(quoted)) throw new Error(`runtime quoted chime marker ${marker} missing`);
  output = output.replace(quoted, () => JSON.stringify(chimeBase64[marker]));
}
output += '\n';
for (const { marker } of CHIME_EMBEDS) {
  if (output.includes(marker)) throw new Error(`unresolved runtime marker ${marker} in generated client`);
}
fs.writeFileSync(path.join(root, 'client.js'), output, 'utf8');
console.log(`Built client.js v${pkg.version} for DSH ${HOST_VERSION} (${Buffer.byteLength(output, 'utf8')} bytes)`);
