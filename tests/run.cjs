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
  assert.equal(pkg.version, '2.2.3');
  assert.equal(schema.version, pkg.version);
  assert.equal(api.GET_GLASSED_VERSION, '2.2.3');
  assert.match(api.GET_GLASSED_VERSION, semver);
  assert.ok(client.includes('2.2.3'));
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
  assert.ok(client.includes('"version":"2.2.3"'));
  assert.ok(runtime.includes('const GET_GLASSED_VERSION = SCHEMA.version'));
});
check('v2.2.3 consolidated Settings disclosures, control order, COPY and background hierarchy', () => {
  assert.equal(schema.version, '2.2.3');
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
    ['background.title', 'Background'], ['density.label', 'Density'], ['tuning.tintCast', 'Glass Tint'],
    ['tuning.surfaceOpacity', 'Surface Opacity'], ['tuning.vignette', 'Edge Vignette'],
    ['section.tuning', 'Glass & Surface'], ['section.progress', 'Progress Bars'], ['section.cues', 'Completion Alerts'],
    ['progress.heroGlow', 'Active Bar Glow'], ['progress.flowSpeed', 'Motion Speed'], ['progress.flowSlow', 'Slow'], ['progress.flowBrisk', 'Brisk'],
    ['cards.unifiedCommandIsland', 'Unified Command Island'], ['cards.readingProtection', 'Reading Protection'],
    ['cues.completion', 'Completion Alert'], ['cues.off', 'Off'], ['cues.pulse', 'Light Pulse'], ['cues.chime', 'Muted Chime'], ['cues.both', 'Both'],
    ['cues.chimeSound', 'Chime Sound'], ['cues.chimeVolume', 'Chime Volume'], ['cues.minDuration', 'Minimum Duration'], ['cues.test', 'Test'],
    ['background.chooseHint', 'PNG, JPEG, WebP · max 12 MB'], ['background.urlPlaceholder', 'Paste image URL...'],
    ['background.choose', 'Choose image'], ['background.urlLabel', 'Image URL'], ['background.apply', 'Apply'], ['background.reset', 'Reset'],
  ]) assert.ok(copyBlock.includes(`'${key}': '${label}'`), key + ' COPY');
  for (const retiredCopy of ["'background.note'", "'background.urlSource'", "'background.noImage'", 'Placed behind the glass', 'Image link',
    'No image selected', 'or paste an HTTPS image URL', 'PNG, JPEG or WebP · up to 12 MB', 'Background Image', 'Glass Tuning', 'Glass Density',
    'Glass Tint Cast', 'Cards & Surface', 'Run Cues', 'Hero Bar Glow', 'Completion Cue', 'Minimum Run Duration', 'Test Cue']) {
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
  for (const phrase of ['Chime Sound', 'Pulse', 'Nova', 'Choose custom sound…', 'Remove custom sound',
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
  assert.ok(cues.includes(": h('div', { className: 'dsh-gg-chime-row dsh-gg-chime-row--test-only' }, testCueButton),"));
  assert.ok(cues.includes("disabled: !enabled || profile.completionCue === 'off'"));
  assert.ok(cues.includes('onClick: () => { backdrop.testCue(); }'));
  assert.ok(cues.includes('}, t(\'cues.test\'));'));
  assert.ok(!runtime.includes('dsh-gg-cue-actions'));
  const afterMinimum = cues.slice(cues.indexOf("'cues.minDuration'"));
  assert.ok(!afterMinimum.includes('dsh-gg-test-cue') && !afterMinimum.includes('dsh-gg-chime-test'));
});
check('v2.2.3 Pulse-default and Nova chimes, chimeSound persistence, migration and playback contract', () => {
  const ids = ['pulse-courier', 'nova-blip', 'muted-chime', 'custom'];
  assert.equal(schema.version, '2.2.3');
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
    'chimeSound: defaults.chimeSound', '|| settings.chimeSound !== nextSettings.chimeSound',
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
check('v2.2.3 one shared GlassSelect powers Accent, Completion Cue, Chime Sound and Bar Style; audio/build preserved', () => {
  assert.equal(schema.version, '2.2.3');
  assert.ok(!runtime.includes("h('select'"));
  assert.ok(!runtime.includes("className: 'dsh-gg-select'"));
  assert.equal((runtime.match(/const GlassSelect = \(props\) =>/g) || []).length, 1);
  assert.equal((runtime.match(/h\(GlassSelect, \{/g) || []).length, 4);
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
    "modifier: 'accent'", "modifier: 'bar-style'", "modifier: 'completion-cue'", "modifier: 'chime-sound'",
    "rowClass: 'dsh-gg-segment-row dsh-gg-accent-row'", "rowClass: 'dsh-gg-select-row dsh-gg-select-row--bar-style'",
    "rowClass: 'dsh-gg-select-row dsh-gg-select-row--completion-cue'", "rowClass: 'dsh-gg-chime-row'",
    "dsh-gg-accent-swatch", "dsh-gg-chime-icon"]) {
    assert.ok(runtime.includes(token), token);
  }
  assert.ok(runtime.includes("className: openMenu !== null ? 'dsh-gg-card dsh-gg-accent-open' : 'dsh-gg-card'"));
  assert.equal((runtime.match(/modifier: '[a-z-]+'/g) || []).length, 4, 'one shared component, four modifier call sites');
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
  assert.ok(runtime.includes('entries: BAR_STYLE_IDS.map((id) => ({'));
  assert.ok(runtime.includes('label: t(`barStyle.${id}`)'));
  for (const token of ['function playBuiltinChime', 'ensureBuiltinChimeBuffer', 'scheduleCustomChime(context, buffer, volumePercent)',
    'EMBEDDED_CHIME_BASE64']) assert.ok(runtime.includes(token), 'v2.1.0 audio retained: ' + token);
  const buildHash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'scripts/build.cjs'))).digest('hex');
  assert.equal(buildHash, 'e4516d2f36f26d7e4a70cb7be19f94f7eb7818ebf7d2ea260fb1015955aa7a54');
});
check('v2.1.4 reversible composer isolation from masked scrollBody contract', () => {
  assert.equal(typeof t.installComposerIsolation, 'function');
  assert.equal(schema.version, '2.2.3');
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
  assert.equal(schema.version, '2.2.3');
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
  assert.equal(schema.version, '2.2.3');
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
  const expectedLabels = ['Facet', 'Off'];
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
  assert.equal((runtime.match(/'barStyle\.[a-z-]+':/g) || []).length, 2, 'only Facet and Off visible bar labels');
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
  assert.ok(runtime.includes("backdrop.setProfileSetting('barStyle', entry.value)"));
  assert.ok(runtime.includes("backdrop.setProfileSetting('flowSpeed', numeric)") || runtime.includes("'flowSpeed'"));

  const decode = (encoded) => Buffer.from(encoded, 'base64').toString('utf8');
  const oldVisibleNames = ['Q3V0IFByaXNt', 'T3B0aWNhbCBTY2FubmVy', 'RWRnZS1MaXQ=', 'QXJjIFN1cmdl', 'VmVsb2NpdHkgU3RyZWFt', 'TWVyY3VyeQ==', 'Q2F1c3RpYw==', 'RHVhbCBQbGFzbWE=', 'U3BlY3RyYWwgQ2F1c3RpYw==', 'VHJhY2Vy', 'QmV2ZWw=']
    .map(decode);
  const localized = JSON.parse(fs.readFileSync(path.join(root, 'locale/en.json'), 'utf8'));
  const copyBlock = runtime.slice(runtime.indexOf('const COPY = {'), runtime.indexOf('function sanitizeInteger'));
  for (const source of [copyBlock, pkg.description, localized.meta.description]) {
    for (const oldName of oldVisibleNames) assert.ok(!source.includes(oldName), oldName + ' must not remain visible');
  }
  for (const label of ['Facet', 'Off']) {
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
  for (const rel of ['src/runtime.js', 'src/schema.cjs', 'package.json', 'locale/en.json', 'tests/run.cjs']) {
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
  assert.equal(Object.values(HOST_SELECTORS).reduce((n, g) => n + Object.keys(g).length, 0), 187);
  const rawHashes = [...cssSource.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([A-Za-z0-9_-]{4,}_[A-Za-z0-9_-]+)/g)].filter((m) => !m[1].includes('_GG_HOST_'));
  assert.equal(rawHashes.length, 0);
  assert.equal(hashes.size, 159);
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
  assert.ok(hasCount <= 100, 'remaining :has ' + hasCount);
});
check('final winning reduced-motion/transparency layers are last', () => {
  const rm = css.lastIndexOf('@media (prefers-reduced-motion: reduce)');
  const rt = css.lastIndexOf('@media (prefers-reduced-transparency: reduce)');
  const enhanced = css.indexOf('html[data-gg-enhanced-chat="on"]');
  assert.ok(rm > enhanced && rt > enhanced);
  assert.ok(css.lastIndexOf('transition-duration: 0.001ms') > enhanced);
  assert.ok(css.lastIndexOf('@keyframes gg-orbital-spin') > enhanced);
  assert.ok(css.lastIndexOf('animation: none !important') > css.indexOf('@keyframes gg-orbital-spin'));
  assert.ok(css.slice(rt).includes('var(--gg-bubble-solid)'));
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
  // All four controls share one trigger ref and one close path. Escape, row
  // activation/selection and toggling an open trigger restore focus to it.
  for (const token of ['const triggerRef = React.useRef(null);', 'const closeMenu = (restoreFocus) => {', 'if (restoreFocus) {', 'if (triggerRef.current) triggerRef.current.focus();', 'onChoose(entry);', 'closeMenu(true);']) {
    assert.ok(select.includes(token), token);
  }
  assert.ok((select.match(/closeMenu\(true\);/g) || []).length >= 3, 'choose, Escape and open-trigger toggle restore focus');
  assert.equal((runtime.match(/const GlassSelect = \(props\) =>/g) || []).length, 1);
  assert.equal((runtime.match(/h\(GlassSelect, \{/g) || []).length, 4);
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
check('audio passive unlock, cancel era and preference sync present', () => {
  for (const token of ["addEventListener('pointerdown', unlock, { passive: true, capture: true })", 'audioEra += 1', 'syncAudioPreferences', 'syncPreferences: syncAudioPreferences']) assert.ok(runtime.includes(token), token);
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

console.log(`\n${passed} checks passed.`);
