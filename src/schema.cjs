// Single source of truth for Get Glassed!'s persisted schema, bounds, enums,
// defaults and UI metadata. Required by build.cjs/tests; its manifest is
// embedded into the client bundle as a frozen-by-convention plain object.
'use strict';

const PROFILE_FIELDS = [
  {
    key: 'glassDensity', kind: 'enum', default: 'standard',
    allowed: ['clear', 'standard', 'frosted', 'custom'],
    ui: { group: 'appearance', label: 'density.label' },
  },
  {
    key: 'surfaceOpacity', kind: 'integer', default: 82, min: 0, max: 100,
    densityTuned: true, ui: { group: 'tuning', control: 'slider', label: 'tuning.surfaceOpacity', format: 'percent' },
  },
  {
    // Retained only for persistence/migration compatibility. Wallpaper
    // Opacity no longer has a control or drives a root CSS variable.
    key: 'wallpaperOpacity', kind: 'integer', default: 100, min: 0, max: 100, legacy: true,
  },
  {
    key: 'blur', kind: 'integer', default: 18, min: 0, max: 32,
    densityTuned: true, ui: { group: 'background', control: 'slider', label: 'background.blur', format: 'px' },
  },
  {
    key: 'dim', kind: 'integer', default: 40, min: 0, max: 100,
    densityTuned: true, ui: { group: 'background', control: 'slider', label: 'background.dim', format: 'percent' },
  },
  {
    key: 'vignette', kind: 'integer', default: 22, min: 0, max: 60,
    ui: { group: 'tuning', control: 'slider', label: 'tuning.vignette', format: 'percent' },
  },
  {
    // Specular Rim Light is retired from tuning; keep the stored value safe.
    key: 'rimLight', kind: 'integer', default: 78, min: 0, max: 100, densityTuned: true, legacy: true,
  },
  {
    key: 'silverTone', kind: 'integer', default: 50, min: 0, max: 100,
    ui: { group: 'tuning', control: 'slider', label: 'tuning.silverTone', format: 'percent', lightOnly: true },
  },
  { key: 'readingProtection', kind: 'boolean', default: true, ui: { group: 'tuning', control: 'switch', label: 'tuning.readingProtection' } },
  {
    key: 'barMode', kind: 'enum', default: 'all', allowed: ['all', 'active', 'off'],
    ui: { group: 'progress', control: 'segmented', label: 'progress.barMode', optionPrefix: 'barMode.' },
  },
  {
    key: 'barStyle', kind: 'enum', default: 'cut-prism', allowed: ['cut-prism', 'optical-scanner', 'edge-lit', 'arc-surge', 'velocity-stream'],
    ui: { group: 'progress', control: 'select', label: 'progress.barStyle', optionPrefix: 'barStyle.' },
  },
  {
    key: 'flowSpeed', kind: 'integer', default: 50, min: 0, max: 100,
    ui: { group: 'progress', control: 'slider', label: 'progress.flowSpeed', format: 'speed' },
  },
  { key: 'heroGlow', kind: 'boolean', default: true, ui: { group: 'progress', control: 'switch', label: 'progress.heroGlow' } },
  { key: 'completionSweep', kind: 'boolean', default: true, ui: { group: 'progress', control: 'switch', label: 'progress.completionSweep' } },
  {
    key: 'completionCue', kind: 'enum', default: 'both', allowed: ['off', 'pulse', 'chime', 'both'],
    ui: { group: 'cues', control: 'select', label: 'cues.completion' },
  },
  {
    key: 'chimeVolume', kind: 'integer', default: 60, min: 10, max: 100,
    ui: { group: 'cues', control: 'slider', label: 'cues.chimeVolume', format: 'percent' },
  },
  {
    key: 'minRunDuration', kind: 'integer', default: 10, min: 0, max: 60,
    ui: { group: 'cues', control: 'slider', label: 'cues.minDuration', format: 'seconds' },
  },
  {
    key: 'tintCast', kind: 'enum', default: 'neutral', allowed: ['neutral', 'cool'],
    ui: { group: 'tuning', control: 'segmented', label: 'tuning.tintCast', optionPrefix: 'tint.' },
  },
  { key: 'unifiedCommandIsland', kind: 'boolean', default: true, ui: { group: 'cards', control: 'switch', label: 'cards.unifiedCommandIsland' } },
];

const schema = {
  name: '@local/get-glassed',
  version: '2.2.2',
  localeNamespace: 'getGlassed',
  tokenSource: '@local/dsh-get-glassed/tokens',
  backdropTokenSource: '@local/dsh-get-glassed/backdrop-tokens',
  settings: {
    key: 'dsh-get-glassed:backdrop:v1',
    legacyKeyBase64: 'ZHNoLWxpcXVpZC1nbGFzczpiYWNrZHJvcDp2MQ==',
    version: 6,
    legacyVersions: { m4: 5, m32: 4, m31: 3, m3: 2, initial: 1 },
    legacyProfileKeys: { darkBase64: 'YWJ5c3M=', lightBase64: 'ZGF5YnJlYWs=' },
    corruptBackupKey: 'dsh-get-glassed:backdrop:corrupt-backup:v1',
    maxCorruptBackupLength: 262144,
  },
  defaults: {
    kind: 'none', url: null, enabled: true, accentPreset: 'sapphire',
    customAccentHex: '#38BDF8', separateProfiles: true,
    customChimeName: '', hasCustom: false, chimeSound: 'pulse-courier',
  },
  chimeSounds: {
    primary: 'pulse-courier',
    builtIn: ['pulse-courier', 'nova-blip'],
    all: ['pulse-courier', 'nova-blip', 'muted-chime', 'custom'],
    legacySynthesized: 'muted-chime',
    assets: {
      'nova-blip': { path: 'assets/chimes/nova-blip.wav', mime: 'audio/wav' },
      'pulse-courier': { path: 'assets/chimes/pulse-courier.wav', mime: 'audio/wav' },
    },
  },
  glassDensityPresets: {
    clear: { glassDensity: 'clear', surfaceOpacity: 70, rimLight: 60, blur: 10, dim: 16 },
    standard: { glassDensity: 'standard', surfaceOpacity: 82, rimLight: 78, blur: 18, dim: 24 },
    frosted: { glassDensity: 'frosted', surfaceOpacity: 94, rimLight: 88, blur: 28, dim: 36 },
  },
  legacyDensitySurfaces: { clear: 30, standard: 58, frosted: 82 },
  accents: {
    presets: ['ruby', 'carnelian', 'amber', 'citrine', 'peridot', 'emerald', 'turquoise',
      'aquamarine', 'sapphire', 'tanzanite', 'amethyst', 'tourmaline', 'quartz', 'custom'],
    legacyMap: {
      crimson: 'ruby', amber: 'amber', emerald: 'emerald', electric: 'turquoise',
      glacial: 'aquamarine', cobalt: 'sapphire', amethyst: 'amethyst', silver: 'quartz', custom: 'custom',
    },
  },
  appearance: {
    cssProperties: ['--gg-surface-opacity', '--gg-background-opacity', '--gg-background-dim', '--gg-vignette',
      '--gg-silver-tone', '--gg-motion-duration', '--gg-motion-slow',
      '--gg-bar-active-duration', '--gg-bar-idle-duration', '--gg-bar-done-duration',
      '--gg-bar-error-duration', '--gg-bar-paused-duration', '--gg-accent-1', '--gg-accent-2',
      '--gg-accent-3', '--gg-accent-rgb', '--gg-accent-raw', '--gg-accent-focus', '--gg-accent-ink'],
    datasetKeys: ['ggEnabled', 'ggPalette', 'ggAccent', 'ggReadingProtection',
      'ggFlow', 'ggBarMode', 'ggBarStyle', 'ggMotionSpeed', 'ggHeroGlow',
      'ggCompletionSweep', 'ggTint', 'ggCommandIsland'],
  },
  motion: {
    durationSlowSeconds: 4.5, durationBriskSeconds: 2.0,
    barBaseSeconds: { active: 2.4, idle: 3.2, done: 8.0, error: 2.8, paused: 3.2 },
  },
  legacyBarStyles: { 'charged-rail': 'cut-prism' },
  legacyTintCasts: { warm: 'neutral' },
};

Object.defineProperty(schema, 'profileFields', { value: PROFILE_FIELDS, enumerable: true });

module.exports = Object.freeze(schema);
