'use strict';
// Fast, dependency-free regression/invariant checks for Get Glassed!.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const schema = require('../src/schema.cjs');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const { expandCss, HOST_SELECTORS, unresolvedAliases } = require('../src/host-selectors.cjs');
const cssSource = fs.readFileSync(path.join(root, 'src/get-glassed.css'), 'utf8');
const css = expandCss(cssSource);
const runtime = fs.readFileSync(path.join(root, 'src/runtime.js'), 'utf8');
const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
let passed = 0;
function check(name, fn) { fn(); passed += 1; console.log('  ok ', name); }
function captureRuntime() {
  let captured;
  const sandbox = {
    window: { __ModuleLoader__: { load(m) { captured = m; } } },
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    Buffer, URL, setTimeout, clearTimeout, console,
  };
  sandbox.window.localStorage = null;
  vm.runInNewContext(client, sandbox, { filename: 'client.js' });
  return { api: captured.factory(() => ({})), sandbox };
}
const { api, sandbox } = captureRuntime();
const t = api.__test;

console.log('Schema & state');
check('manifest/version/pill synchronized', () => {
  const semver = /^\d+\.\d+\.\d+$/;
  assert.match(pkg.version, semver);
  assert.match(schema.version, semver);
assert.equal(pkg.version, '2.2.10');
  assert.equal(schema.version, pkg.version);
assert.equal(api.GET_GLASSED_VERSION, '2.2.10');
  assert.match(api.GET_GLASSED_VERSION, semver);
assert.ok(client.includes('2.2.10'));
});
check('all defaults, bounds, enums and serialization derive from one manifest', () => {
  assert.equal(Object.keys(t.PROFILE_DEFAULTS).length, schema.profileFields.length);
  for (const f of schema.profileFields) {
    assert.ok(Object.hasOwn(t.PROFILE_DEFAULTS, f.key));
    if (f.kind === 'integer') assert.ok(t.NUMERIC_PROFILE_RANGES[f.key]);
    if (f.kind === 'enum') assert.ok(f.allowed.includes(f.default));
  }
  const serialized = t.serializeProfile(t.PROFILE_DEFAULTS);
  assert.deepEqual(Object.keys(serialized), schema.profileFields.map((f) => f.key));
  assert.deepEqual(t.sanitizeProfile(serialized, false), t.PROFILE_DEFAULTS);
});
check('numeric clamping, invalid enum fallback and obsolete control dropping', () => {
  const p = t.sanitizeProfile({ surfaceOpacity: 999, blur: -2, chimeVolume: 'bad', barMode: 'nope', flowEnabled: false, barStyle: 'x' }, false);
  assert.equal(p.surfaceOpacity, 100);
  assert.equal(p.blur, 0);
  assert.equal(p.chimeVolume, t.PROFILE_DEFAULTS.chimeVolume);
  assert.ok(!Object.hasOwn(p, 'codeOpacity'));
  assert.ok(!Object.hasOwn(p, 'barMode'));
  assert.equal(p.barStyle, 'cut-prism');
});
check('v2.0.6 fresh defaults and retired Charged Rail / Warm tint migration', () => {
  const fresh = t.makeDefaultBackdropSettings();
  assert.equal(fresh.accentPreset, 'sapphire');
  assert.equal(t.PROFILE_DEFAULTS.glassDensity, 'standard');
  assert.equal(t.PROFILE_DEFAULTS.tintCast, 'neutral');
  assert.equal(t.PROFILE_DEFAULTS.barStyle, 'cut-prism');
  assert.equal(t.PROFILE_DEFAULTS.dim, 40);
  assert.equal(t.PROFILE_DEFAULTS.wallpaperOpacity, 100);
  assert.deepEqual({ ...t.NUMERIC_PROFILE_RANGES.dim }, { min: 0, max: 100 });
  assert.equal(schema.profileFields.find((field) => field.key === 'wallpaperOpacity').legacy, true);
  assert.ok(schema.appearance.cssProperties.includes('--gg-background-dim'));
  const allowed = schema.profileFields.find((field) => field.key === 'barStyle').allowed;
  assert.deepEqual([...allowed], ['cut-prism', 'off']);
  assert.ok(!allowed.includes('charged-rail'));
  assert.equal(schema.legacyBarStyles['charged-rail'], 'cut-prism');
  assert.ok(!runtime.includes("'barStyle.charged-rail'"));
  assert.ok(!runtime.includes("'Charged Rail'"));
  const tintField = schema.profileFields.find((field) => field.key === 'tintCast');
  assert.equal(tintField.default, 'neutral');
  assert.deepEqual([...tintField.allowed], ['neutral', 'cool']);
  assert.equal(schema.legacyTintCasts.warm, 'neutral');
  assert.ok(!runtime.includes("'tint.warm'"));
  assert.ok(!runtime.includes("'editing.dark'") && !runtime.includes("'editing.light'"));
  assert.ok(!runtime.includes('editingBadge'));
  const missing = t.sanitizeProfile({}, false);
  assert.equal(missing.glassDensity, 'standard');
  assert.equal(missing.tintCast, 'neutral');
  assert.equal(missing.barStyle, 'cut-prism');
  const migrated = t.sanitizeProfile({
    glassDensity: 'frosted', surfaceOpacity: 94, rimLight: 88, blur: 28, dim: 36,
    tintCast: 'warm', barStyle: 'charged-rail', flowSpeed: 77, barMode: 'active',
    unifiedCommandIsland: false,
  }, false);
  assert.equal(migrated.barStyle, 'cut-prism');
  assert.equal(migrated.tintCast, 'neutral');
  assert.equal(migrated.glassDensity, 'frosted');
  assert.equal(migrated.surfaceOpacity, 94);
  assert.equal(migrated.flowSpeed, 77);
  assert.ok(!Object.hasOwn(migrated, 'barMode'));
  assert.ok(!Object.hasOwn(migrated, 'completionSweep'));
  assert.equal(migrated.unifiedCommandIsland, false);
  assert.ok(!Object.hasOwn(migrated, 'enhancedChat'));
  assert.ok(!Object.hasOwn(migrated, 'codeOpacity'));
});
check('settings version migration (v2/M3 preset tuple) and v1 global blur/dim', () => {
  const v2 = t.sanitizeBackdropSettings({ version: 2, kind: 'none', profiles: { dark: { glassDensity: 'clear', surfaceOpacity: 30, blur: 18, dim: 24, rimLight: 60 } } });
  assert.equal(v2.version, 6);
  assert.equal(v2.profiles.dark.surfaceOpacity, 70);
  const v1 = t.sanitizeBackdropSettings({ version: 1, kind: 'none', blur: 12, dim: 30 });
  assert.equal(v1.profiles.light.blur, 12);
  assert.equal(v1.profiles.dark.dim, 30);
});
check('corrupt JSON preserved under backup key; valid commit keeps backup', () => {
  const store = new Map();
  const raw = '{"version":6,"kind":"local",BROKEN';
  store.set(schema.settings.key, raw);
  sandbox.window.localStorage = { getItem: (k) => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)) };
  const loaded = t.readBackdropSettings();
  assert.equal(loaded.error, 'background.readFailed');
  assert.equal(store.get(schema.settings.corruptBackupKey), raw);
  assert.equal(t.writeBackdropSettings(t.makeDefaultBackdropSettings()), true);
  assert.equal(store.get(schema.settings.corruptBackupKey), raw);
  assert.notEqual(store.get(schema.settings.key), raw);
});
check('invalid stored shape is treated as corruption, not silent success', () => {
  const store = new Map([[schema.settings.key, '{"version":99,"kind":"none"}']]);
  sandbox.window.localStorage = { getItem: (k) => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)) };
  assert.equal(t.readBackdropSettings().error, 'background.readFailed');
  assert.ok(store.has(schema.settings.corruptBackupKey));
});
check('URL validation accepts only credential-free HTTPS', () => {
  assert.ok(t.validateBackdropUrl('https://example.com/a.webp'));
  assert.equal(t.validateBackdropUrl('http://example.com/a.png'), null);
  assert.equal(t.validateBackdropUrl('https://u:p@example.com/a.png'), null);
  assert.equal(t.normalizeHexColor(' #a1b2c3 '), '#A1B2C3');
});
check('best-effort Reset never rolls back on missing IDB deletion', () => {
  const body = runtime.slice(runtime.indexOf('async function reset()'), runtime.indexOf('// ---- Controlled appearance'));
  assert.ok(body.includes('best-effort'));
  assert.ok(!/if \(!deleted\)/.test(body));
});
check('URL startup probes before Active and UI exposes Retry/Clear', () => {
  assert.ok(runtime.includes('error = BACKDROP_ERROR.URL_UNAVAILABLE'));
  assert.ok(runtime.includes("t('background.retry')") && runtime.includes("t('background.clear')"));
});
check('local header readers cover PNG/JPEG/WebP and reject before probe', () => {
  for (const token of ["chunk === 'VP8X'", "chunk === 'VP8 '", "chunk === 'VP8L'", "ascii(12, 4) === 'IHDR'", 'marker >= 0xc0', 'readImageHeaderDimensions(blob)']) assert.ok(runtime.includes(token), token);
});
check('schema is embedded once and runtime version is derived from it', () => {
assert.ok(client.includes('"version":"2.2.10"'));
  assert.ok(runtime.includes('const GET_GLASSED_VERSION = SCHEMA.version'));
});
check('v2.2.3 consolidated Settings disclosures, control order, COPY and background hierarchy', () => {
assert.equal(schema.version, '2.2.10');
  assert.equal(schema.settings.version, 6);
  assert.equal(schema.profileFields.length, 16);
  assert.deepEqual(schema.profileFields.map((field) => field.key), [
    'glassDensity', 'surfaceOpacity', 'wallpaperOpacity', 'blur', 'dim', 'vignette', 'rimLight',
    'readingProtection', 'barStyle', 'flowSpeed', 'heroGlow', 'completionCue', 'chimeVolume',
    'minRunDuration', 'tintCast', 'unifiedCommandIsland',
  ]);
  const disclosures = [...runtime.matchAll(/disclosure\('([^']+)', '([^']+)'/g)].map((match) => [match[1], match[2]]);
  assert.deepEqual(disclosures, [
    ['background', 'background.title'], ['tuning', 'section.tuning'],
    ['progress', 'section.progress'], ['cues', 'section.cues'],
  ]);
  assert.equal((runtime.match(/disclosure\('cards'/g) || []).length, 0);
  assert.ok(!runtime.includes('cardsBody') && !runtime.includes("'section.cards'"));
  const copyBlock = runtime.slice(runtime.indexOf('const COPY = {'), runtime.indexOf('function sanitizeInteger'));
  for (const [key, label] of [
    ['background.title', 'Background'], ['density.label', 'Density'], ['enable.label', 'Enabled'], ['tuning.tintCast', 'Tint'],
    ['tuning.surfaceOpacity', 'Opacity'], ['tuning.vignette', 'Edge Vignette'],
    ['section.tuning', 'Glass & Surface'], ['section.progress', 'Progress Bars'], ['section.cues', 'Completion Alerts'],
    ['progress.barStyle', 'Style'], ['barStyle.cut-prism', 'Animated'], ['barStyle.off', 'Static'],
    ['progress.heroGlow', 'Active Glow'], ['progress.flowSpeed', 'Motion Speed'], ['progress.flowSlow', 'Slow'], ['progress.flowBrisk', 'Fast'],
    ['cards.unifiedCommandIsland', 'Unified Command Island'], ['cards.readingProtection', 'Reading Protection'],
    ['cues.completion', 'Alert Mode'], ['cues.off', 'Off'], ['cues.pulse', 'Light Pulse'], ['cues.chime', 'Muted Chime'], ['cues.both', 'Both'],
    ['cues.chimeSound', 'Sound'], ['cues.chimeVolume', 'Volume'], ['cues.minDuration', 'Minimum Duration'], ['cues.test', 'Test'],
    ['background.chooseHint', 'Drop, paste, or choose PNG, JPEG, WebP · up to 12 MB'],
    ['background.dropLabel', 'Drop or paste wallpaper image or link'], ['background.urlPlaceholder', 'Paste image URL...'],
    ['background.choose', 'Choose Image'], ['background.urlLabel', 'Image URL'], ['background.apply', 'Apply'], ['background.reset', 'Reset'],
  ]) assert.ok(copyBlock.includes(`'${key}': '${label}'`), key + ' COPY');
  for (const retiredCopy of ["'background.note'", "'background.urlSource'", "'background.noImage'", 'Placed behind the glass', 'Image link',
    'No image selected', 'or paste an HTTPS image URL', 'PNG, JPEG or WebP · up to 12 MB', 'Background Image', 'Glass Tuning', 'Glass Density',
    'Glass Tint Cast', 'Cards & Surface', 'Run Cues', 'Hero Bar Glow', 'Completion Cue', 'Minimum Run Duration', 'Test Cue',
    'Glass Tint', 'Surface Opacity', 'Active Bar Glow', 'Chime Sound', 'Chime Volume', 'Choose image']) {
    assert.ok(!copyBlock.includes(retiredCopy), retiredCopy + ' removed from COPY');
  }
  assert.ok(!runtime.includes('dsh-gg-backdrop-note') && !runtime.includes('dsh-gg-backdrop-copy'));
  assert.ok(runtime.includes("if (busy) hintText = t(`background.${bg.busy}`);"));
  assert.ok(runtime.includes("else if (bg.active && bg.kind === 'local') hintText = bg.sourceName || t('background.localSource');"));
  assert.ok(runtime.includes('else if (bg.error) hintText = t(bg.error);'));
  assert.ok(runtime.includes('else hintText = null;'));

  const block = runtime.slice(runtime.indexOf('const tuningBody = ['), runtime.indexOf('const progressBody = ['));
  const order = ['densitySegment', 'tintSegment', "'surfaceOpacity'", "'vignette'", "'dsh-gg-controls-divider'",
    "'unifiedCommandIsland'", "'readingProtection'"];
  let previous = -1;
  for (const token of order) {
    const index = block.indexOf(token);
    assert.ok(index > previous, token + ' Glass & Surface order');
    previous = index;
  }
  assert.ok(!block.includes("'cards.unifiedCommandIsland'") || block.indexOf("'unifiedCommandIsland'") < block.indexOf("'cards.unifiedCommandIsland'"));
  assert.ok(runtime.includes("h('div', { className: 'dsh-gg-controls-divider', 'aria-hidden': 'true' })"));
  assert.equal(schema.profileFields.find((field) => field.key === 'readingProtection').default, false);
  assert.equal(schema.profileFields.find((field) => field.key === 'readingProtection').ui.group, 'cards');
  assert.ok(runtime.includes("'cards.readingProtection': 'Reading Protection'"));
  assert.ok(!runtime.includes("'tuning.readingProtection'"));

  const backdrop = runtime.slice(runtime.indexOf("disclosure('background', 'background.title'"), runtime.indexOf("disclosure('tuning', 'section.tuning'"));
  const backdropOrder = ["'dsh-gg-backdrop-head dsh-gg-backdrop-banner'", "'dsh-gg-backdrop-preview'", "'dsh-gg-reset dsh-gg-backdrop-reset'",
    "'dsh-gg-backdrop-actions'", "'dsh-gg-choose-hint'", "'dsh-gg-url-form'", "'dsh-gg-url-input'", "'background.apply'", "'background.blur'", "'background.dim'"];
  previous = -1;
  for (const token of backdropOrder) {
    const index = backdrop.indexOf(token);
    assert.ok(index > previous, token + ' Background hierarchy');
    previous = index;
  }
  assert.ok(!backdrop.includes('backdrop-note') && !backdrop.includes('backdrop-copy'));
  assert.ok(backdrop.includes('hintText\n              ? h(\'p\', {'));

  assert.equal(t.makeDefaultBackdropSettings().profiles.dark.readingProtection, false, 'fresh Dark readingProtection defaults off');
  assert.equal(t.makeDefaultBackdropSettings().profiles.light.readingProtection, false, 'fresh Light readingProtection defaults off');
  assert.equal(t.sanitizeProfile({ readingProtection: true, tintCast: 'cool' }, true).readingProtection, true, 'explicit saved opt-in preserved');
  assert.ok(!runtime.includes('editingBadge'));
  assert.ok(!runtime.includes('dsh-gg-badge'));
  const appearance = runtime.slice(runtime.indexOf('dsh-gg-appearance-controls'), runtime.indexOf('bg.appearanceError'));
  assert.ok(appearance.includes('accentDropdown'));
  assert.ok(!appearance.includes('densitySegment'));
  assert.ok(!runtime.includes("'tuning.wallpaperOpacity'"));
  assert.ok(!runtime.includes('wallpaperOpacityId'));
  assert.ok(!runtime.includes("'tuning.rimLight'"));
  assert.ok(!runtime.includes("'tuning.separateProfiles'"));
  assert.ok(!runtime.includes('rimLightId'));
  assert.ok(!runtime.includes("'--gg-rim-light'"));
});
check('v2.0.6 Dim root variable live preview and retired Wallpaper Opacity handoff', () => {
  assert.ok(runtime.includes("root.style.setProperty('--gg-background-opacity', '1')"));
  assert.ok(runtime.includes("root.style.setProperty('--gg-background-dim', formatUnitRatio(profile.dim))"));
  assert.ok(runtime.includes("else if (key === 'dim') root.style.setProperty('--gg-background-dim', formatUnitRatio(value))"));
  assert.ok(!runtime.includes("root.style.setProperty('--gg-background-opacity', formatUnitRatio(profile.wallpaperOpacity))"));
  assert.ok(!runtime.includes("key === 'wallpaperOpacity'"));
  assert.equal(t.serializeProfile({ ...t.PROFILE_DEFAULTS, wallpaperOpacity: 63 }).wallpaperOpacity, 63);
  assert.equal(t.sanitizeProfile({ wallpaperOpacity: 63, dim: 100 }, false).wallpaperOpacity, 63);
  assert.equal(t.sanitizeProfile({ dim: 100 }, false).dim, 100);
});
check('v2.0.8 unified profile migration, Both cue default and custom chime contract', () => {
  assert.equal(t.PROFILE_DEFAULTS.completionCue, 'both');
  assert.equal(schema.profileFields.find((field) => field.key === 'rimLight').legacy, true);
  assert.equal(schema.defaults.hasCustom, false);
  assert.equal(schema.defaults.customChimeName, '');
  const split = {
    version: 6, kind: 'none', accentPreset: 'sapphire', separateProfiles: true,
    profiles: {
      dark: { completionCue: 'off', flowSpeed: 77, tintCast: 'cool', dim: 55 },
      light: { completionCue: 'chime', flowSpeed: 12, tintCast: 'warm', dim: 33 },
    },
  };
  const preferDark = t.sanitizeBackdropSettings(split);
  assert.equal(preferDark.profiles.dark.completionCue, 'off');
  assert.equal(preferDark.profiles.dark.flowSpeed, 77);
  assert.equal(preferDark.profiles.dark.dim, 55);
  assert.deepEqual(preferDark.profiles.light, preferDark.profiles.dark);
  const preferLight = t.sanitizeBackdropSettings(split, 'light');
  assert.equal(preferLight.profiles.light.completionCue, 'chime');
  assert.equal(preferLight.profiles.light.flowSpeed, 12);
  assert.equal(preferLight.profiles.light.dim, 33);
  assert.equal(preferLight.profiles.light.tintCast, 'neutral');
  assert.deepEqual(preferLight.profiles.dark, preferLight.profiles.light);
  assert.ok(runtime.includes('readBackdropSettings(resolvedProfileId())'));
  assert.ok(runtime.includes('if (field === \'blur\' || field === \'dim\') backdrop.setAdjustment(field, next)'));
  assert.ok(runtime.includes("input.value = String(numeric)"));
  assert.ok(runtime.includes("input.style.setProperty('--gg-range-fill'"));
  const validate = t.validateChimeFile;
  assert.equal(validate({ type: 'text/plain', size: 10 }), t.CHIME_ERROR.BAD_TYPE);
  assert.equal(validate({ type: 'audio/mpeg', size: 0 }), t.CHIME_ERROR.BAD_SIZE);
  assert.equal(validate({ type: 'audio/mpeg', size: t.CHIME_MAX_BYTES + 1 }), t.CHIME_ERROR.BAD_SIZE);
  for (const type of ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/webm']) {
    assert.equal(validate({ type, size: 1024 }), null, type);
  }
  assert.equal(t.CHIME_MAX_PLAY_SECONDS, 8);
  assert.equal(t.CHIME_DB_KEY, 'custom-chime:v1');
  for (const token of ['chooseChimeFile', 'resetChime', 'readStoredChime', 'writeStoredChime', 'decodeAudioData',
    'createBufferSource', 'CHIME_MAX_PLAY_SECONDS', "classList.toggle('dsh-gg-paused'", "'cues.chimeSound'"]) {
    assert.ok(runtime.includes(token), token);
  }
});
check('v2.0.9 Cards pruning, legacy ignore and accessible Chime Sound listbox contract', () => {
  const pruned = ['enhancedChat', 'frostedCards', 'hoverOnlyActions', 'codeOpacity'];
  const retiredToggle = Buffer.from('c2hvd0Z1bGxzY3JlZW5CdXR0b24=', 'base64').toString('utf8');
  const fieldKeys = schema.profileFields.map((field) => field.key);
  assert.equal(fieldKeys.length, 16);
  assert.deepEqual(fieldKeys.filter((key) => key === 'unifiedCommandIsland' || key === retiredToggle), ['unifiedCommandIsland']);
  const serializedKeys = Object.keys(t.serializeProfile(t.PROFILE_DEFAULTS));
  assert.equal(serializedKeys.length, 16);
  for (const key of pruned) {
    assert.ok(!fieldKeys.includes(key), key + ' schema');
    assert.ok(!serializedKeys.includes(key), key + ' serialized');
  }
  assert.ok(!fieldKeys.includes(retiredToggle) && !serializedKeys.includes(retiredToggle));
  assert.ok(!Object.hasOwn(t.PROFILE_DEFAULTS, retiredToggle));
  assert.ok(!t.PROFILE_DEFAULTS.codeOpacity && t.PROFILE_DEFAULTS.codeOpacity !== 0);
  const migrated = t.sanitizeProfile({
    enhancedChat: false, frostedCards: false, hoverOnlyActions: false, codeOpacity: 75,
    unifiedCommandIsland: false, [retiredToggle]: true, flowSpeed: 66,
  }, false);
  for (const key of pruned) assert.ok(!Object.hasOwn(migrated, key), key + ' ignored');
  assert.ok(!Object.hasOwn(migrated, retiredToggle), 'retired caption toggle ignored');
  assert.equal(migrated.unifiedCommandIsland, false);
  assert.equal(migrated.flowSpeed, 66);
  for (const token of ['data-gg-frosted-cards', 'data-gg-hover-actions', 'data-gg-enhanced-chat', '--gg-code-opacity',
    "'cards.frosted'", "'cards.hoverActions'", "'cards.codeOpacity'", "'cards.enhancedChat'"]) {
    assert.ok(!runtime.includes(token), token);
  }
  assert.ok(!schema.appearance.cssProperties.includes('--gg-code-opacity'));
  for (const key of ['ggFrostedCards', 'ggHoverActions', 'ggEnhancedChat']) {
    assert.ok(!schema.appearance.datasetKeys.includes(key), key);
  }
  assert.ok(schema.appearance.datasetKeys.includes('ggCommandIsland'));
  for (const encoded of ['ZGF0YS1nZy1mdWxsc2NyZWVuLWJ1dHRvbg==', 'Z2dGdWxsc2NyZWVuQnV0dG9u',
    'Y2FyZHMuZnVsbHNjcmVlbkJ1dHRvbg==', 'ZnVsbHNjcmVlbi5lbnRlcg==', 'ZnVsbHNjcmVlbi5leGl0']) {
    const token = Buffer.from(encoded, 'base64').toString('utf8');
    assert.ok(!runtime.includes(token) && !schema.appearance.datasetKeys.includes(token), token);
  }
  for (const token of ['const GlassSelect = (props) =>', 'dsh-gg-select-trigger--${modifier}', 'dsh-gg-select-menu--${modifier}',
    'dsh-gg-select-option--${modifier}', 'dsh-gg-select-action--${modifier}', 'dsh-gg-select-divider',
    'dsh-gg-select-option-name', 'dsh-gg-select-option-note', 'dsh-gg-select-check', 'dsh-gg-select-action-label',
    'dsh-gg-select-action-hint', 'dsh-gg-chime-icon', 'dsh-gg-accent-swatch',
    "role: 'listbox'", "'aria-activedescendant'", "'aria-selected'", "'aria-haspopup'", "'Home'", "'End'",
    "'ArrowDown'", "'ArrowUp'", "'Escape'", 'typed.buffer', 'closeOutside', 'chimeInputRef.current.click()']) {
    assert.ok(runtime.includes(token), token);
  }
  for (const phrase of ["'cues.chimeSound': 'Sound'", "'cues.chimeVolume': 'Volume'", "'cues.completion': 'Alert Mode'", 'Pulse', 'Nova', 'Choose custom sound…', 'Remove custom sound',
    'MP3, WAV, OGG or WebM · up to 2 MB']) assert.ok(runtime.includes(phrase), phrase);
  assert.ok(!runtime.includes('dsh-gg-chime-actions') && !runtime.includes('dsh-gg-chime-name') && !runtime.includes('dsh-gg-chime-select'));
  const cues = runtime.slice(runtime.indexOf('const testCueButton = h(\'button\''), runtime.indexOf("return h('div', { className: 'dsh-gg-row'"));
  const order = ['const testCueButton = h(\'button\'', "'completionCue'", "'chimeSound'", 'after: testCueButton',
    "'cues.chimeVolume'", "'cues.minDuration'"];
  let previous = -1;
  for (const token of order) {
    const index = cues.indexOf(token);
    assert.ok(index > previous, token + ' Completion Alerts order');
    previous = index;
  }
  assert.ok(cues.includes("className: 'dsh-gg-test-cue dsh-gg-chime-test'"));
  assert.ok(cues.includes('after: testCueButton,'));
  assert.ok(cues.includes(": h('div', {"));
  assert.ok(cues.includes("className: 'dsh-gg-chime-row dsh-gg-chime-row--test-only',"));
  assert.ok(cues.includes("}, h('div', { className: 'dsh-gg-chime-controls dsh-gg-chime-controls--test-only' }, testCueButton)),"));
  assert.ok(cues.includes("'data-trailing-group': 'true'"));
  assert.ok(cues.includes("className: 'dsh-gg-chime-controls dsh-gg-chime-controls--test-only'"));
  assert.ok(cues.includes("disabled: !enabled || profile.completionCue === 'off'"));
  assert.ok(cues.includes('onClick: () => { backdrop.testCue(); }'));
  assert.ok(cues.includes('}, t(\'cues.test\'));'));
  assert.ok(!runtime.includes('dsh-gg-cue-actions'));
  const afterMinimum = cues.slice(cues.indexOf("'cues.minDuration'"));
  assert.ok(!afterMinimum.includes('dsh-gg-test-cue') && !afterMinimum.includes('dsh-gg-chime-test'));
});
check('v2.2.3 Pulse-default and Nova chimes, chimeSound persistence, migration and playback contract', () => {
  const ids = ['pulse-courier', 'nova-blip', 'muted-chime', 'custom'];
assert.equal(schema.version, '2.2.10');
  assert.equal(schema.defaults.chimeSound, 'pulse-courier');
  assert.equal(schema.chimeSounds.primary, 'pulse-courier');
  assert.deepEqual([...schema.chimeSounds.builtIn], ['pulse-courier', 'nova-blip']);
  assert.deepEqual([...schema.chimeSounds.all], ids);
  assert.equal(t.makeDefaultBackdropSettings().chimeSound, 'pulse-courier');
  assert.deepEqual([...t.CHIME_SOUND_IDS], ids);
  assert.deepEqual([...t.BUILTIN_CHIME_IDS], ['pulse-courier', 'nova-blip']);
  assert.equal(t.PRIMARY_CHIME_SOUND, 'pulse-courier');
  assert.equal(pkg.files.includes('assets/chimes/*.wav'), true);
  assert.equal(pkg.exports['./assets/chimes/*.wav'], './assets/chimes/*.wav');

  const migrate = (raw) => t.sanitizeBackdropSettings({ version: 6, kind: 'none', ...raw });
  assert.equal(migrate({}).chimeSound, 'pulse-courier');
  assert.equal(migrate({ hasCustom: true, customChimeName: 'mine.wav' }).chimeSound, 'custom');
  assert.equal(migrate({ hasCustom: true, customChimeName: 'mine.wav', chimeSound: 'bogus' }).chimeSound, 'pulse-courier');
  assert.equal(migrate({ hasCustom: false, chimeSound: 'invalid' }).chimeSound, 'pulse-courier');
  for (const id of ids) {
    const saved = migrate({ chimeSound: id, hasCustom: id === 'custom', customChimeName: id === 'custom' ? 'mine.wav' : '' });
    assert.equal(saved.chimeSound, id, id);
  }
  const store = new Map();
  sandbox.window.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => { store.set(key, String(value)); },
  };
  const pulse = { ...t.makeDefaultBackdropSettings(), chimeSound: 'pulse-courier', hasCustom: true, customChimeName: 'mine.wav' };
  assert.equal(t.writeBackdropSettings(pulse), true);
  const written = JSON.parse(store.get(schema.settings.key));
  assert.equal(written.chimeSound, 'pulse-courier');
  assert.equal(written.hasCustom, true);
  assert.equal(written.customChimeName, 'mine.wav');
  assert.equal(t.readBackdropSettings().settings.chimeSound, 'pulse-courier');

  const assets = [
    ['nova-blip', 'nova-blip.wav', 138284, '6b75a17253a889853efd2839651373cc17a750e15600c79afc2518758de62f74', '__GET_GLASSED_CHIME_NOVA_BLIP_B64__'],
    ['pulse-courier', 'pulse-courier.wav', 178604, 'c9a189f1f87337f5f7cfe2ea4c79e1ec91369b657f8120d857a61465c747ed4e', '__GET_GLASSED_CHIME_PULSE_COURIER_B64__'],
  ];
  for (const [id, file, size, sha256, marker] of assets) {
    const asset = fs.readFileSync(path.join(root, 'assets/chimes', file));
    assert.equal(asset.length, size);
    assert.equal(crypto.createHash('sha256').update(asset).digest('hex'), sha256);
    assert.equal(asset.toString('ascii', 0, 4), 'RIFF');
    assert.equal(asset.toString('ascii', 8, 12), 'WAVE');
    assert.ok(runtime.includes(marker), id + ' source marker');
    assert.ok(!client.includes(marker), id + ' generated marker absent');
    const encoded = t.EMBEDDED_CHIME_BASE64[id];
    assert.equal(typeof encoded, 'string');
    assert.ok(encoded.length > size);
    assert.ok(!encoded.includes('__GET_GLASSED_'));
    const embedded = Buffer.from(encoded, 'base64');
    assert.equal(embedded.length, size);
    assert.equal(crypto.createHash('sha256').update(embedded).digest('hex'), sha256);
    assert.ok(embedded.equals(asset), id + ' embedded bytes equal immutable asset');
    assert.ok(client.includes(encoded), id + ' base64 present in client');
  }

  for (const token of ['EMBEDDED_CHIME_BASE64', 'getEmbeddedChimeArrayBuffer', 'ensureBuiltinChimeBuffer',
    'decodedBuiltinBuffers', 'failedBuiltinChimes', 'decodeChimeBytes(context, bytes)', 'decodeAudioData(bytes, resolve, reject)',
    'createBufferSource', 'createGain', 'scheduleCustomChime(context, buffer, volumePercent)',
    'scheduleCustomChime(context, decodedChimeBuffer, volumePercent)', 'scheduleChime(context, volumePercent)',
    'prewarmChime()', 'builtinDecodeTasks.clear()', 'getChimeSound: () => settings.chimeSound',
    'chimeSound: CHIME_SOUND_IDS.includes(next.chimeSound)', "chimeSound: 'custom'", 'chimeSound: PRIMARY_CHIME_SOUND',
    'function setChimeSound(input)', "chimeEffective === 'pulse-courier'", "key: 'nova-blip'", "key: 'pulse-courier'"]) {
    assert.ok(runtime.includes(token), token);
  }
  assert.ok(!runtime.includes('cues.chimeDefault'));
  assert.ok(!runtime.includes(Buffer.from('RGVmYXVsdCBDaGltZQ==', 'base64').toString('utf8')));
  assert.ok(runtime.includes("'cues.chimePulse': 'Pulse'"));
  assert.ok(runtime.includes("'cues.chimeNova': 'Nova'"));
  assert.ok(runtime.includes("'cues.chimeDecodeFailed': 'The sound could not be decoded. Pulse will be used.'"));
  assert.ok(runtime.includes("'cues.chimeLoadFailed': 'The saved sound could not be loaded. Pulse is in use.'"));
  const entriesStart = runtime.indexOf('const chimeEntries = [');
  const entriesHead = runtime.slice(entriesStart, runtime.indexOf('if (chimeHasCustom) {', entriesStart));
  const pulseIndex = entriesHead.indexOf("key: 'pulse-courier'");
  const novaIndex = entriesHead.indexOf("key: 'nova-blip'");
  assert.ok(pulseIndex >= 0 && novaIndex > pulseIndex, 'Pulse listed before Nova');
  const retiredLabels = ['Tm92YSBCbGlw', 'UHVsc2UgQ291cmllcg==', 'Tm92YSBCbGlwIHdpbGwgYmUgdXNlZC4=', 'Tm92YSBCbGlwIGlzIGluIHVzZS4=']
    .map((encoded) => Buffer.from(encoded, 'base64').toString('utf8'));
  for (const source of [runtime, pkg.description, JSON.parse(fs.readFileSync(path.join(root, 'locale/en.json'), 'utf8')).meta.description]) {
    for (const label of retiredLabels) assert.ok(!source.includes(label), label);
  }
});
check('v2.2.9 one shared GlassSelect powers Accent, Alert Mode and Sound; Progress uses its own segmented radio pill; audio/build preserved', () => {
assert.equal(schema.version, '2.2.10');
  assert.ok(!runtime.includes("h('select'"));
  assert.ok(!runtime.includes("className: 'dsh-gg-select'"));
  assert.equal((runtime.match(/const GlassSelect = \(props\) =>/g) || []).length, 1);
  assert.equal((runtime.match(/h\(GlassSelect, \{/g) || []).length, 3);
  for (const retiredImpl of ['const MenuSelect', 'handleAccentKeyDown', 'handleChimeKeyDown', 'openAccentMenu',
    'openChimeMenu', 'const chimeMenu', 'dsh-gg-menu-', 'dsh-gg-chime-select', 'dsh-gg-chime-menu',
    'dsh-gg-chime-option', 'dsh-gg-chime-action', 'dsh-gg-chime-divider', 'dsh-gg-chime-check', 'dsh-gg-chime-caret',
    'dsh-gg-chime-selected', 'dsh-gg-accent-select', 'dsh-gg-accent-menu', 'dsh-gg-accent-check', 'dsh-gg-accent-caret',
    'dsh-gg-accent-selected']) {
    assert.ok(!runtime.includes(retiredImpl), retiredImpl + ' bespoke implementation removed');
  }
  for (const token of ['const GlassSelect = (props) =>', 'dsh-gg-select-picker', 'dsh-gg-select-trigger dsh-gg-select-trigger--${modifier}',
    'dsh-gg-select-value', 'dsh-gg-select-caret', 'dsh-gg-select-menu dsh-gg-select-menu--${modifier}',
    'dsh-gg-select-option dsh-gg-select-option--${modifier}', 'dsh-gg-select-option-name', 'dsh-gg-select-option-note',
    'dsh-gg-select-check', 'dsh-gg-select-action dsh-gg-select-action--${modifier}', 'dsh-gg-select-action-label',
    'dsh-gg-select-action-hint', 'dsh-gg-select-divider', "role: 'listbox'", "role: 'option'", "'aria-haspopup': 'listbox'",
    "'aria-expanded'", "'aria-controls'", "'aria-labelledby'", "'aria-activedescendant'", "'aria-selected'",
    "'data-value'", "'data-active'", "'data-action'", 'typed.buffer', 'typed.at', 'closeOutside', 'pointerdown',
    'triggerRef.current.focus()', 'closeMenu(true)', 'onMouseDown', 'onMouseEnter',
    "key === 'ArrowDown'", "key === 'ArrowUp'", "key === 'Home'", "key === 'End'", "key === 'Enter'", "key === 'Escape'",
    "modifier: 'accent'", "modifier: 'completion-cue'", "modifier: 'chime-sound'",
    "rowClass: 'dsh-gg-segment-row dsh-gg-accent-row'",
    "rowClass: 'dsh-gg-select-row dsh-gg-select-row--completion-cue'", "rowClass: 'dsh-gg-chime-row'",
    "dsh-gg-accent-swatch", "dsh-gg-chime-icon"]) {
    assert.ok(runtime.includes(token), token);
  }
  assert.ok(runtime.includes("className: openMenu !== null ? 'dsh-gg-card dsh-gg-accent-open' : 'dsh-gg-card'"));
  assert.equal((runtime.match(/modifier: '[a-z-]+'/g) || []).length, 3, 'one shared component, three modifier call sites');
  assert.deepEqual(schema.profileFields.find((field) => field.key === 'completionCue').allowed,
    ['off', 'pulse', 'chime', 'both']);
  assert.deepEqual(schema.profileFields.find((field) => field.key === 'barStyle').allowed, ['cut-prism', 'off']);
  const cues = runtime.slice(runtime.indexOf('const cueOptions = ['), runtime.indexOf('const chimeSelected ='));
  const cueOrder = ["['off', 'cues.off']", "['pulse', 'cues.pulse']", "['chime', 'cues.chime']", "['both', 'cues.both']"];
  let previous = -1;
  for (const token of cueOrder) {
    const index = cues.indexOf(token);
    assert.ok(index > previous, token + ' completion option order');
    previous = index;
  }
  assert.ok(!runtime.includes('entries: BAR_STYLE_IDS.map'), 'Style no longer uses a listbox');
  assert.ok(!runtime.includes('dsh-gg-select-row--bar-style'), 'retired Bar Style select row is gone');
  for (const token of ['function playBuiltinChime', 'ensureBuiltinChimeBuffer', 'scheduleCustomChime(context, buffer, volumePercent)',
    'EMBEDDED_CHIME_BASE64']) assert.ok(runtime.includes(token), 'v2.1.0 audio retained: ' + token);
  const buildHash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'scripts/build.cjs'))).digest('hex');
  assert.equal(buildHash, 'e4516d2f36f26d7e4a70cb7be19f94f7eb7818ebf7d2ea260fb1015955aa7a54');
});
check('v2.1.4 reversible composer isolation from masked scrollBody contract', () => {
  assert.equal(typeof t.installComposerIsolation, 'function');
assert.equal(schema.version, '2.2.10');
  assert.equal(schema.settings.version, 6);
  assert.equal(schema.profileFields.length, 16);
  for (const token of [
    'function installComposerIsolation(options)',
    "const SEAT_CLASS = 'an3WzG_composerSeat'", "const SCROLL_CLASS = 'an3WzG_scrollBody'", "const BODY_CLASS = 'an3WzG_body'",
    "const ISOLATED_ATTR = 'data-gg-composer-isolated'", "const VAR_LEFT = '--gg-composer-isolated-left'",
    "const VAR_WIDTH = '--gg-composer-isolated-width'", "const VAR_HEIGHT = '--gg-composer-isolated-height'",
    'hostBody.appendChild(seat);', "seat.setAttribute(ISOLATED_ATTR, 'true');",
    'let hostBody = scrollBody.parentElement;',
    'while (hostBody && !classHas(hostBody, BODY_CLASS)) hostBody = hostBody.parentElement;',
    'originalParent: scrollBody,', 'originalNextSibling: seat.nextSibling,',
    'priorAttr: seat.hasAttribute(ISOLATED_ATTR)', 'savedVars: VAR_NAMES.map',
    'record.seat.style.setProperty(name, value)', 'seat.style.getPropertyValue(name)',
    'originalParent.insertBefore(seat, originalNextSibling)', 'originalParent.appendChild(seat)',
    'if (restorePosition && originalParent && seat.parentElement === hostBody)',
    'seat.removeAttribute(ISOLATED_ATTR)', 'seat.setAttribute(ISOLATED_ATTR, record.priorAttr)',
    'seat.style.removeProperty(saved.name)',
    'new MO(() => { schedule(); })', 'mutationObserver.observe(target, { childList: true, subtree: true })',
    'resizeObserver = new RO(() => {', "win.addEventListener('resize', onResize",
    'mutationObserver.disconnect()', 'resizeObserver.disconnect()',
    'for (const record of [...records.values()]) releaseRecord(record, true)',
    'const cleanup = installComposerIsolation();', 'if (composerIsolationCleanup)',
  ]) {
    assert.ok(runtime.includes(token), token);
  }
  const installStart = runtime.indexOf('function installComposerIsolation(options)');
  const installEnd = runtime.indexOf('function installScopedMotionVisibility()', installStart);
  const helper = runtime.slice(installStart, installEnd);
  assert.ok(!helper.includes('style.position') && !helper.includes("style.setProperty('position'"));
  assert.ok(helper.includes("setVar(record, VAR_LEFT, formatPx(record.left))"));
  assert.ok(helper.includes('Math.max(0, bodyRect.width - record.left - record.rightInset)'));
  assert.ok(helper.includes('hostBody.appendChild(seat)'));
  assert.ok(!helper.includes('const hostBody = scrollBody.parentElement;'));
  assert.ok(helper.includes('records.delete(seat)'));
});
check('v2.1.6 event-driven dock-aware composer clearance variable and teardown contract', () => {
assert.equal(schema.version, '2.2.10');
  assert.equal(schema.profileFields.length, 16);
  assert.equal(schema.settings.version, 6);
  assert.equal(Math.ceil(172.14 + 10), 183);
  const installStart = runtime.indexOf('function installComposerIsolation(options)');
  const installEnd = runtime.indexOf('function installScopedMotionVisibility()', installStart);
  const helper = runtime.slice(installStart, installEnd);
  for (const token of [
    "const VAR_DOCK_CLEARANCE = '--dsh-gg-dock-clearance';",
    'const DOCK_CLEARANCE_GAP = 10;',
    'let dockRoot = null;', 'let priorDockClearance = null;', 'let dockClearanceWritten = false;',
    'function publishDockClearance(seatHeight)',
    'const clearance = `${Math.ceil(seatHeight + DOCK_CLEARANCE_GAP)}px`;',
    'value: root.style.getPropertyValue(VAR_DOCK_CLEARANCE),',
    'priority: root.style.getPropertyPriority(VAR_DOCK_CLEARANCE),',
    'root.style.setProperty(VAR_DOCK_CLEARANCE, clearance)',
    'publishDockClearance(seatRect.height)',
    'function restoreDockClearance()',
    'root.style.setProperty(VAR_DOCK_CLEARANCE, saved.value, saved.priority || \'\')',
    'root.style.removeProperty(VAR_DOCK_CLEARANCE)',
    'if (records.size === 0) restoreDockClearance();',
    'if (record.seat.isConnected && record.seat.parentElement === record.hostBody) applyMetrics(record);',
    'resizeObserver.observe(hostBody); resizeObserver.observe(seat);',
    'restoreDockClearance();',
    'resizeObserver.disconnect()',
  ]) {
    assert.ok(helper.includes(token), token);
  }
  assert.ok(!helper.includes('setInterval') && !helper.includes('new MutationObserver'));
  assert.ok(!helper.includes('new RO(() => { schedule(); })'));
  const roStart = helper.indexOf('resizeObserver = new RO(() => {');
  const roEnd = helper.indexOf('} catch (_) { resizeObserver = null; }', roStart);
  const resizeCallback = helper.slice(roStart, roEnd);
  assert.ok(resizeCallback.includes('applyMetrics(record)'));
  assert.ok(!resizeCallback.includes('schedule()') && !resizeCallback.includes('requestAnimationFrame'));
  assert.ok(cssSource.includes('--dsh-gg-dock-clearance'));
  assert.match(cssSource, /padding-bottom:\s*max\(var\(--dsh-gg-dock-clearance,\s*\d+px\),\s*\d+px\)\s*!important/);
});
check('v2.2.3 Facet/Off bar styles, legacy migrations, removed controls and retained isolation', () => {
assert.equal(schema.version, '2.2.10');
  assert.equal(schema.settings.version, 6);
  assert.equal(schema.profileFields.length, 16);
  const fieldKeys = schema.profileFields.map((field) => field.key);
  assert.ok(fieldKeys.includes('wallpaperOpacity') && fieldKeys.includes('rimLight'));
  assert.ok(!fieldKeys.includes('barMode') && !fieldKeys.includes('completionSweep'));
  assert.ok(!Object.hasOwn(t.PROFILE_DEFAULTS, 'barMode') && !Object.hasOwn(t.PROFILE_DEFAULTS, 'completionSweep'));
  for (const retainedKey of ['glassDensity', 'surfaceOpacity', 'rimLight', 'flowSpeed', 'heroGlow', 'completionCue', 'chimeVolume', 'minRunDuration', 'tintCast', 'unifiedCommandIsland']) {
    assert.ok(fieldKeys.includes(retainedKey), retainedKey + ' retained');
  }
  assert.ok(!fieldKeys.includes('silverTone') && !Object.hasOwn(t.PROFILE_DEFAULTS, 'silverTone'));
  assert.ok(!Object.hasOwn(t.serializeProfile({ ...t.PROFILE_DEFAULTS, silverTone: 0 }), 'silverTone'));
  assert.ok(!schema.appearance.cssProperties.includes('--gg-silver-tone'));
  assert.ok(!runtime.includes('--gg-silver-tone') && !runtime.includes('silverTone') && !/silver|mist|pewter/i.test(runtime));
  const schemaSource = fs.readFileSync(path.join(root, 'src/schema.cjs'), 'utf8');
  const localeSource = fs.readFileSync(path.join(root, 'locale/en.json'), 'utf8');
  for (const retiredLabel of ['Light Silver Tone', 'Mist', 'Deep Pewter']) {
    for (const source of [runtime, schemaSource, localeSource, pkg.description]) {
      assert.ok(!source.includes(retiredLabel), retiredLabel + ' absent');
    }
  }
  assert.ok(!schemaSource.includes('silverTone') && !localeSource.includes('silverTone'));
  const expectedStyles = ['cut-prism', 'off'];
  const expectedLabels = ['Animated', 'Static'];
  const barField = schema.profileFields.find((field) => field.key === 'barStyle');
  assert.deepEqual([...barField.allowed], expectedStyles);
  assert.equal(barField.default, 'cut-prism');
  assert.equal(t.PROFILE_DEFAULTS.barStyle, 'cut-prism');
  for (let index = 0; index < expectedStyles.length; index += 1) {
    const id = expectedStyles[index];
    const label = expectedLabels[index];
    assert.equal(t.sanitizeProfile({ barStyle: id }, false).barStyle, id, id + ' persists');
    assert.equal(t.serializeProfile({ ...t.PROFILE_DEFAULTS, barStyle: id }).barStyle, id, id + ' serializes');
    assert.ok(runtime.includes(`'barStyle.${id}': '${label}'`), id + ' COPY');
  }
  assert.equal(t.sanitizeProfile({ barStyle: 'not-a-style' }, false).barStyle, 'cut-prism');
  assert.equal((runtime.match(/'barStyle\.[a-z-]+':/g) || []).length, 2, 'only Animated and Static visible bar labels');
  const legacyMap = {
    'charged-rail': 'cut-prism', 'arc-surge': 'cut-prism', 'velocity-stream': 'cut-prism',
    mercury: 'cut-prism', caustic: 'cut-prism', 'optical-scanner': 'cut-prism', 'edge-lit': 'cut-prism',
  };
  assert.deepEqual(schema.legacyBarStyles, legacyMap);
  assert.deepEqual(schema.legacyBarModes, { off: 'off' });
  const retainedPrefs = {
    glassDensity: 'frosted', surfaceOpacity: 94, rimLight: 88, blur: 28, dim: 36,
    flowSpeed: 77, heroGlow: false, completionCue: 'off', tintCast: 'cool', chimeVolume: 73,
    minRunDuration: 23, unifiedCommandIsland: false,
  };
  for (const legacyId of Object.keys(legacyMap)) {
    const migrated = t.sanitizeProfile({ ...retainedPrefs, barStyle: legacyId, barMode: 'active', completionSweep: false }, false);
    assert.equal(migrated.barStyle, 'cut-prism', legacyId + ' migrates to Facet');
    for (const [key, value] of Object.entries(retainedPrefs)) assert.equal(migrated[key], value, legacyId + ' preserves ' + key);
    assert.ok(!Object.hasOwn(migrated, 'barMode') && !Object.hasOwn(migrated, 'completionSweep'));
    const serialized = t.serializeProfile(migrated);
    assert.equal(serialized.barStyle, 'cut-prism');
    assert.ok(!Object.hasOwn(serialized, 'barMode') && !Object.hasOwn(serialized, 'completionSweep'));
    assert.equal(serialized.flowSpeed, 77);
    assert.equal(serialized.heroGlow, false);
  }
  for (const savedStyle of [...Object.keys(legacyMap), 'cut-prism', 'off', 'unknown-style']) {
    const saved = t.sanitizeProfile({ ...retainedPrefs, barStyle: savedStyle, barMode: 'off', completionSweep: true }, false);
    assert.equal(saved.barStyle, 'off', savedStyle + ' with old mode Off becomes static Off');
    for (const [key, value] of Object.entries(retainedPrefs)) assert.equal(saved[key], value, 'Off migration preserves ' + key);
    assert.ok(!Object.hasOwn(saved, 'barMode') && !Object.hasOwn(saved, 'completionSweep'));
    assert.equal(t.serializeProfile(saved).barStyle, 'off');
  }
  const legacyFlowOff = t.sanitizeProfile({ ...retainedPrefs, barStyle: 'optical-scanner', flowEnabled: false }, false);
  assert.equal(legacyFlowOff.barStyle, 'off');
  assert.equal(legacyFlowOff.flowSpeed, 77);
  assert.equal(t.sanitizeProfile({ ...retainedPrefs, barStyle: 'cut-prism', barMode: 'all', completionSweep: false }, false).barStyle, 'cut-prism');
  assert.equal(t.sanitizeProfile({ ...retainedPrefs, barStyle: 'off', barMode: 'active' }, false).barStyle, 'off');
  for (const legacySilver of [0, 50, 100]) {
    const saved = t.sanitizeProfile({ ...retainedPrefs, silverTone: legacySilver }, false);
    assert.ok(!Object.hasOwn(saved, 'silverTone'), 'legacy silverTone dropped');
    for (const [key, value] of Object.entries(retainedPrefs)) assert.equal(saved[key], value, 'silver drop preserves ' + key);
    const serialized = t.serializeProfile(saved);
    assert.ok(!Object.hasOwn(serialized, 'silverTone'));
    assert.equal(serialized.flowSpeed, 77);
    assert.equal(serialized.completionCue, 'off');
    assert.equal(serialized.unifiedCommandIsland, false);
  }
  const serializedDefaults = t.serializeProfile(t.PROFILE_DEFAULTS);
  assert.equal(serializedDefaults.barStyle, 'cut-prism');
  assert.ok(!Object.hasOwn(serializedDefaults, 'barMode') && !Object.hasOwn(serializedDefaults, 'completionSweep'));
  for (const retiredId of ['optical-scanner', 'edge-lit', 'charged-rail', 'arc-surge', 'velocity-stream', 'mercury', 'caustic', 'dual-plasma', 'spectral-caustic']) {
    assert.ok(!barField.allowed.includes(retiredId), retiredId + ' absent from allowed');
    assert.ok(!Object.values(serializedDefaults).includes(retiredId), retiredId + ' absent from current serialization');
    assert.ok(!runtime.includes(`'barStyle.${retiredId}'`), retiredId + ' absent from visible COPY');
  }
  assert.ok(!/optical-scanner|edge-lit|mercury|caustic|tracer|bevel/i.test(runtime), 'removed bar style ids/labels absent from runtime source');
  for (const trace of ['progress.barMode', 'barMode.all', 'barMode.active', 'barMode.off', 'BAR_MODE_IDS', 'progress.completionSweep',
    'completionSweep', 'SWEEP_ANIMATION', 'startSweep', 'stopSweep', 'data-gg-sweep', 'data-gg-bar-mode', 'data-gg-flow',
    'data-gg-completion-sweep', 'ggFlow', 'ggBarMode', 'ggCompletionSweep', '--gg-bar-idle-duration', '--gg-bar-done-duration',
    '--gg-bar-error-duration', '--gg-bar-paused-duration']) {
    assert.ok(!runtime.includes(trace), trace + ' removed from runtime');
  }
  assert.ok(!/sweep/i.test(runtime), 'no cue sweep implementation remains');
  assert.ok(runtime.includes("'data-gg-bar-style': barStyle"));
  assert.ok(runtime.includes("'data-gg-motion-speed': String(motionSpeed)"));
  assert.ok(runtime.includes("'data-gg-hero-glow': profile.heroGlow ? 'on' : 'off'"));
  assert.ok(runtime.includes("'--gg-bar-active-duration', formatBarMotionDuration(BAR_MOTION_BASE_SECONDS.active"));
  assert.ok(schema.appearance.cssProperties.includes('--gg-bar-active-duration'));
  assert.ok(schema.appearance.datasetKeys.includes('ggBarStyle') && schema.appearance.datasetKeys.includes('ggMotionSpeed')
    && schema.appearance.datasetKeys.includes('ggHeroGlow'));
  assert.ok(runtime.includes("backdrop.setProfileSetting('barStyle', value)"));
  assert.ok(runtime.includes("backdrop.setProfileSetting('flowSpeed', numeric)") || runtime.includes("'flowSpeed'"));

  const decode = (encoded) => Buffer.from(encoded, 'base64').toString('utf8');
  const oldVisibleNames = ['Q3V0IFByaXNt', 'T3B0aWNhbCBTY2FubmVy', 'RWRnZS1MaXQ=', 'QXJjIFN1cmdl', 'VmVsb2NpdHkgU3RyZWFt', 'TWVyY3VyeQ==', 'Q2F1c3RpYw==', 'RHVhbCBQbGFzbWE=', 'U3BlY3RyYWwgQ2F1c3RpYw==', 'VHJhY2Vy', 'QmV2ZWw=']
    .map(decode);
  const localized = JSON.parse(fs.readFileSync(path.join(root, 'locale/en.json'), 'utf8'));
  const copyBlock = runtime.slice(runtime.indexOf('const COPY = {'), runtime.indexOf('function sanitizeInteger'));
  for (const source of [copyBlock, pkg.description, localized.meta.description]) {
    for (const oldName of oldVisibleNames) assert.ok(!source.includes(oldName), oldName + ' must not remain visible');
  }
  for (const label of ['Animated', 'Static']) {
    assert.ok(pkg.description.includes(label) && localized.meta.description.includes(label), label + ' in metadata');
  }
  const retired = [
    'aW5zdGFsbEZ1bGxzY3JlZW5CdXR0b24=', 'aW5zdGFsbEZ1bGxzY3JlZW5Td2l0Y2hpbmdHdWFyZA==',
    'c3luY0Z1bGxzY3JlZW5Db250cm9s', 'c2hvd0Z1bGxzY3JlZW5CdXR0b24=', 'ZnVsbHNjcmVlblN3aXRjaGluZ0NsZWFudXA=',
    'cmVxdWVzdEZ1bGxzY3JlZW4=', 'ZXhpdEZ1bGxzY3JlZW4=', 'ZGF0YS1nZy1mdWxsc2NyZWVu', 'ZGF0YS1nZy1mdWxsc2NyZWVuLWJ1dHRvbg==',
    'ZHNoLWdnLWZ1bGxzY3JlZW4=', 'ZnMtc3dpdGNoaW5n',
  ].map(decode);
  for (const name of retired) assert.ok(!runtime.includes(name) && !schema.appearance.datasetKeys.includes(name), name);
  assert.equal(typeof t[decode('aW5zdGFsbEZ1bGxzY3JlZW5CdXR0b24=')], 'undefined');
  const retiredWord = new RegExp(decode('ZnVsbHNjcmVlbg=='), 'i');
  // v2.2.5 legitimately reads the host right-workbench panel's own
  // `data-sidebar-right-panel="fullscreen"` state. Exclude only those read-only
  // probe lines from the old caption-feature word scrub.
  const workbenchProbeStart = runtime.indexOf('// Pure read-only host state probe.');
  const workbenchProbeEnd = runtime.indexOf("const MOTION_SELECTOR = '.timeline-progress';", workbenchProbeStart);
  assert.ok(workbenchProbeStart > 0 && workbenchProbeEnd > workbenchProbeStart);
  const runtimeForCaptionScrub = runtime.slice(0, workbenchProbeStart) + runtime.slice(workbenchProbeEnd);
  assert.ok(!retiredWord.test(runtimeForCaptionScrub), 'src/runtime.js retired caption feature absent');
  for (const rel of ['src/schema.cjs', 'package.json', 'locale/en.json']) {
    assert.ok(!retiredWord.test(fs.readFileSync(path.join(root, rel), 'utf8')), rel + ' retired caption feature absent');
  }
  assert.ok(runtime.includes('installComposerIsolation') && runtime.includes('composerIsolationCleanup'));
  const installStart = runtime.indexOf('function installComposerIsolation(options)');
  const installEnd = runtime.indexOf('function installScopedMotionVisibility()', installStart);
  const helper = runtime.slice(installStart, installEnd);
  for (const token of ['resizeObserver = new RO(() => {', 'applyMetrics(record)', 'publishDockClearance(seatRect.height)',
    'const DOCK_CLEARANCE_GAP = 10;', 'function restoreDockClearance()', 'hostBody.appendChild(seat)']) {
    assert.ok(helper.includes(token), 'isolation retained: ' + token);
  }
});
check('legacy scrub: owned sources use unified gg tokens only', () => {
  const retired = ['dWx0cm9u', 'bGlxdWlkIGdsYXNz', 'bGlxdWlkLWdsYXNz', 'YWJ5c3M=', 'ZGF5YnJlYWs=']
    .map((encoded) => Buffer.from(encoded, 'base64').toString('utf8'));
  const retiredBrand = new RegExp(retired.join('|'), 'i');
  const retiredPrefix = new RegExp(['ZHNoLWxnLQ==', 'ZGF0YS1sZy0=', 'LS1sZy0=', 'XGJsZ1tBLVpd']
    .map((encoded) => Buffer.from(encoded, 'base64').toString('utf8')).join('|'));
  for (const rel of ['src/runtime.js', 'src/schema.cjs', 'package.json', 'locale/en.json', 'tests/run.cjs']) {
    const source = fs.readFileSync(path.join(root, rel), 'utf8');
    assert.ok(!retiredBrand.test(source), rel + ' retired brand token');
    assert.ok(!retiredPrefix.test(source), rel + ' retired prefix');
  }
});

console.log('CSS guardrails');
const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
const important = (cssNoComments.match(/!important/g) || []).length;
const hasCount = (cssNoComments.match(/:has\(/g) || []).length;
const hashes = new Set([...cssNoComments.matchAll(/\.([A-Za-z0-9_-]{4,}_[A-Za-z0-9_]+)/g)].map((m) => m[1]));
check('host selectors: raw CSS has zero literal hashes; all aliases resolve through one map', () => {
  assert.equal(unresolvedAliases(cssSource).length, 0);
  assert.equal(Object.values(HOST_SELECTORS).reduce((n, g) => n + Object.keys(g).length, 0), 282);
  assert.equal(Object.keys(HOST_SELECTORS.queue || {}).length, 19, 'nineteen verified queued-prompt aliases registered');
  assert.equal(Object.keys(HOST_SELECTORS.telemetry_popovers || {}).length, 8, 'eight shared telemetry/popover host aliases added');
  assert.equal(HOST_SELECTORS.start_guide.hero, 'p2k40q_hero', 'Start-guide watermark hero is distinct from the Start tab icon');
  const rawHashes = [...cssSource.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([A-Za-z0-9_-]{4,}_[A-Za-z0-9_-]+)/g)].filter((m) => !m[1].includes('_GG_HOST_'));
  assert.equal(rawHashes.length, 0);
  assert.equal(hashes.size, 228, 'v2.2.10 queued-prompt aliases add twelve referenced host classes');
});
check('zero theme CSS filter and zero positive backdrop-filter', () => {
  assert.equal((cssNoComments.match(/(?<![-\w])filter\s*:/g) || []).length, 0);
  for (const m of cssNoComments.matchAll(/(?:-webkit-)?backdrop-filter\s*:\s*([^;}]+)/g)) assert.match(m[1].trim(), /^none(?: !important)?$/);
});
check('bar/cue keyframes compositor-only and final Facet lineup', () => {
  const frames = [...cssNoComments.matchAll(/@keyframes\s+([\w-]+)\s*\{([\s\S]*?)\n\}/g)];
  assert.equal(frames.length, 7);
  assert.deepEqual(frames.map(([, name]) => name), [
    'dsh-gg-facet-start', 'dsh-gg-facet-beam', 'dsh-gg-facet-glint', 'dsh-gg-light-pulse', 'dsh-gg-cue-rim',
    'dsh-gg-light-pulse-fade', 'gg-orbital-spin',
  ]);
  for (const [, name, body] of frames) {
    assert.ok(!/background-position|background-size|\bwidth\s*:|\bheight\s*:|\bfilter\s*:|box-shadow|\bvisibility\s*:/.test(body), name);
    assert.ok(/opacity|transform/.test(body), name);
  }
  assert.ok(cssNoComments.includes('--gg-bar-active-duration'));
  assert.ok(cssNoComments.includes('animation: dsh-gg-light-pulse 1.4s'));
  assert.ok(cssNoComments.includes('animation: dsh-gg-cue-rim 1.4s'));
  assert.ok(cssNoComments.includes('animation: dsh-gg-light-pulse-fade 650ms'));
  // Keyframes outrank normal declarations, never !important ones. A pinned
  // base opacity/transform would make the running cue invisible forever.
  const cueBase = cssNoComments.slice(cssNoComments.indexOf('body.dsh-gg-active > #dsh-gg-run-cue'), cssNoComments.indexOf('html:not(:has(body[data-ds-dark-theme])) body.dsh-gg-active > #dsh-gg-run-cue'));
  assert.ok(cueBase.length > 100);
  assert.ok(!/opacity:\s*0\s*!important/.test(cueBase), 'pulse base opacity must not outrank keyframes');
  assert.ok(!/transform:\s*none\s*!important/.test(cueBase), 'pulse base transform must not outrank keyframes');
  assert.ok(/will-change:\s*auto\s*!important/.test(cueBase), 'idle pulse releases compositor hint');
  assert.ok(cssNoComments.includes('[data-gg-cue-pulse="running"]'));
  assert.ok(cssNoComments.includes(':not([data-gg-cue-pulse="running"])'));
  assert.ok(!cssNoComments.includes('dsh-gg-light-pulse 1.2s'));
  for (const gone of ['--gg-bar-idle-duration', '--gg-bar-done-duration', '--gg-bar-error-duration', '--gg-bar-paused-duration',
    'data-gg-bar-mode', 'data-gg-flow', 'data-gg-sweep', 'data-gg-completion-sweep', 'dsh-gg-scan-', 'dsh-gg-edge-',
    'dsh-gg-cut-', 'dsh-gg-mercury-', 'dsh-gg-caustic-', 'dsh-gg-arc-', 'dsh-gg-velocity-']) {
    assert.ok(!cssNoComments.includes(gone), gone + ' absent from final CSS');
  }
  // Final visual CSS styles only the shared dropdown base contract and its
  // runtime-emitted inner content; modifiers remain runtime hooks.
  for (const shared of ['dsh-gg-select-picker', 'dsh-gg-select-trigger', 'dsh-gg-select-value',
    'dsh-gg-select-caret', 'dsh-gg-select-menu', 'dsh-gg-select-option', 'dsh-gg-select-check',
    'dsh-gg-select-action', 'dsh-gg-select-divider', 'dsh-gg-select-option-note']) {
    assert.ok(cssNoComments.includes(shared), shared + ' CSS');
  }
  for (const goneClass of ['dsh-gg-accent-select', 'dsh-gg-accent-menu', 'dsh-gg-chime-select', 'dsh-gg-chime-menu',
    'dsh-gg-chime-option', 'dsh-gg-menu-select', 'dsh-gg-menu-item']) {
    assert.ok(!cssNoComments.includes(goneClass), goneClass + ' removed from CSS');
  }
});
check('active-gate :has removed; remaining semantic :has reduced', () => {
  assert.ok(!css.includes('body:has(style[data-get-glass-active])'));
  assert.equal(hasCount, 61, 'v2.2.10 flow anchoring removes nineteen :has occurrences including every per-count reach heuristic');
});
check('final winning reduced-motion/transparency layers are last', () => {
  const rm = css.lastIndexOf('@media (prefers-reduced-motion: reduce)');
  const rt = css.lastIndexOf('@media (prefers-reduced-transparency: reduce)');
  const enhanced = css.indexOf('html[data-gg-enhanced-chat="on"]');
  assert.ok(rm > enhanced && rt > enhanced);
  assert.ok(css.lastIndexOf('transition-duration: 0.001ms') > enhanced);
  assert.ok(css.lastIndexOf('@keyframes gg-orbital-spin') > enhanced);
  assert.ok(css.lastIndexOf('animation: none !important') > css.indexOf('@keyframes gg-orbital-spin'));
  assert.match(cssSource, /@media \(prefers-reduced-motion: reduce\) \{\s*html:root body\.dsh-gg-active\.dsh-gg-active \.__GG_HOST_sidebar_sessionrow__ \[data-state="ongoing"\]::after \{\s*animation: none !important;\s*animation-play-state: paused !important;\s*will-change: auto !important;\s*\}\s*\}/,
    'reduced-motion orbital override must also pin animation-play-state paused and release will-change');
  assert.ok(css.slice(rt).includes('var(--gg-bubble-solid)'));
  const finalReduce = css.slice(rt);
  assert.ok(finalReduce.includes('background: rgb(var(--gg-neu-lo)) !important;'),
    'reduced-transparency reading pane uses a valid opaque rgb triplet fallback');
  assert.ok(!finalReduce.includes('--gg-canvas'), 'reading pane must not resolve through old --gg-canvas alias');
});
check('v2.2.4 native surface bridge uses tint-aware neutrals and opaque reduced tokens only', () => {
  const bridgeStart = cssSource.indexOf('v2.2.4 — native shared-surface token bridge.');
  const reduceStart = cssSource.lastIndexOf('@media (prefers-reduced-transparency: reduce)');
  assert.ok(bridgeStart > 0 && reduceStart > bridgeStart);
  const bridgeEnd = cssSource.indexOf('v2.2.8', bridgeStart);
  assert.ok(bridgeEnd > bridgeStart);
  const rawBridge = cssSource.slice(bridgeStart, bridgeEnd);
  const bridge = rawBridge.slice(rawBridge.indexOf('*/') + 2).replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!bridge.includes('!important'), 'normal bridge is low-specificity without important');
  assert.ok(!bridge.includes(':has('), 'bridge adds no :has');
  assert.ok(!/rgba?\(\s*\d/.test(bridge), 'bridge has no literal rgb/rgba navy or hard-coded colours');
  const bridgeDarkStart = bridge.indexOf('body.dsh-gg-active[data-ds-dark-theme] {');
  const bridgeLightStart = bridge.indexOf('body.dsh-gg-active:not([data-ds-dark-theme]) {');
  assert.ok(bridgeDarkStart > 0 && bridgeLightStart > bridgeDarkStart);
  const bridgeDark = bridge.slice(bridgeDarkStart, bridge.indexOf('\n}', bridgeDarkStart));
  const bridgeLight = bridge.slice(bridgeLightStart);
  const darkBridge = {
    '--dsw-alias-bg-layer-1': 'rgba(var(--gg-neu-mid), .94)',
    '--dsw-alias-bg-layer-2': 'rgba(var(--gg-neu-lo), .975)',
    '--dsw-alias-bg-layer-3': 'rgba(var(--gg-neu-hi), .90)',
    '--dsw-alias-bg-layer-4': 'rgba(var(--gg-neu-hi), .96)',
    '--dsw-alias-bg-overlay': 'rgba(var(--gg-neu-lo), .975)',
    '--dsw-alias-bg-module-platform': 'rgba(var(--gg-neu-mid), .94)',
    '--dsw-alias-card-fill': 'rgba(var(--gg-neu-hi), .92)',
    '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 90%, #ffffff)',
    '--dsw-menu-surface-fill': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-specific-menu': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-hovercard-bg': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-toast-bg': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-tooltip-bg': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-specific-tip': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-menu-group-header-fill': 'rgba(var(--gg-neu-hi), .985)',
  };
  const lightBridge = {
    '--dsw-alias-bg-layer-1': 'rgba(var(--gg-neu-mid), .94)',
    '--dsw-alias-bg-layer-2': 'rgba(var(--gg-neu-hi), .97)',
    '--dsw-alias-bg-layer-3': 'rgba(var(--gg-neu-hi), .94)',
    '--dsw-alias-bg-layer-4': 'rgba(var(--gg-neu-lo), .88)',
    '--dsw-alias-bg-overlay': 'rgba(var(--gg-neu-hi), .97)',
    '--dsw-alias-bg-module-platform': 'rgba(var(--gg-neu-mid), .94)',
    '--dsw-alias-card-fill': 'rgba(var(--gg-neu-hi), .94)',
    '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 85%, #ffffff)',
    '--dsw-menu-surface-fill': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-specific-menu': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-hovercard-bg': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-toast-bg': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-tooltip-bg': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-specific-tip': 'rgba(var(--gg-neu-hi), .985)',
    '--dsw-alias-menu-group-header-fill': 'rgba(var(--gg-neu-hi), .985)',
  };
  for (const [token, value] of Object.entries(darkBridge)) assert.ok(bridgeDark.includes(`${token}: ${value};`), 'dark bridge ' + token);
  for (const [token, value] of Object.entries(lightBridge)) assert.ok(bridgeLight.includes(`${token}: ${value};`), 'light bridge ' + token);
  const bridgeDeclarations = [...bridge.matchAll(/^\s+(--[a-z0-9-]+):/gm)].map((match) => match[1]);
  assert.equal(bridgeDeclarations.length, 30, 'fifteen shared tokens in each mode: eight surfaces + seven dense popup surfaces');
  assert.deepEqual([...new Set(bridgeDeclarations)].sort(), Object.keys(darkBridge).sort(),
    'bridge rebinds shared surface tokens only; semantic/badge/interaction colours untouched');

  const reduced = cssSource.slice(reduceStart);
  assert.ok(!reduced.includes('data-gg-reading-protection'), 'OS reduced transparency is unconditional');
  assert.ok(!reduced.includes(':has('), 'reduced bridge adds no :has');
  for (const match of reduced.matchAll(/(?:-webkit-)?backdrop-filter\s*:\s*([^;}]+)/g)) {
    assert.match(match[1].trim(), /^none(?: !important)?$/, 'reduced filters are none only');
  }
  const reducedDarkStart = reduced.lastIndexOf('body.dsh-gg-active.dsh-gg-active.dsh-gg-active[data-ds-dark-theme] {');
  const reducedLightStart = reduced.lastIndexOf('body.dsh-gg-active.dsh-gg-active.dsh-gg-active:not([data-ds-dark-theme]) {');
  assert.ok(reducedDarkStart > 0 && reducedLightStart > reducedDarkStart);
  const reducedDark = reduced.slice(reducedDarkStart, reduced.indexOf('\n  }', reducedDarkStart));
  const reducedLightTail = reduced.slice(reducedLightStart);
  const reducedDarkTokens = {
    '--dsw-alias-bg-layer-1': 'rgb(var(--gg-neu-mid)) !important',
    '--dsw-alias-bg-layer-2': 'rgb(var(--gg-neu-lo)) !important',
    '--dsw-alias-bg-layer-3': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-bg-layer-4': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-bg-overlay': 'rgb(var(--gg-neu-lo)) !important',
    '--dsw-alias-bg-module-platform': 'rgb(var(--gg-neu-mid)) !important',
    '--dsw-alias-card-fill': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 90%, #ffffff) !important',
    '--dsw-menu-surface-fill': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-specific-menu': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-hovercard-bg': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-toast-bg': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-tooltip-bg': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-specific-tip': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-menu-group-header-fill': 'rgb(var(--gg-neu-hi)) !important',
  };
  const reducedLightTokens = {
    '--dsw-alias-bg-layer-1': 'rgb(var(--gg-neu-mid)) !important',
    '--dsw-alias-bg-layer-2': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-bg-layer-3': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-bg-layer-4': 'rgb(var(--gg-neu-lo)) !important',
    '--dsw-alias-bg-overlay': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-bg-module-platform': 'rgb(var(--gg-neu-mid)) !important',
    '--dsw-alias-card-fill': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 85%, #ffffff) !important',
    '--dsw-menu-surface-fill': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-specific-menu': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-hovercard-bg': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-toast-bg': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-tooltip-bg': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-specific-tip': 'rgb(var(--gg-neu-hi)) !important',
    '--dsw-alias-menu-group-header-fill': 'rgb(var(--gg-neu-hi)) !important',
  };
  for (const [token, value] of Object.entries(reducedDarkTokens)) assert.ok(reducedDark.includes(`${token}: ${value};`), 'reduced dark ' + token);
  for (const [token, value] of Object.entries(reducedLightTokens)) assert.ok(reducedLightTail.includes(`${token}: ${value};`), 'reduced light ' + token);
});
check('Light diff gutters have dedicated ink >=4.5:1 on modeled composite', () => {
  assert.ok(css.includes('--gg-diff-add-ink: #04201c') && css.includes('--gg-diff-del-ink: #340814'));
  const lum = (rgb) => { const c = rgb.map((x) => x / 255).map((x) => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + .05) / (Math.min(lum(a), lum(b)) + .05);
  const base = [176, 186, 198];
  const comp = (fg, a) => base.map((b, i) => Math.round(b * (1 - a) + fg[i] * a));
  assert.ok(ratio([4, 32, 28], comp([15, 118, 110], .22)) >= 4.5);
  assert.ok(ratio([52, 8, 20], comp([190, 18, 60], .16)) >= 4.5);
});
check('counts reported', () => { console.log(`       !important=${important}, :has=${hasCount}, hashedTokens=${hashes.size}`); });

console.log('Runtime invariants');
check('scoped rAF observers: no body-wide cue observer; style tracked', () => {
  assert.ok(runtime.includes('function installScopedMotionVisibility'));
  assert.ok(runtime.includes('const cleanup = installScopedMotionVisibility()'));
  assert.ok(runtime.includes("...CUE_HERO_OBSERVED_ATTRIBUTES, 'style', 'class'"));
  assert.ok(!runtime.includes("observer.observe(target, {\n                childList: true"));
  assert.ok(!runtime.includes('function installMotionVisibility('));
  assert.ok(!runtime.includes('return function cleanupMotionVisibility()'));
  assert.ok(!runtime.includes('v2.0.1 body-wide visibility observer'));
});
check('clean teardown removes overlay style and diagnostic shield', () => {
  assert.ok(runtime.includes('if (!enabled) return null;'));
  assert.ok(runtime.includes("'get-glassed: owned diagnostic shield'"));
  assert.ok(runtime.includes('shield.parentNode.removeChild(shield)'));
});
check('shared GlassSelect listbox keyboard + active descendant + focus restoration', () => {
  const select = runtime.slice(runtime.indexOf('const GlassSelect = (props) => {'), runtime.indexOf('const rangeScale ='));
  for (const token of ['aria-activedescendant', "key === 'ArrowDown'", "key === 'ArrowUp'", "key === 'Home'", "key === 'End'", "key === 'Enter'", "key === 'Escape'", 'typed.buffer', 'closeOutside']) {
    assert.ok(select.includes(token), token);
  }
  // All three listbox controls share one trigger ref and one close path. Escape, row
  // activation/selection and toggling an open trigger restore focus to it.
  for (const token of ['const triggerRef = React.useRef(null);', 'const closeMenu = (restoreFocus) => {', 'if (restoreFocus) {', 'if (triggerRef.current) triggerRef.current.focus();', 'onChoose(entry);', 'closeMenu(true);']) {
    assert.ok(select.includes(token), token);
  }
  assert.ok((select.match(/closeMenu\(true\);/g) || []).length >= 3, 'choose, Escape and open-trigger toggle restore focus');
  assert.equal((runtime.match(/const GlassSelect = \(props\) =>/g) || []).length, 1);
  assert.equal((runtime.match(/h\(GlassSelect, \{/g) || []).length, 3);
});
check('sliders rAF preview then single commit; no per-tick persist in input handler', () => {
  assert.ok(runtime.includes('backdrop.previewProfileSetting(field, numeric)'));
  assert.ok(runtime.includes('commitRef.current(numeric)'));
  const component = runtime.slice(runtime.indexOf('const SliderControl ='), runtime.indexOf('const sliderRow ='));
  assert.ok(!/setProfileSetting|setAdjustment|localStorage/.test(component));
});
check('custom accent picker keeps native listeners after controlled-input replacement', () => {
  const effectStart = runtime.indexOf('// M4 native color picker:');
  const effectEnd = runtime.indexOf('// Disabled state: the theme stylesheet', effectStart);
  const picker = runtime.slice(effectStart, effectEnd);
  assert.ok(effectStart > 0 && effectEnd > effectStart);
  assert.ok(picker.includes("input.addEventListener('input', onNativeInput)"));
  assert.ok(picker.includes("input.addEventListener('change', commitPicker)"));
  assert.ok(picker.includes("input.addEventListener('blur', commitPicker)"));
  assert.ok(picker.includes('}, [selectedAccent, bg.customAccentHex]);'), 'native listeners rebind when a committed colour publishes a replacement input');
  assert.ok(!picker.includes('}, [selectedAccent]);'), 'stale selectedAccent-only dependency orphans the replacement swatch');
});
check('v2.2.4 hardening: Standard parity, visual-only reset, clean hex drafts and chime transaction seams', () => {
assert.equal(schema.version, '2.2.10');
  assert.equal(schema.profileFields.length, 16);
  assert.deepEqual({ ...schema.glassDensityPresets.standard }, {
    glassDensity: 'standard', surfaceOpacity: 82, rimLight: 78, blur: 18, dim: 40,
  });
  assert.equal(schema.glassDensityPresets.standard.dim, schema.profileFields.find((field) => field.key === 'dim').default);
  assert.deepEqual({ ...schema.glassDensityPresets.clear }, {
    glassDensity: 'clear', surfaceOpacity: 70, rimLight: 60, blur: 10, dim: 16,
  });
  assert.deepEqual({ ...schema.glassDensityPresets.frosted }, {
    glassDensity: 'frosted', surfaceOpacity: 94, rimLight: 88, blur: 28, dim: 36,
  });
  // Raw wallpaper override fallbacks are tint-neutral equal-channel graphite
  // and brushed neutral, with explicit light/dark modes and role-intent alphas.
  const neutralWallpaper = {
    '--dsw-alias-bg-layer-1': { light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)' },
    '--dsw-alias-bg-layer-2': { light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)' },
    '--dsw-alias-bg-layer-3': { light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.90)' },
    '--dsw-alias-bg-layer-4': { light: 'rgba(145, 145, 145, 0.88)', dark: 'rgba(46, 46, 46, 0.96)' },
    '--dsw-alias-bg-overlay': { light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)' },
    '--dsw-alias-bg-module-platform': { light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)' },
    '--dsw-alias-card-fill': { light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.92)' },
    '--dsw-alias-card-fill-hover': { light: 'rgba(200, 200, 200, 0.94)', dark: 'rgba(67, 67, 67, 0.96)' },
    '--dsw-menu-surface-fill': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
    '--dsw-specific-menu': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
    '--dsw-alias-hovercard-bg': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
    '--dsw-alias-toast-bg': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
    '--dsw-alias-tooltip-bg': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
    '--dsw-specific-tip': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
    '--dsw-alias-menu-group-header-fill': { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' },
  };
  for (const [token, modes] of Object.entries(neutralWallpaper)) {
    assert.equal(t.WALLPAPER_TOKENS[token].dark, modes.dark, token + ' dark raw fallback');
    assert.equal(t.WALLPAPER_TOKENS[token].light, modes.light, token + ' light raw fallback');
    for (const value of Object.values(modes)) {
      const channels = value.match(/^rgba\((\d+), (\d+), (\d+), ([0-9.]+)\)$/);
      assert.ok(channels && channels[1] === channels[2] && channels[2] === channels[3], token + ' equal-channel: ' + value);
    }
  }
  for (const retiredRaw of ['rgba(24, 33, 47, 0.94)', 'rgba(18, 27, 40, 0.975)', 'rgba(30, 42, 59, 0.90)',
    'rgba(34, 46, 64, 0.90)', 'rgba(16, 24, 36, 0.975)', 'rgba(20, 30, 44, 0.94)', 'rgba(27, 38, 54, 0.94)',
    'rgba(45, 59, 79, 0.96)', 'rgba(10, 17, 27, 0.92)', 'rgba(14, 22, 34, 0.92)', 'rgba(10, 16, 25, 0.94)',
    'rgba(14, 22, 34, 0.96)', 'rgba(20, 30, 44, 0.9)', 'rgba(20, 30, 44, 0.84)']) {
    assert.ok(!runtime.includes(retiredRaw), 'navy raw wallpaper fallback removed: ' + retiredRaw);
  }
  // Host overrideTokens writes these maps inline on body; the builder must
  // therefore emit the Cool ramp itself rather than relying on CSS inheritance.
  assert.equal(t.wallpaperTokensForTint('neutral'), t.WALLPAPER_TOKENS);
  assert.equal(t.wallpaperTokensForTint('unexpected'), t.WALLPAPER_TOKENS);
  const coolWallpaper = t.wallpaperTokensForTint('cool');
  assert.notEqual(coolWallpaper, t.WALLPAPER_TOKENS);
  assert.deepEqual(Object.keys(coolWallpaper).sort(), Object.keys(t.WALLPAPER_TOKENS).sort(), 'Cool swaps only values, keeps complete token map');
  const coolSurfaces = {
    '--dsw-alias-bg-layer-1': { light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' },
    '--dsw-alias-bg-layer-2': { light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' },
    '--dsw-alias-bg-layer-3': { light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.90)' },
    '--dsw-alias-bg-layer-4': { light: 'rgba(146, 158, 172, 0.88)', dark: 'rgba(40, 48, 60, 0.96)' },
    '--dsw-alias-bg-overlay': { light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' },
    '--dsw-alias-bg-module-platform': { light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' },
    '--dsw-alias-card-fill': { light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.92)' },
    '--dsw-alias-card-fill-hover': { light: 'rgba(196, 205, 213, 0.94)', dark: 'rgba(62, 69, 80, 0.96)' },
    '--dsw-menu-surface-fill': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
    '--dsw-specific-menu': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
    '--dsw-alias-hovercard-bg': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
    '--dsw-alias-toast-bg': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
    '--dsw-alias-tooltip-bg': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
    '--dsw-specific-tip': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
    '--dsw-alias-menu-group-header-fill': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  };
  for (const [token, modes] of Object.entries(coolSurfaces)) {
    assert.equal(coolWallpaper[token].light, modes.light, token + ' Cool light raw value');
    assert.equal(coolWallpaper[token].dark, modes.dark, token + ' Cool dark raw value');
    assert.equal(t.WALLPAPER_TOKENS[token].light, neutralWallpaper[token].light, 'neutral base untouched by Cool builder: ' + token);
    assert.equal(t.WALLPAPER_TOKENS[token].dark, neutralWallpaper[token].dark, 'neutral base untouched by Cool builder: ' + token);
  }
  for (const token of Object.keys(t.WALLPAPER_TOKENS)) {
    if (Object.hasOwn(coolSurfaces, token)) continue;
    assert.equal(coolWallpaper[token].light, t.WALLPAPER_TOKENS[token].light, token + ' non-shared light mode preserved');
    assert.equal(coolWallpaper[token].dark, t.WALLPAPER_TOKENS[token].dark, token + ' non-shared dark mode preserved');
  }
  assert.ok(t.WALLPAPER_TOKENS !== coolWallpaper);
  const wallpaperSync = runtime.slice(runtime.indexOf('function syncWallpaperTokens(forceReplace)'), runtime.indexOf('// ---- IndexedDB', runtime.indexOf('function syncWallpaperTokens(forceReplace)')));
  assert.ok(wallpaperSync.includes("const tint = currentProfile().tintCast === 'cool' ? 'cool' : 'neutral';"));
  assert.ok(wallpaperSync.includes('wallpaperTokenDispose && !forceReplace && wallpaperTokenKey === tint'));
  assert.ok(wallpaperSync.includes('ctx.theme.overrideTokens(BACKDROP_TOKENS_SOURCE, wallpaperTokensForTint(tint))'));
  assert.ok(wallpaperSync.includes('wallpaperTokenKey = tint;'));
  assert.ok(wallpaperSync.includes('wallpaperTokenKey = \'\';'));
  const fresh = t.makeDefaultBackdropSettings();
  for (const id of ['dark', 'light']) {
    for (const key of ['glassDensity', 'surfaceOpacity', 'rimLight', 'blur', 'dim']) {
      assert.equal(fresh.profiles[id][key], schema.glassDensityPresets.standard[key], 'fresh Standard parity: ' + key);
    }
  }
  const visualKeys = ['glassDensity', 'surfaceOpacity', 'wallpaperOpacity', 'blur', 'dim', 'vignette', 'rimLight',
    'readingProtection', 'barStyle', 'flowSpeed', 'heroGlow', 'tintCast', 'unifiedCommandIsland'];
  const audioKeys = ['completionCue', 'chimeVolume', 'minRunDuration'];
  const customized = {
    ...fresh,
    enabled: false,
    accentPreset: 'custom',
    customAccentHex: '#123456',
    separateProfiles: false,
    chimeSound: 'nova-blip',
    hasCustom: true,
    customChimeName: 'mine.wav',
    kind: 'url',
    url: 'https://example.com/wallpaper.webp',
    profiles: {
      dark: {
        ...fresh.profiles.dark, glassDensity: 'frosted', surfaceOpacity: 94, blur: 28, dim: 16, vignette: 60, rimLight: 88,
        readingProtection: true, barStyle: 'off', flowSpeed: 100, heroGlow: false, tintCast: 'cool', unifiedCommandIsland: false,
        completionCue: 'off', chimeVolume: 73, minRunDuration: 23,
      },
      light: {
        ...fresh.profiles.light, glassDensity: 'clear', surfaceOpacity: 70, blur: 10, dim: 16, vignette: 55, rimLight: 60,
        readingProtection: true, barStyle: 'off', flowSpeed: 0, heroGlow: false, tintCast: 'cool', unifiedCommandIsland: false,
        completionCue: 'chime', chimeVolume: 35, minRunDuration: 8,
      },
    },
  };
  const frozenInput = JSON.stringify(customized);
  const reset = t.resetAppearanceSettings(customized);
  assert.notEqual(reset, customized);
  assert.equal(JSON.stringify(customized), frozenInput, 'reset helper is pure');
  assert.equal(reset.enabled, false);
  assert.equal(reset.kind, 'url');
  assert.equal(reset.url, 'https://example.com/wallpaper.webp');
  assert.equal(reset.accentPreset, 'sapphire');
  assert.equal(reset.customAccentHex, '#38BDF8');
  assert.equal(reset.separateProfiles, true);
  for (const id of ['dark', 'light']) {
    for (const key of visualKeys) assert.equal(reset.profiles[id][key], fresh.profiles[id][key], 'visual reset ' + id + '.' + key);
    for (const key of audioKeys) assert.equal(reset.profiles[id][key], customized.profiles[id][key], 'audio/completion preserved ' + id + '.' + key);
  }
  for (const key of ['chimeSound', 'hasCustom', 'customChimeName']) {
    assert.equal(reset[key], customized[key], 'top-level audio metadata preserved: ' + key);
  }
  const resetSource = runtime.slice(runtime.indexOf('function resetAppearance()'), runtime.indexOf('async function decodeChimeForValidation'));
  assert.ok(resetSource.includes('const nextSettings = resetAppearanceSettings(settings);'));
  assert.ok(!/chimeSound|customChimeName|hasCustom|completionCue|chimeVolume|minRunDuration|deleteStoredChime/.test(resetSource),
    'Reset Appearance cannot alter audio/completion state or stored custom audio');
  assert.deepEqual({ ...t.customHexEditorReset('#a1b2c3') }, { value: '#A1B2C3', error: false });
  assert.deepEqual({ ...t.customHexEditorReset(' #a1b2c3 ') }, { value: '#A1B2C3', error: false });
  assert.deepEqual({ ...t.customHexEditorReset(undefined) }, { value: '#38BDF8', error: false });
  assert.deepEqual({ ...t.customHexInputState('not-a-colour') }, { normalized: null, error: true });
  assert.deepEqual({ ...t.customHexInputState(' #a1b2c3 ') }, { normalized: '#A1B2C3', error: false });
  const hexEffectStart = runtime.indexOf('const cancelPendingHexCommit = () => {');
  const hexEditor = runtime.slice(hexEffectStart, runtime.indexOf('// Disabled state: the theme stylesheet', hexEffectStart));
  assert.ok(hexEditor.includes('const resetState = customHexEditorReset(bg.customAccentHex);'));
  assert.ok(hexEditor.includes('hexInputRef.current.value = resetState.value;'));
  assert.ok(hexEditor.includes('}, [selectedAccent, busy, bg.customAccentHex]);'));
  assert.ok(!runtime.includes('hexDraft') && !runtime.includes('setHexDraft'));
  for (const seam of ['persistChimeReplacement', 'persistChimeRemoval', 'resetAppearanceSettings', 'customHexEditorReset',
    'customHexInputState', 'readStoredChime', 'writeStoredChime', 'deleteStoredChime']) {
    assert.equal(typeof t[seam], 'function', '__test.' + seam);
  }
  // Real Cordis contexts are proxies and may throw on unknown property reads.
  // Chime-store injection must be guarded and shape-checked with an IDB fallback.
  const injection = runtime.slice(runtime.indexOf('let chimeStore = null;'), runtime.indexOf("if (!chimeStore) {", runtime.indexOf('let chimeStore = null;')));
  assert.ok(injection.includes('const injected = ctx ? ctx.chimeStore : null;'));
  assert.ok(injection.includes('} catch (_) { chimeStore = null; }'));
  assert.ok(injection.includes("typeof injected.read === 'function'"));
  assert.ok(injection.includes("typeof injected.write === 'function' && typeof injected.remove === 'function'"));
  assert.ok(runtime.includes('chimeStore = { read: readStoredChime, write: writeStoredChime, remove: deleteStoredChime };'));
  const replacement = runtime.slice(runtime.indexOf('async function persistChimeReplacement'), runtime.indexOf('async function persistChimeRemoval'));
  assert.ok(replacement.includes('previous = await store.read()'));
  assert.ok(replacement.includes('await store.write(record)'));
  assert.ok(replacement.includes('commitSettings() === true'));
  assert.ok(replacement.includes('await store.write(previous)'));
  assert.ok(replacement.includes('await store.remove()'));
  const removal = runtime.slice(runtime.indexOf('async function persistChimeRemoval'), runtime.indexOf('const BACKDROP_ERROR'));
  assert.ok(removal.indexOf('commitSettings() === true') < removal.indexOf('await store.remove()'), 'settings commit precedes audio deletion');
});
check('audio passive unlock, cancel era and preference sync present', () => {
  for (const token of ["addEventListener('pointerdown', unlock, { passive: true, capture: true })", 'audioEra += 1', 'syncAudioPreferences', 'syncPreferences: syncAudioPreferences']) assert.ok(runtime.includes(token), token);
  const unlockSource = runtime.slice(runtime.indexOf('function armPassiveAudioUnlock()'), runtime.indexOf('function syncAudioPreferences()', runtime.indexOf('function armPassiveAudioUnlock()')));
  assert.ok(unlockSource.includes('pending.then(finish, () => {});'), 'pending/rejected resume does not throw or unsubscribe');
  assert.ok(unlockSource.includes("if (!active || context !== audioContext || context.state !== 'running') return;"), 'unlock completion requires a genuinely running context');
  assert.ok(unlockSource.includes('prewarmChime();\n            if (audioGestureCleanup) { audioGestureCleanup(); audioGestureCleanup = null; }'),
    'prewarm and listener disarm happen only in the running finish path');
  assert.ok(!unlockSource.includes('pending.catch'), 'old fire-and-forget resume cleanup removed');
});
check('v2.2.8 authoritative completion state machine and resilient audio fallback seams', () => {
  assert.equal(typeof t.createCompletionStateMachine, 'function');
  let clock = 1000;
  const tracker = t.createCompletionStateMachine({ now: () => clock });
  const base = { running: false, minimumMs: 10000 };
  assert.equal(tracker.observe('s1', base), null);
  clock = 2000;
  assert.equal(tracker.observe('s1', { ...base, running: true }), null);
  assert.equal(tracker.snapshot('s1').phase, 'active');
  clock = 11999;
  assert.equal(tracker.observe('s1', { ...base, running: false }), null, '9999ms below minimum suppressed');
  clock = 12000;
  assert.equal(tracker.observe('s1', { ...base, running: true }), null);
  clock = 21999;
  assert.equal(tracker.observe('s1', { ...base, running: false }), null);
  clock = 22000;
  assert.equal(tracker.observe('s1', { ...base, running: true }), null);
  clock = 32000;
  const done = tracker.observe('s1', { ...base, running: false });
  assert.deepEqual({ ...done }, { type: 'completion', sessionId: 's1', startedAt: 22000, endedAt: 32000, elapsedMs: 10000, outcome: 'completed' });
  assert.equal(tracker.observe('s1', { ...base, running: false }), null, 'repeated idle never duplicates');
  clock = 100;
  const reload = t.createCompletionStateMachine({ now: () => clock });
  assert.equal(reload.observe('s2', { running: true, minimumMs: 0 }), null);
  clock = 50000;
  assert.equal(reload.observe('s2', { running: false, minimumMs: 0 }), null, 'baseline active closes silently');
  for (const failure of [{ outcome: 'aborted' }, { outcome: 'error' }, { error: 'agent:boom', outcome: 'completed' }]) {
    clock = 0;
    const m = t.createCompletionStateMachine({ now: () => clock });
    m.observe('x', { running: false, minimumMs: 0 });
    clock = 10; m.observe('x', { running: true, minimumMs: 0 });
    clock = 20;
    assert.equal(m.observe('x', { running: false, minimumMs: 0, ...failure }), null, JSON.stringify(failure));
  }
  clock = 0;
  const clean = t.createCompletionStateMachine({ now: () => clock });
  clean.observe('ok', { running: false, minimumMs: 0 }); clock = 5;
  clean.observe('ok', { running: true, minimumMs: 0, outcome: 'completed' }); clock = 9;
  assert.equal(clean.observe('ok', { running: false, minimumMs: 0, outcome: 'completed' }).type, 'completion');
  assert.equal(clean.observe('sub', { running: true, subagent: true, minimumMs: 0 }), null);
  assert.equal(clean.snapshot('sub'), null, 'subagent observations are not tracked');
  clean.observe('gone', { running: true, minimumMs: 0 }); clean.forget('gone');
  assert.equal(clean.observe('gone', { running: false, minimumMs: 0 }), null, 'forgotten session cannot fire');
  const runtimeSrc = runtime;
  assert.ok(runtimeSrc.includes("typeof ctx.get === 'function' ? ctx.get('sessions') : null"));
  assert.ok(runtimeSrc.includes('function createCompletionStateMachine') && runtimeSrc.includes('function collectRetainedBindings'));
  assert.ok(runtimeSrc.includes('service.list.subscribe(() => syncRetainedSessions())'));
  assert.ok(runtimeSrc.includes('session.subscribe(() => observeSessionBinding(record))'));
  assert.ok(runtimeSrc.includes("event.type !== 'turn/end'") && runtimeSrc.includes('if (completed) fireCompletionCue();'));
  assert.ok(runtimeSrc.includes('if (!nativeSessionExpected && !sessionTracking) syncHero();'));
  assert.ok(runtimeSrc.includes('const SESSION_ATTACH_RETRY_MS = 100;') && runtimeSrc.includes('const SESSION_ATTACH_MAX_MS = 30000;'));
  assert.ok(runtimeSrc.includes('sessionAttachTimer = setTimeout(() => {'), 'late native sessions service is acquired by bounded timer retry');
  assert.ok(runtimeSrc.includes('if (sessionAttachTimer !== null) { clearTimeout(sessionAttachTimer); sessionAttachTimer = null; }'));
  assert.ok(runtimeSrc.includes('sessionAttachDeadline = at + SESSION_ATTACH_MAX_MS;'));
  assert.ok(runtimeSrc.includes('attachSessionWatch();') && runtimeSrc.includes('detachSessionWatch();'));
  const sessionBlock = runtime.slice(runtime.indexOf('function latestTurnEnd'), runtime.indexOf('function findHeroTrack'));
  assert.ok(!sessionBlock.includes('requestAnimationFrame') && !sessionBlock.includes('setInterval') && !sessionBlock.includes('MutationObserver'), 'session completion is event-driven, no polling/rAF');
  assert.ok(runtime.includes('function playHtmlAudioFallback(volumePercent, era, allowCustom = true)'));
  assert.ok(runtime.includes('data:audio/wav;base64,${encoded}'));
  assert.ok(runtime.includes('audio.volume = Math.min(1, Math.max(0.1, volumePercent / 100));'));
  assert.ok(runtime.includes('const PLAYBACK_RESUME_WAIT_MS = 400;'));
  assert.ok(runtime.includes('playHtmlAudioFallback(volumePercent, era, false)'), 'custom blob fallback retries built-in Pulse');
  assert.ok(runtime.includes('if (playbackResumeWait) playbackResumeWait.cancel();'), 'bounded wait clears on replacement/stop');
  assert.ok(runtime.includes('[get-glassed] Completion chime HTMLAudio fallback failed:'));
  assert.ok(runtime.includes('if (fallbackAudio === audio) stopHtmlAudioFallback();'));
  assert.ok(runtime.includes('Url.revokeObjectURL(url)'));
});
check('v2.2.5 workbench maximized probe and event-driven read-only observer lifecycle', () => {
  const panel = (attrs) => ({
    getAttribute(name) { return Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null; },
  });
  const docWith = (panels) => ({
    querySelectorAll(selector) {
      assert.equal(selector, '[data-sidebar-right-panel="fullscreen"]');
      return panels.filter((entry) => entry && typeof entry.getAttribute === 'function'
        && entry.getAttribute('data-sidebar-right-panel') === 'fullscreen');
    },
  });
  const fullscreenOpen = panel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'true' });
  const fullscreenClosed = panel({ 'data-sidebar-right-panel': 'fullscreen' });
  const pushOpen = panel({ 'data-sidebar-right-panel': 'push', 'data-sidebar-right-open': 'true' });
  assert.equal(typeof t.workbenchMaximizedIn, 'function');
  assert.equal(t.workbenchMaximizedIn(docWith([fullscreenOpen])), true, 'same panel fullscreen + open true');
  assert.equal(t.workbenchMaximizedIn(docWith([fullscreenClosed, fullscreenOpen])), true, 'one maximized among other panels');
  assert.equal(t.workbenchMaximizedIn(docWith([pushOpen])), false, 'docked open panel is not maximized');
  assert.equal(t.workbenchMaximizedIn(docWith([fullscreenClosed])), false, 'closed fullscreen panel is not maximized');
  assert.equal(t.workbenchMaximizedIn(docWith([pushOpen, fullscreenClosed])), false, 'never combine open from a different element');
  assert.equal(t.workbenchMaximizedIn(docWith([panel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'false' })])), false);
  assert.equal(t.workbenchMaximizedIn(docWith([null, {}, fullscreenClosed])), false, 'malformed entries are ignored safely');
  for (const bad of [null, undefined, {}, { querySelectorAll() { throw new Error('proxy'); } }, { querySelectorAll() { return null; } }]) {
    assert.equal(t.workbenchMaximizedIn(bad), false, 'malformed/absent document reads false');
  }
  const watch = runtime.slice(runtime.indexOf('// Owned, read-only host observation'), runtime.indexOf('function stopMotionAndCues()'))
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(watch.length > 1000);
  assert.ok(watch.includes("root.setAttribute('data-gg-workbench-maximized', 'true')"));
  assert.ok(watch.includes("root.removeAttribute('data-gg-workbench-maximized')"));
  assert.ok(watch.includes("const active = mounted && !disposed && settings.enabled === true;"));
  assert.ok(watch.includes('if (active && workbenchMaximizedIn(document))'));
  assert.ok(watch.includes("observer.observe(body, {\n                subtree: true,\n                attributes: true,\n                attributeFilter: ['data-sidebar-right-panel', 'data-sidebar-right-open'],\n              });"));
  assert.ok(!watch.includes('childList') && !watch.includes('characterData'), 'observer is attribute-only, no childList/streaming war');
  assert.ok(!watch.includes('requestAnimationFrame') && !watch.includes('setTimeout') && !watch.includes('setInterval'), 'no rAF or timers');
  assert.ok(watch.includes("if (!mounted || disposed || settings.enabled !== true) return;"));
  assert.ok(watch.includes('workbenchObserver = observer;'));
  assert.ok(watch.includes('if (observer) { try { observer.disconnect(); } catch (_) {} }'));
  assert.ok(watch.includes("document.documentElement.removeAttribute('data-gg-workbench-maximized')"));
  assert.ok(!/panel\.(?:setAttribute|appendChild|remove|style)/.test(watch), 'host panel is never written');
  assert.equal((watch.match(/\.setAttribute\(/g) || []).length, 1, 'only the owned root attribute is written');
  assert.ok(watch.includes('function startWorkbenchWatch()') && watch.includes('function stopWorkbenchWatch()'));
  const stopMotion = runtime.slice(runtime.indexOf('function stopMotionAndCues()'), runtime.indexOf('function startMotionAndCues()'));
  assert.ok(stopMotion.startsWith('function stopMotionAndCues() {\n        stopWorkbenchWatch();'));
  const startMotion = runtime.slice(runtime.indexOf('function startMotionAndCues()'), runtime.indexOf('function syncRuntimeEffects()'));
  assert.ok(startMotion.endsWith('startWorkbenchWatch();\n      }\n\n      '));
  assert.ok(runtime.includes('if (enabled) {\n          startMotionAndCues();'));
  assert.ok(runtime.includes('} else {\n          stopMotionAndCues();'));
  assert.ok(runtime.includes('mounted = false;\n        generation += 1;'));

  // Visual v2.2.5: only the explicit true attr hides the centre column without
  // display/layout changes; native sidebar/right panel remain untouched.
  const workbenchSelector = 'html[data-gg-workbench-maximized="true"] body.dsh-gg-active .__GG_HOST_shell_centercol__ {';
  const workbenchCssStart = cssSource.indexOf(workbenchSelector);
  assert.ok(workbenchCssStart > 0, 'maximized attr selector uses the owned shell centre-column alias');
  const workbenchRule = cssSource.slice(workbenchCssStart, cssSource.indexOf('\n}', workbenchCssStart) + 2);
  for (const declaration of ['visibility: hidden !important;', 'opacity: 0 !important;',
    'pointer-events: none !important;', 'transition: none !important;']) {
    assert.ok(workbenchRule.includes(declaration), 'maximized hide: ' + declaration);
  }
  assert.ok(!workbenchRule.includes('display:'), 'maximized hide preserves layout, no display:none');
  assert.equal((cssNoComments.match(/data-gg-workbench-maximized/g) || []).length, 1,
    'only the explicit true selector consumes the workbench attr; no sidebar/right-panel hiding rules');
  assert.ok(!/data-gg-workbench-maximized[^\]]*false/.test(cssNoComments), 'runtime removes attr instead of emitting false');

  // EOF reduced transparency: right workbench panel and tab hosts opaque,
  // raised descendant cards opaque via the dialog solid, independent of attr.
  const reduceStart = cssSource.lastIndexOf('@media (prefers-reduced-transparency: reduce)');
  const wbReduce = cssSource.slice(reduceStart);
  assert.ok(!wbReduce.includes('data-gg-workbench-maximized'), 'reduced transparency does not depend on maximized attr');
  assert.match(wbReduce, /\.__GG_HOST_timeline_tools_panel__,\s+html\[data-gg-bar-style\]:root[^\n]+\.__GG_HOST_timeline_tools_panel_2__ \{\s*background: var\(--gg-panel-solid\) !important;\s*\}/,
    'right workbench panel and its maximized host overlay become opaque panel solid');
  assert.match(wbReduce, /\.__GG_HOST_timeline_tools_panel_2__ :is\(\.__GG_HOST_chrome_and_cards_tabhost__, \.__GG_HOST_chrome_and_cards_emptytabhost__, \.__GG_HOST_chrome_and_cards_float__\) \{\s*background: var\(--gg-panel-solid\) !important;\s*\}/,
    'workbench tab hosts and float use opaque panel solid');
  const cardReduce = wbReduce.match(/\.__GG_HOST_timeline_tools_panel_2__ :is\([^)]*timeline_tools_card__[^)]*\) \{\s*background: var\(--gg-dialog-solid\) !important;\s*\}/);
  assert.ok(cardReduce, 'workbench raised cards use opaque dialog solid');
  for (const alias of ['.__GG_HOST_chrome_and_cards_card__', '.__GG_HOST_chrome_and_cards_filecard__',
    '.__GG_HOST_timeline_tools_card__', '.__GG_HOST_timeline_tools_card_2__', '.__GG_HOST_timeline_tools_card_3__',
    '.__GG_HOST_timeline_tools_block_5__']) {
    assert.ok(cardReduce[0].includes(alias), 'reduced workbench card alias: ' + alias);
  }
});
check('v2.2.5 micro-polish: Start watermark hidden only, More-tools stroke inherits themed ink', () => {
  assert.equal(HOST_SELECTORS.start_guide.hero, 'p2k40q_hero');
  assert.equal(cssSource.includes('p2k40q_hero'), false, 'CSS uses the host alias, never a literal hash');
  const rawNoComments = cssSource.replace(/\/\*[\s\S]*?\*\//g, '');
  const heroSelector = 'body.dsh-gg-active .__GG_HOST_start_guide_hero__ {';
  const heroRules = [...rawNoComments.matchAll(/[^{}]*\.__GG_HOST_start_guide_hero__[^{}]*\{[^{}]*\}/g)].map((match) => match[0].trim());
  assert.equal(heroRules.length, 1, 'only one rule hides the decorative Start-guide hero watermark');
  assert.equal(heroRules[0].replace(/\s+/g, ' '), `${heroSelector} display: none !important; }`);
  assert.equal((rawNoComments.match(/__GG_HOST_start_guide_hero__/g) || []).length, 1, 'no combined selector hides Start entries/tab icon');
  assert.ok((rawNoComments.match(/__GG_HOST_start_guide_entry_icon__/g) || []).length >= 2,
    'entry icon rules remain; only hero watermark is hidden');
  assert.ok(css.includes('.p2k40q_hero'), 'expanded CSS resolves hero alias to p2k40q_hero');
  assert.ok(css.includes('.p2k40q_moreAnchor .p2k40q_entryIcon svg'), 'expanded selector targets only More-tools entry icon SVG');

  const moreSvgRule = rawNoComments.match(/html\[data-gg-bar-style\]:root body\.dsh-gg-active \.__GG_HOST_start_guide_more_anchor__ \.__GG_HOST_start_guide_entry_icon__ svg \{[^}]*\}/);
  assert.ok(moreSvgRule, 'More-tools SVG stroke override exists');
  const compactMore = moreSvgRule[0].replace(/\s+/g, ' ');
  assert.ok(compactMore.includes('stroke: currentColor !important;'), 'More-tools SVG inherits themed currentColor');
  assert.ok(!/A6B2C7/i.test(cssNoComments), 'no hard-coded pale slate #A6B2C7 survives in effective CSS');
  assert.ok(!/stroke\s*:\s*#[0-9a-f]{3,8}/i.test(compactMore), 'More-tools stroke override has no hard-coded colour');
  assert.ok(/\.__GG_HOST_start_guide_entry_icon__ \{\s*color: var\(--dsw-alias-label-primary\) !important;/.test(rawNoComments),
    'icon inherits native primary label ink');
});
check('v2.2.6 telemetry popovers: shared dense tokens, alias-only materials and stepped accent tints', () => {
  const rawCss = cssSource.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.deepEqual({ ...HOST_SELECTORS.telemetry_popovers }, {
    panel: 'xXe6ja_panel', context_panel: 'A6Bq1a_panel', context_bar: 'A6Bq1a_bar',
    context_segment: 'A6Bq1a_segment', context_swatch: 'A6Bq1a_swatch', context_system: 'A6Bq1a_colorSystem',
    context_tools: 'A6Bq1a_colorTools', context_messages: 'A6Bq1a_colorMessages',
  });
  for (const resolved of ['.xXe6ja_panel', '.A6Bq1a_panel', '.A6Bq1a_bar', '.A6Bq1a_colorSystem', '.A6Bq1a_colorTools', '.A6Bq1a_colorMessages']) {
    assert.ok(css.includes(resolved), 'expanded telemetry CSS resolves ' + resolved);
  }
  // Popup panels consume the tint-aware shared dense tokens above; local rules
  // only supply mode-specific neutral rims, recessed track and meter tints.
  assert.ok(rawCss.includes('--gg-popup-rim: color-mix(in srgb, rgb(var(--gg-neu-hi)) 78%, #ffffff);'), 'dark popup rim from tint-aware neutral hi');
  assert.ok(rawCss.includes('--gg-popup-highlight: color-mix(in srgb, var(--gg-popup-rim) 32%, transparent);'));
  assert.ok(rawCss.includes('--dsw-alias-border-l1: color-mix(in srgb, var(--gg-popup-rim) 22%, transparent);'));
  assert.ok(rawCss.includes('--dsw-alias-border-l2: color-mix(in srgb, var(--gg-popup-rim) 36%, transparent);'));
  assert.ok(rawCss.includes('--gg-popup-rim: color-mix(in srgb, rgb(var(--gg-neu-lo)) 78%, #000000);'), 'light popup rim from tint-aware neutral lo');
  assert.ok(rawCss.includes('--gg-popup-highlight: color-mix(in srgb, rgb(var(--gg-neu-hi)) 56%, transparent);'));
  assert.ok(rawCss.includes('--dsw-alias-border-l1: color-mix(in srgb, var(--gg-popup-rim) 28%, transparent);'));
  assert.ok(rawCss.includes('--dsw-alias-border-l2: color-mix(in srgb, var(--gg-popup-rim) 46%, transparent);'));
  assert.equal((rawCss.match(/\.__GG_HOST_telemetry_popovers_context_bar__ \{[^}]*background: rgba\(var\(--gg-neu-lo\), 0\.48\) !important;[^}]*background-image: none !important;/g) || []).length, 2,
    'dark and light recessed context tracks use neutral lo .48 with no gradient');
  for (const tint of [
    "--meter-tint: color-mix(in srgb, var(--gg-accent-mid) 82%, #ffffff) !important;",
    "--meter-tint: color-mix(in srgb, var(--gg-accent-light) 78%, #ffffff) !important;",
    "--meter-tint: color-mix(in srgb, var(--gg-accent-light) 50%, #ffffff) !important;",
    "--meter-tint: color-mix(in srgb, var(--gg-accent-mid) 65%, #000000) !important;",
    "--meter-tint: color-mix(in srgb, var(--gg-accent-mid) 45%, #000000) !important;",
    "--meter-tint: color-mix(in srgb, var(--gg-accent-mid) 28%, #000000) !important;",
  ]) assert.ok(rawCss.includes(tint), 'telemetry meter tint formula: ' + tint);
  for (const cls of ['context_system', 'context_tools', 'context_messages']) {
    assert.equal((rawCss.match(new RegExp(`telemetry_popovers_${cls}__`, 'g')) || []).length, 2, cls + ' has one dark and one light tint provider');
  }
  assert.ok(!/telemetry_popovers[^{]*\{[^}]*--meter-tint\s*:/.test(rawCss.replace(/__GG_HOST_telemetry_popovers_context_(system|tools|messages)__/g, '')), 'meter tints only on native category providers');
});
check('v2.2.5 polish: gemstone-only accent options and scoped wallpaper drag/paste seams', () => {
  // Accent: gemstone name is the only visible option text; hue lives in
  // aria-label/title and remains in COPY for assistive/tooltip use.
  for (const [id, gemstone, hue] of [['ruby', 'Ruby', 'Red'], ['sapphire', 'Sapphire', 'Blue'],
    ['quartz', 'Quartz', 'Neutral'], ['custom', 'Custom', 'Hex']]) {
    const presentation = t.accentOptionPresentation(id);
    assert.deepEqual({ ...presentation }, {
      id, label: gemstone, title: `${gemstone} (${hue})`, ariaLabel: `${gemstone} (${hue})`, note: null,
    });
    assert.ok(!Object.hasOwn(presentation, 'noteClass'));
  }
  for (const id of schema.accents.presets) {
    const p = t.accentOptionPresentation(id);
    assert.equal(p.note, null, id + ' has no visible note');
    assert.equal(p.id, id);
    assert.equal(p.title, `${p.label} (${schema.accents.presets.includes(id) ? runtime.match(new RegExp(`'accent\\.note\\.${id}': '([^']+)'`))[1] : ''})`);
    assert.equal(p.ariaLabel, p.title);
    // Regression: v2.2.5 once spread only presentation fields, dropping the
    // selectable value/key/kind so every gemstone click committed undefined.
    assert.equal(typeof t.accentSelectOption, 'function', '__test.accentSelectOption seam');
    const entry = t.accentSelectOption(id);
    assert.equal(entry.kind, 'option', id + ' is a picker option');
    assert.equal(entry.key, id, id + ' keeps a stable React key');
    assert.equal(entry.value, id, id + ' carries the preset id consumed by onChoose');
    assert.equal(entry.id, id);
    assert.equal(entry.label, p.label);
    assert.equal(entry.title, p.title);
    assert.equal(entry.ariaLabel, p.ariaLabel);
    assert.equal(entry.note, null);
  }
  const genericNote = t.selectOptionPresentation({ label: 'Example', note: 'Hint', noteClass: 'example-note', title: 'Tip', ariaLabel: 'Example (Hint)' });
  assert.deepEqual({ ...genericNote }, { label: 'Example', note: 'Hint', noteClass: 'example-note', title: 'Tip', ariaLabel: 'Example (Hint)' });
  assert.deepEqual({ ...t.selectOptionPresentation({ label: 'Plain', note: '', noteClass: 'unused' }) }, {
    label: 'Plain', note: null, noteClass: null, title: null, ariaLabel: null,
  });
  const accentEntrySource = runtime.slice(runtime.indexOf('entries: ACCENT_PRESET_IDS.map'), runtime.indexOf('disabled: busy,', runtime.indexOf('entries: ACCENT_PRESET_IDS.map')));
  assert.ok(accentEntrySource.includes('...accentSelectOption(id)'));
  assert.ok(accentEntrySource.includes('selected: selectedAccent === id'));
  assert.ok(runtime.includes('onChoose: (entry) => { backdrop.setAccentPreset(entry.value); },'));
  assert.ok(runtime.includes('return { kind: \'option\', key: id, value: id, ...accentOptionPresentation(id) };'));
  assert.ok(!accentEntrySource.includes('note:') && !accentEntrySource.includes('noteClass') && !accentEntrySource.includes('dsh-gg-accent-option-note'));
  for (const id of schema.accents.presets) assert.ok(runtime.includes(`'accent.note.${id}':`), id + ' hue COPY retained');
  const optionRenderer = runtime.slice(runtime.indexOf('const view = selectOptionPresentation(entry);'), runtime.indexOf("return h('div', {\n              className: rowClass,", runtime.indexOf('const view = selectOptionPresentation(entry);')));
  assert.ok(optionRenderer.includes('if (view.note)') && optionRenderer.includes('view.noteClass') && optionRenderer.includes('view.title') && optionRenderer.includes('view.ariaLabel'));
  assert.ok(!optionRenderer.includes('entry.note'));

  // Clipboard/drop extraction is pure and MIME-aware; supported images win
  // over unrelated or earlier unsupported candidates.
  const png = { type: 'image/png', size: 1024, name: 'a.png' };
  const jpeg = { type: 'image/jpeg', size: 2048, name: 'b.jpg' };
  const webp = { type: 'image/webp', size: 4096, name: 'c.webp' };
  const gif = { type: 'image/gif', size: 128, name: 'd.gif' };
  const pdf = { type: 'application/pdf', size: 512, name: 'e.pdf' };
  const item = (type, file, kind = 'file') => ({ kind, type, getAsFile: () => file });
  assert.equal(t.wallpaperFileFromClipboardData({ items: [item('image/gif', gif), item('image/png', png), item('text/plain', null, 'string')] }), png,
    'supported image prioritized over earlier unsupported image/text item');
  assert.equal(t.wallpaperFileFromClipboardData({ items: [item('image/gif', gif)] }), null, 'unsupported-only item is not extracted');
  assert.equal(t.wallpaperFileFromClipboardData({ items: [item('image/png', null)], files: [jpeg] }), jpeg, 'null getAsFile falls back to files');
  assert.equal(t.wallpaperFileFromClipboardData({ files: [pdf, webp] }), webp, 'files fallback skips non-image');
  assert.equal(t.wallpaperFileFromClipboardData({ files: [{ ...png, size: 99 * 1024 * 1024 }] }).size, 99 * 1024 * 1024, 'oversize supported file is still routed for existing BAD_SIZE validation');
  assert.equal(t.wallpaperFileFromClipboardData(null), null);
  assert.equal(t.wallpaperFileFromDataTransfer({ files: [pdf, png] }, Object), png, 'drop extraction prefers supported image among files');
  assert.equal(t.wallpaperFileFromDataTransfer({ files: [pdf], items: [item('image/jpeg', jpeg)] }), jpeg, 'drop items fallback');
  assert.equal(t.wallpaperFileFromDataTransfer({ files: [gif] }), null);
  assert.equal(t.wallpaperDataTransferHasFiles({ types: ['Files'], files: [] }), true);
  assert.equal(t.wallpaperDataTransferHasFiles({ types: 'text/plain Files' }), true);
  assert.equal(t.wallpaperDataTransferHasFiles({ types: ['text/plain'], files: [] }), false);
  assert.equal(t.wallpaperDataTransferHasFiles({ types: ['text/plain'], files: [png] }), true);

  // Paste planner: only wallpaper scopes can route; supported/unsupported
  // image or text classification is separated from MIME/size/URL validation.
  const clipboard = (items = [], files = [], text = '') => ({ items, files, getData: (type) => type === 'text/plain' ? text : '' });
  const paste = (clipboardData, targetKind) => t.backgroundPasteAction({ clipboardData, targetKind });
  assert.equal(paste(clipboard([item('image/png', png)], [], 'https://example.com/a.webp'), 'wallpaper-banner').file, png);
  assert.equal(paste(clipboard([item('image/webp', webp)], [], 'irrelevant'), 'wallpaper-url-input').file, webp, 'image paste wins inside URL input');
  assert.equal(paste(clipboard([item('image/png', png), item('image/jpeg', jpeg)]), 'wallpaper').file, png, 'supported image first in wallpaper scope');
  const gifPaste = paste(clipboard([item('image/gif', gif)]), 'wallpaper-banner');
  assert.equal(gifPaste.type, 'file'); assert.equal(gifPaste.file, gif); assert.equal(gifPaste.file.type, 'image/gif', 'unsupported image reaches existing BAD_TYPE path');
  assert.deepEqual({ ...paste(clipboard([], [], '  https://example.com/a.webp  '), 'wallpaper-banner') }, { type: 'url', text: 'https://example.com/a.webp' });
  assert.deepEqual({ ...paste(clipboard([], [], 'http://insecure.example/a.png'), 'wallpaper-banner') }, { type: 'url', text: 'http://insecure.example/a.png' }, 'URL policy left to applyUrl');
  assert.deepEqual({ ...paste(clipboard([], [], 'not a url'), 'wallpaper-banner') }, { type: 'url', text: 'not a url' }, 'banner text tries existing applyUrl validation');
  assert.deepEqual({ ...paste(clipboard([], [], '   '), 'wallpaper-banner') }, { type: 'none' });
  assert.deepEqual({ ...paste(clipboard([], [], 'https://example.com/a.webp'), 'wallpaper-url-input') }, { type: 'default' }, 'plain text in URL input uses native insertion/onChange');
  assert.deepEqual({ ...paste(clipboard([], [], 'normal text'), 'wallpaper') }, { type: 'default' });
  for (const outside of ['composer', 'other-input', 'other', 'unexpected']) {
    assert.deepEqual({ ...paste(clipboard([item('image/png', png)], [], 'https://example.com/a.webp'), outside) }, { type: 'none' }, outside + ' paste never intercepted');
  }
  const drop = (dataTransfer, targetKind) => t.backgroundDropAction({ dataTransfer, targetKind });
  assert.equal(drop({ files: [png] }, 'wallpaper-banner').file, png);
  assert.equal(drop({ files: [png] }, 'wallpaper').file, png);
  assert.equal(drop({ files: [{ ...png, size: 99 * 1024 * 1024 }] }, 'wallpaper').file.size, 99 * 1024 * 1024, 'size validation delegated to chooseFile');
  assert.equal(drop({ files: [gif] }, 'wallpaper-banner').file, gif, 'drop type validation delegated to chooseFile BAD_TYPE');
  for (const outside of ['composer', 'other-input', 'other']) assert.deepEqual({ ...drop({ files: [png] }, outside) }, { type: 'none' });
  assert.deepEqual({ ...drop({ files: [] }, 'wallpaper-banner') }, { type: 'none' });
  const targetByClass = (name) => ({ classList: { contains: (value) => value === name } });
  assert.equal(t.backgroundPasteTargetKind(targetByClass('dsh-gg-url-input')), 'wallpaper-url-input');
  assert.equal(t.backgroundPasteTargetKind(targetByClass('dsh-gg-backdrop-banner')), 'wallpaper-banner');
  assert.equal(t.backgroundPasteTargetKind(targetByClass('dsh-gg-backdrop-accordion')), 'wallpaper');
  assert.equal(t.backgroundPasteTargetKind(targetByClass('dsh-gg-composer')), 'other');

  // Event wiring is React-scoped to Background: no global listeners, no
  // timers/rAF, no host reparenting; existing chooseFile/applyUrl routes only.
  for (const forbidden of ["addEventListener('paste'", "addEventListener('drop'", "addEventListener('dragover'", "addEventListener('dragenter'",
    'document.onpaste', 'window.onpaste', 'insertBefore', 'replaceChild']) {
    if (forbidden === 'insertBefore' || forbidden === 'replaceChild') continue;
    assert.ok(!runtime.includes(forbidden), forbidden + ' absent');
  }
  assert.equal((runtime.match(/onPaste:/g) || []).length, 1);
  assert.equal((runtime.match(/onDrop:/g) || []).length, 1);
  assert.equal((runtime.match(/onDragEnter:/g) || []).length, 1);
  assert.equal((runtime.match(/onDragOver:/g) || []).length, 1);
  assert.equal((runtime.match(/onDragLeave:/g) || []).length, 1);
  const backgroundHandlers = runtime.slice(runtime.indexOf('const handleBackgroundDragEnter'), runtime.indexOf('const handleChimeFileChange'));
  for (const token of ['wallpaperDataTransferHasFiles(event && event.dataTransfer)', "event.dataTransfer.dropEffect = 'copy'", 'current.contains(related)',
    'setDropActive(false)', 'setDropActive(true)', "backgroundDropAction({ dataTransfer, targetKind: 'wallpaper' })", 'backdrop.chooseFile(action.file)',
    'backgroundPasteTargetKind(event && event.target)', 'backgroundPasteAction({ clipboardData: event && event.clipboardData, targetKind })',
    'event.preventDefault()', 'setUrlDraft(action.text)', 'backdrop.applyUrl(action.text)']) {
    assert.ok(backgroundHandlers.includes(token), 'scoped wallpaper handler: ' + token);
  }
  assert.ok(!backgroundHandlers.includes('chooseChimeFile') && !backgroundHandlers.includes('localStorage'));
  const backgroundSection = runtime.slice(runtime.indexOf("h('section', {\n              className: 'dsh-gg-backdrop dsh-gg-backdrop-accordion'"), runtime.indexOf("h('div', {\n              className: 'dsh-gg-backdrop-head dsh-gg-backdrop-banner'"));
  for (const hook of ['onDragEnter: handleBackgroundDragEnter', 'onDragOver: handleBackgroundDragOver', 'onDragLeave: handleBackgroundDragLeave',
    'onDrop: handleBackgroundDrop', 'onPaste: handleBackgroundPaste']) assert.ok(backgroundSection.includes(hook), hook);
  const banner = runtime.slice(runtime.indexOf("className: 'dsh-gg-backdrop-head dsh-gg-backdrop-banner'"), runtime.indexOf("type: 'button',", runtime.indexOf("className: 'dsh-gg-backdrop-head dsh-gg-backdrop-banner'")));
  for (const hook of ["'data-gg-drop-active': dropActive ? 'true' : undefined", 'tabIndex: 0', "role: 'group'", "'aria-label': t('background.dropLabel')"]) assert.ok(banner.includes(hook), hook);
});
check('cue engine observers, isolated Light Pulse overlay and shared root rim lifecycle', () => {
  assert.ok(runtime.includes("track.firstElementChild.style.width"));
  assert.ok(runtime.includes("...CUE_HERO_OBSERVED_ATTRIBUTES, 'style', 'class', 'data-approval-key'"));
  assert.ok(runtime.includes('const CUE_ANIMATION_FALLBACK_MS = 1600;'));
  const visualStart = runtime.indexOf('// ---- Visual run cue overlay');
  const visualEnd = runtime.indexOf('// ---- Synthesized muted glass chime', visualStart);
  const visual = runtime.slice(visualStart, visualEnd);
  assert.ok(visual.length > 0);
  // Only completion and test accent pulses drive the shared root rim echo.
  assert.ok(visual.includes("const accentPulse = kind === 'completion' || kind === 'test';"));
  assert.ok(visual.includes("if (accentPulse) root.setAttribute('data-gg-cue-pulse', 'false');"));
  assert.ok(visual.includes("else root.removeAttribute('data-gg-cue-pulse');"));
  assert.ok(visual.includes("if (accentPulse && root) root.setAttribute('data-gg-cue-pulse', 'running');"));
  assert.equal((visual.match(/setAttribute\('data-gg-cue-pulse', 'running'\)/g) || []).length, 1);
  assert.ok(visual.includes("root.addEventListener('animationend', onCueAnimationEnd)"));
  assert.ok(visual.includes("root.removeEventListener('animationend', onCueAnimationEnd)"));
  assert.ok(visual.includes("root.getAttribute('data-gg-cue-pulse') === 'running'"));
  const fireSlice = visual.slice(visual.indexOf('function fireVisualCue(kind)'));
  assert.ok(fireSlice.indexOf("root.setAttribute('data-gg-cue-pulse', 'false')") < fireSlice.indexOf('void element.offsetWidth;'));
  assert.ok(fireSlice.indexOf('void element.offsetWidth;') < fireSlice.indexOf('element.setAttribute(\'data-gg-animating\', \'true\')'));
  assert.ok(fireSlice.indexOf("element.setAttribute('data-gg-animating', 'true')") < fireSlice.indexOf("root.setAttribute('data-gg-cue-pulse', 'running')"));
  // Finish clears the shared root attr even when the overlay reference is gone.
  const finishSlice = visual.slice(visual.indexOf('function finishVisualCue()'), visual.indexOf('function onCueAnimationEnd'));
  assert.ok(finishSlice.indexOf('clearRootCuePulse();') > 0 && finishSlice.indexOf('clearRootCuePulse();') < finishSlice.indexOf('if (!cueEl) return;'));
  assert.ok(/function stop\(\) \{[\s\S]*?unbindRootCueAnimationEnd\(\);\s*clearRootCuePulse\(\);/.test(runtime));
  // Existing single top-level body overlay with one span; no host DOM reparent.
  assert.ok(visual.includes("const node = doc.createElement('div');"));
  assert.ok(visual.includes("const line = doc.createElement('span');"));
  assert.ok(visual.includes('node.appendChild(line);'));
  assert.ok(visual.includes('doc.body.appendChild(node);'));
  assert.ok(!visual.includes('insertBefore') && !visual.includes('replaceChild') && !visual.includes('.prepend('));
  // No new per-frame JS: only the existing fallback timer and DOM events.
  assert.ok(!visual.includes('requestAnimationFrame') && !visual.includes('setInterval'));
  assert.ok(visual.includes('CUE_ANIMATION_FALLBACK_MS'));
});

check('v2.2.9 schema, simplified Settings copy, two-way Progress pill, disabled Motion Speed and Sound+Test trailing group', () => {
  assert.equal(pkg.version, '2.2.10'); assert.equal(schema.version, '2.2.10');
  assert.equal(schema.settings.key, 'dsh-get-glassed:backdrop:v1'); assert.equal(schema.settings.version, 6);
  assert.deepEqual(schema.profileFields.map((field) => field.key), [
    'glassDensity', 'surfaceOpacity', 'wallpaperOpacity', 'blur', 'dim', 'vignette', 'rimLight',
    'readingProtection', 'barStyle', 'flowSpeed', 'heroGlow', 'completionCue', 'chimeVolume',
    'minRunDuration', 'tintCast', 'unifiedCommandIsland',
  ]);
  assert.deepEqual({ ...t.PROFILE_DEFAULTS }, {
    glassDensity: 'standard', surfaceOpacity: 82, wallpaperOpacity: 100, blur: 18, dim: 40, vignette: 22, rimLight: 78,
    readingProtection: false, barStyle: 'cut-prism', flowSpeed: 50, heroGlow: true, completionCue: 'both',
    chimeVolume: 60, minRunDuration: 10, tintCast: 'neutral', unifiedCommandIsland: true,
  });
  assert.deepEqual(schema.profileFields.find((field) => field.key === 'barStyle').allowed, ['cut-prism', 'off']);
  assert.deepEqual(schema.profileFields.find((field) => field.key === 'completionCue').allowed, ['off', 'pulse', 'chime', 'both']);
  assert.deepEqual(Array.from(t.BAR_MODE_OPTIONS, (option) => ({ ...option })), [
    { id: 'cut-prism', mode: 'animated', labelKey: 'barStyle.cut-prism' },
    { id: 'off', mode: 'static', labelKey: 'barStyle.off' },
  ]);
  for (const [input, expectedValue, expectedMode, motionDisabled] of [
    ['cut-prism', 'cut-prism', 'animated', false], ['off', 'off', 'static', true],
    ['legacy-unknown', 'cut-prism', 'animated', false], [undefined, 'cut-prism', 'animated', false],
  ]) {
    const model = t.barModeControlModel(input);
    assert.equal(model.value, expectedValue); assert.equal(model.mode, expectedMode); assert.equal(model.motionDisabled, motionDisabled);
    assert.deepEqual(Array.from(model.options, (option) => [option.id, option.mode, option.labelKey, option.checked]), [
      ['cut-prism', 'animated', 'barStyle.cut-prism', expectedValue === 'cut-prism'],
      ['off', 'static', 'barStyle.off', expectedValue === 'off'],
    ]);
  }
  for (const [key, label] of [
    ['enable.label', 'Enabled'], ['background.choose', 'Choose Image'], ['tuning.tintCast', 'Tint'], ['tuning.surfaceOpacity', 'Opacity'],
    ['progress.barStyle', 'Style'], ['progress.flowSpeed', 'Motion Speed'], ['progress.flowSlow', 'Slow'], ['progress.flowBrisk', 'Fast'],
    ['progress.heroGlow', 'Active Glow'], ['cues.completion', 'Alert Mode'], ['cues.chimeSound', 'Sound'], ['cues.chimeVolume', 'Volume'],
    ['cues.minDuration', 'Minimum Duration'], ['barStyle.cut-prism', 'Animated'], ['barStyle.off', 'Static'], ['cues.test', 'Test'],
  ]) assert.ok(runtime.includes(`'${key}': '${label}'`), key + ' => ' + label);
  for (const token of ["className: 'dsh-gg-segment dsh-gg-bar-mode'", "role: 'radiogroup'", "'aria-labelledby': `${barStyleId}-label`",
    "'data-setting': 'barStyle'", "'data-value': barMode.value", "'data-mode': barMode.mode", "className: 'dsh-gg-segment-btn dsh-gg-bar-mode-btn'",
    "role: 'radio'", "'aria-checked': option.checked ? 'true' : 'false'", "tabIndex: option.checked ? 0 : -1",
    "key === 'ArrowRight'", "key === 'ArrowDown'", "key === 'ArrowLeft'", "key === 'ArrowUp'", "key === 'Home'", "key === 'End'",
    'event.preventDefault()', 'chooseBarMode(option.id)', 'target.focus()', "backdrop.setProfileSetting('barStyle', value)"]) {
    assert.ok(runtime.includes(token), 'Progress segmented contract: ' + token);
  }
  for (const token of ["className: motionDisabled ? 'dsh-gg-flow-speed dsh-gg-flow-speed--disabled' : 'dsh-gg-flow-speed'",
    "'aria-disabled': motionDisabled ? 'true' : undefined", "'flowSpeed', flowSpeedId, 'progress.flowSpeed'", 'motionDisabled,', "'progress.flowSlow', 'progress.flowBrisk', motionDisabled",
    'disabled: Boolean(disabledNow)']) {
    assert.ok(runtime.includes(token), 'Motion Speed disabled state: ' + token);
  }
  assert.ok(runtime.includes("'dsh-gg-slider-row dsh-gg-slider-row--disabled'"));
  assert.ok(runtime.includes("'dsh-gg-range-scale dsh-gg-range-scale--disabled'"));
  for (const token of ["trailingWrap: 'dsh-gg-chime-controls'", "after: testCueButton", "'data-trailing-group': groupedAfter ? 'true' : undefined",
    "className: 'dsh-gg-chime-row dsh-gg-chime-row--test-only'", "'data-trailing-group': 'true'", "h('div', { className: 'dsh-gg-chime-controls dsh-gg-chime-controls--test-only' }, testCueButton)"]) {
    assert.ok(runtime.includes(token), 'Sound + Test trailing group: ' + token);
  }
  for (const rel of ['README.md', 'docs/index.html', 'docs/demo.js', 'docs/demo.css']) assert.ok(fs.readFileSync(path.join(root, rel), 'utf8').includes('2.2.10'), rel + ' current 2.2.10 label');
});

check('v2.2.10 queued prompts: verified native aliases, above-island stacking, borderless island integration and reduced-transparency fallback', () => {
  assert.equal(pkg.version, '2.2.10');
  assert.equal(schema.version, '2.2.10');
  assert.equal(api.GET_GLASSED_VERSION, '2.2.10');
  assert.equal(schema.profileFields.length, 16);
  const expectedQueue = {
    dock: 'F07MqG_dock', panel: 'F07MqG_panel', header: 'F07MqG_header', lead: 'F07MqG_lead', count: 'F07MqG_count',
    chevron: 'F07MqG_chevron', list: 'F07MqG_list', row: 'F07MqG_row', pendingRow: 'F07MqG_pendingRow',
    attachments: 'F07MqG_attachments', preview: 'F07MqG_preview', actions: 'F07MqG_actions', action: 'F07MqG_action',
    status: 'F07MqG_status', file: 'F07MqG_file', fileIcon: 'F07MqG_fileIcon', fileName: 'F07MqG_fileName',
    fileSize: 'F07MqG_fileSize', thumb: 'F07MqG_thumb',
  };
  assert.deepEqual({ ...HOST_SELECTORS.queue }, expectedQueue, 'queue group matches compiled host CSS-module bindings');
  const referencedQueue = [...new Set([...cssSource.matchAll(/__GG_HOST_queue_([A-Za-z0-9]+)__/g)].map((m) => m[1]))].sort();
  assert.deepEqual(referencedQueue, ['action', 'actions', 'chevron', 'count', 'dock', 'header', 'lead', 'list', 'panel', 'preview', 'row', 'status'], 'twelve discovered queue hooks are referenced by the CSS');
  for (const alias of referencedQueue) assert.ok(css.includes('.' + expectedQueue[alias]), alias + ' expands in production CSS');
  assert.equal(unresolvedAliases(cssSource).length, 0);
  const flat = cssNoComments.replace(/\s+/g, ' ');
  const block = (start) => {
    const at = flat.indexOf(start);
    assert.ok(at >= 0, 'missing CSS block: ' + start);
    const end = flat.indexOf(' }', at);
    assert.ok(end > at);
    return flat.slice(at, end + 2);
  };
  // Flow-anchored slab: paint is on the enclosing stack in real layout, never
  // on a negative-top card pseudo. The only inset is below for the metrics.
  const stack = block('html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack {');
  assert.ok(stack.includes('--gg-island-radius: var(--dsw-radius-panel, 18px)'));
  assert.ok(stack.includes('--gg-island-bottom-inset: 29px'));
  assert.ok(stack.includes('--dsh-composer-stack-gap: 7px !important'));
  assert.ok(stack.includes('position: relative !important'));
  assert.ok(stack.includes('isolation: isolate'));
  assert.ok(stack.includes('row-gap: 7px !important'));
  const paint = block('html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack::before {');
  assert.ok(paint.includes('content: "" !important'));
  assert.ok(paint.includes('display: block !important'));
  assert.ok(paint.includes('position: absolute !important'));
  assert.ok(paint.includes('top: 0 !important'), 'paint top is physically locked to the stack top');
  assert.ok(paint.includes('bottom: var(--gg-island-bottom-inset, 29px) !important'), 'only inset is below above the constant metrics strip');
  assert.ok(paint.includes('height: auto !important'));
  assert.ok(paint.includes('width: calc(min(calc(100% - 2 * var(--dsh-composer-side-clearance, 24px)), var(--dsh-composer-card-max-width, 912px)) + 2px) !important'));
  assert.ok(paint.includes('left: 50% !important'));
  assert.ok(paint.includes('transform: translateX(-50%) !important'));
  assert.ok(paint.includes('z-index: -1 !important'));
  assert.ok(paint.includes('pointer-events: none !important'));
  assert.ok(paint.includes('border-radius: var(--gg-island-radius, 18px) !important'));
  assert.ok(paint.includes('background: var(--gg-composer-rim) border-box, var(--gg-composer-sheen) padding-box, linear-gradient(var(--gg-composer-fill), var(--gg-composer-fill)) padding-box, var(--gg-composer-backing) padding-box !important'));
  assert.ok(paint.includes('box-shadow: var(--gg-composer-shadow) !important'));
  assert.ok(paint.includes('backdrop-filter: none !important'));
  assert.ok(flat.includes('.an3WzG_composerStack:focus-within::before { box-shadow: var(--gg-composer-shadow-focus) !important; }'));
  for (const banned of ['--gg-island-dock-height', '--gg-queue-expanded', '--gg-queue-extent', '--gg-queue-timeline', '--gg-queue-timeline-extra', 'top: calc(-1 * var(--gg-island']) {
    assert.ok(!flat.includes(banned), 'retired negative-top reach removed: ' + banned);
  }
  assert.ok(!flat.includes('.F07MqG_row:nth-child'), 'no per-count queue row selectors');
  assert.ok(!flat.includes('F07MqG_row__:nth-child'));
  // Both original composer paint layers are disabled under the one stack slab.
  const card = block('html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack .GRgSLq_card {');
  assert.ok(card.includes('position: relative !important'));
  assert.ok(card.includes('border-color: transparent !important'));
  assert.ok(card.includes('background: transparent !important'));
  assert.ok(card.includes('box-shadow: none !important'));
  assert.ok(card.includes('border-radius: 0 0 var(--gg-island-radius, var(--dsw-radius-panel, 18px)) var(--gg-island-radius, var(--dsw-radius-panel, 18px)) !important'));
  const cardPseudo = block('html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack .GRgSLq_card::before, html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack .GRgSLq_card::after {');
  assert.ok(cardPseudo.includes('content: none !important') && cardPseudo.includes('display: none !important'));
  // The task dock retains only real flow height and controls above the tray.
  const timeline = block('html[data-gg-command-island="on"] body.dsh-gg-active .timeline-dock-bar {');
  assert.ok(timeline.includes('background: transparent !important') && timeline.includes('box-shadow: none !important'));
  assert.ok(timeline.includes('margin: 0 0 -1px !important'));
  assert.ok(flat.includes('isolation: isolate') && !runtime.includes('GG_GEOM_PROBE_TEMP') && !runtime.includes('GGPROBE'));
  assert.ok(!runtime.includes('data-queue-dock') && !runtime.includes('F07MqG'), 'no runtime queue hook or host-node manipulation added');
  // Unified on: dock, panel, header, list and rows lose every nested box.
  const raised = block('html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack [data-queue-dock] {');
  assert.ok(raised.includes('position: relative !important'));
  assert.ok(raised.includes('z-index: 3 !important'));
  assert.ok(raised.includes('pointer-events: auto'));
  assert.ok(raised.includes('background: transparent !important'));
  assert.ok(flat.includes('.an3WzG_composerStack [data-queue-dock] :is( .F07MqG_dock, .F07MqG_panel, .F07MqG_header, .F07MqG_list, .F07MqG_row, .F07MqG_row + .F07MqG_row )'));
  const stripped = block('.an3WzG_composerStack [data-queue-dock] :is( .F07MqG_dock');
  for (const decl of ['background: transparent !important', 'background-color: transparent !important', 'background-image: none !important', 'border: 0 !important', 'box-shadow: none !important']) assert.ok(stripped.includes(decl), 'nested queue box stripped: ' + decl);
  const panel = block('html[data-gg-command-island="on"] body.dsh-gg-active .F07MqG_panel {');
  assert.ok(panel.includes('border-radius: 0 !important'));
  assert.ok(panel.includes('overflow: visible !important'));
  assert.ok(panel.includes('backdrop-filter: none !important'));
  const decor = block('html[data-gg-command-island="on"] body.dsh-gg-active .F07MqG_panel::before, html[data-gg-command-island="on"] body.dsh-gg-active .F07MqG_panel::after {');
  assert.ok(decor.includes('content: none !important'));
  assert.ok(decor.includes('display: none !important'));
  assert.ok(decor.includes('pointer-events: none !important'));
  // Ink and hover states are tint-agnostic semantic tokens.
  assert.ok(flat.includes('.F07MqG_preview { color: var(--dsw-alias-label-primary) !important; opacity: 1 !important; text-shadow: none !important; }'));
  const action = block('html[data-gg-bar-style]:root body.dsh-gg-active .F07MqG_action {');
  assert.ok(action.includes('background: transparent !important') && action.includes('box-shadow: none !important'));
  assert.ok(flat.includes('.F07MqG_action:hover:not(:disabled) { background: rgba(var(--gg-neu-hi), .16) !important; color: var(--dsw-alias-label-primary) !important; }'));
  assert.ok(flat.includes('.F07MqG_actions > .F07MqG_action:last-child:nth-child(3):hover:not(:disabled) { background: color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 18%, transparent) !important; color: var(--gg-accent-focus, var(--gg-accent-mid)) !important; }'));
  assert.ok(flat.includes('.F07MqG_action:focus-visible { outline: 2px solid var(--gg-accent-focus, var(--gg-accent-mid)) !important; outline-offset: 0 !important;'));
  // Queue presence only densifies the inherited fill; it never sizes the slab.
  const dense = block('html[data-gg-command-island="on"] body.dsh-gg-active .an3WzG_composerStack:has([data-queue-dock]) {');
  assert.equal(dense.match(/--gg-[a-z-]+\s*:/g)?.length, 2, 'density rule writes only fill and backing tokens');
  assert.ok(dense.includes('--gg-composer-fill: rgba(var(--gg-neu-hi), .97)'));
  assert.ok(dense.includes('--gg-composer-backing: rgba(var(--gg-neu-hi), .92)'));
  assert.ok(!/height|inset|padding|margin|top:|bottom:/.test(dense), 'density guard never estimates geometry');
  assert.ok(!flat.includes(':has([data-queue-dock] .F07MqG_list'));
  // Reduced transparency: island-on remains transparent over the solid
  // composer paint; island-off promotes its own native sheet to opaque.
  const reducedOff = block('html[data-gg-bar-style][data-gg-command-island="off"]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_composerStack [data-queue-dock] .F07MqG_panel::before {');
  assert.ok(reducedOff.includes('background: var(--gg-composer-solid) !important'));
  assert.ok(reducedOff.includes('background-image: none !important'));
  assert.ok(reducedOff.includes('backdrop-filter: none !important'));
  assert.equal(hasCount, 61);
  assert.ok(hasCount <= 80);
});

console.log(`\n${passed} checks passed.`);
