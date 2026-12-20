window.__ModuleLoader__.load({
  id: '@local/get-glassed',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const SCHEMA = {"name":"@local/get-glassed","version":"2.2.4","localeNamespace":"getGlassed","tokenSource":"@local/dsh-get-glassed/tokens","backdropTokenSource":"@local/dsh-get-glassed/backdrop-tokens","settings":{"key":"dsh-get-glassed:backdrop:v1","legacyKeyBase64":"ZHNoLWxpcXVpZC1nbGFzczpiYWNrZHJvcDp2MQ==","version":6,"legacyVersions":{"m4":5,"m32":4,"m31":3,"m3":2,"initial":1},"legacyProfileKeys":{"darkBase64":"YWJ5c3M=","lightBase64":"ZGF5YnJlYWs="},"corruptBackupKey":"dsh-get-glassed:backdrop:corrupt-backup:v1","maxCorruptBackupLength":262144},"defaults":{"kind":"none","url":null,"enabled":true,"accentPreset":"sapphire","customAccentHex":"#38BDF8","separateProfiles":true,"customChimeName":"","hasCustom":false,"chimeSound":"pulse-courier"},"chimeSounds":{"primary":"pulse-courier","builtIn":["pulse-courier","nova-blip"],"all":["pulse-courier","nova-blip","muted-chime","custom"],"legacySynthesized":"muted-chime","assets":{"nova-blip":{"path":"assets/chimes/nova-blip.wav","mime":"audio/wav"},"pulse-courier":{"path":"assets/chimes/pulse-courier.wav","mime":"audio/wav"}}},"glassDensityPresets":{"clear":{"glassDensity":"clear","surfaceOpacity":70,"rimLight":60,"blur":10,"dim":16},"standard":{"glassDensity":"standard","surfaceOpacity":82,"rimLight":78,"blur":18,"dim":40},"frosted":{"glassDensity":"frosted","surfaceOpacity":94,"rimLight":88,"blur":28,"dim":36}},"legacyDensitySurfaces":{"clear":30,"standard":58,"frosted":82},"accents":{"presets":["ruby","carnelian","amber","citrine","peridot","emerald","turquoise","aquamarine","sapphire","tanzanite","amethyst","tourmaline","quartz","custom"],"legacyMap":{"crimson":"ruby","amber":"amber","emerald":"emerald","electric":"turquoise","glacial":"aquamarine","cobalt":"sapphire","amethyst":"amethyst","silver":"quartz","custom":"custom"}},"appearance":{"cssProperties":["--gg-surface-opacity","--gg-background-opacity","--gg-background-dim","--gg-vignette","--gg-motion-duration","--gg-motion-slow","--gg-bar-active-duration","--gg-accent-1","--gg-accent-2","--gg-accent-3","--gg-accent-rgb","--gg-accent-raw","--gg-accent-focus","--gg-accent-ink"],"datasetKeys":["ggEnabled","ggPalette","ggAccent","ggReadingProtection","ggBarStyle","ggMotionSpeed","ggHeroGlow","ggTint","ggCommandIsland"]},"motion":{"durationSlowSeconds":4.5,"durationBriskSeconds":2,"barBaseSeconds":{"active":2.4,"idle":3.2,"done":8,"error":2.8,"paused":3.2}},"legacyBarStyles":{"charged-rail":"cut-prism","arc-surge":"cut-prism","velocity-stream":"cut-prism","mercury":"cut-prism","caustic":"cut-prism","optical-scanner":"cut-prism","edge-lit":"cut-prism"},"legacyBarModes":{"off":"off"},"legacyTintCasts":{"warm":"neutral"},"profileFields":[{"key":"glassDensity","kind":"enum","default":"standard","allowed":["clear","standard","frosted","custom"],"ui":{"group":"appearance","label":"density.label"}},{"key":"surfaceOpacity","kind":"integer","default":82,"min":0,"max":100,"densityTuned":true,"ui":{"group":"tuning","control":"slider","label":"tuning.surfaceOpacity","format":"percent"}},{"key":"wallpaperOpacity","kind":"integer","default":100,"min":0,"max":100,"legacy":true},{"key":"blur","kind":"integer","default":18,"min":0,"max":32,"densityTuned":true,"ui":{"group":"background","control":"slider","label":"background.blur","format":"px"}},{"key":"dim","kind":"integer","default":40,"min":0,"max":100,"densityTuned":true,"ui":{"group":"background","control":"slider","label":"background.dim","format":"percent"}},{"key":"vignette","kind":"integer","default":22,"min":0,"max":60,"ui":{"group":"tuning","control":"slider","label":"tuning.vignette","format":"percent"}},{"key":"rimLight","kind":"integer","default":78,"min":0,"max":100,"densityTuned":true,"legacy":true},{"key":"readingProtection","kind":"boolean","default":false,"ui":{"group":"cards","control":"switch","label":"cards.readingProtection"}},{"key":"barStyle","kind":"enum","default":"cut-prism","allowed":["cut-prism","off"],"ui":{"group":"progress","control":"select","label":"progress.barStyle","optionPrefix":"barStyle."}},{"key":"flowSpeed","kind":"integer","default":50,"min":0,"max":100,"ui":{"group":"progress","control":"slider","label":"progress.flowSpeed","format":"speed"}},{"key":"heroGlow","kind":"boolean","default":true,"ui":{"group":"progress","control":"switch","label":"progress.heroGlow"}},{"key":"completionCue","kind":"enum","default":"both","allowed":["off","pulse","chime","both"],"ui":{"group":"cues","control":"select","label":"cues.completion"}},{"key":"chimeVolume","kind":"integer","default":60,"min":10,"max":100,"ui":{"group":"cues","control":"slider","label":"cues.chimeVolume","format":"percent"}},{"key":"minRunDuration","kind":"integer","default":10,"min":0,"max":60,"ui":{"group":"cues","control":"slider","label":"cues.minDuration","format":"seconds"}},{"key":"tintCast","kind":"enum","default":"neutral","allowed":["neutral","cool"],"ui":{"group":"tuning","control":"segmented","label":"tuning.tintCast","optionPrefix":"tint."}},{"key":"unifiedCommandIsland","kind":"boolean","default":true,"ui":{"group":"cards","control":"switch","label":"cards.unifiedCommandIsland"}}]};
    const GET_GLASSED_VERSION = SCHEMA.version;
    try {
      if (typeof module !== 'undefined' && module.exports) {
        module.exports.GET_GLASSED_VERSION = GET_GLASSED_VERSION;
      }
    } catch (_) {}
    const CSS = "/* ==========================================================================\n   GET GLASSED! v2.0.0 · Get Glassed! visual theme for DeepSeek Harness\n   --------------------------------------------------------------------------\n   Restrained jewel-and-metal material styling. Smoked graphite glass for the\n   Dark palette; darker OLED pewter silver for the Light palette.\n   Depth comes from soft gradients, restrained translucency, hairline silver\n   rims and static painterly light — not live foreground backdrop blur or\n   rainbow color. The host owns layout and the bulk of color via tokens.\n   Every optical rule is gated by our marker style element, present only\n   while one of the two registered themes is active.\n\n   M3 runtime handoff (all consumed below with safe fallbacks):\n     --gg-surface-opacity 0..1 · --gg-background-dim 0..1\n     --gg-vignette 0..0.6 · --gg-motion-duration / --gg-motion-slow\n     --gg-bar-*-duration · --gg-accent-1/2/3 + --gg-accent-rgb · html[data-gg-*] attrs.\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   1. Material variables (smoked graphite / brushed silver)\n   -------------------------------------------------------------------------- */\n\nbody[data-ds-dark-theme]:has(style[data-get-glass-active]) {\n  --gg-canvas: #070809;\n  --gg-frame-base: #08090b;\n  --gg-frame-still:\n    radial-gradient(ellipse 88% 78% at 84% 0%, rgba(222, 225, 229, 0.17), transparent 67%),\n    radial-gradient(ellipse 80% 76% at 4% 100%, rgba(151, 158, 167, 0.17), transparent 69%),\n    radial-gradient(ellipse 52% 62% at 46% 52%, rgba(183, 187, 193, 0.065), transparent 72%),\n    linear-gradient(132deg, #070809 0%, #0d0f12 28%, #15181d 54%, #0b0d10 78%, #16191d 100%);\n  --gg-aurora:\n    radial-gradient(ellipse 46% 58% at 18% 29%, rgba(226, 231, 237, 0.38) 0%, rgba(181, 187, 195, 0.14) 36%, transparent 70%),\n    radial-gradient(ellipse 44% 54% at 80% 20%, rgba(250, 250, 248, 0.22) 0%, rgba(213, 217, 222, 0.085) 40%, transparent 70%),\n    radial-gradient(ellipse 44% 56% at 69% 84%, rgba(176, 182, 190, 0.30) 0%, rgba(139, 146, 155, 0.11) 38%, transparent 70%),\n    radial-gradient(ellipse 40% 50% at 17% 82%, rgba(112, 120, 130, 0.28) 0%, rgba(125, 132, 142, 0.10) 38%, transparent 70%),\n    radial-gradient(ellipse 34% 44% at 48% 52%, rgba(219, 223, 229, 0.11) 0%, rgba(198, 204, 212, 0.035) 42%, transparent 72%);\n  --gg-aurora-opacity: 0.86;\n\n  /* Runtime-driven luminance. Dark stays smoked graphite; the accent triple\n     comes from the selected preset (deep / mid / light) or the glacial default. */\n  --gg-surf: var(--gg-surface-opacity, 0.82);\n  --gg-rim: 0.78;\n  --gg-a-rgb: var(--gg-accent-rgb, 56, 189, 248);\n  --gg-accent-deep: var(--gg-accent-1, #0EA5E9);\n  --gg-accent-mid: var(--gg-accent-2, #38BDF8);\n  --gg-accent-light: var(--gg-accent-3, #7DD3FC);\n  --gg-accent-line: var(--gg-accent-mid);\n  --gg-accent: var(--gg-accent-line);\n  --gg-accent-menu-bg: rgba(20, 27, 38, 0.988);\n  --gg-accent-menu-border: rgba(226, 238, 250, calc(var(--gg-rim) * 0.34));\n  --gg-accent-menu-shadow: 0 22px 54px -18px rgba(0, 0, 0, 0.86), inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.18));\n  /* M3.1 density tiers. Surface Opacity is structural-pane alpha. Floating\n     chat slabs (composer, milestone dock, menus/popovers) map to a higher\n     tier: Clear 70->88.7%, Standard 82->94.2%, Frosted 94->98.5%. */\n  --gg-alpha-struct: clamp(0.30, var(--gg-surf), 0.96);\n  --gg-alpha-strong: clamp(0.55, calc(0.565 + var(--gg-surf) * 0.46), 0.985);\n  --gg-alpha-soft: clamp(0.08, calc(var(--gg-alpha-struct) * 0.92), 0.90);\n  --gg-alpha-glass: clamp(0.12, calc(var(--gg-alpha-struct) * 0.94), 0.94);\n  --gg-alpha-card: var(--gg-alpha-struct);\n  --gg-alpha-code: clamp(0.12, calc(var(--gg-alpha-struct) * 0.98), 0.97);\n  /* M3.2 Code & Diff Opacity is its own axis: runtime emits 0.75..1 and\n     neither density/Surface Opacity nor card settings touch it. Headers are\n     derived slightly denser; Reading Protection off still damps both. */\n  --gg-code-a: 0.9;\n  --gg-code-head-a: clamp(0.8, calc(var(--gg-code-a) + 0.06), 1);\n  --gg-code-inline: rgba(200, 212, 226, calc(var(--gg-code-a) * 0.11));\n  /* Dark sliders: rich low-glare jewel accent1 -> accent2 on recessed dark. */\n  --gg-range-track: rgba(4, 8, 14, 0.82);\n  --gg-range-track-border: rgba(218, 231, 246, calc(var(--gg-rim) * 0.18));\n  --gg-range-track-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.84),\n    inset 0 -0.5px 0 rgba(255, 255, 255, 0.075);\n  --gg-range-fill-from: var(--gg-accent-deep);\n  --gg-range-fill-to: var(--gg-accent-mid);\n  --gg-range-thumb-bg: linear-gradient(145deg, #f6f9fd 0%, #d6e0eb 58%, #bdcad9 100%);\n  --gg-range-thumb-border: color-mix(in srgb, var(--gg-accent-mid) 48%, #0b1119);\n  --gg-range-thumb-shadow:\n    0 1px 3px rgba(0, 0, 0, 0.64),\n    inset 0 1px 0 rgba(255, 255, 255, 0.94);\n  --gg-range-thumb-hover-shadow:\n    0 0 0 3px rgba(var(--gg-a-rgb), 0.22),\n    0 2px 8px -1px rgba(0, 0, 0, 0.62),\n    inset 0 1px 0 rgba(255, 255, 255, 0.98);\n  --gg-status-done: var(--gg-accent-focus, var(--gg-accent-light));\n  --gg-status-paused: #D97706;\n  --gg-status-paused-rgb: 217, 119, 6;\n  --gg-status-error: #E11D48;\n  --gg-status-error-rgb: 225, 29, 72;\n\n  --gg-titlebar: linear-gradient(90deg, rgba(18, 20, 24, calc(var(--gg-alpha-struct) * 0.98)), rgba(34, 36, 42, calc(var(--gg-alpha-struct) * 0.94)) 48%, rgba(48, 50, 57, calc(var(--gg-alpha-struct) * 0.96)));\n  --gg-hairline: rgba(238, 241, 246, 0.15);\n  --gg-sidebar-bg: linear-gradient(155deg, rgba(65, 70, 78, calc(var(--gg-alpha-struct) * 1.0)), rgba(23, 25, 30, calc(var(--gg-alpha-struct) * 0.96)) 55%, rgba(42, 46, 54, calc(var(--gg-alpha-struct) * 1.0)));\n  --gg-glass-border: rgba(240, 243, 247, 0.32);\n  --gg-sidebar-seam: rgba(226, 238, 250, 0.34);\n  --gg-sidebar-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.40)),\n    inset 0 0 0 1px rgba(255, 255, 255, calc(var(--gg-rim) * 0.09)),\n    0 28px 68px -24px rgba(0, 0, 0, 0.74),\n    0 0 56px -28px rgba(var(--gg-a-rgb), 0.24);\n  --gg-row-border: rgba(var(--gg-a-rgb), 0.42);\n  --gg-row-glow: rgba(var(--gg-a-rgb), 0.42);\n  --gg-cta-bg: linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.06));\n  --gg-cta-bg-hover: linear-gradient(135deg, rgba(255, 255, 255, 0.26), rgba(255, 255, 255, 0.11));\n  --gg-cta-border: rgba(255, 255, 255, calc(var(--gg-rim) * 0.46));\n  --gg-cta-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.46)),\n    0 12px 32px rgba(0, 0, 0, 0.22);\n  --gg-cta-shadow-hover:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.615)),\n    0 16px 38px rgba(0, 0, 0, 0.32),\n    0 0 24px -9px rgba(var(--gg-a-rgb), 0.34);\n  --gg-header-bg: linear-gradient(180deg, rgba(14, 18, 25, calc(var(--gg-alpha-strong) * 0.99)), rgba(14, 18, 25, calc(var(--gg-alpha-strong) * 0.894)));\n  --gg-heading-glow: rgba(244, 246, 249, 0.22);\n  --gg-composer-fill: rgba(17, 22, 30, var(--gg-alpha-strong));\n  --gg-composer-backing: rgba(11, 18, 28, calc(var(--gg-alpha-strong) * 0.90));\n  --gg-composer-sheen: linear-gradient(140deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.205)), rgba(255, 255, 255, calc(var(--gg-rim) * 0.032)) 32%, transparent 68%, rgba(255, 255, 255, calc(var(--gg-rim) * 0.09)));\n  --gg-composer-rim: linear-gradient(135deg, rgba(226, 233, 243, 0.72) 0%, rgba(150, 163, 180, 0.40) 24%, rgba(91, 105, 124, 0.46) 48%, rgba(196, 208, 222, 0.58) 72%, rgba(115, 130, 149, 0.42) 100%);\n  --gg-composer-shadow:\n    0 26px 76px -18px rgba(0, 0, 0, 0.76),\n    0 0 54px -24px rgba(218, 225, 234, 0.30),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.308));\n  --gg-composer-shadow-focus:\n    0 30px 84px -18px rgba(0, 0, 0, 0.80),\n    0 0 0 1px rgba(var(--gg-a-rgb), 0.48),\n    0 0 60px -24px rgba(var(--gg-a-rgb), 0.62),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.41));\n  --gg-composer-rim-focus: linear-gradient(135deg, var(--gg-accent-light) 0%, var(--gg-accent-mid) 26%, color-mix(in srgb, var(--gg-accent-mid) 52%, #0b1119) 48%, var(--gg-accent-light) 72%, var(--gg-accent-deep) 100%);\n  --gg-chip-bg: rgba(255, 255, 255, 0.075);\n  --gg-chip-bg-hover: rgba(255, 255, 255, 0.14);\n  --gg-chip-border: rgba(255, 255, 255, 0.20);\n  --gg-icon-accent: #dde2e9;\n  --gg-send-bg: linear-gradient(145deg, #f5f6f8 0%, #d8dce3 55%, #b3bac5 100%);\n  --gg-send-ink: #141821;\n  --gg-send-shadow: 0 8px 22px -8px rgba(0, 0, 0, 0.70), inset 0 1px 0 rgba(255, 255, 255, 0.95);\n  --gg-send-shadow-hover: 0 10px 28px -8px rgba(0, 0, 0, 0.78), 0 0 24px -6px rgba(235, 240, 248, 0.34), inset 0 1px 0 #ffffff;\n  --gg-progress-track: rgba(178, 203, 224, 0.17);\n  --gg-progress-border: rgba(224, 240, 248, 0.42);\n  --gg-progress-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.80),\n    inset 0 -0.5px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.128)),\n    0 1px 0 rgba(255, 255, 255, 0.05);\n  --gg-progress-done-fill: var(--gg-accent-focus, var(--gg-accent-mid));\n  --gg-progress-glow: rgba(var(--gg-a-rgb), 0.52);\n  --gg-backdrop-tint-rgb: 4, 8, 13;\n  --gg-user-bubble-bg: linear-gradient(135deg, rgba(55, 64, 78, calc(var(--gg-alpha-struct) * 0.98)), rgba(30, 36, 46, calc(var(--gg-alpha-struct) * 0.92)) 54%, rgba(43, 51, 64, calc(var(--gg-alpha-struct) * 0.96)));\n  --gg-user-bubble-border: rgba(242, 244, 247, 0.32);\n  --gg-user-bubble-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.333)),\n    0 16px 40px -16px rgba(0, 0, 0, 0.48),\n    0 0 28px -18px rgba(var(--gg-a-rgb), 0.28);\n  --gg-assistant-bg: linear-gradient(145deg, rgba(45, 54, 68, calc(var(--gg-alpha-struct) * 0.98)), rgba(24, 29, 38, calc(var(--gg-alpha-struct) * 0.90)) 54%, rgba(34, 41, 53, calc(var(--gg-alpha-struct) * 0.95)));\n  --gg-assistant-border: rgba(238, 242, 247, 0.22);\n  --gg-assistant-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.205)),\n    0 20px 56px -28px rgba(0, 0, 0, 0.72),\n    0 0 46px -30px rgba(var(--gg-a-rgb), 0.28);\n  --gg-button-primary-bg: linear-gradient(145deg, #f1f3f6, #c4ccd6);\n  --gg-button-primary-ink: #151920;\n  --gg-button-primary-border: rgba(255, 255, 255, 0.72);\n  --gg-button-primary-shadow: 0 10px 26px -12px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 1.218));\n  --gg-panel-bg: linear-gradient(148deg, rgba(34, 41, 53, calc(var(--gg-alpha-strong) * 1.01)), rgba(17, 22, 30, calc(var(--gg-alpha-strong) * 0.98)));\n  --gg-panel-border: rgba(239, 242, 247, 0.26);\n  --gg-panel-shadow:\n    0 46px 116px -28px rgba(0, 0, 0, 0.82),\n    0 0 0 1px rgba(255, 255, 255, calc(var(--gg-rim) * 0.115)),\n    0 0 84px -36px rgba(var(--gg-a-rgb), 0.28);\n  --gg-dialog-bg: rgba(16, 22, 31, var(--gg-alpha-strong));\n  --gg-dialog-shadow:\n    0 42px 106px -24px rgba(0, 0, 0, 0.82),\n    0 0 0 1px rgba(241, 244, 248, calc(var(--gg-rim) * 0.256)),\n    0 0 78px -34px rgba(var(--gg-a-rgb), 0.30);\n  --gg-sidebar-solid: #14171d;\n  --gg-composer-solid: #171a20;\n  --gg-assistant-solid: #1a1d24;\n  --gg-panel-solid: #1a1d24;\n  --gg-dialog-solid: #20242b;\n  --gg-titlebar-solid: #121419;\n  --gg-header-solid: #14171c;\n  --gg-bubble-solid: #242932;\n\n  /* M3 foreground, code, trace and report-card materials. */\n  --gg-pane-bg: rgba(12, 16, 23, calc(var(--gg-alpha-struct) * 0.98));\n  --gg-pane-border: rgba(226, 236, 249, calc(var(--gg-rim) * 0.18));\n  --gg-pane-inset: rgba(255, 255, 255, calc(var(--gg-rim) * 0.22));\n  --gg-code-bg: rgba(8, 11, 17, var(--gg-code-a));\n  --gg-code-header: rgba(36, 45, 60, var(--gg-code-head-a));\n  --gg-code-border: rgba(221, 232, 245, calc(var(--gg-rim) * 0.20));\n  --gg-code-inset: rgba(255, 255, 255, calc(var(--gg-rim) * 0.18));\n  --gg-card-flat: rgba(30, 38, 51, calc(var(--gg-alpha-struct) * 0.96));\n  --gg-card-glass-bg: linear-gradient(148deg, rgba(57, 67, 83, calc(var(--gg-alpha-card) * 0.98)), rgba(25, 31, 42, calc(var(--gg-alpha-card) * 0.90)) 56%, rgba(38, 46, 60, calc(var(--gg-alpha-card) * 0.94)));\n  --gg-card-glass-hover: linear-gradient(148deg, rgba(76, 89, 108, calc(var(--gg-alpha-card) * 1.0)), rgba(39, 48, 63, calc(var(--gg-alpha-card) * 0.93)) 56%, rgba(53, 65, 84, calc(var(--gg-alpha-card) * 0.96)));\n  --gg-card-glass-header: rgba(68, 80, 98, calc(var(--gg-alpha-struct) * 0.96));\n  --gg-card-glass-border: rgba(222, 233, 246, calc(var(--gg-rim) * 0.22));\n  --gg-card-glass-inset: rgba(255, 255, 255, calc(var(--gg-rim) * 0.22));\n  --gg-card-glass-shadow: 0 14px 34px -20px rgba(0, 0, 0, 0.68), inset 0 1px 0 var(--gg-card-glass-inset);\n  --gg-glass-row: rgba(255, 255, 255, 0.045);\n  --gg-glass-row-hover: rgba(var(--gg-a-rgb), 0.10);\n  --gg-table-border: rgba(223, 234, 247, 0.15);\n  --gg-table-divider: rgba(223, 234, 247, 0.10);\n  --gg-table-head: rgba(var(--gg-a-rgb), 0.13);\n  --gg-table-zebra: rgba(226, 235, 246, 0.045);\n  --gg-scroll-thumb: rgba(210, 220, 232, 0.26);\n  --gg-scroll-thumb-hover: rgba(var(--gg-a-rgb), 0.54);\n}\n\nbody:not([data-ds-dark-theme]):has(style[data-get-glass-active]) {\n  /* Permanent Light brushed-silver hierarchy at the native-baseline 50%\n     midpoint. Palette endpoints are fixed constants; no runtime tone ramp.\n     Every resolved surface stays at or below the #EAEEF3 ceiling. */\n  --gg-silver-mist: #BCC7D3;\n  --gg-silver-pewter: #8793A1;\n  --gg-silver-canvas: color-mix(in srgb, var(--gg-silver-mist), var(--gg-silver-pewter) 50%);\n  --gg-silver-shell: color-mix(in srgb, #AEBBC8, #768392 50%);\n  --gg-silver-header: color-mix(in srgb, #B7C3CF, #99A6B4 50%);\n  --gg-silver-card: color-mix(in srgb, #C1CBD4, #B3BDC8 50%);\n  --gg-silver-composer: color-mix(in srgb, var(--gg-silver-card) 86%, var(--gg-silver-shell));\n  --gg-silver-code: color-mix(in srgb, #A7B3C1, #838F9B 50%);\n  --gg-silver-code-head: color-mix(in srgb, var(--gg-silver-code) 82%, #64748B);\n  --gg-side-silver-a: color-mix(in srgb, var(--gg-silver-shell) 82%, var(--gg-silver-card));\n  --gg-side-silver-b: color-mix(in srgb, var(--gg-silver-shell) 94%, var(--gg-silver-canvas));\n\n  --gg-surf: var(--gg-surface-opacity, 0.82);\n  --gg-rim: 0.78;\n  --gg-a-rgb: var(--gg-accent-rgb, 14, 165, 233);\n  --gg-accent-deep: var(--gg-accent-1, #0284C7);\n  --gg-accent-mid: var(--gg-accent-2, #0EA5E9);\n  --gg-accent-light: var(--gg-accent-3, #38BDF8);\n  --gg-accent-line: var(--gg-accent-deep);\n  --gg-accent: var(--gg-accent-line);\n  --gg-accent-menu-bg: #BEC7D0;\n  --gg-accent-menu-border: rgba(51, 65, 85, calc(0.20 + var(--gg-rim) * 0.18));\n  --gg-accent-menu-shadow: 0 22px 50px -18px rgba(24, 38, 57, 0.34), inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.78));\n  --gg-alpha-struct: clamp(0.30, var(--gg-surf), 0.96);\n  --gg-alpha-strong: clamp(0.55, calc(0.565 + var(--gg-surf) * 0.46), 0.985);\n  --gg-alpha-soft: clamp(0.08, calc(var(--gg-alpha-struct) * 0.92), 0.90);\n  --gg-alpha-glass: clamp(0.12, calc(var(--gg-alpha-struct) * 0.94), 0.94);\n  --gg-alpha-card: var(--gg-alpha-struct);\n  --gg-alpha-code: clamp(0.12, calc(var(--gg-alpha-struct) * 0.98), 0.97);\n  /* M3.2 independent Code & Diff Opacity axis, mirroring Dark. */\n  --gg-code-a: 0.9;\n  --gg-code-head-a: clamp(0.8, calc(var(--gg-code-a) + 0.06), 1);\n  --gg-code-inline: rgba(71, 85, 105, calc(var(--gg-code-a) * 0.16));\n  /* Light sliders: luminous accent2 -> accent3 pale/mid fill over a\n     recessed pewter track, with darker tinted hairline and thumb border. */\n  --gg-range-track: rgba(30, 41, 55, 0.27);\n  --gg-range-track-border: rgba(38, 51, 67, 0.38);\n  --gg-range-track-shadow:\n    inset 0 1px 2px rgba(15, 23, 42, 0.22),\n    inset 0 -0.5px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.52));\n  --gg-range-fill-from: var(--gg-accent-mid);\n  --gg-range-fill-to: var(--gg-accent-light);\n  --gg-range-thumb-bg: linear-gradient(145deg, #f4f7fa 0%, #dce4ec 58%, #bec9d5 100%);\n  --gg-range-thumb-border: color-mix(in srgb, var(--gg-accent-deep) 60%, #1e293b);\n  --gg-range-thumb-shadow:\n    0 1px 3px rgba(31, 45, 62, 0.36),\n    inset 0 1px 0 rgba(255, 255, 255, 0.96),\n    0 0 0 1px rgba(51, 65, 85, 0.10);\n  --gg-range-thumb-hover-shadow:\n    0 0 0 3px rgba(var(--gg-a-rgb), 0.22),\n    0 2px 8px -1px rgba(31, 45, 62, 0.34),\n    inset 0 1px 0 rgba(255, 255, 255, 0.98);\n  --gg-status-done: var(--gg-accent-focus, var(--gg-accent-deep));\n  --gg-status-paused: #B45309;\n  --gg-status-paused-rgb: 180, 83, 9;\n  --gg-status-error: #BE123C;\n  --gg-status-error-rgb: 190, 18, 60;\n\n  --gg-canvas: var(--gg-silver-canvas);\n  --gg-frame-base: color-mix(in srgb, var(--gg-silver-shell) 78%, var(--gg-silver-canvas));\n  --gg-frame-still:\n    radial-gradient(ellipse 84% 76% at 84% 0%, color-mix(in srgb, var(--gg-silver-card) 58%, transparent), transparent 66%),\n    radial-gradient(ellipse 80% 78% at 4% 100%, color-mix(in srgb, var(--gg-silver-pewter) 42%, transparent), transparent 69%),\n    radial-gradient(ellipse 56% 64% at 46% 50%, color-mix(in srgb, var(--gg-silver-card) 18%, transparent), transparent 72%),\n    linear-gradient(132deg,\n      color-mix(in srgb, var(--gg-silver-shell) 78%, var(--gg-silver-canvas)) 0%,\n      var(--gg-silver-shell) 28%,\n      color-mix(in srgb, var(--gg-silver-shell) 74%, var(--gg-silver-canvas)) 53%,\n      var(--gg-silver-shell) 78%,\n      color-mix(in srgb, var(--gg-silver-shell) 86%, var(--gg-silver-canvas)) 100%);\n  --gg-aurora:\n    radial-gradient(ellipse 46% 56% at 17% 22%, color-mix(in srgb, var(--gg-silver-card) 78%, transparent) 0%, color-mix(in srgb, var(--gg-silver-card) 34%, transparent) 38%, transparent 72%),\n    radial-gradient(ellipse 46% 58% at 82% 22%, color-mix(in srgb, var(--gg-silver-pewter) 40%, transparent) 0%, color-mix(in srgb, var(--gg-silver-pewter) 18%, transparent) 40%, transparent 72%),\n    radial-gradient(ellipse 46% 58% at 72% 82%, color-mix(in srgb, var(--gg-silver-shell) 46%, transparent) 0%, color-mix(in srgb, var(--gg-silver-card) 20%, transparent) 40%, transparent 72%),\n    radial-gradient(ellipse 42% 50% at 18% 82%, color-mix(in srgb, var(--gg-silver-pewter) 36%, transparent) 0%, color-mix(in srgb, var(--gg-silver-shell) 18%, transparent) 38%, transparent 72%),\n    radial-gradient(ellipse 38% 46% at 48% 52%, color-mix(in srgb, var(--gg-silver-card) 44%, transparent) 0%, color-mix(in srgb, var(--gg-silver-card) 14%, transparent) 42%, transparent 72%);\n  --gg-aurora-opacity: 0.82;\n  --gg-titlebar: var(--gg-silver-header);\n  --gg-hairline: rgba(51, 65, 85, 0.18);\n  --gg-sidebar-bg: linear-gradient(155deg,\n    color-mix(in srgb, var(--gg-side-silver-a) calc(var(--gg-alpha-struct) * 99%), transparent) 0%,\n    color-mix(in srgb, var(--gg-side-silver-b) calc(var(--gg-alpha-struct) * 96%), transparent) 55%,\n    color-mix(in srgb, var(--gg-silver-shell) calc(var(--gg-alpha-struct) * 98%), transparent) 100%);\n  --gg-glass-border: rgba(226, 234, 242, calc(var(--gg-rim) * 0.78));\n  --gg-sidebar-seam: rgba(22, 34, 48, 0.44);\n  --gg-sidebar-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.86)),\n    inset 0 0 0 1px rgba(248, 251, 254, calc(var(--gg-rim) * 0.46)),\n    0 0 0 1px rgba(39, 48, 61, 0.16),\n    0 26px 64px -24px rgba(32, 41, 54, 0.38),\n    0 0 52px -26px rgba(95, 113, 136, 0.30);\n  --gg-row-border: rgba(var(--gg-a-rgb), 0.44);\n  --gg-row-glow: rgba(var(--gg-a-rgb), 0.32);\n  --gg-cta-bg: linear-gradient(135deg, color-mix(in srgb, var(--gg-silver-card) 80%, transparent), color-mix(in srgb, var(--gg-silver-shell) 48%, transparent));\n  --gg-cta-bg-hover: linear-gradient(135deg, color-mix(in srgb, var(--gg-silver-card) 92%, transparent), color-mix(in srgb, var(--gg-silver-card) 58%, transparent));\n  --gg-cta-border: rgba(250, 252, 254, calc(var(--gg-rim) * 0.94));\n  --gg-cta-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.84)),\n    0 12px 32px rgba(30, 39, 52, 0.22),\n    0 0 24px -10px rgba(var(--gg-a-rgb), 0.28);\n  --gg-cta-shadow-hover:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 1.02)),\n    0 16px 38px rgba(30, 39, 52, 0.26),\n    0 0 26px -9px rgba(var(--gg-a-rgb), 0.46);\n  --gg-header-bg: linear-gradient(180deg,\n    color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-strong) * 100%), transparent),\n    color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-strong) * 88%), transparent));\n  --gg-heading-glow: rgba(214, 224, 235, calc(var(--gg-rim) * 0.48));\n  --gg-composer-fill: color-mix(in srgb, var(--gg-silver-composer) calc(var(--gg-alpha-strong) * 100%), transparent);\n  --gg-composer-backing: color-mix(in srgb, var(--gg-silver-composer) calc(var(--gg-alpha-strong) * 90%), transparent);\n  --gg-composer-sheen: linear-gradient(140deg, rgba(244, 249, 253, calc(var(--gg-rim) * 0.48)), rgba(244, 249, 253, calc(var(--gg-rim) * 0.10)) 34%, transparent 68%, rgba(244, 249, 253, calc(var(--gg-rim) * 0.19)));\n  --gg-composer-rim: linear-gradient(135deg, rgba(246, 249, 252, 0.82) 0%, rgba(184, 196, 210, 0.66) 24%, rgba(118, 134, 153, 0.56) 48%, rgba(232, 238, 244, 0.72) 72%, rgba(148, 162, 179, 0.58) 100%);\n  --gg-composer-shadow:\n    0 26px 68px -22px rgba(30, 39, 52, 0.38),\n    0 0 52px -22px rgba(164, 180, 198, 0.44),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 1.25));\n  --gg-composer-shadow-focus:\n    0 30px 76px -22px rgba(27, 36, 50, 0.42),\n    0 0 0 1px rgba(var(--gg-a-rgb), 0.55),\n    0 0 62px -22px rgba(var(--gg-a-rgb), 0.62),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 1.25));\n  --gg-composer-rim-focus: linear-gradient(135deg, var(--gg-accent-light) 0%, var(--gg-accent-mid) 28%, color-mix(in srgb, var(--gg-accent-deep) 58%, #eff4f9) 48%, var(--gg-accent-light) 72%, var(--gg-accent-mid) 100%);\n  --gg-chip-bg: color-mix(in srgb, var(--gg-silver-card) 42%, transparent);\n  --gg-chip-bg-hover: color-mix(in srgb, var(--gg-silver-card) 64%, transparent);\n  --gg-chip-border: rgba(250, 252, 254, calc(var(--gg-rim) * 0.56));\n  --gg-icon-accent: #1e293b;\n  --gg-send-bg: linear-gradient(145deg, #3b424d 0%, #242a33 55%, #14181f 100%);\n  --gg-send-ink: #f8fafc;\n  --gg-send-shadow: 0 8px 22px -8px rgba(22, 29, 40, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.24);\n  --gg-send-shadow-hover: 0 10px 28px -8px rgba(22, 29, 40, 0.62), 0 0 24px -7px rgba(var(--gg-a-rgb), 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.32);\n  --gg-progress-track: rgba(30, 41, 55, 0.30);\n  --gg-progress-border: rgba(30, 41, 55, 0.46);\n  --gg-progress-shadow:\n    inset 0 1px 2px rgba(20, 29, 42, 0.24),\n    inset 0 -0.5px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.54)),\n    0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.92));\n  --gg-progress-done-fill: var(--gg-accent-focus, var(--gg-accent-deep));\n  --gg-progress-glow: rgba(var(--gg-a-rgb), 0.40);\n  --gg-backdrop-tint-rgb: 24, 34, 48;\n  --gg-user-bubble-bg: linear-gradient(135deg,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-struct) * 98%), transparent),\n    color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-struct) * 90%), transparent) 55%,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-struct) * 96%), transparent));\n  --gg-user-bubble-border: rgba(246, 250, 253, calc(var(--gg-rim) * 0.88));\n  --gg-user-bubble-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.96)),\n    0 16px 38px -18px rgba(35, 45, 60, 0.27),\n    0 0 30px -16px rgba(var(--gg-a-rgb), 0.30);\n  --gg-assistant-bg: linear-gradient(145deg,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-struct) * 100%), transparent),\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-struct) * 90%), transparent) 55%,\n    color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-struct) * 96%), transparent));\n  --gg-assistant-border: rgba(246, 250, 253, calc(var(--gg-rim) * 0.85));\n  --gg-assistant-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.92)),\n    0 20px 54px -28px rgba(34, 44, 58, 0.28),\n    0 0 46px -30px rgba(var(--gg-a-rgb), 0.32);\n  --gg-button-primary-bg: linear-gradient(145deg, #3b424d, #171b22);\n  --gg-button-primary-ink: #f8fafc;\n  --gg-button-primary-border: rgba(255, 255, 255, 0.20);\n  --gg-button-primary-shadow: 0 10px 26px -12px rgba(22, 29, 40, 0.52), inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.308));\n  --gg-panel-bg: linear-gradient(148deg,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-strong) * 100%), transparent),\n    color-mix(in srgb, color-mix(in srgb, var(--gg-silver-card) 82%, var(--gg-silver-header)) calc(var(--gg-alpha-strong) * 100%), transparent));\n  --gg-panel-border: rgba(246, 249, 252, calc(var(--gg-rim) * 0.88));\n  --gg-panel-shadow:\n    0 46px 116px -28px rgba(32, 42, 55, 0.42),\n    0 0 0 1px rgba(246, 249, 252, calc(var(--gg-rim) * 0.80)),\n    0 0 78px -34px rgba(var(--gg-a-rgb), 0.28);\n  --gg-dialog-bg: color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-strong) * 100%), transparent);\n  --gg-dialog-shadow:\n    0 42px 106px -28px rgba(32, 42, 55, 0.42),\n    0 0 0 1px rgba(246, 249, 252, calc(var(--gg-rim) * 0.86)),\n    0 0 78px -34px rgba(var(--gg-a-rgb), 0.28);\n  --gg-sidebar-solid: #929EAB;\n  --gg-composer-solid: #B1BBC6;\n  --gg-assistant-solid: #B0BAC6;\n  --gg-panel-solid: #BCC5CF;\n  --gg-dialog-solid: #BEC7D1;\n  --gg-titlebar-solid: #A8B4C1;\n  --gg-header-solid: #A6B2BF;\n  --gg-bubble-solid: #B0BAC6;\n\n  /* M3 foreground, code, trace and report-card materials. */\n  --gg-pane-bg: color-mix(in srgb, var(--gg-silver-canvas) calc(var(--gg-alpha-struct) * 100%), transparent);\n  --gg-pane-border: rgba(226, 234, 242, calc(var(--gg-rim) * 0.46));\n  --gg-pane-inset: rgba(232, 239, 246, calc(var(--gg-rim) * 0.42));\n  --gg-code-bg: color-mix(in srgb, var(--gg-silver-code) calc(var(--gg-code-a) * 100%), transparent);\n  --gg-code-header: color-mix(in srgb, var(--gg-silver-code-head) calc(var(--gg-code-head-a) * 100%), transparent);\n  --gg-code-border: rgba(51, 65, 85, calc(var(--gg-rim) * 0.26));\n  --gg-code-inset: rgba(232, 239, 246, calc(var(--gg-rim) * 0.42));\n  --gg-card-flat: color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-card) * 100%), transparent);\n  --gg-card-glass-bg: linear-gradient(148deg,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-card) * 100%), transparent) 0%,\n    color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-card) * 96%), transparent) 56%,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-card) * 92%), transparent) 100%);\n  --gg-card-glass-hover: linear-gradient(148deg,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-card) * 100%), transparent) 0%,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-card) * 97%), transparent) 56%,\n    color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-card) * 94%), transparent) 100%);\n  --gg-card-glass-header: color-mix(in srgb, var(--gg-silver-shell) calc(var(--gg-alpha-struct) * 96%), transparent);\n  --gg-card-glass-border: rgba(226, 234, 242, calc(var(--gg-rim) * 0.56));\n  --gg-card-glass-inset: rgba(232, 239, 246, calc(var(--gg-rim) * 0.46));\n  --gg-card-glass-shadow: 0 14px 30px -22px rgba(31, 45, 62, 0.30), inset 0 1px 0 var(--gg-card-glass-inset);\n  --gg-glass-row: rgba(255, 255, 255, 0.34);\n  --gg-glass-row-hover: rgba(var(--gg-a-rgb), 0.10);\n  --gg-table-border: rgba(51, 65, 85, 0.20);\n  --gg-table-divider: rgba(51, 65, 85, 0.14);\n  --gg-table-head: rgba(var(--gg-a-rgb), 0.14);\n  --gg-table-zebra: rgba(var(--gg-a-rgb), 0.055);\n  --gg-scroll-thumb: rgba(71, 85, 105, 0.30);\n  --gg-scroll-thumb-hover: rgba(var(--gg-a-rgb), 0.62);\n}\n\nhtml:has(body[data-ds-dark-theme] style[data-get-glass-active]) {\n  background-color: #070809;\n}\n\nhtml:has(body:not([data-ds-dark-theme]) style[data-get-glass-active]) {\n  background-color: color-mix(in srgb, #BCC7D3, #8793A1 50%);\n}\n\nbody.dsh-gg-active {\n  background-color: var(--gg-canvas) !important;\n  color: var(--dsw-alias-label-primary);\n  -webkit-font-smoothing: antialiased;\n}\n\nbody.dsh-gg-active ::selection {\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent);\n  color: var(--dsw-alias-label-primary);\n}\n\n/* --------------------------------------------------------------------------\n   2. Window: a quiet silver fog behind clear panes\n   -------------------------------------------------------------------------- */\n\n/* The host frame clips its shell with overflow:hidden. Keep that exact\n   clipping boundary, but as overflow:clip so the frame never becomes a\n   scroll container. The oversized aurora pseudo below (inset -26% plus\n   scale/rotate) extends far past this box; with hidden overflow it enlarged\n   the frame's scrollWidth/scrollHeight, and selecting a chat could make the\n   browser scroll the frame to reveal the focused row. That left the whole\n   app shifted left (clipping the sidebar) until reload. A clip container has\n   no scroll origin, so decoration can never be focused or scrolled into\n   view. This changes no width, placement or layout of native content. */\nbody.dsh-gg-active .mP3x-q_frame {\n  overflow: clip !important;\n  isolation: isolate;\n  background-color: var(--gg-frame-base) !important;\n  background-image: var(--gg-frame-still) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .mP3x-q_frame::after {\n  content: \"\";\n  position: absolute;\n  inset: -26%;\n  z-index: -1;\n  pointer-events: none;\n  background-image: var(--gg-aurora);\n  background-repeat: no-repeat;\n  opacity: var(--gg-aurora-opacity);\n  transform: translate3d(-2%, 1%, 0) rotate(-3deg) scale(1.08);\n  /* Deliberately static: this large fog layer is scenery, not motion. */\n}\n\n/* GPU guard: frosted fills and rivets are CSS translucency/highlights only.\n   No foreground element samples the backdrop. Live blur passes over the\n   continuously recompositing shell were the theme's dominant GPU cost. */\nbody.dsh-gg-active * {\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nhtml[data-windows-titlebar] body.dsh-gg-active .mP3x-q_frame::before {\n  background: var(--gg-titlebar) !important;\n  box-shadow: inset 0 1px 0 var(--gg-pane-inset), inset 0 -1px 0 var(--gg-hairline);\n}\n\n/* M4.1 caption: one flat, opaque, neutral strip edge-to-edge. Dark is the\n   exact native Windows scrim fixed point #16181e (no gradient, no tint cast,\n   no right-end fade) so native caption controls and web chrome resolve to\n   one continuous strip. The hairline is a single\n   quiet bottom inset line, not a second surface. */\nhtml[data-windows-titlebar] body[data-ds-dark-theme]:has(style[data-get-glass-active]) .mP3x-q_frame::before {\n  background:\n    linear-gradient(to top, rgba(0, 0, 0, 0.28) 0 3px, transparent 3px)\n      left top / calc(100% - 138px) 100% no-repeat,\n    linear-gradient(90deg,\n      #15161c 0,\n      #15161c calc(100% - 138px),\n      #16181e calc(100% - 138px),\n      #16181e 100%) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035), inset 0 -1px 0 rgba(255, 255, 255, 0.06);\n}\n\n/* Light caption fallback: keep the exposed strip and the 138px native hit\n   region on the permanent 50% palette values. The final resolved caption\n   layer later in this file replaces this with one flat opaque colour. */\nhtml[data-windows-titlebar] body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) .mP3x-q_frame::before {\n  background: linear-gradient(90deg,\n    color-mix(in srgb, var(--gg-silver-header) 94%, #05070a) 0,\n    color-mix(in srgb, var(--gg-silver-header) 94%, #05070a) calc(100% - 138px),\n    var(--gg-silver-header) calc(100% - 138px),\n    var(--gg-silver-header) 100%) !important;\n  box-shadow: inset 0 1px 0 rgba(232, 239, 246, calc(var(--gg-rim) * 0.42)), inset 0 -1px 0 rgba(22, 34, 48, 0.24);\n}\n\nbody.dsh-gg-active .mP3x-q_centerCol {\n  background: transparent !important;\n  border-left: 0 !important;\n  border-radius: 0 !important;\n}\n\nbody.dsh-gg-active .mP3x-q_mainPanel,\nbody.dsh-gg-active .mP3x-q_bottomRow,\nbody.dsh-gg-active .an3WzG_root,\nbody.dsh-gg-active .V4vHZW_root,\nbody.dsh-gg-active .V4vHZW_frame,\nbody.dsh-gg-active .WOwLGG_root {\n  background-color: transparent;\n}\n\nbody.dsh-gg-active .an3WzG_root {\n  background: var(--dsw-alias-bg-base);\n}\n\n/* --------------------------------------------------------------------------\n   3. Sidebar: a softly frosted slab of smoked or brushed-silver glass\n   -------------------------------------------------------------------------- */\n\nbody.dsh-gg-active .mP3x-q_frame:not([data-sidebar-collapsed]):not([data-sidebar-drawer]) .mP3x-q_sidebarCol {\n  background: transparent !important;\n  /* M4.1: zero theme geometry on the native shell. The seam is painted as an\n     inset optical line, not a border/padding/width, so collapsing, dragging\n     and auto-sizing the sidebar are pixel-identical with the theme on or off. */\n  box-shadow: inset -1px 0 0 var(--gg-sidebar-seam);\n}\n\nbody.dsh-gg-active .wtg9ga_root {\n  background: transparent !important;\n  color: var(--dsw-alias-label-primary);\n}\n\n/* Blur lives on a background pseudo-element, never on .wtg9ga_root itself:\n   the root contains the Windows caption toggle, which the host pins with\n   position:fixed. A backdrop-filter on the ancestor would become that fixed\n   control's containing block and pull it out of the caption row. */\nbody.dsh-gg-active .wtg9ga_root:not(.wtg9ga_collapsed) {\n  position: relative;\n  isolation: isolate;\n  border: 1px solid var(--gg-glass-border);\n  border-radius: 26px;\n  box-shadow: var(--gg-sidebar-shadow);\n}\n\nbody.dsh-gg-active .wtg9ga_root:not(.wtg9ga_collapsed)::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  border-radius: inherit;\n  background: var(--gg-sidebar-bg);\n}\n\n/* Docked sidebar: surfaces/colours only. Native DSH owns width, min/max-width,\n   flex/grid tracks and every size transition; the theme never resizes it. */\nbody.dsh-gg-active .mP3x-q_frame:not([data-sidebar-drawer]) .wtg9ga_root:not(.wtg9ga_collapsed) {\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n}\n\nbody.dsh-gg-active .mP3x-q_frame:not([data-sidebar-drawer]) .wtg9ga_root:not(.wtg9ga_collapsed)::before {\n  border-radius: 0;\n  /* Docked shell edge starts flat at the native titlebar boundary (y=40):\n     keep only the quiet bottom lip; no inset top highlight. */\n  box-shadow:\n    inset 0 -1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.06));\n}\n\nbody.dsh-gg-active .wtg9ga_brandName {\n  text-shadow: 0 0 18px var(--gg-heading-glow);\n}\n\nbody.dsh-gg-active .wtg9ga_newSession {\n  background: var(--gg-cta-bg) !important;\n  border: 1px solid var(--gg-cta-border) !important;\n  box-shadow: var(--gg-cta-shadow);\n  text-shadow: 0 1px 10px var(--gg-heading-glow);\n  transition: background .25s ease, transform .25s ease;\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active .wtg9ga_newSession:hover {\n    background: var(--gg-cta-bg-hover) !important;\n    box-shadow: var(--gg-cta-shadow-hover);\n    transform: translateY(-1px);\n  }\n}\n\n/* Accent picker is a floating S3 popover. Once open, release it from the\n   card's rounded paint box and promote its stacking context above the\n   accordions/footer below. The menu itself keeps its own rounded, scrollable\n   clipping, so only the card's outer overflow changes while it is open. */\n.dsh-gg-card.dsh-gg-accent-open {\n  overflow: visible !important;\n  z-index: 30;\n}\n\nbody.dsh-gg-active .wtg9ga_panelEntryActive,\nbody.dsh-gg-active .wnFoaW_sessionRow.wnFoaW_selected {\n  box-shadow:\n    inset 2px 0 0 var(--gg-accent),\n    inset 0 0 0 1px var(--gg-row-border),\n    0 8px 20px -14px var(--gg-row-glow);\n}\n\nbody.dsh-gg-active .wnFoaW_selected .wnFoaW_title,\nbody.dsh-gg-active .wtg9ga_panelEntryActive .wtg9ga_panelTitle {\n  color: var(--dsw-alias-label-primary);\n  text-shadow: 0 0 16px var(--gg-heading-glow);\n}\n\n/* --------------------------------------------------------------------------\n   4. Conversation chrome and the silver-rimmed composer\n   -------------------------------------------------------------------------- */\n\nbody.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank) {\n  background: var(--gg-header-bg);\n  border-bottom: 1px solid var(--gg-hairline);\n  box-shadow: inset 0 1px 0 var(--gg-pane-inset), 0 12px 32px -24px rgba(0, 0, 0, 0.25);\n}\n\nbody.dsh-gg-active .an3WzG_tabActive {\n  text-shadow: 0 0 16px var(--gg-heading-glow);\n}\n\nbody.dsh-gg-active .WOwLGG_headline {\n  text-shadow: 0 0 30px var(--gg-heading-glow), 0 2px 16px var(--gg-heading-glow);\n}\n\n/* The fill and sheen are clipped to padding-box, so the interior is truly\n   translucent and shows the blurred fog behind it. The silver rim is painted\n   separately by ::before as a masked 1px ring; it never tints the interior. */\nbody.dsh-gg-active .GRgSLq_card {\n  background:\n    var(--gg-composer-sheen) padding-box,\n    linear-gradient(var(--gg-composer-fill), var(--gg-composer-fill)) padding-box,\n    var(--gg-composer-backing) padding-box !important;\n  border: 1px solid transparent !important;\n  box-shadow: var(--gg-composer-shadow) !important;\n  transition: border-color .25s ease;\n}\n\nbody.dsh-gg-active .GRgSLq_card::before {\n  content: \"\";\n  position: absolute;\n  inset: -1px;\n  padding: 1px;\n  border-radius: inherit;\n  pointer-events: none;\n  background: var(--gg-composer-rim);\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  mask-composite: exclude;\n}\n\nbody.dsh-gg-active .GRgSLq_card:focus-within {\n  --gg-composer-rim: var(--gg-composer-rim-focus);\n  box-shadow: var(--gg-composer-shadow-focus) !important;\n}\n\nbody.dsh-gg-active .GRgSLq_add {\n  background: var(--gg-chip-bg);\n  border: 1px solid var(--gg-chip-border);\n  color: var(--gg-icon-accent);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.28));\n  transition: background .2s ease, transform .2s var(--ds-ease-in-out);\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active .GRgSLq_add:hover:not(:disabled) {\n    background: var(--gg-chip-bg-hover);\n    box-shadow: inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.41)), 0 0 16px -6px var(--gg-row-glow);\n    transform: translateY(-1px) scale(1.035);\n  }\n}\n\n/* A single bright piece of polished silver in the dark palette; an ink-dark\n   pebble in the brushed-silver Light palette. */\nbody.dsh-gg-active .GRgSLq_primary {\n  background: var(--gg-send-bg) !important;\n  color: var(--gg-send-ink) !important;\n  box-shadow: var(--gg-send-shadow);\n  transition: transform .2s var(--ds-ease-in-out);\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active .GRgSLq_primary:hover:not(:disabled) {\n    background: var(--gg-send-bg) !important;\n    box-shadow: var(--gg-send-shadow-hover);\n    transform: translateY(-1px) scale(1.045);\n  }\n}\n\nbody.dsh-gg-active .GRgSLq_primary:active:not(:disabled) {\n  transform: scale(0.95);\n}\n\n/* --------------------------------------------------------------------------\n   4b. Progress bars v2.2.3 — clean slate: Facet (cut-prism) + static Off.\n       Track geometry, heights and native widths are owned by the host.\n       Facet uses exactly three keyframes: facet-start, facet-beam, facet-glint.\n       All animation is transform/opacity on pseudo-elements only.\n       Non-segmented: native span is the fill. Segmented: native [data-part=done]\n       is the ONLY painted completed/active slice; active remainder, pending,\n       plain native combined span are recessed transparent. Blocked remains\n       amber striped. Completed/Off/paused/error are static.\n   -------------------------------------------------------------------------- */\nbody.dsh-gg-active .timeline-progress {\n  position:relative;isolation:isolate;contain:layout paint style;box-sizing:border-box;height:7px;overflow:hidden;\n  border:1px solid var(--gg-progress-border) !important;border-radius:999px;\n  background-color:var(--gg-progress-track) !important;background-image:none !important;\n  box-shadow:var(--gg-progress-shadow) !important;animation:none !important;will-change:auto !important;\n}\nbody.dsh-gg-active :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress {height:12px;border-radius:999px}\nbody.dsh-gg-active .timeline-task .timeline-progress {height:5px;border-radius:999px}\nbody.dsh-gg-active .timeline-overall .timeline-progress[data-status=\"active\"] {box-shadow:var(--gg-progress-shadow),0 0 16px -5px var(--gg-progress-glow) !important}\nhtml[data-gg-hero-glow=\"off\"] body.dsh-gg-active .timeline-overall .timeline-progress[data-status=\"active\"] {box-shadow:var(--gg-progress-shadow) !important}\n\n/* Recessed neutral track remainder and transparent native fallback span. */\nbody.dsh-gg-active .timeline-progress:not([data-segmented]) > span {\n  background-color:color-mix(in srgb,var(--dsw-alias-label-secondary) 26%,transparent) !important;\n  background-image:linear-gradient(180deg,rgba(255,255,255,.10) 0%,transparent 52%,rgba(0,0,0,.12) 100%) !important;\n  background-repeat:no-repeat;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);animation:none !important;will-change:auto !important;\n}\nbody.dsh-gg-active .timeline-progress[data-segmented] > :is([data-part=\"pending\"],[data-part=\"active\"],span:not([data-part])) {\n  border:0 !important;background:transparent !important;background-color:transparent !important;background-image:none !important;\n  box-shadow:none !important;outline:none !important;animation:none !important;will-change:auto !important;\n}\nbody.dsh-gg-active .timeline-progress[data-segmented] > :is([data-part=\"pending\"],[data-part=\"active\"],span:not([data-part]))::before,\nbody.dsh-gg-active .timeline-progress[data-segmented] > :is([data-part=\"pending\"],[data-part=\"active\"],span:not([data-part]))::after {\n  content:none !important;display:none !important;opacity:0 !important;animation:none !important;will-change:auto !important;\n}\n\n/* Completed and Off static gemstone fill. Semantic warning/error stay solid. */\nbody.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"done\"] > span,\nbody.dsh-gg-active .timeline-progress[data-segmented] > [data-part=\"done\"] {\n  position:relative;overflow:hidden;border-radius:0 999px 999px 0;\n  background-color:var(--gg-progress-done-fill,var(--gg-status-done)) !important;\n  background-image:linear-gradient(180deg,rgba(255,255,255,.20) 0%,rgba(255,255,255,.035) 44%,rgba(0,0,0,.14) 100%) !important;\n  background-repeat:no-repeat;box-shadow:inset 0 1px 0 rgba(255,255,255,.30),inset 0 -1px 1px rgba(3,8,15,.22);animation:none !important;will-change:auto !important;\n}\nbody.dsh-gg-active .timeline-progress:not([data-segmented]):is([data-status=\"paused\"],[data-status=\"waiting\"],[data-status=\"awaiting\"],[data-status=\"blocked\"]) > span {\n  position:relative;overflow:hidden;background-color:var(--gg-status-paused) !important;\n  background-image:linear-gradient(180deg,rgba(255,255,255,.18) 0%,transparent 48%,rgba(0,0,0,.16) 100%) !important;\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 1px rgba(26,14,2,.24);animation:none !important;will-change:auto !important;\n}\nbody.dsh-gg-active .timeline-progress:not([data-segmented]):is([data-status=\"error\"],[data-status=\"failed\"]) > span {\n  position:relative;overflow:hidden;background-color:var(--gg-status-error) !important;\n  background-image:linear-gradient(180deg,rgba(255,255,255,.20) 0%,transparent 48%,rgba(0,0,0,.18) 100%) !important;\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 1px rgba(30,4,12,.24);animation:none !important;will-change:auto !important;\n}\nbody.dsh-gg-active .timeline-progress[data-segmented] > [data-part=\"blocked\"] {\n  background-color:var(--gg-status-paused) !important;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.18) 0 3px,transparent 3px 6px) !important;\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.16);animation:none !important;will-change:auto !important;\n}\n\n/* Active partial fill: luminous gemstone glass on native running share only. */\nbody.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"] > span:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]),\nbody.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"] > [data-part=\"done\"]:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]) {\n  position:relative !important;overflow:hidden !important;box-sizing:border-box !important;border:0 !important;border-radius:999px !important;\n  background-color:color-mix(in srgb,var(--gg-accent-mid) 70%,transparent) !important;\n  background-image:\n    linear-gradient(180deg,rgba(255,255,255,.30) 0%,rgba(255,255,255,.06) 38%,transparent 58%,rgba(2,10,20,.16) 100%),\n    linear-gradient(100deg,color-mix(in srgb,var(--gg-accent-deep) 82%,transparent) 0%,color-mix(in srgb,var(--gg-accent-mid) 70%,transparent) 46%,color-mix(in srgb,var(--gg-accent-light) 64%,transparent) 100%) !important;\n  background-size:100% 100% !important;background-repeat:no-repeat !important;background-position:center !important;\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.44),inset -2px 0 0 rgba(255,255,255,.94),inset -3px 0 0 var(--gg-accent-light),inset 0 -1px 1px rgba(2,24,44,.24) !important;\n  animation:none !important;will-change:auto !important;\n}\n/* A parent still marked active at exactly 100% settles immediately to the\n   opaque completed gemstone fill; no beam/glint is generated or running. */\nbody.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"] > span:is([style*=\"width: 100%\"], [style*=\"width: 100px\"]),\nbody.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"] > [data-part=\"done\"]:is([style*=\"width: 100%\"], [style*=\"width: 100px\"]) {\n  background-color:var(--gg-progress-done-fill,var(--gg-status-done)) !important;\n  background-image:linear-gradient(180deg,rgba(255,255,255,.20) 0%,rgba(255,255,255,.035) 44%,rgba(0,0,0,.14) 100%) !important;\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.30),inset 0 -1px 1px rgba(3,8,15,.22) !important;animation:none !important;will-change:auto !important;\n}\n\n/* ── Facet (cut-prism): crystal beam on running partial fill ────────────── */\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:is([data-status=\"starting\"],[data-status=\"indeterminate\"])::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"]:is(:has(> span[style*=\"width: 0%\"]),:has(> span[style*=\"width: 0px\"]))::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"]:has(> [data-part=\"done\"]:is([style*=\"width: 0%\"], [style*=\"width: 0px\"]))::before {\n  content:\"\" !important;display:block !important;position:absolute !important;top:1px !important;bottom:1px !important;left:0 !important;z-index:2;width:max(46px,32%) !important;pointer-events:none !important;\n  background-image:linear-gradient(104deg,transparent 0,rgba(var(--gg-a-rgb),.10) 18%,var(--gg-accent-light) 40%,rgba(255,255,255,.96) 50%,var(--gg-accent-light) 60%,rgba(var(--gg-a-rgb),.10) 82%,transparent 100%);\n  clip-path:polygon(28% 0,100% 0,72% 100%,0 100%);opacity:0;transform:translate3d(-140%,0,0);\n  animation-name:dsh-gg-facet-start !important;animation-duration:calc(var(--gg-bar-active-duration,2.4s) * .9) !important;animation-timing-function:cubic-bezier(.42,.04,.30,1) !important;animation-iteration-count:infinite !important;animation-direction:normal !important;\n}\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"] > span:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"])::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"] > [data-part=\"done\"]:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"])::before {\n  content:\"\" !important;display:block !important;position:absolute !important;top:-30% !important;bottom:-30% !important;left:0 !important;z-index:1;width:max(72px,66%) !important;pointer-events:none !important;\n  background-image:linear-gradient(104deg,transparent 0,color-mix(in srgb,var(--gg-accent-deep,#0284C7) 74%,transparent) 11%,var(--gg-accent-light) 25%,rgba(255,255,255,.98) 39%,#ffffff 45%,var(--gg-accent-light) 53%,color-mix(in srgb,var(--gg-accent-mid) 68%,transparent) 64%,rgba(255,255,255,.46) 73%,transparent 87%);\n  clip-path:polygon(24% 0,100% 0,76% 100%,0 100%);opacity:0;transform:translate3d(-140%,0,0);\n  animation-name:dsh-gg-facet-beam !important;animation-duration:calc(var(--gg-bar-active-duration,2.4s) * 1.04) !important;animation-timing-function:cubic-bezier(.36,.03,.27,1) !important;animation-iteration-count:infinite !important;animation-direction:normal !important;\n}\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"] > span:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"])::after,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"] > [data-part=\"done\"]:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"])::after {\n  content:\"\" !important;display:block !important;position:absolute !important;top:-18% !important;bottom:-18% !important;left:0 !important;z-index:2;width:max(34px,32%) !important;pointer-events:none !important;\n  background-image:linear-gradient(78deg,transparent 0,rgba(255,255,255,.24) 16%,var(--gg-accent-light) 35%,rgba(255,255,255,.98) 51%,var(--gg-accent-light) 63%,rgba(var(--gg-a-rgb),.30) 82%,transparent 100%);\n  clip-path:polygon(0 0,72% 0,100% 100%,28% 100%);opacity:0;transform:translate3d(-150%,0,0);\n  animation-name:dsh-gg-facet-glint !important;animation-duration:calc(var(--gg-bar-active-duration,2.4s) * 1.42) !important;animation-timing-function:cubic-bezier(.32,.03,.25,1) !important;animation-iteration-count:infinite !important;animation-direction:normal !important;animation-delay:calc(var(--gg-bar-active-duration,2.4s) * -.34) !important;\n}\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"] > span::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"] > [data-part=\"done\"]::before {\n  box-shadow:inset 0 0 0 0 transparent;\n}\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:is([data-status=\"done\"],[data-status=\"paused\"],[data-status=\"waiting\"],[data-status=\"awaiting\"],[data-status=\"blocked\"],[data-status=\"error\"],[data-status=\"failed\"]) :is(span,[data-part])::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:is([data-status=\"done\"],[data-status=\"paused\"],[data-status=\"waiting\"],[data-status=\"awaiting\"],[data-status=\"blocked\"],[data-status=\"error\"],[data-status=\"failed\"]) :is(span,[data-part])::after,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress[data-status=\"done\"]::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress[data-status=\"done\"]::after,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-status])::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-status]) :is(span,[data-part])::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-progress:not([data-status]) :is(span,[data-part])::after {\n  content:none !important;display:none !important;opacity:0 !important;animation:none !important;will-change:auto !important;\n}\n\n/* Default motion state is frozen; the visible, focused, running gates below\n   are intentionally more specific than the base optical declarations. */\nbody.dsh-gg-active .timeline-progress::before,\nbody.dsh-gg-active .timeline-progress > span::before,\nbody.dsh-gg-active .timeline-progress > span::after,\nbody.dsh-gg-active .timeline-progress > [data-part]::before,\nbody.dsh-gg-active .timeline-progress > [data-part]::after {animation-play-state:paused !important;will-change:auto !important}\n\n@keyframes dsh-gg-facet-start {\n  0% {opacity:0;transform:translate3d(-140%,0,0)}\n  15% {opacity:.86}\n  48% {opacity:.52}\n  82% {opacity:.72}\n  100% {opacity:0;transform:translate3d(320%,0,0)}\n}\n@keyframes dsh-gg-facet-beam {\n  0% {opacity:0;transform:translate3d(-140%,0,0)}\n  10% {opacity:.72}\n  32% {opacity:.98}\n  55% {opacity:.86}\n  78% {opacity:.46}\n  100% {opacity:0;transform:translate3d(260%,0,0)}\n}\n@keyframes dsh-gg-facet-glint {\n  0% {opacity:0;transform:translate3d(-150%,0,0)}\n  12% {opacity:.94}\n  39% {opacity:.74}\n  68% {opacity:.44}\n  100% {opacity:0;transform:translate3d(420%,0,0)}\n}\n\n/* Running gates: only visible tracked hero/overview/dock capsules with an\n   actual active state tick. No bar-mode, flow-mode or sweep attribute input. */\n@media (prefers-reduced-motion: no-preference) {\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"starting\"]::before,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"indeterminate\"]::before,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"active\"]:not([data-segmented]):is(:has(> span[style*=\"width: 0%\"]),:has(> span[style*=\"width: 0px\"]))::before,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"active\"][data-segmented]:has(> [data-part=\"done\"]:is([style*=\"width: 0%\"], [style*=\"width: 0px\"]))::before,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"active\"]:not([data-segmented]):not(:has(> span:is([style*=\"width: 0%\"], [style*=\"width: 0px\"], [style*=\"width: 100%\"], [style*=\"width: 100px\"]))) > span:is(:not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]))::before,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"active\"]:not([data-segmented]):not(:has(> span:is([style*=\"width: 0%\"], [style*=\"width: 0px\"], [style*=\"width: 100%\"], [style*=\"width: 100px\"]))) > span:is(:not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]))::after,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"active\"][data-segmented]:not(:has(> [data-part=\"done\"]:is([style*=\"width: 0%\"], [style*=\"width: 0px\"], [style*=\"width: 100%\"], [style*=\"width: 100px\"]))) > [data-part=\"done\"]:is(:not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]))::before,\n  html[data-gg-bar-style=\"cut-prism\"]:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-gg-motion=\"visible\"][data-status=\"active\"][data-segmented]:not(:has(> [data-part=\"done\"]:is([style*=\"width: 0%\"], [style*=\"width: 0px\"], [style*=\"width: 100%\"], [style*=\"width: 100px\"]))) > [data-part=\"done\"]:is(:not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]))::after {\n    animation-play-state:running !important;will-change:transform,opacity !important;\n  }\n}\n\n/* Mini task rows are always static; off/static style never generates loops. */\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-task.timeline-task.timeline-task.timeline-task.timeline-task.timeline-task .timeline-progress.timeline-progress.timeline-progress::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-task.timeline-task.timeline-task.timeline-task.timeline-task.timeline-task .timeline-progress.timeline-progress.timeline-progress::after,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-task.timeline-task.timeline-task.timeline-task.timeline-task.timeline-task .timeline-progress.timeline-progress.timeline-progress > span::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-task.timeline-task.timeline-task.timeline-task.timeline-task.timeline-task .timeline-progress.timeline-progress.timeline-progress > span::after,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-task.timeline-task.timeline-task.timeline-task.timeline-task.timeline-task .timeline-progress.timeline-progress.timeline-progress > [data-part]::before,\nhtml[data-gg-bar-style=\"cut-prism\"] body.dsh-gg-active .timeline-task.timeline-task.timeline-task.timeline-task.timeline-task.timeline-task .timeline-progress.timeline-progress.timeline-progress > [data-part]::after {\n  content:none !important;display:none !important;animation:none !important;opacity:0 !important;will-change:auto !important;\n}\nhtml[data-gg-bar-style=\"off\"] body.dsh-gg-active .timeline-progress::before,\nhtml[data-gg-bar-style=\"off\"] body.dsh-gg-active .timeline-progress::after,\nhtml[data-gg-bar-style=\"off\"] body.dsh-gg-active .timeline-progress > span::before,\nhtml[data-gg-bar-style=\"off\"] body.dsh-gg-active .timeline-progress > span::after,\nhtml[data-gg-bar-style=\"off\"] body.dsh-gg-active .timeline-progress > [data-part]::before,\nhtml[data-gg-bar-style=\"off\"] body.dsh-gg-active .timeline-progress > [data-part]::after {\n  content:none !important;display:none !important;animation:none !important;opacity:0 !important;will-change:auto !important;\n}\nbody.dsh-gg-active .timeline-progress[data-segmented][data-status=\"active\"] > [data-part=\"done\"]:not([style*=\"width: 0%\"]):not([style*=\"width: 0px\"]):not([style*=\"width: 100%\"]):not([style*=\"width: 100px\"]) {\n  border-radius:0 999px 999px 0 !important;\n}\n\n/* --------------------------------------------------------------------------\n   5. Chat: clear reading panes and muted mist bubbles\n   -------------------------------------------------------------------------- */\n\nbody.dsh-gg-active .xMeOpW_root {\n  position: relative;\n  box-sizing: border-box;\n  padding: 18px 22px;\n  border: 1px solid var(--gg-assistant-border);\n  border-radius: 24px;\n  background: var(--gg-assistant-bg) !important;\n  box-shadow: var(--gg-assistant-shadow);\n}\n\nbody.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n  background: var(--gg-user-bubble-bg) !important;\n  border: 1px solid var(--gg-user-bubble-border);\n  border-radius: 24px;\n  box-shadow: var(--gg-user-bubble-shadow);\n  color: var(--dsw-alias-label-primary) !important;\n}\n\nbody.dsh-gg-active .xMeOpW_root :is(code, pre, table, blockquote) {\n  text-shadow: none;\n}\n\n/* --------------------------------------------------------------------------\n   6. Primary controls, dialogs and settings glass\n   -------------------------------------------------------------------------- */\n\nbody.dsh-gg-active .O0EOaW_primary {\n  background: var(--gg-button-primary-bg) !important;\n  border: 1px solid var(--gg-button-primary-border);\n  box-shadow: var(--gg-button-primary-shadow);\n  color: var(--gg-button-primary-ink) !important;\n  transition: transform .2s var(--ds-ease-in-out);\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active .O0EOaW_primary:hover:not(:disabled) {\n    background: var(--gg-button-primary-bg) !important;\n    transform: translateY(-1px);\n  }\n}\n\nbody.dsh-gg-active .O0EOaW_primary:active:not(:disabled) {\n  transform: translateY(0) scale(0.985);\n}\n\nbody.dsh-gg-active .AnXs9G_panel {\n  background: var(--gg-panel-bg) !important;\n  border: 1px solid var(--gg-panel-border);\n  box-shadow: var(--gg-panel-shadow) !important;\n}\n\nbody.dsh-gg-active .YND1Ca_dialog {\n  background: var(--gg-dialog-bg) !important;\n  border: 1px solid var(--gg-panel-border);\n  box-shadow: var(--gg-dialog-shadow) !important;\n}\n\n/* Settings is a host screen-level surface, not a generic dialog. Its native\n   material relied on live blur to hide the page behind it. With foreground\n   blur removed, paint it as a nearly solid smoked-graphite or cool-silver\n   slab in both modes so conversation text can never ghost through controls.\n   Light uses opaque cool pewter #BCC5CF (inside the M4.1 settings/popover\n   #B8C2CC..#C0C9D2 range), never a bright fill. Opaque fills cost no filter. */\nbody[data-ds-dark-theme]:has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"] {\n  background: rgba(18, 27, 40, 0.985) !important;\n  box-shadow:\n    0 42px 108px -26px rgba(0, 0, 0, 0.86),\n    0 0 0 1px rgba(225, 237, 249, calc(var(--gg-rim) * 0.23)) !important;\n}\n\nbody:not([data-ds-dark-theme]):has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"] {\n  background: #BCC5CF !important;\n  color: #0B111A;\n  box-shadow:\n    0 42px 108px -26px rgba(24, 38, 57, 0.42),\n    0 0 0 1px rgba(246, 249, 252, calc(var(--gg-rim) * 0.94)) !important;\n}\n\n/* --------------------------------------------------------------------------\n   7. The Get Glassed! picker, in Settings → General.\n      Host tokens only, so it belongs equally on the native palette while\n      paused and on either glass palette. Both orbs are neutral artwork.\n   -------------------------------------------------------------------------- */\n\n.dsh-gg-row {\n  min-width: 0;\n  padding: 16px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.dsh-gg-card {\n  position: relative;\n  box-sizing: border-box;\n  min-width: 0;\n  overflow: hidden;\n  padding: 16px 18px 18px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 22px;\n  color: var(--dsw-alias-label-primary);\n  background: linear-gradient(135deg,\n    color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-layer-1)),\n    var(--dsw-alias-bg-layer-1) 58%,\n    color-mix(in srgb, var(--dsw-alias-label-primary) 3%, var(--dsw-alias-bg-layer-1)));\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.26),\n    var(--dsw-elevation-soft);\n  font-family: var(--dsw-font-family);\n}\n\n.dsh-gg-card[data-get-glassed-card=\"active\"] {\n  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 28%, var(--dsw-alias-border-l2));\n}\n\n.dsh-gg-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n}\n\n.dsh-gg-heading {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n\n.dsh-gg-mark {\n  position: relative;\n  flex: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 12px;\n  background:\n    radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.92) 0 5%, transparent 22%),\n    conic-gradient(from 215deg, #fafafa, #b4bac3, #555b65, #d9dde3, #808994, #fafafa);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.78),\n    inset 0 -5px 10px rgba(15, 18, 24, 0.30),\n    0 8px 16px -8px rgba(15, 18, 24, 0.48);\n}\n\n.dsh-gg-mark::after {\n  content: \"\";\n  position: absolute;\n  inset: 3px;\n  border-radius: 9px;\n  border-top: 1px solid rgba(255, 255, 255, 0.72);\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.42), transparent 46%);\n}\n\n.dsh-gg-heading-copy {\n  display: flex;\n  flex: 1 1 auto;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  min-width: 0;\n}\n\n.dsh-gg-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 22px;\n  letter-spacing: 0.01em;\n}\n\n/* M5: subtle glass version pill beside the Get Glassed! title. */\n.dsh-gg-version {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  box-sizing: border-box;\n  height: 20px;\n  padding: 0 7px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 999px;\n  background:\n    linear-gradient(145deg, rgba(255, 255, 255, calc(var(--gg-rim, 0.78) * 0.10)), transparent 62%),\n    color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim, 0.78) * 0.16));\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--ds-font-family-code, ui-monospace, \"Cascadia Code\", Consolas, monospace);\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n  letter-spacing: 0.035em;\n  line-height: 18px;\n  white-space: nowrap;\n}\n\n.dsh-gg-palettes {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n  min-width: 0;\n  margin-top: 14px;\n}\n\n.dsh-gg-palette {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  padding: 8px 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 16px;\n  outline: none;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-3) 82%, transparent);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    transform .2s var(--ds-ease-in-out),\n    background-color .2s ease,\n    border-color .2s ease;\n}\n\n@media (hover: hover) {\n  .dsh-gg-palette:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n    border-color: var(--dsw-alias-border-l4);\n    transform: translateY(-1px);\n  }\n}\n\n.dsh-gg-palette:active {\n  transform: translateY(0) scale(0.985);\n}\n\n.dsh-gg-palette:focus-visible {\n  outline: 2px solid var(--dsw-alias-label-secondary);\n  outline-offset: 2px;\n}\n\n.dsh-gg-palette[aria-pressed=\"true\"] {\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, var(--dsw-alias-bg-layer-3));\n  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.26),\n    0 10px 24px -16px rgba(0, 0, 0, 0.55);\n}\n\n.dsh-gg-orb {\n  position: relative;\n  flex: none;\n  width: 36px;\n  height: 36px;\n  overflow: hidden;\n  border-radius: 50%;\n  box-shadow:\n    inset 0 2px 4px rgba(255, 255, 255, 0.72),\n    inset 0 -7px 11px rgba(10, 13, 19, 0.38),\n    0 5px 12px -4px rgba(20, 25, 34, 0.44);\n}\n\n.dsh-gg-orb::after {\n  content: \"\";\n  position: absolute;\n  inset: 4px;\n  border-radius: inherit;\n  border-top: 1px solid rgba(255, 255, 255, 0.82);\n  background: linear-gradient(150deg, rgba(255, 255, 255, 0.48), transparent 44%);\n}\n\n.dsh-gg-orb[data-palette=\"dark\"] {\n  background:\n    radial-gradient(circle at 32% 26%, rgba(255, 255, 255, 0.94) 0 5%, transparent 21%),\n    radial-gradient(circle at 68% 74%, #05070a 0%, transparent 58%),\n    radial-gradient(circle at 30% 72%, #56606d 0%, transparent 52%),\n    conic-gradient(from 210deg, #0b0d11, #2b3038, #6a7380, #1d2128, #090b0e, #0b0d11);\n}\n\n.dsh-gg-orb[data-palette=\"light\"] {\n  box-shadow:\n    inset 0 2px 4px rgba(255, 255, 255, 0.98),\n    inset 0 -7px 11px rgba(70, 79, 93, 0.28),\n    0 5px 12px -4px rgba(45, 55, 70, 0.30);\n  background:\n    radial-gradient(circle at 32% 26%, rgba(255, 255, 255, 0.99) 0 6%, transparent 23%),\n    radial-gradient(circle at 68% 74%, #7f8996 0%, transparent 58%),\n    radial-gradient(circle at 30% 72%, #f7f8fa 0%, transparent 54%),\n    conic-gradient(from 200deg, #fafafa, #aeb6c1, #e7eaef, #7f8997, #f5f6f8, #fafafa);\n}\n\n.dsh-gg-palette-name {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n@media (max-width: 430px) {\n  .dsh-gg-palettes {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n/* Background editor: compact, muted controls inside the same glass card. */\n.dsh-gg-backdrop {\n  min-width: 0;\n  margin-top: 14px;\n  padding-top: 14px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n}\n\n.dsh-gg-backdrop-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n}\n\n.dsh-gg-backdrop-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n  letter-spacing: 0.01em;\n}\n\n.dsh-gg-reset,\n.dsh-gg-choose,\n.dsh-gg-url-apply {\n  box-sizing: border-box;\n  flex: none;\n  border: 1px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background-color .18s ease,\n    border-color .18s ease,\n    transform .18s var(--ds-ease-in-out);\n}\n\n.dsh-gg-reset {\n  padding: 4px 10px;\n  border-color: transparent;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 20px;\n}\n\n.dsh-gg-reset:not(:disabled):hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-gg-choose {\n  padding: 6px 12px;\n  border-color: var(--dsw-alias-border-l3);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dsh-gg-choose:not(:disabled):hover,\n.dsh-gg-url-apply:not(:disabled):hover {\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 15%, transparent);\n  border-color: var(--dsw-alias-border-l4);\n  transform: translateY(-1px);\n}\n\n.dsh-gg-choose:active:not(:disabled),\n.dsh-gg-url-apply:active:not(:disabled) {\n  transform: translateY(0) scale(0.985);\n}\n\n.dsh-gg-reset:focus-visible,\n.dsh-gg-choose:focus-visible,\n.dsh-gg-url-apply:focus-visible,\n.dsh-gg-url-input:focus-visible,\n.dsh-gg-range:focus-visible {\n  outline: 2px solid var(--dsw-alias-label-secondary);\n  outline-offset: 2px;\n}\n\n.dsh-gg-reset:disabled,\n.dsh-gg-choose:disabled,\n.dsh-gg-url-apply:disabled,\n.dsh-gg-url-input:disabled,\n.dsh-gg-range:disabled {\n  opacity: 0.46;\n  cursor: default;\n}\n\n/* Visually hidden but still the real native file control triggered by the\n   Choose image button. It never participates in layout or tab order. */\n.dsh-gg-file {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: -1px;\n  padding: 0;\n  overflow: hidden;\n  clip-path: inset(50%);\n  border: 0;\n  white-space: nowrap;\n}\n\n.dsh-gg-backdrop-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px 10px;\n  min-width: 0;\n  margin-top: 12px;\n}\n\n.dsh-gg-choose-hint {\n  min-width: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dsh-gg-url-form {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  margin-top: 9px;\n}\n\n.dsh-gg-url-input {\n  box-sizing: border-box;\n  flex: 1 1 160px;\n  min-width: 0;\n  height: 32px;\n  padding: 0 11px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  outline: none;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 13px;\n  line-height: 20px;\n  text-overflow: ellipsis;\n  transition: border-color .18s ease, background-color .18s ease;\n}\n\n.dsh-gg-url-input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n  opacity: 1;\n}\n\n.dsh-gg-url-input:hover:not(:disabled) {\n  border-color: var(--dsw-alias-border-l3);\n}\n\n.dsh-gg-url-input:focus {\n  border-color: var(--dsw-alias-label-secondary);\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);\n}\n\n.dsh-gg-url-apply {\n  height: 32px;\n  padding: 0 13px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dsh-gg-backdrop-hint {\n  margin: 10px 0 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dsh-gg-backdrop-error {\n  margin: 8px 0 0;\n  padding: 8px 10px;\n  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 34%, transparent);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dsh-gg-backdrop-preview {\n  position: relative;\n  box-sizing: border-box;\n  width: 100%;\n  height: 88px;\n  margin-top: 12px;\n  overflow: hidden;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, transparent);\n  box-shadow:\n    0 10px 24px -18px rgba(0, 0, 0, 0.55),\n    inset 0 1px 0 rgba(255, 255, 255, 0.24);\n}\n\n.dsh-gg-backdrop-preview img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  pointer-events: none;\n  user-select: none;\n}\n\n.dsh-gg-controls {\n  display: grid;\n  gap: 9px;\n  min-width: 0;\n  margin-top: 12px;\n}\n\n.dsh-gg-slider-row {\n  display: grid;\n  grid-template-columns: 132px minmax(0, 1fr) 48px;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n\n.dsh-gg-slider-label {\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n  overflow-wrap: anywhere;\n}\n\n.dsh-gg-range {\n  width: 100%;\n  min-width: 0;\n  height: 20px;\n  margin: 0;\n  padding: 0;\n  cursor: pointer;\n}\n\n.dsh-gg-range:disabled {\n  cursor: default;\n}\n\n.dsh-gg-value {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n  line-height: 20px;\n  text-align: end;\n  white-space: nowrap;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dsh-gg-reset,\n  .dsh-gg-choose,\n  .dsh-gg-url-apply,\n  .dsh-gg-url-input {\n    transition: none;\n  }\n\n  .dsh-gg-choose:hover:not(:disabled),\n  .dsh-gg-url-apply:hover:not(:disabled),\n  .dsh-gg-choose:active:not(:disabled),\n  .dsh-gg-url-apply:active:not(:disabled) {\n    transform: none;\n  }\n}\n\n/* --------------------------------------------------------------------------\n   7b. Custom backdrop: a one-time canvas bake behind lightweight glass.\n       Runtime draws the blurred wallpaper at ~0.4x viewport resolution using\n       a canvas-context filter for that single draw, then displays the opaque\n       bitmap as a plain static texture. There is no CSS filter here: at\n       Blur 0 the original <img> is shown directly; above 0 the baked canvas\n       replaces it. Changing image, blur slider or viewport size schedules a\n       single rebake. Under reduced transparency the layer stays hidden and\n       the existing solid palette fallbacks below take over unchanged.\n   -------------------------------------------------------------------------- */\n\n#dsh-gg-backdrop {\n  display: none;\n}\n\n@media (prefers-reduced-transparency: no-preference) {\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active #dsh-gg-backdrop {\n    position: fixed;\n    inset: 0;\n    z-index: 0;\n    display: block;\n    margin: 0 !important;\n    padding: 0 !important;\n    border: 0 !important;\n    overflow: hidden;\n    pointer-events: none;\n    background-color: var(--gg-canvas);\n    isolation: isolate;\n  }\n\n  .dsh-gg-backdrop-image,\n  .dsh-gg-backdrop-canvas {\n    position: absolute;\n    inset: 0;\n    z-index: 0;\n    display: block;\n    width: 100%;\n    height: 100%;\n    /* Static wallpaper layers are always fully opaque. Visibility is governed\n       by the dim veil above them, never by legacy Wallpaper Opacity. */\n    opacity: 1;\n    pointer-events: none;\n    user-select: none;\n  }\n\n  .dsh-gg-backdrop-image {\n    object-fit: cover;\n    object-position: center;\n    -webkit-user-drag: none;\n  }\n\n  .dsh-gg-backdrop-canvas {\n    image-rendering: auto;\n  }\n\n  /* Only the finished baked bitmap is visible above Blur 0. While a bake is\n     pending, or when Canvas filters are unavailable, the unfiltered source\n     remains on screen. Blur 0 therefore removes the blur pass completely. */\n  #dsh-gg-backdrop[data-gg-render-mode=\"blurred\"] .dsh-gg-backdrop-image {\n    display: none;\n  }\n\n  #dsh-gg-backdrop:not([data-gg-render-mode=\"blurred\"]) .dsh-gg-backdrop-canvas {\n    display: none;\n  }\n\n  .dsh-gg-backdrop-scrim {\n    position: absolute;\n    inset: 0;\n    z-index: 2;\n    pointer-events: none;\n    background-color: rgba(var(--gg-backdrop-tint-rgb), var(--gg-backdrop-scrim-alpha, 0.24));\n  }\n\n  /* Pure-CSS radial vignette: transparent centre falling to a cool-charcoal\n     edge. It paints above the static wallpaper layers (z 0) and below the\n     dimming scrim (z 2) and foreground shell (z 1 on the frame), with no\n     filter and no sampled backdrop. Runtime sets --gg-vignette 0..0.6. */\n  #dsh-gg-backdrop::after {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    z-index: 1;\n    pointer-events: none;\n    background: radial-gradient(ellipse at center, rgba(6, 10, 18, 0) 38%, rgba(6, 10, 18, var(--gg-vignette, 0.22)) 100%);\n  }\n\n  /* Let the single fixed wallpaper layer show through the shell. Ambient fog\n     is removed completely while an image is active. */\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active {\n    background-color: transparent !important;\n  }\n\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active .mP3x-q_frame {\n    position: relative;\n    z-index: 1;\n    background-color: transparent !important;\n    background-image: none !important;\n  }\n\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active .mP3x-q_frame::after {\n    display: none !important;\n    animation: none !important;\n  }\n\n  /* Foreground panes are lightweight translucent fills over the already\n     baked picture. No per-pane or full-screen live backdrop sampling. */\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active {\n    --dsw-menu-backdrop-filter: none !important;\n    --dsw-mask-blur: none !important;\n  }\n\n  /* Native DSH overlays also contain literal backdrop-filter declarations\n     outside the public token layer. With a picture active, every foreground\n     descendant is explicitly filter-free, including at Blur 0. */\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active * {\n    -webkit-backdrop-filter: none !important;\n    backdrop-filter: none !important;\n  }\n\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active :is(\n    .wtg9ga_root:not(.wtg9ga_collapsed)::before,\n    .an3WzG_header:not(.an3WzG_headerBlank),\n    .GRgSLq_card,\n    .xMeOpW_root,\n    [class*=\"_0b_jRq_bubble\"],\n    .AnXs9G_panel,\n    .YND1Ca_dialog\n  ) {\n    -webkit-backdrop-filter: none !important;\n    backdrop-filter: none !important;\n  }\n\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active .mP3x-q_frame::before {\n    -webkit-backdrop-filter: none !important;\n    backdrop-filter: none !important;\n  }\n\n  /* Dark over a picture: smoked, darker glass with stronger fills so white\n     labels never sit directly on a bright photograph. The scrim remains the\n     user's dim control with the runtime readability floor. */\n  html[data-gg-backdrop=\"active\"] body[data-ds-dark-theme]:has(style[data-get-glass-active]) {\n    --gg-wall-a: var(--gg-alpha-struct);\n    --gg-titlebar: linear-gradient(90deg, rgba(8, 12, 19, calc(var(--gg-wall-a) * 0.98)), rgba(15, 21, 30, calc(var(--gg-wall-a) * 0.94)) 48%, rgba(18, 25, 36, calc(var(--gg-wall-a) * 0.97)));\n    --gg-hairline: rgba(225, 238, 250, 0.18);\n    --gg-sidebar-bg: linear-gradient(155deg, rgba(28, 38, 52, calc(var(--gg-wall-a) * 0.99)), rgba(10, 16, 25, calc(var(--gg-wall-a) * 0.96)) 55%, rgba(18, 27, 40, calc(var(--gg-wall-a) * 0.99)));\n    --gg-glass-border: rgba(230, 241, 252, calc(var(--gg-rim) * 0.48));\n    --gg-sidebar-shadow:\n      inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.436)),\n      inset 0 0 0 1px rgba(255, 255, 255, calc(var(--gg-rim) * 0.103)),\n      0 28px 68px -24px rgba(0, 0, 0, 0.80),\n      0 0 58px -28px rgba(var(--gg-a-rgb), 0.24);\n    --gg-row-border: rgba(var(--gg-a-rgb), 0.46);\n    --gg-row-glow: rgba(var(--gg-a-rgb), 0.40);\n    --gg-header-bg: linear-gradient(180deg, rgba(8, 13, 21, calc(var(--gg-alpha-strong) * 0.995)), rgba(10, 15, 23, calc(var(--gg-alpha-strong) * 0.96)));\n    --gg-composer-fill: rgba(11, 18, 28, var(--gg-alpha-strong));\n    --gg-composer-sheen: linear-gradient(140deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.18)), rgba(255, 255, 255, calc(var(--gg-rim) * 0.032)) 32%, transparent 68%, rgba(255, 255, 255, calc(var(--gg-rim) * 0.077)));\n    --gg-chip-bg: rgba(255, 255, 255, 0.10);\n    --gg-chip-bg-hover: rgba(255, 255, 255, 0.16);\n    --gg-chip-border: rgba(255, 255, 255, 0.24);\n    --gg-user-bubble-bg: linear-gradient(135deg, rgba(38, 61, 89, calc(var(--gg-wall-a) * 0.98)), rgba(22, 37, 57, calc(var(--gg-wall-a) * 0.90)) 54%, rgba(32, 51, 75, calc(var(--gg-wall-a) * 0.95)));\n    --gg-user-bubble-border: rgba(215, 235, 252, 0.32);\n    --gg-user-bubble-shadow:\n      inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.282)),\n      0 16px 40px -16px rgba(0, 0, 0, 0.50);\n    --gg-assistant-bg: linear-gradient(145deg, rgba(21, 30, 43, calc(var(--gg-wall-a) * 0.98)), rgba(12, 19, 29, calc(var(--gg-wall-a) * 0.90)) 54%, rgba(17, 26, 38, calc(var(--gg-wall-a) * 0.95)));\n    --gg-assistant-border: rgba(230, 240, 250, 0.24);\n    --gg-assistant-shadow:\n      inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.205)),\n      0 20px 56px -28px rgba(0, 0, 0, 0.72);\n    --gg-panel-bg: linear-gradient(148deg, rgba(24, 33, 47, calc(var(--gg-alpha-strong) * 0.99)), rgba(10, 16, 26, calc(var(--gg-alpha-strong) * 0.97)));\n    --gg-panel-border: rgba(230, 242, 252, 0.28);\n    --gg-dialog-bg: rgba(16, 23, 34, var(--gg-alpha-strong));\n  }\n\n  /* Light over a picture: brushed cool silver stays light enough for the\n     deep-slate ink (#111827 / #334155) yet is denser than the fog so a bright\n     photograph can never wash it to white. All fills are cool silver mixes,\n     never pearl-white, and still follow the user's Surface Opacity slider. */\n  html[data-gg-backdrop=\"active\"] body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) {\n    --gg-wall-a: var(--gg-alpha-struct);\n    --gg-titlebar: linear-gradient(90deg,\n      color-mix(in srgb, var(--gg-silver-shell) calc(var(--gg-wall-a) * 99%), transparent),\n      color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-wall-a) * 96%), transparent) 48%,\n      color-mix(in srgb, var(--gg-silver-shell) calc(var(--gg-wall-a) * 98%), transparent));\n    --gg-hairline: rgba(35, 52, 75, 0.20);\n    --gg-sidebar-bg: linear-gradient(155deg,\n      color-mix(in srgb, var(--gg-side-silver-a) calc(var(--gg-wall-a) * 99%), transparent),\n      color-mix(in srgb, var(--gg-side-silver-b) calc(var(--gg-wall-a) * 96%), transparent) 55%,\n      color-mix(in srgb, var(--gg-silver-shell) calc(var(--gg-wall-a) * 98%), transparent));\n    --gg-glass-border: rgba(246, 249, 252, calc(var(--gg-rim) * 0.94));\n    --gg-sidebar-shadow:\n      inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.94)),\n      inset 0 0 0 1px rgba(248, 251, 254, calc(var(--gg-rim) * 0.55)),\n      0 0 0 1px rgba(37, 55, 81, 0.15),\n      0 26px 64px -24px rgba(20, 35, 57, 0.42),\n      0 0 52px -26px rgba(var(--gg-a-rgb), 0.30);\n    --gg-row-border: rgba(var(--gg-a-rgb), 0.48);\n    --gg-row-glow: rgba(var(--gg-a-rgb), 0.34);\n    --gg-header-bg: linear-gradient(180deg,\n      color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-strong) * 99%), transparent),\n      color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-alpha-strong) * 95%), transparent));\n    --gg-composer-fill: color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-strong) * 100%), transparent);\n    --gg-composer-sheen: linear-gradient(140deg, rgba(244, 249, 253, calc(var(--gg-rim) * 0.50)), rgba(244, 249, 253, calc(var(--gg-rim) * 0.11)) 34%, transparent 68%, rgba(244, 249, 253, calc(var(--gg-rim) * 0.20)));\n    --gg-chip-bg: color-mix(in srgb, var(--gg-silver-card) 64%, transparent);\n    --gg-chip-bg-hover: color-mix(in srgb, var(--gg-silver-card) 80%, transparent);\n    --gg-chip-border: rgba(250, 252, 254, calc(var(--gg-rim) * 0.93));\n    --gg-user-bubble-bg: linear-gradient(135deg,\n      color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-wall-a) * 98%), transparent),\n      color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-wall-a) * 92%), transparent) 55%,\n      color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-wall-a) * 96%), transparent));\n    --gg-user-bubble-border: rgba(246, 250, 253, calc(var(--gg-rim) * 0.93));\n    --gg-user-bubble-shadow:\n      inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 1.0)),\n      0 16px 38px -18px rgba(30, 44, 66, 0.28);\n    --gg-assistant-bg: linear-gradient(145deg,\n      color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-wall-a) * 98%), transparent),\n      color-mix(in srgb, var(--gg-silver-header) calc(var(--gg-wall-a) * 90%), transparent) 55%,\n      color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-wall-a) * 95%), transparent));\n    --gg-assistant-border: rgba(246, 250, 253, calc(var(--gg-rim) * 0.92));\n    --gg-assistant-shadow:\n      inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.94)),\n      0 20px 54px -28px rgba(24, 42, 66, 0.28);\n    --gg-panel-bg: linear-gradient(148deg,\n      color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-strong) * 99%), transparent),\n      color-mix(in srgb, color-mix(in srgb, var(--gg-silver-card) 82%, var(--gg-silver-header)) calc(var(--gg-alpha-strong) * 98%), transparent));\n    --gg-panel-border: rgba(246, 249, 252, calc(var(--gg-rim) * 0.92));\n    --gg-dialog-bg: color-mix(in srgb, var(--gg-silver-card) calc(var(--gg-alpha-strong) * 100%), transparent);\n  }\n\n  /* The host Settings surface is its own screen-level panel (not a generic\n     dialog) and paints from a native layer token. Keep it nearly solid while\n     a photo is active so sharp content can never ghost through its controls. */\n  html[data-gg-backdrop=\"active\"] body[data-ds-dark-theme]:has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"] {\n    background: rgba(18, 27, 40, 0.985) !important;\n    box-shadow:\n      0 42px 108px -26px rgba(0, 0, 0, 0.86),\n      0 0 0 1px rgba(225, 237, 249, calc(var(--gg-rim) * 0.23)) !important;\n  }\n\n  html[data-gg-backdrop=\"active\"] body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"] {\n    background: #BCC5CF !important;\n    color: #0B111A !important;\n    box-shadow:\n      0 42px 108px -26px rgba(24, 38, 57, 0.42),\n      0 0 0 1px rgba(246, 249, 252, calc(var(--gg-rim) * 0.94)) !important;\n  }\n}\n\n/* --------------------------------------------------------------------------\n   8. Motion and accessibility fallbacks\n   -------------------------------------------------------------------------- */\n\n@media (prefers-reduced-motion: reduce) {\n  /* The current stops completely; the translucent accent-tinted glass fill\n     remains with its top specular highlight. Completed/pending fills are\n     already static in the normal state. */\n  html body.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"active\"] > span::before,\n  html body.dsh-gg-active .timeline-progress[data-status=\"active\"][data-segmented] > [data-part=\"active\"]::before {\n    animation: none !important;\n    transform: none !important;\n    will-change: auto !important;\n  }\n\n  body.dsh-gg-active .wtg9ga_newSession,\n  body.dsh-gg-active .GRgSLq_add,\n  body.dsh-gg-active .GRgSLq_primary,\n  body.dsh-gg-active .O0EOaW_primary,\n  .dsh-gg-palette {\n    transition: none;\n  }\n\n  .dsh-gg-palette:hover,\n  .dsh-gg-palette:active {\n    transform: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) and (hover: hover) {\n  body.dsh-gg-active .wtg9ga_newSession:hover,\n  body.dsh-gg-active .GRgSLq_add:hover:not(:disabled),\n  body.dsh-gg-active .GRgSLq_primary:hover:not(:disabled),\n  body.dsh-gg-active .O0EOaW_primary:hover:not(:disabled) {\n    transform: none;\n  }\n}\n\n/* prefers-reduced-transparency: reduce is consolidated at the end of this\n   stylesheet so its opaque text-surface fallback cannot be overridden by later\n   theme/material layers or by Reading Protection being off. */\n\n/* --------------------------------------------------------------------------\n   9. Runtime harmony: panes, active accent, scrollbars and optional toggles\n   -------------------------------------------------------------------------- */\n\n/* The reading pane and right-hand dock share the translucent silver/smoke\n   fill. Alpha follows --gg-surface-opacity through --gg-alpha-strong. */\nbody.dsh-gg-active .an3WzG_root {\n  background: var(--gg-pane-bg) !important;\n}\n\nbody.dsh-gg-active .acoR2W_panel {\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .acoR2W_panel .qBtc6G_tabHost:not(.qBtc6G_float),\nbody.dsh-gg-active .acoR2W_panel .qBtc6G_emptyTabHost {\n  background: var(--gg-pane-bg) !important;\n  /* Right dock meets the same flat boundary; no top inset emphasis. */\n  box-shadow: none !important;\n}\n\nbody.dsh-gg-active .acoR2W_panel .qBtc6G_float {\n  background: var(--gg-panel-bg) !important;\n  border: 1px solid var(--gg-glass-border);\n  box-shadow: var(--gg-dialog-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\n/* Active view tabs share one accent language: primary ink for legibility and\n   an accent light-bar (bright mid in Dark, deeper ink in Light). */\nbody.dsh-gg-active .an3WzG_tabActive {\n  color: var(--dsw-alias-label-primary);\n  text-shadow: 0 0 16px var(--gg-heading-glow);\n}\n\nbody.dsh-gg-active .an3WzG_tabActive::after {\n  background: var(--gg-accent-line) !important;\n  box-shadow: 0 0 10px rgba(var(--gg-a-rgb), 0.55);\n}\n\nbody.dsh-gg-active .acoR2W_panel .qBtc6G_tabActive,\nbody.dsh-gg-active .acoR2W_panel .qBtc6G_tab[aria-selected=\"true\"] {\n  color: var(--dsw-alias-label-primary) !important;\n  background: color-mix(in srgb, var(--gg-accent-mid) 15%, transparent) !important;\n  box-shadow:\n    inset 0 -2px 0 var(--gg-accent-line),\n    0 0 14px -8px rgba(var(--gg-a-rgb), 0.62);\n}\n\n/* Composer telemetry (token usage / cache-hit / context pills) stays crisp:\n   secondary-or-stronger ink for values, accent-tinted glyphs, and a quiet\n   accent hover wash. Never muted into the glass. */\nbody.dsh-gg-active :is(.hNGZaa_pill, .BI5uFG_trigger, .A6Bq1a_trigger) {\n  border-radius: 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n  transition:\n    background-color 0.16s ease,\n    color 0.16s ease;\n}\n\nbody.dsh-gg-active :is(.hNGZaa_pill, .BI5uFG_trigger, .A6Bq1a_trigger) svg {\n  color: var(--gg-accent-line);\n}\n\nbody.dsh-gg-active :is(.hNGZaa_pill, .BI5uFG_trigger, .A6Bq1a_trigger):is(:hover, [aria-expanded=\"true\"]) {\n  background: var(--gg-glass-row-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .hNGZaa_sep {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* Thin translucent scrollbars, both themes. Scope is the active marker so\n   teardown returns the host's scrollbars untouched. */\nhtml:has(body style[data-get-glass-active]) body.dsh-gg-active {\n  scrollbar-width: thin;\n  scrollbar-color: var(--gg-scroll-thumb) transparent;\n}\n\nbody.dsh-gg-active * {\n  scrollbar-width: thin;\n  scrollbar-color: var(--gg-scroll-thumb) transparent;\n}\n\nbody.dsh-gg-active::-webkit-scrollbar,\nbody.dsh-gg-active ::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n\nbody.dsh-gg-active::-webkit-scrollbar-track,\nbody.dsh-gg-active ::-webkit-scrollbar-track,\nbody.dsh-gg-active::-webkit-scrollbar-corner,\nbody.dsh-gg-active ::-webkit-scrollbar-corner {\n  background: transparent;\n}\n\nbody.dsh-gg-active::-webkit-scrollbar-thumb,\nbody.dsh-gg-active ::-webkit-scrollbar-thumb {\n  min-height: 28px;\n  border: 2px solid transparent !important;\n  border-radius: 999px !important;\n  background-color: var(--gg-scroll-thumb) !important;\n  background-clip: padding-box !important;\n}\n\nbody.dsh-gg-active::-webkit-scrollbar-thumb:hover,\nbody.dsh-gg-active ::-webkit-scrollbar-thumb:hover {\n  background-color: var(--gg-scroll-thumb-hover) !important;\n}\n\nbody.dsh-gg-active::-webkit-scrollbar-button,\nbody.dsh-gg-active ::-webkit-scrollbar-button {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\n/* Reading Protection = off thins composer, panes, dialogs, assistant bubbles,\n   artifact glass and code surfaces in normal rendering so more wallpaper\n   reads through; text stays deep slate or smoke-white per palette. It never\n   weakens the OS reduced-transparency fallback, which is unconditional and\n   consolidated at the end of the stylesheet. */\nhtml[data-gg-reading-protection=\"off\"] body.dsh-gg-active {\n  --gg-alpha-struct: clamp(0.16, calc(var(--gg-surf) * 0.62), 0.68);\n  --gg-alpha-strong: clamp(0.16, calc(var(--gg-surf) * 1.1016), 0.74);\n  --gg-composer-backing: transparent;\n  --gg-alpha-soft: clamp(0.06, calc(var(--gg-surf) * 0.34), 0.42);\n  --gg-alpha-glass: clamp(0.10, calc(var(--gg-surf) * 0.65), 0.54);\n  --gg-alpha-card: calc(var(--gg-alpha-strong) * 0.94);\n  --gg-alpha-code: calc(var(--gg-alpha-strong) * 0.88);\n  /* Reading Protection off still thins code/diff glass, while the dedicated\n     Code & Diff Opacity slider continues to scale it independently. */\n  --gg-code-a: 0.648;\n  --gg-code-head-a: clamp(0.62, calc(var(--gg-code-a) + 0.06), 0.92);\n}\n\nhtml[data-gg-reading-protection=\"off\"] body[data-ds-dark-theme]:has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"],\nhtml[data-gg-reading-protection=\"off\"][data-gg-backdrop=\"active\"] body[data-ds-dark-theme]:has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"] {\n  background: rgba(18, 27, 40, 0.88) !important;\n}\n\nhtml[data-gg-reading-protection=\"off\"] body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"],\nhtml[data-gg-reading-protection=\"off\"][data-gg-backdrop=\"active\"] body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) [data-shortcut-modal=\"settings\"] {\n  background: rgba(188, 197, 207, 0.86) !important;\n}\n\n/* Hover-only card actions are now the permanent fine-pointer behavior:\n   Copy/Expand/auxiliary tools inside artifact, file and code cards fade in on\n   hover or keyboard focus. Nothing in composer/primary/navigation is hidden. */\n@media (hover: hover) and (pointer: fine) {\n  body.dsh-gg-active :is(\n    .K5rwea_actions,\n    .twcAya_action,\n    .AhNOcG_action,\n    .YktDMq_copyButton,\n    .YktDMq_expand,\n    .CZiK_q_copyButton,\n    .CZiK_q_expand,\n    .x0dOuG_expand,\n    .VIGPSq_expand,\n    .tQx-aa_tools\n  ) {\n    opacity: 0;\n    transition: opacity 0.16s ease;\n  }\n\n  body.dsh-gg-active .K5rwea_file:is(:hover, :focus-within) .K5rwea_actions,\n  body.dsh-gg-active .twcAya_card:is(:hover, :focus-within) .twcAya_action,\n  body.dsh-gg-active .AhNOcG_block:is(:hover, :focus-within) .AhNOcG_action,\n  body.dsh-gg-active .YktDMq_block:is(:hover, :focus-within) :is(.YktDMq_copyButton, .YktDMq_expand),\n  body.dsh-gg-active .CZiK_q_block:is(:hover, :focus-within) :is(.CZiK_q_copyButton, .CZiK_q_expand),\n  body.dsh-gg-active .x0dOuG_block:is(:hover, :focus-within) .x0dOuG_expand,\n  body.dsh-gg-active .VIGPSq_block:is(:hover, :focus-within) .VIGPSq_expand,\n  body.dsh-gg-active .tQx-aa_root:is(:hover, :focus-within) .tQx-aa_tools {\n    opacity: 1;\n  }\n}\n\n/* --------------------------------------------------------------------------\n   10. One glass language for code, tool traces, edited files, artifacts,\n       the right-hand Timeline/Reports pane and report tables.\n   -------------------------------------------------------------------------- */\n\n/* Code blocks and code-like tool payloads: smoked graphite in Dark, deeper\n   cool silver in Light, always with a 1px outer hairline and an inset top\n   specular highlight. Backgrounds follow --gg-alpha-code so Reading\n   Protection = off thins them together with the surrounding panes. */\nbody.dsh-gg-active :is(\n  .AhNOcG_block,\n  .twcAya_card,\n  .YktDMq_block,\n  .x0dOuG_block,\n  .VIGPSq_block,\n  .CZiK_q_block,\n  .x5c08G_root,\n  .hKdVjq_ioCard,\n  .YcWBLa_output\n) {\n  background: var(--gg-code-bg) !important;\n  border: 1px solid var(--gg-code-border) !important;\n  box-shadow: inset 0 1px 0 var(--gg-code-inset), 0 12px 28px -24px rgba(0, 0, 0, 0.52);\n  color: var(--dsw-alias-label-primary);\n}\n\n/* Denser headers: slightly lighter smoked slate in Dark, deeper brushed\n   silver in Light; the seam uses the same hairline as the outer border. */\nbody.dsh-gg-active :is(.AhNOcG_banner, .twcAya_header, .YktDMq_header) {\n  background: var(--gg-code-header) !important;\n  border-bottom: 1px solid var(--gg-code-border) !important;\n  box-shadow: inset 0 1px 0 var(--gg-code-inset);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .AhNOcG_bannerWrap {\n  background-color: var(--gg-code-bg) !important;\n  border-radius: inherit;\n}\n\nbody.dsh-gg-active .AhNOcG_block :where(pre),\nbody.dsh-gg-active .twcAya_card :where(pre),\nbody.dsh-gg-active .VIGPSq_block :where(pre) {\n  background: transparent !important;\n}\n\nbody.dsh-gg-active .YktDMq_command {\n  background-color: transparent !important;\n}\n\nbody.dsh-gg-active .YktDMq_block :is(pre, code) {\n  background-color: transparent !important;\n}\n\nbody.dsh-gg-active :is(.hKdVjq_ioLabel, .hKdVjq_title) {\n  color: var(--dsw-alias-label-secondary);\n}\n\nbody.dsh-gg-active .hKdVjq_ioText code {\n  background-color: transparent !important;\n}\n\n/* Artifact / delivered-file / attachment cards. */\nbody.dsh-gg-active :is(\n  .K5rwea_file,\n  .EEnIVa_card,\n  .LOmM4q_fileCard,\n  .dAOQIW_block\n) {\n  background: var(--gg-card-glass-bg) !important;\n  border: 1px solid var(--gg-card-glass-border) !important;\n  box-shadow: var(--gg-card-glass-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active :is(.K5rwea_file, .EEnIVa_card, .LOmM4q_fileCard):hover {\n    background: var(--gg-card-glass-hover) !important;\n  }\n\n  body.dsh-gg-active .timeline-report-link:hover {\n    background: var(--gg-card-glass-hover) !important;\n    border-color: rgba(var(--gg-a-rgb), 0.55) !important;\n  }\n\n  body.dsh-gg-active .hKdVjq_row:hover {\n    background: var(--gg-glass-row-hover);\n  }\n}\n\nbody.dsh-gg-active .K5rwea_fileIcon {\n  background: var(--gg-card-glass-header) !important;\n  border: 1px solid var(--gg-card-glass-border) !important;\n  color: var(--gg-accent-line) !important;\n  box-shadow: inset 0 1px 0 var(--gg-card-glass-inset);\n}\n\nbody.dsh-gg-active .K5rwea_hostStatus,\nbody.dsh-gg-active .K5rwea_toggle {\n  color: var(--dsw-alias-label-secondary);\n}\n\n/* Edited files: filled denser header, translucent file rows, inset diff\n   preview. Additions/deletions keep the tuned semantic diff tokens. */\nbody.dsh-gg-active .HOHHba_card {\n  background: var(--gg-card-glass-bg) !important;\n  border: 1px solid var(--gg-card-glass-border) !important;\n  box-shadow: var(--gg-card-glass-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .HOHHba_header {\n  background: var(--gg-card-glass-header) !important;\n  border-bottom: 1px solid var(--gg-card-glass-border) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .HOHHba_tile {\n  background: var(--gg-code-header) !important;\n  border: 1px solid var(--gg-card-glass-border) !important;\n  color: var(--dsw-alias-label-secondary);\n  box-shadow: inset 0 1px 0 var(--gg-card-glass-inset);\n}\n\nbody.dsh-gg-active .HOHHba_row,\nbody.dsh-gg-active .HOHHba_toggle {\n  color: var(--dsw-alias-label-secondary);\n}\n\nbody.dsh-gg-active .HOHHba_preview {\n  background: var(--gg-code-bg) !important;\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active button.HOHHba_header:hover:not(:disabled),\n  body.dsh-gg-active button.HOHHba_header:focus-visible {\n    background-image: linear-gradient(var(--gg-glass-row-hover), var(--gg-glass-row-hover)) !important;\n  }\n\n  body.dsh-gg-active .HOHHba_row:hover:not(:disabled),\n  body.dsh-gg-active .HOHHba_toggle:hover {\n    background: var(--gg-glass-row-hover) !important;\n  }\n}\n\n/* Review / diff surfaces use the same materials as code and edited files. */\nbody.dsh-gg-active .tQx-aa_root ._0cITKW_root {\n  overflow: hidden;\n  background: var(--gg-code-bg) !important;\n  border: 1px solid var(--gg-code-border) !important;\n  border-radius: 14px;\n  box-shadow: inset 0 1px 0 var(--gg-code-inset);\n}\n\nbody.dsh-gg-active ._0cITKW_header {\n  background: var(--gg-code-header) !important;\n  border-bottom: 1px solid var(--gg-code-border) !important;\n  color: var(--dsw-alias-label-secondary);\n}\n\nbody.dsh-gg-active ._0cITKW_hunkHeader {\n  color: var(--dsw-alias-label-secondary);\n}\n\n/* Right-hand Timeline / Reports cards. */\nbody.dsh-gg-active :is(\n  .timeline-overview,\n  .timeline-task-card,\n  .timeline-summary,\n  .timeline-annotation,\n  .timeline-annotation-editor\n) {\n  background: var(--gg-card-glass-bg) !important;\n  border: 1px solid var(--gg-card-glass-border) !important;\n  box-shadow: var(--gg-card-glass-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\n/* Keep the report-level coloured top rule on summaries that carry a detail\n   header, and light an overview card with accent for an active hero bar. */\nbody.dsh-gg-active .timeline-summary:has(.timeline-detail-header) {\n  border-top: 3px solid var(--timeline-level, var(--gg-accent-line)) !important;\n}\n\nbody.dsh-gg-active .timeline-overview:has(.timeline-progress[data-status=\"active\"]) {\n  border-color: rgba(var(--gg-a-rgb), 0.58) !important;\n  box-shadow:\n    inset 0 2px 0 var(--gg-accent-mid),\n    0 14px 30px -22px rgba(0, 0, 0, 0.30) !important;\n}\n\n/* The milestone / ongoing-goal dock is a floating chat overlay exactly like\n   the composer right beneath it: same fill, sheen, 1px masked rim, shadow and\n   top specular line. Both therefore use the high-opacity --gg-alpha-strong\n   tier, never the thinner structural card token. */\nbody.dsh-gg-active .timeline-dock-bar {\n  position: relative;\n  background:\n    var(--gg-composer-sheen) padding-box,\n    linear-gradient(var(--gg-composer-fill), var(--gg-composer-fill)) padding-box,\n    var(--gg-composer-backing) padding-box !important;\n  border: 1px solid transparent !important;\n  box-shadow: var(--gg-composer-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .timeline-dock-bar::before {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: -1px !important;\n  padding: 1px !important;\n  border-radius: inherit !important;\n  pointer-events: none !important;\n  background: var(--gg-composer-rim) !important;\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  mask-composite: exclude;\n  box-shadow: none !important;\n}\n\n/* Report link rows and annotations are lighter glass chips on report cards. */\nbody.dsh-gg-active .timeline-report-link {\n  background: var(--gg-card-glass-bg) !important;\n  border-radius: 12px;\n  box-shadow: var(--gg-card-glass-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .timeline-report-link time,\nbody.dsh-gg-active .timeline-report-link > svg {\n  color: var(--dsw-alias-label-secondary);\n}\n\n/* Status vocabulary used by the timeline host. Active chrome follows the\n   selected accent; done is static selected-gemstone, paused/waiting/blocked muted amber,\n   error/failed coral; pending/retired stay neutral secondary ink. */\nbody.dsh-gg-active :is(.dsh-timeline, .timeline-dock) [data-status=\"active\"] {\n  --timeline-status: var(--gg-accent-line);\n}\n\nbody.dsh-gg-active :is(.dsh-timeline, .timeline-dock) [data-status=\"done\"] {\n  --timeline-status: var(--gg-progress-done-fill);\n}\n\nbody.dsh-gg-active :is(.dsh-timeline, .timeline-dock) :is([data-status=\"paused\"], [data-status=\"waiting\"], [data-status=\"awaiting\"], [data-status=\"blocked\"]) {\n  --timeline-status: var(--gg-status-paused);\n}\n\nbody.dsh-gg-active :is(.dsh-timeline, .timeline-dock) :is([data-status=\"error\"], [data-status=\"failed\"]) {\n  --timeline-status: var(--gg-status-error);\n}\n\n/* Active accent markers in Timeline / Reports. */\nbody.dsh-gg-active .timeline-tabs > button[aria-selected=\"true\"] {\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .timeline-task[data-selected=\"true\"] {\n  background: color-mix(in srgb, var(--gg-accent-mid) 13%, transparent) !important;\n  box-shadow:\n    inset 2px 0 0 var(--gg-accent-line),\n    inset 0 0 0 1px rgba(var(--gg-a-rgb), 0.30);\n}\n\nbody.dsh-gg-active .timeline-level-row:has(.timeline-level-choice[aria-pressed=\"true\"]) {\n  background: color-mix(in srgb, var(--gg-accent-mid) 12%, transparent) !important;\n  border-color: var(--gg-accent-line) !important;\n  box-shadow: inset 2px 0 0 var(--gg-accent-line);\n}\n\nbody.dsh-gg-active .timeline-now {\n  color: var(--dsw-alias-label-primary);\n  border-top-color: var(--gg-accent-mid) !important;\n  background: var(--gg-card-glass-header) !important;\n  box-shadow: inset 0 1px 0 rgba(var(--gg-a-rgb), 0.36);\n}\n\nbody.dsh-gg-active .timeline-playback:not([data-action=\"pause\"]) {\n  color: var(--gg-progress-done-fill);\n}\n\nbody.dsh-gg-active .timeline-playback[data-action=\"pause\"],\nbody.dsh-gg-active .timeline-task-action[data-action=\"pause\"] svg {\n  color: var(--gg-status-paused);\n}\n\n/* Report tables (and any Markdown table rendered in a reading pane):\n   translucent hairline frame, accent-tinted header row, light zebra striping.\n   Host table widths and horizontal scroll behaviour are preserved. */\nbody.dsh-gg-active .GRA1Wq_tableScroll {\n  overflow-anchor: none;\n  background: var(--gg-card-glass-bg);\n  border: 1px solid var(--gg-table-border);\n  border-radius: 12px;\n  box-shadow: inset 0 1px 0 var(--gg-card-glass-inset);\n}\n\nbody.dsh-gg-active :is(.GRA1Wq_tableScroll table, .timeline-markdown table) {\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active :is(.GRA1Wq_tableScroll th, .timeline-markdown th) {\n  background: var(--gg-table-head) !important;\n  border-bottom: 1px solid var(--gg-table-border) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active :is(.GRA1Wq_tableScroll td, .timeline-markdown td) {\n  border-bottom: 1px solid var(--gg-table-divider) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active :is(.GRA1Wq_tableScroll tbody tr:nth-child(even) td, .timeline-markdown tbody tr:nth-child(even) td) {\n  background: var(--gg-table-zebra);\n}\n\nbody.dsh-gg-active :is(.GRA1Wq_tableScroll tbody tr:last-child td, .timeline-markdown tbody tr:last-child td) {\n  border-bottom-color: transparent !important;\n}\n\nbody.dsh-gg-active .GRA1Wq_tableScroll th:first-child,\nbody.dsh-gg-active .GRA1Wq_tableScroll td:first-child,\nbody.dsh-gg-active .timeline-markdown th:first-child,\nbody.dsh-gg-active .timeline-markdown td:first-child {\n  padding-left: 14px;\n}\n\nbody.dsh-gg-active .GRA1Wq_tableScroll th:last-child,\nbody.dsh-gg-active .GRA1Wq_tableScroll td:last-child,\nbody.dsh-gg-active .timeline-markdown th:last-child,\nbody.dsh-gg-active .timeline-markdown td:last-child {\n  padding-right: 14px;\n}\n\n/* --------------------------------------------------------------------------\n   11. Milestone 3 appearance controls inside the Get Glassed! settings card.\n       Runtime classes only; host tokens keep the picker usable on the native\n       palette when the theme is paused, with the selected runtime accent\n       driving checked/aqua/active states whenever the theme is live.\n   -------------------------------------------------------------------------- */\n\n.dsh-gg-card {\n  --dsh-gg-accent-line: var(--gg-accent-line, var(--gg-accent-mid, var(--dsw-alias-brand-primary)));\n  --dsh-gg-accent-mid: var(--gg-accent-mid, var(--gg-accent-2, var(--dsw-alias-brand-primary)));\n  --dsh-gg-accent-strong: var(--gg-accent-deep, var(--gg-accent-1, var(--dsw-alias-brand-primary)));\n  --dsh-gg-accent-rgb: var(--gg-a-rgb, var(--gg-accent-rgb, 56, 189, 248));\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim, 0.78) * 0.34)),\n    var(--dsw-elevation-soft);\n}\n\n.dsh-gg-head {\n  flex-wrap: wrap;\n  row-gap: 8px;\n}\n\n.dsh-gg-actions {\n  display: flex;\n  flex: 0 1 auto;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px 12px;\n  min-width: 0;\n}\n\n.dsh-gg-actions .dsh-gg-switch-row {\n  flex-wrap: nowrap;\n  gap: 8px;\n  padding: 0;\n  border: 0;\n}\n\n.dsh-gg-actions .dsh-gg-switch-label {\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.dsh-gg-actions .dsh-gg-toggle {\n  margin-inline-start: 0;\n}\n\n/* Pill switch: neutral brushed-grey off state, deep accent aqua on state. */\n.dsh-gg-switch-row {\n  display: flex;\n  flex: 1 1 auto;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px 10px;\n  min-width: 0;\n  padding: 10px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.dsh-gg-switch-row:last-child {\n  padding-bottom: 2px;\n  border-bottom: 0;\n}\n\n.dsh-gg-switch-label {\n  flex: 1 1 150px;\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 20px;\n}\n\n.dsh-gg-toggle {\n  position: relative;\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  box-sizing: border-box;\n  width: 40px;\n  height: 24px;\n  margin: 0 0 0 auto;\n  padding: 2px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: 999px;\n  outline: none;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);\n  box-shadow: inset 0 1px 2px rgba(8, 15, 28, 0.18);\n  cursor: pointer;\n  -webkit-appearance: none;\n  appearance: none;\n  transition:\n    background-color 0.18s ease,\n    border-color 0.18s ease;\n}\n\n.dsh-gg-toggle-knob {\n  display: block;\n  flex: none;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: linear-gradient(145deg, #f8fafc, #d5dde8);\n  box-shadow:\n    0 1px 3px rgba(8, 15, 28, 0.40),\n    inset 0 1px 0 rgba(255, 255, 255, 0.92);\n  transform: translate3d(0, 0, 0);\n  transition:\n    transform 0.2s var(--ds-ease-in-out),\n    background-color 0.18s ease;\n}\n\n.dsh-gg-toggle[aria-checked=\"true\"] {\n  border-color: color-mix(in srgb, var(--dsh-gg-accent-strong) 76%, #f8fafc);\n  background: var(--dsh-gg-accent-strong);\n  box-shadow:\n    inset 0 1px 2px rgba(4, 20, 36, 0.24),\n    0 0 0 2px color-mix(in srgb, var(--dsh-gg-accent-mid) 20%, transparent),\n    0 4px 12px -6px rgba(var(--dsh-gg-accent-rgb), 0.58);\n}\n\n.dsh-gg-toggle[aria-checked=\"true\"] .dsh-gg-toggle-knob {\n  background: linear-gradient(145deg, #ffffff, #dce8f3);\n  transform: translate3d(16px, 0, 0);\n}\n\n.dsh-gg-toggle:focus-visible {\n  outline: 2px solid var(--dsh-gg-accent-line);\n  outline-offset: 2px;\n}\n\n@media (hover: hover) {\n  .dsh-gg-toggle:hover:not(:disabled) {\n    border-color: var(--dsw-alias-border-l4);\n  }\n\n  .dsh-gg-toggle[aria-checked=\"true\"]:hover:not(:disabled) {\n    background: color-mix(in srgb, var(--dsh-gg-accent-strong) 86%, #ffffff);\n    border-color: color-mix(in srgb, var(--dsh-gg-accent-strong) 70%, #ffffff);\n  }\n}\n\n.dsh-gg-toggle:disabled {\n  opacity: 0.46;\n  cursor: default;\n}\n\n/* Compact segmented controls (density, accent presets). */\n.dsh-gg-appearance-controls {\n  gap: 10px;\n}\n\n.dsh-gg-segment-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px 12px;\n  min-width: 0;\n}\n\n.dsh-gg-control-label {\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n}\n\n.dsh-gg-segment-row > .dsh-gg-control-label {\n  flex: 1 1 130px;\n}\n\n.dsh-gg-segment {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 2px;\n  box-sizing: border-box;\n  min-width: 0;\n  padding: 2px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);\n  box-shadow: inset 0 1px 2px rgba(8, 15, 28, 0.12);\n}\n\n.dsh-gg-segment-btn {\n  box-sizing: border-box;\n  min-width: 0;\n  height: 24px;\n  margin: 0;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  outline: none;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n  white-space: nowrap;\n  cursor: pointer;\n  -webkit-appearance: none;\n  appearance: none;\n  transition:\n    background-color 0.16s ease,\n    border-color 0.16s ease,\n    color 0.16s ease;\n}\n\n.dsh-gg-segment-btn[aria-pressed=\"true\"] {\n  border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 66%, transparent);\n  background: color-mix(in srgb, var(--dsh-gg-accent-mid) 22%, transparent);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.22),\n    0 2px 8px -4px rgba(var(--dsh-gg-accent-rgb), 0.48);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-gg-segment-btn:focus-visible {\n  outline: 2px solid var(--dsh-gg-accent-line);\n  outline-offset: 2px;\n}\n\n@media (hover: hover) {\n  .dsh-gg-segment-btn:hover:not(:disabled):not([aria-pressed=\"true\"]) {\n    background: var(--dsw-alias-interactive-bg-hover);\n    color: var(--dsw-alias-label-primary);\n  }\n\n  .dsh-gg-segment-btn[aria-pressed=\"true\"]:hover:not(:disabled) {\n    background: color-mix(in srgb, var(--dsh-gg-accent-mid) 29%, transparent);\n    border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 82%, transparent);\n  }\n}\n\n.dsh-gg-segment-btn:disabled {\n  opacity: 0.46;\n  cursor: default;\n}\n\n.dsh-gg-accent-row {\n  align-items: center;\n}\n\n.dsh-gg-accent-swatch {\n  box-sizing: border-box;\n  display: inline-block;\n  flex: none;\n  width: 13px;\n  height: 13px;\n  border-radius: 50%;\n  background: linear-gradient(135deg,\n    var(--dsh-gg-swatch-1, #0EA5E9) 0%,\n    var(--dsh-gg-swatch-2, #38BDF8) 52%,\n    var(--dsh-gg-swatch-3, #7DD3FC) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.58),\n    0 0 0 1px rgba(15, 23, 42, 0.34),\n    0 0 8px -2px var(--dsh-gg-swatch-2, #38BDF8);\n}\n\n.dsh-gg-accent-option-note {\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-weight: 500;\n  letter-spacing: 0.015em;\n}\n\n/* Appearance actions and cue test button. */\n.dsh-gg-appearance-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  margin-top: 12px;\n}\n\n.dsh-gg-reset-appearance,\n.dsh-gg-test-cue {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 30px;\n  margin: 0;\n  padding: 0 12px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: 10px;\n  outline: none;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background-color 0.18s ease,\n    border-color 0.18s ease,\n    transform 0.18s var(--ds-ease-in-out);\n}\n\n.dsh-gg-test-cue {\n  border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 46%, transparent);\n  background: color-mix(in srgb, var(--dsh-gg-accent-mid) 12%, transparent);\n}\n\n.dsh-gg-reset-appearance:focus-visible,\n.dsh-gg-test-cue:focus-visible {\n  outline: 2px solid var(--dsh-gg-accent-line);\n  outline-offset: 2px;\n}\n\n@media (hover: hover) {\n  .dsh-gg-reset-appearance:hover:not(:disabled),\n  .dsh-gg-test-cue:hover:not(:disabled) {\n    border-color: var(--dsw-alias-border-l4);\n    background: color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);\n    transform: translateY(-1px);\n  }\n\n  .dsh-gg-test-cue:hover:not(:disabled) {\n    border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 68%, transparent);\n    background: color-mix(in srgb, var(--dsh-gg-accent-mid) 19%, transparent);\n  }\n}\n\n.dsh-gg-reset-appearance:active:not(:disabled),\n.dsh-gg-test-cue:active:not(:disabled) {\n  transform: translateY(0) scale(0.985);\n}\n\n.dsh-gg-reset-appearance:disabled,\n.dsh-gg-test-cue:disabled {\n  opacity: 0.46;\n  cursor: default;\n}\n\n/* Collapsible tuning groups: quiet ruled headers, rotating chevron, tidy\n   body spacing. Native <details> owns open/closed semantics and accessibility. */\n.dsh-gg-disclosure {\n  min-width: 0;\n  margin-top: 12px;\n  padding-top: 2px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n}\n\n.dsh-gg-disclosure-summary {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  min-width: 0;\n  padding: 11px 0;\n  border-radius: 8px;\n  outline: none;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n  letter-spacing: 0.01em;\n  list-style: none;\n  cursor: pointer;\n  user-select: none;\n  -webkit-tap-highlight-color: transparent;\n}\n\n.dsh-gg-disclosure-summary::-webkit-details-marker {\n  display: none;\n}\n\n.dsh-gg-disclosure-title {\n  min-width: 0;\n  flex: 1 1 auto;\n  overflow-wrap: anywhere;\n}\n\n.dsh-gg-chevron {\n  display: block;\n  flex: none;\n  box-sizing: border-box;\n  width: 8px;\n  height: 8px;\n  margin-inline: 4px 6px;\n  border-right: 1.6px solid var(--dsw-alias-label-secondary);\n  border-bottom: 1.6px solid var(--dsw-alias-label-secondary);\n  transform: rotate(45deg);\n  transition:\n    transform 0.18s var(--ds-ease-in-out),\n    border-color 0.18s ease;\n}\n\n.dsh-gg-disclosure[open] > .dsh-gg-disclosure-summary .dsh-gg-chevron {\n  border-color: var(--dsh-gg-accent-line);\n  transform: rotate(225deg);\n}\n\n.dsh-gg-disclosure-summary:focus-visible {\n  outline: 2px solid var(--dsh-gg-accent-line);\n  outline-offset: 1px;\n}\n\n@media (hover: hover) {\n  .dsh-gg-disclosure-summary:hover .dsh-gg-disclosure-title {\n    color: var(--dsw-alias-label-primary);\n  }\n\n  .dsh-gg-disclosure-summary:hover .dsh-gg-chevron {\n    border-color: var(--dsh-gg-accent-line);\n  }\n}\n\n.dsh-gg-disclosure-body {\n  min-width: 0;\n  padding: 0 0 8px;\n}\n\n.dsh-gg-disclosure-body > .dsh-gg-controls:first-child {\n  margin-top: 2px;\n}\n\n.dsh-gg-disclosure-body > .dsh-gg-controls:last-child {\n  padding-bottom: 2px;\n}\n\n/* Select row: native select styled as a small silver/aqua pill with CSS-drawn\n   chevron so it inherits ink colour in both palettes. */\n.dsh-gg-select-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n  padding: 10px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.dsh-gg-select-label {\n  flex: 1 1 auto;\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 20px;\n}\n\n/* Sliders and endpoint legends. M3.2 replaces every native accent-color\n   track/thumb with the unified custom glass slider in section 13. */\n.dsh-gg-value {\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\n.dsh-gg-flow-speed {\n  display: grid;\n  gap: 1px;\n  min-width: 0;\n}\n\n.dsh-gg-range-scale {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  box-sizing: border-box;\n  min-width: 0;\n  margin: 0 58px 0 142px;\n}\n\n.dsh-gg-range-end {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 400;\n  line-height: 16px;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dsh-gg-range-end:last-child {\n  text-align: end;\n}\n\n.dsh-gg-appearance-error {\n  margin-top: 0;\n}\n\n/* Accent-aware active states for the existing palette picker and focus rings. */\n.dsh-gg-palette:focus-visible {\n  outline-color: var(--dsh-gg-accent-line);\n}\n\n.dsh-gg-palette[aria-pressed=\"true\"] {\n  border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 62%, transparent);\n  background: color-mix(in srgb, var(--dsh-gg-accent-mid) 15%, var(--dsw-alias-bg-layer-3));\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim, 0.78) * 0.34)),\n    inset 0 0 0 1px color-mix(in srgb, var(--dsh-gg-accent-mid) 24%, transparent),\n    0 10px 24px -16px rgba(var(--dsh-gg-accent-rgb), 0.58);\n}\n\n.dsh-gg-palette[aria-pressed=\"true\"] .dsh-gg-palette-name {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-gg-range:focus-visible {\n  outline-color: var(--dsh-gg-accent-line);\n}\n\n@media (max-width: 430px) {\n  .dsh-gg-segment-row {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 6px;\n  }\n\n  .dsh-gg-segment {\n    max-width: 100%;\n    flex-wrap: wrap;\n  }\n\n  .dsh-gg-select-row {\n    align-items: flex-start;\n    flex-wrap: wrap;\n    gap: 6px;\n  }\n\n}\n\n/* --------------------------------------------------------------------------\n   12. Motion cues & M6b keyframe audit: compositor-only transform + opacity.\n       Seven keyframe at-rules are defined in this stylesheet:\n         dsh-gg-facet-start / dsh-gg-facet-beam / dsh-gg-facet-glint   Facet\n         dsh-gg-light-pulse       Run Cues one-shot 1.4s top-edge cue (opacity + scaleX)\n         dsh-gg-light-pulse-fade  reduced-motion 650ms opacity-only top-edge cue\n         dsh-gg-cue-rim           completion/test Command Island opacity rim echo 1.4s\n         gg-orbital-spin          running-session orbital telemetry (rotate only)\n       Facet keyframes animate only opacity + transform:translate3d. No CSS\n       filter/positive backdrop-filter exists; track::after is unused.\n   -------------------------------------------------------------------------- */\n\n/* Light Pulse opaque vertical optical accent, injected by runtime as\n   body > #dsh-gg-run-cue. The ROOT owns the animation so animationend bubbles\n   from the node runtime listens on. Idle is fully absent; data-gg-animating\n   true makes it visible and frozen-paused until the foreground gate runs it. */\nbody.dsh-gg-active > #dsh-gg-run-cue.dsh-gg-run-cue {\n  --gg-cue-core: color-mix(in srgb, var(--gg-accent-light, #7DD3FC) 95%, transparent);\n  --gg-cue-wash: color-mix(in srgb, var(--gg-accent-light, #7DD3FC) 40%, transparent);\n  --gg-cue-wash-mid: color-mix(in srgb, var(--gg-accent-mid, #38BDF8) 36%, transparent);\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  right: 0 !important;\n  width: 100% !important;\n  height: 48px !important;\n  z-index: 2147483000 !important;\n  box-sizing: border-box !important;\n  display: none !important;\n  visibility: hidden !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  overflow: hidden !important;\n  pointer-events: none !important;\n  user-select: none !important;\n  /* Normal declarations only: !important here would outrank the keyframe\n     values and pin the running cue at opacity 0 forever. */\n  opacity: 0;\n  transform: none;\n  transform-origin: 50% 50% !important;\n  background-color: transparent !important;\n  background-image: linear-gradient(to bottom,\n    var(--gg-cue-core) 0,\n    var(--gg-cue-core) 3px,\n    var(--gg-cue-wash) 3px,\n    var(--gg-cue-wash-mid) 10px,\n    color-mix(in srgb, var(--gg-cue-wash-mid) 54%, transparent) 22px,\n    color-mix(in srgb, var(--gg-cue-wash-mid) 18%, transparent) 35px,\n    transparent 48px) !important;\n  background-repeat: no-repeat !important;\n  background-size: 100% 100% !important;\n  box-shadow: none !important;\n  animation: none !important;\n  will-change: auto !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nhtml:not(:has(body[data-ds-dark-theme])) body.dsh-gg-active > #dsh-gg-run-cue.dsh-gg-run-cue {\n  --gg-cue-core: color-mix(in srgb, var(--gg-accent-deep, #0284C7) 92%, transparent);\n  --gg-cue-wash: color-mix(in srgb, var(--gg-accent-deep, #0284C7) 42%, transparent);\n  --gg-cue-wash-mid: color-mix(in srgb, var(--gg-accent-mid, #0284C7) 36%, transparent);\n}\n/* Approval keeps its amber warning identity (and any runtime amber override);\n   explicit custom properties win both Dark and Light theme recipes. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active > #dsh-gg-run-cue.dsh-gg-run-cue[data-cue=\"approval\"] {\n  --gg-cue-core: color-mix(in srgb, var(--gg-status-paused, #D97706) 95%, transparent) !important;\n  --gg-cue-wash: rgba(var(--gg-status-paused-rgb, 217, 119, 6), 0.40) !important;\n  --gg-cue-wash-mid: rgba(var(--gg-status-paused-rgb, 217, 119, 6), 0.34) !important;\n}\nbody.dsh-gg-active > #dsh-gg-run-cue.dsh-gg-run-cue > .dsh-gg-run-cue-line {\n  display: none !important;\n  visibility: hidden !important;\n  opacity: 0 !important;\n  animation: none !important;\n  background: none !important;\n}\nbody.dsh-gg-active > #dsh-gg-run-cue.dsh-gg-run-cue[data-gg-animating=\"true\"] {\n  display: block !important;\n  visibility: visible !important;\n  animation: dsh-gg-light-pulse 1.4s cubic-bezier(0.22, 0.61, 0.36, 1) 1 both !important;\n  animation-play-state: paused !important;\n  will-change: auto !important;\n}\n@media (prefers-reduced-motion: no-preference) {\n  html:not([data-gg-page-hidden=\"true\"]) body:not(.dsh-gg-paused):has(style[data-get-glass-active]) > #dsh-gg-run-cue.dsh-gg-run-cue[data-gg-animating=\"true\"] {\n    display: block !important;\n    visibility: visible !important;\n    animation-play-state: running !important;\n    will-change: transform, opacity !important;\n  }\n}\n@keyframes dsh-gg-light-pulse {\n  0% { opacity: 0; transform: translate3d(0, 0, 0) scaleX(0.32); }\n  18% { opacity: 1; transform: translate3d(0, 0, 0) scaleX(1); }\n  38% { opacity: 0.94; transform: translate3d(0, 0, 0) scaleX(1); }\n  100% { opacity: 0; transform: translate3d(0, 0, 0) scaleX(1); }\n}\n\n/* The bottom Command Island rim echo is keyed only by the root running attr\n   runtime sets for completion/test pulses. It lives on the unified wrapper\n   (one that owns .timeline-dock), never on the card glass pseudo. The wrapper\n   is wider and taller than the island because it also spans side gutters and\n   the telemetry strip below: compute the same centred island box as the dock/\n   card, then expand 1px outside each edge for the ring. */\nhtml[data-gg-bar-style]:root[data-gg-cue-pulse=\"running\"] body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) {\n  position: relative !important;\n}\nhtml[data-gg-bar-style]:root[data-gg-cue-pulse=\"running\"] body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock)::after {\n  content: \"\" !important;\n  display: block !important;\n  visibility: visible !important;\n  position: absolute !important;\n  inset: auto !important;\n  top: -1px !important;\n  left: 50% !important;\n  z-index: 6 !important;\n  box-sizing: border-box !important;\n  width: calc(min(calc(100% - 2 * var(--dsh-composer-side-clearance, 24px)), var(--dsh-composer-card-max-width, 912px)) + 2px) !important;\n  max-width: none !important;\n  min-width: 0 !important;\n  height: calc(100% - 27px) !important;\n  max-height: none !important;\n  min-height: 0 !important;\n  transform: translateX(-50%) !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  pointer-events: none !important;\n  border: 2px solid var(--gg-accent-light, #7DD3FC) !important;\n  border-radius: var(--gg-island-radius, var(--dsw-radius-panel, 18px)) !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,0.20), inset 0 -1px 0 rgba(var(--gg-a-rgb, 56, 189, 248), 0.18) !important;\n  opacity: 0;\n  animation: dsh-gg-cue-rim 1.4s cubic-bezier(0.22, 0.61, 0.36, 1) 1 both !important;\n  animation-play-state: paused !important;\n  will-change: auto !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n}\nhtml[data-gg-bar-style]:root[data-gg-cue-pulse=\"running\"]:not(:has(body[data-ds-dark-theme])) body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock)::after {\n  border-color: var(--gg-accent-deep, #0284C7) !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 color-mix(in srgb, var(--gg-accent-deep, #0284C7) 26%, transparent) !important;\n}\n@media (prefers-reduced-motion: no-preference) {\n  html[data-gg-bar-style]:root[data-gg-cue-pulse=\"running\"]:not([data-gg-page-hidden=\"true\"]) body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active:not(.dsh-gg-paused):has(style[data-get-glass-active]) .an3WzG_composerStack:has(.timeline-dock)::after {\n    animation-play-state: running !important;\n    will-change: opacity !important;\n  }\n}\nhtml[data-gg-bar-style]:root:not([data-gg-cue-pulse=\"running\"]) body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock)::after {\n  content: none !important;\n  display: none !important;\n  opacity: 0 !important;\n  animation: none !important;\n  will-change: auto !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n@keyframes dsh-gg-cue-rim {\n  0% { opacity: 0; }\n  18% { opacity: 1; }\n  38% { opacity: 0.94; }\n  100% { opacity: 0; }\n}\n\n/* Reduced motion: no sweep or rim travel. A brief static overlay opacity fade\n   still announces completion for ~650ms, then runtime removes the attribute. */\n@media (prefers-reduced-motion: reduce) {\n  html:not([data-gg-page-hidden=\"true\"]) body:not(.dsh-gg-paused):has(style[data-get-glass-active]) > #dsh-gg-run-cue.dsh-gg-run-cue[data-gg-animating=\"true\"] {\n    display: block !important;\n    visibility: visible !important;\n    transform: none !important;\n    animation: dsh-gg-light-pulse-fade 650ms ease-out 1 both !important;\n    animation-play-state: paused !important;\n    will-change: auto !important;\n  }\n  html:not([data-gg-page-hidden=\"true\"]):has(body.dsh-gg-active:not(.dsh-gg-paused) style[data-get-glass-active]) body.dsh-gg-active:not(.dsh-gg-paused) > #dsh-gg-run-cue.dsh-gg-run-cue[data-gg-animating=\"true\"] {\n    animation-play-state: running !important;\n    will-change: opacity !important;\n  }\n  html[data-gg-bar-style]:root[data-gg-cue-pulse=\"running\"] body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock)::after {\n    animation: none !important;\n    opacity: 0 !important;\n    will-change: auto !important;\n  }\n\n  .dsh-gg-toggle,\n  .dsh-gg-toggle-knob,\n  .dsh-gg-segment-btn,\n  .dsh-gg-reset-appearance,\n  .dsh-gg-test-cue,\n  .dsh-gg-chevron,\n  .dsh-gg-disclosure-summary,\n  .dsh-gg-palette {\n    transition: none;\n  }\n  .dsh-gg-toggle-knob {\n    transition: none;\n  }\n  .dsh-gg-reset-appearance:hover:not(:disabled),\n  .dsh-gg-test-cue:hover:not(:disabled),\n  .dsh-gg-reset-appearance:active:not(:disabled),\n  .dsh-gg-test-cue:active:not(:disabled) {\n    transform: none;\n  }\n  .dsh-gg-chevron {\n    transition: none;\n  }\n}\n@keyframes dsh-gg-light-pulse-fade {\n  0% { opacity: 0; }\n  22% { opacity: 1; }\n  100% { opacity: 0; }\n}\n\n/* --------------------------------------------------------------------------\n   13. M3.2 unified custom glass sliders and custom-accent editor.\n       Every controlled .dsh-gg-range (appearance, tuning, progress, cue,\n       cards) shares one WebKit/Blink + Gecko component. Native accent-color\n       is not used anywhere; fill width comes from runtime --gg-range-fill.\n       Dark: rich low-glare jewel accent1 -> accent2 over a recessed dark\n       trough. Light: airy accent2 -> accent3 pale/mid fill over a\n       recessed pewter trough with a darker tinted thumb hairline.\n   -------------------------------------------------------------------------- */\n\n.dsh-gg-card {\n  --dsh-gg-accent-light: var(--gg-accent-light, var(--gg-accent-3, #7DD3FC));\n  --dsh-gg-range-track-color: var(--gg-range-track, color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent));\n  --dsh-gg-range-track-border: var(--gg-range-track-border, var(--dsw-alias-border-l3));\n  --dsh-gg-range-track-shadow: var(--gg-range-track-shadow, inset 0 1px 2px rgba(0, 0, 0, 0.32));\n  --dsh-gg-range-from: var(--gg-range-fill-from, var(--dsh-gg-accent-strong));\n  --dsh-gg-range-to: var(--gg-range-fill-to, var(--dsh-gg-accent-light));\n  --dsh-gg-range-thumb-bg: var(--gg-range-thumb-bg, linear-gradient(145deg, #f8fafc, #d7e0eb));\n  --dsh-gg-range-thumb-border: var(--gg-range-thumb-border, var(--dsw-alias-border-l4));\n  --dsh-gg-range-thumb-shadow: var(--gg-range-thumb-shadow, 0 1px 3px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.92));\n  --dsh-gg-range-thumb-glow: var(--gg-range-thumb-hover-shadow, 0 0 0 3px rgba(var(--dsh-gg-accent-rgb), 0.22), 0 2px 8px -1px rgba(0, 0, 0, 0.48));\n}\n\n.dsh-gg-range {\n  /* Resolve the runtime's inline --gg-range-fill on the input itself so its\n     track/thumb pseudo-elements inherit the per-slider percentage. */\n  --dsh-gg-range-fill: var(--gg-range-fill, 50%);\n  box-sizing: border-box;\n  display: block;\n  width: 100%;\n  min-width: 0;\n  height: 24px;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 999px;\n  outline: none;\n  background: transparent !important;\n  color: inherit;\n  cursor: pointer;\n  touch-action: manipulation;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  appearance: none !important;\n}\n\n.dsh-gg-range:focus {\n  outline: none;\n}\n\n.dsh-gg-range:focus-visible {\n  outline: 2px solid var(--dsh-gg-accent-line);\n  outline-offset: 3px;\n  border-radius: 999px;\n}\n\n.dsh-gg-range:disabled {\n  cursor: default;\n}\n\n/* WebKit / Blink */\n.dsh-gg-range::-webkit-slider-runnable-track {\n  box-sizing: border-box;\n  width: 100%;\n  height: 6px;\n  border: 1px solid var(--dsh-gg-range-track-border);\n  border-radius: 999px;\n  background-color: var(--dsh-gg-range-track-color);\n  background-image: linear-gradient(90deg, var(--dsh-gg-range-from) 0%, var(--dsh-gg-range-to) 100%);\n  background-repeat: no-repeat;\n  background-position: 0 0;\n  background-size: var(--dsh-gg-range-fill) 100%;\n  box-shadow: var(--dsh-gg-range-track-shadow);\n  -webkit-appearance: none;\n  appearance: none;\n}\n\n.dsh-gg-range::-webkit-slider-thumb {\n  box-sizing: border-box;\n  display: block;\n  width: 16px;\n  height: 16px;\n  margin-top: -5px;\n  border: 1px solid var(--dsh-gg-range-thumb-border);\n  border-radius: 50%;\n  background: var(--dsh-gg-range-thumb-bg);\n  box-shadow: var(--dsh-gg-range-thumb-shadow);\n  cursor: grab;\n  -webkit-appearance: none;\n  appearance: none;\n}\n\n/* Gecko */\n.dsh-gg-range::-moz-range-track {\n  box-sizing: border-box;\n  width: 100%;\n  height: 6px;\n  border: 1px solid var(--dsh-gg-range-track-border);\n  border-radius: 999px;\n  background-color: var(--dsh-gg-range-track-color);\n  background-image: linear-gradient(90deg, var(--dsh-gg-range-from) 0%, var(--dsh-gg-range-to) 100%);\n  background-repeat: no-repeat;\n  background-position: 0 0;\n  background-size: var(--dsh-gg-range-fill) 100%;\n  box-shadow: var(--dsh-gg-range-track-shadow);\n}\n\n.dsh-gg-range::-moz-range-progress {\n  height: 0;\n  border: 0;\n  background: transparent !important;\n}\n\n.dsh-gg-range::-moz-range-thumb {\n  box-sizing: border-box;\n  width: 16px;\n  height: 16px;\n  border: 1px solid var(--dsh-gg-range-thumb-border);\n  border-radius: 50%;\n  background: var(--dsh-gg-range-thumb-bg);\n  box-shadow: var(--dsh-gg-range-thumb-shadow);\n  cursor: grab;\n  -moz-appearance: none;\n  appearance: none;\n}\n\n@media (hover: hover) {\n  .dsh-gg-range:not(:disabled):hover::-webkit-slider-runnable-track {\n    border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 42%, var(--dsh-gg-range-track-border));\n  }\n\n  .dsh-gg-range:not(:disabled):hover::-webkit-slider-thumb {\n    box-shadow: var(--dsh-gg-range-thumb-glow);\n  }\n\n  .dsh-gg-range:not(:disabled):hover::-moz-range-track {\n    border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 42%, var(--dsh-gg-range-track-border));\n  }\n\n  .dsh-gg-range:not(:disabled):hover::-moz-range-thumb {\n    box-shadow: var(--dsh-gg-range-thumb-glow);\n  }\n}\n\n.dsh-gg-range:not(:disabled):active::-webkit-slider-thumb {\n  cursor: grabbing;\n  box-shadow: var(--dsh-gg-range-thumb-glow);\n}\n\n.dsh-gg-range:not(:disabled):active::-moz-range-thumb {\n  cursor: grabbing;\n  box-shadow: var(--dsh-gg-range-thumb-glow);\n}\n\n.dsh-gg-range:focus-visible::-webkit-slider-thumb,\n.dsh-gg-range:focus-visible::-moz-range-thumb {\n  box-shadow: var(--dsh-gg-range-thumb-glow);\n}\n\n/* Custom accent: swatch button + editable hex field appear persistently under\n   the accent trigger only when runtime's accentPreset is custom. */\n.dsh-gg-accent-row {\n  flex-wrap: wrap;\n  row-gap: 8px;\n}\n\n.dsh-gg-accent-custom,\n.dsh-gg-accent-custom-row {\n  display: flex;\n  flex: 1 1 100%;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  min-width: 0;\n  padding: 2px 0 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n}\n\n.dsh-gg-accent-color {\n  /* M5: the native color input itself is the one large bevelled gem swatch.\n     Runtime paints its inline background-color live during picker drags;\n     native swatch chrome is transparent so that colour/bevel shows directly. */\n  box-sizing: border-box;\n  position: relative;\n  flex: none;\n  width: 54px;\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n  border: 1px solid var(--gg-accent-menu-border, var(--dsw-alias-border-l3));\n  border-radius: 12px;\n  outline: none;\n  background-color: var(--dsh-gg-accent-mid, #38BDF8);\n  background-image: linear-gradient(145deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.08) 34%, transparent 56%, rgba(0, 0, 0, 0.16) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim, 0.78) * 0.56)),\n    inset 0 -2px 5px rgba(8, 15, 28, 0.30),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.10),\n    0 5px 12px -7px rgba(var(--dsh-gg-accent-rgb), 0.76);\n  cursor: pointer;\n  transition:\n    border-color 0.18s ease,\n    transform 0.18s var(--ds-ease-in-out);\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  appearance: none !important;\n}\n\n.dsh-gg-accent-color::-webkit-color-swatch-wrapper {\n  padding: 0;\n  width: 100%;\n  height: 100%;\n}\n\n.dsh-gg-accent-color::-webkit-color-swatch {\n  border: 0;\n  border-radius: 0;\n  background: transparent !important;\n  box-shadow: none;\n}\n\n.dsh-gg-accent-color::-moz-color-swatch {\n  border: 0;\n  border-radius: 0;\n  background: transparent !important;\n}\n\n.dsh-gg-accent-hex {\n  box-sizing: border-box;\n  flex: none;\n  width: 108px;\n  height: 36px;\n  margin: 0;\n  padding: 0 11px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: 12px;\n  outline: none;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--ds-font-family-code, ui-monospace, \"Cascadia Code\", Consolas, monospace);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  line-height: 20px;\n  text-transform: lowercase;\n  transition:\n    border-color 0.18s ease,\n    background-color 0.18s ease;\n}\n\n.dsh-gg-accent-hex::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n  opacity: 1;\n}\n\n.dsh-gg-accent-hex[aria-invalid=\"true\"] {\n  border-color: var(--dsw-alias-state-error-primary, #BE123C);\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #BE123C) 10%, transparent);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-error-primary, #BE123C) 18%, transparent);\n}\n\n.dsh-gg-accent-color:focus-visible,\n.dsh-gg-accent-hex:focus-visible {\n  outline: 2px solid var(--dsh-gg-accent-line);\n  outline-offset: 2px;\n}\n\n.dsh-gg-accent-hex:focus:not([aria-invalid=\"true\"]) {\n  border-color: var(--dsh-gg-accent-line);\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n}\n\n.dsh-gg-accent-hex[aria-invalid=\"true\"]:focus-visible {\n  outline-color: var(--dsw-alias-state-error-primary, #BE123C);\n}\n\n.dsh-gg-accent-color:hover:not(:disabled) {\n  border-color: color-mix(in srgb, var(--dsh-gg-accent-line) 62%, var(--gg-accent-menu-border, transparent));\n  transform: translateY(-1px) scale(1.025);\n}\n\n.dsh-gg-accent-color:active:not(:disabled) {\n  transform: translateY(0) scale(0.975);\n}\n\n.dsh-gg-accent-hex:hover:not(:disabled):not([aria-invalid=\"true\"]) {\n  border-color: var(--dsw-alias-border-l4);\n}\n\n.dsh-gg-accent-hex-error,\n.dsh-gg-accent-error {\n  flex: 1 1 100%;\n  min-width: 0;\n  margin: 0;\n  padding: 0 2px;\n  color: var(--dsw-alias-state-error-primary, #BE123C);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 16px;\n  text-align: end;\n  overflow-wrap: anywhere;\n}\n\n.dsh-gg-accent-hex-error:empty,\n.dsh-gg-accent-error:empty {\n  display: none;\n}\n\n.dsh-gg-accent-color:disabled,\n.dsh-gg-accent-hex:disabled {\n  opacity: 0.46;\n  cursor: default;\n}\n\n/* --------------------------------------------------------------------------\n   14. Glass Tint Cast: Cool (default) and Neutral only.\n       Runtime writes html[data-gg-tint=\"cool|neutral\"]. Both casts share the\n       exact same material definitions and alpha tiers (--gg-alpha-struct /\n       --gg-alpha-strong, --gg-alpha-card, --gg-code-a). Only RGB differs:\n       Cool = blue-slate graphite or cool blue-grey silver; Neutral = exact\n       equal-channel greys with zero blue bias. These restored neutral-family\n       materials guard the reduced-transparency and legacy fallbacks; section\n       18 overrides only the tint RGB triples and their opaque equivalents.\n   -------------------------------------------------------------------------- */\n\n/* Dark · Neutral — lower-saturation charcoal and pewter, no blue cast. */\nhtml:is([data-gg-tint=\"neutral\"],[data-gg-tint=\"cool\"]) body[data-ds-dark-theme]:has(style[data-get-glass-active]) {\n  --gg-canvas: #09090a;\n  --gg-frame-base: #0a0a0b;\n  --gg-frame-still:\n    radial-gradient(ellipse 88% 78% at 84% 0%, rgba(226, 226, 228, 0.16), transparent 67%),\n    radial-gradient(ellipse 80% 76% at 4% 100%, rgba(156, 156, 160, 0.16), transparent 69%),\n    radial-gradient(ellipse 52% 62% at 46% 52%, rgba(184, 184, 188, 0.06), transparent 72%),\n    linear-gradient(132deg, #09090a 0%, #101012 28%, #19191c 54%, #0e0e10 78%, #1c1c1f 100%);\n  --gg-aurora:\n    radial-gradient(ellipse 46% 58% at 18% 29%, rgba(228, 228, 232, 0.36) 0%, rgba(184, 184, 190, 0.14) 36%, transparent 70%),\n    radial-gradient(ellipse 44% 54% at 80% 20%, rgba(246, 245, 243, 0.20) 0%, rgba(206, 206, 210, 0.08) 40%, transparent 70%),\n    radial-gradient(ellipse 44% 56% at 69% 84%, rgba(165, 165, 170, 0.28) 0%, rgba(132, 132, 137, 0.10) 38%, transparent 70%),\n    radial-gradient(ellipse 40% 50% at 17% 82%, rgba(120, 120, 124, 0.26) 0%, rgba(124, 124, 128, 0.10) 38%, transparent 70%),\n    radial-gradient(ellipse 34% 44% at 48% 52%, rgba(211, 211, 216, 0.10) 0%, rgba(197, 197, 202, 0.035) 42%, transparent 72%);\n  --gg-titlebar: linear-gradient(90deg, rgba(21, 21, 23, calc(var(--gg-alpha-struct) * 0.98)), rgba(38, 38, 41, calc(var(--gg-alpha-struct) * 0.94)) 48%, rgba(52, 52, 56, calc(var(--gg-alpha-struct) * 0.96)));\n  --gg-hairline: rgba(232, 232, 236, 0.15);\n  --gg-sidebar-bg: linear-gradient(155deg, rgba(73, 73, 77, calc(var(--gg-alpha-struct) * 1.0)), rgba(29, 29, 31, calc(var(--gg-alpha-struct) * 0.96)) 55%, rgba(49, 49, 53, calc(var(--gg-alpha-struct) * 1.0)));\n  --gg-glass-border: rgba(239, 239, 244, 0.32);\n  --gg-sidebar-seam: rgba(230, 232, 238, 0.34);\n  --gg-sidebar-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.38)),\n    inset 0 0 0 1px rgba(255, 255, 255, calc(var(--gg-rim) * 0.085)),\n    0 28px 68px -24px rgba(0, 0, 0, 0.74),\n    0 0 56px -28px rgba(198, 198, 205, 0.22);\n  --gg-accent-menu-bg: rgba(25, 25, 28, 0.988);\n  --gg-accent-menu-border: rgba(225, 226, 232, calc(var(--gg-rim) * 0.32));\n  --gg-header-bg: linear-gradient(180deg, rgba(19, 19, 21, calc(var(--gg-alpha-strong) * 0.99)), rgba(19, 19, 21, calc(var(--gg-alpha-strong) * 0.894)));\n  --gg-composer-fill: rgba(22, 22, 25, var(--gg-alpha-strong));\n  --gg-composer-backing: rgba(17, 17, 20, calc(var(--gg-alpha-strong) * 0.90));\n  --gg-composer-rim: linear-gradient(135deg, rgba(228, 229, 233, 0.72) 0%, rgba(160, 161, 168, 0.40) 24%, rgba(99, 100, 107, 0.46) 48%, rgba(205, 206, 213, 0.58) 72%, rgba(122, 123, 131, 0.42) 100%);\n  --gg-composer-shadow:\n    0 26px 76px -18px rgba(0, 0, 0, 0.76),\n    0 0 54px -24px rgba(211, 211, 218, 0.30),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.308));\n  --gg-chip-bg: rgba(245, 245, 248, 0.075);\n  --gg-chip-bg-hover: rgba(245, 245, 248, 0.14);\n  --gg-chip-border: rgba(245, 245, 248, 0.20);\n  --gg-icon-accent: #e2e2e6;\n  --gg-panel-bg: linear-gradient(148deg, rgba(40, 40, 44, calc(var(--gg-alpha-strong) * 1.01)), rgba(21, 21, 24, calc(var(--gg-alpha-strong) * 0.98)));\n  --gg-panel-border: rgba(232, 232, 238, 0.26);\n  --gg-panel-shadow:\n    0 46px 116px -28px rgba(0, 0, 0, 0.82),\n    0 0 0 1px rgba(255, 255, 255, calc(var(--gg-rim) * 0.115)),\n    0 0 84px -36px rgba(211, 211, 218, 0.24);\n  --gg-dialog-bg: rgba(22, 22, 26, var(--gg-alpha-strong));\n  --gg-dialog-shadow:\n    0 42px 106px -24px rgba(0, 0, 0, 0.82),\n    0 0 0 1px rgba(240, 240, 244, calc(var(--gg-rim) * 0.256)),\n    0 0 78px -34px rgba(211, 211, 218, 0.26);\n  --gg-user-bubble-bg: linear-gradient(135deg, rgba(66, 66, 71, calc(var(--gg-alpha-struct) * 0.98)), rgba(35, 35, 38, calc(var(--gg-alpha-struct) * 0.92)) 54%, rgba(50, 50, 55, calc(var(--gg-alpha-struct) * 0.96)));\n  --gg-user-bubble-border: rgba(242, 242, 246, 0.32);\n  --gg-assistant-bg: linear-gradient(145deg, rgba(55, 55, 60, calc(var(--gg-alpha-struct) * 0.98)), rgba(29, 29, 32, calc(var(--gg-alpha-struct) * 0.90)) 54%, rgba(41, 41, 45, calc(var(--gg-alpha-struct) * 0.95)));\n  --gg-assistant-border: rgba(238, 238, 244, 0.22);\n  --gg-pane-bg: rgba(16, 16, 19, calc(var(--gg-alpha-struct) * 0.98));\n  --gg-pane-border: rgba(228, 228, 234, calc(var(--gg-rim) * 0.18));\n  --gg-pane-inset: rgba(255, 255, 255, calc(var(--gg-rim) * 0.22));\n  --gg-code-bg: rgba(11, 11, 14, var(--gg-code-a));\n  --gg-code-header: rgba(43, 43, 47, var(--gg-code-head-a));\n  --gg-code-border: rgba(229, 230, 235, calc(var(--gg-rim) * 0.20));\n  --gg-code-inline: rgba(214, 216, 224, calc(var(--gg-code-a) * 0.12));\n  --gg-card-flat: rgba(35, 35, 39, calc(var(--gg-alpha-struct) * 0.96));\n  --gg-card-glass-bg: linear-gradient(148deg, rgba(66, 66, 71, calc(var(--gg-alpha-card) * 0.98)), rgba(29, 29, 32, calc(var(--gg-alpha-card) * 0.90)) 56%, rgba(44, 44, 49, calc(var(--gg-alpha-card) * 0.94)));\n  --gg-card-glass-hover: linear-gradient(148deg, rgba(85, 85, 91, calc(var(--gg-alpha-card) * 1.0)), rgba(45, 45, 50, calc(var(--gg-alpha-card) * 0.93)) 56%, rgba(62, 62, 67, calc(var(--gg-alpha-card) * 0.96)));\n  --gg-card-glass-header: rgba(78, 78, 84, calc(var(--gg-alpha-struct) * 0.96));\n  --gg-card-glass-border: rgba(231, 232, 238, calc(var(--gg-rim) * 0.22));\n  --gg-card-glass-inset: rgba(255, 255, 255, calc(var(--gg-rim) * 0.22));\n  --gg-scroll-thumb: rgba(214, 214, 220, 0.26);\n  --gg-range-track: rgba(11, 11, 14, 0.86);\n  --gg-range-track-border: rgba(226, 226, 232, calc(var(--gg-rim) * 0.18));\n  --gg-range-thumb-bg: linear-gradient(145deg, #f7f7f9 0%, #d9d9de 58%, #c0c0c8 100%);\n  --gg-range-thumb-border: color-mix(in srgb, var(--gg-accent-mid) 44%, #17171a);\n}\n\n/* Light · Neutral — desaturated darker brushed silver (M4.1 OLED rebalance).\n   Frame, aurora, cards, composer and popovers derive from these fixed\n   neutral palette constants at their permanent 50% midpoint. No large fill\n   above #CBD3DC. */\nhtml:is([data-gg-tint=\"neutral\"],[data-gg-tint=\"cool\"]) body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) {\n  --gg-silver-mist: #BDC4CA;\n  --gg-silver-pewter: #879197;\n  --gg-silver-shell: color-mix(in srgb, #B0B8BF, #77828A 50%);\n  --gg-silver-header: color-mix(in srgb, #B9C1C8, #9AA5AD 50%);\n  --gg-silver-card: color-mix(in srgb, #C0C6CC, #B2B9C0 50%);\n  --gg-silver-code: color-mix(in srgb, #A9B1B8, #858F96 50%);\n  --gg-silver-code-head: color-mix(in srgb, var(--gg-silver-code) 82%, #696E76);\n  --gg-accent-menu-bg: #BEC4CA;\n  --gg-hairline: rgba(64, 66, 70, 0.18);\n  --gg-sidebar-seam: rgba(64, 66, 70, 0.30);\n  --gg-composer-rim: linear-gradient(135deg, rgba(232, 233, 235, 0.82) 0%, rgba(170, 174, 180, 0.66) 24%, rgba(105, 110, 118, 0.56) 48%, rgba(217, 221, 226, 0.72) 72%, rgba(133, 139, 147, 0.58) 100%);\n  --gg-code-border: rgba(64, 66, 70, calc(var(--gg-rim) * 0.26));\n  --gg-progress-track: rgba(35, 42, 50, 0.28);\n  --gg-progress-border: rgba(32, 39, 48, 0.46);\n  --gg-range-track: rgba(30, 34, 40, 0.28);\n  --gg-range-track-border: rgba(42, 48, 56, 0.38);\n  --gg-table-border: rgba(64, 66, 70, 0.20);\n  --gg-table-divider: rgba(64, 66, 70, 0.14);\n  --gg-scroll-thumb: rgba(82, 86, 92, 0.30);\n  --gg-backdrop-tint-rgb: 30, 32, 36;\n  --gg-send-bg: linear-gradient(145deg, #45494e 0%, #2a2d31 55%, #17191c 100%);\n  --gg-icon-accent: #22272d;\n}\n\n/* Opaque reduced-transparency surfaces are generated from the same Cool /\n   Neutral tint RGB ramp in section 18; no third cast exists. */\n\n/* Inline code fragments follow the same dedicated Code & Diff Opacity axis\n   as fenced blocks, diff panes and tool code cards. */\nbody.dsh-gg-active :is(.GRA1Wq_markdown, .timeline-markdown) :not(pre) > code {\n  background-color: var(--gg-code-inline) !important;\n}\n\n/* Reduced motion: all M6 optical overlays are removed (static semantic glass\n   fills remain), and control transitions are disabled. */\n@media (prefers-reduced-motion: reduce) {\n  body.dsh-gg-active .timeline-progress::before,\n  body.dsh-gg-active .timeline-progress > span::before,\n  body.dsh-gg-active .timeline-progress > span::after,\n  body.dsh-gg-active .timeline-progress > [data-part]::before,\n  body.dsh-gg-active .timeline-progress > [data-part]::after {\n    animation: none !important;\n    opacity: 0 !important;\n    will-change: auto !important;\n  }\n\n  .dsh-gg-accent-color,\n  .dsh-gg-accent-hex {\n    transition: none;\n  }\n\n  .dsh-gg-accent-color:hover:not(:disabled) {\n    transform: none;\n  }\n}\n\n@media (max-width: 430px) {\n  .dsh-gg-slider-row {\n    grid-template-columns: 104px minmax(0, 1fr) 44px;\n    gap: 8px;\n  }\n\n  .dsh-gg-range-scale {\n    margin: 0 52px 0 112px;\n  }\n\n  .dsh-gg-accent-custom,\n  .dsh-gg-accent-custom-row {\n    justify-content: flex-start;\n  }\n\n  .dsh-gg-accent-hex-error,\n  .dsh-gg-accent-error {\n    text-align: start;\n  }\n}\n\n/* M6: understated reset footer below all five accordions, right-aligned with\n   a quiet divider. The control is secondary text until hovered/focused. */\n.dsh-gg-footer {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  box-sizing: border-box;\n  width: 100%;\n  margin-top: 12px;\n  padding-top: 10px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n\n.dsh-gg-footer > .dsh-gg-reset-appearance {\n  height: 28px;\n  padding: 0 10px;\n  border-color: transparent;\n  background: transparent;\n  box-shadow: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11.5px;\n  font-weight: 500;\n}\n\n@media (hover: hover) {\n  .dsh-gg-footer > .dsh-gg-reset-appearance:hover:not(:disabled) {\n    border-color: var(--dsw-alias-border-l2);\n    background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);\n    color: var(--dsw-alias-label-primary);\n    transform: none;\n  }\n}\n\n.dsh-gg-footer > .dsh-gg-reset-appearance:active:not(:disabled) {\n  transform: none;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);\n}\n\n/* --------------------------------------------------------------------------\n   17. Milestone 4: three-tier material language, borderless chrome, command\n       island, enhanced chat/tool traces, tactile sidebar and Tier-3 popovers.\n       No new keyframes: existing motion at-rules remain unchanged.\n       No filters, backdrop sampling, animated shadows or layout-gutting rules.\n   -------------------------------------------------------------------------- */\n\n/* ---- 17a. Depth tiers ----------------------------------------------------\n   Tier 1 WELL: recessed optical glass with an inset top shade, a soft bottom\n   lip highlight and a 1px lower body line. Applied to tracks, wells and\n   slim inputs (the progress and slider wells above already carry their own\n   tuned version of these shadows).\n   Tier 2 BASE: the everyday pane/card glass already defined in sections 1-14.\n   Tier 3 RAISED: floating composer/dock/menus get an ambient accent bloom,\n   deep penumbra, crisp upper rim and a bottom bevel lip. Shadows are static. */\nbody[data-ds-dark-theme]:has(style[data-get-glass-active]) {\n  --gg-depth-well-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.78),\n    inset 0 -1px 0 rgba(255, 255, 255, 0.075),\n    0 1px 0 rgba(255, 255, 255, 0.05);\n  --gg-depth-well-lip: rgba(255, 255, 255, 0.075);\n  --gg-depth-base-shadow:\n    0 10px 26px -22px rgba(0, 0, 0, 0.76),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.18)),\n    inset 0 -1px 0 rgba(0, 0, 0, 0.20);\n  --gg-depth-raised-shadow:\n    0 30px 76px -26px rgba(0, 0, 0, 0.86),\n    0 0 46px -30px rgba(var(--gg-a-rgb), 0.32),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.34)),\n    inset 0 -1px 0 rgba(0, 0, 0, 0.30);\n  --gg-code-header-solid: #1e2733;\n  --gg-code-header-ink: #f1f5f9;\n  --gg-diff-add-bg: rgba(16, 143, 110, 0.26);\n  --gg-diff-add-gutter: rgba(16, 143, 110, 0.34);\n  --gg-diff-add-marker: #5eead4;\n  --gg-diff-del-bg: rgba(203, 55, 82, 0.24);\n  --gg-diff-del-gutter: rgba(203, 55, 82, 0.32);\n  --gg-diff-del-marker: #fda4af;\n  --gg-telemetry-bg: rgba(12, 18, 27, 0.72);\n  --gg-telemetry-border: rgba(226, 238, 250, calc(var(--gg-rim) * 0.18));\n  --gg-tool-rail: rgba(var(--gg-a-rgb), 0.72);\n  --gg-tool-chip-bg: rgba(var(--gg-a-rgb), 0.12);\n  --gg-tool-chip-border: rgba(var(--gg-a-rgb), 0.30);\n}\n\nbody:not([data-ds-dark-theme]):has(style[data-get-glass-active]) {\n  --gg-depth-well-shadow:\n    inset 0 1px 2px rgba(20, 29, 42, 0.24),\n    inset 0 -1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.56)),\n    0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.86));\n  --gg-depth-well-lip: rgba(255, 255, 255, calc(var(--gg-rim) * 0.56));\n  --gg-depth-base-shadow:\n    0 12px 28px -22px rgba(31, 45, 62, 0.36),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.78)),\n    inset 0 -1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.24));\n  --gg-depth-raised-shadow:\n    0 34px 84px -26px rgba(24, 38, 57, 0.48),\n    0 0 46px -28px rgba(var(--gg-a-rgb), 0.34),\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 1.12)),\n    inset 0 -1px 0 rgba(51, 65, 85, 0.14);\n  --gg-code-header-solid: var(--gg-silver-code-head);\n  --gg-code-header-ink: #050912;\n  --gg-diff-add-bg: rgba(15, 118, 110, 0.24);\n  --gg-diff-add-gutter: rgba(15, 118, 110, 0.22);\n  --gg-diff-add-marker: #0f766e;\n  --gg-diff-add-ink: #04201c;\n  --gg-diff-del-bg: rgba(190, 18, 60, 0.22);\n  --gg-diff-del-gutter: rgba(190, 18, 60, 0.16);\n  --gg-diff-del-marker: #be123c;\n  --gg-diff-del-ink: #340814;\n  --gg-telemetry-bg: rgba(220, 228, 238, 0.72);\n  --gg-telemetry-border: rgba(51, 65, 85, 0.18);\n  --gg-tool-rail: rgba(var(--gg-a-rgb), 0.76);\n  --gg-tool-chip-bg: rgba(var(--gg-a-rgb), 0.12);\n  --gg-tool-chip-border: rgba(var(--gg-a-rgb), 0.28);\n}\n\nhtml[data-gg-tint=\"neutral\"] body[data-ds-dark-theme]:has(style[data-get-glass-active]) {\n  --gg-code-header-solid: #303136;\n  --gg-telemetry-bg: rgba(20, 21, 24, 0.74);\n}\n\n/* Tier 1 wells: slim fields and selectors read recessed with a bottom lip. */\nbody.dsh-gg-active :is(.dsh-gg-url-input) {\n  box-shadow: var(--gg-depth-well-shadow);\n}\n\nbody.dsh-gg-active :is(.AhNOcG_block, .twcAya_card, .YktDMq_block, .x0dOuG_block, .VIGPSq_block, .CZiK_q_block, .x5c08G_root) {\n  box-shadow: var(--gg-depth-base-shadow), inset 0 1px 0 var(--gg-code-inset);\n}\n\n/* Tier 3 raised floating materials: ambient bloom + upper rim + lower lip. */\nbody.dsh-gg-active :is(.AnXs9G_panel, .YND1Ca_dialog) {\n  box-shadow: var(--gg-depth-raised-shadow) !important;\n}\n\n/* ---- 17b. Borderless resting top-chrome controls -------------------------\n   Sidebar toggle, header utility/action icons and right-dock header icons\n   are transparent, borderless and shadowless\n   at rest in every normal mode/palette. Hover gets a soft neutral wash; the\n   open/pressed control gets a restrained glass fill. Native Windows caption\n   buttons and the native Application/Edit menu are OS-drawn, not DOM. */\nbody.dsh-gg-active :is(\n  .wtg9ga_toggle,\n  .an3WzG_headerUtilities button,\n  .an3WzG_headerActions button,\n  .an3WzG_headerCorner button,\n  .an3WzG_viewsMore,\n  .acoR2W_panel .qBtc6G_tabHostHeader button:not(.qBtc6G_tab),\n  .acoR2W_panel .qBtc6G_tabHostHeader .qBtc6G_iconButton,\n  .acoR2W_panel .qBtc6G_tabHostHeader [role=\"button\"]\n) {\n  border-color: transparent !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active :is(\n    .wtg9ga_toggle,\n    .an3WzG_headerUtilities button,\n    .an3WzG_headerActions button,\n    .an3WzG_headerCorner button,\n    .an3WzG_viewsMore,\n    .acoR2W_panel .qBtc6G_tabHostHeader button:not(.qBtc6G_tab),\n    .acoR2W_panel .qBtc6G_tabHostHeader .qBtc6G_iconButton,\n    .acoR2W_panel .qBtc6G_tabHostHeader [role=\"button\"]\n  ):hover:not(:disabled) {\n    border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent) !important;\n    background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent) !important;\n    box-shadow: none !important;\n    color: var(--dsw-alias-label-primary);\n  }\n}\n\nbody.dsh-gg-active :is(\n  .wtg9ga_toggle,\n  .an3WzG_headerUtilities button,\n  .an3WzG_headerActions button,\n  .an3WzG_headerCorner button,\n  .an3WzG_viewsMore,\n  .acoR2W_panel .qBtc6G_tabHostHeader button:not(.qBtc6G_tab),\n  .acoR2W_panel .qBtc6G_tabHostHeader .qBtc6G_iconButton,\n  .acoR2W_panel .qBtc6G_tabHostHeader [role=\"button\"]\n):is([aria-expanded=\"true\"], [aria-pressed=\"true\"], [aria-checked=\"true\"], :active) {\n  border-color: color-mix(in srgb, var(--gg-accent-line) 30%, transparent) !important;\n  background: color-mix(in srgb, var(--gg-accent-mid) 11%, transparent) !important;\n  box-shadow: none !important;\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ---- 17c. Unified Command Island (default on) ---------------------------\n   Runtime html[data-gg-command-island=\"on\"] merges the milestone dock above\n   the composer into ONE painted glass slab, not two adjacent translucent\n   cards. The composer card's ::after paints one uninterrupted sheen, fill\n   and backing from the top of the dock to the bottom of the composer; its\n   ::before draws one continuous masked hairline rim around that same slab.\n   Both host children become transparent and shadow-free inside the island.\n\n   Why the paint lives on one pseudo-element: the dock and composer each had\n   their own padding-box-clipped fill behind a transparent 1 px border plus\n   a sheen gradient restarted at each box's top-left. Negative margin covered\n   only one physical pixel. When the composer was not focused (and its accent\n   focus glow was absent), the joint exposed a hairline of the transcript and\n   an abrupt sheen discontinuity. A single background and rim anchored to the\n   card removes both the transparent band and the double gradient phase.\n\n   Geometry contract: host dock-bar height is 36px border-box, with its\n   -1px bottom margin tucked into the composer. The card's padding-box top is\n   therefore 36px below the island's outer top. Pseudo inset coordinates are\n   relative to that padding box, so top:-36px reaches the dock's outer top\n   and left/right/bottom:-1px reach the card's outer border edge.\n   Telemetry below the composer stays outside the slab and keeps its pill. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) {\n  --dsh-composer-stack-gap: 0px;\n  --gg-island-dock-height: 36px;\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active :is(.GRgSLq_root, .an3WzG_composerSeat, .an3WzG_composerStack):has(.timeline-dock) {\n  --gg-island-radius: var(--dsw-radius-panel, 18px);\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .timeline-dock {\n  position: relative;\n  z-index: 2;\n  box-sizing: border-box;\n  width: calc(100% - 2 * var(--dsh-composer-side-clearance)) !important;\n  max-width: var(--dsh-composer-card-max-width) !important;\n  margin-inline: auto !important;\n}\n\n/* The dock keeps only its layout, title and controls. Its glass is now the\n   card ::after slab painted underneath this transparent top section. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .timeline-dock-bar {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin: 0 0 -1px !important;\n  padding: 4px 7px 4px 14px !important;\n  border-radius: var(--gg-island-radius, 18px) var(--gg-island-radius, 18px) 0 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .timeline-dock-bar::before {\n  content: none !important;\n  display: none !important;\n  background: none !important;\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) .GRgSLq_card {\n  position: relative !important;\n  isolation: isolate;\n  border-radius: 0 0 var(--gg-island-radius, var(--dsw-radius-panel, 18px)) var(--gg-island-radius, var(--dsw-radius-panel, 18px)) !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\n/* One continuous glass paint for the whole merged dock + composer slab. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) .GRgSLq_card::after {\n  content: \"\" !important;\n  position: absolute !important;\n  z-index: -1 !important;\n  top: calc(-1 * var(--gg-island-dock-height, 36px)) !important;\n  right: -1px !important;\n  bottom: -1px !important;\n  left: -1px !important;\n  box-sizing: border-box !important;\n  border-radius: var(--gg-island-radius, 18px) !important;\n  pointer-events: none !important;\n  background:\n    var(--gg-composer-sheen) padding-box,\n    linear-gradient(var(--gg-composer-fill), var(--gg-composer-fill)) padding-box,\n    var(--gg-composer-backing) padding-box !important;\n  box-shadow: var(--gg-composer-shadow) !important;\n}\n\n/* The existing masked card rim is expanded to trace the whole island. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) .GRgSLq_card::before {\n  inset: calc(-1 * var(--gg-island-dock-height, 36px)) -1px -1px !important;\n  border-radius: var(--gg-island-radius, 18px) !important;\n  background: var(--gg-composer-rim) !important;\n}\n\n/* Focus now lights the complete merged slab, including the dock, without\n   ever drawing a second outline or filling the joint differently. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) .GRgSLq_card:focus-within::after {\n  box-shadow: var(--gg-composer-shadow-focus) !important;\n}\n\n@media (prefers-reduced-transparency: reduce) {\n  html[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) .GRgSLq_card::after {\n    background: var(--gg-composer-solid) !important;\n  }\n}\n\n/* Tactile composer controls inside the island: pressed-glass add button,\n   raised convex send pebble, soft press travel. No shadow transitions. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_add {\n  border-color: var(--gg-chip-border) !important;\n  background:\n    linear-gradient(145deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.12)), transparent 58%),\n    var(--gg-chip-bg) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.36)),\n    inset 0 -1px 0 rgba(0, 0, 0, 0.14) !important;\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_add:active:not(:disabled) {\n  transform: translateY(1px) scale(0.96);\n  box-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.24),\n    inset 0 -1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.16)) !important;\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_primary {\n  box-shadow:\n    var(--gg-send-shadow),\n    inset 0 -1px 2px rgba(0, 0, 0, 0.26);\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_primary:active:not(:disabled) {\n  transform: translateY(1px) scale(0.94);\n}\n\n/* Telemetry micro-pill below the island: tiny raised glass capsule carrying\n   token / cache / context readings without competing with the composer. */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_root > .GRgSLq_dock:not(:empty) {\n  align-self: center;\n  box-sizing: border-box;\n  width: auto;\n  max-width: calc(100% - 16px);\n  min-height: 22px;\n  margin-top: 6px;\n  padding: 1px 8px;\n  gap: 2px;\n  border: 1px solid var(--gg-telemetry-border, var(--gg-glass-row));\n  border-radius: 999px;\n  background: var(--gg-telemetry-bg, var(--gg-chip-bg));\n  box-shadow:\n    inset 0 1px 0 var(--gg-depth-well-lip, rgba(255, 255, 255, 0.10)),\n    0 6px 14px -12px rgba(0, 0, 0, 0.56);\n  color: var(--dsw-alias-label-secondary);\n  line-height: 18px;\n}\n\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_root > .GRgSLq_dock:not(:empty) :is(.hNGZaa_pill, .BI5uFG_trigger, .A6Bq1a_trigger) {\n  padding-top: 0;\n  padding-bottom: 0;\n  line-height: 18px;\n}\n\n/* ---- 17d. Enhanced Chat & Tool Traces (default on) ----------------------\n   User prompts become accent-tinted frosted cards with a crisp luminous rim;\n   tool rows gain an accent rail and tactile label chips; code and diff\n   headers turn opaque/sticky when scrolling; diffs use smoked emerald and\n   smoked crimson glass in both palettes. */\nbody.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n  background:\n    linear-gradient(145deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.16)), transparent 42%),\n    linear-gradient(135deg,\n      color-mix(in srgb, var(--gg-accent-mid) 20%, var(--gg-composer-fill)),\n      color-mix(in srgb, var(--gg-accent-mid) 9%, var(--gg-composer-fill)) 56%,\n      color-mix(in srgb, var(--gg-accent-light) 13%, var(--gg-composer-fill))) !important;\n  border: 1px solid rgba(var(--gg-a-rgb), 0.54) !important;\n  border-radius: 22px !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.54)),\n    inset 0 -1px 0 rgba(var(--gg-a-rgb), 0.16),\n    0 16px 40px -20px rgba(var(--gg-a-rgb), 0.46),\n    0 0 0 1px rgba(var(--gg-a-rgb), 0.10) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\nbody.dsh-gg-active .hKdVjq_root {\n  position: relative;\n}\n\nbody.dsh-gg-active .hKdVjq_row {\n  border-radius: 10px;\n  box-shadow: inset 2px 0 0 transparent;\n  transition:\n    background-color 0.16s ease,\n    color 0.16s ease;\n}\n\n@media (hover: hover) {\n  body.dsh-gg-active .hKdVjq_row:hover {\n    background: color-mix(in srgb, var(--gg-accent-mid) 9%, transparent);\n    box-shadow: inset 2px 0 0 var(--gg-tool-rail, rgba(var(--gg-a-rgb), 0.72));\n  }\n}\n\nbody.dsh-gg-active .hKdVjq_row[aria-expanded=\"true\"],\nbody.dsh-gg-active .hKdVjq_root:focus-within > .hKdVjq_row {\n  background: color-mix(in srgb, var(--gg-accent-mid) 10%, transparent);\n  box-shadow: inset 2px 0 0 var(--gg-tool-rail, rgba(var(--gg-a-rgb), 0.72));\n}\n\nbody.dsh-gg-active .hKdVjq_ioCard {\n  border-color: var(--gg-code-border) !important;\n  background: var(--gg-code-bg) !important;\n  box-shadow:\n    var(--gg-depth-base-shadow),\n    inset 2px 0 0 rgba(var(--gg-a-rgb), 0.48) !important;\n}\n\nbody.dsh-gg-active .hKdVjq_ioLabel {\n  position: sticky;\n  top: 0;\n  align-self: start;\n  box-sizing: border-box;\n  padding: 1px 6px;\n  border: 1px solid var(--gg-tool-chip-border, rgba(var(--gg-a-rgb), 0.30));\n  border-radius: 6px;\n  background: var(--gg-tool-chip-bg, rgba(var(--gg-a-rgb), 0.12));\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  line-height: 16px;\n}\n\nbody.dsh-gg-active .hKdVjq_ioDivider {\n  border-color: var(--gg-code-border);\n}\n\nbody.dsh-gg-active .hKdVjq_fileLink {\n  border-radius: 5px;\n  color: var(--dsw-alias-label-primary);\n  text-decoration-color: rgba(var(--gg-a-rgb), 0.58);\n}\n\n/* Sticky, fully opaque headers for code, terminal and diff cards. */\nbody.dsh-gg-active .AhNOcG_bannerWrap {\n  z-index: 8;\n  background-color: var(--gg-code-header-solid, var(--gg-code-header)) !important;\n}\n\nbody.dsh-gg-active :is(.AhNOcG_banner, .twcAya_header, .YktDMq_header, ._0cITKW_header) {\n  position: sticky !important;\n  top: 0;\n  z-index: 7;\n  background: var(--gg-code-header-solid, var(--gg-code-header)) !important;\n  color: var(--gg-code-header-ink, var(--dsw-alias-label-primary)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.16)),\n    0 1px 0 rgba(0, 0, 0, 0.14);\n}\n\nbody.dsh-gg-active :is(.twcAya_card, .YktDMq_block) {\n  overflow: clip;\n}\n\n/* Smoked emerald / crimson diff glass, both palettes. */\nbody.dsh-gg-active :is(._0cITKW_add, .VIGPSq_add) {\n  --diff-gutter-fill: var(--gg-diff-add-gutter);\n  --diff-marker: var(--gg-diff-add-marker);\n  background: var(--gg-diff-add-bg) !important;\n  box-shadow: inset 2px 0 0 color-mix(in srgb, var(--gg-diff-add-marker) 62%, transparent);\n}\n\nbody.dsh-gg-active :is(._0cITKW_del, .VIGPSq_del) {\n  --diff-gutter-fill: var(--gg-diff-del-gutter);\n  --diff-marker: var(--gg-diff-del-marker);\n  background: var(--gg-diff-del-bg) !important;\n  box-shadow: inset 2px 0 0 color-mix(in srgb, var(--gg-diff-del-marker) 62%, transparent);\n}\n\nbody.dsh-gg-active ._0cITKW_add ._0cITKW_number {\n  background-color: var(--diff-gutter-fill) !important;\n  color: var(--gg-diff-add-ink, var(--diff-marker)) !important;\n}\nbody.dsh-gg-active ._0cITKW_del ._0cITKW_number {\n  background-color: var(--diff-gutter-fill) !important;\n  color: var(--gg-diff-del-ink, var(--diff-marker)) !important;\n}\n\nbody.dsh-gg-active .VIGPSq_add,\nbody.dsh-gg-active .VIGPSq_del {\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ---- 17e. Tactile sidebar and Tier-3 popovers --------------------------- */\nbody.dsh-gg-active .wtg9ga_newSession {\n  box-shadow:\n    var(--gg-cta-shadow),\n    inset 0 -1px 0 rgba(0, 0, 0, 0.14);\n}\n\nbody.dsh-gg-active .wtg9ga_newSession:active:not(:disabled) {\n  transform: translateY(1px) scale(0.985);\n}\n\nbody.dsh-gg-active :is(.wtg9ga_panelEntryActive, .wnFoaW_sessionRow.wnFoaW_selected) {\n  border-radius: 11px;\n  background:\n    linear-gradient(90deg,\n      color-mix(in srgb, var(--gg-accent-mid) 15%, transparent) 0%,\n      color-mix(in srgb, var(--gg-accent-mid) 6%, transparent) 68%,\n      transparent 100%) !important;\n  box-shadow:\n    inset 2.5px 0 0 var(--gg-accent-line, var(--gg-accent)),\n    inset 0 1px 0 var(--gg-pane-inset),\n    inset 0 -1px 0 rgba(0, 0, 0, 0.12),\n    0 8px 20px -14px var(--gg-row-glow) !important;\n}\n\nbody.dsh-gg-active :is(.wtg9ga_panelEntryActive, .wnFoaW_sessionRow.wnFoaW_selected) :is(.wnFoaW_title, .wtg9ga_panelTitle) {\n  color: var(--dsw-alias-label-primary);\n  text-shadow: 0 0 16px var(--gg-heading-glow);\n}\n\n/* Glass Tier 3: menus/submenus, hover cards, toasts and tooltips use the\n   raised smoked/silver material with a crisp ambient rim. Host geometry,\n   z-index and positioning stay owned by the primitives. */\nbody.dsh-gg-active :is(\n  .i9XceG_submenu,\n  ._4xPJAW_material,\n  ._4xPJAW_surface\n) {\n  border: 1px solid var(--gg-panel-border);\n  border-radius: 14px;\n  background: var(--gg-panel-bg) !important;\n  box-shadow: var(--gg-depth-raised-shadow, var(--gg-dialog-shadow)) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .i9XceG_item:is(:hover, :focus-visible, .i9XceG_selected) {\n  background: color-mix(in srgb, var(--gg-accent-mid) 12%, transparent) !important;\n}\n\nbody.dsh-gg-active :is(.KGxpjW_card, .IeL-4W_toast) {\n  border: 1px solid var(--gg-panel-border);\n  background: var(--gg-panel-bg) !important;\n  box-shadow: var(--gg-depth-raised-shadow, var(--gg-dialog-shadow)) !important;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody.dsh-gg-active .IeL-4W_toast {\n  border-radius: 14px;\n}\n\nbody.dsh-gg-active .eHXGia_bubble {\n  border: 1px solid var(--gg-panel-border);\n  border-radius: 10px;\n  background: var(--gg-panel-bg) !important;\n  box-shadow: var(--gg-depth-raised-shadow, var(--gg-dialog-shadow)) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\nbody.dsh-gg-active .eHXGia_bubble :is(.eHXGia_label, .eHXGia_tooltip-in) {\n  color: inherit !important;\n}\n\n/* M5: every settings group (Background Image, Glass Tuning, Progress Bars,\n   Cards & Surface, Run Cues) uses the same disclosure component. Optional\n   subtle status hint sits between the title and the rotating chevron. */\n.dsh-gg-acc-hint {\n  flex: 0 1 auto;\n  min-width: 0;\n  max-width: 46%;\n  margin-left: auto;\n  overflow: hidden;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: inherit;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  font-weight: 400;\n  letter-spacing: 0;\n  line-height: 16px;\n  text-align: end;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body.dsh-gg-active .hKdVjq_row {\n    transition: none;\n  }\n}\n\n/* ---- v2.0.2 final accessibility winners -------------------------------\n   These blocks are deliberately last: they must beat every component\n   override above, including Enhanced Chat and page-pane backgrounds. */\nbody.dsh-gg-active .dsh-gg-backdrop-recovery {\n  display: flex;\n  gap: 8px;\n  margin-top: 8px;\n}\nbody.dsh-gg-active :is(button, input, select, textarea, summary, a, [tabindex]):focus-visible {\n  outline-color: var(--gg-accent-focus, var(--gg-accent-light)) !important;\n}\nbody:not([data-ds-dark-theme]).dsh-gg-active {\n  --gg-status-done-ink: var(--gg-accent-ink, var(--gg-progress-done-fill));\n  --gg-status-paused-ink: #6f3404;\n  --gg-status-error-ink: #8a0f32;\n}\nbody.dsh-gg-active .timeline-playback:not([data-action=\"pause\"]) {\n  color: var(--gg-status-done-ink, var(--gg-progress-done-fill)) !important;\n}\nbody.dsh-gg-active :is(.timeline-playback[data-action=\"pause\"], .timeline-task-action[data-action=\"pause\"] svg) {\n  color: var(--gg-status-paused-ink, var(--gg-status-paused)) !important;\n}\n\n@media (prefers-reduced-transparency: reduce) {\n  body.dsh-gg-active .an3WzG_root,\n  body.dsh-gg-active .an3WzG_root.an3WzG_root {\n    background: var(--gg-canvas) !important;\n  }\n  body.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n    background: var(--gg-bubble-solid) !important;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body.dsh-gg-active *,\n  body.dsh-gg-active *::before,\n  body.dsh-gg-active *::after {\n    transition-duration: 0.001ms !important;\n    transition-delay: 0ms !important;\n    animation-duration: 0.001ms !important;\n    animation-delay: 0ms !important;\n    animation-iteration-count: 1 !important;\n    scroll-behavior: auto !important;\n  }\n  body.dsh-gg-active :is(button, .GRgSLq_add, .GRgSLq_primary, .dsh-gg-toggle, .dsh-gg-segment-btn, .wtg9ga_newSession):active {\n    transform: none !important;\n  }\n  body.dsh-gg-active .timeline-progress::before,\n  body.dsh-gg-active .timeline-progress::after,\n  body.dsh-gg-active .timeline-progress > span::before,\n  body.dsh-gg-active .timeline-progress > span::after {\n    animation: none !important;\n    opacity: 0 !important;\n    display: none !important;\n  }\n}\n\n/* ======================================================================\n   v2.0.3 — Unified neutral surface language, Start cards, orbital telemetry\n   ====================================================================== */\n\n/* One neutral RGB family drives every non-user surface. Tint Cast changes\n   only this family; user prompt bubbles keep their gemstone accent mix. */\nbody[data-ds-dark-theme].dsh-gg-active {\n  --gg-composer-fill: rgba(var(--gg-neu-mid), var(--gg-alpha-strong)) !important;\n  --gg-composer-backing: rgba(var(--gg-neu-lo), calc(var(--gg-alpha-strong) * 0.90)) !important;\n  --gg-composer-solid: var(--gg-neu-solid);\n  --gg-assistant-solid: var(--gg-neu-solid-raised);\n  --gg-panel-solid: var(--gg-neu-solid-raised);\n  --gg-bubble-solid: var(--gg-neu-solid-raised);\n  --gg-assistant-bg: linear-gradient(145deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-struct) * 0.94)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.88)) 54%, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.92))) !important;\n  --gg-panel-bg: linear-gradient(148deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.98)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-strong) * 0.96))) !important;\n  --gg-pane-bg: rgba(var(--gg-neu-lo), calc(var(--gg-alpha-struct) * 0.98)) !important;\n  --gg-card-flat: rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.96)) !important;\n  --gg-card-glass-bg: linear-gradient(148deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-card) * 0.96)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-card) * 0.90)) 56%, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-card) * 0.94))) !important;\n  --gg-card-glass-hover: linear-gradient(148deg, rgba(var(--gg-neu-hi), var(--gg-alpha-card)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-card) * 0.96)) 56%, rgba(var(--gg-neu-mid), var(--gg-alpha-card))) !important;\n  --gg-card-glass-header: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-struct) * 0.96)) !important;\n  --gg-code-header: rgba(var(--gg-neu-hi), var(--gg-code-head-a)) !important;\n  --gg-code-header-solid: rgb(var(--gg-neu-mid)) !important;\n  --gg-button-primary-bg: linear-gradient(145deg, #f3f3f3, #cbcbce) !important;\n  --gg-composer-sheen: linear-gradient(140deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.185)), rgba(255, 255, 255, calc(var(--gg-rim) * 0.028)) 32%, transparent 68%, rgba(255, 255, 255, calc(var(--gg-rim) * 0.08))) !important;\n}\n\nbody:not([data-ds-dark-theme]).dsh-gg-active {\n  --gg-composer-fill: rgba(var(--gg-neu-mid), var(--gg-alpha-strong)) !important;\n  --gg-composer-backing: rgba(var(--gg-neu-mid), calc(var(--gg-alpha-strong) * 0.90)) !important;\n  --gg-composer-solid: var(--gg-neu-solid);\n  --gg-assistant-solid: var(--gg-neu-solid);\n  --gg-panel-solid: var(--gg-neu-solid-raised);\n  --gg-bubble-solid: var(--gg-neu-solid);\n  --gg-canvas: var(--gg-neu-mid) !important;\n  --gg-pane-bg: rgba(var(--gg-neu-mid), var(--gg-alpha-struct)) !important;\n  --gg-assistant-bg: linear-gradient(145deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-struct) * 0.95)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.88)) 55%, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.94))) !important;\n  --gg-panel-bg: linear-gradient(148deg, rgba(var(--gg-neu-hi), var(--gg-alpha-strong)), rgba(var(--gg-neu-mid), var(--gg-alpha-strong))) !important;\n  --gg-dialog-bg: rgba(var(--gg-neu-hi), var(--gg-alpha-strong)) !important;\n  --gg-card-flat: rgba(var(--gg-neu-mid), var(--gg-alpha-card)) !important;\n  --gg-card-glass-bg: linear-gradient(148deg, rgba(var(--gg-neu-hi), var(--gg-alpha-card)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-card) * 0.96)) 56%, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-card) * 0.92))) !important;\n  --gg-card-glass-hover: linear-gradient(148deg, rgba(var(--gg-neu-hi), var(--gg-alpha-card)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-card) * 0.97)) 56%, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-card) * 0.94))) !important;\n  --gg-card-glass-header: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-struct) * 0.96)) !important;\n  --gg-code-header: rgba(var(--gg-neu-hi), var(--gg-code-head-a)) !important;\n  --gg-code-header-solid: rgb(var(--gg-neu-hi)) !important;\n  --gg-button-primary-bg: linear-gradient(145deg, #3f4043, #1b1c1f) !important;\n  --gg-composer-sheen: linear-gradient(140deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.46)), rgba(255, 255, 255, calc(var(--gg-rim) * 0.09)) 34%, transparent 68%, rgba(255, 255, 255, calc(var(--gg-rim) * 0.17))) !important;\n}\n\n/* Start guide: all five entries share one neutral glass and one radius.\n   The Menu wrapper around More tools is layout-only: no second surface. */\nbody.dsh-gg-active .p2k40q_entry {\n  border: 1px solid rgba(var(--gg-neu-hi), 0.34) !important;\n  border-radius: 16px !important;\n  background: linear-gradient(145deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-struct) * 0.48)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.34))) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, calc(var(--gg-rim) * 0.24)), 0 10px 24px -18px rgba(0, 0, 0, 0.55) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  outline-offset: 2px;\n}\nbody.dsh-gg-active .p2k40q_entry:is(:hover, :focus-visible, [aria-expanded=\"true\"]) {\n  background: linear-gradient(145deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-struct) * 0.64)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-struct) * 0.46))) !important;\n  border-color: rgba(var(--gg-neu-hi), 0.48) !important;\n}\nbody.dsh-gg-active .p2k40q_moreAnchor,\nbody.dsh-gg-active .p2k40q_moreAnchor:is(:hover, :focus, :focus-visible, :focus-within, :active, [aria-expanded=\"true\"]) {\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  outline: 0 !important;\n  padding: 0 !important;\n}\n\n/* Running-session orbital gemstone telemetry. Host spinner children are\n   hidden so its three animations stop; our ring uses transform only. */\nbody.dsh-gg-active .wnFoaW_sessionRow [data-state=\"ongoing\"] {\n  position: relative !important;\n  display: inline-block !important;\n  color: var(--gg-accent-focus, var(--gg-accent-light)) !important;\n  background: radial-gradient(circle at 50% 50%, var(--gg-accent-ink, var(--gg-accent-light)) 0 1.75px, transparent 1.9px) !important;\n}\nbody.dsh-gg-active .wnFoaW_sessionRow [data-state=\"ongoing\"] > * {\n  display: none !important;\n  animation: none !important;\n  will-change: auto !important;\n}\nbody.dsh-gg-active .wnFoaW_sessionRow [data-state=\"ongoing\"]::before {\n  content: \"\" !important;\n  position: absolute;\n  inset: 1px;\n  border: 1.75px solid color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-light)) 20%, transparent);\n  border-radius: 50%;\n  box-sizing: border-box;\n  pointer-events: none;\n}\nbody.dsh-gg-active .wnFoaW_sessionRow [data-state=\"ongoing\"]::after {\n  content: \"\" !important;\n  position: absolute;\n  inset: 1px;\n  box-sizing: border-box;\n  border: 1.75px solid transparent;\n  border-top-color: var(--gg-accent-focus, var(--gg-accent-light));\n  border-right-color: var(--gg-accent-focus, var(--gg-accent-light));\n  border-radius: 50%;\n  pointer-events: none;\n  animation: gg-orbital-spin 0.95s linear infinite !important;\n  animation-play-state: paused !important;\n  will-change: auto;\n}\nhtml:not([data-gg-page-hidden=\"true\"]) body.dsh-gg-active:not(.dsh-gg-paused) .wnFoaW_sessionRow [data-state=\"ongoing\"]::after {\n  animation-play-state: running !important;\n  will-change: transform !important;\n}\n@media (prefers-reduced-motion: reduce) {\n  html:root body.dsh-gg-active.dsh-gg-active .wnFoaW_sessionRow [data-state=\"ongoing\"]::after {\n    animation: none !important;\n    animation-play-state: paused !important;\n    will-change: auto !important;\n  }\n}\n@keyframes gg-orbital-spin {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n\nbody.dsh-gg-active .wnFoaW_sessionRow:has([data-state=\"ongoing\"]):not(.wnFoaW_selected) {\n  background: linear-gradient(90deg, rgba(var(--gg-a-rgb), 0.06) 0%, rgba(var(--gg-a-rgb), 0.025) 58%, transparent 100%);\n  border-radius: 10px;\n}\nbody.dsh-gg-active .wnFoaW_sessionRow:has([data-state=\"ongoing\"]) .wnFoaW_title {\n  color: var(--dsw-alias-label-primary) !important;\n  font-weight: 600;\n}\nbody.dsh-gg-active .wnFoaW_sessionRow:has([data-state=\"ongoing\"]) :is(.wnFoaW_time, .wnFoaW_timestamp) {\n  color: var(--gg-accent-ink, var(--gg-accent-light)) !important;\n  font-weight: 600;\n}\nbody:not([data-ds-dark-theme]).dsh-gg-active .wnFoaW_sessionRow:has([data-state=\"ongoing\"]):not(.wnFoaW_selected) {\n  background: linear-gradient(90deg, rgba(var(--gg-a-rgb), 0.055) 0%, rgba(var(--gg-a-rgb), 0.02) 58%, transparent 100%);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body.dsh-gg-active .wnFoaW_sessionRow [data-state=\"ongoing\"]::after {\n    animation: none !important;\n    animation-play-state: paused !important;\n    will-change: auto !important;\n    transform: rotate(40deg);\n  }\n}\n\n/* ======================================================================\n   v2.0.4.4 / M6b — strict three-surface material system and trigger hygiene\n   ----------------------------------------------------------------------\n   S1 SHELL: quiet, flat neutral chrome. No aurora copy or accent bloom.\n   S2 OBJECTS: ONE neutral machined-glass recipe (same fill, border and top\n      hairline) for assistant bubbles, tool/Edited-files cards and their calm\n      header bands, inspector/report/timeline boxes, Start cards, command\n      island, New Session, and outer+inner Settings surfaces. User prompts use\n      the same recipe, tinted by the selected gemstone.\n   S3 RAISED: popovers, menus, hover cards, tooltips and active selections\n      sit above S2 with a brighter neutral face and the gemstone tint.\n   Ghost/menu triggers have ZERO box at rest. Only real S2 objects receive a\n      border/rim; bare nav rows, icon buttons and Start entries never do.\n   Completed bars follow the selected gemstone; amber/crimson are state-only.\n   ====================================================================== */\n\n/* ---- 18a. Runtime RGB ramp ------------------------------------------------\n   v2.0.6: runtime emits --gg-neu-hi / --gg-neu-mid / --gg-neu-lo on the root,\n   exact equal-channel greys for Neutral and blue-slate/cool silver for Cool.\n   CSS never declares those triples; every non-gemstone surface consumes them\n   through the shared formulas in 18b-18g with identical alpha/opacity. */\n\n/* Fallback defaults live on <html>, never on <body>: runtime inline tokens on\n   the root always win when emitted. Neutral fallbacks are exact equal-channel\n   greys; Cool fallbacks are blue-slate graphite / cool blue-grey silver. */\nhtml:has(body[data-ds-dark-theme]) {\n  --gg-neu-hi: 40, 48, 60;\n  --gg-neu-mid: 25, 33, 45;\n  --gg-neu-lo: 15, 21, 31;\n  --gg-neu-solid: #151c27;\n  --gg-neu-solid-raised: #1c2531;\n}\nhtml:has(body:not([data-ds-dark-theme])) {\n  --gg-neu-hi: 186, 196, 206;\n  --gg-neu-mid: 162, 173, 186;\n  --gg-neu-lo: 146, 158, 172;\n  --gg-neu-solid: #b9c4ce;\n  --gg-neu-solid-raised: #c0c9d2;\n}\nhtml[data-gg-tint=\"neutral\"]:has(body[data-ds-dark-theme]) {\n  --gg-neu-hi: 46, 46, 46;\n  --gg-neu-mid: 31, 31, 31;\n  --gg-neu-lo: 19, 19, 19;\n  --gg-neu-solid: #1b1b1b;\n  --gg-neu-solid-raised: #222222;\n}\nhtml[data-gg-tint=\"neutral\"]:has(body:not([data-ds-dark-theme])) {\n  --gg-neu-hi: 190, 190, 190;\n  --gg-neu-mid: 163, 163, 163;\n  --gg-neu-lo: 145, 145, 145;\n  --gg-neu-solid: #bebebe;\n  --gg-neu-solid-raised: #c4c4c4;\n}\n\n/* ---- 18b. S1/S2/S3 recipes + shared material tokens --------------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active[data-ds-dark-theme] {\n  --gg-s2-fill: linear-gradient(180deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.88)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.74)));\n  --gg-s2-fill-hover: linear-gradient(180deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.98)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.84)));\n  --gg-s2-header: linear-gradient(180deg, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-strong) * 0.96)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-strong) * 0.88)));\n  --gg-s2-border: rgba(var(--gg-neu-hi), 0.36);\n  --gg-s2-hairline: rgba(255, 255, 255, 0.135);\n  --gg-s2-shadow: inset 0 1px 0 var(--gg-s2-hairline), 0 10px 24px -20px rgba(0, 0, 0, 0.72);\n  --gg-s3-fill: linear-gradient(180deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.98)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.86)));\n  --gg-s3-border: rgba(var(--gg-neu-hi), 0.62);\n  --gg-s3-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 28px 68px -26px rgba(0, 0, 0, 0.90), 0 0 42px -30px rgba(var(--gg-neu-hi), 0.32);\n  --gg-code-inline: rgba(255, 255, 255, 0.068);\n  --gg-table-border: rgba(var(--gg-neu-hi), 0.24);\n  --gg-table-divider: rgba(var(--gg-neu-hi), 0.16);\n  --gg-table-head: rgba(var(--gg-neu-hi), 0.075);\n  --gg-table-zebra: rgba(var(--gg-neu-hi), 0.032);\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active:not([data-ds-dark-theme]) {\n  --gg-s2-fill: linear-gradient(180deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.88)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.74)));\n  --gg-s2-fill-hover: linear-gradient(180deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.98)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.84)));\n  --gg-s2-header: linear-gradient(180deg, rgba(var(--gg-neu-mid), calc(var(--gg-alpha-strong) * 0.96)), rgba(var(--gg-neu-mid), calc(var(--gg-alpha-strong) * 0.88)));\n  --gg-s2-border: rgba(var(--gg-neu-lo), 0.58);\n  --gg-s2-hairline: rgba(238, 245, 251, 0.38);\n  --gg-s2-shadow: inset 0 1px 0 var(--gg-s2-hairline), 0 10px 24px -20px rgba(24, 38, 57, 0.42);\n  --gg-s3-fill: linear-gradient(180deg, rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.98)), rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.86)));\n  --gg-s3-border: rgba(var(--gg-neu-lo), 0.72);\n  --gg-s3-shadow: inset 0 1px 0 rgba(246, 250, 253, 0.56), 0 26px 62px -24px rgba(24, 38, 57, 0.46), 0 0 38px -26px rgba(var(--gg-neu-lo), 0.34);\n  --gg-code-inline: rgba(30, 41, 55, 0.085);\n  --gg-table-border: rgba(var(--gg-neu-lo), 0.34);\n  --gg-table-divider: rgba(var(--gg-neu-lo), 0.22);\n  --gg-table-head: rgba(var(--gg-neu-lo), 0.16);\n  --gg-table-zebra: rgba(255, 255, 255, 0.085);\n}\n\nhtml[data-gg-bar-style]:root body.dsh-gg-active {\n  /* S1 quiet flat shell. */\n  --gg-sidebar-bg: rgb(var(--gg-neu-lo));\n  --gg-sidebar-shadow: 0 14px 34px -26px rgba(0, 0, 0, 0.52);\n  --gg-header-bg: rgb(var(--gg-neu-mid));\n  --gg-heading-glow: transparent;\n  --gg-sidebar-seam: color-mix(in srgb, rgb(var(--gg-neu-lo)) 62%, transparent);\n  /* S2 common recipe drives component variables used above. */\n  --gg-assistant-bg: var(--gg-s2-fill) !important;\n  --gg-assistant-border: var(--gg-s2-border) !important;\n  --gg-assistant-shadow: var(--gg-s2-shadow) !important;\n  --gg-card-glass-bg: var(--gg-s2-fill) !important;\n  --gg-card-glass-hover: var(--gg-s2-fill-hover) !important;\n  --gg-card-glass-header: var(--gg-s2-header) !important;\n  --gg-card-glass-border: var(--gg-s2-border) !important;\n  --gg-card-glass-inset: var(--gg-s2-hairline) !important;\n  --gg-card-glass-shadow: var(--gg-s2-shadow) !important;\n  --gg-card-flat: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.82)) !important;\n  --gg-code-header: var(--gg-s2-header) !important;\n  --gg-code-header-solid: rgb(var(--gg-neu-mid)) !important;\n  --gg-depth-base-shadow: var(--gg-s2-shadow) !important;\n  --gg-composer-fill: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.88)) !important;\n  --gg-composer-backing: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.74)) !important;\n  --gg-composer-sheen: linear-gradient(140deg, rgba(255, 255, 255, calc(var(--gg-rim) * 0.13)), rgba(255, 255, 255, calc(var(--gg-rim) * 0.03)) 34%, transparent 66%, rgba(255, 255, 255, calc(var(--gg-rim) * 0.05))) !important;\n  --gg-composer-rim: linear-gradient(135deg, rgba(var(--gg-neu-hi), 0.62), rgba(var(--gg-neu-hi), 0.26) 30%, rgba(var(--gg-neu-lo), 0.56) 56%, rgba(var(--gg-neu-hi), 0.44) 78%, rgba(var(--gg-neu-lo), 0.40)) !important;\n  --gg-composer-shadow: var(--gg-s2-shadow) !important;\n  --gg-composer-shadow-focus: var(--gg-s2-shadow) !important;\n  /* S3 raised neutral face; selections add the gemstone tint below. */\n  --gg-panel-bg: var(--gg-s3-fill) !important;\n  --gg-panel-border: var(--gg-s3-border) !important;\n  --gg-depth-raised-shadow: var(--gg-s3-shadow) !important;\n  --gg-accent-menu-bg: rgb(var(--gg-neu-hi)) !important;\n  --gg-accent-menu-border: var(--gg-s3-border) !important;\n  --gg-accent-menu-shadow: var(--gg-s3-shadow) !important;\n  --gg-telemetry-bg: rgba(var(--gg-neu-lo), 0.72);\n  --gg-telemetry-border: var(--gg-s2-border);\n  /* Reduced-transparency solids use the same Cool/Neutral RGB ramp. */\n  --gg-sidebar-solid: rgb(var(--gg-neu-lo));\n  --gg-composer-solid: var(--gg-neu-solid);\n  --gg-assistant-solid: var(--gg-neu-solid-raised);\n  --gg-panel-solid: var(--gg-neu-solid-raised);\n  --gg-dialog-solid: var(--gg-neu-solid-raised);\n  --gg-titlebar-solid: var(--gg-neu-solid);\n  --gg-header-solid: var(--gg-neu-solid);\n  --gg-bubble-solid: var(--gg-neu-solid-raised);\n}\n\n/* ---- 18c. S1 shell: no bloom, no accent-tinted rows at rest --------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_brandName {\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank) {\n  background: var(--gg-header-bg) !important;\n  border-bottom-color: color-mix(in srgb, rgb(var(--gg-neu-lo)) 62%, transparent) !important;\n  box-shadow: inset 0 1px 0 var(--gg-s2-hairline) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\n/* ---- 18d. S2 objects: exact shared recipe -------------------------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.p2k40q_entry, .dsh-gg-card, .HOHHba_card, .timeline-overview, .timeline-task-card, .timeline-summary, .timeline-annotation, .timeline-annotation-editor) {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.HOHHba_header, .p2k40q_entry .HOHHba_header) {\n  background: var(--gg-s2-header) !important;\n  border-bottom: 1px solid var(--gg-s2-border) !important;\n  box-shadow: inset 0 1px 0 var(--gg-s2-hairline) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* Assistant and user prompts: one recipe, user adds only the gemstone tint. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .xMeOpW_root {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n  border: 1px solid color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 48%, var(--gg-s2-border)) !important;\n  background:\n    linear-gradient(180deg, rgba(var(--gg-a-rgb), 0.17), rgba(var(--gg-a-rgb), 0.075)),\n    var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* Response boxes always close all four corners with one identical radius.\n   Authoritative late rules: base reading cards and user prompts share 24px;\n   Enhanced Chat keeps its slightly tighter 22px on BOTH sides. No first/last,\n   hover, focus, loading or grouped state may reintroduce a square/tail corner. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.xMeOpW_root, [class*=\"_0b_jRq_bubble\"]) {\n  border-radius: 24px !important;\n}\n\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.xMeOpW_root, [class*=\"_0b_jRq_bubble\"]) {\n  border-radius: 22px !important;\n}\n\n/* Start guide: Workspace files, More tools and siblings are one card. The\n   Menu anchor is layout-only; the trigger itself is the single S2 surface. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .p2k40q_entry:is(:hover, :focus-visible, [aria-expanded=\"true\"]) {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill-hover) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.p2k40q_moreAnchor, .p2k40q_moreAnchor:hover, .p2k40q_moreAnchor:focus-within, .p2k40q_moreAnchor:active, .p2k40q_moreAnchor [aria-expanded=\"true\"]) {\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  outline: 0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .p2k40q_entryIcon {\n  color: var(--dsw-alias-label-primary) !important;\n  opacity: 1 !important;\n}\n\n/* Outer Settings modal and its inner Get Glassed! card are S2 objects. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active [data-shortcut-modal=\"settings\"][data-shortcut-modal=\"settings\"],\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.AnXs9G_panel, .AnXs9G_panel) {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* v2.0.5: outer Preferences wrappers inside Settings are S2 tint objects too.\n   Host general/models/agent-preset cards use the native blue-navy\n   --dsw-alias-settings-card-fill and bypassed every Tint Cast ramp. Drive the\n   card faces, borders and hairlines from the exact same S2 tokens/alpha as the\n   inner plugin card: Cool gets blue-slate RGB, Neutral exact greys, both same\n   material opacity. No native cool-navy token leaks into Neutral. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active [data-shortcut-modal=\"settings\"] :is(\n  .RmVo8q_card,\n  .jrmgQW_rowCard,\n  .Wsg8iW_card\n) {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active [data-shortcut-modal=\"settings\"] :is(\n  .jrmgQW_rowCardOpen,\n  .Wsg8iW_cardActive\n) {\n  border: 1px solid color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 42%, var(--gg-s2-border)) !important;\n  background:\n    linear-gradient(180deg, rgba(var(--gg-accent-rgb), 0.14), rgba(var(--gg-accent-rgb), 0.065)),\n    var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n}\n\n/* New Session is a primary-size S2 object, not a separate bright material. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_newSession:is(:hover, :active) {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill-hover) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_newSession {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  text-shadow: none !important;\n}\n\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.AnXs9G_active, .AnXs9G_nav [aria-current=\"page\"], .AnXs9G_nav [aria-selected=\"true\"]) {\n  border: 1px solid color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 38%, var(--gg-s3-border)) !important;\n  background:\n    linear-gradient(90deg, color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 24%, transparent), color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 10%, transparent) 72%, transparent),\n    var(--gg-s3-fill) !important;\n  box-shadow:\n    inset 2.5px 0 0 var(--gg-accent-focus, var(--gg-accent-mid)),\n    var(--gg-s3-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .AnXs9G_active :is(.AnXs9G_navIcon, svg) {\n  color: var(--gg-accent-focus, var(--gg-accent-mid)) !important;\n  opacity: 1 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .i9XceG_item:is(:hover, :focus-visible, .i9XceG_selected) {\n  background:\n    linear-gradient(90deg, rgba(var(--gg-a-rgb), 0.18), rgba(var(--gg-a-rgb), 0.075)),\n    var(--gg-s3-fill) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* ---- 18f. Ghost / menu trigger quarantine --------------------------------\n   Native More, overflow, filter and slider icon buttons are chrome, not S2\n   objects. Zero box at rest; only the OS-like neutral hover wash. Start\n   entries and plugin (.dsh-gg-*) controls are explicitly excluded. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_iconButton, .wtg9ga_panelRow, button[aria-haspopup]:not([class*=\"dsh-gg-\"]):not(.p2k40q_entry), button[aria-expanded]:not([class*=\"dsh-gg-\"]):not(.p2k40q_entry):not([class*=\"hKdVq_row\"]):not([class*=\"primary\"])):not(:hover):not(:focus-visible):not(:active):not([aria-expanded=\"true\"]),\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_root button:not(.wtg9ga_newSession):not([class*=\"panelEntry\"]):not([class*=\"dsh-gg-\"]):not([class*=\"sessionRow\"]):not([role=\"tab\"]):not(:hover):not(:focus-visible):not(:active):not([aria-expanded=\"true\"]) {\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  outline-color: var(--gg-accent-focus, var(--gg-accent-light));\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_iconButton, .wtg9ga_panelRow, button[aria-haspopup]:not([class*=\"dsh-gg-\"]):not(.p2k40q_entry), button[aria-expanded]:not([class*=\"dsh-gg-\"]):not(.p2k40q_entry):not([class*=\"hKdVq_row\"]):not([class*=\"primary\"])):is(:hover, :focus-visible, [aria-expanded=\"true\"]):not(:disabled),\n  html[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_root button:not(.wtg9ga_newSession):not([class*=\"panelEntry\"]):not([class*=\"dsh-gg-\"]):not([class*=\"sessionRow\"]):not([role=\"tab\"]):is(:hover, :focus-visible, [aria-expanded=\"true\"]):not(:disabled) {\n    border: 0 !important;\n    background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent) !important;\n    background-image: none !important;\n    box-shadow: none !important;\n    color: var(--dsw-alias-label-primary) !important;\n  }\n}\n\n/* ---- 18g. Completed bars follow the selected gemstone ------------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active[data-ds-dark-theme] {\n  --gg-progress-done-fill: var(--gg-accent-focus, var(--gg-accent-mid));\n  --gg-status-done-ink: var(--gg-accent-ink, var(--gg-accent-light));\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active:not([data-ds-dark-theme]) {\n  --gg-progress-done-fill: var(--gg-accent-focus, var(--gg-accent-deep));\n  --gg-status-done-ink: var(--gg-accent-ink, var(--gg-accent-deep));\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .timeline-progress:not([data-segmented])[data-status=\"done\"] > span,\nhtml[data-gg-bar-style]:root body.dsh-gg-active .timeline-progress[data-segmented][data-status=\"done\"] > [data-part=\"active\"] {\n  background-color: var(--gg-progress-done-fill) !important;\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.035) 44%, rgba(0, 0, 0, 0.14) 100%) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 1px rgba(3, 8, 15, 0.22) !important;\n}\n\n/* ---- 18h. Sidebar More controls: one identical ghost recipe ---------------\n   The mid-sidebar More row and bottom footer More live in different host\n   wrappers (panelRow versus footerRoot > footerAnchor > footerTrigger). Some\n   wrappers carried their own dark fill/border, so the two More buttons looked\n   like unrelated materials. Wrappers are layout-only and every More trigger\n   uses the exact same transparent rest state, ink and neutral hover/open wash\n   in Dark and Light. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_footArea, .wtg9ga_footerActions, .wtg9ga_settingsArea, .AnXs9G_triggerRow, .wtg9ga_moreAnchor, ._5Qcc8a_root, ._5Qcc8a_anchor) {\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_footArea, .wtg9ga_footerActions, .wtg9ga_settingsArea, .AnXs9G_triggerRow, .wtg9ga_moreAnchor, ._5Qcc8a_root, ._5Qcc8a_anchor)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_footArea, .wtg9ga_footerActions, .wtg9ga_settingsArea, .AnXs9G_triggerRow, .wtg9ga_moreAnchor, ._5Qcc8a_root, ._5Qcc8a_anchor)::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_footArea, .wtg9ga_footerActions, .wtg9ga_settingsArea, .AnXs9G_triggerRow, .wtg9ga_moreAnchor, ._5Qcc8a_root, ._5Qcc8a_anchor) :is(button, a, [role=\"button\"]),\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_panelRow:is(button, a) {\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  color: var(--dsw-alias-label-primary) !important;\n  opacity: 1 !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active :is(.wtg9ga_footArea, .wtg9ga_footerActions, .wtg9ga_settingsArea, .AnXs9G_triggerRow, .wtg9ga_moreAnchor, ._5Qcc8a_root, ._5Qcc8a_anchor) :is(button, a, [role=\"button\"]):is(:hover, :focus-visible, [aria-expanded=\"true\"]):not(:disabled),\n  html[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_panelRow:is(button, a):is(:hover, :focus-visible, [aria-expanded=\"true\"]):not(:disabled) {\n    border: 0 !important;\n    background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent) !important;\n    background-image: none !important;\n    box-shadow: none !important;\n    text-shadow: none !important;\n    color: var(--dsw-alias-label-primary) !important;\n  }\n}\n\n/* Start launcher: every entry — including New terminal with its inner\n   shortcut chooser — is the exact same S2 card in every interaction state.\n   Previously the focused/hovered entry brightened its fill and the host drew\n   an outer focus outline, making New terminal look like a different button.\n   Keep the card paint identical; only its glyphs and native inner chooser\n   communicate focus/interaction. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .\\-4GESq_entry {\n  box-sizing: border-box !important;\n  height: 68px !important;\n  min-height: 0 !important;\n  padding: 0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(.p2k40q_entry, .\\-4GESq_entry),\nhtml[data-gg-bar-style]:root body.dsh-gg-active .p2k40q_entry:is(:hover, :focus, :focus-visible, :focus-within, :active, [aria-expanded=\"true\"], [data-state=\"open\"]) {\n  border: 1px solid var(--gg-s2-border) !important;\n  border-radius: 16px !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  outline: 0 !important;\n}\n\n/* Timeline / Reports tabs: the active tab is one compact rounded gemstone\n   pill. The old pseudo-element was painting a full square red slab and the\n   generic selection rule added a left rail, which stacked into a boxy,\n   clipped outline. Remove both decorations and use a restrained tinted pill\n   matching the other active selections (no left bar, no square ::after). */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .timeline-tabs > button {\n  border: 0 !important;\n  border-radius: 9px !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  outline-offset: 2px;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .timeline-tabs > button::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active .timeline-tabs > button::after {\n  content: none !important;\n  display: none !important;\n  background: none !important;\n  box-shadow: none !important;\n  animation: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .timeline-tabs > button[aria-selected=\"true\"] {\n  padding: 5px 11px !important;\n  border: 0 !important;\n  border-radius: 9px !important;\n  background:\n    linear-gradient(180deg,\n      color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 19%, transparent),\n      color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 8%, transparent)),\n    var(--gg-s2-fill) !important;\n  box-shadow:\n    inset 0 1px 0 var(--gg-s2-hairline),\n    inset 0 0 0 1px color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 26%, transparent) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\n\n/* v2.0.5 final Settings density slab. The unified S2 fill intentionally keeps\n   a soft average alpha for ordinary cards; Settings is an interactive modal\n   loaded with dense controls, so it uses the same RGB tint ramps and density\n   input with a higher derived alpha. Clear→Standard→Frosted remains the only\n   control of transparency, and Neutral/Cool share this identical formula. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active {\n  --gg-settings-alpha: clamp(0.965, calc(0.89 + var(--gg-surf) * 0.11), 0.992);\n  --gg-settings-fill: linear-gradient(180deg,\n    rgba(var(--gg-neu-hi), var(--gg-settings-alpha)),\n    rgba(var(--gg-neu-mid), var(--gg-settings-alpha)));\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active [data-shortcut-modal=\"settings\"],\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .AnXs9G_panel,\n  .RmVo8q_card,\n  .jrmgQW_rowCard,\n  .Wsg8iW_card,\n  .dsh-gg-card\n) {\n  background: var(--gg-settings-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active [data-shortcut-modal=\"settings\"] :is(\n  .jrmgQW_rowCardOpen,\n  .Wsg8iW_cardActive\n) {\n  background:\n    linear-gradient(180deg, rgba(var(--gg-accent-rgb), 0.14), rgba(var(--gg-accent-rgb), 0.065)),\n    var(--gg-settings-fill) !important;\n}\n\n/* ======================================================================\n   v2.0.6 — true Neutral/Cool parity, unboxed inspector, clean sidebar foot,\n   and wallpaper visibility through a translucent shell.\n   All neutral-family colors consume runtime --gg-neu-hi/mid/lo (or the\n   html-level cool/neutral fallbacks in 18a). No cool literal is allowed to\n   survive in a Neutral surface. Gemstone accents remain independent.\n   ====================================================================== */\n\n/* ---- 19a. Controls and dropdowns: RGB-neutral surfaces --------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .dsh-gg-palette {\n  border-color: rgba(var(--gg-neu-hi), 0.34) !important;\n  background: rgba(var(--gg-neu-hi), 0.38) !important;\n  box-shadow: none !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active .dsh-gg-palette:hover {\n    border-color: rgba(var(--gg-neu-hi), 0.56) !important;\n    background: rgba(var(--gg-neu-hi), 0.52) !important;\n  }\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .dsh-gg-palette[aria-pressed=\"true\"] {\n  border-color: color-mix(in srgb, var(--gg-accent-focus, var(--gg-accent-mid)) 48%, rgba(var(--gg-neu-hi), 0.56)) !important;\n  background:\n    linear-gradient(160deg, rgba(var(--gg-accent-rgb), 0.15), rgba(var(--gg-accent-rgb), 0.045)),\n    rgba(var(--gg-neu-hi), 0.52) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(var(--gg-neu-hi), 0.42),\n    0 10px 24px -16px rgba(0, 0, 0, 0.55) !important;\n}\n\nhtml[data-gg-bar-style]:root body.dsh-gg-active .dsh-gg-segment {\n  border-color: rgba(var(--gg-neu-hi), 0.24) !important;\n  background: rgba(var(--gg-neu-lo), 0.34) !important;\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .dsh-gg-segment-btn:not([aria-pressed=\"true\"]) {\n  background: transparent !important;\n  color: var(--dsw-alias-label-secondary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .dsh-gg-segment-btn:not([aria-pressed=\"true\"]):hover:not(:disabled) {\n  background: rgba(var(--gg-neu-hi), 0.24) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* ---- 19b. Inspector: neutral S2 panel, completely unboxed headings ------ */\nhtml[data-gg-bar-style]:root body.dsh-gg-active ._2ImnHa_panel {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  ._2ImnHa_headFoldIcon,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton,\n  .wOKBaG_foldIcon,\n  ._2ImnHa_section\n) {\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  outline-color: var(--gg-accent-focus, var(--gg-accent-mid));\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton\n)::after {\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_title,\n  .wOKBaG_foldButton\n) {\n  color: var(--dsw-alias-label-secondary) !important;\n  text-shadow: none !important;\n  -webkit-text-fill-color: currentColor;\n}\n\n/* ---- 19c. Sidebar footer scroll-fade band removed ----------------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_scrollFade,\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_scrollFade::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active .wtg9ga_scrollFade::after {\n  content: none !important;\n  display: none !important;\n  visibility: hidden !important;\n  opacity: 0 !important;\n  height: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  pointer-events: none !important;\n}\n\n/* ---- 19d. Wallpaper stack: one baked picture, translucent S1 shell,\n   readable S2/S3 objects, and a live dim veil driven ONLY by Dim 0..100. ---- */\n@media (prefers-reduced-transparency: no-preference) {\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active #dsh-gg-backdrop .dsh-gg-backdrop-image,\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active #dsh-gg-backdrop .dsh-gg-backdrop-canvas {\n    opacity: 1 !important;\n  }\n\n  /* Dark Dim: pure black veil, zero at Dim 0, linear to 94% at Dim 100. */\n  html[data-gg-backdrop=\"active\"] body[data-ds-dark-theme] #dsh-gg-backdrop .dsh-gg-backdrop-scrim {\n    background-color: #000000 !important;\n    background-image: none !important;\n    opacity: calc(var(--gg-background-dim, 0.4) * 0.94) !important;\n  }\n  /* Light Dim: soft neutral silver-white veil, zero at Dim 0, 95% at Dim 100. */\n  html[data-gg-backdrop=\"active\"] body:not([data-ds-dark-theme]) #dsh-gg-backdrop .dsh-gg-backdrop-scrim {\n    background-color: rgb(233, 238, 243) !important;\n    background-image: none !important;\n    opacity: calc(var(--gg-background-dim, 0.4) * 0.95) !important;\n  }\n  /* The static edge vignette fades out completely as Dim reaches zero, so the\n     full wallpaper also survives at the edges when no veil is requested. */\n  html[data-gg-backdrop=\"active\"] body.dsh-gg-active #dsh-gg-backdrop::after {\n    opacity: clamp(0, calc(var(--gg-background-dim, 0.4) * 2.5), 1) !important;\n  }\n\n  /* High-specificity wallpaper token layer overrides every opaque S1 base.\n     Alpha tiers remain shared Cool/Neutral formulas; only RGB differs. */\n  html[data-gg-bar-style][data-gg-backdrop=\"active\"]:root body.dsh-gg-active.dsh-gg-active {\n    --gg-wall-a: var(--gg-alpha-struct);\n    --gg-canvas: rgb(var(--gg-neu-lo)) !important;\n    --gg-sidebar-bg: rgba(var(--gg-neu-lo), calc(var(--gg-alpha-struct) * 0.82)) !important;\n    --gg-header-bg: rgba(var(--gg-neu-lo), calc(var(--gg-alpha-struct) * 0.76)) !important;\n    --gg-pane-bg: rgba(var(--gg-neu-lo), calc(var(--gg-alpha-struct) * 0.76)) !important;\n    --gg-glass-border: rgba(var(--gg-neu-hi), 0.54) !important;\n    --gg-hairline: rgba(var(--gg-neu-hi), 0.26) !important;\n    --gg-sidebar-shadow:\n      inset 0 1px 0 rgba(var(--gg-neu-hi), 0.36),\n      inset -1px 0 0 rgba(var(--gg-neu-lo), 0.58),\n      0 20px 54px -28px rgba(0, 0, 0, 0.54) !important;\n    --gg-row-border: rgba(var(--gg-neu-hi), 0.38) !important;\n    --gg-row-glow: rgba(var(--gg-neu-lo), 0.34) !important;\n    --gg-chip-bg: rgba(var(--gg-neu-hi), 0.20) !important;\n    --gg-chip-bg-hover: rgba(var(--gg-neu-hi), 0.32) !important;\n    --gg-chip-border: rgba(var(--gg-neu-hi), 0.40) !important;\n    --gg-composer-fill: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.88)) !important;\n    --gg-composer-backing: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.74)) !important;\n    --gg-composer-sheen: linear-gradient(140deg, rgba(var(--gg-neu-hi), 0.16), rgba(var(--gg-neu-hi), 0.035) 34%, transparent 68%, rgba(var(--gg-neu-hi), 0.06)) !important;\n    --gg-assistant-bg: var(--gg-s2-fill) !important;\n    --gg-assistant-border: var(--gg-s2-border) !important;\n    --gg-assistant-shadow: var(--gg-s2-shadow) !important;\n    --gg-panel-bg: var(--gg-s3-fill) !important;\n    --gg-panel-border: var(--gg-s3-border) !important;\n    --gg-dialog-bg: var(--gg-s3-fill) !important;\n  }\n}\n\n/* ======================================================================\n   v2.0.7 — FINAL authoritative late layer.\n   One continuous gemstone rim over neutral Cool/Neutral glass; no rails,\n   no floods, no square ghost-trigger boxes, no navy stat chips.\n   ====================================================================== */\n\n/* ---- 20a. Shared active recipe ----------------------------------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active {\n  --gg-active-rim: var(--gg-accent-focus, var(--gg-accent-mid));\n  --gg-active-shadow:\n    inset 0 1px 0 var(--gg-s2-hairline),\n    0 8px 18px -16px rgba(0, 0, 0, 0.54);\n}\n\n/* User prompts: ordinary neutral/cool S2 glass, only the crisp 1px gemstone\n   outline identifies the author. Base/enhanced radii are deliberately not\n   redeclared: host 24px (base) and enhanced 22px remain authoritative. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n  border: 1px solid var(--gg-active-rim) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* Sidebar Plugins/Automation active entry and the selected session row. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .wtg9ga_panelEntryActive,\n  .wnFoaW_sessionRow.wnFoaW_selected\n) {\n  border: 1px solid var(--gg-active-rim) !important;\n  border-radius: 11px !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .wtg9ga_panelEntryActive,\n  .wnFoaW_sessionRow.wnFoaW_selected\n) :is(.wnFoaW_title, .wtg9ga_panelTitle) {\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\n\n/* Settings navigation active, including General. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .AnXs9G_active,\n  .AnXs9G_navCell.AnXs9G_active,\n  .AnXs9G_nav [aria-current=\"page\"],\n  .AnXs9G_nav [aria-selected=\"true\"]\n) {\n  border: 1px solid var(--gg-active-rim) !important;\n  border-radius: 10px !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\n\n/* Selected Dark/Light mode card: subtle neutral step at rest, neutral S2 face\n   plus a continuous gemstone rim when pressed. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-palette:not([aria-pressed=\"true\"]) {\n  border: 1px solid rgba(var(--gg-neu-hi), 0.52) !important;\n  background: rgba(var(--gg-neu-hi), 0.34) !important;\n  box-shadow: inset 0 1px 0 rgba(var(--gg-neu-hi), 0.20) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-palette[aria-pressed=\"true\"] {\n  border: 1px solid var(--gg-active-rim) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* Pressed density / flow / tint segments: raised neutral S2, not accent soup. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-segment-btn[aria-pressed=\"true\"] {\n  border: 1px solid var(--gg-active-rim) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* Active Timeline Task Tree pill. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .timeline-task[data-selected=\"true\"],\n  .timeline-task[aria-selected=\"true\"],\n  .timeline-level-row:has(.timeline-level-choice[aria-pressed=\"true\"])\n) {\n  border: 1px solid var(--gg-active-rim) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* Top right-pane view tabs: Start, Timeline, Reports. A compact rounded\n   neutral pill with one full gemstone rim; eliminate legacy underlines and\n   square pseudo slabs so nothing is clipped at tab-strip edges. The main\n   Chat/Trajectory tabs deliberately stay text-first with their thin accent\n   underline declared above, so the selected Chat label sits as an equal in\n   the tab row rather than becoming a boxed button. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .acoR2W_panel .qBtc6G_tabActive,\n  .acoR2W_panel .qBtc6G_tab[aria-selected=\"true\"],\n  .qBtc6G_tabActive[role=\"tab\"],\n  .timeline-tabs > button[aria-selected=\"true\"]\n) {\n  border: 1px solid var(--gg-active-rim) !important;\n  border-radius: 9px !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-active-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n  overflow: visible !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .acoR2W_panel .qBtc6G_tabActive,\n  .acoR2W_panel .qBtc6G_tab[aria-selected=\"true\"],\n  .qBtc6G_tabActive[role=\"tab\"],\n  .timeline-tabs > button[aria-selected=\"true\"]\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .acoR2W_panel .qBtc6G_tabActive,\n  .acoR2W_panel .qBtc6G_tab[aria-selected=\"true\"],\n  .qBtc6G_tabActive[role=\"tab\"],\n  .timeline-tabs > button[aria-selected=\"true\"]\n)::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: none !important;\n  box-shadow: none !important;\n}\n\n/* ---- 20b. Sidebar mid/bottom More + Workspaces filter -------------------\n   Rest: every trigger and every layout wrapper is transparent, borderless,\n   shadowless and image-free — no grey square. Hover/focus/open: one rounded\n   12px inset neutral glass pill with a subtle fill, no accent stripe. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .wtg9ga_moreAnchor,\n  .wtg9ga_footArea,\n  .wtg9ga_footerActions,\n  ._5Qcc8a_root,\n  ._5Qcc8a_anchor,\n  .AnXs9G_triggerRow,\n  ._5Qcc8a_trigger,\n  .wtg9ga_settingsArea\n) {\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .wtg9ga_moreAnchor,\n  .wtg9ga_footArea,\n  .wtg9ga_footerActions,\n  ._5Qcc8a_root,\n  ._5Qcc8a_anchor,\n  .AnXs9G_triggerRow,\n  ._5Qcc8a_trigger,\n  .wtg9ga_settingsArea\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .wtg9ga_moreAnchor,\n  .wtg9ga_footArea,\n  .wtg9ga_footerActions,\n  ._5Qcc8a_root,\n  ._5Qcc8a_anchor,\n  .AnXs9G_triggerRow,\n  ._5Qcc8a_trigger,\n  .wtg9ga_settingsArea\n)::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .wtg9ga_iconButton,\n  .wtg9ga_panelRow,\n  .wtg9ga_moreAnchor button,\n  .wtg9ga_footArea button,\n  .wtg9ga_footerActions button,\n  ._5Qcc8a_root button,\n  ._5Qcc8a_anchor button,\n  .AnXs9G_triggerRow button,\n  .wtg9ga_settingsArea button,\n  .wtg9ga_root button[aria-haspopup]:not([class*=\"dsh-gg-\"]):not(.p2k40q_entry)\n):not(:hover):not(:focus):not(:focus-visible):not(:active):not([aria-expanded=\"true\"]):not([data-state=\"open\"]) {\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  outline-color: var(--gg-accent-focus, var(--gg-accent-mid));\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n    .wtg9ga_iconButton,\n    .wtg9ga_panelRow,\n    .wtg9ga_moreAnchor button,\n    .wtg9ga_footArea button,\n    .wtg9ga_footerActions button,\n    ._5Qcc8a_root button,\n    ._5Qcc8a_anchor button,\n    .AnXs9G_triggerRow button,\n    .wtg9ga_settingsArea button,\n    .wtg9ga_root button[aria-haspopup]:not([class*=\"dsh-gg-\"]):not(.p2k40q_entry)\n  ):is(:hover, :focus, :focus-visible, :focus-within, :active, [aria-expanded=\"true\"], [data-state=\"open\"]):not(:disabled) {\n    border: 0 !important;\n    border-radius: 12px !important;\n    background: rgba(var(--gg-neu-hi), 0.24) !important;\n    background-image: none !important;\n    box-shadow:\n      inset 0 1px 0 rgba(var(--gg-neu-hi), 0.26),\n      inset 0 0 0 1px rgba(var(--gg-neu-hi), 0.20) !important;\n    color: var(--dsw-alias-label-primary) !important;\n    text-shadow: none !important;\n  }\n}\n\n/* ---- 20c. Timeline stat boxes and report/history count badges ----------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .timeline-task-metrics > div {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .timeline-task-metrics > div :is(dt, dd, span) {\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .timeline-task-metrics > div dt {\n  color: var(--dsw-alias-label-secondary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .timeline-task-metrics > div dd {\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .timeline-tab-count,\n  .timeline-report-count,\n  .timeline-change-count,\n  .timeline-tabs [class*=\"count\"],\n  .timeline-tabs [class*=\"badge\"]\n) {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: rgba(var(--gg-neu-hi), calc(var(--gg-alpha-strong) * 0.82)) !important;\n  background-image: none !important;\n  box-shadow: inset 0 1px 0 var(--gg-s2-hairline) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\n\n/* ---- 20d. Inspector headings: exhaustive unboxing ----------------------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  ._2ImnHa_headFoldIcon,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton,\n  .wOKBaG_foldIcon,\n  ._2ImnHa_section,\n  ._2ImnHa_actions\n),\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  ._2ImnHa_headFoldIcon,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton,\n  .wOKBaG_foldIcon,\n  ._2ImnHa_section\n) :is(span, div, a, p, strong, small, em, label, button, h1, h2, h3, h4, h5, h6, [role=\"button\"], [role=\"heading\"]):not([class*=\"badge\"]):not([class*=\"Badge\"]):not([class*=\"count\"]):not([class*=\"Count\"]):not([class*=\"pill\"]):not([class*=\"Pill\"]):not([class*=\"srOnly\"]):not([class*=\"sr-only\"]):not([data-slot*=\"count\"]) {\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  text-decoration: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_head,\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  ._2ImnHa_headToggle,\n  .wOKBaG_foldRow,\n  .wOKBaG_foldButton\n)::after {\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active ._2ImnHa_panel :is(\n  ._2ImnHa_title,\n  ._2ImnHa_titleHeading,\n  .wOKBaG_foldButton,\n  .wOKBaG_foldRow,\n  ._2ImnHa_section\n) {\n  color: var(--dsw-alias-label-secondary) !important;\n  text-shadow: none !important;\n  -webkit-text-fill-color: currentColor;\n}\n\n/* ---- 20e. All Start cards: identical resting/hover/focus paint ---------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .p2k40q_entry,\n  .\\-4GESq_entry\n) {\n  box-sizing: border-box !important;\n  height: 68px !important;\n  min-height: 68px !important;\n  padding: 14px 20px !important;\n  gap: 14px !important;\n  align-items: center !important;\n  overflow: visible !important;\n  border: 1px solid var(--gg-s2-border) !important;\n  border-radius: 16px !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  opacity: 1 !important;\n  outline: 0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .p2k40q_entry,\n  .\\-4GESq_entry\n):is(:hover, :focus, :focus-visible, :focus-within, :active, [aria-expanded=\"true\"], [data-state=\"open\"]) {\n  border: 1px solid var(--gg-active-rim) !important;\n  border-radius: 16px !important;\n  background: var(--gg-s2-fill-hover) !important;\n  background-image: var(--gg-s2-fill-hover) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  opacity: 1 !important;\n  outline: 0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .p2k40q_entry *:is(:hover, :focus, :focus-visible, :focus-within, :active, [aria-expanded=\"true\"], [data-state=\"open\"]) {\n  box-shadow: none !important;\n  background-color: transparent !important;\n}\n\n/* New terminal inner layout: shared icon column, text block, trigger and\n   Ctrl+` hint. Keep every glyph visible and let the inner focus button fill\n   the card without adding a second surface. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_main {\n  border: 0 !important;\n  border-radius: 15px !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .p2k40q_entryIcon,\n  .\\-4GESq_icon\n) {\n  width: 26px !important;\n  height: 26px !important;\n  color: var(--dsw-alias-label-primary) !important;\n  opacity: 1 !important;\n  flex: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_text {\n  display: flex !important;\n  flex: 1 1 auto !important;\n  flex-direction: column !important;\n  gap: 3px !important;\n  min-width: 0 !important;\n  overflow: visible !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_titleRow {\n  display: flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  min-width: 0 !important;\n  overflow: visible !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .\\-4GESq_title,\n  .\\-4GESq_description\n) {\n  min-width: 0 !important;\n  overflow: visible !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_title {\n  color: var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_description {\n  color: var(--dsw-alias-label-secondary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .\\-4GESq_menu,\n  .\\-4GESq_shortcut\n) {\n  flex: none !important;\n  max-width: none !important;\n  overflow: visible !important;\n  white-space: nowrap !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_shortcut {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 2px !important;\n  margin-inline-start: 2px !important;\n  color: var(--dsw-alias-label-secondary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .\\-4GESq_trigger {\n  flex: none !important;\n  width: 20px !important;\n  height: 20px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\n/* ======================================================================\n   v2.0.8 — transparent bottom edges, author bubbles back on neutral S2,\n   native-position sliders, single-rim select focus and chime row layout.\n   ====================================================================== */\n\n/* ---- 21a. No opaque bottom gradient rectangles --------------------------\n   Center chat: the host composerSeat paints a bg-base gradient behind the\n   sticky composer. It becomes fully transparent; the command-island slab or\n   composer card is the only paint there. Timeline: the detail footer and any\n   fade layer become transparent/no-image. Alpha fading (if any) is a mask on\n   the scroll content, never a painted colored rectangle. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .an3WzG_composerSeat,\n  .an3WzG_composerStack\n) {\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .an3WzG_composerSeat,\n  .an3WzG_composerStack\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .an3WzG_composerSeat,\n  .an3WzG_composerStack\n)::after {\n  content: none !important;\n  display: none !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .timeline-detail-actions,\n  .timeline-detail-footer,\n  .timeline-task-footer,\n  .timeline-footer,\n  .timeline-panel-footer,\n  .timeline-task-controls-footer,\n  [class*=\"timeline\"][class*=\"footer\"],\n  [class*=\"timeline\"][class*=\"fade\"]\n) {\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .timeline-detail-actions,\n  .timeline-detail-footer,\n  .timeline-task-footer,\n  .timeline-footer,\n  .timeline-panel-footer,\n  .timeline-task-controls-footer,\n  [class*=\"timeline\"][class*=\"footer\"],\n  [class*=\"timeline\"][class*=\"fade\"],\n  .timeline-detail-scroll,\n  .timeline-detail-page,\n  .timeline-detail-layout,\n  .dsh-timeline\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .timeline-detail-actions,\n  .timeline-detail-footer,\n  .timeline-task-footer,\n  .timeline-footer,\n  .timeline-panel-footer,\n  .timeline-task-controls-footer,\n  [class*=\"timeline\"][class*=\"footer\"],\n  [class*=\"timeline\"][class*=\"fade\"],\n  .timeline-detail-scroll,\n  .timeline-detail-page,\n  .timeline-detail-layout,\n  .dsh-timeline\n)::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n/* Optional alpha-only softening at the scroll list's lower edge. This is a\n   mask (alpha), not a white/black/colored gradient box. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .timeline-detail-scroll {\n  background: transparent !important;\n  background-image: none !important;\n  -webkit-mask-image: linear-gradient(to bottom, #000000 0, #000000 calc(100% - 10px), transparent 100%);\n  mask-image: linear-gradient(to bottom, #000000 0, #000000 calc(100% - 10px), transparent 100%);\n}\n\n/* ---- 21b. User prompts: exactly AI-card neutral recipe ------------------\n   No gemstone border on authored bubbles. Same neutral/cool S2 fill, same\n   neutral border and same S2 shadow as assistant reading cards. Radius 24\n   base / 22 enhanced and right alignment are untouched. Accent rims remain\n   exclusively on active controls. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n.dsh-gg-chime-row {\n  display: flex;\n  align-items: center;\n  gap: 8px 12px;\n  min-width: 0;\n  margin-top: 8px;\n}\n.dsh-gg-chime-label {\n  flex: 0 0 auto;\n  color: var(--dsw-alias-label-secondary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n}\n.dsh-gg-chime-error {\n  flex: 1 1 100%;\n  min-width: 0;\n  margin: 0;\n}\n\n/* ======================================================================\n   v2.0.9 — seamless session top chrome, native caption edge, baked\n   enhanced/neutral card defaults, and the Chime Sound S3 picker.\n   ====================================================================== */\n\n/* ---- 22a. Session header: transparent, borderless, shadowless ----------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank) {\n  border: 0 !important;\n  border-bottom: 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank)::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n\n/* Alpha-only calibrated mask on the message scroller only. v2.1.4: runtime\n   relocates composerSeat out of this scroller, so it now contains messages\n   alone. 20px top feather under the transparent header; content stays visible\n   behind the main body of the floating Command Island, then fades in a tight\n   28px band from 60px to 32px above the viewport bottom, reaching full\n   transparency at the island's lower lip/footer strip (y1155 in the live\n   reference). One linear-gradient in alpha only: no color rectangle/filter. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_scrollBody {\n  background: transparent !important;\n  background-image: none !important;\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000000 20px, #000000 calc(100% - 60px), transparent calc(100% - 32px), transparent 100%);\n  mask-image: linear-gradient(to bottom, transparent 0, #000000 20px, #000000 calc(100% - 60px), transparent calc(100% - 32px), transparent 100%);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-size: 100% 100%;\n  mask-size: 100% 100%;\n}\n\n/* Small overflow `⋯` beside Trajectory and top-right header action icons.\n   Rest is flush ghost chrome; hover/focus is a rounded neutral pill; only an\n   open/pressed/active control gains the inset gemstone rim. Sidebar untouched. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .an3WzG_viewsMore,\n  .an3WzG_headerUtilities button,\n  .an3WzG_headerActions button,\n  .an3WzG_headerCorner button\n) {\n  border: 0 !important;\n  border-radius: 10px !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n    .an3WzG_viewsMore,\n    .an3WzG_headerUtilities button,\n    .an3WzG_headerActions button,\n    .an3WzG_headerCorner button\n  ):is(:hover, :focus-visible):not(:disabled):not([aria-expanded=\"true\"]):not([aria-pressed=\"true\"]):not([aria-checked=\"true\"]):not(:active) {\n    border: 0 !important;\n    border-radius: 10px !important;\n    background: rgba(var(--gg-neu-hi), 0.24) !important;\n    background-image: none !important;\n    box-shadow: inset 0 1px 0 rgba(var(--gg-neu-hi), 0.24) !important;\n    color: var(--dsw-alias-label-primary) !important;\n  }\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .an3WzG_viewsMore[aria-expanded=\"true\"],\n  .an3WzG_viewsMore[aria-pressed=\"true\"],\n  .an3WzG_viewsMore:active,\n  .an3WzG_headerUtilities button:is([aria-expanded=\"true\"], [aria-pressed=\"true\"], [aria-checked=\"true\"], :active),\n  .an3WzG_headerActions button:is([aria-expanded=\"true\"], [aria-pressed=\"true\"], [aria-checked=\"true\"], :active),\n  .an3WzG_headerCorner button:is([aria-expanded=\"true\"], [aria-pressed=\"true\"], [aria-checked=\"true\"], :active)\n) {\n  border: 0 !important;\n  border-radius: 10px !important;\n  background: rgba(var(--gg-neu-hi), 0.26) !important;\n  background-image: none !important;\n  box-shadow:\n    inset 0 0 0 1px var(--gg-active-rim, var(--gg-accent-focus, var(--gg-accent-mid))),\n    inset 0 1px 0 rgba(var(--gg-neu-hi), 0.24) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* ---- 22b. Windows caption: no divider/bottom stripe; final resolved strip\n   is one opaque neutral tone under native min/max/close in both themes.\n   The two raw stops are pre-compensation for the OS scrim only under its\n   138px hit region; they are opaque, adjacent, and carry no line or shadow. */\nhtml[data-windows-titlebar] body.dsh-gg-active[data-ds-dark-theme]:has(style[data-get-glass-active]) .mP3x-q_frame::before {\n  background: linear-gradient(90deg,\n    #15161c 0,\n    #15161c calc(100% - 138px),\n    #16181e calc(100% - 138px),\n    #16181e 100%) !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\nhtml[data-windows-titlebar] body.dsh-gg-active:not([data-ds-dark-theme]):has(style[data-get-glass-active]) .mP3x-q_frame::before {\n  background: linear-gradient(90deg,\n    color-mix(in srgb, var(--gg-silver-header) 94%, #05070a) 0,\n    color-mix(in srgb, var(--gg-silver-header) 94%, #05070a) calc(100% - 138px),\n    var(--gg-silver-header) calc(100% - 138px),\n    var(--gg-silver-header) 100%) !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n/* ---- 22c. Test Cue is neutral S2 at rest; only hover adopts gem rim ----- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-test-cue {\n  border: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-test-cue:hover:not(:disabled) {\n    border: 1px solid var(--gg-active-rim, var(--gg-accent-focus, var(--gg-accent-mid))) !important;\n    background: var(--gg-s2-fill-hover) !important;\n    background-image: var(--gg-s2-fill-hover) !important;\n    box-shadow: var(--gg-s2-shadow) !important;\n    color: var(--dsw-alias-label-primary) !important;\n    text-shadow: none !important;\n  }\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-test-cue:active:not(:disabled) {\n  border-color: var(--gg-active-rim, var(--gg-accent-focus, var(--gg-accent-mid))) !important;\n  background: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* ---- 22d. Chime Sound picker: accent-picker geometry, S3 neutral raised\n   card, gemstone rim/check on the selected option, quiet neutral actions. */\n.dsh-gg-chime-row[data-setting=\"chimeSound\"] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  box-sizing: border-box;\n  min-width: 0;\n  width: 100%;\n  margin-top: 2px;\n  padding: 8px 0;\n}\n.dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-chime-label {\n  flex: 1 1 auto;\n  min-width: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n}\n.dsh-gg-chime-icon {\n  flex: none;\n  width: 16px;\n  height: 16px;\n  color: var(--gg-accent-focus, var(--gg-accent-mid));\n}\n\n/* ======================================================================\n   v2.1.1 — settings information architecture, custom listboxes, Workspaces\n   View Options reset, fitted viewsMore, and host-probed native caption.\n   ====================================================================== */\n\n/* ---- 23a. Each Settings accordion is its own S2 glass card --------------- */\n.dsh-gg-card .dsh-gg-disclosure {\n  box-sizing: border-box;\n  min-width: 0;\n  margin: 10px 0 0;\n  padding: 0;\n  border: 1px solid var(--gg-s2-border) !important;\n  border-radius: 14px !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow: var(--gg-s2-shadow) !important;\n  color: var(--dsw-alias-label-primary);\n  overflow: visible !important;\n}\n.dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-summary {\n  box-sizing: border-box;\n  min-height: 46px;\n  padding: 12px 16px !important;\n  border: 0 !important;\n  border-radius: 13px !important;\n  background: transparent !important;\n  color: var(--dsw-alias-label-primary) !important;\n  font-family: inherit;\n  font-size: 14.5px !important;\n  font-weight: 600 !important;\n  line-height: 22px !important;\n  letter-spacing: 0.005em;\n  text-shadow: none !important;\n}\n.dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-summary .dsh-gg-disclosure-title {\n  color: var(--dsw-alias-label-primary) !important;\n  font-weight: 600 !important;\n  text-shadow: none !important;\n  -webkit-text-fill-color: currentColor;\n}\n.dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-summary .dsh-gg-acc-hint {\n  color: var(--dsw-alias-label-tertiary) !important;\n  font-size: 11px;\n  font-weight: 400;\n  line-height: 18px;\n}\n.dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-summary .dsh-gg-chevron {\n  border-right-color: var(--dsw-alias-label-secondary);\n  border-bottom-color: var(--dsw-alias-label-secondary);\n}\n.dsh-gg-card .dsh-gg-disclosure[open] > .dsh-gg-disclosure-summary .dsh-gg-chevron {\n  border-right-color: var(--gg-accent-focus, var(--gg-accent-mid)) !important;\n  border-bottom-color: var(--gg-accent-focus, var(--gg-accent-mid)) !important;\n}\n@media (hover: hover) {\n  .dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-summary:hover {\n    background: rgba(var(--gg-neu-hi), 0.12) !important;\n  }\n}\n.dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-body {\n  min-width: 0;\n  margin: 0 !important;\n  padding: 0 16px 12px !important;\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n.dsh-gg-card .dsh-gg-disclosure > .dsh-gg-disclosure-body .dsh-gg-controls {\n  gap: 10px !important;\n  margin-top: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n.dsh-gg-card .dsh-gg-disclosure-body :is(.dsh-gg-value, .dsh-gg-range-end) {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n}\n\n/* ---- 23b. Completion Cue / Bar Style: custom glass listboxes ----------- */\n\n/* ---- 23c. Workspaces View Options: bare rest, pill only on real states --- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions,\n  .GAkraW_headerActions button,\n  .GAkraW_headerActions [role=\"button\"],\n  .GAkraW_root button[class*=\"iconButton\"],\n  .GAkraW_root button[class*=\"headerActions\"]\n) {\n  border: 0 !important;\n  border-color: transparent !important;\n  border-radius: 0 !important;\n  background: none !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  outline-color: var(--gg-accent-focus, var(--gg-accent-mid));\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions button\n) * {\n  background: none !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n    .GAkraW_iconButton,\n    .GAkraW_headerActions button\n  ):is(:hover, :focus-visible):not(:disabled):not([aria-expanded=\"true\"]):not([data-state=\"open\"]) {\n    border: 0 !important;\n    border-radius: 12px !important;\n    background: rgba(var(--gg-neu-hi), 0.24) !important;\n    background-image: none !important;\n    box-shadow: inset 0 1px 0 rgba(var(--gg-neu-hi), 0.24) !important;\n    color: var(--dsw-alias-label-primary) !important;\n  }\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions button\n):is([aria-expanded=\"true\"], [data-state=\"open\"], [aria-pressed=\"true\"]) {\n  border: 0 !important;\n  border-radius: 12px !important;\n  background: rgba(var(--gg-neu-hi), 0.26) !important;\n  background-image: none !important;\n  box-shadow:\n    inset 0 0 0 1px var(--gg-active-rim, var(--gg-accent-focus, var(--gg-accent-mid))),\n    inset 0 1px 0 rgba(var(--gg-neu-hi), 0.24) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* ---- 23d. viewsMore: one fitted 30x30 hover target, centered glyph -------- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_viewsMoreAnchor {\n  display: inline-flex !important;\n  flex: none !important;\n  align-items: center !important;\n  justify-content: center !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_viewsMore {\n  box-sizing: border-box !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex: none !important;\n  width: 30px !important;\n  min-width: 30px !important;\n  max-width: 30px !important;\n  height: 30px !important;\n  min-height: 30px !important;\n  max-height: 30px !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 10px !important;\n  background: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  color: var(--dsw-alias-label-secondary) !important;\n  line-height: 1 !important;\n  overflow: hidden !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_viewsMore > svg {\n  display: block !important;\n  flex: none !important;\n  width: 16px !important;\n  height: 16px !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  position: static !important;\n  color: inherit !important;\n  pointer-events: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_viewsMore::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_viewsMore::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: none !important;\n  box-shadow: none !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_viewsMore:is(:hover, :focus-visible):not(:disabled):not([aria-expanded=\"true\"]):not([aria-pressed=\"true\"]):not(:active) {\n    border: 0 !important;\n    border-radius: 10px !important;\n    background: rgba(var(--gg-neu-hi), 0.24) !important;\n    background-image: none !important;\n    box-shadow: none !important;\n    color: var(--dsw-alias-label-primary) !important;\n  }\n}\n\n/* ---- 23e. Native caption probe + uniform opaque exposed strip ------------\n   The renderer samples --dsw-specific-sidebar-fill and sends it over\n   dsh-desktop:windows-appearance; mainWindow.setTitleBarOverlay() then uses\n   that exact opaque color for native min/max/close. Paint the exposed strip\n   with the same value, edge to edge, with no stripe, divider or shadow. */\nbody.dsh-gg-active[data-ds-dark-theme] {\n  --dsw-specific-sidebar-fill: #15161c !important;\n}\nbody.dsh-gg-active:not([data-ds-dark-theme]) {\n  --dsw-specific-sidebar-fill: color-mix(in srgb, var(--gg-silver-header) 94%, #05070a) !important;\n}\nhtml[data-windows-titlebar] body.dsh-gg-active[data-ds-dark-theme]:has(style[data-get-glass-active]) .mP3x-q_frame::before {\n  background: #15161c !important;\n  background-image: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\nhtml[data-windows-titlebar] body.dsh-gg-active:not([data-ds-dark-theme]):has(style[data-get-glass-active]) .mP3x-q_frame::before {\n  background: color-mix(in srgb, var(--gg-silver-header) 94%, #05070a) !important;\n  background-image: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n/* ======================================================================\n   v2.1.3 — calibrated chat alpha edge, neutral idle report block, Accent-row\n   inset alignment and final Workspaces hover hygiene. No changes to the four\n   verified v2.1.2 dropdown triggers, accordion cards, bottom More or audio.\n   ====================================================================== */\n\n/* ---- 24a. Reports: no-activity idle block is neutral S2, never navy ----- */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active .timeline-block[data-source=\"no-activity\"] {\n  border: 1px solid var(--gg-s2-border) !important;\n  border-inline-start: 1px solid var(--gg-s2-border) !important;\n  background: var(--gg-s2-fill) !important;\n  background-image: var(--gg-s2-fill) !important;\n  box-shadow:\n    var(--gg-s2-shadow),\n    inset 2px 0 0 rgba(var(--gg-neu-hi), 0.22) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active .timeline-block[data-source=\"no-activity\"] :is(\n  .timeline-block-copy,\n  .timeline-block-open,\n  .timeline-block-mark\n) {\n  color: var(--dsw-alias-label-primary) !important;\n  text-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active .timeline-block[data-source=\"no-activity\"] .timeline-block-time {\n  color: var(--dsw-alias-label-secondary) !important;\n  text-shadow: none !important;\n}\n\n/* ---- 24b. Accent row: same horizontal inset as card headers/inner rows -- */\n.dsh-gg-card .dsh-gg-controls.dsh-gg-appearance-controls > .dsh-gg-accent-row,\n.dsh-gg-card .dsh-gg-accent-row {\n  box-sizing: border-box !important;\n  width: 100% !important;\n  padding-inline: 16px !important;\n}\n\n/* ---- 24c. Workspaces View Options: final authority ----------------------\n   Root cause of the stubborn box: the generic sidebar ghost hover at\n   \"---- 20b\" matched the GAkraW icon through\n   sidebar_root button[aria-haspopup]:is(:hover,:focus,:focus-visible,\n   :focus-within,:active,[aria-expanded],[data-state=open]) and painted\n   rgba(neu-hi,.24) plus TWO inset hairlines. Its :focus-within/:focus forms\n   also kept the wash after the pointer moved away. v2.1.1's workspace hover\n   overrode the fill but retained an inset top hairline.\n   This five-class authority always clears the closed button, then applies a\n   single quiet neutral wash only for real hover/focus-visible. No ring or\n   hairline on hover; gem rim appears only while actually open/pressed. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions,\n  .GAkraW_headerActionsHidden,\n  .GAkraW_headerActions button,\n  .GAkraW_headerActions [role=\"button\"],\n  .GAkraW_root button[class*=\"iconButton\"],\n  .GAkraW_root button[class*=\"headerActions\"]\n) {\n  border: 0 !important;\n  border-color: transparent !important;\n  border-radius: 0 !important;\n  background: none !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  text-shadow: none !important;\n  outline-color: var(--gg-accent-focus, var(--gg-accent-mid));\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions,\n  .GAkraW_headerActionsHidden,\n  .GAkraW_headerActions button,\n  .GAkraW_headerActions [role=\"button\"]\n)::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions,\n  .GAkraW_headerActionsHidden,\n  .GAkraW_headerActions button,\n  .GAkraW_headerActions [role=\"button\"]\n)::after,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions button\n) *::before,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions button\n) *::after {\n  content: none !important;\n  display: none !important;\n  border: 0 !important;\n  background: none !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions button\n) * {\n  background: none !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n@media (hover: hover) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n    .GAkraW_iconButton,\n    .GAkraW_headerActions button\n  ):is(:hover, :focus-visible):not(:disabled):not([aria-expanded=\"true\"]):not([data-state=\"open\"]):not([aria-pressed=\"true\"]) {\n    border: 0 !important;\n    border-radius: 12px !important;\n    background: rgba(var(--gg-neu-hi), 0.12) !important;\n    background-color: rgba(var(--gg-neu-hi), 0.12) !important;\n    background-image: none !important;\n    box-shadow: none !important;\n    text-shadow: none !important;\n    color: var(--dsw-alias-label-primary) !important;\n  }\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active.dsh-gg-active :is(\n  .GAkraW_iconButton,\n  .GAkraW_headerActions button\n):is([aria-expanded=\"true\"], [data-state=\"open\"], [aria-pressed=\"true\"]) {\n  border: 0 !important;\n  border-radius: 12px !important;\n  background: rgba(var(--gg-neu-hi), 0.22) !important;\n  background-color: rgba(var(--gg-neu-hi), 0.22) !important;\n  background-image: none !important;\n  box-shadow: inset 0 0 0 1px var(--gg-active-rim, var(--gg-accent-focus, var(--gg-accent-mid))) !important;\n  text-shadow: none !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n/* ======================================================================\n   v2.1.4 — live-diagnosed fixes.\n   (1) Isolated composerSeat leaves the masked message scroller and is pinned\n       to the already-relative host chat body with runtime-measured geometry.\n   (2) Docked left sidebar / right dock start flat at titlebar y=40.\n   (3) i9XceG_root is a popup ANCHOR wrapper, not a raised surface; its three\n       old theme treatments were removed above. Actual menus remain covered\n       by _4xPJAW_surface / i9XceG_list / portal and S3 raised rules.\n   ====================================================================== */\n\n/* ---- 25a. Reversible isolated composer seat ------------------------------\n   Runtime contract: data-gg-composer-isolated=\"true\" is on relocated\n   .an3WzG_composerSeat itself (last child of .an3WzG_body). Inline vars on\n   that seat carry measured border-box geometry; CSS owns all positioning.\n   The host body is already position:relative. No mask may touch this layer,\n   its progress bars or its composer card; only chat.scrollbody is masked. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .an3WzG_composerSeat[data-gg-composer-isolated=\"true\"] {\n  position: absolute !important;\n  top: auto !important;\n  right: auto !important;\n  bottom: 0 !important;\n  left: var(--gg-composer-isolated-left, 0px) !important;\n  z-index: 9 !important;\n  box-sizing: border-box !important;\n  width: var(--gg-composer-isolated-width, 100%) !important;\n  max-width: none !important;\n  height: auto !important;\n  margin: 0 !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n  -webkit-mask-repeat: initial !important;\n  mask-repeat: initial !important;\n  -webkit-mask-size: auto !important;\n  mask-size: auto !important;\n  pointer-events: auto;\n  will-change: auto !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active .an3WzG_composerSeat[data-gg-composer-isolated=\"true\"] :is(\n  .an3WzG_composerStack,\n  .GRgSLq_card,\n  .timeline-dock,\n  .timeline-dock-bar,\n  .timeline-progress\n) {\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n}\n/* Ancestors of the relocated seat are never masked. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active :is(\n  .an3WzG_root,\n  .an3WzG_body,\n  .an3WzG_viewArea\n) {\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n}\n\n/* v2.1.5 — clear the isolated floating dock/composer inside the message\n   viewport. Runtime publishes the live full rendered seat/stack height + 20px\n   on adoption and ResizeObserver updates. Reserve only bottom padding; leave\n   box-sizing, height, overflow and masks untouched, and keep the v2.1.4\n   scrollBody alpha mask + isolated composerSeat rules above unchanged. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .an3WzG_viewArea {\n  padding-bottom: max(var(--dsh-gg-dock-clearance, 188px), 188px) !important;\n}\n\n/* ======================================================================\n   v2.1.6 — native-height unified composer footprint.\n   Keep all height adaptive (no fixed height on seat/root/card): the merged\n   stack gets a real 7px row gap between the dock row and composer card, and\n   telemetry sits 3px below the root instead of 6px. Extend only the painted\n   island slab/rim upward via --gg-island-dock-height:43px so the one merged\n   paint bridges the flex gap and still starts at the painted dock row top.\n   ====================================================================== */\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .an3WzG_composerStack:has(.timeline-dock) {\n  --dsh-composer-stack-gap: 7px !important;\n  --gg-island-dock-height: 43px !important;\n  row-gap: 7px !important;\n}\nhtml[data-gg-command-island=\"on\"] body.dsh-gg-active .GRgSLq_root > .GRgSLq_dock:not(:empty) {\n  margin-top: 3px !important;\n}\n\n/* Fallback now matches the smaller native-aligned themed footprint. The\n   runtime live value still wins when it is larger than the 182px floor. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active .an3WzG_viewArea {\n  padding-bottom: max(var(--dsh-gg-dock-clearance, 182px), 182px) !important;\n}\n\n/* ---- D. Dock title/track split: readable title, flexible protected track -- */\nbody.dsh-gg-active .timeline-dock-bar > .timeline-dock-title {\n  flex:0 1 auto !important;\n  max-width:clamp(180px,38%,340px) !important;\n  min-width:0 !important;\n  overflow:hidden !important;\n  white-space:nowrap !important;\n  text-overflow:ellipsis !important;\n}\nbody.dsh-gg-active .timeline-dock-bar > .timeline-progress {\n  flex:1 1 auto !important;\n  width:auto !important;\n  min-width:min(180px,42%) !important;\n}\nbody.dsh-gg-active .timeline-dock-bar > .timeline-dock-percent {\n  flex-shrink:0 !important;\n  white-space:nowrap !important;\n}\nbody.dsh-gg-active .timeline-dock-bar button {\n  flex:0 0 auto !important;\n}\nbody.dsh-gg-active .timeline-dock-bar {\n  column-gap:8px;\n}\n\n/* ---- F. Hero glow covers overall, overview and dock hero bars ------------ */\nhtml:has(body.dsh-gg-active) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-status=\"active\"] {\n  box-shadow:var(--gg-progress-shadow),0 0 16px -5px var(--gg-progress-glow) !important;\n}\nhtml[data-gg-hero-glow=\"off\"]:has(body.dsh-gg-active) :is(.timeline-overall,.timeline-overview,.timeline-dock) .timeline-progress[data-status=\"active\"] {\n  box-shadow:var(--gg-progress-shadow) !important;\n}\n\n/* ---- E. Dark progress wells: Neutral exact grey, Cool blue-grey ---------- */\nhtml[data-gg-tint=\"neutral\"] body.dsh-gg-active[data-ds-dark-theme] {\n  --gg-progress-track:rgba(190,190,190,.17) !important;\n  --gg-progress-border:rgba(220,220,220,.42) !important;\n}\nhtml[data-gg-tint=\"cool\"] body.dsh-gg-active[data-ds-dark-theme] {\n  --gg-progress-track:rgba(184,198,214,.17) !important;\n  --gg-progress-border:rgba(220,232,246,.42) !important;\n}\n\n/* ======================================================================\n   v2.2.3 — ONE shared Settings dropdown implementation.\n   Runtime attaches generic classes to Accent, Completion Cue, Chime Sound and\n   Bar Style triggers/menus/options; inner content differs only (gem swatch,\n   chime speaker/actions, optional hue note). Dense ~98.5% popover fill prevents\n   page controls bleeding through. Dark/Neutral greys stay neutral; Cool and\n   Light resolve through the same runtime neutral RGB tokens.\n   ====================================================================== */\n.dsh-gg-select-picker {\n  position: relative;\n  z-index: 1;\n  flex: none;\n  box-sizing: border-box;\n  width: 208px;\n  max-width: 100%;\n  min-width: 0;\n}\n.dsh-gg-select-picker:has(.dsh-gg-select-menu),\n.dsh-gg-select-picker.dsh-gg-accent-open {\n  z-index: 140;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-select-trigger {\n  box-sizing: border-box;\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  height: 32px;\n  margin: 0;\n  padding: 0 30px 0 10px;\n  border: 1px solid rgba(var(--gg-neu-hi), 0.34) !important;\n  border-radius: 10px;\n  outline: 0;\n  background-color: rgba(var(--gg-neu-lo), 0.36) !important;\n  background-image: linear-gradient(180deg, rgba(var(--gg-neu-hi), 0.10), transparent 72%) !important;\n  box-shadow: inset 0 1px 0 rgba(var(--gg-neu-hi), 0.18) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 20px;\n  text-align: left;\n  text-shadow: none;\n  cursor: pointer;\n  -webkit-appearance: none;\n  appearance: none;\n  transition: border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-select-trigger:is(:hover, :focus-visible):not(:disabled):not([aria-expanded=\"true\"]) {\n  border-color: rgba(var(--gg-neu-hi), 0.52) !important;\n  background-color: rgba(var(--gg-neu-hi), 0.30) !important;\n  box-shadow: inset 0 1px 0 rgba(var(--gg-neu-hi), 0.24) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-select-trigger:focus-visible,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-select-trigger[aria-expanded=\"true\"] {\n  outline: 0 !important;\n  border-color: var(--gg-accent-focus, var(--gg-accent-mid)) !important;\n  background-color: rgba(var(--gg-neu-hi), 0.32) !important;\n  box-shadow: inset 0 1px 0 rgba(var(--gg-neu-hi), 0.22) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-select-trigger:disabled {\n  opacity: 0.46;\n  cursor: default;\n}\n.dsh-gg-select-trigger .dsh-gg-accent-swatch,\n.dsh-gg-select-trigger > .dsh-gg-chime-icon {\n  flex: none;\n  align-self: center;\n}\n.dsh-gg-select-value {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-gg-select-caret {\n  position: absolute;\n  top: 50%;\n  right: 13px;\n  width: 6px;\n  height: 6px;\n  margin-top: -4px;\n  border-right: 1.5px solid var(--dsw-alias-label-secondary);\n  border-bottom: 1.5px solid var(--dsw-alias-label-secondary);\n  background: none !important;\n  transform: rotate(45deg);\n  pointer-events: none;\n  transition: transform 0.18s var(--ds-ease-in-out), border-color 0.18s ease;\n}\n.dsh-gg-select-trigger[aria-expanded=\"true\"] .dsh-gg-select-caret {\n  margin-top: -1px;\n  border-color: var(--gg-accent-focus, var(--gg-accent-mid));\n  transform: rotate(225deg);\n}\n\n/* Dense raised S3 list surface: ~98.5% neutral RGB fill + crisp rim. */\n.dsh-gg-select-menu {\n  box-sizing: border-box;\n  position: absolute;\n  z-index: 150;\n  top: calc(100% + 6px);\n  right: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  width: max-content;\n  min-width: 208px;\n  max-width: min(300px, calc(100vw - 48px));\n  max-height: min(380px, 46vh);\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(var(--gg-neu-hi), 0.48) transparent;\n  padding: 6px;\n  border: 1px solid rgba(var(--gg-neu-hi), 0.46) !important;\n  border-radius: 12px !important;\n  background-color: rgb(var(--gg-neu-mid)) !important;\n  background-image: linear-gradient(180deg, rgba(var(--gg-neu-hi), 0.985) 0%, rgba(var(--gg-neu-mid), 0.985) 100%) !important;\n  box-shadow: 0 26px 64px -22px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(var(--gg-neu-hi), 0.16), inset 0 1px 0 rgba(var(--gg-neu-hi), 0.24) !important;\n  color: var(--dsw-alias-label-primary) !important;\n  opacity: 1 !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n.dsh-gg-card .dsh-gg-select-menu::-webkit-scrollbar { width: 6px; height: 6px; }\n.dsh-gg-card .dsh-gg-select-menu::-webkit-scrollbar-track { margin: 6px 0; background: transparent; }\n.dsh-gg-card .dsh-gg-select-menu::-webkit-scrollbar-thumb {\n  border: 0 !important;\n  border-radius: 999px !important;\n  background-color: rgba(var(--gg-neu-hi), 0.48) !important;\n  background-clip: padding-box !important;\n}\n.dsh-gg-select-option,\n.dsh-gg-select-action {\n  box-sizing: border-box;\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 34px;\n  margin: 0;\n  padding: 7px 10px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  outline: none;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 20px;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;\n}\n.dsh-gg-select-option:is(:hover, :focus-visible, [data-active=\"true\"]),\n.dsh-gg-select-action:is(:hover, :focus-visible) {\n  border-color: rgba(var(--gg-neu-hi), 0.28);\n  background: rgba(var(--gg-neu-hi), 0.18);\n  color: var(--dsw-alias-label-primary);\n}\n.dsh-gg-select-option[aria-selected=\"true\"] {\n  border: 1px solid var(--gg-accent-focus, var(--gg-accent-mid)) !important;\n  background: linear-gradient(180deg, rgba(var(--gg-neu-hi), 0.32), rgba(var(--gg-neu-hi), 0.20)) !important;\n  color: var(--dsw-alias-label-primary) !important;\n}\n.dsh-gg-select-option[aria-selected=\"true\"]:is(:hover, :focus-visible, [data-active=\"true\"]) {\n  background: linear-gradient(180deg, rgba(var(--gg-neu-hi), 0.40), rgba(var(--gg-neu-hi), 0.24)) !important;\n}\n.dsh-gg-select-option:focus-visible,\n.dsh-gg-select-action:focus-visible {\n  outline: 2px solid var(--gg-accent-focus, var(--gg-accent-mid));\n  outline-offset: -2px;\n}\n.dsh-gg-select-option-name {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-gg-select-option-note {\n  flex: none;\n  margin-left: auto;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-weight: 500;\n  letter-spacing: 0.015em;\n}\n.dsh-gg-select-check {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 16px;\n  margin-left: auto;\n  color: var(--gg-accent-focus, var(--gg-accent-mid));\n  font-size: 13px;\n  font-weight: 700;\n  line-height: 16px;\n}\n.dsh-gg-select-option-note + .dsh-gg-select-check { margin-left: 2px; }\n.dsh-gg-select-divider {\n  flex: none;\n  align-self: stretch;\n  height: 1px;\n  margin: 4px 6px;\n  border: 0;\n  background: rgba(var(--gg-neu-hi), 0.22);\n}\n.dsh-gg-select-action {\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 1px;\n  min-height: 36px;\n}\n.dsh-gg-select-action-label {\n  display: block;\n  color: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 18px;\n}\n.dsh-gg-select-action-hint {\n  display: block;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10.5px;\n  font-weight: 400;\n  line-height: 15px;\n}\n.dsh-gg-select-action[data-action=\"remove\"] { color: var(--dsw-alias-label-secondary); }\n.dsh-gg-select-action[data-action=\"remove\"]:is(:hover, :focus-visible) { color: var(--dsw-alias-label-primary); }\n\n/* v2.2.3 polish — static native caption seam discipline. The fixed vignette\n   keeps its full-app gradient geometry but never paints over the top Windows\n   caption strip; the final opaque titlebar colour matches the native overlay\n   colour published through --dsw-specific-sidebar-fill. No filters/backdrops. */\nhtml[data-windows-titlebar] body.dsh-gg-active #dsh-gg-backdrop::after {\n  -webkit-clip-path: inset(var(--dsh-windows-titlebar-height, 40px) 0 0 0);\n  clip-path: inset(var(--dsh-windows-titlebar-height, 40px) 0 0 0);\n}\n\n/* ======================================================================\n   v2.2.3 — four-accordion Settings layout polish (CSS only).\n   Runtime structure: Background / Glass & Surface / Progress Bars /\n   Completion Alerts. Shared dropdown and Facet/Off progress rules untouched.\n   ====================================================================== */\n\n/* 1. Background: image banner is the header; Reset floats cleanly top-right.\n   No copy/note placeholder participates in spacing. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-accordion { margin-top:0; padding-top:0; border-top:0; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-accordion:has(> .dsh-gg-backdrop-banner) { margin-top:0 !important; padding-top:0 !important; border-top:0 !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner {\n  position:relative !important;\n  display:flex !important;\n  align-items:stretch !important;\n  justify-content:flex-end !important;\n  gap:0 !important;\n  box-sizing:border-box !important;\n  width:100% !important;\n  min-width:0 !important;\n  min-height:36px;\n  margin:0 0 12px !important;\n  padding:0 !important;\n  overflow:hidden !important;\n  border:1px solid rgba(var(--gg-neu-hi),.24) !important;\n  border-radius:14px !important;\n  background-color:rgba(var(--gg-neu-lo),.28) !important;\n  background-image:var(--gg-s2-fill) !important;\n  box-shadow:inset 0 1px 0 rgba(var(--gg-neu-hi),.14) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-preview {\n  position:relative !important;\n  flex:1 1 100% !important;\n  box-sizing:border-box !important;\n  width:100% !important;\n  height:112px !important;\n  margin:0 !important;\n  border:0 !important;\n  border-radius:0 !important;\n  background:rgba(var(--gg-neu-lo),.42) !important;\n  box-shadow:none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-preview img { display:block !important; width:100% !important; height:100% !important; object-fit:cover !important; object-position:center !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-reset,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-head .dsh-gg-backdrop-reset {\n  position:absolute !important;\n  top:8px !important;\n  right:8px !important;\n  z-index:3 !important;\n  display:inline-flex !important;\n  align-items:center !important;\n  justify-content:center !important;\n  flex:none !important;\n  box-sizing:border-box !important;\n  width:auto !important;\n  height:26px !important;\n  margin:0 !important;\n  padding:0 10px !important;\n  border:1px solid rgba(var(--gg-neu-hi),.34) !important;\n  border-radius:999px !important;\n  outline:none !important;\n  background:rgba(var(--gg-neu-lo),.88) !important;\n  background-image:linear-gradient(180deg,rgba(var(--gg-neu-hi),.14),transparent) !important;\n  box-shadow:0 4px 12px -4px rgba(0,0,0,.46),inset 0 1px 0 rgba(var(--gg-neu-hi),.20) !important;\n  color:var(--dsw-alias-label-primary) !important;\n  font-size:11.5px !important;\n  font-weight:600 !important;\n  line-height:20px !important;\n  white-space:nowrap !important;\n  -webkit-backdrop-filter:none !important;\n  backdrop-filter:none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-reset:is(:hover,:focus-visible):not(:disabled) {\n  border-color:rgba(var(--gg-neu-hi),.52) !important;\n  background:rgba(var(--gg-neu-mid),.94) !important;\n  color:var(--dsw-alias-label-primary) !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-reset:focus-visible,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-reset:focus-visible { outline:2px solid var(--gg-accent-focus,var(--gg-accent-mid)) !important; outline-offset:-2px !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-banner > .dsh-gg-backdrop-reset:disabled { opacity:.42 !important; cursor:default !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-accordion .dsh-gg-backdrop-actions {\n  display:flex !important;align-items:center !important;flex-wrap:wrap !important;gap:8px 10px !important;min-width:0 !important;\n  margin:0 0 10px !important;padding:0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-accordion .dsh-gg-url-form { margin:0 0 10px !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-hint:empty { display:none !important; margin:0 !important; padding:0 !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-accordion > .dsh-gg-controls { margin-top:10px !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-copy,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-backdrop-note { display:none !important; margin:0 !important; }\n\n/* 2. Glass & Surface: one control stack, subtle full-width neutral divider\n   before the two switch rows. Uses runtime neutral RGB tokens in every tone. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-controls > .dsh-gg-controls-divider {\n  display:block !important;\n  box-sizing:border-box !important;\n  flex:none !important;\n  align-self:stretch !important;\n  width:100% !important;\n  min-width:0 !important;\n  height:1px !important;\n  margin:3px 0 1px !important;\n  padding:0 !important;\n  border:0 !important;\n  border-radius:999px !important;\n  background-color:rgba(var(--gg-neu-hi),.14) !important;\n  background-image:linear-gradient(90deg,rgba(var(--gg-neu-hi),.04) 0%,rgba(var(--gg-neu-hi),.24) 16%,rgba(var(--gg-neu-hi),.24) 84%,rgba(var(--gg-neu-hi),.04) 100%) !important;\n  box-shadow:none !important;\n  pointer-events:none !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-controls > .dsh-gg-controls-divider + .dsh-gg-switch-row { padding-top:7px !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-controls > .dsh-gg-controls-divider ~ .dsh-gg-switch-row { padding-bottom:7px !important; border-bottom:0 !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-controls > .dsh-gg-controls-divider ~ .dsh-gg-switch-row:last-child { padding-bottom:2px !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-controls > :is(.dsh-gg-segment-row,.dsh-gg-slider-row,.dsh-gg-select-row,.dsh-gg-switch-row) { min-width:0 !important; }\n\n/* 3. Progress Bars intentionally inherits all existing spacing. */\n\n/* 4. Completion Alerts: Chime Sound trigger and Test button sit side-by-side\n   in one row, matching 32px height/radius. Picker flexes, never overlaps. */\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] {\n  display:flex !important;\n  align-items:center !important;\n  justify-content:flex-start !important;\n  flex-wrap:nowrap !important;\n  gap:8px !important;\n  box-sizing:border-box !important;\n  width:100% !important;\n  min-width:0 !important;\n  margin:0 !important;\n  padding:8px 0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-chime-label {\n  flex:0 1 auto !important;\n  min-width:0 !important;\n  margin:0 !important;\n  overflow:hidden !important;\n  text-overflow:ellipsis !important;\n  white-space:nowrap !important;\n  color:var(--dsw-alias-label-primary) !important;\n  font-size:13px !important;\n  font-weight:500 !important;\n  line-height:20px !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-select-picker {\n  position:relative !important;\n  flex:1 1 112px !important;\n  width:auto !important;\n  min-width:0 !important;\n  max-width:208px !important;\n  margin:0 !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-select-picker > .dsh-gg-select-trigger { min-width:0 !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-chime-test,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row--test-only > .dsh-gg-chime-test {\n  display:inline-flex !important;\n  align-items:center !important;\n  justify-content:center !important;\n  flex:0 0 auto !important;\n  box-sizing:border-box !important;\n  height:32px !important;\n  min-height:32px !important;\n  margin:0 !important;\n  padding:0 12px !important;\n  border-radius:10px !important;\n  font-size:12px !important;\n  font-weight:600 !important;\n  line-height:20px !important;\n  white-space:nowrap !important;\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-chime-test { min-width:52px !important; }\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row.dsh-gg-chime-row--test-only {\n  display:flex !important;\n  align-items:center !important;\n  justify-content:flex-end !important;\n  flex-wrap:nowrap !important;\n  gap:0 !important;\n  box-sizing:border-box !important;\n  width:100% !important;\n  min-width:0 !important;\n  margin:0 !important;\n  padding:8px 0 6px !important;\n}\n/* The former bottom Test row is no longer emitted; keep its hooks inert. */\n.dsh-gg-cue-actions,\nhtml[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-cue-actions { display:none !important; margin:0 !important; padding:0 !important; }\n\n@media (max-width: 340px) {\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] { gap:6px !important; }\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-select-picker { flex-basis:96px !important; }\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .dsh-gg-chime-row[data-setting=\"chimeSound\"] > .dsh-gg-chime-test { padding-inline:10px !important; min-width:48px !important; }\n}\n\n/* ======================================================================\n   v2.2.4 — native shared-surface token bridge.\n   Native DSH Appearance tiles/buttons and Trajectory panes consume shared\n   --dsw-alias-bg-* tokens. While wallpaper is active the host override layer\n   previously painted those as navy. Rebind only those shared background\n   tokens on the active themed body, from the runtime tint-aware neutral RGB\n   ramp: Neutral becomes true equal-channel graphite/brushed silver, Cool\n   keeps only its subtle blue-grey slate. Semantic icon/badge colors and\n   selected/hover/focus interaction tokens are deliberately untouched.\n   Low-specificity declarations: no extra :has, selectors or !important.\n   ====================================================================== */\nhtml[data-gg-bar-style]:root body.dsh-gg-active[data-ds-dark-theme] {\n  --dsw-alias-bg-layer-1: rgba(var(--gg-neu-mid), .94);\n  --dsw-alias-bg-layer-2: rgba(var(--gg-neu-lo), .975);\n  --dsw-alias-bg-layer-3: rgba(var(--gg-neu-hi), .90);\n  --dsw-alias-bg-layer-4: rgba(var(--gg-neu-hi), .96);\n  --dsw-alias-bg-overlay: rgba(var(--gg-neu-lo), .975);\n  --dsw-alias-bg-module-platform: rgba(var(--gg-neu-mid), .94);\n  --dsw-alias-card-fill: rgba(var(--gg-neu-hi), .92);\n  --dsw-alias-card-fill-hover: color-mix(in srgb, rgb(var(--gg-neu-hi)) 90%, #ffffff);\n}\nhtml[data-gg-bar-style]:root body.dsh-gg-active:not([data-ds-dark-theme]) {\n  --dsw-alias-bg-layer-1: rgba(var(--gg-neu-mid), .94);\n  --dsw-alias-bg-layer-2: rgba(var(--gg-neu-hi), .97);\n  --dsw-alias-bg-layer-3: rgba(var(--gg-neu-hi), .94);\n  --dsw-alias-bg-layer-4: rgba(var(--gg-neu-lo), .88);\n  --dsw-alias-bg-overlay: rgba(var(--gg-neu-hi), .97);\n  --dsw-alias-bg-module-platform: rgba(var(--gg-neu-mid), .94);\n  --dsw-alias-card-fill: rgba(var(--gg-neu-hi), .94);\n  --dsw-alias-card-fill-hover: color-mix(in srgb, rgb(var(--gg-neu-hi)) 85%, #ffffff);\n}\n\n/* ======================================================================\n   v2.2.4 — OS accessibility preferences are unconditional.\n   Reduced transparency is consolidated here, after every normal and\n   wallpaper/material layer, so opaque text surfaces always win regardless\n   of Reading Protection=\"off\", density presets, Surface Opacity, background\n   blur/dim or other runtime profile variables. Solid tokens are fixed\n   palette colours, never alpha-mixed with --gg-surf/--gg-alpha-*.\n   ====================================================================== */\n@media (prefers-reduced-transparency: reduce) {\n  html body.dsh-gg-active {\n    --dsw-menu-backdrop-filter: none !important;\n    --dsw-mask-blur: none !important;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .wtg9ga_root:not(.wtg9ga_collapsed)::before {\n    background: var(--gg-sidebar-solid) !important;\n    -webkit-backdrop-filter: none;\n    backdrop-filter: none;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_root {\n    background: rgb(var(--gg-neu-lo)) !important;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank),\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .xMeOpW_root,\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active [class*=\"_0b_jRq_bubble\"],\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .AnXs9G_panel,\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .YND1Ca_dialog {\n    -webkit-backdrop-filter: none;\n    backdrop-filter: none;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .GRgSLq_card {\n    background: var(--gg-composer-solid) !important;\n    border-color: var(--gg-glass-border) !important;\n    -webkit-backdrop-filter: none;\n    backdrop-filter: none;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .GRgSLq_card::before {\n    display: none;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .xMeOpW_root {\n    background: var(--gg-assistant-solid) !important;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .AnXs9G_panel {\n    background: var(--gg-panel-solid) !important;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .YND1Ca_dialog {\n    background: var(--gg-dialog-solid) !important;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active .an3WzG_header:not(.an3WzG_headerBlank) {\n    background: var(--gg-header-solid) !important;\n  }\n\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active [class*=\"_0b_jRq_bubble\"] {\n    background: var(--gg-bubble-solid) !important;\n  }\n\n  /* Native Appearance tiles/module buttons and Trajectory viewport, toolbar,\n     search, plot, history and split/table surfaces consume these shared\n     tokens. Under OS reduced transparency they resolve to solid opaque\n     palette RGB values, never alpha or tinted navy. Higher specificity than\n     the normal bridge above; semantic icons/badges remain untouched. */\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active[data-ds-dark-theme] {\n    --dsw-alias-bg-layer-1: rgb(var(--gg-neu-mid)) !important;\n    --dsw-alias-bg-layer-2: rgb(var(--gg-neu-lo)) !important;\n    --dsw-alias-bg-layer-3: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-bg-layer-4: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-bg-overlay: rgb(var(--gg-neu-lo)) !important;\n    --dsw-alias-bg-module-platform: rgb(var(--gg-neu-mid)) !important;\n    --dsw-alias-card-fill: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-card-fill-hover: color-mix(in srgb, rgb(var(--gg-neu-hi)) 90%, #ffffff) !important;\n  }\n  html[data-gg-bar-style]:root body.dsh-gg-active.dsh-gg-active.dsh-gg-active:not([data-ds-dark-theme]) {\n    --dsw-alias-bg-layer-1: rgb(var(--gg-neu-mid)) !important;\n    --dsw-alias-bg-layer-2: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-bg-layer-3: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-bg-layer-4: rgb(var(--gg-neu-lo)) !important;\n    --dsw-alias-bg-overlay: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-bg-module-platform: rgb(var(--gg-neu-mid)) !important;\n    --dsw-alias-card-fill: rgb(var(--gg-neu-hi)) !important;\n    --dsw-alias-card-fill-hover: color-mix(in srgb, rgb(var(--gg-neu-hi)) 85%, #ffffff) !important;\n  }\n}";
    const DARK_TOKENS = {"--dsw-alias-bg-base":"rgba(12, 14, 18, 0.20)","--dsw-alias-bg-document-preview":"rgba(18, 20, 25, 0.56)","--dsw-alias-bg-document-selection":"rgba(210, 220, 232, 0.24)","--dsw-alias-bg-presentation-stage":"#060708","--dsw-alias-bg-layer-1":"rgba(52, 58, 68, 0.20)","--dsw-alias-bg-layer-2":"rgba(22, 28, 38, 0.985)","--dsw-alias-bg-layer-3":"rgba(58, 66, 79, 0.22)","--dsw-alias-bg-layer-4":"rgba(78, 84, 96, 0.21)","--dsw-alias-bg-overlay":"rgba(24, 31, 42, 0.94)","--dsw-alias-bg-module-platform":"rgba(48, 54, 65, 0.18)","--dsw-alias-bg-skeleton":"rgba(230, 236, 245, 0.08)","--dsw-alias-bg-multi-select":"rgba(55, 61, 72, 0.40)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.22)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-photo":"rgba(0, 0, 0, 0.84)","--dsw-alias-bg-mask-drop":"rgba(18, 20, 25, 0.54)","--dsw-alias-border-l1":"rgba(235, 240, 248, 0.09)","--dsw-alias-border-l2":"rgba(225, 232, 242, 0.16)","--dsw-alias-border-l3":"rgba(225, 234, 245, 0.24)","--dsw-alias-border-l4":"rgba(232, 240, 250, 0.32)","--dsw-alias-border-l2-darkmode-thin":"rgba(225, 232, 242, 0.14)","--dsw-alias-border-selected":"#d7dde7","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.10)","--dsw-alias-border-inverted2":"rgba(255, 255, 255, 0.14)","--dsw-alias-brand-primary":"#e7eaf0","--dsw-alias-brand-primary-invert":"#111419","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c2d2e3","--dsw-alias-brand-text":"#f2f4f7","--dsw-alias-button-primary-fill":"#e4e8ee","--dsw-alias-button-primary-hover":"#f7f8fa","--dsw-alias-button-primary-dimmed":"rgba(180, 188, 200, 0.26)","--dsw-alias-button-info-fill":"#4f6074","--dsw-alias-button-info-hover":"#5c7086","--dsw-alias-button-contrast-fill":"#e4e8ee","--dsw-alias-button-elevated-fill":"rgba(255, 255, 255, 0.065)","--dsw-alias-button-floating-fill":"rgba(39, 43, 51, 0.60)","--dsw-alias-button-floating-hover":"rgba(61, 67, 78, 0.68)","--dsw-alias-button-ghost-active-border":"rgba(224, 231, 240, 0.40)","--dsw-alias-button-ghost-active-fill":"rgba(224, 231, 240, 0.085)","--dsw-alias-button-ghost-active-hover":"rgba(224, 231, 240, 0.13)","--dsw-alias-button-tool-bar-fill-invisible":"rgba(8, 10, 14, 0.30)","--dsw-alias-button-tool-bar-fill":"rgba(42, 47, 56, 0.42)","--dsw-alias-button-tool-bar-hover":"rgba(72, 79, 91, 0.52)","--dsw-alias-appearance-selected-fill":"rgba(228, 233, 240, 0.085)","--dsw-alias-appearance-selected-border":"#cbd3df","--dsw-alias-card-fill":"rgba(50, 56, 66, 0.20)","--dsw-alias-card-fill-hover":"rgba(80, 89, 104, 0.28)","--dsw-alias-card-tile-fill":"rgba(230, 233, 240, 0.05)","--dsw-alias-label-primary":"#f7f8fa","--dsw-alias-label-secondary":"#d8dce2","--dsw-alias-label-tertiary":"#bcc2cc","--dsw-alias-label-caption":"#b8bec9","--dsw-alias-label-dimmed":"rgba(230, 234, 240, 0.72)","--dsw-alias-label-on-color":"#f8fafc","--dsw-alias-label-primary-inverted":"#111419","--dsw-alias-label-primary-dimmed":"#e0e3e8","--dsw-alias-label-primary-foreground":"#111419","--dsw-alias-label-primary-bluish":"#d7e0eb","--dsw-alias-label-shimmer":"rgba(240, 243, 247, 0.45)","--dsw-alias-label-deep-diving":"#c7d2e0","--dsw-alias-label-deep-diving-shimmer":"#e5eaf0","--dsw-alias-link":"#c4d3e4","--dsw-alias-menu-icon":"#d1d6de","--dsw-alias-state-business-primary":"#cfd8e4","--dsw-alias-state-business-tertiary":"rgba(204, 215, 228, 0.14)","--dsw-alias-state-done-primary":"#b4becd","--dsw-alias-state-error-primary":"#ec9b9b","--dsw-alias-state-error-secondary":"#efb0b0","--dsw-alias-state-idle-primary":"#7c848e","--dsw-alias-state-success-primary":"#86c7a6","--dsw-alias-state-success-secondary":"#a8d9bf","--dsw-alias-state-success-tertiary":"rgba(134, 199, 166, 0.14)","--dsw-alias-state-warn-primary":"#d9b77a","--dsw-alias-state-warn-secondary":"#e8cfa0","--dsw-alias-state-warn-tertiary":"rgba(217, 183, 122, 0.14)","--dsw-alias-state-warn-label":"#e0c58f","--dsw-alias-code-diff-added":"rgba(120, 185, 150, 0.12)","--dsw-alias-code-diff-deleted":"rgba(210, 120, 120, 0.12)","--dsw-alias-file-diff-added-bg":"rgba(43, 61, 54, 0.30)","--dsw-alias-file-diff-added-gutter":"rgba(37, 52, 46, 0.32)","--dsw-alias-file-diff-added-marker":"#86c7a6","--dsw-alias-file-diff-deleted-bg":"rgba(65, 43, 46, 0.30)","--dsw-alias-file-diff-deleted-gutter":"rgba(54, 36, 39, 0.32)","--dsw-alias-file-diff-deleted-marker":"#ec9b9b","--dsw-alias-chart-messages":"#c8d3e0","--dsw-alias-chart-system":"#8c96a5","--dsw-alias-chart-tools":"#b2bccb","--dsw-alias-trajectory-accent":"#d0d9e4","--dsw-alias-hovercard-bg":"rgba(20, 23, 29, 0.70)","--dsw-alias-hovercard-label-primary":"#f1f3f6","--dsw-alias-hovercard-label-secondary":"#cdd2d9","--dsw-alias-hovercard-label-tertiary":"#aeb6c1","--dsw-alias-hovercard-state-done":"#c1cad6","--dsw-alias-hovercard-state-error":"#e9a3a3","--dsw-alias-interactive-bg-hover":"rgba(230, 238, 248, 0.055)","--dsw-alias-interactive-bg-active":"rgba(230, 238, 248, 0.085)","--dsw-alias-interactive-bg-hover-accent":"rgba(220, 230, 242, 0.095)","--dsw-alias-interactive-bg-hover-solid":"rgba(68, 75, 88, 0.42)","--dsw-alias-interactive-bg-hover-danger":"rgba(230, 130, 130, 0.085)","--dsw-alias-markdown-citation":"rgba(180, 190, 205, 0.12)","--dsw-alias-markdown-code-block-banner":"rgba(35, 39, 47, 0.46)","--dsw-alias-markdown-code-block":"rgba(9, 11, 15, 0.44)","--dsw-alias-markdown-code-segment-selected":"rgba(68, 75, 88, 0.44)","--dsw-alias-markdown-code-segment-unselected":"rgba(18, 21, 27, 0.32)","--dsw-alias-markdown-inline-code":"rgba(200, 212, 226, 0.075)","--dsw-alias-markdown-placeholder":"rgba(40, 44, 54, 0.44)","--dsw-alias-markdown-tag":"rgba(100, 110, 124, 0.20)","--dsw-alias-scrollbar-bg-l1":"rgba(210, 220, 232, 0.22)","--dsw-alias-scrollbar-bg-l2":"rgba(210, 220, 232, 0.20)","--dsw-alias-scrollbar-hover-l1":"rgba(220, 228, 238, 0.36)","--dsw-alias-scrollbar-hover-l2":"rgba(220, 228, 238, 0.34)","--dsw-alias-switch-thumb":"#e8ebf0","--dsw-alias-toast-bg":"rgba(24, 27, 34, 0.74)","--dsw-alias-toast-action":"#d1d9e4","--dsw-alias-toast-label":"#f4f5f7","--dsw-alias-tooltip-bg":"rgba(18, 20, 26, 0.80)","--dsw-alias-tooltip-key-bg":"rgba(255, 255, 255, 0.12)","--dsw-alias-tooltip-label":"#f4f5f7","--dsw-alias-menu-group-header-fill":"rgba(25, 33, 45, 0.94)","--dsw-menu-surface-fill":"rgba(22, 29, 40, 0.95)","--dsw-specific-menu":"rgba(22, 29, 40, 0.95)","--dsw-specific-bubble":"rgba(204, 214, 226, 0.085)","--dsw-specific-bubble-highlight":"rgba(255, 255, 255, 0.11)","--dsw-specific-sidebar-fill":"rgba(18, 20, 24, 0.20)","--dsw-specific-sidebar-nav-item-active-accent":"rgba(225, 232, 241, 0.12)","--dsw-specific-sidebar-nav-item-active":"rgba(225, 232, 241, 0.08)","--dsw-specific-sidebar-right-flash":"#e4eaf1","--dsw-specific-selector":"rgba(96, 103, 117, 0.27)","--dsw-specific-tip":"rgba(35, 39, 47, 0.46)","--dsw-specific-guide-hero":"rgba(52, 57, 67, 0.48)","--dsw-specific-input-major":"rgba(24, 28, 36, 0.23)","--dsw-specific-login-input":"rgba(24, 29, 38, 0.25)","--dsw-specific-file-upload-track":"rgba(230, 236, 245, 0.09)","--dsw-shadow-lv3":"0 24px 64px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(255, 255, 255, 0.10)","--dsw-elevation-soft":"0 16px 50px -18px rgba(0, 0, 0, 0.72), 0 0 30px -18px rgba(220, 228, 240, 0.20)","--dsw-elevation-panel":"0 22px 55px -12px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(235, 240, 248, 0.12), 0 0 42px -24px rgba(220, 230, 242, 0.16)","--dsw-elevation-prominent":"0 40px 110px -22px rgba(0, 0, 0, 0.84), 0 0 0 1px rgba(235, 240, 248, 0.14), 0 0 78px -36px rgba(220, 230, 242, 0.22)","--dsw-mask-blur":"none","--dsw-menu-backdrop-filter":"none"};
    const LIGHT_TOKENS = {"--dsw-alias-bg-base":"rgba(161, 173, 186, 0.24)","--dsw-alias-bg-document-preview":"rgba(170, 181, 193, 0.82)","--dsw-alias-bg-document-selection":"rgba(30, 41, 55, 0.24)","--dsw-alias-bg-presentation-stage":"#14171c","--dsw-alias-bg-layer-1":"rgba(166, 177, 190, 0.38)","--dsw-alias-bg-layer-2":"rgba(184, 194, 204, 0.975)","--dsw-alias-bg-layer-3":"rgba(152, 164, 178, 0.42)","--dsw-alias-bg-layer-4":"rgba(134, 147, 162, 0.36)","--dsw-alias-bg-overlay":"rgba(184, 194, 204, 0.96)","--dsw-alias-bg-module-platform":"rgba(170, 182, 195, 0.26)","--dsw-alias-bg-skeleton":"rgba(11, 17, 26, 0.12)","--dsw-alias-bg-multi-select":"rgba(138, 151, 166, 0.50)","--dsw-alias-bg-mask-1":"rgba(22, 26, 34, 0.20)","--dsw-alias-bg-mask-2":"rgba(22, 26, 34, 0.10)","--dsw-alias-bg-mask-3":"rgba(22, 26, 34, 0.32)","--dsw-alias-bg-mask-photo":"rgba(10, 13, 18, 0.78)","--dsw-alias-bg-mask-drop":"rgba(168, 180, 193, 0.58)","--dsw-alias-border-l1":"rgba(20, 32, 47, 0.13)","--dsw-alias-border-l2":"rgba(20, 32, 47, 0.20)","--dsw-alias-border-l3":"rgba(20, 32, 47, 0.27)","--dsw-alias-border-l4":"rgba(20, 32, 47, 0.35)","--dsw-alias-border-l2-darkmode-thin":"rgba(20, 32, 47, 0.20)","--dsw-alias-border-selected":"#1e293b","--dsw-alias-border-inverted":"rgba(22, 29, 40, 0.08)","--dsw-alias-border-inverted2":"rgba(22, 29, 40, 0.12)","--dsw-alias-brand-primary":"#0b111a","--dsw-alias-brand-primary-invert":"#e8eef4","--dsw-alias-brand-primary-new-colorprimary-new-color":"#1e293b","--dsw-alias-brand-text":"#0b111a","--dsw-alias-button-primary-fill":"#0b111a","--dsw-alias-button-primary-hover":"#1e293b","--dsw-alias-button-primary-dimmed":"rgba(96, 114, 134, 0.55)","--dsw-alias-button-info-fill":"#1e293b","--dsw-alias-button-info-hover":"#334155","--dsw-alias-button-contrast-fill":"#080d15","--dsw-alias-button-elevated-fill":"rgba(176, 187, 199, 0.40)","--dsw-alias-button-floating-fill":"rgba(166, 178, 191, 0.68)","--dsw-alias-button-floating-hover":"rgba(180, 191, 203, 0.84)","--dsw-alias-button-ghost-active-border":"rgba(17, 28, 42, 0.58)","--dsw-alias-button-ghost-active-fill":"rgba(22, 34, 49, 0.14)","--dsw-alias-button-ghost-active-hover":"rgba(22, 34, 49, 0.22)","--dsw-alias-button-tool-bar-fill-invisible":"rgba(174, 186, 199, 0.42)","--dsw-alias-button-tool-bar-fill":"rgba(168, 180, 194, 0.72)","--dsw-alias-button-tool-bar-hover":"rgba(186, 197, 209, 0.88)","--dsw-alias-appearance-selected-fill":"rgba(188, 199, 210, 0.70)","--dsw-alias-appearance-selected-border":"#1e293b","--dsw-alias-card-fill":"rgba(170, 182, 195, 0.40)","--dsw-alias-card-fill-hover":"rgba(188, 199, 210, 0.58)","--dsw-alias-card-tile-fill":"rgba(158, 170, 184, 0.38)","--dsw-alias-label-primary":"#0b111a","--dsw-alias-label-secondary":"#1e293b","--dsw-alias-label-tertiary":"#263548","--dsw-alias-label-caption":"#263548","--dsw-alias-label-dimmed":"#263548","--dsw-alias-label-on-color":"#f8fafc","--dsw-alias-label-primary-inverted":"#f8fafc","--dsw-alias-label-primary-dimmed":"#1e293b","--dsw-alias-label-primary-foreground":"#f8fafc","--dsw-alias-label-primary-bluish":"#1e293b","--dsw-alias-label-shimmer":"rgba(11, 17, 26, 0.36)","--dsw-alias-label-deep-diving":"#263548","--dsw-alias-label-deep-diving-shimmer":"#27364a","--dsw-alias-link":"#183754","--dsw-alias-menu-icon":"#1e293b","--dsw-alias-state-business-primary":"#40556b","--dsw-alias-state-business-tertiary":"rgba(100, 116, 139, 0.16)","--dsw-alias-state-done-primary":"#4f5c70","--dsw-alias-state-error-primary":"#99313d","--dsw-alias-state-error-secondary":"#9e3642","--dsw-alias-state-idle-primary":"#334155","--dsw-alias-state-success-primary":"#23664e","--dsw-alias-state-success-secondary":"#22664e","--dsw-alias-state-success-tertiary":"rgba(35, 102, 78, 0.15)","--dsw-alias-state-warn-primary":"#7a4d14","--dsw-alias-state-warn-secondary":"#805318","--dsw-alias-state-warn-tertiary":"rgba(122, 77, 20, 0.16)","--dsw-alias-state-warn-label":"#70450f","--dsw-alias-code-diff-added":"rgba(60, 128, 103, 0.13)","--dsw-alias-code-diff-deleted":"rgba(169, 68, 79, 0.11)","--dsw-alias-file-diff-added-bg":"rgba(182, 214, 198, 0.38)","--dsw-alias-file-diff-added-gutter":"rgba(164, 201, 183, 0.42)","--dsw-alias-file-diff-added-marker":"#1f6a52","--dsw-alias-file-diff-deleted-bg":"rgba(226, 187, 195, 0.36)","--dsw-alias-file-diff-deleted-gutter":"rgba(216, 170, 181, 0.42)","--dsw-alias-file-diff-deleted-marker":"#99313d","--dsw-alias-chart-messages":"#64748b","--dsw-alias-chart-system":"#94a3b8","--dsw-alias-chart-tools":"#7c8797","--dsw-alias-trajectory-accent":"#64748b","--dsw-alias-hovercard-bg":"rgba(24, 28, 35, 0.72)","--dsw-alias-hovercard-label-primary":"#f3f4f6","--dsw-alias-hovercard-label-secondary":"#c5cbd4","--dsw-alias-hovercard-label-tertiary":"#9da6b2","--dsw-alias-hovercard-state-done":"#c1cad6","--dsw-alias-hovercard-state-error":"#e9a3a3","--dsw-alias-interactive-bg-hover":"rgba(16, 28, 43, 0.075)","--dsw-alias-interactive-bg-active":"rgba(16, 28, 43, 0.12)","--dsw-alias-interactive-bg-hover-accent":"rgba(30, 41, 55, 0.13)","--dsw-alias-interactive-bg-hover-solid":"rgba(165, 177, 191, 0.56)","--dsw-alias-interactive-bg-hover-danger":"rgba(169, 68, 79, 0.085)","--dsw-alias-markdown-citation":"rgba(30, 41, 55, 0.14)","--dsw-alias-markdown-code-block-banner":"rgba(132, 145, 160, 0.78)","--dsw-alias-markdown-code-block":"rgba(149, 161, 174, 0.72)","--dsw-alias-markdown-code-segment-selected":"rgba(160, 172, 185, 0.74)","--dsw-alias-markdown-code-segment-unselected":"rgba(126, 139, 154, 0.52)","--dsw-alias-markdown-inline-code":"rgba(35, 48, 64, 0.14)","--dsw-alias-markdown-placeholder":"rgba(150, 162, 175, 0.54)","--dsw-alias-markdown-tag":"rgba(35, 48, 64, 0.15)","--dsw-alias-scrollbar-bg-l1":"rgba(30, 41, 55, 0.34)","--dsw-alias-scrollbar-bg-l2":"rgba(30, 41, 55, 0.32)","--dsw-alias-scrollbar-hover-l1":"rgba(30, 41, 55, 0.48)","--dsw-alias-scrollbar-hover-l2":"rgba(30, 41, 55, 0.46)","--dsw-alias-switch-thumb":"#eef2f6","--dsw-alias-toast-bg":"rgba(29, 34, 42, 0.76)","--dsw-alias-toast-action":"#d0d8e3","--dsw-alias-toast-label":"#f9fafb","--dsw-alias-tooltip-bg":"rgba(25, 30, 38, 0.78)","--dsw-alias-tooltip-key-bg":"rgba(226, 234, 243, 0.18)","--dsw-alias-tooltip-label":"#f8fafc","--dsw-alias-menu-group-header-fill":"rgba(178, 188, 199, 0.96)","--dsw-menu-surface-fill":"rgba(188, 197, 207, 0.97)","--dsw-specific-menu":"rgba(188, 197, 207, 0.97)","--dsw-specific-bubble":"rgba(136, 150, 166, 0.40)","--dsw-specific-bubble-highlight":"rgba(202, 211, 221, 0.58)","--dsw-specific-sidebar-fill":"rgba(150, 162, 176, 0.32)","--dsw-specific-sidebar-nav-item-active-accent":"rgba(30, 41, 55, 0.14)","--dsw-specific-sidebar-nav-item-active":"rgba(30, 41, 55, 0.10)","--dsw-specific-sidebar-right-flash":"#64748b","--dsw-specific-selector":"rgba(150, 162, 176, 0.56)","--dsw-specific-tip":"rgba(170, 182, 195, 0.56)","--dsw-specific-guide-hero":"rgba(164, 176, 189, 0.56)","--dsw-specific-input-major":"rgba(154, 166, 180, 0.42)","--dsw-specific-login-input":"rgba(160, 172, 186, 0.46)","--dsw-specific-file-upload-track":"rgba(22, 34, 49, 0.14)","--dsw-shadow-lv3":"0 24px 60px -12px rgba(10, 18, 30, 0.38), 0 0 0 1px rgba(214, 224, 235, 0.58)","--dsw-elevation-soft":"0 18px 45px -18px rgba(10, 18, 30, 0.34), 0 0 30px -17px rgba(130, 146, 164, 0.22)","--dsw-elevation-panel":"0 24px 60px -18px rgba(10, 18, 30, 0.38), 0 0 0 1px rgba(222, 230, 239, 0.68), 0 0 35px -22px rgba(96, 114, 134, 0.24)","--dsw-elevation-prominent":"0 44px 110px -28px rgba(8, 16, 28, 0.48), 0 0 0 1px rgba(226, 233, 241, 0.78), 0 0 80px -38px rgba(96, 114, 134, 0.32)","--dsw-mask-blur":"none","--dsw-menu-backdrop-filter":"none"};

    const LOCALE_NS = SCHEMA.localeNamespace;
    const TOKEN_SOURCE = SCHEMA.tokenSource;

    // The host keeps the durable light/dark/system preference. We layer our
    // glass palette over whichever native scheme is resolved: dark for dark,
    // light for light. This survives settings hydration and font writes,
    // and native Appearance keeps working as the palette switch.
    const GLASS_TOKENS = Object.freeze(Object.fromEntries(
      [...new Set([...Object.keys(DARK_TOKENS), ...Object.keys(LIGHT_TOKENS)])].map((name) => [
        name,
        {
          light: LIGHT_TOKENS[name] ?? DARK_TOKENS[name],
          dark: DARK_TOKENS[name] ?? LIGHT_TOKENS[name],
        },
      ]),
    ));

    // -----------------------------------------------------------------------
    // Backdrop constants and policy. Tune the scrim floors here; the sliders
    // always retain and display the raw user-selected dim percentage.
    // -----------------------------------------------------------------------
    const BACKDROP_SETTINGS_KEY = SCHEMA.settings.key;
    // The previous settings key is reconstructed from base64 so no retired
    // branding appears anywhere in this module. It is read only when the new
    // key is absent, then migrated once into the new key and left untouched.
    const LEGACY_BACKDROP_SETTINGS_KEY_B64 = SCHEMA.settings.legacyKeyBase64;
    // Version 1-5 profiles were keyed by the retired palette ids; decode those
    // two keys at runtime without embedding the retired words in source.
    const LEGACY_PROFILE_KEYS = Object.freeze({
      dark: decodeBase64Text(SCHEMA.settings.legacyProfileKeys.darkBase64),
      light: decodeBase64Text(SCHEMA.settings.legacyProfileKeys.lightBase64),
    });
    // Version 6 is the gemstone-accent and Dark/Light schema. Versions 1-5
    // migrate in memory; the new key intentionally stays stable for upgrades.
    const CORRUPT_BACKDROP_BACKUP_KEY = SCHEMA.settings.corruptBackupKey;
    const MAX_CORRUPT_BACKUP_LENGTH = SCHEMA.settings.maxCorruptBackupLength;
    const BACKDROP_SETTINGS_VERSION = SCHEMA.settings.version;
    const M4_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m4;
    const M32_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m32;
    const M31_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m31;
    const M3_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m3;
    const LEGACY_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.initial;
    const DEFAULT_CUSTOM_ACCENT_HEX = SCHEMA.defaults.customAccentHex;
    const BACKDROP_DEFAULTS = Object.freeze({ version: BACKDROP_SETTINGS_VERSION, ...SCHEMA.defaults });
    const DEFAULT_ACCENT_PRESET = BACKDROP_DEFAULTS.accentPreset;
    const PROFILE_IDS = Object.freeze(['dark', 'light']);
    const PROFILE_FIELD_MAP = Object.freeze(Object.fromEntries(SCHEMA.profileFields.map((field) => [field.key, field])));
    const PROFILE_DEFAULTS = Object.freeze(Object.fromEntries(SCHEMA.profileFields.map((field) => [field.key, field.default])));
    // M3.1 tiers: surfaceOpacity is the structural-pane opacity. CSS derives
    // a higher floating-overlay tier (composer, dock, popovers) from it.
    const GLASS_DENSITY_PRESETS = SCHEMA.glassDensityPresets;
    // Saved M3 v2 presets used a different scalar. Migrate only untouched
    // preset tuples; custom mixes and manually tuned blur/dim stay intact.
    const LEGACY_GLASS_SURFACES = SCHEMA.legacyDensitySurfaces;
    const DENSITY_TUNING_KEYS = Object.freeze(SCHEMA.profileFields.filter((field) => field.densityTuned).map((field) => field.key));
    const GLASS_DENSITY_IDS = PROFILE_FIELD_MAP.glassDensity.allowed;
    // UI / persistence order is the rainbow order; the raw curated identities
    // remain available for every id except custom, which derives from the
    // persisted customAccentHex through the same polarity HSL tuning.
    const ACCENT_PRESET_IDS = SCHEMA.accents.presets;
    const LEGACY_ACCENT_ID_MAP = SCHEMA.accents.legacyMap;
    const BAR_STYLE_IDS = PROFILE_FIELD_MAP.barStyle.allowed;
    const LEGACY_BAR_STYLE_MAP = SCHEMA.legacyBarStyles || Object.freeze({});
    const LEGACY_BAR_MODE_MAP = SCHEMA.legacyBarModes || Object.freeze({});
    const TINT_CAST_IDS = PROFILE_FIELD_MAP.tintCast.allowed;
    const LEGACY_TINT_CAST_MAP = SCHEMA.legacyTintCasts || Object.freeze({});
    const COMPLETION_CUE_IDS = PROFILE_FIELD_MAP.completionCue.allowed;
    const NUMERIC_PROFILE_RANGES = Object.freeze(Object.fromEntries(
      SCHEMA.profileFields.filter((field) => field.kind === 'integer')
        .map((field) => [field.key, Object.freeze({ min: field.min, max: field.max })]),
    ));
    const BOOLEAN_PROFILE_FIELDS = Object.freeze(SCHEMA.profileFields.filter((field) => field.kind === 'boolean').map((field) => field.key));
    const FLOW_DURATION_SLOW_SECONDS = SCHEMA.motion.durationSlowSeconds;
    const FLOW_DURATION_BRISK_SECONDS = SCHEMA.motion.durationBriskSeconds;
    const SLOW_ACCENT_DURATION_DEFAULT_SECONDS = 2.2;
    const BAR_MOTION_BASE_SECONDS = SCHEMA.motion.barBaseSeconds;
    // M5 gemstone identities: thirteen distinct curated raw triples for the
    // smoked-jewel Dark and frosted Light materials. The polarity tuning below
    // uses each resolved palette's middle raw hex as the HSL seed and emits
    // low-glare jewel stops in Dark and airy frosted tints in Light.
    const ACCENT_PALETTES = Object.freeze({
      ruby: Object.freeze({
        dark: Object.freeze(['#7F1D1D', '#DC2626', '#FCA5A5']),
        light: Object.freeze(['#991B1B', '#DC2626', '#F87171']),
      }),
      carnelian: Object.freeze({
        dark: Object.freeze(['#9A3412', '#EA580C', '#FDBA74']),
        light: Object.freeze(['#C2410C', '#EA580C', '#FB923C']),
      }),
      amber: Object.freeze({
        dark: Object.freeze(['#B45309', '#F59E0B', '#FCD34D']),
        light: Object.freeze(['#B45309', '#D97706', '#F59E0B']),
      }),
      citrine: Object.freeze({
        dark: Object.freeze(['#A16207', '#EAB308', '#FDE047']),
        light: Object.freeze(['#A16207', '#CA8A04', '#FDE047']),
      }),
      peridot: Object.freeze({
        dark: Object.freeze(['#4D7C0F', '#84CC16', '#BEF264']),
        light: Object.freeze(['#3F6212', '#65A30D', '#A3E635']),
      }),
      emerald: Object.freeze({
        dark: Object.freeze(['#047857', '#10B981', '#6EE7B7']),
        light: Object.freeze(['#047857', '#059669', '#34D399']),
      }),
      turquoise: Object.freeze({
        dark: Object.freeze(['#0F766E', '#14B8A6', '#5EEAD4']),
        light: Object.freeze(['#0F766E', '#0D9488', '#2DD4BF']),
      }),
      aquamarine: Object.freeze({
        dark: Object.freeze(['#0284C7', '#38BDF8', '#7DD3FC']),
        light: Object.freeze(['#0284C7', '#0EA5E9', '#38BDF8']),
      }),
      sapphire: Object.freeze({
        dark: Object.freeze(['#1D4ED8', '#3B82F6', '#93C5FD']),
        light: Object.freeze(['#1D4ED8', '#2563EB', '#60A5FA']),
      }),
      tanzanite: Object.freeze({
        dark: Object.freeze(['#312E81', '#4F46E5', '#A5B4FC']),
        light: Object.freeze(['#3730A3', '#4338CA', '#818CF8']),
      }),
      amethyst: Object.freeze({
        dark: Object.freeze(['#6D28D9', '#8B5CF6', '#C4B5FD']),
        light: Object.freeze(['#6D28D9', '#7C3AED', '#A78BFA']),
      }),
      tourmaline: Object.freeze({
        dark: Object.freeze(['#9D174D', '#DB2777', '#F9A8D4']),
        light: Object.freeze(['#9D174D', '#BE185D', '#F472B6']),
      }),
      quartz: Object.freeze({
        dark: Object.freeze(['#525252', '#8A8A8A', '#C4C4C4']),
        light: Object.freeze(['#404040', '#737373', '#A3A3A3']),
      }),
    });
    // HSL polarity anchors: [deep / ink, mid, light / sheen]. Lightness and
    // caps are percentages; saturationFactor scales the source chroma-derived
    // saturation before clamping to saturationCap. Grayscale (S=0) stays gray.
    const ACCENT_POLARITY_STOPS = Object.freeze({
      dark: Object.freeze([
        Object.freeze({ lightness: 26, saturationFactor: 0.62, saturationCap: 62 }),
        Object.freeze({ lightness: 40, saturationFactor: 0.78, saturationCap: 70 }),
        Object.freeze({ lightness: 52, saturationFactor: 0.64, saturationCap: 60 }),
      ]),
      light: Object.freeze([
        Object.freeze({ lightness: 34, saturationFactor: 0.72, saturationCap: 68 }),
        Object.freeze({ lightness: 58, saturationFactor: 0.68, saturationCap: 64 }),
        Object.freeze({ lightness: 76, saturationFactor: 0.56, saturationCap: 56 }),
      ]),
    });
    const APPEARANCE_CSS_PROPERTIES = SCHEMA.appearance.cssProperties;
    const APPEARANCE_DATASET_KEYS = SCHEMA.appearance.datasetKeys;
    const APPEARANCE_ERROR = Object.freeze({
      SAVE_FAILED: 'appearance.saveFailed',
    });
    const BACKDROP_KINDS = Object.freeze(['none', 'local', 'url']);
    const BACKDROP_MIME_TYPES = Object.freeze(['image/png', 'image/jpeg', 'image/webp']);
    const BACKDROP_MAX_FILE_BYTES = 12 * 1024 * 1024;
    const BACKDROP_MAX_PIXELS = 40000000;
    const BACKDROP_PROBE_TIMEOUT_MS = 15000;
    const BACKDROP_MAX_URL_LENGTH = 2048;
    const BACKDROP_MAX_NAME_LENGTH = 120;
    const BACKDROP_BLUR_RANGE = NUMERIC_PROFILE_RANGES.blur;
    const BACKDROP_DIM_RANGE = NUMERIC_PROFILE_RANGES.dim;
    const BACKDROP_DB_NAME = 'dsh-get-glassed-backdrop';
    const BACKDROP_DB_VERSION = 1;
    const BACKDROP_DB_STORE = 'images';
    const BACKDROP_DB_KEY = 'background';
    const BACKDROP_DB_TIMEOUT_MS = 12000;
    // Custom completion chime: separate on-device IndexedDB, independent from
    // wallpaper storage. Only small metadata lives in settings.
    const CHIME_DB_NAME = 'dsh-gg-custom-chime';
    const CHIME_DB_VERSION = 1;
    const CHIME_DB_STORE = 'audio';
    const CHIME_DB_KEY = 'custom-chime:v1';
    const CHIME_DB_TIMEOUT_MS = 8000;
    const CHIME_MAX_BYTES = 2 * 1024 * 1024;
    const CHIME_MAX_NAME_LENGTH = 120;
    const CHIME_MAX_PLAY_SECONDS = 8;
    const CHIME_MIME_TYPES = Object.freeze(['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm']);
    const CHIME_SOUND_IDS = SCHEMA.chimeSounds.all;
    const BUILTIN_CHIME_IDS = SCHEMA.chimeSounds.builtIn;
    const PRIMARY_CHIME_SOUND = SCHEMA.chimeSounds.primary;
    const LEGACY_CHIME_SOUND = SCHEMA.chimeSounds.legacySynthesized;
    // Build-time placeholders: scripts/build.cjs replaces each quoted marker
    // with the base64 of the immutable WAV in assets/chimes. The generated
    // client is self-contained: no network, fetch, or filesystem paths.
    const EMBEDDED_CHIME_BASE64 = Object.freeze({
      'nova-blip': "UklGRiQcAgBXQVZFZm10IBAAAAABAAIAgLsAAABlBAAGABgAZGF0YQAcAgAAAAAAAAD////////7///7///1///3///s///x///i///n///T///d///D///Q//+x///C//+b//+w//+D//+e//9o//+J//9L//9x//8r//9Y//8I//89///i/v8g//+5/v///v+P/v/e/v9g/v+6/v8v/v+U/v/8/f9r/v/E/f9B/v+K/f8T/v9O/f/k/f8P/f+x/f/M/P9+/f+G/P9H/f88/P8O/f/x+//T/P+i+/+V/P9O+/9W/P/5+v8S/P+g+v/O+/9E+v+F+//k+f88+/+B+f/u+v8b+f+f+v+y+P9N+v9F+P/4+f/V9/+h+f9h9/9H+f/q9v/q+P9v9v+L+P9n9v+F+P9f9v+A+P9Y9v95+P9P9v9z+P9H9v9u+P8+9v9o+P839v9i+P8v9v9c+P8m9v9W+P8f9v9P+P8W9v9K+P8N9v9F+P8G9v8++P/+9f84+P/09f8y+P/u9f8s+P/l9f8l+P/d9f8g+P/U9f8Z+P/L9f8T+P/D9f8M+P+79f8G+P+y9f8A+P+q9f/69/+h9f/z9/+Y9f/t9/+R9f/n9/+I9f/g9/9+9f/b9/929f/U9/9t9f/N9/9k9f/H9/9c9f/A9/9T9f+69/9L9f+z9/9B9f+u9/849f+m9/8w9f+g9/8n9f+Z9/8e9f+T9/8U9f+M9/8M9f+F9/8D9f+A9//69P959//x9P9y9//o9P9r9//e9P9k9//V9P9e9//N9P9X9//D9P9Q9/+69P9K9/+x9P9C9/+o9P889/+e9P819/+W9P8u9/+M9P8n9/+C9P8f9/959P8a9/9w9P8S9/9n9P8L9/9d9P8E9/9T9P/+9v9J9P/19v9A9P/v9v839P/o9v8t9P/g9v8k9P/a9v8a9P/S9v8Q9P/L9v8G9P/E9v/88/+99v/z8/+19v/o8/+u9v/f8/+n9v/W8/+f9v/M8/+Y9v/C8/+Q9v+48/+K9v+t8/+D9v+j8/989v+a8/909v+Q8/9s9v+G8/9k9v978/9d9v9x8/9V9v9n8/9O9v9c8/9F9v9S8/8/9v9J8/849v8+8/8v9v8z8/8n9v8p8/8g9v8f8/8X9v8V8/8P9v8J8/8I9v//8v8B9v/18v/59f/r8v/x9f/g8v/p9f/V8v/g9f/L8v/Z9f/A8v/R9f8sVgDUNgAWyQErWAFF/QHsagFpUwT6VgPJiwr4mwi4XgMwdQJtl/+eNv+vrwrAqQi8gginwgZXLwVd2gNMpwYmBQUdwwhxuAbJ0BCKfg0vtRGPKA6yswiuYgZI+gSRJgPKWRAA2gy3shX3dxHltgKeZQEbzwY9KQWQqwNS5QIPWgGxeAGfm/T6OPcyPvFV8vS07+F7SejH+dzlJ+RibvHrYPWdC/Q6EPegme1Q1vBr0ATf6QPhaw0MmQroUhjZYROrkRbMgBGHGwt3dQerWiVEtx1FEiB6HRmhuxhP0BK78Bq9tRS6ayw+ryMuThJOcQ20FhhUcBKbRSP+AhwLrAmkGgbc/yOwdRyT3DG2EyjsCBgyuhECPBsnKRRO6y6IxST5+zG9oCfQFCR+eBzrVhupLRbiwRMFOhES4P1oNgDuXd+aueezi9qi1eTzWtZOAeI7GdaHDuJ7uOAwCOv+GN4mfujEu+shzPOBlutIZfMt3+QneO0KQegVL/C17/HoJfilCPBp7fWN/OTpiOvZ1O0y3vEWNtdhUN1raN4OfOKchNm2ud3KiNGspNZ+utSLMtmX++xEju1b1upB+OrlxPO5WvGVXASu2f3cVBaBTgtgqh4LqBDHuDAR0B4YpyJNWBKmYTWq2yIQdRxiDA8oFfd7dfEaw9tVL90pgO6t1vC/efRJ8fm72tKzJ+H5ydN7PuURJt7xQPB7sNl3Se1LQ9jGxOv/3tijQutPWdiagemnitb4t+Y4itGJeOGtVse/ItiEKta+h+TQ99mazOcXW9S4NuONUsC3WtJuLskhBdrLEMGfxNKDGMXrINWcq8iwANaEfNpJyeHBIeKL3eOHGfmsvPLtrQwldP80ERtBYgk0ByVYiRG7di/rxhuHbSZSTxYo1i3l/h5bhyR96xjlGxsP+hHxdAarowABQRY/xw39GhfRwA0DEBCf5QYMkgddCf8iAg0umwN5awyE0QPbdBlvqBB2sykpVSFR5SnTUCV9GjLByDCJpjbbEDm0HiecRS8a8BYiTiOO5gSJ8BN2AvStDwRvENoth+sUONHxKeEGmbx3kcxLO8QTDtCY5MmT8dF2EeW7gObIIAU7v//TXRMJZQq9XScGhhqv+DeHFijBtzdrRSfB2j5MdyyHOj0BqCktjzz9ISd3RDS33x29fTTMSxwiRSh4RRGfcy9iihjApjftXCJufzSKgyNUWkZ3rTauRFYpc0fEfVKcSUbuTlcwZkv2nVrwe04V5lWcakqmlUskt0GvXTt8fTTuJy6jmCrS/gV9gwpyrfDtPfu81914ke42Osq+ZuHam8eskeJDyNy2aPfkMemofwOtZeZ0qwDgN/qI1g7wH/NL4wNWau51qPkmCOvtW/As5s7EqtJ10c3gUM2+WdHCMc0xb8MJRb/YYrpIXLa2p7FZYK73fbcoULOnd72opbho7ckEisP43MtDKcUsVdiYO88qNvJxGeQMvQGrpO8zeA7q3vjhEyNlyAneKShJWQ8oKCu5nBULmyL7ShQEoxW8dBBS2AnGeQ0PgP+UawoLIfOWzgMg+edliPxUd90NnPTt6dESJeuOK9vtOvOZRtlX0/FQfs9l2emd/8+95uqARNsDc/X4rtx56fceNuJRJv4iAujRogTmpeTH1wIwPeU8SQNDl9pfSvgqXtS/1O5yG8pN3t+9SLyGncxqwbpYtMOZvrcFQrqGqMCDIrwEe9wrTc+a/PECFN4RGgfGdu3eHh5Id/+r2i1jTAwqAyd43gb4eSk7OgprKB+ENQM43Rcp+/6dGAsGCPbN3AOrsvEoCAbFefX2ewots/sbtRIXHQa37BaqTg47Ix/B1BqBoDJuEzHdpEBys0EWwkR8MUiRyD70T0RuqjzwfUKXIjpl5D9JmCQ/Xi1DuxGi5B2QW/8Osg85o/Pj0QcvVtyOQfbpvdUSpvL2x9MFO/K/j+XwlgH4D/fgcg8DDgxv6B5YbRssDCi8CCo25S7FFC9KByxI1C4unCP7FCp8VBeY5hZx5f/iThUdj/nSEhK0JfT1GRaV4/azBxihFvn24BJJz/WV+hKSHff29RYynPvpvhv5nwBuhxcs2/271x519ARbjSaDiQw3bijQbQ/LBCnXthHNVCcR2xLc+CmD3Rg5+B350hNDgRF8yA9HCgLY8Altl/bAGQe/mucuc//uc9iH7vRKFNG3PO6LmNFSMewx0c8mQOfIJ9SzsefoVNpTnupX5eZrPfSFJO0Rr/ms1/QOUQGQPfbFGQRHmPbSDQba0AANBhAQhwK73xEoDfSHpATZ+PVI0QMNOfHggPvveuU3iesUst88jN/XYuV9Rt0oKOl8e9qP8vPGu99FbQY66e2Urxg79f0BKTLmnRW1vz2+SSINREMxPyqJoT95mipXYy5xVx8ABhYLzw1qbwG5LP+TausS9e6qAOG0X+h26NPlZt9fd9IshOCy2NTqQeUPH9GqR+ULHNm/tO9jPuFpNfr8M+jn3wIPY+jiDAQHOucI2AFIYOIBZfr3JdTZpelZ/co8C907Fb8A3M4ejrL+cMHxp670w7w8Pa3zULvZvrMhR8FngbpOkMfYydBotdqwvuh2fu6WOwXXIwVS2Rqb2hQufixvLyAK6jPU+CHDaDH4yhqoziJbXAkvmhPZUfiFbAcHretrbAIrmOdn7P9pFej0SQIHhe5x2Aj+V/nhBxJiUgYkcR1kjhR4tSQcah4NQCpAACau4C2LSSsJ6i8/tS7ZQi9JgS9/lijiDCuSDyIV3CYx4RqpfiLiMxBgsxvCggE9CRKnS/HDWQeDQeKAUf1TstpTZvjdeNdD9vTRt9I1de2Z09JXkueUytn/AOa3suh2EOuJ7PN0De45FfunWO8VpAhsBvihJxccMAPQTR4ETQkk7SBGVAyFQihluhP65y6yehrIhDClfRwH6y2SIxqbmSvKDBfmVSop2xNMNyYIdg1gSibDcgoatSFiGgS8KSTvWAUGXzBALxGvmzpRuh2j50gpoS+6cFO+Vz9nwFBz8kOSlUQoGEBqGDb1pDn5hiXBsDAQxBGgKyQcLv7N0xboGO3qjQr7NuobXQlm8+pSYgp2GO1VAAxy1O+Kzg1MaPjifBT+JPyx7RbKCvgxUxIYMvugGhOsdPXL8gozVOo6j/w/Gddn1OVjBMrvs9NW3L8rfMS9Ybh+3bgsB66WgayBXbCDkKybULqoNrTqacXXWr1ZrNPcO8mfOOnYGNsiDAGhlO5mKhAFXPrtDRb+Hv6nnB1nUwMtYR0MDQJkaw28tfOHJ/YJyt+KJOYQJdNGndV6m8eCQcu+LcMLrsny8scW5Mk/R88yr9HXIN3GLdmo2+nSvOJt/fb+B+ZPZv0iC+dsywDID+15xgcVxe5sqQo77fCBpA2r7vGLWw/tzO82EQ54menf7whtkOMijwPsIt5vQv6YFNmAsPhv+tFbffAdY9Gpjeyqx9iiv+1OyN9Z0OyuQ+udU+6Y9vH1XuuCwf+cZO9piw+AKfdVrRfO9fpoIx/MkgDejSVGAQdgpilcUwxIYSow6Q5o1ioW6RDS/iuY6RJgPCjXERBFMSlCrxCptSgGpg8iTSqeLBA4eCdkAg11Vih8gA2QfSg6ZA7MCC9ZQhaAgzAppBsLkTVj1CV+pzqiNzGfUTqoNTgv5DTmKDpLhSUWVjJBDBR4TCdBlQUTlh2h0fUcxxH1keva4Qk/rev0HwrApvLhkA+IOwBBBBqcbQ4HaSQFghqBeiwxaCj4ojWxii4ntjfCKTFYRjbkMTIT1zIS0irmcyf6JyOwDBsaXRUo9AhmoAUQa/UN5/rASeejbPWVit+apPSWA97Sd/hMVeIJGwEY8euJGwu1CvcVcBU/DgIYiyLlrg6euiy9/BdLRDAo9xpMfioJrhUVTR1YIQqQww0//fzOvvgf1OuHVeB7m9gy5MucwMlxu7vypL8E1LJ+1LxClbQ2/MMqbrn5FM42o8CzrNmbUciPW+Sk885jZOxc/80WRexxKMxGMuqTJMwPGenkpst/gOfmbMaLB+JhXsaQLeFESsb6ZeBIrsgpn+E6s8ebot88v8oIiuAgs80VnuCREtMa2uG0wtrGCOThI+fYLOny9u9GauoIEvyRGO6HEAlMCPOlthM3h/e7AxxFgvxySiEnzQH9iCSI8gcfWSUSuA1tsyTJ1BIW1h5dFhN9IxmfbBLoohXeRBLspQ+LnA59AgzYxwvULQczFwcM7wCNxgCtRwGBIgBQBAHEef/pAwK4zgCXMQXIOAV5qQaRggmpFQvMeBHGswx5pRfU+QvzmRsYZQe2LRuFQvxQehOAE+7+XgdMdOQoqv1dNNzuIvQfktmR3u7ieOHtXvL4S+wlUPhHqP0y4wOAsBCSAhGxIiIK7RxlaC4KiSRLNTmg5io21DulKCqDwTlCKSUOmjbC7x6EgC+SHhXtqSeFvQrOOCBkTQHqIx2A4/xJzRpkDPvrPR3zgv8/ESQgrgky+y6wjBh8ZjmEPyfRxkBjxDKHk0bH2jsi5Eel4D9q/0H3oDzdVjYdnTO2liWPvSVrKg8C2BJQE/bDxv0B4+AWXuyBUsyj9tsmp8BkstMFebt+e9FqP79UPtfrv8mVsOKMtNSf5O2xH99vaPePmOeUp/1Nker1pf35m+iSWvhttuWi3fESWeIbMOsNldyEAOMLpthg+dx2pdfQ6dn2eNew1Nc739afeNW4vtiRKNWZmd7lDdhlG+XXNtsHye6TvOB6GviOpOWx7gJit+s2DgwYmfCiExWUQvZ2PRzF7/uuFSD1CAHYrSBJ5wXeUSD1NQyEehsqFRCo+BYSehRCfxA5XBYlEgrtwBa3ywP7exVIPf3vQxKjyvmNRBDa/vMiLwuFRe8YTwY9YOwSqgJ4zelCVf+NLOjLLv0EJejHBv3tS+nqnP4Le+rA2QD7g+xSEwRF0uovywOvhukL3wLuOuUM5v2X592atvTJJdgkietRwNbEUuX0PdmwQeIanuJ9S+Vq/O8EJOxPhQBYHvaGARGiewCSJB5ucQhEvyWRKwy09ifgzAs4qCc+vgmpyCLwLASRaRuwyvxZKhG2Q/O1cgozLu17ywZjaur9PASmsOkwbQUsqu2cUgxmNvgbZRZA/AZBuyCw3xYy/iu1jCeh1TPKczTKsTaxtTt25TT4dj23Mi9ikDpGjiK1wjBQGROi7SMs8gAYcRRd1u2A9gNXW93eovX6qdD2fuoSUslg5uNd08lK+eM9itGrHuru+N5T5/SKWe4u0wB2Mfu7uQn9Egbi1w+rGgu03A+fGA0mjAyRywuiTQYkDgiYeP4RWAWYY/jLjwRx4PTtFgMQe/HTtAEJiu5aLwL0Te3joAJOCOxFtwOESOvjPgb1zusINgo+u+1U0A6Fg/AfRxMbrvOmTBlp7PgRHB1rV/0qeR5gHQGihB37qwQn2BtZhAmPjBeHvQ3M4hF8qhH38QoZVRTMDASN0xUV7/684xbpYPnsaBVh6fQW6RLISfK0gBCb2u8wUw25bO4ejgpFoe07MAiLku1iiwa4b+3hEQXRk+1sLAQrKu23IwPnWO1F0AKpZ+xsjgEia+zEyQDpHOzc+f6+t+nRT/pyDOd1OfRFf+UzFe6+OeZQcOmQzerWR+i6ofVWFu3idQGHkfPcow+M2PxuBx0ACAZX7yTP6wrLHSk38QyeQyb2TAlonB3mGgEfShAMXfUntgJO9ul07vVx09+GX+sDPti1ouOo59NC8N8K+tPcsuAU6tiRZeWSWOKWI+2dV+9DZ/bBGv7MBwHYtg3kxwZtBRjqTwrvyh6/9AjlhR9xzgIMhBr5CfkITBHBoOt2XgQ8mt42l/fMxtJv9uvOxcnI8uJ/d8SgG90jrcTW+NtxmMtMh+BhE9gNq+muMefLpvRc8PhsZQG1hAi10Au/HRT7LRIocxxaKBUhIx8b+xIb5R4GbA5KEB2uKAmHLBvy5QSK0RpOCQNNARxEgwO/yh0vGgVUNB91agafDiF78AcmsyJxEwkDJyMR6QhPRiOJcggHgSJIawe/ayIpkQfdPSI6hQgWkCAiPQl5Lh6kjApUrxpYXgzDkRXdNQ6TLQ/qFBBMXgidBhLXKALh5RNP4vzfQRVnZfetgxS8ffM2jhIISvFttw8rvPD/uAzIOPHEvwktfPJNLAcjEPVe5AVVuvedQAXgWfsIKAb58/1+rAZ10/9+6AYX9gEF4AcpIgPuNQhAVQP6mwet7gKTGAbpcALAugPGYAGS/P84BAGgMPwE4gKpAfqlnAbbkvl6Qw7Sav3r1ReG7AN9DyTDsA1qbC4iwxaO2TPbTxw3tDSm9x0PqS6bvhkV1CIGbhC8GhMuqQP+gQGPkPUaQvBSLei7fOFSHd20CteMcNYAF9DOxNPYQc1ITNXhpM4R+dpMc9PpD+TY2dld4O5jeuDFuPnuneUK6AG9EOfZ2QTHn+QbuwLnRN7sqPvdY9Uo6/C3PMuTTuSuDsFvdddrlrjwgMwhGbPPscQ0EbOY5cFhDrhkisNY7sFp2Mn/EdEUctXkVOIB0uKYnvTzqPC9TAaqJP4JChSFIAhnEBwHswzITh8Dzwx4Ex9hNwrXfhw7DAZ3IhouUAMRohjxeQKcgxmiZQSmPRwCuQiqoh/nyA3K+yLPjxLLdCW6XBa7KiezzRhudSdbphnl2iYixBknKyW0Phku8yGxyxd4rh5zzxYuABpSgxX3SxQxVhRxbg6mzhO1Cgg5URNlDwKyaBN4ify9ahOQ//c3HxPl3PSTIBKOLvOp8g8cWvJsmAwwrPK9tAiicPXDiwVkZfiWowKWIP28cwFDxQEo3gCbhwX55QAIgQk1ngFjdQ7JfAN0RhL7dwWQNRV44QcGlBZHBwliuhi0iAq0+hmuCwu3lxqpyAoM1Br8HApqUhxlEgronh4z1gpOzSKaPw5NvSmC9BSt1jHlIx2mEjnKZSUwTT1cfStGoDzFxy1KDDZ/1yofIyr4qyJI8Rq3MxeYAQlrTQkA0fe+RfxeWehjrPCawdxFTehq3dTl9+Po69C/v+O5ntDw6ebwEdO7NOwKTdeRAvM0htthQfnN+N3kef1Z+t1z8f2/ddvX/PlWGtUDRPFSfcu0VuRXmMH729UAtrjTQ8hEqbEA+Lzwx60x2LQBUa58XLFcObP0/rKN+LwUGrlylsrO+MLwSNvUH9COGez+5N3h7ftRn+tNtQnbX/e+9BL1bP4YHhekSgEtwxYi2ADGphPzWf6EHw8pGvsvMQz1bPouEwvUTfzukwvHZAAAag77nwbxShFjqAzcmRQ4UxJKfRa2Shbphxfllhhp5xcPeBnqExcxqhn9+hSZuxkFIhKHkxjbEQ+uMReEwArbqxVb1wUhOxThPAFdORNHo/xMRxJHc/iIIxEq0vUsgRCkxfPN5g68B/Pnggy/vfN2JQr+qvWP+wYLAvkHJwOCDv1O1P8a2QELvv3CRwdMrPx76AznhvwJyxFaKf19Rha1x/4OfxqpVwGz2R0R/wMgoSAaZgZktyPKvAm4HSaBkwwjpijdjQ+GDioEfhFyjysN9BP/ZS2x8hYNKDDqihowEDQAxx/DfzhVhyZtUTygYC1opD6VxjJm+D0lijW6VjhhgjOeni0srywK3h4pPiJ53A65/hWKFP5ccwmAEO84qf4dVuRgRPcDLt0P+vLse9rSrPJFvdpie/QWWN02A/gQXuH8kPxVFOXTmQB1mucH+QLG1efiOQLPvOShY/3EBN9a2/R4Pdcn6OhDxM0U/9qtfcSj68xZ870kIMHWG7r1trhLcrnVobTZF73I+rT+U8TUObl+Ic+6BsH2MdymfcvrzumkGdeUeffzNuNodAOOAO6VVQyFf/ZIvxDVGfuUexAIBfylag2Gc/tgZgiUYPnYeQPt4fdn5f/davgveP5LSfupZf59Yv/AR/9ZKAT9GAB92Af6tgBUIQqZhwAjggtv0f+1BwycJ/707wuPrPw86wsLZfvVoQsT+/nDWQvYj/ignAsdh/bqaguFtvTcrwonV/MWlQoX5fEdeArDivDVggn9UPD3XQh44fCJHgcPJ/JSVAXHTfVU8QKoY/lIIgDtEv6vgv2/MwRx+vvZegrxc/uLohAoOPyJ2xaY3P1iGhwbHQBG2R/6zwI8RSPqsAVz6CV8Tgh7QShS9wozAioang0L3iv40hCHvS2pWhRgAi/QsRc5TTDMVBuV9zFmZh/paTS2IyQWETdlfCn9QTlb1y5Odjpv1zImuTnFSDVDgzSF8TPmCCte/y2+jR5jhSQb4w5nWxj9OP6JwwtPXO+ohgBLHuRiBfgKQ92NS/PZ5tq1cvIjANwjb/RaPOBR1/j0kebPbf4mFe2GtwMdGfIIxgcVsfREFglSH/UMVAc43PLTTwHKi+3ygPemHuZJoOt46d3kjN5yZ9dqJdLUwtIp6Mhwr9AU9sOB2NKHfcOJktiZoMYPDeFTJc2dwupJ9NVW0fWHUOBGswCajepDkwouuvNn/xFL8/oCshWVKgCQNxVNWwK2TRFNeQF2NgsgCf8gZAPqZPyJKfwkRPpUq/YbUfnD8vLrJ/p15PB8Gvyete+iFf4ERO6VZ/+GMuyOVf+gxukDiP4kGOeSA/3rMOVSuvpvS+Sg3/jG2ePH+/cgqOOpufde/+NVVvg+F+VXfvlM+uXMovqjX+fsTvzLqegH8v33PerPDv/2SexUwf8t7+5Tkv9EkfOLtf7Chvldof3i+f8p5Pyw4AYDbPxFnA5Oxfx8KRaoiv7X2xxZbgFsUiIyrQR1diaZ2Afr5ShgKgvfmCrqyw1dGSu2iw8MtypJURHZkSr8fRPSuyrLShbniCrpbxnSuCp2qRyQCyw7CCAWkS1xlSPO5i7ZVif6qi+aFysfmC+rIC7y4y3KOS9BGylyHC7pTiDkiilzDRRBwyBDCwWqsRQp6fRTNwfs2+V2kPp2+9nR7O8rwtJDwehQvND28+XvK9NnpecsJNrbPO0/b+O7WPQIa+1qQPxM0PZDFgQU3f2TgQmUOwKYegstawOvkgnDdgHteAMGCP3YGfr2RfeDcu/rVfEnYOXCc+yfqtyzDOpOc9cvVevtptYEru/GntlWRvbnt9/9aP7kDej2mwd2YPFjLREv1vrbRxlHQQMO9R5S2gkbiCGU4A0hbyCV+g4ckBvAgg2dVBPB8gnRwgky2ATXNABqvP+oMPdd9fuL/e+c1PlqSutI/PgQmuh8rfnNpuXMnfpSrOKHa/osYt9zsPhT2Nu+CvWph9jqDPB0ANbRVesaHNRmxueJNtP4dOU+59P41+TVh9VlMeZLyde76ug7AtsnaOzi6d5l9u+C4uLb+vNKtufgbfdxde367/kc6/OGpvv7e/uu3/xjgwNy7P3cOgsR5/7ZWROBbQCDNBsCPQOvyyE0xgZkxiY/ggoVYSoPRA4FNyzTphFs8iyjnRSX6yxu3RYUCixcrRiXeirNTBoMrig++BvkNycznR3ShSabUh9YQCZoPCHwFiZBMiNT6yXLqiRdviVZ/CVjlCQvGScDpyHHMCcprBybdSWXnRQ+yiA/RAm6+hijLvuO+A1W5Ot/fgAoMt1yWvIowtB69uUhF8iA39won8QfN9i/vcZoBdgIXc1CJdyEy9as5uOr/OFgZ+3vu+2f/PYlB/h42/71SwCUIQRT8AUTHAZBwwhnQASkkAgeqf9MJAahSvnlhgIjG/Jref83pOvK6/1oaOcZD/6oluY1wAACQ+nULwaLZu/Pqg2zovd2xBVdogD8+x3kown55yQnEhJJ1Skq1Rg1gyt5yBxN6Smg9h1GTCVIMxz5mh3ywRemqBNI5BFdrggOgAuNOv6VGwU3NvUCOACW3e2SBf3bWujyOvvQA+RwSPp5iOBPK/nvB93+XvZPddmXr/HFBNa1vet899IQaOVFiNDzyN+Uac66M9uq1s3Pk9gAaM6xVNjGUtB5Rdq2v9NO5t19ytcHluJg0tygC+hhH+OpLu3QoeoLOPKvq/JP2/ZIU/uDzPoTdQTxIv4Srw38QQENQxaoVgRkvx3C9QaQxSS4egqKrioUsQ4qfC6Z4BL0rzA6mRZxgTHOTRplYTFeFh334y8pPh+vNi0+JiHE1ynulCIa3iY1nSOtyiSRcCRSFCPSCCX+ZiEHYSV8ih+McyVHWh1g8CQQlBqpsCNXKRf85yGoPRL7yh4/1Ar/mBnvEAFUKRKTYPWZfgjxAejOF/y1h9qeIO7Mg855wOCHIcVlHdZWGcCQGc86bb/ODcxRRcMNo82uQ8tWw9O34dU2jtz8+OGeCeZIn+3a+u5KB/gPcfYb6AC7hPvNLQeN8/1xOgp8kP1btwquTPvi5wmMwfdOKggs5fPS8AYVD/GmGAdVuvCVDwkEW/PZlQ3rZfh8OxS6pf/g+RsOXgitvyMRRhH9wyrdJBmO0S8CoB+8GjJXYiTNIzF/nCZr+iyi9SVsDSbe+iLHwRywQR7AgREwvBeX4wUwsxCAyvqOkAofzvBecAUHsegXRwFi+OJ4F/73B9/tKfs7BNyJO/e3edkKHfJPY9eCm+s7UNV7DuQZFtNgzdy/EtEOZdZkus8iCNJWxc//TdCzNtDZM9GvNdJ9adT21NVMR9m38NozU98rmuE0wOWoZumlU+zt6vGNePJh4/qmIvgGWwR5D/0Odw3ElAGtGhabiwWXGB78JwnZ1SR+Rg2R4ileBhExpy0GqxSdbzDyJhms8DGrlx0+tDHLnSHz9S9ABCVgGi3clCfxGioPISmVLicbTCq6RyQSpipWsCGDeyqkaB/yCyrOjhwouiiizBgyZSb9chTMeCNlOA/eAiDzawjYxRubbwCUxxaSufem7g9e1+2QywYYTONu8fsWK9gQ3O8eFc5TrOIU68UIO9bqUMC5hczkF74jccYNZsDbzMTKS8ZxU8clDc9Hgs21OdpgEtYygeb1dd/hMPItKOj3ePxqTe/mLwSR8/RVNwkS0PjDJQxcfvrrVw0RV/o3VA3VT/nC3Axorfj0Iw1F4Pi+3Q5sO/otDhKYcf1A7BYQCQNBVB2L6glkASTS2RH6xCnixRkL+C1VRyAnOjCpXSX5ty9rzSjixiwazimZoidBiCitxB/8uSXXXxagMyH55AvvIRsUKQE1xRSGo/bWwA7yZu3g2wgNKuYGoAMv/OAwYv54xt21APn9tttC3/KjLNrM9eucXdgzAOQtL9bFFtyRi9SiMdXXWdMQ8c+KWdMNis2QmNRuiM5YodeJ99HuYNzFsdaareImhtxt9enY9OLz6fFpAOkHE/oqze46jQIAXPRBVQo9gvmuVhGELv7p6hcNjAKCER4L0AaJDSMd+grV8SZetw/ZpSqPvxQS2C2m6hmcly/EPR8LrC89SSTjCi4LgygpBCycdSvjICk5niw9ECWvcyylWCDrpCtTIBzNhymcGBgDHyfZrxPPciRD8A5dvCFxAwpo2B4KngSiAxxVBv/GnRibovgYMRQoI/IR3w5UBevS8wfqi+MIyP7N99u8w/MHFtRGRueldMzFy9qAO8bxRs+Q/8GeLcb628CaJ8FwvsNMssBjLcoS58MiltNnPcrUr983OtMaMezpA925u/e/2OYN1gFG2u9klwk82fY0gA6KxPsaABHA7v74iRFCSQDEYhHpCwBtjBCoLv883w9cxf5PthB2tf+URhPsJwLxOhchmQZAuRsH4AzxOiAAKBRQSSQhvxvG+SbEcSJz6SecbCedZSY6ciq1USOJZCuw3B2XKCpvNBbIrCbsYw1lcyEM7AMxNBsXrPmyORSo+O9qjwxTHOg2MgW0x+JpJf58ad9TqveSiN2XmfGeYNz5u+tTLtxa8uX/EtwefuAOMttG0duTdNphEdjdbdrJCtb77dv3L9Zd+9793thRnuPlAd1K7elxxeF2U/Hih+Ya/PgcyeskxABkTvHEaAjkZvaJ1g/9dPvjdxb3lQDODRwlwwWIICGRXgrN6yUs3w6aBCrXRhOebC2vlxcdJzDkMRxkJjEXriBHDTEj1SSWIzD/fygpcC0+gSrtEimShCobIyRB9ygSph49byZhwRh1PiMN+xJ/LyA0kg0bSR1AzAeKSxoDbgKkwxfb7fw7fRVXg/c8FxPKaPLfmA/yUO1+Ewut1ufeHgUbVOL+EP0yhdzXG/PYHNZS4ecbbs/i/NvFQckn8tB+F8RgjcdHIsGt4MAFxsEZFr4v9MXrqL+cp83FB8VMU9hs0s0RJuVJzdiVSPLtSOTSxP1mE+9bmQe0S/i4DQ/jJP/fxBNdngN4XxZ+vQXAQhccQQUY7xbaQgPoChYV9QBBhxXJa/9g1hU1Nv/xMRcgLQGwqxl2pQUUYRx6EAw3SB+WYhOeMSE9TxpI4SE1DSDh9yBxQiSRNx6lKCbBNxnjfCVFjhJVzyI3/Qpeeh65TAJGZRiTtPhwCRGble/Hngl1h+cARAJMn+FzLPvkjN0zX/TCINuLtu7n59kUU+qPtdmHaea7A9pYxuK0Y9o/2d8JqtoJyt1d2dtzQdynEN5N6dvEmeFwcd2pqOYBq+C3cu1IdeX6dfULa+soLP736PHobwYCYfjSZg7gH//CRxYz9QWJ3xyh5gtkJyIruxFdvifhNxe9ZiwkVhtNPTDLfx40eDNKQCFtpDWVuSO/wDbtJiZWLDfjTyjLDjYXHyrCCDMsEStynC5TVyp9rShFbSjVOSEBbyV3wRkzYSHlFRJr5hwuXQoE6hiPpQKMXRW8E/ydkxIgePYSxA/HEfEx0gxKWuwpognZLeiYdwXwj+PDuf/dWN9oQvgvQtvGhe+mc9a3BebBF9G17dvfvstekNFImcZr+MfG78LOJcHZwcFSUb2MocPTHL2KHslGKcEl0dF+48gPttwNT9M7g+k8T9+mffbMz+vMOwKuJ/dvXwxCewCh5hPkZAddYxhodQsgChtMtAzo4RsVkwvPTRtaYQmD/xkEywYMuBir1wTG9BcDnwT//hcOcQYiKhjJZgqWpBjZsg8AvBnxCRUblho3hhlgeRmxnRz6FhcwGh5ichP2Ih13kQ5D2BnKYwhGbBVhBwENbRAg6/hndArcxvCv1APIM+ntRP3GU+KEofYr3dy3b/BgW9lFB+snp9f2aOYE+dbLFuMlTdfHwuCgvtgWtd6Tu9oC7txV89xf5dtV7t+o6NtgGuQRJN0PlulrH+DRq/Bg1+Ryp/jYNesuQAHne/KnBQr5l/pCZRIveAN3oBm8/Qsp8x8BsRPkTiVvwRr77ilIuSClky7wDSUYpjJoLSgahTU0aSqBuTecfiypZDmLMy6EJTq6Ni8tNzn74i+P/zaNSTDxXDMvRy/c2S0SgCwHnSbERSjhQR4xRCO6JRXnuR3m8wtIEhgMfQNh0RJPsvvJdQ7bAPXTDwtSv++XzgcVxuuwDAQkH+hs8P9a+OQdNvtWkOLfdfVT1N8dee40CNxkiua9i9czHt6ZyNIhVdVd9c2rLM3JfskRJMaULcbb/MA6UMVU5L6ooccDdsCCRs0kQcUXY9b7Rs0TDuLpYdiS6+6GSOVbFPxlFfLKKwgirf2k5RH7uwZC7RjXHA1cPB27vBDNfh7ilxGn1h3pHRALyhv92A1R8hhH3Avx3hUCIQqVDhNbAwqHUxHbUQu3uBA73Q3CkRAVOhFFxxBFcRRbJxEnfBayrhDKIxeBqg6vUxZtqAp5vhNbqwUJvw8/2v/zpAoLz/hw3QRN//Besv6nXumaIPh6ruK2mfGNmdztWOs0+9czvOXAgdU6U+FAt9QxW940C9WwYdw4k9asEts4RtkigtqUQ9ziatro6d+zCNtXk+STWtxZ6Omz/95mBvAUlONNXPexw+kbtP8uJvFDOAgjmfkIexAqKQPNTxhBjwxloh+2XhXVSiZZOx0X0CvcAyQ7mzA1fSkTkTQduy1F5DdfwzCSXjqwETNGhTvsADUmvjuofDaZWTv0CDfHVzn4WDbaQjUrrzSWOzA12DH0vCkLTS1liiE0pieLYBh4aCE48w5AFxsVGwa8RRUgzP3XpA8HX/bqxgpZXPB3dwYwIOxyEAJ6COnfZf1Rd+Z01PiVQOR0lvOc5uGD9u0bKt8rx+ciM9s5nODnzNb9AtkvIdLd/9FmUs0mvcsg1MnsicZMTciuVMN2I8k/9MLnGc183sUy9tORxMv3u92EldTr7+nSO+Aid/dHAe03kwS+FPmfABDb4wMcEhn+eAyDRR9OERKYsyJCCRWfNyP/1BUqZSHEFBWSBh6vVRO5zhmlXhGP7hWJ7A/cvRLmrA7ubRDRPQ41Ew8SEg9AYg52yw+C0Q02bxDe6wyqvhCX4wqv/A/aEgdO1w1vywHLpAobW/uPIAYKE/TKZwAvwux7EPqH3eVrpfO0et9GLe0Y3dlRD+e0UtWCseEPT9KHcd2ZWNF5Ntq4f9EQBdgczNK1hNbHItXnHNadRdhjXda4K9xFIdeKh+D5nNhsa+X0BNvSX+ud9d6zpvKfp+Ta1Po1I+wA3ANMAvUxhQ0L9v69IBdJzwlr7SBcXBRztilXnB3xzDDMqSVSwzb5sSw0rzszdjLL8z5fTDYbqkAOgjgVa0EVHDo/REEbwzopEkC+RjpJ4z1JmTjBLTrhejZXEjX2xDPh1i7xQjDRAign6ysdrh+QuSYq8xUe2SDPcAxAuRrjJQPg9BPY3fmK9AwDDPIVVQbVI+yfKwBicedOTPpEZ+N3FPUPVuDZQPDojt3NfuuTPttKw+bUdtjtF+KfYdV66dzzKtJ6l9f3Ec9RptKbRMykOM6YcsqAo8oViMqbcMiX8MyOWchJetH7FssZhtj+69BwkOLxHtnLm+6ofuN/N/tZCvDFyAeqN/3VmxNSzwhobB1JoxKWHyRWfRpkACi1dh94BCnFjCHcqSd7NSGp+iRnCh/xACG0uBsLWxyr0Bcn0hclshMv5BNNuxDdVxC8Sw75DQ18mAx2xAlD0AsqBwaDLQsh2AEd2gkDrvxejwdEffY+QQQA++9uYf9uIumrtfkYVuKKUPPKE9zTeuw7UtaeGuadOtGO/t8ets3YRNrKjMtX/NW+P8qkFNOcJcqefdHC0ctewdC/dM7CCNG8A9K/Q9LY1NbLVtR4jtw9wNaZbuNDMdpMeuvq797wJ/SxP+WR9/3iA+3vFQliWvbbRxQl5wAxHB+yYgxMmSmLyheo3DI2JyIkyjozdCt2Z0DnNTOyNEQLLDkoS0fLMz1QO0m6cj/8nknpUkBLrkjeyz9yNEeLBD7wT0Rzejv6mT/ADzgwpjlvzDPSDzKSfi8AbCkplyo21R96aCSkDBXegB1meQmS8xXZdP4oyw0cxfSbDgaDHexVdP46O+V5t/eM3OD5OvI1ZN1ii+1eodqhb+lRzdj9N+ZQP9eaGOMzxdXUud8hctRFyNt5p9L9hNfR4NCV/dJYOs99987HYs4e3ct8Mc//xcn+E9IwRcmAGtckvcsr1t7XndFay+hYU9oyc/RQq+VXaAFNEPOigw59uwAKdhrsOQ7cBSSYCho1zirBxSKsyS6Rjyhp5S/QLCv1vC7OlipauCuymyeICSdwEiNtmiHowB0yqxvUlRhfeBWNHhSidg82LBDetwnpXQ3M8AOarQsjcf4g9glK7/jCmAfu2PJ3ZAQzp+zv0//4K+bjA/oo5d7LLvOMLdhqNOz3ONLaLOXLzsxfzt7wO8hBxNgp+MS/kdPLAcM2CtBkQcI58M0/8cKeCM1GEcX/Wc155MhkyM6REs459NDWTtTo19PWotu8mNcZ+ePqq9s6Fe124eBJ6vaGkefh1wEW1O9n+QzWi/lOKhipbgSpVyPj4g+OHy04kRtUrjUwuybaEz2yujC9zELL+TggH0cIPT/vp0qAxEME3kwhS0ZIKU1q1EZgBkz760UFs0limkP9fkUpLUB4cT97qztTCzhtVDYUlS8gGTBaGCb9Pyk+Sxu9FCGxKxDDFBizFgWwIQ9IdPqIdQakm/A8Df4SNeiTHvZo1uG5WO9PQ92zc+oGCNo60eZNzdfU3+MJXdZV9OBIuNWEVt5YAtWLatti6NOZQNjlT9PXqNTS79KZt9BUYtLkXM1CDtMD2spmftU6nMlyXdkWysrNPd/Vw86HU+dtsNXFKfGdWd9MdPwYg+tymwiIK/kctRQwNAdl3h+8XBT7nim+bR9pJjF17CeHljVlQS3WhDd7Oi/79TZmfy69qDPwSiuOiC7eSybNIShdOSBcjyAVpRoPTxgP4RXMQhB/rxFTzAgZuQ1QqgGjbQo4+PoeUQdhqvQxjAO/ie4DbP4T8uc2ifggiOC22vFXsNlpleq3WNMi9eLTVM1Hv9ujEcgju9WGp8Ou1NCdQsBL7MyH5b1WqsqckrxE6MnVyLxjbsq2wr5RRcxr78KC5s5CxMjg5NEDlM8hjtXn89f1KtoRt+F3bt+E3OtKtuXgNvazAu1+XgFkT/WMCQ00q/5XYhj6lAmOcyNzihVivy2JliGnDDetFC1gFD+0aTcGsEVoAkAMu0rQaUbFO07YpUpdI1BFckx79E8WwksPCk4V6kivWUovHEWdKkVSdkDhTj4vjjo9NTZGWzNFNC1VnSvRVSMLiyNbsRh34xqWcw0Q8BHN3wFXRwm3vvZnogBrkexUhvgf0eM7IPElWt2o1eqoqtiiAuZQH9VGJ+KX1NKCBN8/e9H7b9xqldAlgdoiW9CDXdijsdAM1NXHMNGaBNNR1tERddA1XtNA1M5YkNWSe85sfdgWlM+WodxdMtKd4uKuRNdZU+uG8d6KGPW1e+gTRwB1FPRASAz0OgGeEhl7SQ48myXhaxoWeDDptiQV6jjfUywbzD6DzDCgqkH1QDLB2EDe6zBT2jz6fi06lDYGMCi2oy6B7CFrqiV20RuBZhtKFhbcgRHoZhA4pwghSQuQYACqggZJW/jKUgHlzPDUcvt9AeoyYfWZ3eIvoO5u+tvm8+YNlNW2st9oRc+zytg+jsmdftKFi8Sgfc2UFsAYLMptGLxXAsg3nLm0LseRzLgoBcg6nbkpxskPpbzw/8s3scGhxM6bSshMWdKyhNCGu9Z6vNnd3dtx3OPfoOFy9e4EGOg1aPpLgu+UGgbiWvjf5hEszwKKXR0wkw5KkCg9Ixs1NjOH5idvsTxPQzReekTQIj9h10ovpUdrWk+Pd01cv1EEX1BYYlK4zVBvNFHD704KRU7RCEv0QEkYvkWp8kJVTD8MQDuOqDdemjJ8ey928CghbCeEJR4Q4h6bQxJkIxZUKAZCZA2PN/q1xwTHgu58Z/yAEeQ+b/Tle9tZGe0979Qb2uY1GdD5ruGJNM0lu935/sv9wdp34Mt5V9gobsycWdYTyM3qitTvzc/R2tIq79F+r9F/39P9PtFpO9Y7U9Fi2Ni5gNLDD9wdHdWxg+CBDNkVwuaqNd6Uhu5lWOXoTfg7m+7LLgTmxPmu6BAd6wV5LR7nERLuByvfxB0mSjb4Cyhb1T6ctC/JS0S4PTQMPUb+JjZPHUQhlzVmBT+JkjKepDdoyS0tBC7g7CfVZCNZgCHTrxgZuBodKA5qeBOIfQTENQz8/vsv1wRZ/vP4kP3IUOxvzfVaeOX55+0YuN52Uebt/tchEt+FxNH0Z9hQbctZZNKfLsWzcc0S6L+lyMl1m7u+nMfEq7huusYSaLdg88YW0LfhFMiJ47k7cclCjL4r9spqHcWtNc0DI80LPdCwNdbK89Pdxd8YY9g9IerEBd4MGfUeA+XEXwDPfO3LQAuHYPf2ZhbsDwNBRCKcXhCTci02YR7onjfi7CvTv0BgXDht8EhosULhIk9CMEpm4VI4zE4xsFQKm1AAt1TtQ1AxvVLtwk2ftk79ukkh9khShUQsy0H9Jz51iTllNTdG/i9Emy/yICWmWCc9hBn6zB7Apw3gMhY5eQFjSw2smvXePgSCTuq6SfvwHuDvj/Iy+tf7T+qgntEnPeNPDM04r93Ydcoh3Nkj0sn/MdcG5spVsNUx2syV0tTALs8iiNSP5tHicNRRutTBgtQJf9fjydQ0+9lrddUFC92/sdZVleASrtjMROUnV9vkTOsMkd9fRfOeJeaaif1uz+4RVQmWPflc3BXT3ATMOyIxXxEy6i0YdB0h5Tcn+ifPrj59EDCcf0LMlzW/W0MkWjikvkCMazi/8zpJGjbNwDJz0zEhJSnANCyEmB48ciVVJxS6gx2gxglkFRX3p/+IYwz/1fY+sQOb0O5IoftRBOeW1fMtuN8pNezjqNjkVeVPi9Ep794Z8cpHytiO6MSqNtOgb7+Pes7aPbshf8sQabiqpsnw57a/28i4bbfyvcjAFrqKG8kHa75Meslm+sPmZ8qsgsrbPcw4+9F7e86vq9qy4dEWI+SLdtZZ6e2bTNybq/hAzuMS3gMTA+2A7g7zq/frJBrG6AOvgCXDcRE7OTAh3h7B2znIBCt9GUJK2DV4DUna7D43pE6+rkXXUVKJyEmRc1MU0UtAQ1LpgUyJt0/NpUvlv0vxJEl9uUU6JUVHSD64JkD2tDXh7Dnl9SthhjJOWSGBVyrNARbmcCGbrwoUBRhYj/9noQ4/nfR0dAQs4OmGMPpCbuC2tfB1vdhZT+g3ltLIDeHBmc5ooNuHrcy+bNi02szAzda9ns6VcNaKRNGIbNYWOdSaPtbdgdctTtYxl9okYta2Md0VE9bhrd857NXT0+JRNda8wuYOUNfJ2euzz9mlCvIedd7szvkS8OR07QI2p+3fiwzUcvjZFBdkHARv+iGtDxAB5yt0jhuoAzSo2SVnLzoKNC4f4T3wTjTYbj7SyDcTTTzowDjH1TZIEjdW9y6gPjPFJSYArS2CTRwh5yZXohHx1R5cJwe8Qxb/F/1EzA3lwvOjigXKWeuFof1VyeMuE/bxbNwvFO8RY9WxHuid9c5GI+E4MsmVsdrK5MMp9tSYXr+JHdAoEbyPjMxQSLr0CMrdDLpphMi0ZLszsMdm/b3Ao8eP9sHB/sf+E8eIJMlk5cwfLMtl8dOPLc5BW9xPSdKf0eUSbtcznO8w+92Y9PkM0eUhswRK3u50lw8NFfmT4hngIwSWmSMw1g8fGi1OcxtKBzZBNCZx8j3bWDC9lUT8fTmB60kB9EAxk01laEa59U67X0ohpk5szEz3DE0w/EwBMUnu00q3IUNEA0cF6DuoEUKfsjOfgjspWyo8kDN/6R8KwSqO1xRskiHIzQnU0hfAVf/Ktw1D8/QIdAPz1+pp0PlBDeL02PA/Ddv3M+lY0NV0y+LvudI40t09P9Etc9qNb9GMcdiFd9K98ta/M9SyGNbSmNbjddWkktk60dQaSdwUctTJtt6zmtS0zOGU/dSVmOUGItbpEeqs1difr+8A5dzDMPZmTuIuh/3RS+nCswU20vFWiQ54VvuFbBd8TwVGTiCkaA9n7yg+PBlETzCJiiI4TTYlzSog4TmxETETlzpZNDXo4DhV1DYX1zTWIDbwrC5LQDOO4ibiUS7pyx1KCijx4BPtxyAqygkUzxicwP+byg8H2/VwnQZ1luwW/f1DPeRyp/XtGtxkiu15bNRs7+Xax83T2N6AIcgCYdgnK8O/8dK6Cr+otc7qr7x3TsvOFbx1D8lM2rwR58e8D75gWcd0FMAriMeaicMFL8gqLciWpslkcs2aScw2odONBdCq+9rjj9QanuPlV9r/QO0PdeHQBfd2OumIwAAIYvH/EgtwufqxQBWk7gSCKR9gwA/rMCkVjhoF6jJFqyTXjzukZC4Vz0JCvTcdOkioCkDJv0tDrUa0O02VDkt1fUypBk0Yv0kk0Ezel0XhnUqsH0DPCkZnQjnwzT+gmTH3ojh6CymDHjBovh+ZuyYilRYm+xxczAx+KBPMcgKijAnxtPj6fgD3m+/YJPjArObUJPB0Md8hS+mdrdnxbuOLSdVVrd4VXtKvrto6S9Hgo9cKbdHipdWSENPSotTimtXlEtTHjtiGENSnAtwoFdUoVuBBuNbzyeRr7NiTLelvidzl4+0w1eAAKvNN0+U21fjClevqRv8fNvIC1gVSGfnL2QwOlADacBTxswhakRwzEhGr/yRpihk+9ywzXiHAIzMBpyg0bDfaKC9E2TkAFjRQ7znzYjZoKjeYHDbVBDKTxzOSwyoahi+6+CEaZymJNhhsSyGoiw1TyReBhALXrA0n0vf2owOFv+3wafkiFuQrYu9petsNpuYqGtRgDd8skc1FRtiyVMhWudJfZMTfdM6Hz8HxWsvuG8C5FclsAb9C5seb/L6AY8fa9b+9iccnl8GxB8hl5cNjR8kwIse2asuAusunc85oYdE4R9IkW9iGANfC4OCzBd03gura9+OJNfQZxuvrHv5kTfR0fQhAof3xbxPukwe6DB7FxhHpPCgExxuzdjGdzSVF0DlVxS+g4UD43zjvG0aTgkC4IEk0d0ZGNUqkSkoh2kkD+0th2UfIPUvRR0Sv+Ecibz+bg0IRYTkmKDyzbjLavzT16yrKFCy7fCLY2SKXFBnpchnwBw9KSRC3yAR6KAeobvp+mP7oafB9gvZPMefK6u401t7TGOjbVdiVNuL0jtN7BN2QgdAFlNhVFs/bLdVEj88ZWdP0ZdHxxdKyKNTgWdO54df4+tTglNwtotftfuF3M9uOVObkUN/tA+uK2eMH+u9snuhuxfQfr+3Knvl65PJcev4EE/g9xANth/2+IApOjAN9mxGp7QmACxpHOhH5lyLCNxmhliqCMSGi5jFwqyhXrDdCsy8nMDtrLjWqCzyJkThjEzpbYDnUrDVPZzfM+S5bzzIw/iXC4StgZxt82iIo9Q+ZVRj4ywPuHg3qm/eX4wFfhezsfvbDj+IEvOvAmtkv1uI5UdK6iNt/lcxPj9W7D8h2k9CCmsQTwMwPHsKvSsrXUsBNf8heCL8KPMe3Y77/xMZ9ib7wHMdyeL9RosfqMMFit8jDWMTw68rkTMn0vs3jns/qQtGwWNeyJNZiWOAeONz0O+rsUuPH8/T9duvcJQCwP/RBIAshTf2ZwhXSOwdH2B+0YBHNiylFPRvC0DL7ICWgbDqv9C4XAkAuyDetkUTrAT9b8kfeGESDP0nMkEfZakmNMkkcQEjaOkhFgEUZ+kSrYkH+f0BJ7Du1vzq7VzVUiTN/jC2CjisDiySf7yLjfhqJNRpFrQ8tVhF1ogSWSQhJVPlQW/80vO6uv/a1A+WRhO6lm9x6sOZhldUUzN8atNBIF9pL1c01n9WFj8zLmNLtTs3PStFlQtBhoNHeidQPfNOGzNlSs9bgC9+599q+HuQVbt/lrukVz+P1XO9q9uepIPSHA+y5D/ihC/B0GPyZ+/M20QDq0vdzRQbrRvxyRwxmPQF0QxPNFwez5RtnbQ6o4ySRMReO/SxcwCD8VzTl6ykaNDrtQzJ3tD0QoDjibT6gSzxCITxCHj1s+zZA4TqcSC9jazUZVCWOly0pWBmL9CORjQzlthgZ7P+h2gz19PMpiAH82uh+wvbt7N7DAe11idbKqeTa5c9Zwt33g8qVd9j3JsYrTdRDdcLJfdCOm79DGM05D71zU8pd+LoqFshcsbkre8andblr0cUeZrpV9cW3Cr1LB8dXgcGJh8l+z8dSHc2tlM8zkdHuzdhNGddZ+eIn590C5e3zf+Vu/vjaJu2xwQP2JvUbWg7zgP1RfxhiNwa7BSIqLg8Ktio9SxiUCTIbdCEKcziJkypd+T2vEjP+IkLxWjqOCkUf5D+a/EZO50NNVEcfGEbsPEZsX0YJFkRhckTxaUDdp0BBqDrbfjt/lzOk0jQzMyt8Dy02jSH+eyRrGRcgUhv27wud+BGxZwC3ogipRPXRb//uU+vGafZ2ROJu0e23WtrL9OV2i9SlHt/FeNDTedl6bs5d4dRpe878JtLfbdAhdtH0PNR3h9JvTtlo/tRa1d42itiaXeTvvdxAROoKB+HPu++eFOXDjPSn5ujzCfk2d+yuEP301O/2EQFfHPMutgWsX/YAIAvQdfrHVxG3e/+7ehiEegXmhiCCDw0LyCi0LBavPTAcsh/8ejYiyij9DDt72zDeUT2FAzcA/zxTjDpb4znHJDuUsjOdwDhiKysLFDSBByELBi3glhWz5yMzdAlJehk0ev0i0w4pV/KBVQQyoehFWPojBeDKL/HEvtgQ8ehtUtJNJOKl1sxTGdzBQMgdfdYkPMRlctHDWsClB80GTb2+OclOabtqGMZ9QrqgL8QOObqtxsPNFrwYecRS77+XVcbDbcUoz8mBmswan87b6tQU59PlJt5B09nSNuiRgeDEZPLihuf19/thke5DFgWmtvUmBw5oMf1mFRaiNAVeTh1ycA38DCSOyxVKtCqQiB4RiTADgCeVUDXqGzCVfTmXgDdvoTxJhD2v4z4ZE0I+PEBjB0ULFkA2l0XhPT7ZH0RIvjpO9UDQizWGIzzyey4PtzXJ+iUjLC7ETRywziUOFhKFpBw5gQcwOxPH3vwwmAmx8/IUAwA4BOprr/Z5VeJ1m+1PQtxJe+UvD9ibe95pb9VBYNg8q9SIidPQR9Uj8tDPCddAj9AG+dnu3NFUzd3vcdSpT+JNIdhSOOf0n9wR6+u5NeFTMvCKo+XFa/S+wOmRtPifrO29wPzzd/F6IQGA1/TFHQbYOPiEqQstWfwFHBJakgFfFRkC6AcMHCAFXQ9o3SYliBfG8Sz/JiDPnzFrZihhuTRBgC9fCzZS2TR3LjWTMzivUTLfFzkWcy1NOTeLtibj+DLVhh55byxJkhWTMSRSQwxlzRr/tgJenRDuRflQaQaHrvCrkPxJzOgpivPGOOFvCuuQYtpXYuMIXdR4cNyF+s46VdatCMpU2NBCwsX2lMtmbsKIRMcIZcBCXMQ0oL80qMI/RMBF+8GA6sIW/8K2/8bc98UloMzw+MlCAtT7286AcNu7eNST/+I6AdsW6OrG7OHMkPJCHukDvfmocvBb2QCrhvcutQfJw/4wQw4JQgZYABVF1w3EARxzWBUlpCJ4Ph1C4ij7TCVE4C65Di2zOTR0OzSDqDjwYTp44DsyWD//8j27kULgSD5Q3UO4sDyIQ0Ps1DiLtUDRfDNwLzwCxyx9GTZJpyQ5oS4WnhuPzSWWUxLXLBw9NQlAchKiHACAuAhVavdcAP9ZU++mmfXyXOgn/uxn7uJFW+XGct6d6N5EytpZitkppdgu3tUioNc93tMLqNd1Z9M6BtmsVdSTbtuXfdbZe95MuNmAr+IuZt0CPufFQeFvzutML+X9RfAAHukMtvTkDu0zO/n4HfGH3f33L/X6twIDdfnRUwgRcP4/ow6MHwTJAhX/Vgrz7BpPTxEKsiBnwxi1MiY5FCCa7SoK1SbFby5Koiw+qjBJQDH7nTEwUDREAjFy/DQgNy7iezN8kCnlEDC6qCPmqCojdxyMdiO66hPEVhtArgrLchKZIwFxEwmZpPdvrf89J+7/jfYeZeUV1+3kYN0WleV399VB0d25cM9Sv9YBCMoAc9Dwt8WzLsv6sMIOC8ejysCRXsRaLsDKScO1YMHus8NiUsRdZcUJHsgBcch2CM10tcyrvNK7rdFvMdlDHNdv5t9YCt2ltOaBKONGdu2glunNjPRQE/DB2vvBIva3RwNVaPxn4gqXVwOM2RKClAouuBrUzxHa0yGwWBkf0yhXWyEhrC+XHynElDW2TzCgbzqoyjYIBz5bATxrB0Depz8yCkA1fEHXZT5xIUFIAjtilT5+DzYnNDqOoy+dCzRq7ierTSzmaR8CuyPafRYxnBrxjA0lXxEaRARBVwhILvsTjf9xUvMd4/ZdvevY0O4w5ORozucR/t5n/OHITNqvY93TvNbf09l4BtUHmNeLd9SWA9c/YtXCntdX0tfl8tjKatvH79oW0d8O6d0NHuUeoOFpVOo6ZeXTq+8tSemHyPRQ4e0HjfmD6fKnVv6HqvfcoAOEVfymBAlTZQGffQ64wAaonxP2HwzLvRjRkxFZ3B3kMxct2yKE1xzpkyf8ZCIn3Su/gCcDWC8z0iu+bDES7S411jGpZDAWQjByHzBXhiz4XS61HCehyyo1qR9gWCX+6BbRdB7xfw0ZcBaliwPdiw2AQ/mwFAT0qe+UZfqtbOZdzfAl4t0Dg+eEQNam+t5sE9CpZ9ea38rQ8NCz38YLHsyVIMRj28hTg8Ie8sZNFMJnnsYOB8P2yccL/MS64clzB8jLzMx2LcxrbNC/TtEyk9RiHtfSO9lG2N1XSN7/5eRGs+PceOyrfunYbPSsR+8KNPxKAvWi1QPcxfqNoAt/9gBF8BKTigfguRktIQ5YeCDUKBVxlSaAexwU2yv1zCOQCDE2typ6dzWd9DB+CzlxNTYoSDvsFDpkSDwnMDwYtjv5YjwGnTl+pDqfUzXXITf5yi9r6jE+LikYLSvzWiFCaCNKvxjZXRstzA/77xLuSQYQPwr0B/2O4wHwo/THAPr9Ju3UrvI6b+YYVux43+Amw+YsntziIOIS4NmurN7QStgTDdwG1tcCLtpUfthkX9kYZNoEttksZt0j9tplF+HuRt3sROXK0uD9rOmoJuWgEe7j4OnTwvLo7+6a2vdsPfQj1PzvR/me/gH4+P0eRQdMMQK2Jwx9DQaWyBAn0AnzaRXCfw0rWBrKPxEp5B48axUHWyPvwRmLYSfJUB6doSrDtyKznywhvibLFy0c3SmNsSsy3CsJ1yg9RyxarSSGmSqFBR9+oyZmChjQKyGl1w8YRxr3+wZFtxEpW/7WBgiQdPWJ7f3X0uz/OfTf1uR9EOtgmt3N0OK77dYykdvzgNEBzdW4Ts1vmtGAp8mDvc4ERsd+P82/E8Z7ssxl/8XBFM1pMMdeas5TsMnYSdA1M83HiNKmxtGRedVsHNfWitkyI92AMt49mePiYONxn+pMquggpPEmIu7xh/jlBPTlUv8PwvkU6wUZb/8LUAxjXQVgexKoqwvF0BhA6BGEdx9ZRRiL1iVHwB5fryvm5CQpADFmiipVlzXEui8qLjmvCjRAjTvk3Taq9jsBDjhCEzozwDeByzaAqTXqGzLjzDEl6SsctyzOWSQxciZsqxxAMR+DgBQUYheB+At0Wg+XpwMqcwcztPsm9P+XSfSaxPjTy+2B2vHakejKhevH4+OUVOZK8t8RG+Ij9tyoid57yNr2pNtKctlZ9dmPatlNw9mjmdobo9p1Ft0Jt9w9t+CKaeCdq+SaKeU1A+leHur5Xe61Pu/fy/Pbb/RcZ/kCWPl8h/7EQP2oIgPzhwAe3gelYgMtjAxxLgZVwxAqGQmOPBX7QQw/Nxq2AhA76B52ghStNiPHnhnx6CbZoh4jnSl3fSNuPCu8micjwSvmQyqKtipoISs2Eyjx3SkhzCMyiyZd6x2beCFDWRZbwRpkug12oxKbvwTxegmfk/v1HgDen/Iv3/YN6unEW+6Ke+Fi2OboPdrZhOCcSNRMHdsHO8/gddagO8sr5NKwj8iYWtCvx8Yye85G9cWwVM06YcbP/cz6uscirc1rrMoxv88Tv84i89KnQtNxIdfaf9i5fNyVrd69i+JgF+V3l+irfOtWmO4iVfIuhPTmMPlfHvoQHgCjY/9YEQf1ZgTKGg7tcglQTRUMzw5SrRy4YRQ0tCNhMRqjUSr4DSCzRDDL3iUQQDUkySv1IjknKDE4hDuKKjWeDjwwVzeFRDuQ9TddLzl2zzZ5SzUWxzNMry+G/i7kZild8igVQiJ5+CFaZhq4SRq7SBLjOxIuCgr/FwrQqQGTaQLmu/l/QPsLfvJgjPRnqesNj+6mmOUHXunDiuD0h+ROaNxvP+B2S9l4Dt0Lmtf53tqgRdcnoNkpG9jA8Nk/mtpp7dsiXt79Ud+EruIn4OONYuex2+hxjOyFFu4XhfGgVfOjVfb+MPi2B/vyS/yXmf9M5/9x+gNcBwMKdQiWMAZ/9QyfWgks3RE2ggwlWRcUSxBsuBwXzBSz1CHYfRnkniYGER4ZVSrEaSIJOy1WUSbMmi6jzCgWNS6dyynvKSyoGCl7gCgHdCbIziKOyCFcZxvy4hsmOBNb1BSuYwp9ugwPRAGbNgSbAPh6u/tRIe9YhPOP8+apvOvBrd9EWuTmONnzmN3WetPXs9fxtc5sndKN18rmVs5/0cdFRsv8rsVnWMk8wsSC8sjDHcU7SMqU8MaYDc2J+snu9dD6K86aF9aJgNP0Pdyqodl4h+KnMeDkguhdMuclJe4QF+4ZQPNWTPX9Gfh/gvy/4vw5oQPvhAELYQq5OAZ7HhFtZwvD9xfgPxEq9B4qkRfcoyV3FR6M1yvX/yQyOzHpzCsg2DULozGcqDkvuzWAOTzSHzgNxDxb2TiJ/DsUmTdUszk5TDSiKzWkZS/0CC/jdynTtycysSJ1qh/8cxtzARdpBBT71A2BtQyIzASnvQX9XPwy+v7NavTkhfhI/uzTWvLpsuY4g+z6auEr9eZYLd0IxuEtEtrZPN3q6te1F9pb3dbeptjRHtcBg9gAhNjizNlvTtv9udyO+d7uFOGub+OFL+aoGOipzOvu5uxEv/EGmfGbT/f4mfYDJfx7t/tiYAC7yAAkUQRrFAY3Zwd0vgtZGQoNVRHTrgxmFxczuQ/qsBzqRRPfFSL93xZH7yZg6BpH+ir4Ch9X3y1YpSKOdS9xfSXfcy8jkCc01i1+TyippCr6DCfi7SWBQiThnR/K1x+oTxgR3hl6ABCKgBLi6QZYRQo4kP1FgwE3aPQJd/gJjus0Yu8/euNYq+aVT9zR6d4FldURNtiodM/9e9JVrsoMwM1v48b+u8roNMTZNsnco8JcN8nV3cKat8oBuMSeas3THsjXMNFNtswBs9VdQ9KXm9pls9jip98bk9/2yuR+Sua9send7+wHee5diPNeWvNIbPo49vcFSAFkIv0rBAhOxAKxsw43gAiF1RXX0A7J7xzD1xViiiNK2hyx7SkGmCO+NTC+CCqCkzUmVi8FwjlsLTPLmDy3hTV01z3+hTaajj105DXUeDvIlTN3BDfH6S+AvjBObivUZSmATiaiJyHffSDvBBgHcRpjvw5nRBRKqAXT0w2dGf03LAcaRPX5MACcLe4xBPk35edihvGHnuKPQ+oY7d0Hu+OADdoHRt7VSdfhCtoE3NVOp9fVoNUR5tZ+6dYGrNfTg9mLuNoRJd1mIN+cYeH3auTu7uW2WOoD/urITPDoQPB3mPVMg/XZq/qR8fqj9/4uqABLAwIVpgZ1tgRBUQxf2gYozBFm3QjrURfvnQuWgRyQyA6RTSG0TRIosyXs6xZihCms3xvJSyxdZCDOTi6fmSRJ3i6DyycO1C2h7SmqaSsvIip1gSf3LSimJSIVdSRgcBtMAx/QaRNvKhgcrAq51A+xqQEosQbQg/gqkv3Pme/BsPSq9ebpz+tes95oXON1INedW9z1UtBmPtaOP8oHVdFvl8XVmc14cMKyNcsIrsDJcMr0tcAW7Mo5m8JzMMyzBcZIPs5L8cqtINGbwNCfodQl99ab8dhKmd1Wz92pPOQC1eLC0OqoKui5F/Gcg+38v/ceKPOhw/7v3PhfwgW7pP5jagzK2QSz+RJQaQv+2Blr7hEfqiDrahh8MCc6vh7Lyi3UoiR0ujNr4SknlDg5Jy6FLTw/WjF/Ej5ZgTNkBT58VDSlHDyy0TPUTjjbLDKTgzIxlC/3SSvLASykPSNQjSdkkhqhJSLrrhEOKxzptggJeBU4MwBk7w1CmPjh1QVznvGSQP3eVusmmfSbmuXOjexCd+DEYeUNP9xiZ99JAtkMKduYAdfHhdg1LdYoi9fntdZ+gNi8Vdg8+trsCtvRcN6WYN7nJOMHceIgr+gAQeepJO455eyTMPPxM/MxkPdCv/mCVvslLwDDbv5mjQZA8ABlkwwtRQMLQRL54wWjahdG/QiYOBy2mQwWwSAr9BA7jyRz/RX8vidCURvKYypVTCAsKyx8jSTDQS05CyhcUi39aiq28CtNYCu6PCmPWyrlLCXnVCeakR8I9CIvZRhwNx0ZahAmxBWz0wdpag1mrv7/swTNWvX0qfuxE+xWo/I3BuPV3OkjOtod9uH3jdL1Ftuv8stiQ9WPpcaJtdCvNMMvhc2r2cGonMto5sGVq8omvsOuqspANceu8csqd8ufSM6VVNAWbNFztNW6R9U3O9tKKtr01uCshd8Izebx1eQbCe0GL+o5OvNX1u+Ik/mXcvXuEABgQ/sVvwaKKgFijw0LRAdDpxSsiw34ARynnBPiNSNUIxnCMiqunR7lljBEECRWBTbi5yjPuDmwqiyR3Dt2bi/AXjw5qjEhsDq9ATP8Nzeb+TIgZDKfyjFMDywQWi/nniSIsysSyhxN1CYDlxTIfiAXfgzX7RhhyQTvwBDJLf2I+Qej2fWz3f5bbu9iNPZeVOnGBu7pqeMBteZ34t6EHeF4ONujs9zTZdi+wNmlt9agmNhARNaA99jkHdfg2NoVL9noMN6gQtyzR+KcOuCg0ebHVeXiiusgUOuP/e/ur/HcJvSESfgvAvh//v5KLPtsOAWJCf7wnwoNCgGHsA+MNgR6WRSh/QfHbRjwBgykHBwaXRDEoR+CEBVoBCPW8xl/OCbBnx4tECmb4iKlQyvEdib/qyzcDSnT/CzbbyolcyszhCoKfSgY5yjCSyTEoyXBZB4kwSCAAhf/eBpsbw4D/hKPDgX8rgp7Ufv4CQImXvFF9Piva+f45u/nPt5DPue+f9a9Sd9+/M+IptjzpMoXT9NvKccH7M5lX8VVvssVLsUXFcr+LMZZtcmSdMiVmMoyvss8s8xrgc+qE9AgjtMKs9R4VthT6Nn0mN3QTd8mL+PE3+S7I+kyUOpuTu8VrO+rg/Xx4fQJ3Pu+NPobSQITsf8vDwkmGgUuOBC+WgovjhfN0Q9fwB74QRX+tSUiiBqaBixU+h8TNzGfPCU4+TQLHiq1pDdZbi5h5jieqDEmVjgOqTOxKjbzoTTKfzKvLjQTri1ZBzJCFihFHy7yjCE/vCglsBqaOCLouxN+uhr9ZQzqShI/rQSLbAkEMf2ufgDRr/Wp0/ero+5J5+/6KOj59ugqGOLpSePX1tzSrd62ENmSRtuLXtYtKtnfKdUwp9gradWjetlAz9Zck9uEyNmN5d4aN95Y9eJCn+OmTefPm+m4CewV4+8sofABMfbm6/S+L/xtDfktdwHx7vwbIgb7iABIfgrM0gNGtg4YMwfAyRJUvwq9rRZfSQ5B1hqDGRLhfB9aORYX1SOWUho7bCftVh5DTyowWCKHeiwA6SVosC2iaijfQS0DkinaMCsSFykdhidlNiePVSK3ySNcbRs0rx5KWhN1FxjXYAp/TxDB/wCPmwcTafcpT/4G/u25z/QhGOVXoOvIE90IgePGM9ZuPtzdbdDMGtbupssdgtHFSMjVKc6ZSMZ17MtYbMW+E8vwxMVrv8tIhMewic2VRMoZfdCg3M0Ed9Sid9IXOdls9NerRN4rAd4cc+Nih+Q3rehmOeuo6+0s9fGWCvP+1PiF9fdlsf8l5PwT5QZc0AEJKw5G6wZrTBV1MQwPYhwishFAPCMwcRetRilXUR12VS4HCiM+vjKGeyin4jUpLS2rrDfl3jAfNjiSfTNdIjfDvTT9cjSibjQ8uDDEnzLW2CtzNS/uByagZipWdx8BdCQOZRjobx0GthABXBVZmwjh/wyPiQAJuQR+b/gP8vw7l/BHbvVOIempdO6AUOK1Z+hBl9zgF+MxG9hCgd7v5NRMINtNI9P09Nih/NKOVtjxodS+ddlr1tewB9yaEdy4hN8nUOGTFORbSuegDulLh+1WIu4GpvOKM/PiqvmKyvefTP8Nnfv5eAQsG/93cwkIaQKgVA4yQQWLVRODzgf7kxiIlAp0qx09xA2cdyJnYxEs6SYweBWr8irx+hlyzS3zpR6yly+SIyNnXTCEsyb4eS956yi2ySwOuinLziie9CjOfyPvcSZjwRw+8iEb+RRYZRvRkQy3XBPSdAO8JwpoSfoRngDxGvFRK/dR8ucBK+40f99w9uXa59dIId/3LNFPgtnygcuyzNSqAMf6StHR3MMBMs9LRMINEc6QMsJR580kd8MP5c5cSsaxEtHKasrvN9TOc88+99cWQ9XfFNyM19vmj+Df4uKrLeUuROoB5On7jfHr2u7WqvhxEvSQmv8+SPk7ngbys/543A1sVQRjGBXCEApm+xsMxg+UiiIjshV7qyhmchsU+C0a0yC0SzLPOybvtTV7Cis92jfsnC4NlTgUXjEIAzjmCTOO3zXwNTPKcjLs5THR0S0fjS8J8ieCvysv6iD7oiYZ6BihkCBRkhBouRmq8gc2ZBK0SP/w2wrq2PYvOQPm1u7me/tzl+eE8vNsSOEp0+zl9NtnP+ZyttcZr+By/NSrPtzlpdNBUdnCwtNdndihRNXHq9mOq9f//NuZQNsMYd8D0t/38eNAJuUh8+hM1uoK8+1E3/BMxPJH/far9vYCBv2wX/r+OwPdNP0kCgnqsv/Pxw5UywFqwhRJ8gNMTRpenQaVKx/G9gl6hyO4Bg7NVScm1hLkciohRxgx7CxarR3Cji5YuSJa6y4a5iZmLC6/uynoMSxH4CrC8CgONyqPbiRividq+x5YNCOoPRgDuBzMRRBNFhUjkgcxnww2OP6LsAMDVvTiKPuwxur2BfMXpOHSTOvPFNkEh+TFrNHSdt6Ip8ssN9llHseU/NRKMsRsyNEpzcLqW8+F5MIgHs7AsMS57M0zCMgN486uMswl7tC6KtElq9PN3NZRStf6+9zvddvya+PGH+CW/+nUMOU/WfBZmuq+wPaJLfAqgf060fXfbQTDiPvV+gr3QAERzRFnEAdr7RjbhgwGgx9BBhKscSU1wxeBwCpGZh1kRS90qCJT/TIcQCd8lzWDNSuc7TYsVC4SzjZdpTDXgTWk/TEYpzLFGDKBKS5R6TDPcCgrei7LuiEk+SqNNxrsHybDBxJQEyDyqQkCGRn7agH3UBEdSPmD2gjcnPFPfAAaquozMPigb+Ql1++NS9+TYugZTNuTNuL4ZNghct1hw9Z8ftpPI9ZDU9lTmNZvyNmbdtjSotvSrtuaz94Ws99JpuLmk+S22+YVI+oWDusN9u+V6e5u+fUVZfIq+fvPafXh/wENQPgQ8gevxfqpcw34Mv0ZgRLJOAC4Fxe28ANdJBucTggYnx66eA3P9CHDLRNv3SRh0xgLFiegYB7/2CiWTSMqKirJGyfvkirBzSkq3ynUHytk9SfFpypQ6CRclyiLbiBVAiVCYRp28x+47hI2vBlrQgpLwRKOGgHuRgug1/elbQMsT+45kPulPeUI7/OJKt03m+w/LdY5j+V2RdCWNN+frct/ftlAjsgXktQoE8eGmNCe/cbPr8366sfpSszGPMrZI8wpsc3b+cyg4NFGVc+nxtZ509Lj99uqz9bViuHGb9syb+dAx+Chje0uXeaszfNjNOzbPPrIIPLkqQDS2/f7KAddk/0nsg3vWwNFLhT2FgmMXBoV0w7+OSAbdhRZqCXGwxlqdyr9pB5DbC6JByOAbzFsZycvezOeWCtJaTRMgS4fCjSs9jBhMTI5hTLwwy6pAzPTKSqZFTIeUyScnS+7fx3Beyvj+hVlqSXDVQ4Fch7pjgZ1Wxau1f7hsQ3Fhff0hgTWwPA4VvtAxOrssvI9dOWl8+qNwuBaZeSX69ztId8qKtrEettzq9iLptnlWtidktkqX9nwxNqhg9vr7dxzFN9trt8amOMB+OJGmeiONuYa0u2BDelEhfNk7+s2W/mAGu8L//4bePJbgwTJ8fXL6wk77fn6xw7hcv6DDBOhWQMHBBdymwjcnxomCQ6j5B1bohPSJCHK6BiH6iOo0h0bUSZZ9yGkTCjzXyWDkSmB3CeFtCklTykkviiTqilKcCbCvyg5eyIsZSbR7hx24yLU1BVgPR5kng3llRiy1gRjLBK5vfv1EwtW8PJJawNpgupnlvuWlOIJnPPZetsHlOs1dNWK6ONtbtBCvtxeh8wdK9Zcw8nluND6jsjVwsz9pMhBWsoK78nifslPNMxoO8qBvM+dWMw8FNTGcc/QzNgagtOdKt6CU9jx3OO/i91mpekjiOMEzu/GzunvWPavBvCvKP2iE/aS2wM5OPwskwpV+QHmyxBgbwdGqhazzwwMUBzMCxJqoiE6Chdifyb8CRyF5yre2yC1sC5EjSUPdjGKGyoeKTPYWy6iojM51TGBZDJBQTTEui89OzVl1ysLpjSnpyZXgTIvXSAnny5VXhlyGinfBRL8OCKtvwot+RmoiANV1hBVf/zhhAd7bfWiXP7NwO4TpvVZnujVte0iLePQ+uYIm97Be+FlNNsLXt2XSdlp2tonjdj1t9mlCtlkn9k50dpOR9pwu91biNu4wuHRDd1yPuY/Od+RMOthDeJ0iPBFUuW0efbHN+niWfxR7e0l8gHsMfNiNwcBu/jtRwztMv4H/RDS1gOk+RQhlgl1jRgj2Q5YNRx5whP81x/+khiMGCPguhyKxyW/QiCmAyiuRSO6qClMlyVbWiq6PienNCnXhyg5ribw/CjA2iJJXyh+qh2hgiYfHBfhVyOhow/58R5SwwdLLRnw3P9gKBKk1PdDTQpSle9B2gE1recp1PiiV+A2te+MkdkUBecLjtMJ697VsM74u9coasuZp9EDe8mwC81ivMi1NcoEIskS3cjy4sre4MhZmc3N+8nsZ9HQSszOEtal+c/pOtuaY9RFGuGUSdlckOfNRN9nGe58zOXz7fSfW+wimPsSq/Ie8QEeBPlpKgjvEv+eOA68pQRJBhSDxQm+qhm99A5V2R7UYBTMECS9pBl8DCnSyB7iFC3IvyPD3y+FtChUvTGFby3tYTL6VzFVjjF1ZjQaay88VjYrBCyPlja9jyez/jRgByJ5jjEYvBtYOCwPCRUYVSUQBg7KLx0kHwduPxROPADFSAuaWvnRWgKznPLLpfkfX+y9zvG03ubiFuuhJuIaVOVXid4PsuAdQNy0LN1CH9s9wtq+JNtlatkmLdxfl9h2MN46YdjUHOHaJtkB2eSL9NqhSOlei92hOe5/OeH0mfNQAOZzO/mLnusYof7Qi/GFzwMcnffujQiyxv1gBg3wnAMZRhF5+wjxeBXZDA7/bhm5nxIKMh3RwhaTsSACXhpioCPamh3vCyYheSAtuCdyNCPPEyhrxCWvFCfV/yf62iSiXSlQfyHU3ykQQR3jTCnaCxgqKidB2RHoXSMWTQuoLB7ybAR3eBeK+fwsZg8TVPXAqQa31O1xfP2Rceay9/PXg99DxOo+YNlCLeL2CNToeNokGtAbLdQbT82/Kc9eass5mssA38p0lMkb6ssl38hbDM73Y8kYAtGgaMsN5tSsf84QldkpeNI/D98ncdfP2eQFMd2F4+p1geMOG/GFFeo/I/czUfBM9fz0AfbTcwJMm/tY/AeY/gAbxw2jRAZSWhMCdwuPGhmuyxBR5R56SxYZGyRHrBstwyg54iB1liw7FCaWOC8VCitDijC7Wy/opzDH9jILei/LOzWy5SzA0zXFZikLqDQ06ySbRzFAZB/FaSxfRRljDCYH4RJJkx4iNww1exZzJwVAJw77M/6z7QUJhfft1v3gQvHzHvaP1uupz+4qPefWj+jEgeOKTeMwteAkxt6o3t6BKtsM0t37jdhhu90y4NYok971ONbofeDLnda5SuNCZdjup+bxiNuiCOsdCOCUHPCcg+VwHPWugesqG/o/1fFeOf90CvgeRQS6vv2CGgmQ9wLZ9Q398gdxYxK0pgxDrBZ3nxDSxhoqHhTOZR7CPxfqLCGhYhovZiPhdx2e0iSWhiAMXCXFvyMv/SQCqibquCMRHCnQliEmhSq7sR4ZpCpO5Bo3KylWKhYW1CVgnhDZ3iBMWAoRjRrqUQOl9BI7pvvibQq7g/OBLgHUnuvGvPehJeQRmO4KV93e8eUxDNdACt5F2tG2RtdQI85izdFQ0sv+0M3G3cqFScubTsvADMpYDs1qAcqruM9/Z8sedtPIE87w59eOqtHdHt3IeNZr3uJR89upaeg1C+KW8O0iTuhcaPMqbO7qu/h6RfSb+/3n7PnFlAOPZv+vNAlQxASV9w4DHwqgOBUvaA9YWxsueBRvMCFRhxkwcCZFlx5xoyq1YSOqpS2/Hyi4mi/+3CwyaTBFvDDg0y9QQzND7y2+YDTb5yqKzDNq0iaEnjHe0yGY8S0f7BvJaijHhRWw0CHCIg/apxoOlAgG0BJM/QFlnQqtyfuNOwKJ5PXjOPrrb/ClsfLMbusRieuyCefxBOWEUuMVct/9cOCvG9tEgt7tuNdcZN3pi9VHVt2yhNTKZ95B0dQfs+BKntZbReS83tkC1+iCVd763+39hOMMVvP8Xen5CfmFq+8Tif4wl/U1EgTUNfu+WwnqmAAcHA5ajQUlURKD+QmXDxYD3Q3zZhnDPxELEBwRcRRjPR4Pfxcz5B90wxq3CiEfXB45/CEIGCLbfyLxkyWgSSLUsChFUiEhuyovqh9RTCupFB0Mbyq6Xxk75SfbYRQMqCO6Tg4A/h2YQgdsAxeCc/8HEA+CLPcWRAb50O5kOf0O3+bz+vNWod9r8eodRNlUjuL869NZNNt6MtC3+tTfI84Q6M8mOs0xPswfJc38AMrWb84ME8k8F9E3p8n9fdTigctMZtgqls4qkty84tIFGeEmHNgh4eUJ9N3I6+pwO+TWCPArmuoGYPUf5fC6IvvxBfcgDAH2Cf00/Ab0ywLBEQ0wWAi2MxPUVg3mGxkqARJ7bR7z2BblAiN4thvUiiZOsyAMKSm+1CWU5Srs3SqGWytxVC+ilCpIiDIlRSnSRzTBLCffkzQoESQqaTNmJiCIfTDkrhugSCy75RYX4ybA1BGlaCD1hwxv+Bik5gYj6xCiBwGEbgjbMvsPCgAAefW9yvfW5+9e+u/YverQveh8WOYrT+Lw3+KI9dxgeeCGmNg5+94bXtUOpt4bw9MP2d+QhdO3seIKnNSxieZuENcL7+pk29rhze9Vpd9gJ/UFXOUjs/pVZuuR0f/Rr/GNLwQu5PfHcQhiTv0kcAzfRwJt4A/66gYenxJu2ArvOxVwNA6bkhfbfxEx1Rl1+BR7ixtdhxgr/BzGTxzlph5LRCBHDyAkHSQLXCBBdCfwyx+V7imvsB64KitDjxyvACuxAhmrRimlSRTJHSbelg6tXyHPHAitZRsS7QBLLBQWq/ntCQyaQPLcPAMyHetBDvrbjeSLBPFh7d40b+iEX9q9RuBR5NYITNn2V9Swo9Oj7NLoFs/fltKou8t57tIc9snuANQ6k8ko8tXOd8pefNj6wswWntu2ZdBfL9/MF9XAZuMFqtqBROjup+BFwu17/OY+RPOdcu08+PhwvfOjAf8dt/ni/AT0Vv+2oQqphASp3w8nUQlvphR58Q015RhMwBLFihzirheOTR+k2hx3CiFeCCIXYSJMNidmaiNS4itx6iMvjy/RsCOW1DGG9yL88TJHnCGU+DIriB8wgDFcvxxQLC5SSxnzrSnLTxXeFCRLxhAlVR28awsuhRUpbwWvWw2dWv9ZAwWtTfkAvvyxj/NI8fSul+4rje2LT+pqDOdy2+b0guELheR0qdwOYuNzzdi7IuMkVdb8/eOKUtW4MOZpndVYQun9Ntdz3uxDU9oOw/Ctmd7IwPTGm+MI1/geP+lg5fy9Ue96zgC+SPVjawTqufoszwfSsf9R+QqiCAQkHg5/9AdM5RC+OAuomhN9RQ74bxZP1RGc9Rg5ihUvBhtsNBkIuhyk/BwX1R1BviCeTB5HRSTkNB6FBicZPR0HtihSOBsdaSl8fBhK+yi3txSQziYYPRB5GyOEMAt7DB7hfQVUlhf7hP883w93o/kLSQeXx/OiYP7a6e2fkfW5peiA+uy2CuRo2OS6rN9Dv91P0dstxdeg+Ngf09IQ7tbmws7UitVBBczuG9VD08q3jNVXR8tG79ZVJ82Km9msEdBpCd33QtRCLeE4ctnL/OVJKd+o+eqkLuWn++88aesAU/UdhvHBqvrhKfdun///T/yHegR1KQGk7Qge5QXu8wwVjgoAqhCNXA9Z4xPaShSK0hbRXhmjqBlVlx4bOhwWnyM/bx5+MSh2eSA9GSy+IiJwRC+06yLWNzEO3yLz5jEf6SGoHzEWByAl0C4PPR359SrhihkRkCUC3BSmKh+JpA/Y7Bd68QmEIxCz+AMqNgijaP4/XABAbfl6zvifnfQkmfFVHPAZ1uoyk+xLteR68unjl98QMuhFaNvnOec0HdgAx+Z4RdYSQec4+NVtsehUTddQfepw+dkZgOyHqt1/Pe9/aOJgg/I2+udD1PXMye3QN/kTh/O+2fxiEPk84wBvGP6M8QQIXwKKhQjARAbA1gu84An7aw+7Gg0/4RL6bBBkkhUA/BMa4xdThheTzxkcHBuiGhsi8x4O1hvofSJyXBwucyUKLxy4xSdlYhuOEikp7hm4DSks0BdZlCcT8RRZgiS0cBGT8h8WWg1B6RmKkgg7sRLlkgOlvArwUP54UQI2bfhhrfkCYfLHP/FKk+zcQOkOFec/suG7x+Fj5touVN3kEtVU49m8SNAPaNc7CM2mEdYORMs2sNX4Acs3dNbKQsxKidjA8M79m9sa7dJXHN8aydct2+InON2i4eYxOuON3+q6QumD1e56Fe944vKpmfT8bPec5fkw+vvNu/6UewA1VAPt5gScFwgxVgnD+wxNrg3eAhLmIxL6FxeVaBaEHBy7OhohFCHivh386yWp3yAmLyokLyO0li3+pST+5y9MISWO6DAB1SQwZTArhSNkjy6PQyFLOit7Ch5QmiaMIhpl6SDtnhV9ahr3ghBySBO6WQtaDAwZEgaItwTspwAnMv33Svv/q/XAPvaPju6kpPGL4ufKx+2QvOGslOom0dzc/eehLdnzhuZLwNaSxuWJw9Usp+Xge9ZlYuZ+sNghyedNU9xci+mR7OA2+OseM+Ys4O5yJezlGPLmFPKo0PVPgfdB8fnNmPwuXP7wTQGn6QKMVwXLXgecuAilhwsr7AuTOw83JQ/ogRLJZBK2YhUuzBV70BdZRxmf1BlO5RzKfBsGViARrRzagSOCfB00ECaxpR0CtCeH+BwYOih6+xtkVicGThpbzCTCjBch1iB63RPRjxvPkw+aLhXhiwoY/g14nASsIgYH+f1h4f2Q//YukfVEGvBqae2xQ+nhkOVd6OJEMt5Zlt33oNfUc9mEcdIyZ9YNnc7DntRvGMyUHdRCCcuAwtQit8uBNdZN7M3abdigQ9GfCdt2pNWA9N2u49oAQ+H1seBA4OTeu+a03+iu5uxqQ+3SsfIy5fGBP/go2PYJn/1RK/xRmwKyowFzTgcA+gal+guAPAyasBCDgxGofhVwsRYAUBr8ahttKB9zix+2tSNLGCNjxyfgzSXoLCsXQidyoi3J8ScH+y6E5ycHDC8Uxya/2i1/pSSGZisqlSFuqifx+B3FxSKP4Bl3AB34HRVn2BYXnw9x/g/qxQmuawiLEAQSrACFav4jKPmDv/iJx/FOivOFg+otOO/g8eNocOuab95pHOi4Ntpd1uWmXtcUf+SR5tWr0OMeCtaYxeM1sNdhguSkvtoqKeZI1N6qtujD7OP9Aezyy+nN/u9tw+94ifSDe/VRR/lTEvueQP70DwC4PgNnYQT10QfTWAiRpwsi9AsgKA9FPQ9TRRIEnRLG7xQvAxbnRxd6SBmpdhlCmBy6ZhsNvB8cLh3qhSLjeB6o+iSRKh+wwSYbPR/vdScc2B6KuCaEsB16tiSkZxuRkiFhFhiHJR2ErRO2lxfl9A2IFhE3BAcW+QmCcv+0GwJgzPcKgvkQY/Db+PAKcOkg8+glZOOcSOFvbN7rWNqua9pxitSGVdeP9c/gfdUkyszi5dRIKcswzdTu/co8PtWGO8z5OdY7Ac/kzNdZzdJ04dkirNdlhdxsUd120t/mU+Pg/eNceem+ueh8iO/wm+2lRPWpFPNiwPro9vgcAwAExv5OKAULggSQFQqjSArIDw/H0Q97/hMO2xS05BjvHhmbsh27pRzqTyLnwB/eRiaYFSIwXClRfiNy9ivFZiTZby0M6iTPpS1F0SQU3ixhpSNI8Spg1yHA/Ce3fB8iDCQ1NhzxCR9q5xdKUBk72xIE7xInsg0g5wtfFgjOgwSGPQKy/vxZf/w5UPWYP/cr6e3CPPIFOOfMje0NQuEaxunjW9yBBefq79gR9eTN7dZBx+OkS9bfnuNYUNcioOSK2Nmbheauj90CQOmPL+JBv+xUvecb3vC/ce36PPVxMfO0hfltofh+t/2og/3l3QHcBwLx7QXaQgYabQnGNwo5iQyV6g1Vog/BgREUthKlGRXnTBW8txiSmheVNBwqKhqETx8mtBzUGCKlgB4WeyTEpx/dGCYPaSCa1ia2cSDHriaPaB9OZCXqKh1k0CKEuBk5AR+wNhWIORodnA/AfhSEIAklxg3kcQLmIwYj9PuD7P0FmvUXo/VEw+9BkO0+oeokq+Vd/+WHZt6zveFPG9iy8d01C9NrxtoDLM90ddiosMzOsNbatMu7gdWoVsy7I9XQPs5+59XKUdHEXNcBpNX1itk5o9qs5dwV6N8Le+EIheVhn+Y1QutGHuwg+/CpxPFfj/aynfcMJfztVP3EsQHReAJrCAe7KQftQwz+vQvUehFbtA9wqxakBBMLdRv43BV2sB+YwxgPmSPAehuOAyfNBx5ajCkPPyDgQiu2GSKQTizmRSPLYyyLxyPMfSsPLSNEfykvbyHpayZumR7xRiLnthrMMB0F4RXbKhf+nRAVdRBl/gpbGgnLPAU5aAH9nf/ElvlWZfpR1vEcVfWwjeqWu/A4QeTIv+yc+t4SjunOBNu3JOf1h9isleU/mNdh3eRR5ddlDuVXkNlkGuajr9w/medupeBUselDMeXDouwwFeqDIfDCLu+2xvPpPvQYnfeAC/lR+vug1/1sNwDkmgJvRgTPNAdLOAhIXAtYMQx7UA852Q+FSBOiKxNC9hYiCRbxMBqiixjaIB3k5hp1+R/52hwUZSKgKx5qKiRFJx/5WCVDjx85lSVsHh8/FiUzox0YsCN0VRvQCyEgGxjmJx1J+xPbRBgQIw8eUBKmBgqEMQt/zQRAiAO1KP+eift7HflTAfOmJPNgrOqPLu146+IZXuefCdy+8eEFT9b1NN34vNFyXtk0e87+lNZX1sx9udRIuczy/NNy281WXtRrLNAd8tWSgNPrgtj8ktcx6dunOdxOBuDDS+Fk0eTQuOZxtukEfOwJfO5PY/J4kvO4QfiFjPhQF/6HMv1PzwNzywEiSQkVQQZ3cQ6sigq/ZBOAsQ4TAhghuRLSIBwv1xajDSDu8Rq0qiNVph7YjSbAzCFyCCm4hSSm4Sp0QSYDzisf7Ca7qysFcSZ8ryrymSRTkCi1jSHFRCWuxh2z/CCBWhlnpRuzkRSDYBU5gA/cTw6xDQpQiQacmwQXt/5FHP8gDfdPuvmjw+8AovR4ROk65O8U6uOWvevjl99AYejaYdxcnOUYf9pr1eM52dmy7uICjdqcouK4ZdwPFuOxJt8PneQTuuLnHeeWEeerjurZ6usTie5n4PBlz/LPCPatp/fiVfvdlvzrdADaFQEUSgViUAX7ogkjQQkKkw005gwvMBEfaBCZaBTWZRPbYBdy5hU8ORoOaxgwAB0EsBqmfx+MhhysdyEqTR5x+yJVjh9m6SOjISCXCyShvh8gVyNUHx5alyFuuhv4yx7NuRjT5RpR6BQ1rxUVMBB/PA8huwqD7Ad3egS+KwAcxf2XHPgEo/YZAfDkgu/NX+jw5OjHf+GdA+MnnNufz91niNbbw9m+hdLTu9ZN6s8lzdSrsc7x9NNtnM6mE9QGr8/fPNUn/dE7ItdiQNXNoNkuOdkiA90pC95V1OAWdOMoIOVHM+lD+OlK8+4Wvu5Uv/QhcvM5WfoklvjFmf/frf0MeQTZhQITGAlAoQcw0Q0h2wycTBJbwxF3VxZYbhbQYRqU+howUh77Ax+53CFGMiJX2CSFfCS3PCei+iXl/SgKlian/SncQyZluCkmAyVxPyjd6iIm8CWdKSD/cCK60BzXcx224xjXkhecZRTUShE3iA/gnArOKwqUswMbcgTZ/vzxiv41nvZOxPjHifB1bPMPD+teo+7TSOYOXeqCTeLIuea3YN8+EOTdft0JXOII09xdTeHpW91Cj+Fk/t6uUePEruHXJeZ9Z+Wglelk6ulymO10++4cFfJKXvSkrvYKqPl0JPvbu/4TLf/RVgPWAQOzVgccngYNwgprzQkh5Q2nuQxd0RDCsg+jgxMluBLhKRZOfxUQuhinLBjoNxu22xo0gR3edR0kfh/+eR/oISF+fyDoSCKGlyDUoSJR4x+j3yEjJh54/R9hRBuF5RzTdhdJgRhnxxJzCxOCIQ2Ifgx2xgb9OwVR//+i2f2zWPk5V/aflvJ44e4NKuyVG+gu2uajCuJWQuIicNy5FN7v6NcWxtoqpNQtc9hmWNIDwNaRNtFClNXtZtEPJdUx19Li4tVlP9VRf9dZlNh/n9lqvNysiNzbXuHHiuBBdOaoOeUkvuthUup66fDudu/i9vXt1fT94/pahfoRlf99+P/eNQS5EAUw5wgOPgrLWQ10Ig+hyhExfhM9KBaiVxeLGhoiuBohuR10uR0Q8iC2YSDinSOiVyLhiyUakSOvuiZdmSTjJSeizCRHniZFFyTtACVXqyJ2SSILsyBsgx6Zxx2P9xnSuRmMxBRP4RS4Dw/0Yw/ECQkUMgnT+AJzkAI+qPzkEPzdZ/b6O/b6YvAHHvHktOqziezBs+XHqOiqwuHHjuXqx95gleOn/dxStuLRktwN3eJ5lN2Q+eNvF+ApOOYtveMdOuleOuiWOuzoOe3+hu/IbPJVQvO6n/e88PZcffyNbvq30gBp0/2KlwQxVwE4CghX0ASkPgtFWAgYFQ5jBQzVnRB5qA+AHhOHdRPEChazThcr0xjZzBqxbBuhnB1GAx5U0B/LYSBHNCHgGyKuvCHMACP2MCHf4SLsjx/9oyGREh3p4h4ahhmPshqp8xTEoxU31w/9oA8XQwo+5gi7QQSS+AGGR/6pBfvoSfgPHPRRYfJOce0p4+zpOudV4ecGh+Fk6eLRjty8Xt7wWNj0mtrUSNUcYtdbPtOvldQnRtK279Lqj9L/rtJp+NP8ltOmddZlotXR6tm++dirJd7bet3i6uK+suISKujCLeh2wO2s3u3YXvN7q/PU7/iIOvlcDf75L/79+QIU8ALs6AcnjAe8jwwQ2Au71BDjyg9fyhTrnhOUbhjocxfzmBvnFhtMTx4Rmx4jvCBl3SEnySJjtCSiPiSH7SZcESW0MCiRGiXxZij3NiR7Xie0QSKkLCXpQB9NsiGUchtC5BxXCxdmCRf1ChKfxxB9dQw0MQrITwYORAP0uv/W2/xhFfkulPdOdPISkfJ8Neyg2O0KtebZDuriMuL19uYx196Kj+Ti09yoIOOTPNzgtuLrKt1VM+O+O98EZ+RFk+IvOea7vOb1m+jQN+vLXes0F/DAi+4OTvW4PPJNH/r2Pfbiqv45hvrA9AI/Av/mpQZ1WwMgAgr6pQdGYw21IQwNhxAsdxAAhhNFjxSJdxaHHBjoORmzMBs/5xu+mB27PR4VIB9qNCBjDyBquiE/fyBHlCITEiC0ciJJvh6JLCF2pxydrB7I2Bl5FRuHOBYDUhan5xFj6BCFCw0qKgsI4gcu8QQEawKGhv6Fg/ziA/iDdPbZavH/VfBx7uotG+p69+Tx/+OmgN80O97Qxtr2ENkCD9f45NTiWNTH5tE2pdLVZNAfBNKlbNCFk9JcH9INadSTKdW8OddkT9kAIdu/Mt51BeBlS+OKmOVpZehmd+tGg+3Lg/Fsg/Jojvc/S/e4Vv2N8/tr0wI+MAC10gfBKgQEYgzsXQizYhBdwAyR3BNJEhES3hYjzxXxkRlQzhp/MxzCax/VvB4hiSNc5SD+EyfAuyKvcSlEByQaZCr/gSQqGCq9HiQjUihe3SJmRSXhpiCOSyFAdh1HeRzRdhniGhfsqhT9YBHt9w6PvQsVfAiFTgblrgHZBwFX0vrm/fuVQvSwR/c6Eu6hz/Ipj+h4cu7l8OPheurqd+ClLuf7Kd7Zo+RNLd3T2+LdRt0oBuIyVN4HSeJ7leASfuPT1OO8wuWaw+dIz+huPexofOwQLPFQvfASTvZroPVzLPsudPr5sf/RMv/aLASv0AMHfAis7Af+aQzwyguPABBDYw89UBOOmBLnXBaJlRVMGxntCBgfYRseDRrkXR2xvhsqMB9IJh1TuSCLFB7/ryHfkB7kviFMax6f6CB4Px02OB/LRRtBlBwohRh98Rg+3RQhqxSfURAHsA/D+woHJQoqPgWVEwQu/v5IlP0iRPgn1valefHQL/BV1upRtOkPU+TypePCmt6qYt57zNnG+9k49dUQZ9Z9UNPistNnAtIJRNKw7tGJCdJoZNO2BtPgztW+WNVv5th6/NjRftwIoN1UauC8CuOZouRp0uj6HOkbqu6slO2kcvSkN/IfIvpQ+fZff/+CzfvieASZrAA1+gj52AVK7gzgLwuSXBCjjRBucxOh0BUEZRZ2wxowRRnYQB/bAxwZySKUox55YiUvHiGmKSfZ+CIgzCfkFSQDhideWyQdcCbpziOgdCQWMyIXlCFzgh9j9B2u5Rut/Bk5XBfSzhWd9BHkTRHoEAxEXAw5tgVbTQcsVv92MAKxDPmZt/xTyPLsGPfxCu1+m/GMBuiejuza9OP9TehFzuAUIuUpld4v+OKWkN3N+eGIzN14N+Lr/t7hrOM0TuG8/+Vrr+SkI+nXz+im6+yWa+1nAPHdbvJELPWRW/c/afloNPw+kP0ZAAEQaAEfjQXVKwUpqQn74ggNMg2hWwxbYxDolw87RBN2sBLrphUDwBXC2heakBh5LhrO4hoOTBzMwxyKDB7xNh65Xh+6+R62KiDQ1x7gJiAU1R2CTh8rEhy9hR2VYxkPAxvpnhUXpBe0NhEJaxOjOAwoZQ7FuQbopAg4+ADgjALW+/obLvzTpfQmmfVfTu6/DO/daOjk3+iw0eIaNOPNtd0qB95ri9ljptkFRNaBZNZrB9STPdTj+NIdVNMkE9O5x9PqGtTXftVv9NWnU9hrvNi9TNzvN9xFBeEER+ABO+a1n+Sn3uukZelSv/GAYO5HcPcvffMuxfxT+viAuQG2c/4UEgaV7APS0gkZQgndHQ0vbw59SRAVQxNORBOQjRdDOhbmdxuPOhkl5B6bGBxdpiHLuR6knSPjzyCE9SREOiLarCWkICOedSW/LSN/nSRvHyLP7yLfLCDsUyA8Zh1qIh2PrBlthxnWGxWfZBUj3g8qohAAKwo2WAtePgRV1gW5Hf4IGgCIyPdfNPrrzPG6jvRUgewzau9kyOeGFusG7uPuyOehEeFYmuViMN/Sc+SxZ95qVeTh9t4wP+Wfp+ArFef+RuNlk+lpDecNl+zHg+sDAvA9NfArmvPqBfWiH/ct5vlryPqsdf7/q/50yQLBqwJPswZDqQYSDQpcewp+Fg39GA7s+Q+ShBFijhJm3BSz7xSJ8xfSWReqYxpnvhm7Yxw1uBtQ0R3/RB1Seh7yKx6CTB57dx4Qax3KKR5lrhs15RwdGxn3vRrQxRXfEBjY6RH0yxSvoA1vqhAk3wimAwxovANCzAY9hP5aBQGT9/jv+vp//fITu/QT6eziW+6nFud/S+gSluF/peIewdyLeN0G6NguPNmrHNYMPdYuRdT2V9Q3iNOs1tPortOMx9Rb59Tt/9bLQddXWdrpOdrutd4kyd2m3OMi9OEPUekvrOYe4O63keswMvRgsfBoMfkII/bIvf2VhvvLpwGOtgDqMwUGnAUTyQhiXgoKSwzR3Q4jjg8l5hKhzhK9oBahLRZtARoLYBn0CR1uXRzriB9N7R4DciEttyAh1yJ57SE6fSNzgCIddCNKFyKz2iLeoSDTbCEpoh5qGB8s9BvqGBxnXRjbXRisCRSY8RO8Qw/52Q5c8wlnKwkUQgRrKAO0Kf7BMv2jLfi7hfeLnvJthfIaYu2el+45tuhopOuH4OR7helaAuKdR+gKR+Ak2OdY999/OOhMy+CVSOnUrOJoxOrCrOW7keyAZulyr+7aw+3xNfGCXvLbEPSf4/ZcYfcJW/uRG/vgev/0B/9WGAODCwOebgabOAc8iQmBUwsOgwz7Dg8Aag8krRKFNhII9hX61BQIfxi9UBdPbRpudRlT0BtWJBtrlRzoJhzZmBy8wBxj9Runxhy/whqAHRwQGhkh2xruFhd9SRlHlBQ6/RZeiRF52xPYJA7yFRBSQQrTjQvBrAVTZQbJKwAzngCBGPqBZvpsu/PHAfQsSe3ooe1JOOcaXeeYwOHZiuG7E91HldypadmQhtgY0NbCq9W7DtXBWNSBfNTHX9RmMtU9y9V2s9bFcthl5tjdINz/7NtxoOA5qt9QoeVctePjwepeCOjAue9ByuwjZ/QkmfHh2fgXPvbp8fzG0/rFugAGbv+6mwRx0QM7Zgiq5weeDgwmJAxWhg8ZcBC//xJlfhQydxaDOBj4qRmAkxs9ThyjjB6wRx5b7yCI7h+sqSJg6CAgxiPNJyGSFCT4vSD1aiOWrx/r+iG/6x0XeR/oSBsf5xt1nhcIqhePRBN4rxIPYg4G1Qwj2wiQmQb68wI3zADhEP3vd/tHN/d1kvafpfHTqfJse+zRZ+8d8Oec0OyoSuRXy+qbx+HwV+n4XuAqTehuaOCm5edSxeFGH+gXDuSR5eiASudmc+pnV+v5pOyZxO+3de/bKvQh+/LFlPisB/eC0fwmXfvE2wDNCwD/lQRvnARjFQjm0gg0gAsY5gx1ow4RoxC2hRGTxBN4ExTPZRbVOxbfdBgPKhgN5BnzuBmJwBrG5RptPhvFzhsaghvsSBxsnBsvORz5MBuHsxt5ShpbnRp5ExkG1xhNORfZhBZrQRRtVBNELRB8IQ/fWAvuPwpjuAX8twSwGf/umv6aEfhDNvjFUvEhqfFgDOvkIus3PuWBAeXDF+Dolt8j5Nsg3NqFythoH9d+ltbv79QQNtU4LdS0F9XD0dS1L9bx1tZ3EdiXD9rXrNqfL96F3N2b0+LjjOFRoOfw7OUDfuwJjOpJbfEzEu9wDfZes/NYcvrJTvidx/4ux/yrygI/KQGCoAbHrwUWXgrUSQp/yQ1zzg5oDhGM9xI4QRQw8RbFMxe6ihrSsxkAaR0gxRv82x8ljR3xACLb6x7LeSNOyh/s9SO8FCDNmiMNjB+jPiIZFh5A3h/VwxtEaxyapxj7FBjMvRQ+CROYSBBHqg3VZAv+LQh2EgZQlwLfeQB8Xv3Mn/oNwviz3PTUofSeZ+/JvPDKaepjdu2lOuYt1eouOuMGhOjXeOEGuua16OCVvuW0nOFzy+XNi+NfpeZyUeZJPuhdzulpweov++3gBu6KX/KW0fG+yvZnE/bSX/uXovo97v85Pf+CCwSExANixgexBAiQTgv98gtnaQ6YlQ9qLRGNvxLYiBOOIxWyVhU29RZn+hbbmRiLORgHzBktNxm3ohpD+BnyHht+lBpgexsm5Rrmlhu8rhoyNRvLGxrEJxoKBxnYMBizHBeTSBV6ZxTJUBE7CBGWLwx6ugz5awb6pAcLSwDyIwLo9vkyBPwog/PWWvV+Z+2Ete53z+eBauj95eK3g+KHj94tW92j9doZX9ldm9iXxtYTH9eCm9XFWNap8NVEvNYeo9cJVNjHTNql5doIyN3HA96h4uEBquG2P+YluOUCp+r+B+oyP++9iu6O7fOsK/MgYvggtfe/tvxHJPxH1QDkxQDxxQR/ggVKUwjnwwmUowt0Bw5v0Q7HGhJpyxFLqRW9YBQa/xgWnha4CxwnrhgvqB42YBoEySBgwRsFRCKmthxB6CJXLh0dkyLHBB1TTiEbLxyM+h7gjxrx1BvdUhiO0xfgfxUfTBNA8RHkhg64yg0ZoQmXBAlBmwREywPKzP9nOf45X/skb/jhJPc4z/JkK/Mrre3Je+9FbelKMezN6+WbYulIlOOoUuc2pOJpGOaI2OIHz+X9E+RQeuZfS+YtCOi4aulBc+p2Au0oh+2m//D3QvH8W/VYHPWWzvnFE/mkTv4xSv3hnALIZQF2cQZ7VgXA5gmSGQnK/gxEgwxEdw+ZeA8jfBG0FhLhRhMcTRReqRS7KxaCwBW8rBcN4havshi14BfAvhkjzBhUkxp8ihmsyxqq4Blffxpu2hmKgxlWaRmUihdTIhiq4RSqGBaiTxG6chNB0Qyq6g/K9AfDYQsHwAIBJgYBPv0DSQCktfeD7vmJOfLTSPOi1OxIwOxHwudHx+YQHuPRmeEa9d7he93U19s3sdpBvdnsDtmtZtjBktg5KtiuKdkkFNnNxdrQH9t/Kd1i391fOuAvMuHG6eNb8uRtB+hY0+jeSOyd5uxMs/A1CPFFN/UgRPVsrPnQm/l0vP1BAv5MjgEZbQLDKwU/nQbFfQh4swrbjAsadA4sXg7WJRLH+xC4xhX7WBOdIhnNbxVQJBypVRd+jR5T8hhxdCBzWBqRoCF5SxuTuSFfwxvX4CDKtBuVNh+3GBvSwxwm4xkChRmPyBd8pRVr0xSoYRG2LREe9gxMvwxmmgi2ogeuKwTeHQLPzP8kdfxNn/uWy/ZXgPf2evGjRfOW3eyDcO+fE+mGc+wpMuazFOqhdOTrY+hqtuNXs+exEuQT8+dyeOXi1+gPt+ePdupyyOqswuzPkO41qe9ttvIu6vIKDfeSbPZDevvxSfrVof/2QP5FVQPsHgIdlgbH4gU0WgmCWgmq1gvvQgwt/g1G1A63yg9GGBHjQhG64hL2yRIekhTlURT6FRYhtxVUOxf4+BbJMhjYLRiz2RhqSRnW3Rj4DRo2KBjvORra6hZZqhnRHBXFcRgslhKsPhbSKQ+zCxNQKQv+4A6HyQYM8wmE5gGLVAS6Zfz7VP5h1Pb7MfioW/GIAPLKBOz4ROw20+aMEOcBKuK9nuKop95vOd/YCtz65dw3ZNofZ9tmztl4ztqCY9rjVdsN+NtYrdyBNd561N4K3+C39+FivuMup+WuH+cQuumituqGC+5kO+6lYPKNEPIBs/b6EPbi/frGKPph9P7fNP5SfQKCRAI2xgV7ZwYW6gg/jAqfnwtfdg7U/g1ALxIuQxD63hVefxLgYRn2qBSKVRwogxZucx78OBhs8B9d0hknoSBdHRvEQiAr4ht4BB8FAhxnMx3KYBsFtBqa2BninRfGZBcBUBRmExQyohCf9w81xgyCSAuL1Qj78AUZpwTJMwBoUgA/mvpB5fsGUPWfgffDWfBycPN8+uu/zu/7lugJsuwZE+ZqXeoSmOR58+irMuT3JeiYy+Q3LOgYaubrKumh/ei8+eozUOx1fu2BGvAoqvCYMvS2PPRvOfh8FvhZ7vsaDvz4iv964P+K/wI/ZAMYCwYcmAbfmgixZAk15wrO0QtB5QwT0w32vQ5DkA9omxD7gRG1WxIMXxNFBBQs5BRbyRWFXRYIUxe9pRdBhhgdehgZghmaexil7Bk2AxgGphl86haKsRiO7RRs3RYoLxLhMhTowA7cqxAikQrEjwwe1AVcvQechgD3jALO3PqqHf2wOfU8TPdEvO+KYPHlburl2eupseX18ua/zOFTqeJwqd7gLd8Vh9z/jtzBmNs909rTdts4VNp2BNynDNsFM91+xdxe9d7zk9+HCeEOLeNGmePNPecgwuYwoOuYTOqdDvCQLu6Ba/TORPIEpPiDgvZXhfyQvvpoBABtP/+IRgNk2gOUMwYaXAi/0ghgrgx5egtrtxCyNQ6pmBRj0hAPCxgLWhPg2hqQzxWcDB2/FRj1lR4NAhqLTB9bqRvqTB+BsRxcrh7v+hxMmx0JmhwlDBymaxtA/BllVBkukhdleRZJ3BR6+RIKmxEkxw4Sww188Qn2gAkXygQI0gS+iP+zyP/9S/qU8/phK/WfNfY5c/Bx0fHrVOx6Fe64BenJF+sih+b+/uic6+Q0tefXceRbVefZPOUE6efgBue7aOnBnukyouu79+zEhO45ufAJ9fH4o/TrifVqcfj/Ufn+Qfyl9fz+8v8rYAC2LwPljgOtFwYkgQYy1AjpOAlRWQuDsAsJig04BA6fpg9oXhCfnRHwuxJqXBOZ3hSeHxWmzBZTlRazNRiZzRdHAxlbuxgbYRmQUhkzBBk2UxlB/xd/wRgRPBZJmBcJ0ROBsRVqihCUDRNzwQw5nQ+kQgiegQupMQNkpQbe1v08PwFNUPgXiPurCfNRu/Vc6+33/u8nFek6b+qn/uREcOX8o+FeDeGW5t64YN3h19xVwdp/ndvwktl0Htv7nNnEYNuUvNpTI9yjCN29o930J+BFBeBRwOOt/+JaqOf8XOYT1+uHQuoA/e8doO5W9/NYXfMz/PcBSPjX7fvHAv2Qtf901QEmPwOcnwb/ogZvDAu2yQkPIA9Nugyr4RIggA+YPBa4JBLFChkBoxQTORsY7BZ2wxz++hgF6B1vqRrQmR7C1BsAxh45pBwXYR4C6hwykx1rRRwdNBwd/BoCERo79RjzTReBGBbd/xOTiBK8IBBdSw7DpAtkgAnNrwbqaQQ+ngFaD/+Wu/wiiflH9feNQvSfmPMqiu9vF/D3bOtHI+1WIuj52eq6y+WXa+mtnuQN4+gnn+QiJOnCx+UWEupB3eeztOu9oOrM2O1i2O11UfARZfG+KPP+HvWMdPZ3AvmdCPrRy/xNrf1thAB0QQFYIwRZngR2hAdi7AdiewqWAQtAFw0KwA3XOQ++aRD7IxGF7BJf1xJrFBX9XhQ+nhYCzBVIsBfTKBexcxh7KhjpxBitxBi/ZRjaHhmflBesHxnmRRaAmhjAMBTESRcCkRG9QxXpQQ5TiBLLRQrgBQ8i3gWawQqCIwFWyQWn7PvZZQAhqPZkpvp0nPG+nPQ7vexEku66F+jw7OjcGuQ0yOMHBeHzW98/m97WBNyKy9wvANqR5NsrbNl93ds6C9ptetxmjtvFtN3r6N1lst869uAEX+KNh+Scn+WCWuipM+mlhuz4Re0u2PDlnPGwMfUt/PWbR/mJWfoQK/1lrv6M9QCt1wJuhQSt/gbIrwcZ3QrmrgqmVA6bkw2k2hH9ThAMGBXH7xLzvhdAPhUV/hlvNRdhtxtf/RivBh2+XxrFwh1GQRtz6B06pxtyUx1AihujPRzutxr/ghpuQRnx7Bc7IxdFtBRPZhRWLxHk/hAHNg3B7wz0ywicRgj6MgQyHgPPtP9Bm/0mVPteFfi/XfcnzPIdxfNX/e0syPDr+ekRUu4g5+aOXOw0AOUFC+v/SeQ2ZeoPx+SyU+pbR+Z3FevClOhDl+zylOtgwe4WHu8pbvHQBvO3mvS0GPeDCfgSK/s7nftuPP+uKv/W1wK7nAJ2GAam2QUo/Qhm3AjeeguujQuwjw02Aw47gQ+MLhB5ThFKQBJ2+hIY3BP0qxSHKhXpHBb2ORYdMRcbARdmDBixcRc5sRgopBdvAxkdQxfGvBhKNhYA1RdyaxQtbxYczxGnYBQSgA6keBGwUwo/0A1QbgWpRwlbYwBKDATpTvsMkv5ZEvbtw/jP2/C+ovJwH+zArOzh7Of1SeePbeSkdOK6heEjlt5IVd9pH9wD9d1G19pAQ91JndqaOd1cZ9vc0d3MI93FId/Ymd9JO+Gks+LsvuPBXuZxsuayY+rWMeopiu7IF+6zzvJLIvLX+fb3VPZL3/r6kPpPlv713/6RJAI0KwMUhAUiVAetvwjVJwtbwAtgyA7xdg5NGxLZABESChWpQRMGgBcCRhU1fRlrABcGIRvzShiAVByyJhnoDx1yzxlxMh0OKBo4rxyd+BlXjhteMxk7mRkU3hfiBxd33xVq6xPXJBOQWBAmmA/0agwWPgtiRAg7YwaY7AN/EQGWZf8ZXPs3Avtu0/W15/YBxvCgIfN/Tey51e9nsOiQKe3XauY5Puu5VuUZ6ulZUuUGbulpZOYL4OlxQ+i+Iusn9uptBe10Ye4Qhe/OM/IraPIdI/b8uPXW/PnFJvnWi/1sfvzw1wDR2/+C6QNDFQODlwY6GAZx+wjb8wjvPwtgjwvhZQ3v1g3gVg/C8g9BIRFw7RHryhKmoxOBTBSNQxWIoRXTqBZ3wRbjqReTgRdbNhivDxg7WhjxMRjdyBehthfeNRb4oRaDuhN7FRU5jxBuqhKOzQxQVg87cQg2bgvvugMD+QaQ2/4Q5AGN5fmQPfzM7PQXOPYMGfAkbvCeweusFevuweeILeYSWuSgGOJZkuECJt8yeN+/G92q991wKdzxJ91KU9xdC901ZN3b0N1LPd+lZt8c4+F8rOFXD+WEqOStreiMGeids+yU/utK2fDEL/C61fRuifS/u/hTCvkmlfwCaf26HgDUtQFHbgPZuwWwoAYCWwm2nwk3wQzRLwyX2A+phA69oRJbshBTHxVpjRKfnRcSHBRAvxmVfBWzVBs15xZYeBxNLRh2+Bx9DRlgpRyxiBmFrxvsiBkBKRpz+RhU8heJjRceJhVlThU03BGQIBK8IQ6iNQ4YIwoUjwl8wQV2JgQRTAHGZ/6u8/y7u/j40fhcefNK7/Qj0O6TcfGdGutniO46kujpSuxcHucyzepdyuaAIercZeesF+py0Oj1++oeE+sptOxkCO4Qz+7SWPG+dPH80fQer/TmUfgF/vfvqfvsTPu5xP72mP6NrwH7yAFCcwR6ugSxCwdYkQdzgwneNArpzQtpjwyt3A3fzg5QrA+nBhFZRBHr8BL7xBKFqRRwKhSw+xXqTBVt2hadDBZSOhdLqxaaJxe2HBdKXxYpEBck2RR2cxYfyBKeXRXZGhCymxN2/gyAEBH1iAmRwA20fQWblgl0ZAGcxwSPIv1Ycf9ijfjGw/mH3vOiAPQSTe/lcO5QAOtiS+mrHecW1+RdtOPVReEA/OBvmt4Y3t4d4tzwgt3fQNy8Ht1HpNwWvd0k891mTd9rKeBRtuF9/uJ9tOQiY+anFujfU+r2xuvEa+52qu/7dPKIqvMphvbGrPeyjvqMbfvmZf67Gv9QywGQygJ22gTEUwbVoQdUpQnaJArn0wx/Mgy17Q8IFQ4v/xJh9g+P2BWV0xFfKBgpsxNh5RmBixVwFhvOYxeQlhviABnhehtGKBr2rxr40xr9ZBkZ3hoYkxe1AxokFRX9PhgjURK9cRVYWQ+nlBHI8wvb2gzZJwgzgwcGQQQl1QGeWwADNfxuk/zC6vaKzfgqNPLjNvVJOe6qFPKeHOtcWO/vDuk1QO3C+Oey2OtWqudRM+vDTuiFduvC5+mVmezlJuxcZu5gyu6YyfAH0vEjmfPHHfVcx/ZRavhUGPrsw/sxVv0kFP9VhAAXSgIAjwPNTwUZPgb1CAg2xgg5fQpuSws3ngxZng06aA7hkg919g8dGxFGbRHMgBKRvhK0whOs8RMOlxRIDxXeAxWg/BW4JxU+vRaz1xQQQxdi7hOuYxc4kRJd6RY7yBAVqhVFdQ4mpBOwqwvcvRAaVAgY/Qz1oQTvkAj9eADHfQPu7Puq4/2kE/ceMfhiU/KglPKb9+2CEe1a0+mnIOiPMObs1OOrH+MmV+CvqeBCut2kFN8uJtwdlN5qr9t2197kQdwi9t+QpN1w0+G779+ZC+QvF+Ovr+ZS1OZ9yOmhwOqa8ewTBe/GR/BmXvP/xPMjivdwTveJY/vx8fqX4f6In/7/EAJrVgK1wQRNJwaDFAcm6wmVKwltcg3PIgvAphAkLA2MaBO4Xw+RvhW+ohGvkBdHEBSizxg/ihadhRkGnhjktRlLThquSBkDehvRaxiU0RuFJxfXVxt2ihWfyhlNhhNlLxfE/BANwBN0NQ5ucg9jNAtJdAq53Ac0OwVsRgSLCgD1igCm6PrTwfxgP/bfJfljEPIqs/Ueme6DgPLP6Ov3we+P8+lD1O1q3egGq+yqu+igR+zAV+m72ewnreo7R+4Tuuy9IvAXTu/PbvI+VvKJO/UXyfW0b/gQfvn7svsbRv2Bz/6f7gCq3QGmPARx8wQEKQfouwfTvgkWEApS/QtIFAy+xg3J2g2rPQ+uWg/inBCa0BC36BHK/RGwFhPuDhORNBRvERRbYBW4sxTdZBbv6xQNFxcb0RSMfRcdOhQ3eheaLRMGshY/XRHvIhWI3A79yhKkvQuVlg9G7QcJfAtygQOf1QbX2P5OiQHHHPq17/uBVfXRQvao2vCulfDftezhKOtUGenwZOa7FuYlX+K0ruODM9/SKOIEDN1YSOGj69vDCOF/8dtxceEi9dzfUeJI194/o+MKnuEYT+XNJ+WFRecCE+lOnelo/+xQeuw2GfHase+nOvUiUvMn9fhDIfd8Ufyx7fqUZP/GD/8tLwItRQMFrQSYLAd+CAd3sQozWQmK9A2Htgv5yxCwMw4TJRM/sBAhARVSHxO0XhaMWRXbShe2UBfXyReD0BhOvRfD5BkZUxdpYhoSwBa0Gxp+0RWz+xjSeBSw9xb8xxJ3JBRDpBCzsBDOAQ6gqgzO+wqaJwhybQeOVQN5iAP+bv4Phf8lpvnCa/u2IPWzZfdcCfFMxPMJp+1qzvCfA+sEbe76LOk3xuw3X+i0/+uJougJHuynsOlMJ+2YheuSy+5yM+6SBvHwbPHYsvOU7vRun/aFc/hIpPkEBfxghPy+ef+FTv/BmALI9wEnawVAUgSx5AeZcQYbGwo7TghnAgxzIwqnsQ3NHwwvOw/UCw71wRBNvA/aNhJ5oRHMhxPJYxNu0xR0wxTF9BWxuhUczxZpNxbzRBdKQBa6MhdOsRWxuBZRAxR4lBVtixH6oRM7qg6OBRGWHwvbzw3I4gbfyQmVXgLu+AQuwf072/9pa/lYavqzT/W0v/RXYPHJG++Ivu087OkGxepOcOVKSejSt+HyGOan3d7oXOTSHN3EKePzldyKXeJLNd1cBeKvwd6TWOLJLOFVVeOAV+TL3+QY8ufXB+fQn+s6wukeXe9OJe31EfPH6PAHhfYH6/T7ovliKvlXevzyX/0mOv/ATAEA2AEvCgXPZgQ1aQi38AanbAufjAk0Hg6LMgwlRxAGqA4QAhLWCBEzjBOaZBPT8RQqcxWaGhaUMRfnBhfkixg+yxe/YhmvNBiihBmOIBi5ABkDXReQrxfFIhb/mhUiShRQBhOPtxEGxg/3kg4e0AvezArJZQerrgbznwLLeALSof1nFf6Wwfi2sPnqV/TGpfV/d/BWPPLtaO36je+3M+uYlO0S0umFaOz1c+nnS+yDHOo01Ozag+v96e2YvO1kp++GY/DwuPH8UvN5E/QlevbKm/Z8svlUDfmhsPxeYvuAnP+46/1TYwL5aADK3ASGqQJ9Mgel3QSZbglcSAdrPAsNuQlfBA21+wtSvg6HVQ5NORBBcRDOhhG2NhKq0hIOxxPTDBT+CRX7BhVHuBWhtxVsuBUxMBaEGBWWSRaDwBO3zRWIwBFxsxR7NQ+HDhOtRAzvoRCH8Qi7Xg3bPwVESgkrZAEiiAQYe/2YOP/aiPkpe/mWqfWkmvNT7fEWG+4MWu4iJ+l7Cuut+eRDH+iGoOEQheV8Wt9/S+O5P95+quGGLt5P+eCEDt/4/uAsyuBNmOE8KuMxGeNW/OWtLuVVEumZ0ucKVexZOOughe8KJO8yvPLJS/POyPU8efd9q/hjifuihfvZhv89T/7rTwMsHwG9jgaz6QOmcwnXrwbDIQzJagmpYw4GEQw9YBD+sw7/MRKnKBFl3xPLWBMwfBUgShVu/xZ0+hbRNBhbShh7+hgKCRkNVhliKBkQDRnQthiOGRgErReIehZL3xWjSxQJORNVVREf0Q9arg2NpAudoQmPAwfdVgVpKQKS/QBHWv2+qvzf2fgJafiWzvTnwvRjSvFt4/GXhu5Wk++PeuwZHO7PQusAcu2tDusDaO0hput1+e0bAO3WB+/u9+4cZ/ALVvF4IvL5+/MuLvS+zvY9YPY0qfkLpfiJhfyHH/t5X/+uxv3DEAJweAAnlARmJgNQ7AbU1QV6GwltgAhYOAuWCgv6Bg3dag1Viw5diw9q4w/LhxFlNRE5KBMUdxIpQxRQkhMT5hSmmBTFDxWKgRWklBTjFxYBiRPdVBaN4BFF+xWvrg/s3xRDOg0WERM0iQpQbRDRlAeEuAzJZAQFCwjlyQBLzwJe+fwwJv39E/nVX/ejCfX89fHy9vDeA+3UIu1urug8jOk8+OT5S+YyDOKwleNXOuB/peHRbt9reOAaft/B+99SYOBRaeDsAOLxwOEnBeTCruPgX+ZtW+ZJC+lQm+k8zOuqRu22ue5GMPH6t/H3QvWE0vTqMvmfEfhJ3Pw5a/uyPwC+xP7fbAO6EgIIUQYjNgV1CQlFFgiBrgs9ywq/Jg7xWg0jbhC4rg9Z0xKg4RGWIBV4/hNnFhd10BXigxghRRebghmnaRijFhp3/xim/xmDGRlEMRnhkBjlwRd1KxdEnRX32hQ3vhK01hFeRw+OFw7abQtN2AmTSQcaagW/HQPlzwA3Cv+ePPw5JPtt6veFjvf5//ONm/SGnPDtLvLB6O2ASfA4Jezs/O5LQOs0Wu74Quu7Fu6gC+wwVu47ie2BNu8Scu+Bi/CFs/H2OvIfVPQOdvSeRfc7+/YDRPpgu/k+QP2zjfxKMQA3i//8+wIbiQJ+oQU3QwU/JQgs2AfdYwpjZQomWQw8wAxhDA7gxA55ig+0cxDX2hA+2BENQxIH8hLknBM5zROq4xSmHRRCChYlBhTB3RavkxPNRBeruhK0+RYlYBEm8hWZiA/5GRQ4Tw3bYxG/ogoH3w0CQwczlAmyhQPOyQS/mP/Slv8OVPshTPqQ1vbVFPXOgfIsIfCbWO70i+uEeuoWhecwBudcRuRIHOT92OF33+ESU+A/eOCOxN+E9t/C5t+oOOCEvuD+NuHGFOKGE+OGzeM2eeVdBuY2PehvsOihh+u8vuuxKu9iJO+kxfJtyvIST/bnkfbXuPkqWfr2Nv3TAP4ErQCBbgG44APEnQR6+gaJdAfLAwrL8gmg4QzJSgzPnw9+ig5qRRIKrRDUrxR8tBLaqRaGmRQjQhgRTBYXTxmcqhcdzBkKpRhuzRnHHhnjNBmj4xilARjc2hd8LBZnAxYoyhOWUxNa0xBLDhD8aQ1AKwywvgnfyweo1gWiMAOf+gFqlf5+Hv5GBfqsUPrQyvWX0PYoP/LYxvMlX+8WSPFeTe0aVe9DIeyBB+7TveuOb+1xH+xWge2REe0ZPu5IcO6Mou/rPvDMiPE6ifLk0PN4KfUvfPZUCPh1P/lXH/tyBfz2UP6D2P5OfAEemwEjaQTlLgSS/wbenQZ0RwlY7AiQWAvFBAs9SQ1c1QxS9w4pcg52fhAeIBAFAhIfpxGTVRNXwBKkZBT9ghNPVRVm+xP8EBbzGhQNVxZryBMoCxbgwhLnNRXlLhFTnROVGg9TcBHPVQw2pw4d/QiGHwuQSQXBCQe5QgHnjAJEDP2FyP0zvfj3zfguf/SrxfOFiPBNAO9Y1OwArOrSZOlb6OauXubD4ON8/OM1reHmbeKNNuDNeeHJlt8F+ODRxN+/NeHAp+A2UeLhEuJSDuSfLOQZVeZP+eZhPuluSuqriOwwCO6fJ/CE6PE01/OEwvXrj/fPcfm3Vvtd3fyD5v50DQAdJQLs5QLTPwXNnAXjNAgyLQj+7QpNkAq4eA3+0Qzt0A9NFw969hEiShGU3BPxWhNKiRUqPBXL5RYexha87Rcy+xfUpRiorxgw1xhpqhjJWRjb7hehQRdZfxaykRUyVhQkLhMkaRFjJBBF6g2QtAxy8gkaEQnIpgViJwVATgH5GAEZ+PzlIv1O2viSaPniNfW29PXiM/LvGfNb2e+m9PADDO5Nde/d3ex4p+5pR+xkie73UuzzEO9oDu1+KfAIbe4z1PE7XfAI3fMG0/Ii+/UR4fUhWviJP/kBsvqCnPyhAf2p8f8lav+7CgOR0wGszQXz/APQSwitIga8hwqAbQgvcwzXlQqgSQ7IqQzB5w9DqA61NREUSBA+VxIPwhE3ZxNK9RJxOhRGlRMj0RR4sBPjPxWMWxMfcRXogBIUDxX+HhFZFRRnQQ9+iBKj4gxEWhBHCAp7gQ357wbLBAqJngME5wXVHADNWwHfivw9mfwk5/iqofdRLvWStfIEe/GxFu6p0O3T5+nYXOrKReYfX+c7T+M81eTkCuFCtuLFt99DcOGUTd+FF+FXnt+CiOG8zOD/zuIg4eKKueSEnuU5UefRy+j6peojVOyGQu5L9O+F4PEMkPOrjvWs+PboOPnxMfobj/xcP/3rqf8PJwAdjAKdCQOhKwU13wWFrgehkwgJHgpXJQu3TAz7mA12ig6J7w9g5xBVDBLDBxOm+xOm8BT6sRVsvhbqEBcBFhjExRc2tBhb6hfVvhjDixdMKxj5fBZQwRZRxxTbshRhbxJY9hEyoA/oyw4zYgwiTAvpuwjZiAepyATsogNgzACEvP9N0/y+H/ytAPm3zvghXPVC7PWhKvJkgvMfkO/tnfGOeu0NW/ChB+yire9VZ+vMoe+ysOswB/Bdq+yT1PAAbe7w/fFE9fBkl/Mh/vMSjPXkT/fImvd+pPqIx/n48P2EOPysGgGO0f5lFwThXAEdxQa+/wNDDQmJygZNLQsIfwk5+QyI3Av2ZQ7SAQ63og+L7w/exhC6ixH3wxEPtRLLqhIBWxOGlhNKnROhWBR5dxNd8hSG4RKkFxX00hH2rhSaTRBbzxN7dg74RRJdYgzw6w+1Bwoh4wwZQgd0LglASATl2ARZBgEUKQC1Xv2iOPs0bflGQfZLPPUohfEM6vB4FO3ByOw4AekVCOldqOXB0+X/JuPORePJVOE9f+EhWeCRseDuWuAA4eBaOOG7yuF5tOL1ceMa1OS61eUbh+eos+gBfeop6etwl+3ORO/MufDThvKkBfRiw/U1aveQ+fjU1PoREfx6Pf5GCP/GkAFo7wFIqgTQzQSGhwfwrQchOwp2dgp5oAxBSQ3f1g6pHBD+4hCWyBKkrxJJFhXVQRTqFBc3jxW5jxizfBYoaRkr8RZyiRlz9Ba07hiWehYbrRemeBVz1BWe3xNCdhNpxREFrxAUKw/NcA2OCAx8BApnegjqdAbIeAQ00QL/OgB2M//64PsGuvsZivfkivjsqfMMtPVsX/CjUfNPsO2xavFures0APCKnuqSS+8ifuqcGu9jVOtZN+/jBe3x2+8uWe9rHPFRGPIjr/JMMvXTqPS/a/jGL/cklfuB/fnKrf7v8fzBtAGg4f9MfAQgpwKt9AboeAUEIglPJgiI9QryjgoYhQxbpAyc7A1whQ7GPQ/UHRDPoxBJZRH3LBKqRBKulxOe4hIJthQAJRP9fxVa8hKx3xXyYRLjvhWbfRHx/hQBMBDPixPIfA78dBGXZwwjow67AQp6QgvUOwclWAfQ7QMt2QI8DgDNIf7A4vuWUfk9bPf4evR+CfPn2u/lwu6svesP1ur5C+iohOcnEeVC2eTowOKd8uJlKeEw1uGcY+B2fOHpY+BhBuJ6K+ERUuNBpuJCFOXjt+ThYef7VecyH+rHb+o9++xm2u0wCvCvjfEPO/Nje/Wod/Y1RPkmpvkV9/yW1/yrcgCQ5v9XpgNT8QIalwYWFgaJKwnQWQkpfwsvjgz5pA05dA9KrA/wHRIbexGYgBSBORO6bRaq0BST0RdjEBafiBgr+xZ1pxiNjBc6QxgfuBfTZheaVBejEBYmRhZfOBQYkRTe9BHPOBLdUw8VJg9hVQyOXwvg4wgp/gaxTgVGbQKQuwENvf0VF/5sOPn1rvruFvU0k/c3efG45/Qbbe7rpPJRMuzS1vDw7+oAmu/tquqc0+78QOvllu5he+yPBO+aP+5uFvD7nvBKuPE1ZvPJuvOwQPZxJvZ7LfmyyvhCTfwkiPsOXf/HTv5QMQJTDQGj2wQQwAM4PAetXgbVWQk67AioQQsOHws9AQ1BFg1sxQ7y6A5+khCHUBC6IxLLVREZZhNaFhK2dBTCiBIbIRU3oBKgbxVdWBLbVxUNwxHeyBRD3BAvuBPxiw+iNhKyww1KJBD2nwtMaA0k+giM+wlivQURDAYoBwKipQEY2/1e4/zzb/k4A/gqG/UhPfOb8vBkne5hFO3Yber7pOknx+ar+Oaqx+P04uROluH+SuMHNeCnmuItvt9J3uJKOeC4ouPFdOHf4uTDaOOEz+Yg/OXIJunMEukUr+sPoOyfce6fTPB3QvE9GfSWRvQO2PemdPfYXftfl/o8o/77qf0uqAGw8gCeeARlagRcBwcNzQdEeAmoBgskrgvCIw5Zsw1P0xAOqQ+K4xICmBHclhScVRNa9hXIuRRC8xai5xVQgxf13xYyhxdhThfhGRcQRxeCQRY9vRbf0BQ7lxVE6RKFnhPOnhA6zRDe9Q0LOg3Q2goyNgnGbgeS5gSa2wPEZwCCTgDd7Puy9/y+tffFpvn5/fMhrvZ7ufAEPPQ3F+73OvIuUuw+kfDYdOsChO+OVuvCRe+rBew4ku8xXO0bavCRRO+a2PGktPE0mfMZfvT3oPXJh/eB3ve8wvqeTPoe6/0e3fxpywCSev9XeAPFKQKh8AUrzgQUMAgHPAeyRQpFcQlMMQxafAsZ1w2YNw02VA9tkQ7qixAaug8NoBE8nhD4mBIrSxHmWhNJwBHzyhMy+BEyFxRs4xFeLhTaYRGJvxMFiBAawhK+Lw8NRxGsNg3tHg9FlQoZMAwBdgfOkgg/7gPydwTu7f9EBwBqrfvQavtSdvdfpfaxhPMa7PETt++Yoe1wTex30+kuZenJjuZrEOfk6uNyXuUjK+KAZ+QALuEb/OMs9uCoNeQBpeEgIOUtBOPIdOZaC+X4K+gXx+cxTeqW6+ohruxcUO5qTu+lCvKqD/LKyvVxL/UNbvmDjvgv2fw19vs0BQD8Tf9h5gI0vgLFowWpCQYbGQi3Bgm2KgoTrgs4AQzWCg5d0A0NOhDEfg8CMxLsCBGJ4xP3cxL+TBVT4BOKbhbjMBVfDxd/PxbeERdd2Ra2nRaq3BZlxRXBORafTxSCphQtPxLjTBKqvQ8TOw/D2wxCnQuWoQmrggcUJAblJANXpgJpvv4GIP+yl/posfskuPZTkPiVNfMmtPW7YfBVRfOYUe70cPFfC+26JfBGf+yqcO8toewjXO90Xu142e8Rxe5bwPAbmvCdGvJy2/JeyfOid/VM3vUiQfgZQ/h0I/s3z/r8Bv6PkP2m5gB2VgCTqgPDCwO1LAZdogUHkAhP8we0yAog4wlRqQzphQtiQA69GA1ejQ9GcA51khD7pQ9gbBHnxhA5HhLhtBFwnBKQURLsIBMVhRK/VBNPYRJyJRNjvxFHkRJ0kxBxhxHRwg5O1w9rZAzCiQ2fhQmfhQq6IwZo/wbofALbKAPwqf5J2v53qvpIUPo1kfYFvfWeuPKASPFpP++qKO0sEOwxeenUVemvW+a1Heeg9+O2fOV+XOKMj+S9pOEyMuQNyeEPVeRLqOIlH+XiQ+Skg+Y/qeYPT+hLf+lMferUuOzRSe3uIPC8cvC0pvMDvvPJPfeyP/fQtvqj7vo98f33gf6r7wCs2gHgsAMJ4wR6IgZ+lQcaXgg5Jwp/YAqruAyZSAwvFQ9aJA4KSRER8Q9LMhNxnBFA0xQdPxONEBa/3hQszBaoQhYkGBeBERdgAhegIhcDWRZ/hRYc9BRsSBUlHxOWNxP+4BB6ZRAdJw4DDw12AwuKWwlIugfHbwWnYQTmaQHh2gAqaP15Z/3IkPn8JPp6H/YVEvfyJvOKV/RXvPCSIfIC7u5KgfCYve2LZO+QJe0Twu7TK+2zvu4mue1hVO+w6u70XPD9qfDR7PFf1/JuBfRPd/VNbPbtZPinKPnZiPsvEfxDw/6p4P718gG0mgGz6wSgSQRamwdaqgbc7AmjnAib4QvZWApgbw0KBgy0hg5wjg2ZUw8uGw+0CRBsYxCRsxBBaRGbRBGWMBIW5RE/jhI5gBIcaRKLzBLx5RGdvhLQ3RA7MBKtOw+q6hDQFg3QCQ/chwoOjQxlqwf/ZgnNbwSrqAUc0QC3cQGt9/wR2/yANfnzK/jJfPWUi/OZ1vFhNO8xgO63POseh+uG6efM9+j/V+WI8eYXi+OYleUfd+KWuOT8IuJPU+R/puLaleRt8ONyd+WXxeXh++bxFOgxLenS7eo8x+sRBe6Suu55XPG4EvIQ4/SHwvVucvjRS/kl5Pv5q/wvIf84yv+nJAJ+vQLH7ATXsQUFggdXgAgV0AnHJwuf3wulxQ3A0w0pJhBSqw9ZRBLOchFiGBTwKRPFexUcrhRdYhbv1RUg/BamiBYjDxfxthb8bRYoPhYiehWUOBXPGhT0gxM4KxIpQBEGyQ8gig65Jw3wiAu8OQpzKAjP/QYtcARrnAPWqACsKwC43Py3yfzkJvnysfmZqvVdsfYkofKA//OCDvC4+PG6Fe6AXfBe0exPIe/dOOwBoe57XewTyO6xQu16c+9Q6O4nuvAIR/Erh/IKLfSBvfS3ZvefRvc74frn9fm2UP6Ulfy/jgEfMP9YfgSDmQHYBwcAvwMZIglz1wX1xwpqBwgbGAy6PgrUCA0PQwygxw0vHg4FsQ6jyg8vsQ/UMRGTtRD2MRJWtxHTxRLzlhL+5BLWGBNDohJ3KhOe0hFqnhJtZBCFbxFDpw4Yrg9DfAznPQ3CuAmDPAqQpAbDoQY/YwPOkAKL7/8SUP5mTfxY+Pmgjvh4jfXs0vS5VPGnWPFMfu2RIe7ZLOqfHOswY+dziOjGGuVUeObiduMF4OR7kuIF/eMXV+LI3OOg0eJsUuThBeTsfeXl8OWyROfkcejnhen1fuuwX+zL++5WhO+cv/LwyvI5lfZUKPagVvoZlfnT4v1u8Pz5FgEDJwAdEgTiSgPBrwa6YQYR4wh/VwlB0ArcMgxlngz15Q7zWQ6jShHx7Q8aXRN2bxEuGxWq4RKiXBYTHRR/TBepBxXJwBc4oBWkjxepuxUR4xZbVBXLwBU3XBQEDhSD3hKY4xGE0RAWVA9fPg4MUgzUDAuiBQloYQd5fAWicwOP5QFcZP+ITf68bvsl0vogsfdjkvdER/RUt/QYffGkVPJ+Nu88cPANie0uPO8gxOxOfO7o0uy8Zu62hu3c7u5OAe+i/+9jNfFxhPHf4PP2evPe0vb9yPWp6PlBPfiwCv10wfrDGgDOPv156gLAtf8/YwXWKQJJjAcowgQJbwlWXAc+6Qrk0glPKAzvKgx+TA25Qg4Gbw6pERBCmQ+YohHYthDR0hL1mxHSdRMBQRI9oRMmoBL+UhOYlhJahBKvBRIMLhHaAhEAWQ82eA8RNw2uWw3OvgoNygp98QcI7QdxywSvjASCZQE/xgBXy/1o2vycDfoJ3/jnPvaV2vRzgPLz/fDHA+80au1rx+s6HOqi6ejSNefOfOZb3+SsveQHLeMZtuPGQuIAdOMoKeKI3uMW8OL49eSMheQLwuYi4uYXJ+lL7uk94usbhu3P5O5uafFTPfKqXPUSpPXhLfkPAfmYz/xBavym/P+ynP9/oAJhuAIh1gT71wVu1gbAvAgviAhWbAtEDgreBQ6+pAuEchBuTg3VcRJi6g6lKxQFghARkhVpCxIXfRY+WBN89BadQhRu6RYhzhSWWxb8zhRmWRWyNBRy2RMkExN7uBEqVBEmLA959Q5sVAzZAQwULwn3nQiRzAX+8AQZSQI2MwE0vf4Wi/1fWfvNJPqOTfjZFPctlPVLS/SRRPOB1vEda/ETBfDYJPCv3e5LaO+HW+4kKu8gg+5xme8rZe/lg/Bq//DL2PHLEfPHofOvl/UX0vVaYPi1MvhPX/tos/o5df5eVv1IlgG38v/GUgS6nQJ6rwbCKgVerQhnnAf4UgrM9QmMtgudCAyE8wxY5A13DA6bmw/HAQ/R9BCCyw/44RGCZBAidRIe0hAWlhKrCRFpLhKKCxG4WBG8wBAPJBB2DhDsoQ5J+Q5x1gyUlg1wrgpjygtPLwg1hglYQwX2tQZUDQKxggNxvv7KCQA1VPuOVfyGv/eRU/gDRPQmWPSl4PDLifD5ou0m5Owfy+o4iel2XehGquZCa+YxdeQbEuVMDePkfeRQieLTpuRF/eJAfeVhYOQ35uYJmuatAelccOnJqeu8tezcne7AVfBbxfEXDPTgFvXqnfdGXPjt5vqEfvsU5P1Rg/7qbgCZewE4ggJGXgTCWQS9FAdsLgYYnQm4/geu9Quv1QnuIg6YwwsYGhDalw13vBHsWA9ACxPX8RDBEBRWNhJG0RQkKBOoDhWsyxPAzhSk6hM8IxR/eRO78hKNdBJuRREC/hAEKQ8VIA8unwwszgyhuwk3CApVrwZnEAeikwOg7AMDfQCUqwDphv0ae/2OlvqDTfph4/cqRfdml/WJfPTptfNzB/I5OPI/JPBPKfGE8+41nfC3gO6JpvAtzu73KvGE6O+sMfKSrvEjmfMmDfRoVvVxwfbYWvcTzvm/rPkL+vzBK/zXBAAK1f6KyQLphAF2QQW4HQQEVAeMqgb+EwljGQksfQqlRAtiugtGKQ1k3QwXvg7C1A3q8g9vmw7OwBDARA+ZNBGHuw/wQhGyBBCY/xCOJBAEYhCMGBCTcg+I0A+oRg4SSQ8A4QwdZA4/MwvfFA0gRQkRTgu6+wbvBQlgVQR4QgbLiAFbEAOniv48f/9BQ/uBrfsNz/eCp/dZWvRmoPOq8fDrue9AqO3yBOwTv+oVsejxXugZHObkteb8SuQ8yOU/UuPMjuUkYuNiDuYSY+ScRectK+ZmE+lqmOhkX+uIeOuT+e3Kpu5atPBj7/ERlPM8JfWHmfYdL/gdfPkgA/tXPPxNlf2/Df8m+f8p0gErFgKOdgRVKgTOAwfhUwbhcwlpcQjS2Qv1dQonEA5ydQx4DhDQSw7erhFL1Q9y8RLoGxGM0xO8GhLfKxQPzxJ08RMLMBMURhMZDRMNQBICaBI0wxAVWxHN2A4B6A9TsQxfDA4GYQre3Qv95QcQXAmFQwVNogZDlQIJogM22v9TXwDDGv1yFf0AcvqGyvmQBviqh/Z15vVyjPOX8/NBNvHScPLliu9tZ/Enm+4kt/BCge4Nj/C7Nu8z/vCPrPDQ7fHwxPIYb/NYTvVgX/UqMvgmr/f1O/uOXfruQP7TLf3fDQGXBwA2hQOOzwKxvgXhcwX0pQeq1AfoLwn+9QlVkQrmuAsm0QuqGQ1+2Qx+OQ6wsQ0hAQ8JUA67fA+25g6jwQ+PZg+A0g9bsA9opw8n0A96Qg+n2w+WrQ4dmw//2Q2ECg8fsgxfIg5WMAu4sQwwYgkNrAoRJQelNgjFdAT3WgXHXQGSCQLv7v2rXv4MTPpebvrSrfYoUfYzJPNdNPJxze9SRe5pAO3xz+pMrOpxA+hN3OgT/uXb2+cx0ORIg+evdeQSn+dc/uTJPugVTeZ9Xul2JujD7eoVbOox2uwXF+2hB++i/+/MavH48/JNA/S9zPXatvYzg/jShPnnNvv5V/wV1f1+Kv/CTwC/OAKVvALaQAXwIAUMJAioXgdr7AoFfwkDhQ07aQuBsw9zDw1VXREveQ4YjRJQoQ89VBMzghCFrhMFNxEZjhMvoxFtChN70RHYUhLJvBF3PRECPxEL4Q+aWRBNXg7UHg+vqQzmhA1jqArkhAuQZAjRIQlm5QX8WAb5OgPQLQMqXgAwxP/fbf2UNfz7cPptu/hzmfeqkvVsFvVv8fJpBPO2APETUfEAxu9CDPBuU++0Ze9Ps++AcO991PAKJPDGgvL4iPFRmvQvfPNHIPcX3PW71PnyZPhUiPw/BvtNLP9Lrf0OmQEJXAB0qwMZwAKsqAUD7gQ6eQd34wZMAgm3sAjDXAqDTArMiQtoywvFawz8Ew1IHQ3NOw5WwA2CHw+rRA5WwQ+ynQ6qOBAZ4Q4VcBAVCA/mMxBy9g41ng/AoA7Yvw6oBQ6scA2Y8wz+cQtBVAsJDgn6SQl6OgbF3wYjCgMdEQRwkv+ZyAAt7vt2Ff1TY/jKH/nGFPWuLPWa7/EJVvFZLu/axu1u2ezl0eqT++qni+jcfekW/+bmYujyKOa5v+ejC+baq+eyn+aHCuiW0efF4Ojsg+lvRerGqesGROzDE+7Bk+5PsPD3L/G0efOM+/NPYvakCveyNfnXM/qFFfx/e/3O+f5V2wAkqwHWMAQsKQQiTwcldAYVIgoJagggpwwiHwozuA5WoAvlThD84QxlkxEX5Q1XfBI6ww5XDBNmiQ+mShPPNxCUTxMrwRDFHxNsCxFprBKdIBEh4REL4BAZwRDxLBBqPA+dDA9fSQ3abQ397grTTQvBOwgcqQhLOQX4jgU9GAL+CAJg4P4xV/43r/vbx/oJvPizgPdBD/Z7rPSon/OLiPKEtfErKfFdZfA1e/CZuu8Ic/DOzO8lAfG7hvB6GPI1xvFMv/MWfPN4z/XsmPUUGPhS4veAgfoJJfoTEf2FYvxdiP/cov4v0AGM8wAcBAQGPQPIBgaydQVFxQdHigfLXAlHeQn+zQrrTgsS3AvL5gyhlQxJRg4AKg0fXw/4nA3JIBDPBg53nRB8VA76yRCCeA67oxBFjQ5TLBDGXg6JPA9N5w1JsQ1cKQ07pgtnEgygQAnehQqkfAafeAjMZQPI9wXxIgCu7QKby/yMhv8khPmQy/vGYvbP4vcyZPPFAPR3qfBdXfD1I+7GL+3j0+udmeoozukTreh8QOiDR+cDQ+fcgua5zeaxc+YH9+YqBefZr+dNIuiEB+lMwunI5+pm4+stMe0gfu5D8+/Ea/FjFvNmgfSHX/Ypnffst/kixvo9NP1e2P2OvQCfmQCbAQRRJgP/7QZ+cQWSdgkXYgcupAs6AwnAZw33QQqQ3g47Pgv6FRCMMQz7GhHrKQ0w8BGkHg7zhBLyGA8v6xJeEhASFROV3RDN3RJvbhELLxIftRHKERG5fxEufg/gsxAAYA1WTA9F2wrgRA3YEwgMpwo6HgXQfAfhGAK17AMzEf9PRwDiDfw7qfymK/nhWfmPlPaej/bnYfRfVvSNpfKooPIagvEte/EEBfHG4vD1IPF33fCYuPECffHh1PKqmfIoTfR0IPQTEfamE/Ze+vcWT/gtH/pazfrBcfzGXv1i0f6L8P++PwGbcALbvgNDzQT/IAaz7AavUggAwQjeUgp9PwpwGAzQWAv4iQ3VKAy1og67ogwJdw/05QzyEBDUJw2ZdBCnaA0zeRBdrQ00GRBu2w0jRw/t9Q2yEA5N7Q1JdwyGpQ1pfQrq8wwxOwj0zwu0ugXrMwq+GQP0EQjkYQAOYAVUhv2ZMgKOqfoDov6YyPe05vpp7/QrEff6D/JCT/MPR+974O8pyuxJ0+zkpuqYN+oUAOnQNOjcyueixubqPuckBOa7Wedi/+X7F+jZouZvT+nx+OeaGOuVCuq4du1iqOx5SvB4pu8FavOE7PKwpPYsSfbv4PnXiPmmJ/0gkPy0OwD4VP+v9wKdzwErdwVP+gOBpgd1uAUKcwnPEAdYBwu4QgiRcwyYZAkCyQ3giApSDA9J0wsHHBDHRw16vhC3sw5MHxErExDUQRFfQBEo8RBo/RHNKBB7RBJwBw+FFhJKnw3RYBFC2wt6DBCQwglvKA7deQcwwAsLBgVz2AgvbwLiuwXL0P/3cwKyUv1HQf/4+/pQTPw0zvjeivmC4fat/vaLaPUuxfQ0RvSU+PKmgvNflPHGOfPfyfATgvMXrPCwKvQiH/HvRfXYOPJUuvZB9PMDfvgnK/agqfriwfiZBP3JmPuHVP8Ogv5HvQGwawFoIATOFgTGWAbKQQZtRAjo+wck4Qk8awlTXAsGegr/oQyiGgurlQ0OdwuCTA7GwwsV1Q4WJQwfEQ+qkQyl6Q7vCg31aw78jg0ehQ0YEQ4seQxgWA5VMws/QA6enQkz1A2MzgfA/gyN2AXisQvguwNP2wl1fwHHbQfhF//vcATzmvw+FwH9Bfqrhf2YTvewvPkSm/T99/WEFfLmVPLbnu9f9u6ibu249uujsutieOkyeOq4hucDuelnR+bVeek8yuVyv+mYF+YOveryHuc/Rewg3uhjNO5ZRus1kfACIe40NvPoPvGrAPbZZPTu0/jRbvf1g/t5WfokEf7PDf2RkwAJdP954AJalAGW9QRBdQMY5AZ7JQXtuAgGrAZBVwq4LAjWtQvEtAm78gwpWAsQ7Q1aDw1xgQ7FsQ5Yyw65DRBn3g5QFBFkkQ4O1BEi/w2THRK4NA08/xHmQAyjdhFDCwvncRDFjAnW7Q6xwwfg9wya5AW0iwqY8wP10wegygGM/QQHfP/BGwIDVP1JDv/nTvtrDfxTZflJG/mVuvehT/b8T/ab4PPHRPXe6/HqrvQmkfAOjPQz8+8f2/TxHfBGsPUp+fAr7vbXdfJxbvjPq/SKPfoQUvegSvyJGfqrbv4l/fzRmwBe0/8AtwKXZALWpASrmQSxYQZvfAZeAQhX9gdweAnDDQkVzQph5wmaDwwPkgow4QzEHQt5aA3zqAsmxA1IVQw2zw2bBg0Xbg35wg3s1AzUSA65EQwKmw4/Egsttg5s4Ql2ig7Efgga8Q3m4wYq6AzEJgVlWAubKgNGNwmaAAGgjwYBwP64fgMWYvzRDACq4PnlYPxnT/c0i/hcz/Tsu/Q+a/IEFPEASPAYz+1FfO7G++og8OzAtOiLyetyE+dmKuucOeaXGetUROagmusgCecIrezqiOhpPO5FluoAGPCGBO3hP/JHw+9qkfTskfKW+fbnYfWLhPmDE/gB9PvXuPovSv5FQf2vjgBilP8qygLStAEo3gQWvAPCxQbvjwVXfQj+Xgfu/Ql8NAlpPgucBwuOMwwysgxS5QxtPw6OZw11gQ+3oQ3ibBAsnA00GRGrdQ0YaRG3HQ2aVBFCigwL9RBQpQuhQBCyfgrqLg+GEwl/sw0dZwec1wufpgVDnAk3uAMYHgfciwG4VQTDUP8aTAH8Jv0EFf7OBfuy2/qSJfk1w/eBk/eB8vRTSPaYoPLtaPU73vD2DfVXxO+UJPVdlu8wlvXFPfCbe/abrvGVxvf3tPMmV/ljPvYZDftUEPnz2vzr7fs6s/5jtv6UhgDFVgEKWQL7mwOgEQQkegXKzwUD7gY/kAffHwjzKglLDgmhfwq7zwm7nguWegpKhwwILAuSAg3t7wtoLA0AxQy0Iw2MiA286AxpFQ49bgyedQ5dswuEsA4qywoyqQ5OpwkQIA49PwjrKg0PoAYazwu37wRT5QmHIwOaaQdDHAF1ggS93v6wRQEwh/zYt/1KDvqSAvpIj/e0UPYVDvUQw/LvovI6eu/Sd/DIh+xUnu5vHOotCu3WWeiW5+tKUecOdesuCOf5luvkdec5MOzbneijP+1KUerhxO63XexYp/CTvu5OzPKHV/GbG/WyEPQyiPdlzvarAfoVgvn+XPy9N/yonv6y0f4M2wDjLgFL+gJEVAO43wQ8dgUspQYOhgerPgiWZglSqQlnGwtB3QpAjQyUyQtUtw0riQw/qw7KOg3EWg+YwA2JyA+P+g0+BBBX7A2yGRDjlA2F7g836QySjQ9R9wtQ9w5yswrJ9w0+IQngkQz0VQefvgqhXgW2awglSAMbpQXpFwEsmwJM4v5SZv/KzfwfB/y10PqKtfgGHvnNn/WJpPew9/Jlcfb5E/FxmPW3/u8IL/Xrte9qMPVXQvBjmvUppvHqcPaGoPOfhPf0BPZKwfgQwPjQRfoUl/sJBfxcS/5/8P1QygDp7P/QAQMRAAJi0wTjDAQZVAaaBAbjkgcd1AdTkAi/ZQmZZwmYrArBRwoQkgtJHAviLAzX3QvCgwy+lwyYlgz2Nw1xeAwpuw3pNwzMIQ4s3gunXA7fSAvgOw4yegqnuw2xhwme5wwBVAhyowvZ6AbI0gmYZgUXiQdTkwPK1AT2dAETxQHfMv9Wav4svPy55foLAPqZYveYOvfUAvQPl/TY4fBSJvKpAe66+u/ukOuxL+4ttumq2ezydei9IexE3ecw4ut14ee9Fex2iuge6OwLyulaNO5Tf+uQru8AoO25U/F3FvBTSfMQ0fKShPWfp/WktPcBmfgX//kmivtaaPywbP6Luf7wMwFx/wBuqgMJKgOG1wW/MQVlzwdDBgeLgwlfsAiR3AoRJAre7QsBWQvbsAzpbQxqNA2lSg3ArQ1u5w3OIw5xOA4JkQ7WNg5y8A5G7Q09Og8ZXw0QUg8VhQwnGg/6gQtyfA4OUgrjTw3V5QhtmwshRAf8ZQljcQUysQagbAP2kwN/RwFiOADBKf+YvPz1Jf1YU/lVKPvLOfZgS/m8nfN6x/fxufGGgfbKv/A5ivUmfvBhI/U64vDKHPVwDvLbZvXL1vM4Hvai8PXqO/eiSvhUnfje1fqmTfpqXv3aN/w8xf+MSP4o9AFabgDv4AOWeAJGjwXqQgSABAfv7wX4TwgNgQe5bwm50AizegqQ1QlgcAtwmwpsOwxUNAs72AyLjwt4Tg2uuAuptA3Hzwv6/Q3kxgtjFQ7Kggv8+Q3H9Aqwgw2MPApfqQyERwkaZQu1FQj92wmjrwYd7Af1CAWBgAVbHgPmxALd5QDo0v+Tf/4mtPx86/s+h/lvQfktcfY6tfY0bPNDSfQXifD0GfIj9e0HQPCwvOuHq+7K8OmjZu3Csuj3mewrGej7UezWDegThezZn+iaJu2a2ekeKu5ar+ujhO+1BO5XP/FOxPDDLPNk4vNGSfVqK/flqPeyd/rLJfqLjv1LqvweZABFG//L4wJEVwH/+ATieANQvAZFeQWMIginSgenKwn11QjF7wkuQgrFoAqWdQvzPwt3ZQyU8AuDOg2pxgwlzQ3kqg3UDw5BhA5xFA7VOg+f7g0lug/IqA2j2g8zDA0vWQ+MFgyuLQ5M1ApTiAxFWQlJbwrsmgeP0wcJnQV7xwQCjgNjfQFHbQFMRP7hOv8cHPvDE/0FJvh7DftttfU2U/kv7vND4vehrPLRs/bW//Ee1PWr9/ElcvXZbfJinPVwfPNDC/bqA/WNv/abzfYv0PdI6fhMI/mrK/uVu/pjeP2zh/yPnv9rbP5JrgEhagCSuAMqbALikwUOWgQDOAfAFwanyQh5qgeOKAqk8wgrNAuE9Akj+wuK2wrlqQxGagtCJQ3VswuRdA0B4QvWqA2M1Qs8uQ3ZkwsDqg3PKguzSQ24jQpcjAxGvAntjwsPwAiFZQqGiwfh4AgQFwZW7wb8ewTRugSQkQJDTAKaTwBlvP/o2/1r7vwgTvvF5PkZrPjzyvbeEfbywPPsmfOPy/AcU/Eb/+2EX++kjutL2+2Nr+kayOyDc+hoQ+xu7OfRTeyLFejisey4++hzfO3FmerOt+422ew2P/BGiu/F7/FomfLX5/P60vXpI/bq9/gzhfhZ1/vL8PpQdP6KNv1SyQBfcv+oygLNtQGwdwSlxQPcywUItwWD5AYhhwdS4Qf6JglG5widkArrEgrwvAtzSQsWvwxdewxKdw0osA3B4g2Z0A4Z/A1Qog9e2A3GChBkkQ3o/w+KCA0wZg+DKwyBWg5PBgvB3wwCxwlw7wrWQQgRnwivaQaYBgbjnASZSgPctAK/cQC5pgCQnP0dn/7X9/pCnvxHmvjPuvpWhvYOGvnu3fQZw/eqnPPmtPZ04PIOD/Z7ufK4xPVYG/POzPXV8fNYSvY/Q/XyQfdU+PbYe/h39/h1A/oROfs52fuog/0e9f1Vzv+5BgD1GQJ1AQLALAQx9gPeBAZotAXSoQfGLQfI/gimUQjQBwoiNwmz1Apt/Al0eguVigr/+Qtr4ArRVAzJDgv/jwxpNgv4sQy+KwsGqQw43grcfAxefQqEGwwQAwoKfgtUWQkyogpdWwi1egkD/QYgCQiYWwV2YwbacQONbASXJQFiFAKmsP7SeP+APPw7kPxwsPnEd/m7NPfrUPbn5fSGMfMLuPInNvBi3PDBm+03b++NfeslUu4l/OmSpe0HPem/aO1iL+mmb+3j1ulHzu2uJ+shn+6yCO180u9Hau/UQvHgDPLyAPN/1PTJJvXMj/eAd/fyDPpk3/n6R/zGSvybY/7xsv66TQAYBAEwCQJ6JAOLnwNL/QShAwWLqAbDUQaESwiEqgdgkwlSDQkdjwrvZArmdAunqQtCDAxJyQzDfgyFtw3xzwxzVw5B2wyPjQ7+ywxGhg5llQwSLg7KDgxHeg17PgtIdgzoKgr9KQuJ2QjEgwnMRQdsowc0ggUVegVfpgNHFQPnrwEUogBgnf9YJ/6LoP24qPuKzPtsVvmpH/pYN/eIr/jUgfUYrPdKW/Qn8/b7vvMPf/bXsPOBWfYhOvTtqPZ1SvXiZPekzfbJd/iWqviC4/maq/qskvux0fwXd/2h/f4PZ//CCwGKTgED9AJZGwNmqQQwvQRHJQZbRwaNXgfJkge/bwi1oggEYgmigAmTEgrkLgqBlwourgpv+AoW6QqmNQv26gqvZQsGvgqTdgugdwrxWgvCHQofEQsJlgmioAqCyQj6+wmLxgfFLAnbnQakKwh/RgUP+gZKlwNQdgX3mgFXjQPiif/bRgEHav2UtP4eMvso3fuo2PjCy/gnkfajvPVbbvRizvLfdPITGfDiqvA/0u2yHu+2CezIEe7c8erwa+1Jn+rzIu1Q9+pYWO2F7etxEu6hZu2VOu/EV++/wPB0jvFQp/Lt4fP6tvRGK/ZG6Pb9efiYSfkPs/qMl/uixvyD0v3tuP5S+/8riQBSAgIxQAKi5AOe2gOTpwXvUwUbTAf9rwbqswiT/gcx9AkfLwm19wouPwojyAu0JQuWawz02gupzwwxaAxTAw0ZxQzk+QxF5Azhpwyf2wyfEAyVqQxqNguXMww5LAoNbwsA7wiJVwoRggfD3giQ+gVNLQfUXgRANAU4vQLj7QIiCAEHgwBnQP8eBf7ddv06j/u7u/uzVvksGvoAf/e3v/jj/fUNqvemBfVux/aYqvRJSvYw2fRyV/bZgfU3x/YMlPZiqvcPBfhY6vhQsvn0f/rUg/u7Xvzicf2kYf6TcP+BYACTXAGZTgIxLAN/PgT4ywSX8AUaRQbYVgeEjAfjhAhCmAiEgwl8ZwlAMwpr5gnulgplHwowygroPgp8zgpVRwpovQrBNAqFfQrcCwo+EQqe4Am2lAkpnAk9CQnsSwkbLQjt2ggIEwdzUAgczAW6jQcYNgTHbwYodQIN+gRwkQAQIQNbef7f0AAORvzWJP7H8/n8P/vji/cyL/ghN/VyLvXSI/OkavLLLvG67+/df+/J7+1+Ru6imuy1f+1c7euCLO1o0etTSO1mZeyz1u1ig+3Dye7p/e4kD/DJpPBpjvHvdvIJT/MYfvSXWfX5m/Z0f/fOuPhnuPmOyfpyCvz36fyVTf7DAv+RhQA37wAmxwJgwgL87gR7ewSa0gbX/gWkigjGVQc3AQonhwiCFAt7ggny5gu1TwoBfgwXAQtqxQxSggv11QxV2AvUqQxYEgwpQgxoOAx2rAujQgwy6QqBGQwaBwrnqQuDDgms9grqDwiG9gmq+AbnswgztAXDGgeqQwShHwU/kQL50gI/uACaaQBZzv4S9v0P3PyPjfu2+PpjYfnyV/nhkPdH6vdGSfaA3PYue/WSaPaWJvVJZ/b5UfVcsfaG8PV7YPeW8/Zcovg+VfjSR/pMBPpJCvxr5vsC6f295/3q7f/92v/j4QEWtQGWrAOaiQMMTwXGOgXNywbqoAYwGgggvweYFAlmjQh3xQmGCAncUAruTQkNuwqKcQnyBQvvgAn9JwsIiQmAGQsNhQk16ArOhAltjgqheAnL5wmOWQk09QgVHQlY2Aeavgg1dAZrLwje3gSwSQffKQMk/gUVSAHaSQTCOP++MwKh//xSvf//sfp7Bf3/aPhLKvrrG/YDSfcz9/OGhvTeIPLcEvLZo/A/A/CsYO8vbu47d+7nZu2I/e334Oywzu2N4ezL9u1jX+3kfO7GRO5sTe9Yce+6jvCS4fBEG/Lko/Jp2PM5iPTmzPV+n/YeH/hF3/jjjPrEIfvA8vy8Xf21V//Xh//8qwGGiAH/4AMRSAOu1QUU3QT8hQfaNwZT6whsXwfzCgqAZAhk2QpLNwmjUQuj2AmwjAtxXQqemQuN+Ap3fwuYZAvnPwtWnAsk3Qoa2wtkXwoPDAyAxwny5ws/HwndggtAaQgD5Apcegd94gl+RQZzkgjz4ARw4AYYOQO7yAR2YwEgigLpZP/dOwAAWv1pw/0fjPu2avt+B/oyf/mmuvhH7Pfruve/vfYMJPex9/WvCPexsPU4bffiBPaDHfhWyvboKvkT7PcmrPqHXPljVfzvJfvBAv4eDv2Awv8AAf9XiQGd6gCTKgPWtwKQowTBVQQL7QVcrQXWDAd2rwbnBAgxUwc94ggLygdmiQmVIwid+QnFXgiKWgrOnQibqwpg4wgF2AocFAmy2Aq0QAmfggptWQkF5gkuUAm0KgmWPAlbQQjK+wi35gb3dAihWgVZrge7swNwmAY13gHpCgUZ6v+oHgMo0v007gBcrPtweP7rovmS7/u9ufe9XPmZ1vWlxPbLJvTUWPR3yvIXOvIbpPFbevDir/BIGu+1/e+1IO5jiO9qkO16VO+5d+0Ff+9Pvu17/O8Fbe57yvBOh++e5/FeBfEIY/O63PKfPfWf7fS5YvdpJvfps/lEiPknI/xL7PsMnv48G/518ADLHACv/gIv7AHVvAQrfgOoHgbI0wRCRgeo6gVcHAjm4AZ1sgjRyAeuGAkBfwhBaAnrIQmunAk5sgkbvwlrQAoo1AlnzgqC3AkRVgsc2QkXxAvttgmuDQzacgmlGgxuDgn3ygsWRgi6HwtWKAelDAq+yAVIhQijIwQtowY2PALKdwSCOwCbHAJhPv4Xpf/Aa/zxP/2N7Po3Ifuwt/noU/lE2fiD2/eEYvin1vaRQviJTPaVdvibNvYsA/kbofYX1PnZhPf63/qlw/i6GvwPYfo9Z/1cIvzVxv4i7/3xPAA/tf+vsQH/ZQE4CAP77wLxPwT7MgTdaQX8NwULYQbVGwafOwfOyAbWAQiPTwegrgjWyAfnRQnzSAjgvAnZrAhoDgqr7ghqFApmIwkx5Am4TAlVcgnJXwlivAjpXgnv1weESgkjqgZz9wgWUAW7Vwhy7wMHeAczewJcOAYq2gBjjgT2Jv8svQJpYv2YtwCqoPsMav6e+/kZ//ttYvgMiPnMxfauEvcfTPXguPQ98vM5n/JrtPJCyvCSmfEhTe/wo/CjI+5n6e9na+1Plu97P+03rO/ulO3TMPD7WO42NvGNoe/AvfKDX/GDrvQSdPOR4PZPuvWpSfneGfiExft/cvrNGv5RqPzsMACTqv4r9gE3dQAWZwPt/wFuhwTtUgMfbgWyZwSoNgZgRQUV3Qb9BAbQYAdVyQZl/Qf6mgctmwjJbghaEAlDSQkGgglHJQpV/QknAgtOSAovvwsEYgrITQz8OQonmgwuxgkyewyw+wgO+QuE2Qd3BwvnWgYWpAn+qwQ6zgev6QKowAXwMAEHiAOriP+sMwHPBv792f4Ht/wKnfzAtfuWofpv4vpbC/lNM/oe0PeiwPkv7Pabi/mwfPZGivlyk/bzt/nBCPdDL/pk4Pc79frZDvmi9ftfi/plN/2wMPwrmv7p6/2iFADOof81nAHhRAFiGgNz0wJoawRuNAR9oQVuVQVDrQYlPwbblQf4CgdCUwjYnQc/3wjH+gdsLwl6RAiSVQk8hAgXPgn1yAg98Qj09AiKeggg+ggA1AeG9wiyCge/7wg7SQZ+vgjabQUmYwihdwQl5Af/ZwOPJQfaLAKLDwZEwQA+qAQEPf/Y6wLRmP3T9gCl2fu/t/4nMPqwKfwrhPhtevnXxfbx5/bcJfXtbPQVr/MgKfICUfJGO/AjI/Eyvu4ETfA9xu1j4e8CV+1b5+/MZu0mXfB+++0JSvHfO+/0rfJE/fCgY/R6+fKpUfYcH/UKZvg0YvfabvpcovmvZ/w3vfs4Kf52mv3Cv//sRf8tQgFIywDomgJKHQIr0QP8RAOMAwUBUwRRFQYhTAVZAQegOwZx0QcwLgfLaQgYKQi46wjMGAnBbQlm9wnYswnFugoayQkDTQtD0Qm/swv6tglG4AtmSQlp0QvbigiMfwtaqgci1ApvqQZ3vwmycAVVWQjkFATStAaPwwIkzwTHdwGsrgKzJABedgBd3v4FSP6Yof1DPvwJgPz+bvqScvthzvjne/qdePfqzPmlk/YJbPmkIvavXvkcI/aPtfnzsfZfZPqStve1ZvtzF/nSsfxGvvoKEv6KkvxDc/9ma/4q6QCAPgDtSwLK+QFadAPTiwM+hwTr3gTYnQXA3QX8kQbHmQYkSgeDLQdg0wc8nwdWOAgh5wcBhAgEJAiElQiRXQjWVggMhghJDQijmwiQ0Af/rQgPXQffqgh+vAaFnghIEgYufAiiQwWZJwgyQgSApwenCQMf7wbZsQELvgVqRwAcIwTSwf5NLgIbKf3S6f98mPtpcf3FHfo64/pXl/i2T/ge+/Zqz/WlbvVjivOiCfSJkvG+xPIC/e/+rvHIze4H9PAFGu7Ln/CS8O0gvvAzRe4kTPFSGu9xNPKwafBTjPM8E/L7QvW99PM+BvcW+fX5xvgsDfg+nPqWKPqoevw3Mfy7N/6dGP6Owv8A2/+XRQESgAE30ALP/AIxHQSmUwT4FQXthAVs6QWZjAaeqAYTgAd6RQfmZAjk0AeeEgkhTAgRmQnQxgivFQoYPwn2kgodkwky+woCqwnjTwslgwkvggsSMglihwt3pQi4RAuS2gc3jQpg0wbSaQlfoAVr6QfZVQQxLwbu/AKjMASokAE9+QFzKwBuuf/4y/5Hi/2oY/2uavtvIfzIdvlhGvub1ffhTvrOlfbK1vkx5vW7uPmExfWd2vn5G/afWvpr/vY1Hvs4UPig9/ts2flK7/zDkvt9B/4nVv24Lf8yC/9EXQAwtABZlAErRQKT0AJ/mwMwCARfvgSJJgUjqAUoGgbSdwaw5gaJIQdhjge3pwcC7gc2EggKCghrVwhsAAj8fQj67AeDkgigxAcmlQhocgcxlggYBQeamQhjhgbfeQi/0gU1Mwht9QRgyQcSBASJCQfR+AJL9gWTugGSlQT3awA62QJFD/9g4wB7kv37vf47A/xlaPz/XPpGFvo8n/ik1vc/4vbqj/VpMfWwYPNfpPM6cvFTVPKS7e9UYfEZ3u5M2vBRU+4Ps/AWVO5t9fDz1u5isvGP0u8N0PKpHfHWD/Qfu/L7ifW7n/TRS/f7ufZKG/m64Pid6/rPA/t4ufy6Ef2Sfv4AAP/vJACI1AB5nQHGcgLO7gKwzQN4FgQHCQV5BwW7IQaL0gUOAAfDggYzqAdKMQeaMggI4AdSrQhfjghGNQknLwlz1gkGqwmDdQpw7gmk/gpF+wl8awue6gkjpgsekQnZgwtq5gi3/gqqCwiCGArY6wag2wiVrAUfWQepWATJhwUA3gLWcQMGQwHFQgGBr//fAP90Mv52u/xgzvyUpvrlo/uH4Pi7vvoQlPczMfrrxva58/kzYvZI9PmEgPY2Lvp6HvcqpvrOBPh6UPvJMPkMFPzfmPrO+fzMI/xeDv6ys/0zSf8xQf9XigCmvwCj0AEoMwLcHQOZiAOfdgSdtQQrpAWftQXGjAY1kQYhRwduRweRyAdrtgd1Aghb/geUHAhqKwhnIQiGIgg0/gdGBwh6rgcMCwhFTAe8CgjDyAZGAwgYJwaf6gd3agV2lAdTkgSPAQf/qQPHPganvAIxOgUCpAHZ5wNlXAB0TQID+/7yeQASfv0Bef6Xvft3O/wDzPkC4PlF0vdRi/f/6fXEN/W4P/R/C/NEvvK9QvHtbfHI8u/oq/CiJu/8avBy2u6xj/CwD+8UF/Hkve+n+vHmxfAeNvMoKfJXvfT22vNmefZ2tvWjUPiCuvd4Lfr92Pn5B/yl1vucyf2twP1sX/8Ynf/rwACQSgHa+AE2vAJT/gIE8wNh9wPY8QR+5gQGzwVlxgUojQafswbzIgeNlweCsgc1ZgihVggtGwk+CgnXrwlOyAmeBArLfAq2EAqODAsP1AmhWQvzWAkBXQsonwj9DwsNuwcccQoVoQbVigm6bQWYSQgDJAQZuAYE0AJg1wSveQHHvALLKQD1fgAO6f5nQ/5Ovv2TJPyMq/zgQvo6yfv02PiiEftk3fefgfp+Q/fGHPr5F/dv5vlbSffT/vnXyvcRbvpJqvidFfvxzvlOCPwYE/vLRv0QdvyjvP4rCf7FTAAXo/9L7wFNKQGAeQMFoAJ+6wTm9wMQIAaEIgW18AYaHgYHbwcZ0wZUugddPgd+xAeIhgcxvgeitge1oQcMxwe6agdsxwenJQcuzgfM5gYA0AdomAaZ1AeAOAZXwgf8rAVKiQf5CQX4OgekSwTjsQa5aQO33QUJWwLQ0wS7FAFMlwOikv9IEAIe8f1tNwDrIvwDEf7bRvrJoftjd/gIK/kbyPauxvYSNPXJffR6zvOOivIfxfJ+BvGPKPLp5u8H3vERN++31vEKAu8WIvKFRO9KzfKd+e+KsPOfGvFE3fTumvLHTPY8a/Q23/dvavZBiPl8hvj3Ufv4sfpkAP30wPwXlv5IqP6N9P+QZADbJgFl5wE0SwJ+JwMzZgPwIgTOZwTN9wSVYgVkvQX/TgbXbgZaIAcxJQcQ4Aej8AfchgjNuAg16wiRewnwBQmTNQoT9Qg5xQrNsgjVLQtmPQj6ZgvQrwdiRwvvBgf41grxPQY9IQpBYQUtDgkGbgTWowcMWQOM6QXCRwI+4APIPAFbvQESGwAhlP8PAv/fif1S8f1wufsC4/yWKPrf4/vR4fhuC/uz8PfmXPpXS/d97PmxCfdp2PnLKPfDGPrKo/fntPo5fPhgtvuIpPkJ+vyQCfuoe/5zpvw4HABFY/77oQGEKABiAgMy3QFqNgRlaANtGwUUtQQ2uQWxwwWXJga0gQaxZAZMCAcakAY6WQedwwbthQes2gb0owd66gZarQei+wZ4ngcM/Qbkhwc82QYuhQc1jQZXfwc2IQZgWwdeiwXtJAc5xAQJ2AYazQPOXAYFqwJynQXTXwGsoATh5//ySwO7Wf6+lQHs1Pwfi//uVfvGO/3NzflzxPq+UPgqWfj+/vbMEvY5x/Xc+vMhufTSIPJl5PM7sfDBK/O/rO+PuvIKFO/YrPJk+e4L1PL+be/vTvMeZvB6PfSU1vE0cfU0kfOz2/b4kfUcgfiFuPfQPvoa2Pld5fv80fvDcf3Iqf1S3f6RWv/jMgDk1gDAcgGwGQJSjQIBMgNmkgO2MwQ0nQRpHgVzlQU3+wWBZgai3Ab0IweyuwfP2QdxlghiQggAVgmWdAhG7gkPjAgdcgqWcwg+vQrTPgiv1Aox8wcmxQoEfAfVfgoX5gbN8QmcTwaTGAlzjAWA7AcdiQTqfAa8gwMj7AS5gAJwNQNEUQFuYwHPHgBvlP+r5f4Fx/0/p/2T9vvQh/xZTfqUjfuY5PgKsfowyvcgJ/qTAfdL/vmwpfbPHfp70fYjpvqBf/cxlPtCm/igqvxNE/pn6f2q1fv6R/9qw/1UjwClrv++qQE2ZAHumwIe6AKYcgP/QgRSJATsVAWesQSmDwboLAVTigZCtAWX3gaBNQaqGQf1owYLLAdj+gZuOQeqMQcOTQcSTQc2aQe8LAflewf21wYaigccYgZvigctxwVZdweJCgUoRAfPMgTJ2QZZJwNLLQYtCAIvMwVZ4gAx6wM6ov/nUQKURv5MbwBC6PxwWv4jg/tTLPzZIfrC+fkztvhlz/cjRPcsvvV03vUCx/OLofTFDfI2kfOutPDnvPKjyu+VN/IPXe8OFfKUa+/ZYPKRBPDYJ/MvM/HJU/Rft/K5v/UnavQGXvf6Wfao//jPZvjklvrSZPrbLfxRRPxFr/2w+/1b/v44lf86QQBbBgF1hAG5QAKVsQKlTwMrzQN1VQSj4ATOSgUH4wVNLQZluga1BQf1dQfh0wfkDQjziAgXiQhuHwno3wi6pAmzEwno/Qm4HwlsMAolAQkqSQqOugisMQrlOgj72wk0fAdWQQlLmAY5ZgjAmwU8QgeahASk+AXZUAOGewQX/wFGzgLjswD+/wAJaf+FHv+REv4kMf2g0fzTT/vBuftsmvlCzvorPfjGKvoVSfd22/l5y/aX1Pnc0vYDKPomXfezw/q6UvgkmfvhuPmqp/xLW/tWyv0LDf3J7v5JzP77GgCseABIRAHG7gGRaAJvMAOJfwPpPgTTgQRlHgXFYQXy1wXmNQY5aAYT5wYqwwY9agc5BAdJrwe6QQeqtwfndQfgkgfXkwfkUAfirge3+gbcwAcakwZJqgcZJAZKdwc0pgWKPQfT/wQk5Qa2MwRTZQYqSwNhqQXUOAIanQQAAwEEVgNesf/D4wGIQ/7yHwAfpPwzJv6m6volBPxyI/l90/kQafcTn/cey/XlbvUBYvSxYfPOK/NKtPEWQPLDifDVyfFb2O/Hv/H3p+8JIfLbHvBT4PKbE/HS6PPQWfI6JfX24PPPivaMpvUl/feUhfcWdfn6Zvn53PpnLPvLVvyWx/wS4f1uTv7HV//dyP/AwQD/GgGQMQKUVQKIfgMRfgOupgQikgS7vAWojAUMqgb8cwYlXwf1OAc/8ger4geQYQiBfQhLoQgr9wiawwjSWAmi1Ahjlwmsrwi1rgnxWwjjqAnz4QeufQlzTwcCKAnTowa0lgjj1AVI1Qfq3gQk2Qbe2QO3kgXyxwLCDwQWkgFHWwKsOwDSaADq5P5lW/6ijP2DUvzNS/wfdPpnO/vw4fiHbPpdtvch5fmR9PbDvvnCuvan6/k5Evf1aPp/2PdKHvty7fiEHvxhW/qGSP3q+ftoe/6pov1etP95Of+uDAGEwACVUQLoHgJgcwNZUwNKiASpYQT8hAUBQwVfSwZJ9gWK3QaEcQaiPQeHywbFbAfdFQdLdAdaRwelYQe3VwcKQwfoZge5IweqcwcR7gZUZAcVnwYWRActLQaSHwfhlQVw6Aax0wR6kwZM5QOCDwZmzwKNSQUXpAGqRQSHXACFBwMU9/5/ewFLav0Fn/+Xyfvkk/1iK/q8Z/vzmvhcHPmuBvck0fb1ovXktvQqfPSQ7fJ+mfOQnvG8//L+yfDGwPJsbPDJyPL0kvC+H/PnKfG/vPM2IfI/lPQQYPPZlfUWy/QQ0vZVWfaALfjtBvjbqvllw/nOQfvjfvt96vzFL/2ofv5g0f6MBAAvYgBXfQEc4AERzgJANgNB7gPabQTX6wR7fgWhzAUUXwblewbfDwcI/Qbfkwf+YwdX7gfLrgcIPwgl3AfeiAgL7QcLxAjt1gdv9AgDmgeeLQlmUAcVVwk86gbxVAntYAblFAnjwAXApQhNEwXZ6Qe0PgRX0gagTQOvZAX/LwIZoQOs5wAIogFYkv/shv83P/7wYf05Bf3dafvA8fvYu/n+CfuWbfj6avodj/e3IfqjLfeDIPo+TveHZPrT2vcx9vqiuvisyftM3/nN1/wSKPtvA/6fhfz8Nf+Q6f28cQAwWv9JpQHIxQDTxAJ1CwINyQP6NgNYugSoQwRYhgWUKAWxKgbT3QWFowaEbQYw/gYD3QbdUAeyDwctjQeqEgcOpAeACQdHogcC9wZscwdr5AbQGAe0xgYpkwaCmwax2gU8fgbkCQWPXwZQIwR+BwY8HQOWeAXu8gE/xgQ+twBjzAOOZf87hgIhEP758ADWt/wuEP8lT/sP8fyG5fnwuPoebfh5f/hhCveRVfbb8fVXePQ7AvUt/fITK/T+6PESlfNARfGEXvPhGPEKZ/ORZ/FTvPNGDfISY/S/9PL4R/WHGvTHbvZiavVvuPcb6vYlMfmci/jkvfpSOPqgUfzL7fut6P1Cm/0Vb//FRf/h3ADi4gBkQgJhVAK8hQNtigMlfQRxlgSfUwVpfwVYGAZ1JgYoqwZGngYEEgfqAAfcXgcuYwefjwdjxAcHnQf8IQgfhAdtighWXwfp9Qg/JgeCSAkquAY3eAljOwZ1egkUwQUuKQkUHQWGjwhtUQRwqAeJXQObbwYQQQKC5wS1AAF7EAMatf/PDgGwXP7LBP9lKP1WGv1mKPxVZvtsS/t3BvopsfqOAPmWWvoCb/gkR/oCQ/hzhPqiXvgZDPvH1Pg+zvuPm/nhvfw3j/rLuf1QpfvYw/4n4vyg4v/cRv6KAAEkwv86DwK0JAGtFwPQaQIsDQQBpwNp4wT3uARBqgVugQWrWAa+Dgbp6wZKYAYMZgc/ewaPtgc+dgbQ2QcHXAau0weFPAbxmgdfJgYhMAegEQZ3kAY4DAYb3QW4EQbLGAXRGAYBMgReCgbNGwPSvQW+/AEEPAWg7ADRewRQy/8fZwPZjf4//QGdP/0qTACo6/snTP5Gk/rfI/y+Mvln7/m23vdMvffHpfb8wfV+n/V+JfTjz/Sv5fIUL/Q3G/LeyvPOuvHOufNxvPE7AvROEPI/efRGtfIMSPXWk/P1aPaWofTkq/cK7fV9C/nncPdaivrEDfm6DvzmrPokmP0yYPw4If9rHv4ciwA9w//2ygHUOAEn9wKmdgL+BgSIjQOL8QSshQS5rgUiRgUQPAbjzwU5qwZwTAZn/QYdvAamJQc8GgeJKQf1cQdCJAeo0wcdCwdBNQi00Qa8lAjYgAZ43gjFGAa9/whWlQWf6wjI5gSPsQgsJAR8KAgrPwO1SwfjOQIvEgZKHwEChwRX7/+/uwIJwv5M2AC0uf119/6K0PxvJv0i/PtpkPtWTPs+WPru3vr1dPlUuPqv4/gB1frJqvgIMfsh1vjBwfuaVfkKkvwIHvpglv1lKPu9pP49a/xPt/9W3P1WzADmUv+U2AHNygCl4gLvLgIN1wNBaANRrQTuXATmagVNEgVZEgaEkQWhiAYB2QXI5gZNAgb3LAePDQZpRQf1+wUiNQd+7wVbCAfQ5wWFtwah3gUORQbg6AVptgVSBwaN9gTSHQaiEwQQDgbLGgM13wX/FgLHfQV/9QCo2ASGwv+67gN9l/7VrwIWbv0MHwEASPyaWv9wJ/tbav10CvolWft8+fgSSvkwBvgya/foI/cDyfVMS/Zgc/S+kvVMe/PW+fTOvfLNmfTpQvIFkfRkIvIW1PSfTvJ6aPUfxvIFS/YXlfOFb/ePtfRrvvgkH/bFOfrsv/dVzvtNefnsYf2KRvum7v44Hf2XXwBZ6P6yoAGXdQA6tQJizAF8nQO19ALZTQQY5wPDyQSbngQdJwVTJgVubwXkfQUSrQUzwwVD6wUyGAZzHgZpcAaESQbpzwZBagY+RQfFbAZHvgfPQAYKNwgu6wXilggdewUUzwh49wSSvAgpQAQQYwgSZAPrvAethAIgqgYwjQExOgVojgBniQMVof8wuQHgv/652/976P3tD/7zJ/07fvxdjvwAKPvKJ/yjF/pA7/smS/lY4fvG0Pi2FfwTtfixe/yJ/PhvAv3frflvs/0tsvqDef7/3/uoVP/aPv3ANgCdvv7bJAGTQACPIwKcowH+FAPJ3gJI7wNU9QO+sQR51AT/UAWDhQWDzgXsAQbAMQY8SQZwaQaAYQbRcgYHaQZAbAYYXwZ8QAbZSQZc4wVhRAbHbwXnRwaR3ATLTwaxIQTdSwZ/UgO0KAYyawLx/QVzggGNqAXTpQB1CAXHyP/HKwSr6/7VFQOgFP6zvQE6PP2MJgC0XvzXYf5DffuJjPwRkPoGs/rUm/mh4fh6m/gERveYnfdP4PV0vvbpnPTdBfajg/OSi/Xzr/L+VfVSJvLTdfXn8vEz3PXPMvK1jvah0vJul/e44vP80vihUfVtIfrl+vb0gPu8zfi18fxAufrHUf7fr/zejf+0iv5wpgBSLAAeiwE8mgFlSgITwwJK7wIDpANSdQPQPQQQ2AMbowRrSwQK6wTKwwQ/OQU0JQXShQWjawXT2AVMnQUHUwZ6vAV92gbdwwXAXQcrqwVD7AdBYgVBZghVFAVtlQi3swSHdgjWKATPFQgmmQPFbgcc+AI+dAZ0VwLEIAUqogG0kgO52wBk/wH8HQD8YAAxcf8Hyv4Yy/4QYP1JGf7EF/w9gv308PoXKf0h+fnYBv3AQPm7CP0E4PhvK/3J4fjih/2hTvmOCf6SEPrcsv5lHPsrd//IbPz6LwB11f0Z6AAeTP9UrwEPxADVZQI2MALRIAPlfAMQ5QPanwRCfwRveAVJ+QQQ/AViWQWYTAYnpAXGaAZV1AXoXwbx2gWKTgZ0sAVCOQYbawWsGga2+wRoBwa9VgSxAgb5mgMtAgad1QI19wWZAgLS1QV9OwHcjwVEhQCIJAX21v/pdQRqLf/zfwOdkP6WUQIw/v3B7wDhVf11YP/soPwwsv0ZvPvB9PufqfoLQ/rEp/mypfiZtPjPFvdyufepovWE0vavXfQsM/YcXfMY5/UprPIH6fXSVPLqS/bXZvL76Pa67/Kxyfff4vN32/iEKvXF9/kEsfYDHfu3X/jmSPy6IPp9dP1P6/sFgf7ZnP0IcP81NP8cSQAxpQBgDwGg2QHnvQE80AIhSwIJhQPsyQLaDwQyTANsiARc0gPR6ASbSgSYQQWoogTRrgXP5wTEIgbOHgXRjQYGQQWjBAcJPgViaQesHQWXrgeX4wTr2gfpkwTT4QdqQQTIqwfG4AM6QQdyaQNQjwZI3gL+lQWcVAJLdARkuwGwPgMgDAEj5AEmSgCNcwD/k/+E/v5/9/7Lh/3Sev63HvxrIv6N2vq+8f3q1Pl76v0mNPn9DP65APkGQ/7sMPnajv6auPmA/P7/qfpVfP9U3/vy+P/SNP02fQA7nv5hJwEiDwCD8AEZbgFzqwJzpwJ9VwOGtwNUCwRQgATErwRRDAVULQV2YgXkhwVwgwVutQVrlQUtwwVUoQXspgV0mAWNRAWGkAUvwwR4nQUkMQR/rQVWfANpvgX+uQLCxwVlBgJeuQVrXgGLmgUCyAB8TgWdUQDpwAQl6v/18wPgdP8V9QJr3/6QywFSNv7KeQAEZP2VCP9XafxfiP2ZSPthAfwPE/rnX/o85vg4vfh22Pe9OPfr6PaQ0PVtRPbtn/RxCPbKvfNfGPYwNvNMWfYHDvMR0/afUPM2m/ez8vMXh/i51PQhdvmwAfaVZPoWYfe+cftE3fjpiPxFcPqOif2cFfy/hP4Huv2cbP+vNf8EOgClkADi9gAKtwGnlAEFngKHKALiTwN7vgIk2ANgVwMyTAR31wP8tQTXOgQ4EgWIhwRqXgUzwgSSrgVo2wQgAwaX1AQTYQY7zgRfzAZXvgQnMgeUoATegQdkYwTqsgdrFgSepQdqwQMgUAdtTANEuQbtrwI35wUj/AGB2wRqRwGdmANWggA5IQJT1P/bdwACQv/ysf6Yxv4mBP2VdP6Xmft4Sf7sgvrkPf4pw/lBRf75gPklUf4xrPlQc/6eIPoytf6w2PozHf9/zfuwiv/V7fxMHwB2G/600wBFTP9PmQHCeQAjagKtigGSRgMFewKPHgRXRQM73wQK7gPSdgW1bQRE4QXQ3gSzGgYEJwUCHgZoSwXh7AXfZAXyiAXBeAXu+QQXiQXmRwStjAUvmQMGigVC6gLiggXxSwKQaQV8wwFwMgUSWgGi3QSRAgHueQRirgCd8AOETwCHOQOSzP/HZAJsDv8FeQHTIv6tXADXG/2ZA/856/sTlf1bqPrFFfzDhPnBdvoifvjwyPg3iPdfMvc30/Z5y/W/ffYXtPTba/aQ9fNgl/bAf/OW/fYua/NKjfcyvfPoRvjrYPRqEPnYRPUt9vkudvb27vrw5veW7vssgfkh+/zDM/sk6P1n6vzot/5igP7UfP9Z4P/GRABoBAFF/ADU8AHxsAEanwKiUwKPKANK4wKGiwP4ZAMp0AM0xwOzBwQS/QPbRwTMLwTRnQQrTwQZFQWtYgQcoQXPXwROOQaNTQQE2QYPIgTcWgdL5gOVsAfanAPFxwfoQQORnwfB2wIfPgfbcALAmQZV7gFMoQVQWAF1XwQMzAAA5gKIXAD7OwFU7v+0k/9jgP9PEf78Hv8uu/zsyf40tvunhP7tEPsRSf5xsfooJf5umvqbHv7ixPohO/7sIPt6ff6ypvua6/4/XfyChv87Qf3bPADnQf7WJQHgSP/GHgK8VADAFgMDZQH48wMlawK7sgSsUAO3RQVZFQRbnQVkngTSuQVbBQXDlwV8UQUnTQXscgVn7wT6bAUyfQQCUAWy9gMfKAUPdQMmAAX/BgP81gR/lgLxnwS3LwKxbARn2AHdOgQCkAFtAwRnTwHezQN55gDpgwP+RQBkFwP/f/8HfQKoqP4FqgHCsv13lAC2tfzhP//Jq/svu/1xrPoHFPwSv/nmTvpb6Ph7nfjcQfixF/cL3PfXzPVUtPcbx/TwtvexHvQN2/f81PO8Gfjk6fPYefgEX/QDA/mlIPU7qfnEKvZMcfpvhffpVPuPEvlWPvwDrPpsIf0pPfzk/v3qp/2X0f5o2f7Vk/883v+gRwDCtgDc8ABhYgFBkgEP7AFNHgL/XgKGnAKzvgIXCwOOIAOSYAPvlQP2rAN5EwSA3AOYnAQY/QNcMgVPCAQRwgX/+wMRPwZ83APanwbNwgO73wbomgPrAAfPbQPQAgedNwPz2Qb39gKKdQb5qgKoxgWwVwLl3wQx9AFRxAOyjgHUiALNQAH2QgHC8QCsAwBkggA01f6rAwDmw/2Ih/+v2PznDf/cEvyrqf79evuuYf4+G/sPLv7f+/paMv7YLPtId/5dqftu7/61ZPwVoP8xYP1ueQCyiP63YAE4u/9TQAIC6QDtAwPmBgI6kQNv9wJa7wNjvAMFHgQCRARlIQQonAQhCAT5wwT51AP6xwTunQORtASvXwMmlQT3FQP7ZQSz0gLBNAQdqQIvEgQzhgLj/QMmZAKN6gPPQwLF7QMhHwL69QP16QG38gOMhAG+1QPF6wBflQMpPgCOJwPhfv/ufgLNq/42lQH/yv2QYQB87fz16v7VFPwVYP08Rfu01Psoi/r+Rvr++PmCyPjzjPmRfvfVJ/mVavYw0vh2jvWDh/jJAfUWYfgxvfTcaPgQz/SNk/gaSvV94viMD/YpZfkEG/fPFvp8WviD2vqMrPkFsPu0+vrNhfwtPPw0Sv0GXP0DFP4UYf525v5YVv/eqv9zJQCoWgAA0gDI9wAzegFniQHuDgIdEAKpmgJMhALuGgOF1wItkAPXGQMGBARRUQPsdATFeAPM2wQTlAOsNQW0vQPokgVL8QNn9gXzEQT4TAZRGQRhjwbpDgRtrwbgBgREoQbC9AOQWAatvwOd2wVQcQNlIQWdEQOULwSpoAIWGwOAGgIt7QFvggH+rQCn5AB/Y//4RgAXIv7ep/+aAP3bDv+FCfwHof7dVfs4aP5a9/oIVv7p//qxfP4rZfu86P7tFfzlhP9qAv3zMABeFP7b4QDPLv8XjQHvQAAiHQKBOQHMhwLwCgI60QIetQI5+QLrNQMsFgOMiAMpMgMytgPDPQO32AO+KgOF7ANGIgN65AMqIQMa2gMiDQOeygOl8wKWugNV3gKduQP+xgJyygPiqQIF3wMpfgJ+8QNmOgKnBQRt5wFbEQQ0eAGy+APt3wAergN/OwBhKAMMmP/7aAJm6f54awEENf64OABtgv1y5P6hw/wwe/0DEPw6CvywbvuunvpYzfqFNPntIPpp7vcycfnS3Pb33/i7CPb/c/h3cvUqKfg1PvWaFPi+aPUIQfjU3PWArPjAkfZ9Qflcb/cs+Pl9cPhlwPpAk/kjlvu/t/qUaPzd3fsANf32+fyS8f0jEv4CqP7yHf9kXf8mDQC8BgAA3wBhmQBDlQFqGAGQLgKBgAEOpgJMywHnAANfBwJ6TgNlTgJmlAO1mQIK3QPV+AL/OgRvUQNcugRfpAPiTAXG8wPC5AXdNgRLewb+XwQe7QbqbwStIgeJawT+IwclRAQB3gboDQSjUAbAxwO0hwWDXgP8fgSS0gI0PwNuNwIN3gE8nwEbdQBy9wDFC/9lUADrvP19tv9ho/xGNf9v0Ptq2v4RXPt2rf7pO/uLs/4Sevto9/6u/fvrZP9rsvzD0v84fP3qMwA/V/4YkwCoNP8s+AB+BAC2WgH+zAB8sAGoiwGeBgLsNgI4XAJywwLxqQLBLgPx1gIkdQNQ/gJTnQMPGgORsQPoFwMntQNPAwNJqAM+6ALwlgMexgJzlAPwogLpmQOHhwJPpQPIYALg1APuLgKdDwQY8wHELQSIngGFJASFQQFyAATd3wDHpgOdfACkDQOhCQBGOwLcif8FQQErBP+CJgCla/6q5P75r/35gP3+1/zRDPy5AfzAnPpnLvssPfkEW/ru+vc2jvma8fbs5fjWMfb7ffgJs/U1UPiThfXfWviRovUCofge/fXqDvnLkvaFlPkOZ/drMvpIYvhc3PqKifm+nPtxyvqZY/xJD/zDHv3GWf2l3v1wnP6em/6muP8wPv8qoQCPz/8iUgEvSABg1AGenQAzLQKeBwHuWwIRgAG/kQKH9wGV4QLIdQIgNwNN8QJKoQM6XwPFOAT6vQMS/ARjDwTuxgW0RwQDfgbGawTuDAeqdwRRbQcAbwRKiwdpWASXWQenHATt5gbP3gO+NAbslAOtOQXAMQPQBAQ5tQLrsgJKJAI6VAEXjQGH5v9r8wAdjv4nUABkZv27u/+GfPzlWv+J3PskD//QifuT2/6Ic/t7y/4aovt91f66Cfw3+P5MkvxVLf/1QP1ne/+zD/6o4v+A9P76XACV5P8G3QDXzAAzWgGNoQHg2QE+XAIcRAK86QLBkQJmPgOZxwIGbwOR6QLAhANd9ALlfgMW5QIkZwNf1QLBWwO5yAL5YwMDwgLDcQPaqgIwnAOEhAKG3wOFYgKLJASYQQIyWQQ5CAJFbQS3xwEDUgR5mQFV+gP/WAEyeAPJAQGT0QKpkwAHAALZCQCyBwGCXv996P+ym/7Mmf7kuf1PNP23v/zSz/srzPtPavrA5PrsEPlFCvpt1Pd3X/nXz/ZK7vgzB/bdofi7ffWNg/hSOfXfoPjWTPX74PjLp/XjO/kHR/bMp/nBP/clIPpPfviqtPre5fneXfsFafsxBvzO5vwDsPx/Rf5BV/3ccf/08/1JYACZif5DAgFJJv9JawFkxv/arwF4ZwCn4QGCGgHTFAIt0AFrVwItgQKMxwK7GQMKYgMfkAOaEwST8wMe7gRiVATW0QW0jwSlkwZKpwTUNAc2vQSknwc8yQTswgcT0AQ0ngeAzwQ6PQcOsgS0ngaZfgSzwwViPQTqrwTiygOtcwOQMwMCGQJ9iwLMswC9zQERaP/aAwHbOv59SwDnLf3Qnv8tZ/zIBf/n2/vniv73b/srNv4IRfuI//0rYftq9v3Pufs8Hv5pU/wQbP6SKP30zP41Gv7QPP9uIP9Awf8CLwCzVgDsKAGl7ADYAgJQUwEvrAL7mgHnGQP24QHVYAPqIgLLgwPjVwLwhAN1gAIggwPioAJxiQPZyQK+iwPA9QLOmgN0EgNhzQNrIANGBwToKQNhLAQ3HAPNSQRxDAN8VgQmBgP8OQSY9wL6BQR31gKwtgMjlAKIQQMJJQJLqAKchwF06gGbvwDF7gCzz/+3xf/GxP6pfP5RsP3bAf3Kh/zddftaYPs6+PkMYvpVhfjOk/krMvdb6PirFvZgcfjQP/WsO/gqv/TfKvhsmPTKL/js0/SIV/iOePVkm/g5i/b+B/k63Peej/lDUvnYJfqz2PpSwvqNU/wIYfuppP2yEPzmuv7O1PzIk/82o/04LgAjfv7UqAAYYf8uCwHqTACyWwEyOwFeuAEbEwKOOgKpzgLo1ALccQNMfgNJ8wM/QwQ6TwTaEQXPlwRt1QV0zARUewbW9gTB/AaHIgWGWQcaSQUxgwfRaQUIegeKgQUwPQdqfgU/0QZFTwUgMgbJ6gSCXgU4XgR2WwRuswMYMAMj5wLV5gH0+AGZjgAX/QCVRP/6DgAZDf7LJP9H9Py4Uf5YAfyJrf2sR/t5P/3P1/qM//wsuvrU9PyS9Pp4Gv2Gffs6dv3SUPzv/P2GUv0ZnP5ka/4CQ/9Wgf8F7v8XgAChjABvaAEUFAFcKQJ4gwEnswKd4AFnFQO4MQLbVANvdALDdwMgsgLxiQPj7wLinAOnIgNksgNeWAO11QOKggNS/ANGigMdGgTGlgNZMARNrgOGQQSNsgPERgR+pgNIQQSjiQNeJwQeVAOK9APy9gJNuQN/aALoVQORswHmuAJR1AAB5gHwwP+a2gAupv5Dkf9HkP0KE/6pffybc/xme/s3zvqQk/r/OPm0wPlnuPfGGvkVZfblnvgjafXUPvhiwfR2/fdZevRX5/dCpfS79fd+NfVSMvgqH/ZwlfjWT/crHfn2qvhWwflSBPoaePqzU/uESPutkPx1NvxOo/1iKf0ugv5kHP5bSP/HEP8EBABTCQA4qQAP+wAKOgHi0wHVzwG9ggKfbQJwDgM6EAP3eQNMsANrywNUTwQICATr8gQBQATbhwXEgQQoBQY/xgTzcAY9+QTh0QZvMQWIGQfWbAX5SAcbkQULWAeJggUeNwefRAWt2wbF1AS3RQYpPwQJYQUukQMYSQStxwKLBQOG5gEnngFeAAE4KQDaFQCgwf5NNP/mcv0idP63Rvya0/1AYPuwZv3x1voQOf3TqPrEMv3H1/rVVP1tU/uDpv39GfwIIv4UCv1yqf4tBv42N/9c+P7lz//n4v/HXwDjvQAe4gCZdwGlUwF5DQLWsQEZkgKMCALLAQOGXwIoWQPpsAJ3kwNM6QKMugPlEQP92QNWLAPG+AMIOgPpCATKRAOgDAT/VgOzAgSIYQON/wPsXAM0+QPLUQPr6QNjOANY2QPz+QKOzwNtjwK9tQO2AQLyeQOhVwHhCwNXhgD8XwJGpv/zdAFLwP7zSwDx2v2V4v619vzHS/2hFPw3nfv9QPud6vmEg/o1Svgg2fl21Pa3O/mysPVPu/ha9fRZTvizmfT2Hvjjp/SjIPh4IfUHM/hT7PVXc/gJ6vZi7fjKDvhhivmqRvk4Nvqcgvra//oLsPvy3vt0yvyJzPwRy/1Bwv0Gtf7fsv5Uhv+Jo/9MTACegwAn/gAEPAHSowHF2QEJOgKKXQLqzAKMzQLSXAP1LgOZ5QPjjwO6ZgTJ7gNR5gS7TQQPaQXLsAQE5gU8FQUFWwYyYwUxwQbemgXnFgdcuAU9Vgd3qAUmZgcwbgXvNgcQIgVQvwbDswTLBQZnHgSkEwWEcQPa2wMfswIcfAL86wEMFQH8FAHUrf9nPwDFS/7sd/8nEv39zP4QH/yOTP6Ag/t1A/4BPvsD5f2wSPuQ4/0LmvsoAv6yKPy7Q/5T4fylm/6Rp/2C+/4Iff6bbf9ZZf9M7P9IRwC/VwC9EQFRrADJ1AEfDQGRfwJIegF1BgP82gH0bANEFwI2sQMASQJ41gOuhAIk6AMmswIa4AOt2QLG0QPs/wJ+wgOdHgOgqwPSOANNmAO3VANJkQPnUAOHnwOTNQPyugP69AIs0QMfjAJ11QMXCALhywMjZQHSjQMktwCN+wJ6CQCmKALEUv8PDQExj/77pf+fyv1CGv73/PxbZfxIKPwNoPpHW/se9vjJj/pxg/cjz/loTfayH/k4cfXClvjo//TYOfiq7PQu+/d+MPXX4vfau/We//dPcPZQRvieUfetsfgbW/hYTPmoevnZDPqOn/pu8PrXvvum5/tA1fx94Pze1/1j0/3FyP4Osv4Vpv/3f/8EZwDnOQAqGgFZ1gDNugEBWwEFPwJL6gE0uQJpfAIwNwNoAQP0qgOlegNIIQSXBQT7qATzmAR/JwXYJAW6qwW7jwWCQQZt2wUJwgYBDAYXJQe0Egawawfx7AU/cgd4rgXyKQcFXgWymgbG5QRKvQUcQwQDowSifwNjXQNTqQKS/QEKygHalAAp8ADCNv9lKwDH+f1NiP9w8vxHCf/dLfwtpP77tvubYf40jvtuQP4kpvslMP7D+fu2Ov5phvwFXf5DNf29nf5ABP6n9P4P8f7oUP+n5/9mr/9F2QAMIgCrsAHYlgBkZQIRBwED+wLldgEuaQNl4QFBqgNpSAKp0gMdpwJa5QMc9QKCzQM4MANZsQO8ZQOllwM3jgPkfgOzpgOFcANmpwMqegM+iwMUmgO4WAPHxwNEEAPS/QPwtAIKKwQ1RQLWMAQRzwEO/gM6WQHwhANX1ACH0ALcOQAF0gGej/8wlADv0f5GJv+l9P1Rh/0rBv0J2PtCD/wSPPqbF/ulyvgWLvqRh/dGXfm3fvZpqPgLzfW0GPhgbfUmt/fxWvXTifcVkvVvkPcwDPYNzveHvfYlN/j2nfe2x/hZq/jqhvlpzvlwZPqS/fo9RvtKLfwWJ/zQRf2Y+fwgQf7rwP1BIv98jv6X6f/hSv+ljQA/9/8sGwHGowB9kQEtSAFM+AGI4wFJUQIJfwLQrAImIQMwFwP3vAPXlAOrUAQbIwRE0gQswwT8MAUZbQU7cgXbEQY+pwX8oAbduAXyAgeGngUHKgd+bwU6EgdJKwVOrwZpxwQmAAYsRwReEgVFpQO+/APF4AIMwQKQIQKwbAG7cQEFIgB8wQAU7/4hHgCK4P3bjv/2+fzAIv+PUPw7yv4t7/v/cv47zfv0NP4D6/tWJ/7HQvyNPP420PytYP5gjP3knv7hav6jAv/JXv8+fv+tUAAjBAAmMgE8ggBZ/wEqAQHppQKEhAFyKgPUCQK3ggO0egLGtQOH2AKVwwOiKAPwsAPeXANLhwNvgwPIXgMAmQNtPwMJoQN1LANTlQNpMANCggP1VgNPYgOKlAMyIAPE3QMS1AIUHQRdkwLPOgQ/QgL5KAQd2gFj3gO2ZwGCWQMK1wAGkgIjLACwhwHRcv/7QQDXmf6s0P7Lnf0GUf2TovzBxvsrufuzSPqX2Pqk9vhVBfoJ1PdMRfk17fY9qfjdS/azPPj/9/W88vek7/XVz/djJvbl8PcZnvaBQ/ioU/eXv/jXQPhXavkvR/l8K/oPWvph8fp9dfvhvPvnkvy1ifzTmf02U/2Ofv4qG/47Sv8b2v52AABsi//ykQCdNwCgCAF32gDibAF7ewEJyQGBFwIbIwJstQJbgwJJUQNg+wLs3QM0iwOcRgSSMgTJnQQ95wSY7QRBjwURIAWrIAZYOAVIjgbYOgUazAaAJQUBygYE6wT9kQbNiwSlJAbTGARmdAUckQN4lAQO8wINigMyTQIBbALzpAEuQwFx/wBgCgD8agCj8f7E4v99+P0AWf9xI/0b1/51f/zic/56Hfw0I/6rBPxFAv73H/waCv7wcvwTLf7fAv3ndf5Qv/3u1v6Iof50TP/0iv+O1v/ybwAHYwCaRgHg6QD3CALycgEWlgIn+QHd9gJRYwJBMAOOwgLnNgOcEwO/GgN7TANU8gIAbwN/xwIjhQMIrAJJlQPnqQK0lQPvxAIPjQNLAgNPcgPpUgMQQgP9pgOFBANU8QNIxwJlIASKgwJgIQSgKwJT7APkwAEuhwNGQgFW5QLjpwDbBQJi5/8A7ACKDv+6q/9QNP6CXf69VP2e//wgb/zGnft3jvulUPrRvvrZMfnVAPpnOfgbUvmIZvenu/gE4fYcUfg4ovbDI/jwoPbsKPit4/YqZfhuXffCyPj9AfizTvku1viZ9PkByfnRqvpGv/rsbfs3w/tdOPxm0/xS9/y9wv2vqv0jmP6+XP7sWf9VDv/79/+4tf+pbQB+UgDE1wA79wAURAHXngGUsAGQPQJGJgJO0QKKtgKfWwMUTQNy1QPT6gMFMgTvkgTEfwR1MgV0uATxwgWl2wRQPwa74wSvlgb80AT2vwYTqwTQvwYpaQSKiAZYFwQ1FAZvqQNabwUbIgPPlQTskgKKlgM9BgJ7dgJ2dAGKQwH71wBWEwAyQwCL8v7EsP/g9v36If8GKv0im/4nmPzEI/7NTfya4P1bPfwD0/2db/wH8P3B4fxhJP6Shf2Wd/4rPf4g4v7nBv98Zf953/8m7v9gpQCgdQD3RQHD/wD1uQEahAHyDAJS/QHvOgIUYwJRPgJGwgLKMwJlGgN+JgK1YAMdHQLYlQMCIwI9swN3QwKawgPfggL0wAPt0gKmrQNRLANQiQNhggM2XwNvwwMfLgMy7gMy+AJg9AOktgI3zwN9WAJVgAOk4gEwAANHUQENUQLGoADNbwGX3P+abABHC/9XT/+LMv6OFv7BUf2N0PzNcPyGkfslifu3Z/r9m/p5SPkpwfn0V/hnEvkGsPehi/hpOvdVN/j9+va6Gfgk9/YqOvibL/fWgPgIo/eU9PgiRvgxj/l3FPlJNvpYB/pM4/oBF/url/vWHvzNUfxACv2fEP3e4v3fw/1cnP4ddf4YNP9ZNv8/sf9b9v+SHwC4qwC3kACOYwE3CQEuFQI6hgFFtAK7DQKLSQPirgLD0wN9XwO6PwQgCgRlmQRqsgRG5QTcWgWsDAUx9gWAEwXcfgYn/wSn1Qb31QTv/AYhjwSj9walKgQAuwbguAPWNwbpQwPZdQUtyQLGjATNQQIvfgPsuAEBVwITLAGfJgFdiQBYAwBB1f9cBP/kJv8pKP6aiP5vdv1J//3F+fwyoP2SxvyvdP2Y0Py/cv0BA/2bmP3ZZ/1y3f0v9v13Pv4Hov6Xt/4VW/+aP/9BCQDm1f9fqgD5egCxLAFgIAEyfgHGvgHbrQH4PgIszgEAnQIM3AFa8QJQ6QHJQwPV9gHMdQO9BgI4hAO2KgJNlgN0WQJWngMSigJ1lgOpzAK5gwPjCwMsdwNdQgO2agNLeAPdSgOtnAO+EQM+nANJvwL9gQOiWgKePAPk1gFYvgIJKQEXDQIfaAArOwGjqv+KOgAp4P6OEv+47/3+3v2B9vzVo/x/APxrZfsGD/smPfpyNfouOvlohfn0XfjxAvkrsvdzt/jVQ/fVj/ibCPcvlfgoDfed1PiGWPfWL/nU2/cXmflGlfibEfrcffnCmvpkdPrbOvstaPsj7vv8Svxco/wBIf3pXP3i4P1uJ/6gjP6F9P5CIv/jsf8Ttf/2aACyQgAKHgHtwgBVxAHJQQGxVAIyvgHF3gLfQALnXwNG1AIqxgPbaAP6FAR9BQS+VASPpQQkfARTSAXemATD3QU1nQTRWAYPigTCsgYsbgQR2Qb6PwR8xwal+QObeAYtpgMk+QXnTQNZOwWe3wLCRwRkVwIgQAMPtwE7JQLC+gDb/AAVQQDK3P+tiP+B2P6c1v5NAf5+Rv6hWv2J3/1w5/w/nv2ItPwtgv39yfybiv00FP3su/0Riv0oGP4cJ/5Aif5V1/54Bf94g/8rnf/tGABGPwDUjQBJ2AA95wApXQGXNQEOzwH6cQF0MwKnpgGTiQLS2AFNvgKxBAIu6QLdKAJMDAPFRQK6IgOWYAIIMgPIgwI2QQOptwISSQPq7QIzUAMeJwOPSgOGYQPFNgOdigMhFwNYngMV4gLykQOijAKmZwPoHgLqFwPnkgGjmAIE/gCM8wHmVwCqKQGEkf+vPgDDsv5lL/8xxf34CP4qyvyL3vxd1/u1sPtx8/rrgvo7LfryavnSjfnZfPizGfliv/cY1fhBOPc7wvh9/PbDzfiCDPfI+/hCZvc9WPnB/ffpvvmswPhUNvoEoPkIz/qkivrbb/s1b/u3IPyCSPwi4fwQHv0Kp/0n4/26av72mP7yNf/URf8GAgCE2P9QuwABTgCscQH7uAApIQLGJAFvugI1kwEiQANkGAJUqQNpuQLk/wPtXQOWQARwEATdcgSwywQHiQSodwUOlwSHDgY2owR1hgZ+lgRO0wZWeQR/7AaUVARhzgZAHgR2dwa22wPG6gXuegN/KgXy9QKtOAQBUAKOKwPEjAF7CgJDrACV3gC2xf8nvf+0+/5Vvf49Uf7b5f3Ny/2oQ/2McP1h5vxzM/2s0PxiIv3k7fx0P/2tNf3Zif0sp/0U+P2QLv5TiP5Otf5NKv/6Mv9xyP9cov8LZwB4DQDC+gDoeQCmfQH+4wDJ7wECQQEmTwKnjQHVogKtywE25QID9wETGAMOFAKmQAM4MwI9bwP+XQLdlQPPhQLjqwPiqwLtswM/4gLouAOyFgMJnwOMPAO2bgNIVwO+LwMDZwMz2gLabwPubgKBXwPC6QEIJwPIUQHuwwLcmgCTQAJf0f8IkAH+9P7xoQBpAv5Gif+zCP0DVf4TFPw2CP2EM/sQqfuxbvrwUfq4wvmoIvlNPvmtLPj43/jWe/cDp/guGPemlvgi/vZZqfgRN/cS2/jfsvffKPlvUfjvmvlkC/laLvqT4Pk11Pqsv/pmifszl/ukVfxiZvyVOv0EMv17KP5P9/3iDv/Fp/7E8//rOf9n1QDHsv/krAG6JQAtYgJSmQC9+AIFHgGQeAPVswGmzwOeWgJLBQQaDAPtIwSHyQPNNwQLewRzQAQMJAXBRARevgVrRASZQgb3QQTXqAb5SgR16wbnQARtAQeJGgSc1wZa5APOcAYYigN11QWTAgNLBwXuUAIkCgTLgAGO4wLznwBsrwE+y//TfgB9Av8aXv/YUv61W/6Q2P1gkP1kgf2lCf12T/2EvPz6Uf38o/zDg/1aufxtzf1+/fwWPv7dXv2/0P79zf22Y//wRf6I6P+xy/73bgCwY/8C7wDc+f/rXAHBgwA1xAE2+QDlKwJJWgF4jAIMpwFg7AKR3gEIPANJAAJPeAPmJQLHrwNzTwKU6AM6dwIGBARGoAKN9QOMzgIn4QOG/QJVtgN5KAP8cAM/VQOdCANGjAM0kwIhuQM5IgKYzgN6mwE8xwMB/gA9lQMvUQBlLAPXn/+4igKf4P5MqwE+Hv7vkAC/XP1yQ//zofwu0/2G8vsqXfxlRvtwAftepfqqx/m4G/ouv/gGoPls9vfHQvm7bvc++/hLMPdk1vjSPPcp0/h8fPdw/PjV4/cAW/n6cvjV4/niIfkskfpB4vkmXPt0t/pSOPy7lvuBJf05b/w+GP5mPP249/6c+v0exv92q/48jgAfRv+uPQExzf+sxAETVwBcMgLj7ACojAKpjAHe0gJoKQIOEANjxwIkSgPraQNMhgPICgS4vwPprgQS+QNqUAWSKwSA7gXoTgSjfQaMZQRl8QY4XQQPMgfVOgRYLgcl9wM48AaGhQM/dwbP9gIevQXgSgJkyAStlAGPrQNG3gBHgAJPNgDiTQFBlP/SMAA9Df94If8Np/5nMf4CVv5cfv3kIP73/fywCf5KrfzFDf67iPwJKP6fk/x4U/4sxPzakf7EFv1j4/4Ki/2nQf9LHP4yrv/Ow/5NJgCUZv8vpQBM/f+ILgGYgQDeugGB8AAqOQJJTQEFtQJxjwEeIQPwwAEuewPl6wFEwAOaEgKT4QOtOALS6gNBWwI34wNKfAJvuwMqqQIqhQOQ5wItRQNgMQMi7gJMiAM9kgIg2AO3OwIfDwTu3QGKJwTqdQH/EQTpBQGrvAPJeQDQKgN+1/+nWQLAJ//1SgGJdf6AFQCbs/0Wwf5n5fzWYv0hFPzrE/yCTvvT1vr4kvp1u/nj6flL0/hVWflGJ/jE7PiFsve/rfgsb/eJmfjRZfdcqvgSnvfW9/iQAPi0ePnyhPj7IfopMPng6voM+fkQw/sp0PrMm/yhqfv0df1TfvxAP/74S/1h8f43Ev4go/8zvv6RUwAgY//35wC5CgCsZwFPpwCv6QGAPAEXbQJExgHx3QIdUQJaSAOl5AKOrAPnfgNlBwQFHgQgUQRd0AQ8fQTtiwUmjgSZLAaIjQTKrAa0cgSGBwdfOQRxKwez2wPuHAe5cwNnywYR+wJhPAYXcgJEfAVG5gGekQQMbgFZfgP58QBlUgLKcQBtLAEz9v8PEQCqdf+o/f70+P7jDf56hP4IV/3UHf6N0fya0f1sdfz4ov2cTPxFmv0gX/w7vv2gpPzhEf6EGf0iif6Cpf1AHv8xPv79v//P5f7EbQBCh/8THAEIEgClswGuiQAxPgLd7AC1twIwPAFIGgNdeAHZZwNHqgE5kwMlygGppwPO4AFgqwPyBAJepQNIOALBigMNewIybgO/zgLiUAO5MwPgLwPFnAOCCAPQ9QPvzQKGOgQ3hgIHWgTGJAKASAQdqAHXBgRzFwEehgM0bwDvygIOtv8O5wG58/6/3AAaKv4Osf+XWP1xc/4AkPy3NP2Y0Pt3+vtWD/v60vptX/reyvl1xPlV6/g+Svl6NfjU9vjutPeqy/gAbvcr0PgQW/c8DPm/hfeqa/lU5vdI5/nCbviOgPo3JvkPMfvJ//l86/sY4/rEp/zyyvtwb/1os/zwNP5xlf0g+P6PZf6Esv8VHP9gXgCYuv9k/QA1TgCykwGj0QDrGQLxRQGDjAI1vwGY+AL/RgIPUgMt5QJqmAO0lwOU1ANSVASZ/gMPGAWmGQTD2AVhIgRSfwYWDQRk+AZO5QMQPgezvwODTAeriwMiIgd9QQNguQYn+wJPDQajpQJwKwULOgLXIQSUwAF+/gJhNAHyywEXmABLowD/8f86iv/ZSP8+jf5krP7quv3SKv5LFv3kzv3Mn/xRlv3JYPwslf1IWvy6wv1RgfzeHf74yvz5l/4JOf2VJf8Qxf0Iv/90Wv4KXADo8f4N8QBFiP/wawGPFgDl4QGWkwA8TAIy/QBzmgIQUQHj0gKkkQHrAwPyxQGYKwPB7QEKPgOCFAKEUAOYSwL0XAPEjgLwWQNw3QLzTgNEOANNOAO6kAOqFAN14wOq1wLtJQS1hAK5SQRkIAKYRARqsQEyFgSDNgHNtgPLsQAwLQO1KQByegJbmv9ooAFR9/7WnQDTRP5ucf8NiP2JM/4xyPxZ8Py8Avwcs/sHOfsQifq4gvple/nK7/l2l/g1fPk/5ve2JflxcPc0A/nvN/fTFPk3R/eRVfn5kvcbt/mlEvjNO/qmyvjj2fr+o/mpi/taifqcTPyTe/v3Ev2rcfyp0P1HUv2wjv7QE/4KQf+Lxf765P/nZv+geACr6f9LBAH7WAB8iAE+zwC3+QEKXQFgXgJ0/AEGswLFpgKv/gJIYAMNRAN6IQSXgAOV5gRnqAPrmwWiwwMxOwbA3AM4sQZn6QPf/AYe4QO+GgfxwQMJ9gYdoAOolgZNdwMvCwZ5LANqSgVOtwJUWASDMAJ7TgM3oQEcOgIY+QBqHwGvRwCRBwCLn/9C//4tB/8MFv6Cif4ZU/2iJv4ZxPy64v2xW/wryP12JPxc4f1bKvxhE/7PWPwSYv4FtPyHzf5+M/18Sv9uyP2by/+fc/5AUQA8Kf/Z1gDa0v+ZVAEvYwDYyQEP6wCFMAJpTwHhigJDkQEh0wKPyAGFEANl+AEIPgM8KAJDVQNEVAJRYQP2jQJgXAPD1gJjRQMwJQP4IwP+egM8+gIgywPkwQL3DASTgAKxOARjNwJ5SgQp4wEgMwTglQFP9gMmOAGdjwOvygBy9gKNVgD0LgI/v/8qMQEYCP9FEgBcRv6M5v4EeP2Rqv0jjvytZfzgsPsgMfsp6/r3GvqrM/pkI/kCmvlATvjZNvnrrvczBvlLU/ei+Pj0OfcTKPmtZPdqiPl9zfe9Bfpxb/gZkvpSOfmGOPuLIPoc5ftsEfsMlvxJBvxsVv2t8PzUC/7vxP10u/5Zef4xaf8aE/8vCwC0l//AogDIGgD9LwFroQBOuQFeNQEoNgKu1AE8qAKwfgIjBAP/OQPfVgMP/QPLoQP2tARWxANUYwVd2QMw/gWI8wNRfwZ3+gOm3gYJ6AOqBAdn1gM+9wYQvwM9ugaUkwOvSgYGSwNXqgX46AIh4wQqbwJ7AQRy4QHYAgNyQAFw8QH0mQC/2ACY9/+Mw/+fXP8dwv621P4l2P16WP45D/009v3icfxLt/19C/xip/162/sVuf3z4/uG6/1ALfyBRP4smPwlvv5oKP1mRv+F3P1g2v95lP6kdQBpQP/uEAEi2//ToAExXADwIwIRwgDYkQK1HAFU6QI5YQGFKQNpmgF6UQP63wGAZgOkHgJfbQM2XQLLYgODpgJiTQM6+gJKOwOfRgMlGgOCkAOF6gIA1wOvtQIwCASnfALzJwQqPwItKAQp9wFgBwRAnwGbwgNrLwHPUAOlqQApsAK4BADG4QHXOf9R9QDSU/6J6f+wa/2Ou/4okPxDgP2buvvyQ/wO9PobCfs8T/oG3Pk8wvnG0/inXvlAA/jTJPl+dfd3FPm9MvcsJvm7Pfdaafm7j/cqzfk6GvgWQvqTxvgxx/otl/liYftghfq6Evwcc/vRxfzKU/xpfP0RHf3TQv50zP0oCv8sb/4Fxf+TCf9kggA+n/9mNAHtPgBn0wFq8AByXAJGowHf0AIeWwLHLQMMGANfcgMq0gOXmAMghAQJrAM2JwXfsgPHuAXFtQNeOQbHwgNkmAZBygO8zwZKygPh2AbPxANIvAYVswMJggZ6fQNTIAZoKwM5lgV5yALA3gT6TAK++gNFqQGP+gKQ9wBk4AGSSwC7uQApnf9qj/8M8f41c/4EYv79df0G9/0qqvy1sv3GGfyVmP1CxPtvsf1is/vX7f0S4/v6TP4gRPxsyf6ny/zEVf8EaP126f+PEf7RdACsuf4k/ADkUv9HeQEt2/+l8gEcXABWVgJazQASpwLBKwFA6AJDfgFhGgNP0QH/RwMsIAKeagOjawIUeAMBtAKQewMU+wI4fwOuQQPcaQPmfQOkNAOpsAM9/wK03ANHyALd+QM7egLcAAQfHwKM8QM8vQEn0ANoSAHDigMDsQDlFgOt//96eQK/PP/rqwEUgf4wrgDsw/0Vh/9vA/2WQ/7XS/y06Pzwn/sgkPswAPskSPpwYfp3Gvnk2fmmI/hndPmpeff6MPlDGvcbFvnsBPehJPnULvfbWPkvkPf0rfleJfgjIfoI3/jIqvrbuflfV/sQnfpaIvwee/sq6vyAT/watf1WHv2kiv624v3mXP+7nv56GgBsYf/SvABwJgCbRwHn4wDdvwHcmwF8HwJbTwKragJ5AANZswJ5qQO45wJlSQQrFwNW3ASmRANtZgV0cANE3gWxowMVPgaB2gMpjgaU+gNNxQYFBATy2QbB/gMPyQbE1wPTlwbjigNTMAbrIgOejQWUnwLzuAQrCQJNtwPeZgGQmQKauwDqZgERFwD/IAByev9F7v608P774v3phf7r+vwHQf7IR/zGHP5t0/uqKv6poPtyWP6Zr/t0mP53+/t44v66afz+N/848vwnov9cm/1+DgAtRP5UbwBG6P484ACpj/9EWgGjMQAXzgHRwgC8PAJYQgG4ngI0uAFy6wKzHQLwKwMzeAIpZAOiygLRhQNaCQNMnwOFPAMrqQOeaAPGmAN4jANydANHsQP6PwO61wPG/QI59gPWvQIbCATwdgJdCwRqHAJo/QOZsQHS0gP7OQFEegN/sgBS8gKFIQCeOAJKiv/aTQGC3P7dLQCuI/4k4v7pZP0hfv3unvymE/zIxvtdtPoN+/qMdflCTfqpa/h7wvn5nPd5VPk/D/czDfl1z/Ye+Pgn1PZPEfkYGPcsSvmgjfc7ovk9MPgBJfrp8fjAzfqMw/m6gftcpfowRPywivsXDf3Wcvxxx/3XXP1ae/6IRv5vIf/pJv86r/92+v/WMwDwygAAwADXiAF9PwF+NAKYsgHN0gK2GwKgZQMzgwK28ANW4QKobwTzNwMA4wTJiwPhUAVTzANksAXZ9gPICgafCgRHWAYoBARiiQbd6AObnwYFvgMnjQaGbQNeSwa/BwM+0gVGnAJMGAV8HQKmLQQskAG4IANJBgHg6wF1cQD0pQAR2P+faP/5U/+9RP6U2f4uRP2Mc/4NePyOOf4s5Pv8F/5qmft1Bf46mvumFv7M0vtuS/4WM/x3kP6mtvwj6v6+W/0YZP+zEP4B8f/pyv6AgQC/iP8CFgEQPwARqQFj6QCpJgILegH5jQJ48wGj8AJYYALuRgNPuAKtiwMu+gJNuwNaMQPO1gNOYAOz4gP5fgOD1QP6mAP9sgMtuAOBjgPt1QMLZQN+9gOpMgPOCgQW9QKgDAQasAKzAgRkVwKZ3QMF7gHWjgNecwErEANe4QCVbAKlPgDylwFNif8ohQC6wv5gTP+y7f1KAP5aCv2bpvzNIfz3VPssQ/vLJPrHfvrVFfl36/nvNPhEd/kymPfrLPm0MfdSG/mwCfehOPmKKfehcvnZd/eEx/mD8vcbQfqolfhG2vruU/nLf/sJLPqTIfzqIfsNzfzvKPyed/22OP2yFf6xRP5Xsv4ZPP/yUP/kJADJ5P8T9gDoggBaoAEmIQFILQLrrAFxrQK9LQJTIANfogLifQOO/wLS0AN+SwNJJQQ2fwMmeQQ4kwNW2QS8lgM3SAV3kQOxsQUChANEDQZAZgO3TAZJMAMSXAbO8wLQMQa2swIOygWKZwJwIgVXCwJJOwRXmgH4JANYGgGJ7gFMjwBYqABF9f8Waf/+Uf9sR/7AwP4XUf2ASv6kk/x67f2sFPyCqf212fu4j/0a3vtcqP2+Efzj5P3XZvyNP/5u2vyBvP5FZP0SXf9dA/5KBgB5rv7GrwADWv+bSQEEBgBTxAGuswDENgJOTQHFlwLB2AFl5QIWXQLQIAOnyQLkVwNqGwPWgAN4XwPPkgPBjwPxogNsqQP4pgNKsQN2kwOAsQMveAORrQPmWQMArwP/NwP+sAM5BwOnsAPNuwIfqQOVXwL7kwN+8AGXXQPVawGD+gJk2QBRdwJpPwAbxwEVj/9S2gCqzf6Py//WBf7Jo/5XNP2XZ/2AbPzTIfwQvvtK4/p5Gvtbx/lThPoc2vhLE/q1G/gi1fmbl/epsfk6W/eIrPmmXfdh0fkHl/dzHvr1Bvi+hPpinPh/A/uuWvm4nPs5NvolQ/x6JftQ+fz7KfxTpv0pNv2jSv48Pf6E9f5bLf/UoP/gAADAQwCFuAD12wDXUgGdYQFg0QFl1QELPQJ4MAL3kgJ9bgIo3QIGngK4LQMwxQLwhwMD3wIG8QOe9AJMbASMBwPI7AQJEAMDcAVTFAM84AVFDAPlHwYG7wKGKgbAxwLVBAY9mgIiowVgXgJVBQWrDQLONARmowFFPAMhJwHmKwJUmgAnCwE1/v9O5v/zaP8M3P4Q4/6C//1Hcf6JVP0AIf5s3vwH9f1tnPye5/0bhvxp+P21jvywKP7EpvxwfP4g3Pwt9P6fMv0xgP+DqP0zCwD9Nv7BmAC91v76IwEVj//moAFkVQCIDQLBDAEScAKBuAEFxQIOVAKCCwO6zgK+QQOMGwPnXwOmSAOHawOMVgPgcwNaSwN8YgOsMQP7PAOVGQPxGQPuDAMS7wKeDwP+uAJAGwMWdwJ1KwPJKAIrRwPP0QGxWwNsegEXSgMGFgGFGAMxnQB7uQJiIgADKwLrmP/7aQFm+f7pcwALTf5iTf/rof2eHf7s8PxR3fynP/wAk/uwnPvCcvogEfviivkPn/pPx/g4SvoePPjGFvpP8/duCvr34fcHH/qM9Pd0VvoxN/idtPo0ovghLvvgNflwt/vh+PlxTfwi3voJ8Pyp0PsPkv3R1/xqL/7s2P1H2P7+uP78ev/Aff9GCACkLwBDlQCHuAAaGgG6MQHugQHUnQHSywGL/QGdAwKSXQKwMQInwwJxWQKILAMOdgKUpgNBiALxKgR6mQJrqwSZpwJsJAXKqgKniQWEqwJDwAU2qwJHywVznALxsQWNiAJTcgVDZAJQ+wRvLwLAUgR06AGxkQOniQEOuwIYFQEcygFdmQD91gCUHgDB9f+SpP+0Lf8JPP/ae/545f5b3/3In/7IXv2odv709/w/b/7yofzqkf4ra/x4zv5YZPz/GP+Glvzhef9BB/3Z6v98rf3JYgCjcv5A3gCUUv8FVwEZNgCMvQHQBAEHHgLgtgHydQJLSQL7vgKbsAJW7wJh6gLOBwP7/ALaCgOk/AIp/QJK7QII5AKk0wI2xwJTwAILpgKExQLihQK+3QL+XgJ/AQN/LALDLAPx+gH9XAPWwAHoewNGdwEIfAMSKgH1UgM01wAi/wKScQAHgQLj/f98ygH1gf9u3wCk8P5r0/8VVv5BvP5mt/3WmP3cE/0bcPwEevxGYPuE7vtpcvrvePsFqPmxFvtl/Phnz/oMcPjDpPoMFvhoj/o66/eAmPpq7Pc5xPriJPgXC/uZovitY/uiVfmd0vsSL/oyUfyfIfv43fxbHfzUc/0dEf0TCv6l9f0zo/5jvv4JPf9pbf+5yv8HDwBORQA4qADFrwDMMgHhAAFFswEpRAE/KALoiQEqlgIxyAHPBAPM+AHjewMhIwLa9gP5TAI2bAR9dAIN1QTRlAIXIAUktAIjVgVYzgItdQXU6AIodwU6+AIBWQXu7wICIAXhzgIAxQT6lALjOAScRQJhkwOH4wFm2wLjcwEaCwKd8gD6KwFscgBjTADj+/90Zf8JiP9Mgv4GI/9qrf3u3f6C8fxCsP5zYfxSnf5JCvz1p/5y+fsJyv65PPzgAv9/wfzjUP8Edf0+rP+ZSP62CwA1Kv8MdwBM/v8A5wDsugAWVAE+WQG4uAHr1AHmDAJOLQLAUQKuaQK5ggJ/jQI+pQLImgKfuwKXqAIVwQKntQI3wQLpyAKRtgJr4QJgrwKuAgPsnQIIKgNxgAJIUwM8XAKXbgPHMwKWeQNGBAIZdQPhzQHISQOJigG29wL4MQF9igIbzACz9QEbWQCkRQGxyf9yfwCPJv87mv+cgf63nf4Q1/3nm/2WLf09mvxsiPzBmPtA7vs2pPqmbfsvyPnSA/soCPkmqvr7a/iNavqdA/grVPq02PfNXfqq9vefhfqxWPgRyfq48vjnHfvztfnkivsHlfpUC/zCgvvlmPz+afxLN/0xSP1t4/2XFv7shf5o2/4wFf/UnP/ko//WSgD4LADg3gDapwDQXAF3FgE4ywERfAGcKAIa0QGOhQKtFwJb5QKeVAJCPwN4iAIYngMzswI1+AOi0AJiRASN6QKLjQQUAwOp0AQOFQNJAgWiGANDHwU4DQP8HgV38gJ/9QR0xgLHpwQ/hgIaNQRZKwIjlwMUwAFh0gIdRwGC8QGewAA8BAENNwBlDQAbtv9mFf+YQv8fLv6r4P5AaP3Gmf6tzfxWbf7CevwyX/6CbPyVdf5yn/w9qP5vB/3w9v7llv32Wf9uPf6vy/987/62QwA4nP+suADWPgDQJgFW1QD5jgEdVgFL6gFsuwGbMgJdEQIKbQK5VgK1mwLPgwITvQKQoALI1QKqtAKm5QKBwQK98gKPyAId9AJyzAKB6QLW0gKN0QIW2QIfrgIQ4gIzeQKM6QITPwLx6wJA/wFh4AKjrgHouAKKTwHJeQL/3gACJgLVWgD9uwGgzf9vLwFMOf/NgADml/6KrP9i9f2dsf78X/1Nr/1nyvxbpvxMOPxYnvv/uPsHrvpET/sD1/kC7fomIfl0nfr1nfiSc/ozXfiicPr3Y/hTjvpIpfjExfoIE/mLGvsQqPnNi/tgYPpFEfzhG/uzpvwr2vvdQ/2zrPy06P1MhP0+h/5tU/6FHf9yG/8TqP9X1f+VJQBFbwA+mQDt6ACC/AAxWAG9UQFKtgEZnAHP/gGs0wEaRQI6/AHZiAK/HwINyQLyQwJGEgMIYwLuYgPRewLGtwMTkwJBFwTbowJcdgSCpAISvgThoALo5gT9kgIy8QRXbAJF2ATqMQIakQSy5QFOEQSOhwGZYQNeGQFNnAIMowAcuAFfKgB9uwBNtf/4wf9PVP+d3/6qBf8jGv5jxv5fgv0Xn/5lI/1qn/5q/PyTvv6nC/3T/P63S/1HWP9Nr/3Dwv/MJP6RKgDUpP4jkwClNf+z9gB8yP9kVQEpWQDysQGp4gBfAgLWXwH8RQI80wFnhAJ7KwJDvAKKZQJw6wKahAI6BgM1lgJJDANTlwJWCAOojgLq/AIdgAIV3QIScQLZpwJEdQKkZwIffQJ3HwKZfgLE0gEoiQLEhQFqlwKtOQGwkwJG5QDMfAIwhQDSTwIsIwAmAwI0wf85kwEoVP+A+wD20/6bPwAAUP4zZP+kxv3FdP4PO/30d/0Co/x3efwrCfxkhfv/h/sqovrmIvuu3/ma1fqRT/m7q/oM9vj1qfp0yvicy/pg1PhlEPu8EfnCbvvRdfkK4fuG/fnyZvxxnvrk8vyOVvsxfv0cL/yzD/67Gf0tov4Y+/1gKP/7y/5vpP/ai/+HFgAuKAAFgAB6mwDV2wC68AA/KAHmOQFzZgEMdAF0lwHRqAFJvAH73QEB2AGvIQJ28QE/dgLAAgL22gJ2CAIoRQOQEQL4tQNkGgJgJwTNJAL3hQQJKQJWzATIIQLT8QQ0DAJK5ASJ6wGwoQTcswE9NQSAbAFPogOxHQGy6QLqwwAhFgKdYAAlMwE4AQCOUQA6qP/3hf/gUv9V1v7TEP+WPv7W7/7byP1H7/5UiP3iB/9Idf2KNv9Kff19dv/Sq/2xxf9J//3+GwDJZP7odQD02f5zzgCPaf/3LAGHCQB6kQEPqgBI9QE0PwF8TgJDvgH9mwL4GgJD4QJXXALvCAN2eAKKEwNhfQLSFgPGdAJSCwNaZwLF4gLMVQIQpgJvQgLjZAL+PQLQGQIpPwJvxgE2PgJRdQFIRwK/MQGXXQK99wCFdgIvvgCKewIUhwDqaQL6SAAYOQJN//+R4wEapv96aAHxMf8NxgC0tv7jBgAJMv5HM//Bnv0gR/4GA/3+Sf0JcPzBT/yc7/tOafuLivsLlfqmSPvz6fnqG/tyb/m0FfuyH/kvMvsW//ifYfsTGvkhp/ukYfm0/ftV0Pn+YPwmaPqkxvwWJvt5Nf0cAfzLrP0n5fyuJv6Luf1Lqv4FeP7ULP8YG/8frf+0nP8iHgBv+v9ZgQAtSgA53ABVkAAiJQFPywBrWwER/wARewHGPAFujgFfiAEWnAHH4gHoogFYSQImpQG1uQK8qwHkMANZuQELqgOnxgGpFgTF0gFWZwTN4wFylAT78AFHowTi7QFbhQSY1QGrOATJtQHZwwMHiQE9MQM8QgHDhgLu8ACexQGVlgCU/wCkOAC8QQDt5f/WiP/ZoP845P75bf+sYv5hVf/QAP7XV/+9vf1kaP97o/28iP8Vsf2ovf+Z4P1I/v9YOv6sTQBjrf7VqQBkPv/dDQH04/9GdgGuhABg1AHvGAGtIgI1lwE3ZAKz9AFslwIrMQKDuQJ3TwKpwwKJWQIzugKYVwKkoAJuSQLrfQIXMQKsTwLvEwI5GwIX/gHg4wEb7wFQrwGK7QG1fAHA+wGtSwG2HALsHAHcQQLa7QAOXgLwtgAUagIVdADOVgIbLQBtJALw1f9uzQEAZv8DTAE17P7hqgDsb/4P6P/c8v2SB/9udf1DGP7y/fxlKf1kkfz9OfzbPPwNWfsV//sNnfryzvulA/r8t/vOmvnosPsRZPmysPtDW/kOwft8h/ms5Pvl5/nZFPxbcPrlVPy8IPtTsPxX6/vGIf20sfzSpv3Lbv2+Mf4mHf7vuv73sf5fQf+1Kf/8u/8Ejv+wJABa4f8VdwDiJwC6ugBsawBc7gCeqAC4CgHj5QDrGQErJwGMGgFadwFaGAGp1wHJGgFWQAKYLAEfuAKWTwEcLgOieAF4mQMtqAE68AOy1wHCLASv/AEnTgQ2FQIvQwQBFgIUEwQ0/gErygMY3AG3ZQNvowEF3gKNUgGqOwKE/QArjgFcrwCR2gBnZQB3JgAuIQC9ev8W9v9x4P6P4P89X/7G2v+L/P2z1v+dvf2a3v8NrP2j/P/sxv2gKwDyDv5XZgANe/58qgCfB/8L9wAfn/9SRAG2OgBCiQHy0gCTyQFoUAFpAgKysQECLwKyAAJDSwK+MwLnWQL8RgIjWwL3QgL1UALsLwICPwLoCQLyHwIz3gEb9gHntQE/zwEpnAGhowG2mgGUcQGZrgEEQwFa0QHRGQHh/AEt6gATJQKOuwD9OwLNiQC9QAIkSAB2LAJl/P+C8QF/q/85lgE8U//VFgFQ+v7pawAamP7Unf9lM/6lv/6W1f2W0/1Rff2e4PxPJv2kAvyE1PxkQvt1iPwdl/ouRvyYFPo5Dvx1zfn+4vv7uPmEyfsT0fl6yPsUHfqa4fsYlfqFGPx5K/teaPwu0Ps9zPz3ePwlRf1mH/3Kwv3vwf3aQP7GUP5Cuv6fzf7RHv+vQP+Rc/+XqP+ttP9cAACH6v9BRwCrHAC5ggDQPAD8vABAUgCb+QCqZgCAPgFugQCFjAH3pAB85wHU2QC9UAKAFwFRtgINWwFaDwMzowFgZAPJ3QEqqQPkCgI71gPULgIB9QNKPgLLAgTzMwLQ5AORGwJHqQMs8QHBVgNNuAEm3gJYdwH/RAJrOQGJlwGE+wCT3ADixgBoHQDGnAC0af/XcwAgyv7BTABDR/5PLQD/7P3iEwCMuP2qBwCMuP2kDQCF6v0iJwBPTP7pTADvzP6ZfgAqX/8IuQDp9//K+QDIjAA/OAGXFAFRagFwhwEgmgFo1AGExAEzAwKL4wEIFgIj7gGhBAIX7AFR2QF05wG8rAGo2wFpggE9xAFEXwFtrAENUgGQkgETWwEveQF9cwHYXgGPoQGJRQHa0AEcMwEy9wE+IQHVFgJ4AgH+JAJS0gBPGwJLogCC+gHfaABAtwGoIwBHTgGd0f/NwAAtdv/eFQC9H/8VUv/Qxv5ggv6zYP7eqf1j9/2T0fzJkv0OC/zPLP3UYfuHwfw61fqVWvzfcfqoBvy9Nvopy/sUHvqjqvsoMfqHpvt+dfqFx/un4PpZCvwcafvZbPyBAPy01/ygmPyUQP2nOf0Wr/2E4f02Hf6Odv5iff54+/5T0/6xbP9tF/9mxv+UTv/ODQCref9+SwBFpf8MgwB81P+AugA3BgC09QDlPwCsNAHVgQAmfgGKywA8zwFwIgFHLwJsfQFykgKozAEA6gLAGwJTQwP7XQK6mwPkgAL05QMhiQL8EwRBgQIhIQQQZQKwDQThOwKp1QMKCQJNbQO+zAEW3QKBmgEtNALWZwGreAGCJgF6tQB03ACP+v+JnwDASP/dZgBbsv5QKgDORf5N8P+/Av5pzv926/3Mvv8yBv5fvf9gTf4Byf80uP6b6f/wNP9YGgD8tP+fVgAGNwBFkwCPsACPywA3EwF2EAFGXwFAUwHmjwFahwHJoAGyrgFgmQEnzQH7gQH/3wHfaAG33wEXUgG+0wFwQwHGvwE8RAEAqAFeUgFNjwGKZwHteAGciQGebAHsrgGrZAGxzAGaWgHW5QGgRwHk+QEFLwG8/QH+DQGe8AE93gDs0AEFngBGiQFcVAAiHgFjBAB6lQBRq//V8P9OPv/uN/+owP4rbP6mQv6ooP0cu/1l3fxbNP1ZI/w8sfzxe/tnQPxR7frF6ftNgfoNrfvgQvoGjvvRLvq5i/viRfpzsvu7i/oV9Psa/Pq7Q/yQhfsGofxuH/wZA/37wfwvXf27Yv1HuP3o/P2WGP7nhf6ncP7d+P4uuP5JXf8rAv+SrP8uSv+K6P/Riv+8GwA+0f8kUwDPHABukwBMawBb3gD4wACfLgFoFAFGgAFlXQEU5AFfnQHMVQIz4AGlxwKCFgLAPAPoOAJ9rwNlTQKBEQR9VALrUQSdUAKCcQTyQwIVZgT1MQIMLgSXHALdzgMEBwIjTAPE5gG5qgLotQHr+wENdQFyRwHiKwH0iQB42wDC1f/zhACtOv9NMAB4uf6S5/+iX/6asP/+Lf6PlP9eIf7VjP8aO/6UmP+0ef6Vv/8K0v4Q/P8AOv98OQA3p/+HfwCiEAAGywBYcQAcDwEMxAA5SgFFCAFNgQGeMwForAGrRwHHwwG1UgEizQEfWgHyyQFuVwHzvQEjUwF3sAEdVQEIogHVXQExjwFSbAFAgwEJgAFngAE5nAFzeQFVxAH3cQHX7QFRYQE7DgJpRwHxIwJ2JwF2JwLd/wDAFwKHxgDo6QHIhQAOkgGAOACFHAGJ3f+AigDwfP9k4f8OFf/AJf8WnP43Xv4AHP4Yj/3Rmv1BxPwnIf0hAfzWsPy1UvvKU/zzxvp+DfwMYvrb4vsfKPo01vtoJvpe4Ps+Ufpi+Psxn/r3I/x0DPukYPxjlfsJo/yLJvxW6vybvvySPP2AVv2dl/2A5f1O8P3oZ/7oQ/751P7Glf6XLP+P7P5oeP8ZRP+qvf/Wkv+yBQDb3P8kTAD3JQCglQD7dAAE7wBswwCyVwFgDgHewQEqUwGdMwKvkgEerwIYxQG7KgO57wFknANTEQK5AAS6KgJvRgS/OQISaQS7SQKnZgThWgI6RQRQZgIqBQQaXAIOogNGRQKFIQMAIAKokQIK5AH+7QFGkwE5OgGNNQFIfwBt1wD/0v+NfQAZPP8/LwCUvf496v8fXf60uP+6K/7xoP9aH/41nv+lNP7Eqf8RbP4IwP9auP5q7v/3GP/4KADzhv8vaAAy7//fogAeSQDx2wCWoABfDgHq6AAdNwFEFwG5TQHnMAGFYAGjQAE6cAF/TAF9dQF9TQExeQFVTAFpfgFRVwFfhgGccAHvkQFQiQFamgHrqgHhnQEa2AEFmAGfAQJYjAGwJgLUeQHtRgLgYAE9VAJGQAGdSQLMGQHcIAK95AAD4wEtpwBmhwEMZQB9DwEtCgDwgADpnP8l2P/OJP+RE/9Wn/5pRP6xHf6Xc/0rpf0FpvxFLP266PugxPyqQ/uEdPxfwvoGOvxsafoJE/xKRPpQ+/tDQ/qV9PvSY/q+BvwNq/rPLPwPFPugVPzhlftbjvxRI/zO2vyLsvz0Lf13Qf1Jgv1rwf270v1FN/71I/5upf5BgP4qDf8V4P6haP/IO/8Yvf+Kkv/8FABZ7v+LbwD4SwC3zgDTmgBgNAEf5QD3mAGHLAH1AQJJaAHsbgLHnQHD2wJUzAGtRgNv9AFqqwPiHQJK/ANQSQIxNQQucAIpWAQhjwKXYQSEoQLQRwTBmALyDARHfwKTrgNaVgJaLAOpFwJGkAIGxAEA3gGbZAG5HAG4AwEQXwASpwDUrf+xTgC6Ff/uAABZnP6Mw/8xR/57oP9pFv5Hkf9fEv7Nlf+AL/7Br/+5Zv6z3/8mtP6DFgDSEv8gUAAseP8ThgDK1P9NuADTIgCD4gC9ZwAzBgG9ogAsGwHKywAlLAEN6QDBPQG0CAGiSwELJAGOVwEEOwH4aAEyUgGKdQHoaAE3gAF/hQEejAH8pAEslgGjxwFFkwFv7gF4jwHVEQJ1igEyNgLwfgEJVgI+aAGyYAIgRwHlUwIkGwGHMgIV5wC09gHiowBNoQFoTwCFKgF65P9glABYdf995v9O/f48Jv+pff7xVP6L/f0Lfv1Uh/2OsvyBFv1Y+/tBs/zVXPvuYfyc4PqDIfxjifqt9/swYvoC6/vfZ/qh6vujh/pK+/uQx/rmIPwzL/uYWPyXrfvCmPwtL/zG4fwGtfyHMf3IPf11hv2uwP3R5v2OOf5+SP68qP5Xpv5oEv85Bf/Uc//cZ/+pzv/Zxv9lIgB3FwC3cQBiXgBExgDeogALHQHJ5ABsewEpHwFG5QEJUgEvVwJHigHYzAJVzAEqRAOZBQIdsgO1OALACgTZcgKRTAQDpwJVbgT5xwIObgQM0QI3SwT+wQIR/AM+ngKhigPOZQJzAAO0EwLOXQLzrAHApAGbPQEh6QAbzQAaPQAkYQBKpP86/f/+G//zsf8Oqv7lgv+YW/6PaP+JN/6BbP//Nf7IhP/aTv5Qqv/Cff5D2v+Gw/7OFQCUE/+tTgBzaf9yhAB0vP8GuAAADgCS4gDPWAAWBwFqnAB4JwGu0QB+QQG+/wCqWQF4IgECeQEwNQFbmAGyPAFprwGEQAGcxAEGRAEd2AHiTQGq7AFDZgEy8QFnjAFn6AGktQFu3AHn4wFazwHHDwJDsAGnNAKlfwGJSQK6TAG/RAJVFgFYKwJb2AA1+AGYjAAQnwGJLAAPIgFsxv8GhgC8V/960f+n3P4ACP+tUf56Nv78yP00Z/1LRv3Nn/xMyfzo7/uXUPz+Y/vf7fsc9/qpq/vyrvp5fPtIjvqXY/tGmvoWcft/yvo/mPtFGvtz1ftJfvvBKPxV8fsRjfxfcfyC/Pxg9vyCbf2Bef2T3f2r9P1eS/7DZ/7lsv6m1v6+Gv9wOf/3ev+Lj/8N0f8d3P/pHQAeJQBXagC6ZQAbsgARrgDu8QCMBwFOMgEccAHlcQF04AGhrAFRVgJc3gHizgJyFALyQAPpSwLMoAMaeAJf7wNNlwJUKgTdoQI9TQSZlwKYTASUewI4JwTMTAKp3gMxDAJucgM1uwE05wL/WgGHSAL77QBqnQFfhQDA7gDpJwC9RgB61f8Jrf9sjv8wJv8uXf9ivP7MRP9yeP6hPv+YVP7SRP94Tv4gWv9fZ/5yif9jlv5vyv+v1/7oEQDYJv8qWABHff9UoADA1///6gA5MQBAMQExhgDdcgEYywASrAEW9QA03wFFCwFDEgK9FQGjOwKxGAGuUALxEgH2WALYBgGgVALZBwF7QwKLGgF6KwI4NAGCDgLvVAFq8AE9gwH21AHgtwFZtAH66QFXigGaDQKVWgELIAIXLAHVJQLy8AAADwLlpQCJzwEgTAADcQEc4v9M9gCJZv+DVAAn4f4Clv+qU/5vzP7cwf3L/P1HN/1vOP26ufwGhfyoS/wX5Ptq7PtGZfuRpPubDvuZfvu31/ptefuNxPovi/u21vpKsvvTBfsr7/s8TPvbQPw/qPuwo/wjFPzbC/1Nj/xobf19EP3W0f2Wjf1lPf4sC/6Bqv4Ihv6XDv/x7f7qbf/PRf9W0P8WnP89LQAJ6//yegAtMQAGwgAbfgC7AwEJ0gDUOAH0LAG1aAGjjQG4lQGG8gF9uwG1WQLk3wFowgIABAKUJwM6HQIWgwPFMAKr1APlOwKnGwRcNQJURwTNHwJqTQRSBAK8LwSr2gGz6QPfmAH1eAP9UAGM5wJaBgFbRAJAsQBBlwEeWgBs5QC0CQBhNAAcvv/Uk/8Ugf8NGP9ZVv+wuf7UNv84d/7tMP9AWv6STf/yX/6WdP9+gf4Uqf/9vf4a8v9ACP9iRAAMYf/6kwAUwv844QCgGgBzKwG2YgBkdAGJoACpuQF0zgD08QEK5wAxGAI06wABMwKS6wCyPgIg8QCuNAJp+wBkHwLQBQEZEQKSFgGM+gFkMgGg4gG+WgHX0AFQgQElwQFMpgEerwHF0QHvkwHR+QHIagFhFAKEOgFQIQKmAwErGQIRtACA9wHHTwCztQGN5P9aTAF7av+AwwCf5P7VIgA+Yf7naP+T6f0to/6RcP0a5P3l/vyXMP2VovzMh/wWWfya8ftKJPzydfsPAvwMGfv06/uG2Pqs7fuuu/p/CvyRwfqEMPzf6vpxYvygNfs/pPzHlfsP7fzVBvx6Qf0yh/xtof38C/3zBv7Tjf0Wd/6YBf6C7f57fP54WP945f7Jvv/GPP+eHgCvjv83agDY3/9ypADILQAL0wD4egBs+QBVxwDKHQFhFQFUQQEuaAFLYgEIzgENgwFzQgJKpwGtuQKUyAGTKwON3wFmmgN18wHGAgSHCAKGTgTACwIHcQSNAALyZwRs6gFzNATavQEg1wNEgQGZVAOVPAGZuQKP6wD2DwJvlwCNWwG4RwDVpgBi+/8RBQC/v/8kfP86mP+fC//Igv9OuP6Wgv/lgf6xmf8ubv4Xxf+0ff5B///xqP5NPgC54P5ogQBQJf9MyADGcf+iCwHuu/9fRwH9/f9AgAEoOwDkswEFcQDq1wG1lgBx7QFEuACd9wEP2wBP8wHb+QB25wFJFAGJ2AGrKgFtywHoQgHWwAGAWgGIugHWcwEntAGyigFDqgFhqAG3lgGzzwG7dwEH9wEOUAENHAItGgFBOAIa2QCVRQL/iwBKOgIzLwBpDALzyv+rvwFsZf9FVAEX/v42zQD0k/5gKgDcMf6GdP8j2P3Ltf52e/3g9v3GJf0BOf2c5fwqf/z9sPwL1vvje/zyS/tGWPx64/qYRfyXoPrGOfzQifqiO/wAn/p+VfyF2fr3hvwiMfusyfxYoPueHP31H/z2ev0ep/wJ5v2JLv0DWP7fr/3Kxv5aKv4SMP/Alf6aif+c9f4FzP+rTP/d9//dmP9dGQAT3/+RPAAQJQBuWgCObQC3dgDOvwDumAB1HgEzwwDljwHT6wBCDQJpHgHTlALYUwGOHgO8hgHDoAPzuwGRBgTh5gEfTwRB/gFmdgQsBALoawR9/gHAOgRZ3QEd7QMqpwEEfQPhawEp7wKYKwFIVwLp4gDhtgFnmQCuEQGTWQAzcABdKQCU1v81CABnT/9W+f++2/42+f9ZhP7zBgAETv68IAAJOf5IRADgP/5sbQDjX/4WmgB2lf7RxwDZ2f5u+ABjKv8FJAFff//5TQFA1v9kcAESKgC4jAHidgAapgEfvQCBuwFb9ABHxAEbGwGiwQGyMwHexAFiQQEhyQGcRgF+xwFgSAF+vAGGUQF6rAFlaQHgmQFRiwH0ewH4tAFwSwEq5gHYFwFzHAIp7QBtRQK4vACUWwIsgADYXwLrPwAgSgI3AgAZFwK+w/9ywQEuev/GTAG8Lf++uwBA4v5TEAB/lP67Tf/FPP4Ifv4g3/3Nqf3lhv020/wONf1DDPyH6fz2Zfvkpfxq5fqldPyDkfpsW/zCavpRU/y3c/plX/wBp/pHi/yk+frjz/xjYvsFIP213/vxdv1CbvxH2P1N+/yOPP6RgP3Olv5z/f0H5P42bf4qKf+Iz/6XYv+oJf+XjP/Wcf9jq/9HvP8ozv9bDQCY+v8vZQBYKADGvwCwUwDnJQFVhADdmgGEvABAGQId8QA9mQJEIQEjFgNbUgEghAOcgAGL3gPWpgHrIAQ/wAFwQwT3xgG1TQSDwQG8QARUsgFWEwTqlgEmzANicgFDbgOkTQHF8ALnIgF0WAIP8QB/swFFwQAuAgE/mwCCSgA/dQDsm//BVQAABP+JQgBtif6ZNQD4K/6iMQDN8/0uNgDA5v3JQABS//21UgA4Of70cgA8if7UmgCS7P5QxgBmW/8f9ABgxv/lIgE+LQDnSwG8iACibgGyygDQjwE98wCkqgEpEAEBtQFdHwHItAEUIAHOrwHvHwFypQFOIwFxlQHWLAEIgAGxQgGkYwHtYwEgQQEWlAHkFgEtygGH6AAlAAJixQBFLQILowBpSwIufgDJVwJGWwBRUQKWNABNLQKuAgC16AHWxv8qiQGxgv/yDAHOOf9RbADx5v5orv/Siv7B2/6jLP5eAf4M0P2zJP1sef2+TfwwKv2YlvtF5fzPCPuhufwZo/rsofxYafq9k/wnXPrjmPzRePoKt/yVu/r04/wsFvspG/1Wh/v6Y/04C/ytsf0ukvzSA/6wFP2sUP5Dl/0pl/5MEf7d2/42fP71Fv8h4P4bU/+4PP/IlP9XlP9x1P9z7/9yDQD/SgCFQwDHpwAydQD6CgFYogDOcAEkzgDK3QHm7gCfUALgDgFKwALAMwHtIQPaUgEXewNIbwE1ygOPjAF+CAQjowEIOQREsQE5UgTluAHUUAQJtQFwMQTMsAG85wMsnAEXdAPBdwHM3gI9UgG7MgIaJwHydAHo8wB4sQC/vwCg8/92kQCgSP8HaQCIuf7vTQBUTf6pNwArC/6+LgD49P2zNgCVCv7XSgCfQP4gbABsjv55mAC68f6czQAMXP/X/ADMxP8VHgGSJwD3PAFzegAXWgG+uwACbQGa6gDHegE9AwEeiAHPCwGTiQH8EQGEhgEMFwGTfgEQGQEpaAFyIgFDUQEZOQEXPAFAXQH5HAFFiwF/+gB9vgH/2wDW9QG3uQDsKQJUmAAITwJidwAdYQIGVgAkYQJtNABkTAJxBwArGgKazP/+xgH+iv/oUgFHTf97vQDWBv/YCgB6uP4RQ/8eaP5Ha/53FP7Tk/2oxP2Pzvy1dv0hH/y9Mf11h/ur+/wUDvtU1vyotvoOwPwWhvoltfwigPrZvPwKnPph0vws1voR9/zHL/v1KP1On/vzaP0rHvzcrf3Zo/xF9/3nJP1TQf5fpv0Piv7+Jv5X1P7wnv4jG/9TBf8RYv+xYP/6pf/Atv/N4f95BQCaEAA5UQC4OQAjoADVXQBW+ADxcwA2VgEsjABhvAH3qwC9KQJS0gAflQIP/gAMBQM/KwHEcwMPVwFd1AMChgFgIQQBtgGfVgRa0AEQaQRE3gETVAQp5wEzEgTe2gFyowN5vwHMFQMtmwGFdAJDbwHjvAEaPQFI/ABoBgEGRwCXzQDpov+JoAAKFf/qgAClqP71ZgDgYv7KWAAuQv5nYQB+Rv7LeQDBaf4jlwBxnv6EuQAq5P5j2QBiN/9s9QAukP9iEgGu5/9jLAGGNgDzPQH+eABRUQFnsACCZgFZ3gCFcQHM/QBRdgHnCwHrfQHVFgGhewECIgGEbAH1LAHIWAFIPQExQQHuVwFVIAHkfAGO/wBIqgFM4ABb0gFcvgBh+wFLngDvJALXfwAPRgKxYAAtVQLkPQBmTALoGgAjKAJT7f9K7AGfuf8dkwE0hP+xFQF1R/+LdwDTDP+Mxf8mzv6FAf9afv5GPP5bLf4oeP1O4P37vvwejv2NHfyQQv14j/u6Df2xHvtp4vwJ1fodxfzvsfqxvfz4r/pzyPz10/rY4vxyGvtiC/2Jd/uVQ/115/tDgP1SZPxbvv3Q6PxZB/4xbP22WP7S6/00pv4caP6+7f6O1/6eL//wMP/Rbf9Rd//6pv80uP95z/+W/f+R7v/kRgC+DwBPmQAHMwBE+wAMVwDtZwH/fwAv2AHyrAAgTwIG3AD2xwJKDwHbOANeQAFLnwMzZgF18gMejAHbKQSEsAEDRQSMzAFePgQ91QFgDASv1AEvswNwyQEVPAMAsQGrqgLyigG/CQKsWwEmYQFuKgFsuABs+gBdHADkyACvkf9ImABrGv9CcgAYwf7UXwDFhv44XQA4Z/62ZgDtZP6ReQAuef5HlQBQov5oswC/4f531QBfMf+i+QBkiv8wGgHq4/8FOAGQLwBQUgEDbwDOZgE6qABocQFt0gDUcwG65wBtbwGq8wBuawFcAwE7ZgHNEwHeVgF9IgF/PwFiOQG0IgFEYgHjBwH3jAGi6gCytAEHygAT4wHKrQDaDQI1lAA3MgJAcgB+SgLFRgDYSwKfGwDuOAL79P+lDgIGzP/4xgGlnv+wXgFka/+h2gA/Nv8yPAD5/P6kjP+zuP7J0v7cZP7EE/5WEP5zWf1ywv14rfzSdf1OE/zRMP3GkPtr/vyeJvvI3vy92/rmzvyHufoe0Pw6wPoJ4/ze7PrnCf3sOvt9PP1YofvneP3vG/x4wP2EoPzjCP55IP28U/7EnP09nf57Dv5v4P5Hdv68IP/zzf6SXv9uE/8Wkf+PWP/zs/+vpf+tz/8R9v9Z6/8hTAD5CgB2tQCHJgB3KgGbQQDKowGoaAC/GwLrkQCBjwKmvAB9AANY7gCjbAPZIgESyAOwUwERCgRWgQErLgTjpgFTNAR8wgG2FgTe0wHT1AO60gEaeQOmwQHbCAPNpAFShQJEfQFb8AGJTAFYUQFoFgG6sQBe5AAAHABDvABRl//BnwCRIv9SkQBdyf5+kwCvjv4HogCMc/5VtwANef4y0QD/lP6+7gD8yP7SDAELD//bJgFaW/8UQAGLq/81VwG99P/sagHTNABWeQEtagDfhQG9lgDFiQHctQCShgERzQDvggE/5ADodQEf+QA7XQEEEwEbOgH2LQFEFAGxSAEd6wDRbAGZvgDEkQGPlAA2rgFEZQBhyQGeOgC25wELGQDQ/wHn+f/sDgJK2/+CDQIdxf99+gFJu//J0wHfqf+KjwE0jP/HKwEOZf+vrgCxMf/NGQD67/7Ja//ypf45s/4HVv7S8v1hBf7PNv1HvP0qi/yRd/2o8vsnO/2FefsOGP1RJPulCf3O+/ppCP2a+Po3Gf3aGvuRNv0qW/tbXf34sftjlf2xFPzkz/2SgPyXBv4h8vzkQ/5JXf2Rh/4WwP3nw/5nG/78+v6IcP7iLf+zwv5EWP9ZEf9AdP9fY/8jiP8mvf+5mP+XHAD7pv/afgCMs//X5wDJwP9xUwEg1/85uQHd+//kFwKBJwBDegJpWQDN3QLGmQAmNQP54AB7fwNGJQEvuwPIaQFA4AMfpAGd5gPPywEu0wMT5wFdpANT7AGRWAMW2AHm8gJ9ugHPcQLklgFZ3wExagGgRQEcPQFIrQDOHAFuHgAjBgFVn/8g/ABROv+R/AAm7v7ZAAHbuv4YCgESpf7+FAF4p/4WGgFSxf6HIAEx+f5bLgEaOf89OQEZev83QQFru/9PTAEe9/8RVQHoLgCpXwFSYgAgaAG8jABBawEwqwDaZwGRxwCVYAHy4ACjRQEd8gBDGwFT/wDb6gDNDAGmtQDAHgHffQAqMgHBTAC9RgFcIQCCXwGN///CfQEt7f+roQFc5f9OxAGd5P/X4AFE7/8Z8QFg+/+v6AEu/v+8xQEW9f9UggGk3/+hHgHFsf8gmwBXev+z/P8UO/8MSf+p7P51jv4Cmf6U2f1iTP5gKv2TA/5AjvzWxP1UEvz6lv1KtPsJev3zc/v1Yv2LXvsRW/2+aPuCXf0ZgvsrZv2ysfvDef1v/Pv7m/3JU/wTxP0psPwd8f34Cf2lIv5hY/0MWf5Hvf04kf4mGv6IxP6EdP6A7/51zP6MFP8mJ//oLf8PhP+QPf9H4f86S/9RQQBaVv9cnQD8Xv9e8wDGdv+USwElmv+cqAGqxP8rCALyAQD+ZgL+UQDmxgJIqQBnIANGAwEubwNHWAGnsgPeoQGD1wOe3QGs4gM6AgKH1ANCEQLIpQPHFQJnVAMKBALi6QJR4QE7awIEtQGV3gFVjAHpSQE5ZgGBtADCSAEqKABUNAGvq/9MIwHPO/+PFQEf4/6uDQF/qv4CBwGulf5DAQHym/4F/QCyvv5S/QCb8v4k+ABKM//v9gCOf/+i+gC8yv/kBAEzDQCoDwHwRQDCGAFBdwBwIgEKmwAnJQG1sAA+FwFMuwBe/ABEuwDd3QB0vgA/uQDNwwBJjQDXzQCzZAAD3gDSRADP+QC0KwDAIQHnFgAVWgHoDABhlwHXDgCFzQFOGQBF/wHmIwD0HQLMKwBWGwIWLgD+AAL3KADewwEmFgBfXgGD9f+H2gAqzv8gRwASnP9Ypf9qYP/0+v7+H/8kT/6p2f5fp/1rkf6CC/3BT/4ThPw4Fv45EfxN3v0Htvvlq/3nefvBgv3oWfuMY/2dVfsKUv0vbPtUU/1vnPt+Z/3b4PvIiP06OPxbu/2imPyC+P2p/vwOOP4Mav3Hcf5n2P3Cpv5cRf5K1P4srP6f7/6uEv/Y9/5xdP9B+P6Ozv9k+P7jIACc9/6rbADk//7ltQAOH//iCQFpT/9YagH4kv/zzQHJ5v+GMQJVRgDUlwKIsACg/QKmFgFqWgPxawHAowPNrwHU3gPS5gFDBAQNBAL5BwR/EQIs6gPVEgJ+rgPp/QGCUQNL3QGS2gL9vAHkTwILqQFztAFclgEhFgFciAHDdgA9gAFK2P8ndQHjTP+CaQGE4v5/VQF9l/67OgHjbf7vIAE7bP7EAgFyj/4L5AAMyv5CzABRD/9ZvgCaXf8kuwCerf+7wgDT+P+VzAB8NwDY2gD8ZgBZ7wC9igBJ+wCAoABo7QBopwAP2QAeqQBNxAAHsABWpQC8vABqfABM0ACyVAA57QBFNADhFgEqFQDPSgGkAAAefwES+P8hrwH8/v+x3QEmDwC2AQItHwCVDwKkLwDXBwI5QACF6gEiSACYtQF8PwCCZgHhMABDAQEpGAA9jwD77v9mDAAMtv9we/9/dv9G3/48LP/SO/7w4P6Amv3ek/6w/fzMS/6wZfzmCf5Q3vvhzv2/evsvm/24N/vcc/2lFfv1Yv1XF/vrZ/0XPPsUfP2OffsVn/0p2vv/yf3ySPwo/f2pufyJLv76Mf3jU/6Orf0Lcv53If7ciP5cjP7hkP4v6/6Vjv77Pv9zi/7Ikv/2kv534/88pP70KwAaw/5+fgBK+/6+2gCJSf+cNgFwnP/mlwHE8f9q+gH6UwCWWwKzrwCmvwIpAQE/HgPVRwERagOEgAEpqQMerAHQ1gPNygFk6gMl3AGI4AM+4wEntgMu5gHRbAMp5QH7CQNT6AFxlwLn6gGYDwL/5gGbdAFK4gFb1QA01QEtNwBEuAE9pP/rjgFaLP87YgGG0v5tMwFAl/5lAwGch/7e2gCkmf4zwQCMuP4eswAs6v6argAPMf8EugCfe/+ZzADNvv+P4ABp/v9X9QAsOAAtAwFmaACSAgH4kQCG8gA8rADF1gCrvQC+sQB+0QB3hwBf6wDAWgDAAQFFMwA4GAGlGACPMwF+BQCwUAE6+f/CawG/9v/biQHcBAAVqQGrGgDtwwHDLACa1AGZQgA71wEKVQDOzQGGWADosQHSVQCzgQEKSQCPPgG7LADK4ADBAwCIbgBV0v+b6v/Akv9PVf+aTv88tP6fCf/KCf4qvf7iYf2odP4vxvwmNv6zP/zI+P1i0/vHv/1BhPs9mv3SWPsDhv1RUfsxg/08Zvu7jv2+lfvJpP3v2vtBw/3tLfx75/29i/ynBv618vxiHv6mXv1BN/6oyv1hSv5SOf5CVf5Hnf5IXP7N/v7iaf6CXP/Ig/5stv84pP6PDADY0P4lXgCVDf+/sADQV/+bAQFcn/9dTAEo5f/nlgHxMQCD5AHQfQD1NQKnxACyhwKgAgGl2AKCPAHCIwPTdAHBYwPBpgHTkgOOzgGppgNt7QE8oQOrDwIugAPoKgJ8QgNUOAJh5QK5PwLTbALaOgKP3QGnJAIKPQF1/gHSmQAvygHTBgA5kAHdiP/OVgHLI/98HwHs4P616gBUvP6vxAABuf4XsgCb0v6XpwBo+/5hqACTLP8LuACUbf9eyQDvs/882ADn7/9m3gBVIQCP2ADGTwA8ywBTdgA8tgCpjQDxnQAXngAKgwCYsQCZZADSwgDLSQAc1gCoNABb6gCLJgBn/wCOHQDvHQGBHADcOQExIQCuUQFtLQDoaQEaOwB6hQGMRwArnAFOWwAcqgHrawCkqgHpdgClmQFMdwAdeQGKaQBKRwGtVgB/AQHROQA2rADOEwAOQQA24P/Awf/4pP+wOP/DYv9Up/7cGf+7Dv4Xyf7Qd/3mdv6e7vwdLP6bcvyL6P2rDPwsrv3dxvs3i/2qnPuqc/2bjPvHZf0onPufZv3xwPvvdf3U+/vviP1cUPyKmf0+uPzIqv1hLP3Mw/0gpv064P01Hv78+v0QjP7CFf677/6NO/5pR/9zYv47l/9Zif6y3f+5tv58GwBR7v5XVgCYLP86lQAcbf8/1ADfrP9YEgEx8P/1XgHBPAC7ugENiwCBGwKr1gAIggJUIwG76QIccQHNRANstQHniAO+7gFotAP7IgJawgMvTAIKrgOdbQKheQNaewKXIQNjeQK7rQLUZgKUIgJLRAJkiQEzFAJ58QAW3gGIZADVogGC5/+VZgEagf8aMgFqM//YAQFHBP8E3gAD8P6qyAB+7P5wtgDs+f75qwB7Ff/rpgCPQP/GowDZc//FmwACpf/2kQAL1P9MiwCjBgA0hgB+MwBYeAAcXgBlbwCphADmaQDjpgCJYQAnyABSWAD+4wBvVQAL9wDFUgCPBQGrTgBUEgG6TgAWGwExTQAaJQE1TABIMAFeUgAXPAFrXABYTQGXagBtXgFqdQCfbQFshQD5egH/jwA/fAGDjwBjbQH/iQAsSwGjfwDEEAHQaACNugDPQAD5UABBCQCSz/+fwv+PNP90bf/fj/4qFv/v5/2Huf63Q/2dXv6srvx/Cv7OMvzbwv3y0Ptbi/17jvtgZf3GcfsyUv3Jc/upTP0ukftNUv31yfs0X/3oHPxJbf0NhPyCgP1g9fwDm/2Ta/3Nuf1o3P1f1v26Rv4y9P2wpv4wGP7AAf9yQv72U/9Lbv6Dnf9Nnf6t3/+0zf4CHwC6Bv9RWgC6Rf/HlgAWh//53ACe0f8CLgH3IQChhwHBdgBh6gH9ywC0UQJWHAGZswKrZQENDQMDqgFrXANZ5AGclQOSEgLWsgNlOAK4swN/VAK6lQPIYQKiWQOvXgKY/gKTTwLNigIMNwKvBgIpEgJ9egGZ5AFp8QDEtAE9bwDgfQER9/+SQAHekv8MDgE4RP9b4wCMCP8dvADR4v6dmgCE1v7lgwCC4P4bbgAf+/4AXQC2Iv+ZVQDzWP9NUwAMm//RWQDg3f9UZAA1IAC0cgCdXQCHfwDIkAB/igA7vQAdkgDU3QC+iwCt8gATgwAp/gAZfQDHAQGWcAAS/wBBXwCQ+gD1UQDt+ACCTwAc/gDlVACPCgHzXgAKHgExbgAgPQFjgQC3ZAEMlwClhAGhogCdmAH6rQAUnQGLswDzigGRpgD7XAHMiwANFQG7ZADosgA2LADQNwAT5P+qpP8gj/8LA//bMv+yXv6o0v7Iuf2Tdf5XHv1kH/4zmvyn1v22LPykov071/thgf2+n/swaP35iPs6XP2IkPuSXf1KsfujYv256/tsaP1+Ovykc/3Tmfzwiv0gBP0sq/0xav0xyv3zz/0g7P1BNv79Ev4wmf63Pf6q8P6lbP7lP/8hof4LjP+n1P5U0//dDf9pEwDgTv93TwC1j//8kAD20P9C3gA2FwAoMAHiYwAMiQHyqwCt6wGU8ACXVQJVMAG4tgLuaQFDDwPTngGmWwNWzgG7kQNc9wG8rwNPGgKargNgOAJKkQMcSgKFWwPRTALrCAOkQwITmQLpJwKyHAI8+wFpmgHRxwFSCwG/kQFDfgDVVwEqAAAdJAGqlP9i8wCLPv+nwQAtAf+omABL3f5rfwDd1P6AawDV5f59XQACCf8sXACtOf+sYQBle/8jbQDqwf/CggBO//9inQDsMACZrgDNYADQtgClhAAQtABVmACfowBzowDljwA8pwDqeQBOqQC0YACFqABETgBrqADQRADrrgAqQACgwQDZQQAe3wAFUADoCgGdXQA+QQGvaQBhcAFPfgD4lAFojwAQsAHClgBhuAH3kwCFrAF/hgB1igFgbABUVQEDRQBeCgFfEQCjpQAI0P8QKQAdhv+2nP+BNv8zBv+M6P4Ga/5GnP430/0bVP7qRv3aG/4GyPyn8/24WvxPz/3aAvyZr/3ixPtdnv0cpvtsj/38pvszgP13xvuoeP2AAPzTe/1cTvwKiv1Kpvwfov3BCP1Rxv0hc/257f2d2/3EGP74Pv7UR/5Gmv5JeP717P7dpP4/Nf+E1P43c/+FCv8MqP9RP//I4P8McP/XHgBoof+6YQAE1/8/sADPDwAdDwFWRQCzegFOewDm6gGctADyWgLn7wBUyQLiLwF8LANscgHIfQN2rgFouAOR4AGM1QPHEgLV1QN1NgItuANYRQLrcwMlRgKsDgM8LwLdlAKxBgL7CALy2AG3cgENqQEd4QC1dwHsVwAgSwFc4P8rIwE9g/+++wCGPf8t3QCcDf9exgDP+f5ttQDj/v7NrgCGFv+3rwCLOf+VswCnaP+RvQAkmf+1yABpyP9lzAAc8v/DzQD3FAAEygBJMgB4tgDuTQBPmABsXwCCgACDaADQaAB0cABZTwCIeACxQAA3ggDIPQD2kQALPABapwBXPQBAxAAfRACJ6wA2TAAGFgFTVwBhPgEYYgALZgHCaAAThgGoaADJnQEGZAAcrgHzWQCUrQHFRwAEmQFGMQCYbgE1EwCEJQHa5v9mvADDsv8GPgDGef86r/8LO//KD/+H/v5MbP7Mx/6Myv1RlP5/M/10Z/5Iqvy7Of5sOvwWBf5X6fv80v3ft/tiqv0FqPsciP0auPv0cv2L4/t3cv25J/xlgv1/ffwfof0+2vzCwf1VPP1K5P3OpP2UDf7aBP7ONP43V/6lWf5Wn/78ev4X3/7Jm/71F/+Gu/4fS//Z2v6LgP9wAP/Owf/oKf8QDgDoWP9nYAA0jv9lvABzyf9sKQEWCwB2owGWWgAaHgKOtABpkwK8CQGGAgPmXAFNZQPZqQGKsANr6wEv4QOfHgK09QNnPwJq5wO0TgKntAMwTgI9XAPgOgJh6wKqGwLiaAKQ+wFg3QGk2gHYTQEjtAFYxADXjgGaRwCrbAEh2f8JTAG6e/81KQFvM/+XAQGeB/874gAB8/7mzAD97/4tuABGAP8tpgCKHf85mwCLR/8wkgDKdf8riQBRo/9zfgA+0f9ZcQAI/v/gZADmIADkWADeOQBZSwDzTgBYPgDJXAD+NwD0ZQAOMgCUcADMKgD+egALKABAhwCfJgA9nABKJgASuwBKLAAz4ADUOQCbCAH7SACqNQE0VwBqaQFjawDVmQFKewCAwAGZhgD31wGWkQCc2QG7kwAgvQH5hQBefgGSbwA6IwGZSQAiqwBrFAAmHQCw2v/qfv8om/8z2v7+U/9JNP7QC/8Dl/2fwf60Cf1vdf5hjvybLf7ILPyO6/3r7Pt0tP26yftCj/3BwvsAef373PuZbv3ODfyrdv1ST/wmi/3spPweov0GBf0Puf0uY/1H0f3ivP3p6P2nEP64AP4hX/5mFv4Pqf67Kf446f4zQv69JP8JZv77Yv+9jf6iov9Guv7o5f/n+P4TNQABQv85kgDWkv/V+QCj6v8sawEIRQBL4QGcnwC3WAJJ/ADhzQKPVQE3OgPYpwGvkQNj8QEezgOLKAKs7QPqUQKr7QNhbQI6xwMqdwKkfwMvdwJQIAOragLAqwIOWAKOLQKrQQLHqgFTIgINJAEy9gGnpADNyAE3LABblAF0vv/fUwGNZf/REgFbI/8J1AAX9v7RoQAF4f5degCc4/4TWgCw9f4JRABYFf/2NwBSPv9lMQC0a/+zLgCSmv8FLgCrwv9rKwBe5/8HKwDaAwADKADAGwD7IgCXMQA4HQCZQADDGACXSgDLDwBTWgDgAgCJbgBj+v/OgACz/v/DmQBOCgBqvwB3HADL7AAiNwA2IAGdWgDcVwGQggAKkAHvqQC/vQEiywCZ2gEy5AAX4AHR7wBNzwG26QADpAFz1AC2WAEpsABG8gDFeQBTdwADNQCt6f/z6f9sTv/pl/8WsP65Q/8iEv4w7/5/ef1Cnv6G7/xTUf4NfPxpDv4uJfx0zv0/7vuvl/0A2Psidf0j4PvXX/36BPwhUf2vP/zDTP0qh/x5WP2D0Pwsav1rHf3mev2hbv0rjP3Yu/0IpP2iBP7CyP2wTf428/3VlP7QHf4/2f7kUP70Hf/9jP7wZf/RzP41tP8NC/8+DgBSUf9McQAXnv8c2gCu6v9kSQFONQDUwQEZhwCoOQLz2AAHrQI3KAE9FQNBeAGocAMXxAEDugPwCAIS5APgPgKG7AOSZAL42ANpfQJDrwOpjALTawObjQKvEgNvggIGqAJUaAJyLQJ1RAJQpgHeFQIZGQE41QFukgDqjQGgFQCpSgHEqv8FBwH2Vf+FxgBbF//olAAJ7/7pbwBD4v53VwBW6P4NSgBy+f47QgAMF/8rQwCAO//BSQCIXf9TTwDEfv/jTgC1oP+mRgAHwf8HQQD13P8KPAB09f9+MQBsDADDJABRHQAoHQBSLAAgGwDHQgCxGgClXQAHGgC/fACkIgB2ogC+MwBJ0QBNSADVCQHnZQCfQgFChwAXeAH2ogA3qAG1uACAzgG9xQCU4gGNwACg4QGisQAAyQHdmQBSlQEmdQC+RgEpSQAM3wDcFAAhYwBt2v8vz//4m/9MLv+fWv/3g/4NHP8m2v223v5HQ/1Fmv6qw/zvU/7lWPwbFP7LD/zW3P3o7PvHr/0P5ftyjv2j9Pvvdv3aGvw+bv2eS/xGbv2Xhfy6cv2nxPwggP3sCf0klP2eUP0GtP2+l/1c2/1O3/0A//0LKP4jKf7/dP4sWv7Ixv7uiv5tGf9mt/7mcP8E4/7/0P8LE/9mNgCURv/QnQBpgP+5EAFWv//YhgG9CADH+gFTWwAzbQKZsADD2gLHBwEsPgObWQHAkAP7pQGHygP65QFz8ANTGQJWAQTzPwKN8gPcVwIayAOFXwJ9hQPPWwKqIwNzTQIXrALHNAKYIwJUEAL1kAHm4wFR/wDXswEHfAAkgQHmBgDxSwFSov+zHgGCUv/Z/AAFGP/z5QAz8/5F0QDU4v61vgC94f7LsQDY7P6LpACnAP8WlwCVH/+DiADwQ/+7dQDhaP8fXgCEjv9zTQDktP9DPQCO1/94LwDh9f+YJwB/CwCFIQDaIACwGADWOADeEADpTwA1CwAOawBODgD5kABaGgD1vwA1LAB99ABLQgAvLgF3VgAPagGwaQBdowE1egDh2gGIgwBgBQJYhACJFALLggAnCgJ5fAAk6AFQbgBXqQHuWgCnSgFZQQCXzQBEIQC3OgBu9/+cmP8Bwv9X7v6miP8xRP6YRf+Cq/2t/P6XJP3hsP66sPxRZ/71V/y5Jf5mGfxF9P0N9/te0P1K6/tOtv0l8fvirf2OBPyLrP0aJ/znrv0jWfx1tv1ck/xFxv1z1/x72P2wIv396/0Sc/2mA/5Kxv3rGP6GHf7qLP4Be/7iQ/5Z1/58Wv44Nv9Sdf7UmP8Slf4j/P9qwf4gZgAo+/400wCeQf8gPwGalv9trwF78f/VHwKdTgB5igL1qwDV7QIBAgF9TAPfTQGpmwNgjwGk0wOEyAEc9QOA9gFP+wNMFwKT5QOoLgKLsQN9PwLkYQM2SAKt9wJjQQK8egLBLgKv8QFmFwLkYAEb+AGI1QCL0QFEUwCgpgGN3v+4eQF2ff8fUQE8L//lLAFA8P6rCAFByv7l6ACeu/7jygAEvf6wrACO0P48jwB98/61dQCEIP/8YAC3U//GTQA5g/+aQAALr//gNQCp1v+gKwAM9/95HABJDgBzCADSIQAU9v+wNACB5f+tSACP2f8qYgAB0f/rgQC30f+urgCA3/+95wD38v/7JgFDCgAmawEgIgDHrgHyOgAm6QFUUgDDFAKaawBmKgJzgwCbJQKSkQAhBAIUmABgyAE1lgB5cAHbjQAL/AAVegBKcwAuWQB+4/+YLACtTP899f9buP7ytP8CLf5Bb/8erf3sJP9INf1S3v520Pxonv7Tf/xRZP7iPfzaNv7KDfzmE/5t7/tC+/1g5/vs5f3T9/ut0/1+F/wkxv0fSvz9wf2GkvwDwv2g5vzgyf2SQv0U2P2yqP0W5f1QEP4H8v0Odf6BA/4Y1v7VGP4FNP+aM/5njf9cV/5s5P9QiP7TOwDbyf6vkwArF/+x7gBpZ/8iTQHFuf/wsQFLDwBjGwLLagAtgQLDxAAm5QK+EAFRQAN6WgF5iwOjogHBvQMR4QHm2APTEgLD1QMQPwL8sgOaYQJfeQMHegKwIgPBhQJVrgKsgALBKQJIbgIVnwHNUQJZDwFAKAKHgwBS9QH2CABdvwE/nv83iAGVQ/8uUQGw/P4FGQH8zP6j5gCStv6tugBMuf5QjwCnyv5AZAA16f5JRACaFP8RKgDpQv8wEgC+a/+k/f+Rlf+g7/8Kv/8/4P/L3v9RzP9i+v9ktf9NEAB2o/9LKABsl/+6RwBJk/+uagBdlv+ekQAan/9PwADDsP8e+gAe0P/jNgHI8f8ccAFZDwAFpAF/MwAF1QHxWgCH9gGUeAAvAQK4kQAp+QHfpgB94AGRtQAGsAG2uwC2aQFeuQCmEgGErQDSrQCXmAAAPACsdAAGv//XQgCWO/8ACQDptv5OxP/MMv54e/8isf3SMv8CNf106/45xvxcp/7aY/xQaP7ZEvy5L/592vvO//1YwPu01/1Xwvsttv3O3vtDnf02FvzUiv3zZfxmgP1Ayfzig/39Nf1gkf2vo/1Dov01EP5Ttv2Dd/7my/0I1f7v6v3FKf9hD/5oev+/Pv7Gxf9Ce/5mDwAov/6rWwCbC/9wrgAtYP/ECAEctf8BbgE2DwCn3QEaawBdUQJdwwByvAJBGQE9HgPhbAHGcQOPuQGUrgORAwLDzQMcQQLLzgNhcQJXtwOBmgJFhAOotgL6MAPHwQIuxQIHvALISQJeowIYxAFPeQLQOgFZRALwtgBxCwKyPADVzQGXzv8KkAH3b/9PUQHPH/9dFgHw4f7X2gDtvv7JoABMsP5lbQBosv6nPgBBw/7nGQC53v60+/9IAf+g3v/AKv8jyf+lVv+1u/83hP8vrP+Nsf9Ynf964P+Wk/+TCwDGjv+XNgDslP8sYQAOoP9yiwB4rf+CuQD1wP+w6QDs2v8bFwH++v8lRQFsGgAGcgFtNAAangEkTQAjwQENbABj2QEsjACt5gEAqAA05wEfvQD51gHrzQCfuQG/2wBXjgEe3gDmTwF20gBEAwHXvQBPogClnQAcLgA4awChqf/KKQArHf8H3P/gif5Siv/J8f2yNf+GXf2b4v5L2PzFkf4eYvxZRv4jAPw2Av6Ku/t9x/0imfvWlv2tm/uvcv0OvPvPXf2X9ftlUv1UQvw3U/1tofznXP1ECf0Rav0ocv0af/2K2/0XnP2dPf4RwP37mv5a5v0b8f6uD/7fPf/6Qv4Eif/te/6s1f9Bv/6VKwCkB/+qiQD+VP+47ADFqf9EVwHMAQC0ygFkWgAQQQKpsgDsrAIhCgHrCwOeYQE9WwNgswFOlwOI/AEEuQOCPAJXxgMicAKvugOFmwK3kgPdtwKbUAPJwQLI+QJKuALRjQIHoQI7FQIuewJBlwHeSgJHFAEjEwL9kACi1QFXFQAelQHUqP96UwFBSf/rDwF9+/5u0ACrxP4ZlwCdoP7iYgAgkf5yNgDllf6yEABNqv6h8P+7yf5i2P/O8v4zyv+WJf9lvv/WXf87tf9Zlv+gtf+dy/9PvP/FAAA9w/8WMgDjzf+3XwBn3f8LigCD7P8zsQA8/P/N2gChEADeAgHWIgC/KAGUMwDoTwGkRgA5eQHEWQBomwHTbgDDtwHIhgBjzAExnQCj1wGCtAAm3AHDzgBd1QFL5ABMwQE27gCUnAEr8AApYwEw4wB2EgEbxwAjpwBAnACfIgC+WwDpjv9gDAD07/5ss//ESP4mUf97p/1t7v67FP2NkP5xkvypOf5OKPwJ6/1Z2/uVqv0br/vdeP3UpPu8Vv1Yt/vqQP1/5fuFOf1VKfzbP/15e/yuTP1P1vwxXf1qNf3NdP3Lk/2jjv2Q8f1Gr/13R/7W1v08mv7LAP6e7P4PM/6OPf8Hbf42jf+Wq/5l5v8w8P7LRwB3Of+wrgCLif9rGgGT3P+8hgE3MAA69AHmgAAIWQKw1ADbsQIwJgHRAQPScgHBRQOsugF4ewOX+wGMogNDOAIFsAM+agIzogMbjQKJewNjpQIvOAM0sAJw4AIEqgKuegJylAK2BQIGcQLThQE3QAJTAAGLBQIRfgDywAF9AwCNeQGkk/8HMQGJMv+R6gBX5/4PpwAPs/6rZgAvkf6XLgBSg/4NAwAMiv5H5P8Ppf6Ozf9ozf4mwv9jAf+tvf9IOf90wP+6df+ryP9Msf920f++5v9v3P/MFwCH6f8xSAD++f+DdQCHBgCOlwDfDADDuACaEQDR2wATFQCy+gBWHgAJGwFQKgD+OwEhNwD2XAGHQwAPfQGrWQBmnwFZeQBdvwFXmAB63AFpuQBr7gEL3wCg8AGa+QAF3gGgAwFGtQGYAQECcwE08gDxDwHAzgCwlACXmAABBAA/UgATZv/dAABdwv4Wpf+fHv4tQ//MhP1f5P6k+/zGif54iPxhN/6XK/zT9P2j8vvXvP0p1/sDjv2B1vt4c/0Y8fs2Yf2QH/wgU/0VXvwGU/0KpPxZW/3M8PxqZf2aQf30c/3ylP1ojf1y6P2er/08Pv7t0/0jl/6O/v267/5RNf49TP+Tdf7oqv9gt/6nDgAU/P52dwDaRv/84ADslP/LRwFg5/+iqgHGOQDVBgKFigBWXQKD2ABUrwKjJAEC+QLmcAHqOgMkuAFObgPb+AFHjwNmNALumwMXZQIJjgPCigIFZQN4pwJyJAM9uAJDzgIotgJcZQIApQJl6wFmhAI/aQHPUALc4QAfEwJiWwABzAEG3P/1fgEDav91LQEWCf+/2QCywf4riwArj/7CRwAAc/6XEADecv6k4v/PiP4GxP+xqv4btf931/4Isf/cC/8gtv8aQf8uvf/Xd/9hx/8brP+80/9w3v+R3v9QDwDw4/9WOABk5//tXgDQ5v+sfwBL4v/AnwBZ3/9CwAAJ5P8E5gAU7v/eDgEMAwAvOAHjIgAQYwGTRwBHjwFucACYuwE1ngCO4QGGygBe/gFV9gDNCgJPGgFa/gGFLgGi3gHCLQEzpAGsHAHSSAFS/gAT2ADWzAC+WABBigCvy/9zPQBDN/9M5/9poP7wiv9pC/5QLv8whP0y2/60Df0tj/7dp/w9R/4EWvyDBP5TKfwwyv2cD/wLnP2jC/zxdP3eHfywV/2EQvxJP/1wdfyIL/2qsfwuMf2q+vxTO/19Tv1mTP3Eqv3aZ/3lB/4LkP0VZv4gvf2Tw/5S9v1GJP++Ov48hf9tgP4O5/8dxv7WRwDKD/9rpgB1Xf8MBAGYrf8xXwEi+/9QuAFqSQC/EQJglwBLaQLW5QDnvAKjNAGlDAMphQFYTwMQ1gGOfANqIgIBlwOMZwJ/mAPmoALvfwNYyQLpUAN44gK7CQOW6wK5rALj3QKEPAJstwLIvgG3fQK4OAEaOQK8sgAF6gHlLAAIkgGfsv/hNwFlR/+D5QD77/5HlwCNr/7RTQCVh/53FQDEdv4V7/93ef431v/EjP5Fxf9orP5Yvf+t1/5Uu/90Cf8lvP8KPf/Bvf8Acf83v//Xo/9FvP9g0f9RuP8O9/9fuP94GgCkuf9/QAC7uv8aaACrw/8sjwDm1P9KuABo8P9a5QB9EQAfFgF3OAAeRgG2YgBicgFZkgC0nAFgwwDJxQEE9QBS5gE+IAHK9QF+PAFG8QHcTQHL1wEAUwFBpQGVRQGmWgGxKAEW/wBx/gC5mABxxQCMJAAffABEov8lLgBFF/9f2/8Vi/6UgP8dAv6iKf96fv120/57Bv3lff5NovyhLf7jVvxS5f3vJPxyof2OCvwbaP1bB/ygPf1iHfyvGv3ESvy/BP0Sh/zW//yE0vxLCP3yKf20Gf2oh/2/Ov2j5f0paf1hRf7Pm/3Mpv7Y1/3UB/9zG/5IZv+nYP4rwP8Cpv6LHAC56/5QewBcL/9G1QDgdP8wLgFEv//3iAH/DACA5AFRXwD/PgIvtwCClwJWEwGf5wLdcgHyKgOR0AGCXgNXKQJ/ggNtfAL7kQOPwQJoiwNd6gKIbAMz/QInNQOZ/gIG6gJA6AKZigIxtgJlFgI5cwKTlgEfJQJoEAFkzwFIhgBrdwE5AQARHQF4iv/JyACRI/9hgADG1P5uPwAhn/7xCgBxgP774f9veP4yxP/zhf4Psf9kn/7lo/+nw/4tmv8j8v7Yk/+aJf/8kv8XWf89k/9ii/9Rlf/Lu/80m/806v+3pv8TFAAKtf+tPADxxP8hYwC+2v/gjABA9f+ouACNFwAo4gDpPADPBgEZZQDALQFEjgAeUwFwvACSeQFU6QBPnQFJFAFUtgHGNwF3wwGwUAHowwHcYgEzswH8aQGyjwE8XwEbXAH5RwF7FQHpHwH9vACC6gDXVgA6qgBN4P/MXgCJW/8ACQCpzf6Hsf/eOv5eU//arP158/4iL/0jlf60xPy0M/5tbvzq2f3CLvwij/2DBvysTf2X+/uIGf3pCPwr+fzXKvy66vzsYPyP7vwCp/zcAv2a+/y+Iv0lVv2JTv1Stv0ohv0/Gf7bxP1qgf44Af5t5f5/Pv6aSP+WfP7rrP8SuP4iDQA07/6OZwAPKf+DvQAWZv/CEQFVqv8lZAFV+P/NtgHBTACbCAL7qACpVAISEAH8ngKwdAES5gLZ0QHOIgPOJQL4TwOVbwIvbwMnpwL0egPSxwIwcAP2zQKnTQObvgLfEgNKnwL2vwJLcQJpVQKZNgLp2gGh9AE1UQH+sAGHwgAPaAEnNQAeHgFat//s2ABpUP/tlQCK/P7uVwBsv/5WIQCJmv5r7v8Ijf7Fw//Hkv4hpv/8pf7WkP8exv6Ng//n8P6qf//YH/+Qhf/cUv/Rkv/ihf8wp/9jt/+hvf+v6v/p1P/fGgCT7P/NSAAQBABndgDjGAAZpADOLACWzAAIQADb8ABEVABTFgGwaQD2OAFfgwD0WQHLnwDgdgEuvgCJjgEd3wDnogFrAAERsQEQGwHEtQHpLQFCrQHgNgEmmAGQMwG0cgF0IwE0PgFbBQGW9wBW2QAInACpogA2LQAXYABirf/nEwBuIv+Mv/+xk/5OY/8FB/6gA/+Tf/3iov53A/1oSP5Ynfyl9f1VT/wzq/1wGfxTcf0M+vsXSP3H8vs1LP2kBPyuI/2eL/wOLv2havzxQ/15tPxuY/0jDv2oiv1vcv1Dtv2G2f3y5v04Rv4hGP5Ct/4SRv6tHv/xdP68f//Ap/4D2v9A2/5rLgDYEv+rfwCOUf+AzACNmf/HFAHj6P+jXQHXPQBhrwGHmQBJAAI39ADlTgIoSQFlmwKblwGJ5QJy2wHLJQNNFAKnVwPmPwLwdQPtXAIhfAPHZwIEawO8ZgJcPAPaYgLm7AKLUgKghQILMwLmCgJLCgIRgQEZ2wEh9AB4ogHtbQAVYQF98v9ZGwEKiv/l0gBvNf/LigBs8f6yRwCvwv5ADwBUqP4J4f9fm/70u/91m/48pf9rrP7ynf+FyP7on//Z7f4Yq//dGv/7vv9gTf+n1P+Dhf/06f8ywf/b/f/3AABBDgA7PgBIGAD0dwDoHQDdqwCeIADO2gCLJQCAAwEjMABEJQGnQgAAQAE9XQAuVwFmeQC9bQEPmgBHggGZvgDMkQEG3gDyoAEh9gBdqwFxBwGlrwGVEwEfrwHXFgGfoAFVDgEtgQFB+QDuSwH01QCB+wAqqADplAAKbwCrGgCvKAA7kP9Z2f9y/P7Eg/8uZP7WKf9W1P0U0v4AUv15fv6z3fxzLf5wevwP5/1fNPz9r/2nA/xogf2z6/vgXf1Y7fuBTf0sBPxnS/2gM/w5U/0Defx0Zf3Vz/xegv3eNf0+o/2Cpv3Fx/0UE/5B7/18fP5YGP7j4v6XQ/43Rv8Vd/6dpv8Wsf55/f9y8P6NTAC7M/9XmgAbe//V5gAxyP+VMAEGGAD/fgFKZgB/0wH4rwAtJgJT+ABveAK1PQHfxgLIegGhDwOKswH5SQMt6QHGbwNwGQKCfgNyQwJmcQPMZAJGSAMeeQIZ/gKjewKamwIHbgJtJgIATwL4qAFVHQJtKQEm3gEnrABEmAHuNwBrTAFrzv9y+gC1bv94rQDRG/9hagCa2P6LMAA6pP5RAgA7gP5D5P/Lbf6d0/81bv5F9P/evP7m2P+VtP5Gw/86uf5bsf+xzv48o/+j8v4Imf9rIv/Wkv/5X/+QlP/spv8Knf9L+f9rsP+yUwD4zv91pgDL9/+P9AAsJgB0PgFQXAArfQHplADJsQG3xwAc3gFN8QB//wGoDwHgEwIYIAFNHgK+JgFJGwJeJAG0DQJsFwHe7gG7/wDOvwGB4wBqfwHWwAB0KgFgmQC0wQCCbQBJSgCnPABZyv+RCACtSv+O0f+szv49mf8QXP4pX/+X9f0RJv9Nmf246v7qSP0ksP5ZBf0gd/5By/xGPv5ynvxLCv4egPx91/0ibvz9qP1Safx4gv1XdPwWaP0Sjfy3VP0As/wES/154/zeTf1bHv3eW/0pZ/1GdP2Mu/3Dl/3RHP6Cx/05h/6NAv6++f5FSf6pc//6mf5j7v/b8P4EaADHT/8X3wAwrf/8UgEcCQBNvwFTYAB0JwKasQCuhAIv+QDK1gK0OQEIGQM9dwGlRQP5qgEfXgMQ2QEnYgOD/wGkSwOqGwIuHQPQLAIE2gLnMgI3hwLaKgJVKgJCFgKVyQFr/AHWaAFU2gGUEgGOsgHBwQAvigGidwB8ZgHXMwAgPQFT8v+bDgHQtP/T4gAMfv/OvQDgSv/2lgAmHP8dbAAn+P5fQgCW3P7TGwDAyP4w9v/uwf7v0f8kxv6crv9a2P49k/8m9v4ffv9QIf+Ycv9kWf/qcP/omf9Gfv+i4f9Kmv8YLAB9wf+0dQCm8P9hvQD7JQD2/gC5XQBVOgHdjgDsbgHZugABnAHV3QCswgEj/ADm5wERFgFPAwJrJAGeCwIzJwHmBgJ5JgEm9AH7HgFpzQHNDQEblAG1+gCASAHD3wBX6ACjuQCkfAAHjAACDgC5VwCNmP8hHACcJf/v3v/cuf4gof8+Uv5FYf+C8v3WH//cnf3z4v7zUv3lo/4SEf1EZP5R3PxzKf4Lt/x69P0VoPxcw/3ClfyKnP1NmPwLgf0LqPzMbf2HwPx5Xf0T4fzsU/1iEP2nVv37UP1VZf35mf3Jfv3k6f2YpP04Rf7K2P33q/4JF/63Gv/RW/5Giv/PqP6z/v8d/f7RcwA4Wv+O5gCDuf/qVQHlFQB4vgFDcACmHwKFygALdgIeHgGmvgIpZQEk9AKhpQEyFQNe4AHxIgOeCQIuGwOTIAK7+wLfKgJ+yAInKALViQIJHAJxQAKDCAKB8AH86QH5oAHbygGFVAE0rQFNCgG6igGhvwD+YwGhdwC3PwGJMwAoGAEH9P/h7QAKt/+BwwBwgf+OkwCgVv/RYQDVMv80MwAdFP9xAwDd/v4v0/928v5bpv8G7v6mgv+M9P6PaP97CP/TW/+tKf/8Wf9EVf9ZXv+Ui//6bf/Mxv/Vjf9fBgAXtf+fSgA/4P8sjQDiEQCjyQCiRQBiAwFWdQAgPAG6ogDfbQE7ywBMmQGk7wBLvgGuEQF32QHYLAGb6wFePQEJ8QGpRAHC5gHlRwFzzAHgQgH4ngFDMAH1WwEVEwHICgHZ7QCqrwBfwAD7SAAbiABm3f+mSAA4c//gBQCJB/88wf/tnf6Cff+CO/6KPP854P0X+P7vjP2QtP6BRv2Fdv6GEf1ZO/4U7PxCBv5e0/x22v0txfwcuP03wPxxm/0zx/zfhP1y2Pxydf2J7/zXa/30EP1kbf0cQf3Wdv1/fP2wiv0awv0nqv0vEv6Q1v1XbP5aC/7h0v6lSv4TQf+ylv7Qsf8Y6/78JwAIR/9nnwBpqP9NEgF+CwAmgAFCbACK5AEtyQC2PgJhHAEqjAJ9YwH2xAJZoQH85wJ80QGU9wJ29AHz8gKlBwIO3QLDDAKhtgKzBAJ3gQKl9QHgRAJg4gFRBQI1ygFTwwHesQHuewHXmAFQNAGAewG77AC4WgF7oQD1OgFUUgCRFgFCCAAw6QBxxv8vugDUi//biQDnXP+cWAA7NP9tLAB4EP/MAwCg+v602v+17f6Ut/9n6v4dnv/X9f4nif+iDf+Wff9cLP+pfP97U/+whP+Rgv/nk/96tv+bqv8L7f+Vy/9GJAC98P9FXQCpFAA4mwC+OQAE2AAeZQBaEAGokAC0RgGQtwCkfQHg3ADBsQHNAAHL3gH9HAEXAQL5LgGvEwKqOAHKFAKhOgEZ/wEtMAF00wGKHAETlgGg/QCNSQE70wDB7ACzoQBLhACuagAHGQDiLAAfrf8l7/+QQf8ptP+91f7Cdf/tcf5ANf80Ff599v6+wf0gvP63fP0ah/6ZRv3jVv6uHf0NLv5c/vy2DP734vzp7f3nz/wU1P3HyfzDwv0xzfzis/1d2fzqpv1/8vztov1DF/1Rp/2rSv19tv2Ii/0y0P2s2f1/8P2PNf5XHP63m/56Vv7iCP+dl/6lev923/4K7/8DL//kYwBug//q1wD12v/dQwHjMQCzqgEKhABIDQKS0wAuXQLmGgESnALdUQH7yQIlfgHi4gLjnwFX6gLvswE14wLYugGfzAIrugFzqQKIsgHtegLIpQEBQwIwlgGYBALThgFDwAHGdwECdAF8ZAH2HwG6UAFTxgAgOwHmbQCiIAFxGQBMBQFRzf9F6QBGi//4yQBFVP+6qwAnKf8zigC4CP+jZQBb8f7nQwBC5v4JIQDb5/5mAQD+8/4R6P8iBf+j1f8OHf/4y/8cPP/PzP/JXv/P1v8ahP8c5P8Zrv+q9f8S3/+TCgAtEgBiHwB5SgA3NAAFiwBvTwC/0ADHawBgGAHtggApYAGfmgBMpQGMswDc3wH3xwB9CAIs2ABIIALZ4gB7JgJ85ACyEQLQ4QDt5wEH1wBhrwG+wAD6ZgGjogBYFQFPgAAFuwB5UwB0VwCUHwAA8v/q6v9fjv9huP/qKv8Bg/+exf6gSf9wY/5nFf8yCv706P4AvP1NxP58eP0/qP4HP/3Oj/7VEf1Jef4Y7fykZP61z/xcTf5jvvxZMv67u/w4Hf7txvyhCv5L3/xW+P0MBv2m6v2cOv036P2fef0r7f16xP0t9v2CGf6gDf6Zdv4VMv7q3f70Xv6TSf8Ulv4atP9b2P74IgCaI/9akwBvcf90AAG3wv+maAHyEQAyyAE2XgDEHAIjowAmZAKG2gDnmQLoBgFfwAJyLAHR2QL9SgH64gIVYgFM2wI/cAHtxwLgdgGvrgIQegG0hQKefQEoSgIAfwFkAQJNfgFPqwFifwG/TAGrfQFE7QAQdQFqkQBsZwHHOQAbVgFn8P92QAEZsv8YJwFgeP8LCQH8S/+a4QBnLf8UuABhF/+DkgDZCP+9awA3Bv+PRgBYDP+bKQD5Fv9iFQCUI/+sBABXMf9p9/+4Rv827/+uZv9B6v8Wiv9G6P+is/8U5/9Q6P//5//xJADs6/8MaADc9v9DsgACBwBR/AAfHQDARAEfOAD1iAFYVQDJuwF5eQDw2gHynQBa7wFeugDr8QGvzwAl4gHy3QCAxQHn4QC8mwF02QA1aQEyxgABLQFppgDm5ACKfQAalABJUgDHOwCVIgAk2v+X8P9Pc/8Jwv8MDf/Amf+Sqv6NcP92TP7iSP9m9f16Kf+6qP03Dv8nZf1o7/6OK/37zf5o//z8qv5f3/yChv7kyfxHYP6Zw/yqOP7WyfwiFP5j4Pzr8v3wBf0/2P1mMv1gx/1oZ/1Uvv1uqf2Lvv3W8/2xy/0DS/4R5v1tq/54Dv7HDP/jQf4fcf/Mfv5V3P+nxP62RADLEv8pqgBTZv+ZDQHDt//dZwHmAgCVuwGhSQCDBQKJigC8RAKBxQBUeQLQ+wAfpgJ8KwE0xwLjUAE52AKsbwFd2QJNiwGDyALYoQGVowKAtQEGagL8wQHcHQLFxgGgxAEMxQFTaAGAuwG9DQG7qgGiuADmkgEvbQCNcwGOKwArUQGV8f9BLwEcwP/qBgFFmP953gA/ef9XuQD2Xf8BkQDUSf+8bADLN/9nTwA5Kf95MQDZIP/zGAAVHf+nBAAFIf8V6v+QMv+rzv9dTv8svP89dP8xr/+2pf+gpP8G4f+9of9XIwD8rP+gaQAewv+JrAC63v9U7QCbAgCZKgELLwDxWAHvYQBregFJkwA6lgGyvgBtqAGh4QCSsQEX/QDIsgHLDQExqQHhEAGWlQEXBQGZegGX8QDuUAEW2ABkFwGIuAAM0ADVkQAGfADuZwCQGwDIPgACtf9qFABbTf+C6f8u6P5kvv8ih/4fkf+lMP7jX//i4f05LP+QnP2R+/55Yf04zv6tMf1cnv7aDf3fbf6/+PyeQf6F7vwpGP657vwL8/2m/Px71v3yEv0Vwv1RMv16tP12X/2Orv1smP26sf0R2v3iv/1AJv4Q2v2gfP6Q/v3E1v6RK/57Mv8YZf7VkP8Iqf7j8P9Z9f50UADORf/SsAA3mv9rDQHJ7P8rYwHbPACVsgEYiADa/AE/ywDWPQJIBAEOdgLRMwHMogLiWgEmvQIRegG/wgI+kwHzswIUpQEKjwJcsAEZWALCtwHQEQKitgEExgEbrQHYeAGomwEAMAGxgwHj6gA9ZwHQqwDZRQF3cQB5IQEyOwC5/gDfCgAW3gCA3v80ugDbtP+NmADdj//HegA1bf/NXQBjTP9OQQB4Mv8dKgDsIP/WEwDZF//1+/8FHf8R6f8kMf8P1v9AUP/2xP//ef+gt/+uqv/tsf+O4v+atP8bIAAuv/+NWwAG2P+JkQDH+v8vwgBFIQBj7QCZTwDZEwGBfwCyNQF5qwBNVAHR0gBUcAF79ABYhgH/BwHVlgEhDwGvoQFyDQE1ogEQAgGjkgH47QCYcAHS0wDCOwHbsgB+9AAPjgAsnwCiZgCbPwCeNwDz2v87BwC/eP8X2/97GP97rf8Zvf4GfP/3af4DTP/0HP5fIP891v1Y9v5zmf29zf4Haf0Io/6bRP37ef6DK/0JV/6fGv33NP4eEf3wFP67EP3J/f2LHv0c8P0VNv1E5/03Vv2D4f1fhP2+4/2nv/017v0rA/6TAf7mS/6qHf6Lnf5VRv619f6feP6GTv+KtP4SrP/Y+P5eDQB5Qf/tawCQjf8exwBn2f/FIgHjIQDdewHtZQC/zQHtogAtGALB2ACEVQJbCAFEggJnMQF/nAIxUgFKowIEbQHHlAKigAFJcwITjQE0RgLGlAGtEgK1kwFx2gHvhwGFnQFIeAF5XwFQYwE3IwGaSQFN6ACsMQEPrADAGwGFcQC7BQHxOQA87gCBAgAZ1gB+zv/gvgAgof8TqgCCeP/KlgCLV/9WgQAnQP9TbQA4Mv9AWADJLP8cQgD8NP+7KQAFSP8ODgCfY/+V8/8tiP9V3//dsv+Uzf+P4P+Nw/8DEACOyP9uPgAC2v8FaACt8//njgBjFADGtwBVOwBd4wA9YwBADgHqhwAEOAF8pQCoXQFKvgCEfwExzwDDnQEt1QCQrgEh1ACZrgEwzQBAoAG9vAAMggFSogB4TgGthQCXCAHWZwAxtwA8RQArYAAUHQB5BQDW9f/lqf9H0/8ATv9+r/8G9f7siP/goP7hZf90U/7yRP/xCv6FJP+dy/1I//6Llv3O1v44bv35sP5vT/10jf5rNf2ka/45JP0rT/7/H/1MOP4jIf0PJ/5ALf2uGf6WSf2LDv4ocP0pB/7tof0ACP6a3v2oDv6ZIf5/Hf4ua/4mOP74vv43XP5VGP/lh/6CcP/duv4jyv+B9f59JgAcNv9rhgBeeP895AAXu/8sPQFL//8HkgGwQwBA3QGOhgAtGgJAwwBJSAJ0+gBMZwLGLQFmdALVUQEMcQJLagG1YwJseQFHSAKxfwEqIgLzfAG89AFddQFgwgHzagGAiQEDXgFETQHQVAHaDgGfTgEbzQDYRwESigCyQAG9SwCrNwHsDwB1KwF72P8kGgEPq//NBQHihv9j8QAXaP9l2wDGUv87vwBzRP9hngBWP/9EeQBXRP/AUABcUv/9JgDsaf9fAgBWi/9R5P8mr/+Fz/8b0v/Yxf/o+P92x/8PHwBS0/+fRgB56P9TcwB7AgDFoQBBHQAS0gCuNwBDAgGNVABTLwF3bQAHWQF/gAAygAEMjwAHnwHUmwABsQGypgAjtQG/rADOqgFkqABZkAHTnADNZAGZjwC0KwHefwCV6gCyaAAqogD4TACDUgDnLwDu+P83EQCbm/8X7/8OP/84x/9a4v7Inv/ri/7Ad//oQP5LUv9N/v3QJ/8sxP08/f4Ylf3w1v7AbP1st/6eTP0/nv5RNv2Fhf49KP1hbv4tJv1lWf5RLv3eQf5WP/2KKv52X/3ZEf4eiv0k/v3pvf0F9f0m/P1y9P3gQv6g+/1oj/5lDv504v6ZLv6bOv9mWP7Xlv/3jP5R9v/8yf6fVACZDP8grwCHVv/SAwHLpP87UgGC8v+NmAF8OwCo0gEJfwCBAAJnvgArJgKT9QDkQQLtHQF5UgLwPAFPVgLyVAFoSgJlZgGqMwKicwFGEwLOegFF5wH5fwEQtAHEgwENeAFYhgHxMQGiiAG16QCChQG0oACcfgFYWQDicgE0GQDTYgHi4P+hSgGGrv/KLwFxiP/aEwERbP+e9QAEVv/O1QC2SP/wrwDkRf+BhgC6Sv8JXgAxWP8nOABzbf9bFABYh/9k8v+Vov952f9ivf9pyv+92/+Owv/2/v/5wP+wKACtx/+4VgD60v+7hgAo4P8tuQBW9P9P6gCDDACLFgEwJgBrPwFHQgCmZgExYADDhgFRfACLnAEmkwBepgHPpgCuoAFItgD8jgEKuwCbcQEttwBBSAEGsAA7FAGooACc1ACAiQD/igCjbQC7NwAeUQBU4P9vMQDChf8hDwCnLP/Q6f8U1v71v/9Ihf64lf+oO/4ka/+Q+P3sQf8Cu/2aGv9ciP1m9v6CYv0h1v6JRf2Dtv4XM/3Blf4KLf25c/6JMf14UP7hPf17LP5sV/1CC/7nf/2f8P2usv2Q3/1Z7P2s1/2LLP5s3P2tdv4M7P0QyP5XBv7/Hf8kLP7Ld/9bW/7Oz/9Alf6kJgA30/4ZewCnF/9hygB0Y/8+EgH0sP/dVAFJ+v/wkwFuPACozQGGfQB+/wEHuADyJwLa6wD+RQLXFgGnVgKWPAE1WwKqXwEaVAKSeQGGPAKgjQEKFwKsnQEg5wFAqAH7qAGjqgFUYAH6pwFlFAEYnwFRxgBLjQGcewBCeAF4NwAWYgEI+f9uSQEMxP/EMAFnmf8+GQGSd//v/wCfXP/U4AC9TP+KwACcRf/8mgAWRP9NbgAZSv/+QgAuVv9eGgDOZv9I9f+Vev+01v8Uk/9Hvf+xsP8hqv/z0v8bov/e+v+upP/MJwDMr/96WACPwP9NigBe2f+iugAr9v8n6AAdGQABEwENPQD1OwHMXAA4XgENeQA2dQEAjwClgwHVnQBPigE1pwBehgG0rADjcwHKrgAVVQHMqgCvLAFzowA4+gDTlwCTvABMiACPdgD0dgAcKwDCYADb2v+sQQD4hv9tHQBrNP8C9f+34f5hxf9Lkf5JlP9nRf7gYv/J/f1zNP92v/3XCv+rjP0s5f5cYv1Xv/4YQ/0pm/5FMP30ef4RKf33V/6nMP3KN/6QR/2JGf7nav3iAP7Emv1F8f2h0/0D6v17Ev4O6f0PWf6v7/04ov6bAf5M7P7rHf6PPP+BQv6fjf9Zcv6K2/+irv5KKQBB8v7kcwCuOf+WvABwhf9EBwGA0/+6TwFaHADglAGwXQBw1AGamwAtCwJI1gCPNQKrCAEsVQJhMQGaZAISVAFiYwI9cwElVAKIjAHSNgIfmwEnCwLYoQEX1AG+owHgkwFaoQHCTgEXmQHqBgF/iQFNwwBEeQEmggD3agFXRADDWgEtDACyRgH22v+rLgHTsv+AFgHckf+l+ACEd/8bzwC5Yv/BnQC9Vv/8awCKUv9sPACVUf9BDwBMWv9/6P81af+CyP9yff+Qs//ml/+2qP/ztv+Ipf+D2f+grv81AQDOvv/rLQCS1P9kWwDf7/8kiABHDADmtAAaJgDC3QC2PwCEAgFoVQCgIgEaaAClPwFqeADzVAHThACdYQEbjwC1ZAGamQDeXgGpowDGTAHbrABXLgFasQBoCAF5sgAY2ACYrQCOnQDInwAvXQC7hQA7FwAkYgCDyf+5MwBkef/E///QJ/8DzP9Q1f6FmP/4h/66Zv+mP/6TOf8O/f2EE/9ewv377/72j/1Jzf54av1Dr/5lU/2Gj/7nSP2mbP6dSv03Sv5sXf1XKv4+e/0kDP5On/138v2gzv2s3/0KA/7H0/1VOf5V0v3Tdf7+3f2jtv5u9f10+P6YG/7sOv8fUf7jgP9dkv7pyP9r3f55EgDNLv+6YACSff/0sQDjyP+F/wBbEwBzSwFeVwCikgEslAB70QHVyQCIBAI09QDRKQKwGQGdPgK8OAEbRQL6UQHtPwKGZAEwKgKMcwGIBwILfgG22wG0hgFhpgGQjAFgbQHJiwHIMgFlhgGN9gBRgAHSuQAFegH6gwCGcQE7TwAKYQH4GwA0SgFd8f/UKgF7zf8gAgG3rP/c0gDwkf+7oACrgP+gbgD1d/+EPgD9dP+fEwBxeP878/+Zgf/Q2/8bk/9Wyv8Sqf/mwv+xwv/hxP8V3/8py/8DAQDm1//UJQAk6/+HSQAP+/+ZbACrCwD8kQAtIABZtQBNMgBF2ADKQgBB+gAYVgDIFgHWaABBLwHDewA6QwGOkABgTQEWpAB/TwFftQBhSAGXwwAmNQHTygBKGQH4yABz8wDsugAWwAD6oAAYgwDuewAQPgCPTgCo8P8+HQBYn/8V6v+ITf8qu//v+f5ej//8qf54Z//gXv5lSf8FG/6aMP9Q4P0jFv9psf3T+P5bjv3D3P4PeP1Cv/5jb/1xoP53cv1vev5Dgv2iUP6RnP1zKv5EuP1PCf6x1/1i7v3g/f0C3v2qLP6R2v1sX/4a4P1dk/5+8f3Zy/71E/5bBf89RP4IRf/MgP4Fiv/CxP4W0/87C/87IgCmUf/9cgALmv9oxAC/3//HFAEoHABiXwEZVgDHnwGJjgBK1QF7vQDd/gEu5ADBGQIeBgGfJgIoJQEWJgIwQAEEFgKMVgHF+QHSaAE20wEYdgErpAHFfwE6bwE0hgHpNgF7igGe/ACkjAFewgDYiAFdigCygAESWQCvcwGjLAAsYAHwAQDSQAHB2/9HGQHtvf+37wCqp//gwwA4l//vmABejv8hcQAPjP85TwAhj/+UMgBulv9BGAC7o/8ABACgtP8T9v/Qyv/O7P+H5v/25f8ZAwAh4P96HgCZ3P/gOwDp2/8GXADT3f85fgDt3//wnwBW5v/nwgCa9f+T6ABQDAAeCgF7JAASJQHwPwAoPAEZYQCITgH2ggD5VgHLnwCoVgH0tgAsTQHCxAC2NgEQxACdFQEluABN5wAYoAC9qAAwfgDtYAB5VgDSEgDjKQAcwP94AQB+aP/h3v/MEP/zwP+bwP7dpv91d/7Ojv/tN/5eef/CAf6zZf8y1/00Tv8it/2iLv+Uov1rCf8CmP1B3f61lv07q/7xnP2Tef6+qf1iSf4mvv3AH/4K1/0n/f1Y9f065P0WHP4a1/1mSv4A2P3ufP7w5/3CtP5yAv7t8f66Jf7BMf/wU/5xdf8ji/7ovv9wxv7tCgB8AP+yWAAVOv+kpAAyc/8y6wBGrv9KLAES7P/PaAF/JgBrnQEcXwCDygG9mABT7QHgzQA7AwJ7/gBNDAJaLAHHCAIfVgHk9gE4eQFr1wE2lgEErQE5qwGcdwEzuwHoPAG6xAE2AQGQxgFTxABmwQEGjAA4twGkWQCxpAGVKQAGiQGx/v+MaAHf3P9sRQGFwf98HgGRrf/z9QCgof/yygDZmv+uowDSl/+OgADBmP/OXAC0m//POACLpv9WGgCSuP9g//8Szf8C5P9k4/8cyv/3/f+Gtf8VGgAFp//4NgALnv/2VABpmf/kdAB2m/91lQBtqv/5uADgwv/b2gAn3f9B9wCh/P+5EQFCJABuKAGrTAA6OgGhcQDuSAFRkQAnUQGtqQBnTQGauQDXPAFNvwA3IAE3uQBD8wCNqgADuQAplwC9dQA5fgB9KAAXYgBy1f9eRwDdg/+ALwCPNf8DGgBy6v5jAgAyp/6E5f/5a/6Iyf84Nf6Hqf9dBv6ygf8z4f0dU//7x/0YIf95tv076v57q/3mrv7cp/2ydP6Zrv3HQf5kvP3QFP4r0v0T7v1F7/1V0/25Ff4sxf1aRP6Jwf0QeP6Hyv1mr/4H3f2j6f5Z+f1GJv/cH/5cZf/QS/5Mp/9bff4q6v+xtP6fKwBn7/7YbgD2Lf9jsAAacf/z7wBGuP96LgGx/v8mawHWQwBfoQG3hgDXzAFBxwCG7QFQAQEK/gGoNAGy+wH1YQEs7AFzhwGizgGjpQG4ogF4uwHzcAFuyAFFPgFY0QHhCAHT0wEL1QBWzAEGpgAowAFfeAAYrwFSTgC+lgHpKgDLdwHoCgCzUQEK7//dKAF82v/Y/wCDyf8I0gDJuf+7owAor/+GegD6qf9LVABBp/90LQCDqv/nCQDitf8/6/8Yxv+hzf/C2f82sv/78f/bnf/JCwBvj/+cJgCDiP8hRACJif8GYQC2k/8egADLp/89oQB1xf/9vACN5/+j1gAzDQBx8wBVOQBJDQGaZwCqIgF3kAA3OAHHsQAnRgHUzADqRQG63QDoOAG14wC3HAHw3gBL8gCX0gAzvgB6wQCHgQCiqgAHPAAPkgBi9/8XdwAAtP9BWwB4bf9UPgB+KP8UIQDx5f6O//9Zpv6C2v+Rbf7tsP+XOf7/gf91DP72S/9X6/2HEv8h0/372P5wv/3Cn/5vtv1waf4puf2hOP5XxP1RDf7M0/3f6v3H6/0Q0/0GDv4gxf3RNP7wvf31Xf7Hv/2iiP50z/0Ht/4+6v276f4EC/5UH//DNP6FWf90Z/6Lmv8Wof4A4P9O3/69JQA9If9/cABBaP9OvACesv9XBQEs/f8RTAF3RACpiQEqiQAGuAEsywAv2gGVBAFA6gGONgGs5wEJYAEP2QFrgAF+wgG6mAH0pQHdqwE1hgFKtgFnYgEuuwEDPwEKuwGYGgH5sgEG8AAeowHWwACdkAGulABJdwEAaQANVAHePgCxLQH/GQAKCAFN+v+63wCa3f+8uAC8xv/hkgDttf8QbQDhq/+vRwBrp/8dJgDTqv+TBQBps/8F5/9cvv/JzP9mzP//tP8a3v8vof9X8f99l/+kAwCplf+8FQAPmf+NLQACpf+MSgACuf9YaQD/1P+oiADX+v+iqwC8JQAY0QB2UQBn9wAcewDvGAFUoACAMQF5vwBLQQE42ABxRwF85QDBPAF46QCdJAFN5QDVBgEU2AAW4AC2xgD5rgCcsgBbewABmgASRABffgAUCADwZADuxv+USQD+gP/XKAAzOf+6BABt9P4w3P99sP7grv9tcf5Gff+CPf6QSf+ME/7+E/9K8v0x3P6i2/1oqf7qzv3we/70yf3GUf5VzP34LP4m0/0GD/434P2M9/1t9P1B5v2eDP6j3P3RJv5k3f0tRP5W6v1fZ/5h//3lkf5EHP7ewv7rQf4I/v72bv6tRP+Zov5Vkf/23f743//UHP/HMgARYv/FggADq/+Q0ACY8v83FwHiNADNUQEvdgBYgQG8swDNoQEd6AB4swHwFAGUvQHrPQHdwQHnYAHmvgH6ewFZuQHfjgGOrwHwngGWngFypgH4hwH6pQFiZgGinQFXOQE7kAG4BwHYfAGe0wBHYgGhnQAPRAGKawApJQH6PgA+BwGRFwB65wCA9f+ixgDL2f8ZpQA8xv8UgwBLvP8lZAA1t/++QgDztP9eHQB5t//G+v8Rvv8P3v9sw/+Qwf8Sx/8Xqv8Hzv83m/8k2v9xk/+L6P/VlP9P///0n//UHADStP/XPABI0//CYQDP8/8giwAvFgDItAAJPADu3AC2YAA2AAF4ggB5GgHwoAB4LQGcsgDuNgG9vQClNQHmwQALKwH2vgC3FQF6uADZ+wDnrgCc3AAvogCBtgASlABKiAB+hADoUgDhbgBWFgArVgAc0f9cOQBtiP/0FAAxQf/35/9P/P6dt//duv6Tiv+Xgv5OWv9HVv5hJ/+lL/799/4XEv6By/4c+/1roP6j6P1Tev5u2/2WVf4J1f1ZNv6F1P3JIP5a2f0bDv4p5f0gAP6V9f01/P2ADP7w//26K/5ZCv5+VP4PHP65iP74Nf5IyP4AWf64Dv+ah/7rWf9zvP7qp/9N+P4+9v8vPP+8QgAEhf9giQCizf9yyQDvEwBZAQHsVQAnMAGZkQAjWQGcyADoewEa/ADYlQFxJwHgqwEcTAFdvgFMawFFyQHfgwFZygF8lQGswAFPoAG4qgE9pAGniAFqoAGFXAF+lgFlLAFyiQEV+QBUeAFzxQD4YgFDlQD9SgHtZwDAMgFnPwAYGAFOHgA7+ABzAgDV1ACC6v/ZsADM1//TiQDpyv93XwCSwv/YNQDjvP+BDgCyuP946v9Wtv96zP8otv9mtP95t/9lov/Iv//rmP/Iz//Rl//35P+8nv9W//8dr/8AIQBwxP92RgBh3v+qawCu+/9ukQBpGwBAtgD0OgBM1wBdWADO8wCDcADmCgEIggAcGwF1kgBdJAF6nwCeJgHvqABbIwF6sQAKFwFJtwBY/wBRuQBb3gAcswDJtQDRpwC6gQB7lACYRACKdwBxAQD3UgBhu/9dKwCJdf8+///SM/89z/8e+f7/oP89w/6+cf+Ukv7GQf9Maf59Ff+YRf7A6f59Jf6kwf5DDP7Smv4J9v2+dP5r5P1LUf762/1EMv5n2v2cGf6W3f2SA/6R5/028P3R+f055P3aFv4n4v3IPf4c6f0HcP6U/P2Hq/6FHP4N7v7uR/5FMv+Ef/6rdf+4wf6nuv8VB/9d/v9JUP8SPgClm/9qfACK5f8GuQDnKQCW8QAaZwAXJQEjoACCUwFF1AArfQHoAgHwnwFcLgFWuwGJVQGNywHwdgGazgFUkQGixQGBpAH5rgHYrgHrjQF1sgEkZAHAsAGeMgEFqgEeAAENnwFC0ABijgHjowAJeQGaewACXQFaWQBFOwGHOQBEFwGUGwBc7wB8AwCvwQAQ8P94lACa3//MawCO0P8jRADcw/9MHgCLuP9J/f+fsf+R4v+lsP/dyP8dsv/Csv9yu/92o/8ey/8Ynf9I4P/2nv+g+v+7pv+2GABgtf9XOADQyf+nWQAL5P8qfABqAQAAngAlHwCmvgA2PABE3gAiWACa+gD/dQBpEQHmkQA+JQHvqACvMwEZwACNNgH20gBVLwF83QBuHwEe3QDGAgFV1QBW2ABzwABWowDyowCPZAAFgAB1IQAhWQA33f9jMACll/+sBgA4VP9p3P+VF/9otP9W4/5JkP8ms/71aP8DiP7TPv+jYv50F/+pQP5N7v5+H/6qwv5zA/6glf4T8P02a/5f4v1LQ/542f0IIP402P2N/f1w4f1Y3/1o9f15z/0jE/7SzP0LOf6w0/0Naf4C5/0Nof7aC/5J3f5iPf5RG/+Bdf4lV/+Bs/4xkf+98v6fzf9TM//ACwD4cf/1SACIr/+dhwA/6/9qxQBnJQCU/QAnYQCKMwGXmwDBaAFn0wCclgGSCQEyuAHTNwFQzAFvXwH40wFZfwEVzAFwlQGXtAHinwHskgGnpAHOaQGepQF7OQG4ngHABQEWkwH21ADeggGQqAAybAFjgADUUQE1XQB4NQEZPgA+FQF3IwA18gByCwB90QBe9f8xsgA84v8PkQDm0v8ibgC8xP+QSgDruP8CKADbr/+gBgAWrP+T5P+Zr/8uyf9kt//Dtf84xf+mq/+A2P+vqP9F8P9arP9zCwCotf9sKAC+x/8bSAAE3/98agAQ9v/hjAAbEQBTqwAsMgBPzADgUgDX6wB+cwAqBgE4kgCnGwE8rgB1KQFjxgCOMAH21wBuLwFb4AANIgH03ABbCAFM0ADl5ABSugCJuADHnADcgwAWfADzSQAUWwB9DABJOgCczv8XGgCpkf92+f+EVP+p2P8JHP/5tP9C5/6Vkf/xs/75av+pgv5oQP/hU/4sEf/lKf753/52B/45s/4W7f2lhf4k3P2IWP6E0/3fL/6V1f1XDP4s4v2D8f1L+P174v1bFv6N3v3kO/4j5v2cZ/6S+v2Jl/4GGf46yf4WPv7L+f7raf6hK//vmf4QYP8Uzf4xlf+6Af/5z//EOf8zDwBKdv/MUADgtf8ilQA9+P9a1wANPACYFwEjfgCfUgH8vQDygwFZ9wD4qwFeJgF/xwEZSgEy0gFQZAHRywG5dwFkuQEiggFMnAF2hgHidwGdhgHmTgF1gQGSIwGEeAFy+gATawEw1ABuWwGjrQCESAGbiACxMQEPZwAAGQEUSACO+wBdKQD52wCJCgDtvwCI7v/NnwAb1v9NeQBxv/+EUwDjrv+JMABppf8fDQBdof847f8Ro/+40v/Vrf+swP8qvf+atv9H0P/Lsv/d5/9cs/+aAQBRvP82HAB7yv9CNwCQ3P/nUAC98/+EbAB+DwDLiQBhMABSpwB1VADRwwBOdwDm3gA8mgAN+ADLuADEDgE7zwCZHgG93gCWJAHe5QBeIQHZ3gCjFQEOzgA1/gCRuADL2wDOnwBOrwBThAA5fQCJZgDERQAySAA7BwAwLAAyyf+YDgDdjP+M7P9mT///xv+TE/+9oP9m3f6bd/+9p/7xSf+WdP6WGv8DSf417f4vI/68wP4VBv5zk/768f0HaP615P2tQ/564P3fJv4b5v0zFP6/8v11B/4oB/5MBf7tIv70C/7NRP4SGv4ybP6SL/6Tlv5OSf7Qwv5DZ/4k8/4Ijf4wKf+IuP78Yv/G6f62of/wIP+d5f+KYP88KwAPo/8WcgBV6f/vtgDmLgDz9wDGcQC9MQEhrQBGYwFQ3wACiwHKBwFcpgGdJwGmtQFqPgFhtwGQTgHTsAGMVwEfogF5WwG9igHrWgGNbgHTWQHmUAHUVAG7LwFvTgGaCgH4RQEu5QD2OAFyvQAZJQHtkgAqDwFeawAB9wD7RAAu2wAwHQC6uwAd+P9PnQCB2f9ZfAB8wP8AWwALrv+3OgB4o/+nGwCZn//lAgDYof/X8P8Cqf/h4v+5sv+A2v+Hv//41P+n0P9K0v+e4v+x0v8g9v/J2P/fCwAP4/94JACI9P+fPwB/DABqXQABKQBHfgB+RQAAoQAWZwBMxADDigAW5QAWpgBpAQF1uQDlFgHGyAC9JAGOzwAPKQEvzACjIQEOwQDAEAGnsgBp9gCqnQA60AAGhQBdoQBHaABqbQDdSwBWNQC7LgC0+f/wDgByvv/36v+QhP87xv/0S//2o/+GFf9nf/8J4f4sV/9Rrv7TL/8hgP4wCf8MVv5K4f70Mf4ruv6FFv4+lv5ZAv6qdv5p8/2UXf5u7f0MSf5H8f1OOv4p/P32M/42Df5tNP6LJf66Nv49Rf4AQP7hav5PUf6blP5mav40xf77h/4z+/4Brv6jNP8c3v7qcv+eFf83tf8rUf/7+f9qj/8CPwA90f91gQD2EwB8wAC9TwDx+wCfgwCLMAGNsABSXQH01wCcfwEV+AAKmQH4EQHuqgG1JAEjsAHUNAH/qQFQQwHcnQGRSwHxiwFsTgHMcQHITwF6UgH3TgE5MQEuRgGHDAEVOAE05ABeKAF8uQDgEwHsjwCf+wCUaADX4QDVQgDnxgA8HgC5qgBo/f+WjwBs4v/UcQCQz/8cVABQwv/iPQBvuP/kKQDrsv9IGACDsP/vCAASsf/++f8qtf9k7f/xu//q3/+yxf/v0v/n0v9Wzv9h5P+L0/9i+v+03P+2FQB57v/fNADiCAApWQDjJwCXfwAlSgB4pQBGaQAVyQAZhQDe5wCsnQBtAAHWrgAnDwFLtwA8FQEzuAC7EgEYsADwBQGsogAN7wChkAAEzwBLegCNqACQYQBZfAC4RwDyTADXLABZGgDmEQCY5//f9f8Ctf881v+9gP9it/8eS/9Kmf+VFf9Md/9K4f5dU/9jr/4BL//qgf64Cf9oWf5t4/6pN/4Av/6DHv5Ynv78C/6Hgv4DAv4va/5QAP4rWf4NBf5BTf6aDv7AR/5RH/7QRP4KN/5xRf71VP4mUf5Sef7sZf4do/6Lfv690f5Hnf5SCf+vxf5qRv9V+P4Mhv+cL/89yv8yav90DwC7pf+YUgAi4f/okgC+GAATzwADSwAeBgHcegAKNQHNqQAfXgH50gDTfgFz9QBklQG9EAF4oQF2JwHlowGoOQFZngHSRQH9kQGeSgFQgQFtSwFOawFVSwGETgE/RgGeKgEUOQH4AwEfKAFg2gCZFwHArQCaBQFDgwDJ8gBmXADl3wDfOAAlygADGQCmsgBVAgA9mwA28v+qhQB+5P+XcQB72f9UXQC+z/+SRgCOx/8BLgCmv/+7FgBOuv/T/f9zuP/y5v9fuv/m1v/Gwf+mzf+Kz//UzP814v8Q1f+g+/+s5f9IHgDm/P8YQgAfGwCyZwDiOwCSjgD1WgBFsgBMdABY0QCXiQDW6gCSmgCP+wDXoQDUAQFAoQDdAAEImQAw9gDijQC74gDMfwCUyABybADPqQBLVwAtiAAbRAD/YABSLwDbNgD0FwCUCQBLAADi1/9y5//Gof9vzP/0aP9dsP+dL/83j/+J9/41av/MxP4cRf/9l/6OH/9VcP5q+P7tUP571P5GOf52tv5+KP6zn/4THf4Ejf7NFv6Rf/7zE/7tdf4XGP67bP66Iv7bZv5hMv7XZP7tR/6HZ/4MZP6ybv6kh/5Ee/55s/6Ojv575v7srP4AHv//1f7kW//SA//Knv/pOf824/+Dcv+1JwAZq/91awCJ4v9tqgDsGQB34gDYUQAgFQHwhQAsQQGZsgA2ZAEA1wB6fQHO9QCZjgHeCwEUmQHGGQFPngEdIwG4mwFaKAGTjwF+LQGHewGzLQH9XwHpKwEvPgH/JgHwFgEXIAH57AApGQGpxAALEQFrngA/BQFmeQCf9gBmVgC86ACkOwCj1gBMJQA7wgC6EAB7rgA//f9CmgA97P/rgwCX3P93aAB0zv/lSgBixP/sKwDuu/+7DgDUuP/29P/3uv+V4v/PwP802P9Gyv8W1/9e2//H3/+t8v+27/+hDgDrAQAiLwCtGABDUgD+MADIdADBRwBDlwD6WgAftwDCaAC/0QDKcgCn5QADfAAs8gA5gADU9wCmgAD/9wCLfQDx7QAeeACP2wCibwBcxADlYwCopwASVgDLggDwRwBCVgB4OAAnJAAoIwAt7f8RCACPtf966P94fP9exf85Q//Mn/8WD//sd/+74f4HUf/It/5DLP+tkf40C/9wc/6Z7f4FWf6g1/64QP4Fxf7tK/6HtP4PHP61pf5yEP4plf7hCv6xgv6+C/5ycf4mE/6yYf75I/5AWP5vPf58Vv5bYP6CXf4Mjf7ab/7Rv/4cjv5++P5Htf58Nv+j5P7weP8ZGP/gvP/8Uf9i/v/7jv8APgB9yf9GegBNAAA6sQBUNwBJ5ABUaABuEgG/kQBeOQHVtQAcXAH80gDKegEQ6wBlkgGIAAFOowHREQHEqQF/IQG7pAFZLwFKlgGSOAG1fQGlPAE8XAGAPQG6NgHjOAGiDgEWMAG55ADPIgGyuwCKEwHUlQA+/gAUcwCx5QA3VABfzgCLOQA5uwAoJACFqABnEACJkwBK/v+xewBV7v9eYQDg4P9URgCt1P9WKQBnyf/XDAA+wf879/8BvP/d5//Luv8b3v9+vv882//4yf+N4P/q2/8E7P9C9v9r/P+7FwDYDQCOOwD4HwB9YADbNACvhwBASADJrACtVwABzQAvZwB85QAidwCv9gBwhABdAAGnjQBCAgGckQDf+gAVkQD+6wB+jACi1gBRgwARugBcdgD3lgCvZgBtbgCYVwDbQQBdQgD4EgAzIwDD4v/q/v+1sP9l2v9Ff/+8s//+Tv9Vi//OHv9iZf/L7v68Qv9Twf7rI//sk/7bCf+gZ/5J9P6QQv4a4v6rIv77zf5oCP62tf6f9/1Ynv4B7/0Khv5j7f2YbP7O9f3cV/5JB/6qTP6uIv71TP77R/4xWf6Ic/4yb/4+o/5Mjf532P4fs/5WEf/93v5iTv93Dv+di/94Qv+Nxv+2eP+nAQAbsP9HPgCZ5P/JeADaEwAnsADnQAB75gDaagCcGQGbjwBXRQE4rgAgagGCygACiQFL5gDcngHq/gBCqQFSFQH2qAGyJgF7nQF7NQEChwHDPgGQaQG7PwFHRgGZOAEGIAH9KgEK+QC1GQH10QA3BAEyrgB77ACyjgDG1wDvcACkxgDMVABptwCmPACupwA4JgDxlACsDgAffwD29/81aQCy4P8JUgAiy//RNwBXuf+HHgAdq/9qCQAmov/++P9QoP817v/bp//F5/+ft/8c5f9N0P+05/9r8f8S7v8AFwAz+P86PwBOBwDvZwBvGQDojgBJLQCxsQAEQwAqzwDRWABJ4gCsbAAb7QBjfQAp8gBLiACJ8QCUjAB+7AC7iwDZ4wAFhwDi1wDtfwB8xgAtdQDzrwCUZgAylABQVAAucgBlPgAWSwCwIgBsHwAWAgBK8f+24P8Vv//TwP+kif/zov9kUf/ohv+CGP/cbf8U4f5zV/+mq/6oQv8Sev7ELf+qUP5tFf9QLv5V+f4vE/5w3P6///0Bvv6j9P1Qnf618/0Xgf7f+v3vbf5tCf6YY/4FIP42ZP6bPv5dbv5mY/6rgP4oi/6hmv7Kuf4Guf6w7P5P2v6kI/+6Af++XP+rLf+gl//PWv9F0/9Kif+TDwAntv/nSgAA4P+ugwARCgBCuwBKMgBU8gBhWQDzIwEifwDJTgGWogADcgGaxgDxiwFs6QDRmQG1CAFTmwHPHwFmkwHvLwFBggGLOAEnaQGpNwGZSQHyLQFLKAFpHgHtBgERDwF65AAx/wDgwwAJ8gCUpgCR5gBAigBn3gCNbwB52QBMVQAIzwB3OwDtvQA2IADjqwAtAgDUlwCP5P+/fgAky//gYQD5tP9YRQC8ov9mKgBil//zEQDUlP/c+//1nP+/6P+drv8i3P8EyP/61f+Z6P8R1f9tDQD02/+xMwCn6f+RVwD8/P+8eADIEgAjlwAVKgAFrwBEQQCHwABXUgDpzgB2XACx2QB/YQBE4ABsYwB+5ADzYwB05ADUYQDr3wCqXADB1wCLVgCCyQDmTQD4swCgPwAIlwAyLgA5cwCdHACqRwD7BwBpGAB/7//U5P+52P/drf+7wv8jdv8arv8kPv+KQwB8pf/6MABPdf/3GgDZSf8VAQB0Iv8J4/93//5twP9O4f6rm/9Qx/4Qef/+s/4FWv/Kp/4eQP9bov5wLP9zo/5NIP90q/65F/+euf7sEv/HzP5GEv/S5v7SFv/hBP86H/+aJ//vKf+gUP+NOf8lfP87Tv9xqP9rZP/H1//we/93BwCClv9tNgDls///ZQDL0f/mkwCA8f96vwArFABm5wBOOQCuCAEuXwCvIgGdggCONAGLngDlOwEKswCtNwH2vQArKQGxvgDrEwGStQDE+AD4pgD+1wArlADZtQDKgACekgAbcACWbgAlYwBxTQChWwAhLAB6VgD9CgBAUADS6/+OSgAJy/+0QQA3qf+NMwDeiP+FIQDfaf/jCwBjTP+R8v+uM/9T1f88IP+nt/+2Ev9PnP8pDv+vg/+iEv8Pb/9eH/80Yf9aNf8xW/+LUf8GYf9Oc/9ecf8Imv+kh/8Sw/8To/9K7f+zwf8uFwBe4f8wPwB2//8vZACrHAC5hQCtNQD3owD3SQA9vwCzXACG2wDNbQBg9gDUfACiCwEGjACAGgEynAD2IwGUpwAUJQHvrQAtHQGssgBZDgHasgBx9gCKrwBv1wCFqADYsgBUnQBjhwD2jgDWWABufgBvKwDaaAD8/P//TgAJy/9DNABkmf//FQB+av+P9f9QP/+i1P/6Gf+TtP8O+v7blv8D4f7Oe/8yzv5zY/9Cv/5JUP9gtf79QP/us/7HNP85uP4uKf/fwP7RHv/Zzv5/F/9m4f5eFP/c+P4jFf/oFf9YF//rNv/IHv+mXP/iK/+Kh//1Pf/gtP90Vf+D4v+0c/9JEwCEl//nRABUvv+xdQAZ6P/VowAKEwDR0AB5PACq+ACAYwA1FwH8ggC6KwGEmACZNQHjpQBnMwE7qgDcKQGIpQDNGQHLnAARAgE9kgBr5wAphgD3ygDRfADbqwAzdwD8iwBddAANawCLcwAXSQDecgCHJgA4bgA6AgCpZwB93P/cWwCeuP8GSQAqlf/aLwBWc//NEgANVv/z8/83Pv881P+jK/+Xs/+CHv+Vlv8hGf+ugv98HP9Ddv9CJ//mb/+7N//ccv/aTf89ff8Jaf/Yi/9Ph/8soP86qv+itf8Zzf+zyf/p7v883v/6EADW8/+GMgB4BwATVQAkGgCydwAPLwA8mwBdRQC0vwAiWwAR4QB+cQDq/QDehwDbFAFXnAAPIwGbrwBjJgGVvADhIAEDwgB/EgELxADT+wC9wACe4ADftABLvgClpQAjlQDMkQB1aQBeegAOPQDRYgD8DgAjSABo4P9+KwCRsv8OEgAph/9U+v8QYf+J4P9pPv9wyP8MHv9Ssv9JAv/Vnf+m6/7Gif/K2P50dP/6yv4CX/8jwv7qSv8kv/7rNv/ew/6lJf+izv7TGP+q3v55EP8+9f4fDP+3EP/0Cv9TL/+gEP8WUf9KH/+adv81NP9Xn//vTv+Jyv/7b/809/8Olf9wJQBfu/+HVADt4f+lhADDBgBFswDnJwCp2gCoRAAK/AAyWgDSFQHfagBnJAHcdACEKgGEeQCWJwHSegAuGwHUeADxCgEcdwDX9gBMdgDi3AAcdAAJvwDTcQDingB1cQD9egB7cABSVgDZbADTMgBdZAA7DwBJVwCq6//DSACsyf8aNwD/p/90IQAhh/+zCQBcaf++8f+sUP/l2v8UPf/jw/9fL/+ar/8NKP/qov+pJ/+unP9kL/8smP8KPv9imP8bUP8inf80Z/+8o/93gv/Fq/8snv9Rtv/Zuv+uwv9M2f960f/x9/8+5P9dGACH9/+vPAANDABBYQAMIwB9hQCmPABFqQB5VgA7zABebwBh6wDLhwAYAgHOmgDqEAF3qQCPFwE1tAAMFwH7uABSDwGzuABi/gBoswAN5wDmqACcygC2mgBFqAAKiwBGgQD8eADzVgAeZQCVKgDvUgDP/f9EQgB80f/WLwBPpv+GGwA3ff88CQDmVv819f+1Mf+r3/97D//Qyv/y8v4Ltv9z3P7Dnv8PzP6Ehv99w/65b//Tw/4lWv/ayf45SP+b0/65OP8n4/5tLf+A+P6fJv9KEP+MI//KKf8eJv9iR/8yMP+TZ/9QQP9oiv8tVv/Qrv9ncP9p1/9Gjf/sAwC9qv+tMwBtyP9jZAAv5P8jkgBi//8lugBUGACD3gCnLgB//ACiQQA/EAHFTwAnGwHNWQCJHgF2YAAkGwESZwCeEAHNawBN/wAybQD26QDlbQAlzwCnbgCTsAAJbACwjwAZZwA1bgBjYAAbSgAkVwC8JQBTSwAJAgCLPQAK3f9lLQB3t//xHADxk/8WDABtc/9S+f/NV/9R5/+IQf+s1v/gM//jxv+BLv/jt/8cMP8zqf+kOP9Hnv8CRv++lv+bVv+Jkf+3af+cjv8Sf//bjf/kmP8ylP+Ns/8goP88zf8sr/+s6P9wwP+3CAAh1v9MKgAg7f8RTACeBQDVcABEIQDplQBwPQDZtwDdVgAj1wCIbQB18QBegQA1BAHRkABpEAE6nAAyFQERowCjEAEdpgDjBQGMpQCp8wCMowBc2gAAngBIvQD6lABymgC+jABmcgBfgQA/SQDqcwDUHgBkZQDO8f8qVACUxP9AQQDPl/89LADSav9bFwCDP//vAwABGP978P8W9v7w2v+K3P4hwv83zP6QqP+ExP6ukP+aw/7Be/+vyP6+Zv/f0/6YVP885P61R/9p9v6JPf9bC/99Nv8XI/9rNP9HPf+nN/8iWf+XQf8KeP9uT/+Fmf+WX/+xvf8Pdv+q5v+Dj/9xFACJq//PQQClyv+dbgAF6v+DmgDCBgAyxABjIgDS5gDmOQCDAQEITQDrEwHfXADnHQEwaQAXIAH+cQDuGAHpdQDLCQGRdQDs9wBqdQBL4AC7cgCSwgCtawA3ogCaZABwgAArXgA2XAAOVQBzNwDcSwDQEADORAB86P81PADNwv8aMwCjnv+ZKgDse/9eHgCRYP8fCwDrS/+88/8KPf+F3f82Nf+WyP/yNP9Fs/+UOP/Kn/+7QP8AkP8QTf+Eg/87XP8tfP9obv99ev/PhP8+gP8bnf86jP88t/9Pm//M1P97rP8k9f+7v/89FwDO1f8rPACu7v9UYgBPBgCVhwDCHACeqwBoMgAAzQD5RgCE6ADvWAC8/gBQaQD2DAEueQDdEgG/hwCEEgF2lQC7CgHHngAL+wC5pAD75QDypgBlzQDeogBgsAB+mAC6jQCRigA6ZwAkegBWPABIZQCSDwDNTQB04f/fOQChsP/fJwASfv+1FgC1T//BBAAFJv9S9P+sAv8z5f8Z6f760/8A2f6iwP+H0P56rf8Fz/4Tnf/+0f6bi/+W2/68d//l5/7fZP++9f77U/+JBv9cRf+uGf/oOP/+Lv+XMf+ERf82M/9pX/9uO/9+fv+vSf8Zo/93Xf/3zP/Jef/f+f/jmf81KQCOuv/kWABV2//UiQDT+f8huAAuFQAI3gDmLAAs+wDMQAB+DwFMUQAyGQErXgCDGgE5ZQCvFQEeaABfCwH5ZwCb+gCyZgBF5QBdZQBmywAVZACCrwAyYgDAjwCDYgDYbACwYwBNSAAUZQDcIgA8ZgCI+/83YwCp1P+qWQDarv/pTACYi/+jOgB5bv9fIwAOWv/4CgA8TP/A8v+bQ/903P+NPv9Jyv9jP//it//PRf+zqf8eT/8tov/5Wv+Fnf/Nav/cmv/gff9ynf9ClP+CpP9Jrf94rP/dyP/is/8R5v8Zu/8TBwC5xP+AKgBlz//dTQA/2v9tcgBB6v+tlgBs/v9gtgAuFACz0gBrKgCt6QAARAAg+QA7XgChAQGmdgDFBAF/iwCgAQGNmQDp+ABlnwB66gD3nQBo1wDelQBivQAxhwC+nQDBdQCydgD8ZQBySwCgVADoGwDsQgCT6P9KNwCCtP+7LwAohP9oJgAcWf+EHQDaM/9jFgCrFP8GDwC4/v5rBADO8f5X9f9V6/5Z4f+n6f7zyv9S6v5BsP+C7P5Qk/+w8v4jdv9i+/5JW//XBP9ZRP+QDv92M//rG/+WJ/9eLv+WJf+yR/+rLf/xZv+GPP/xi/9xUf/qtv9Zav+25f/Lg/9iFwCRnf8TSQBCuf97eADC0/9kowBd6/8HxwBZAQDM4QAQEwCs8wBqIQBwAAGhLgCSBQEBOQASBQGcQQDY/wBrSwC49wCNVQAy6wBvXgDE1wBoaACmvgAUcgCdoADSeQBHfgBufgBAWAD6fwD6MQCPfgC4CwDkeAAy5P/4bQA8wP82XgD/of+9TQDjif8kPADLdv+zKQBTaf/uFwASY//gBwAhYP9u+P92Xv+a6f/MXv8d3f9KYv/5z/87Z/+Qwv/hb/+8tv/xfP/Dq//ajP+3of+jn//dmv/ltf+mlv940f8plv8C8P+Dm/83EgBYpv/9NwBmtv9pXQACzP8igQDL5f/toQBnAwB8vQAjIwCQ0QDvQQBH4QA+XQBc7AALdACN8gAXgwCB9QDGjADb8gD1kABr6wC7jgCU3ACIiABOxwDNfwDAqgAmdwAXhwDWcAAhXAA5awCTKgDDZABN+f/xXQBGyf9aVwBHmv8gUABucP8sSAA4Tv/VPQD2Mv9pLwBRHv9EHQCsEv9SBQAbDP+35/9fB/9pyf8HBv/Sqf+EBv93iP8oB/8Vaf+tB/9xUP9CCv/7Ov8EEP/aKP97F/+UHv/WJP8hHP9FOP9/H/8JUf8RKf9Ybv+3Nv8Tk//ERv8qvv/aWf8f7P8+cP/hGgC6iP9sRwBxo//qbwCsvv8xlAAL2v9ysgDb8/8DygDoCQDF3QCMIAAX7QC3NwDj9gCeSwAz+wCMXACS+AAIbgDe7gBbfADA3QDQhACWxAB+iQCnpACQigC6ggBiiQB5XwDbhQCROgDvfQC7FwCvcwDn+P9DaQCQ3f8PXwB9xf/1UgChsP95RAAWof/4NgAqlf/RKQDIiv8BGwApg//lCAD8fP9v9f/+d/9Y4v/Jdf95z/9vdf90uv/Hd//epf+nfv8clv9+if8Mi/9jlv8mg/8rqP8cgf+Svv+2hv/t2P+4k/+h9//5pf8+FwAzvf/HNwCo2P9SWAA59v+6cwBzFABliwCDMQBDogBUSwAquQDXYADPzAD5cQAT3QAcgADl6QDYigDX8QBMkgCg8QBblgD+5wAKmADi1gD0mACsvACLlgCTmQA4kgCTcACKiwDVRAB4hACwGADBegA57P8qbgDYwf8JXwCQnP8OTgADff/qOgBBY/+cJACATv+iDAAAP/8Q8v+xNP+21v9HL/+eu/9bK/+Hov+5Jv8Xiv9UI/8ycv/PIP9ZXP/OHP+eSP9HGv/hN/9bG/+4Kv8nIf8DIv/GK/9dHv/3PP/YIP/BVP9wKf8Yc/8XNv+vl/80R/+Fvv8UXf9k5/9Edv+9EAAOk/+aOADRsf8PXQAb0P+CfgBY7v9VnQDTCgCutwCUJQC2zQArPQBh3QAlUAC/5QCgXwCS5wDdaQDY4QB/cAC00wCPdQACwQBQdwDZqgD3dADgjwBncgBLcwAqcQAFVwBIbABjOgBJZwD6HQAMYwDuAgCDWwB16f+5UgDc0/9NSAA4wf//OQAasP+mKQBWov+aGABIl/+fBQDnjf+K8f86h//y3P/agf+wyf/Dfv+Ytv9Rfv8OpP+xgf/Rlv9OiP/Ukf+Skf9wkf+Ynf/8lP+qrf+hnP8iwv8Hqv/C2f94uv+88f8ezP9tCgDR3/+NIwBY9P9KPgBSCACOWACbHgCDdADlNgDbkQDYTABGrQCuYADsxQBcdACz2QDrhQDq5QAPlADp6gAVoADQ5QCJpgCT1gB0qADRvwDepwDmogBCogA7gABJmQASWwCyjQD7MwBzfwARDQCMbgBA6f9CXAAbyf8VSQDXq//QNQCak/+pJAARf/8zEQDVbv/V/f8WYv9b7P/bV/8n2v8WTf/4xf+HQf/drv+NNv+Wl/8VLf/Efv9RJP92ZP+AHf/9S/+cG/9FOv/lHv+PLf/9Jv/II/9VNv/XIP/JS/9PJf8PZv8LLf+Vhf/hOf8VqP9VTf8Kyv8aZP/I7f+Eff8YEgCLmf/aNQAut/8HWACu1P/XeAB+8P+LlQDhCQDtrQA3IQDGwQDGMwCYzgDIQQDG1ACOTQDF1gDVWABp0gBgYQC1xwDfZwBRuADGawAFpQDAbgCujQCGcgA/dABMdQB3WQChcgCGPQDmawC+IQCqZgCoCACGXgAh8f81UACZ2/9xQQBCyf8iMwDPuv8RIwB+rv+ODgDTov/u9//Fl/+n4v+/jv8C0P80iP9Ev/8OhP+ksP+/gv+up/+bg/8Bo/9hh/+9n/9Xjv9Fn/8Emf9Kof+BqP/to/9Fuv/OqP/ozv9wsP+55v/Euf+rAAAUx/9HGwDY2v9MOAAO8v/iWAD+CwBneQB7KAArlwBAQwAYsgC8XADNxwCRdACy1gAwiQDk3AD+mQA43ACypQCX0wDWrABSxQD0rwC9rwAlrQB4kQAjpQDEcQCmmQDXUgDhjABZMgBmgACsEAB4cgDa8f/jYwDi1v8AVABfvf8URQAipf/ZNwCzj/+RKgBXfv9zGQAubv9GAwA8XP8I7P99Sv9F0v+KPP8Ntv/jLv+AmP+lI/+wev9XHP8VYP9oGv8CSv+7HP/+N/9yI/8oKv/jLv/LI/8tP//TI/+wU//nJf/Oa/+eLf/uhf+rO/9Io//PUP/Jw//6av+I5f/Rhf9YCQAXof83MABQvv9wVAD72f8tdQC17/8PlADZAwBDrgBOGAAuwQDiKwDszgBSPQCQ1QDOTAD71QATWwD40AAHagBRwwAIdQDxrwAtewAomgBufwDYgQALgQA5ZwBNfwATTAAWewANNAD+cwCtGwDvaQDPBAB3XAAa8P9aTQB43v/XOwAoz/8dKQBGwP96FABOsP8A/v/Aof8C6f/1lv/X1v/bjf9FyP8Rhv9tvP8xg//QtP/Igv+drf/xhP+Cpf8Bif/hnv8Pkf/Hmf/mnP/olP8drP/pkv9Mvf+8lP/Y0f8BnP+n6/8Mqv9yCACXvf8RJwC51f/0RwDJ8P/eaQA2EAC+iABxLgD1ogBqSwBluQCjZwAjyQDifwCW0wD6kwDt2AAIowAy2AD/rAAgzwCSrwDDvwBrrAC8qgCCpADrjwDdmAARcgDjjACSUgDmfwAuMgB0cgCYEwCZZgCL9v+oXQDN2v/CUwCowP/4RAAgp/9SNQDNj/8HJAAlfP+ODgBDaf/49P+zWP/Y2f9lSv9gvf8XPv9UoP8+M/+Wg//bKv99af9EJP8fU/9rIf+hQf/oIv/JM//oJ/9SKv9LMv+BJv8NQf9vKf//Uv/uMv+Uav9bQf99iP+JVP9YqP9MbP+ryv8jhf8z8v82nf+CGQCUtf8gPgBszf9FYABI4/8CgADT+P+enAAmEQBisgApKgDAwQCsQQBuywB3VgDyzwB8aQC1zQDddwA2xQDmfwDctwBNhABipQA8hwBdkACohgBZeADkgQCXXwAveQCNRQC2bQCxKwBFXwCjEwC9TQCi/P9kOwD45v9bKQBl1P+EFwBlxP+mBgBktP8H9/+gp/8h6v+enP/e3f+Kkf/E0f/xh//Uxv8Bf/9bvf/ddv8ssv8bcf94pP8hb//umf87cv/IkP9Be//wiv/IiP+Eiv+Cm/+nkf9RtP8pnf8V0f8Orv+z8f8pxf/9FAAf3v/+OAAz+v/dWwBiGQC8ewAGOABqlwALVADfrgBsbwBuwgCRhgAz0QBLlwCc2wBoogCn3wBdqAAq2wCHpwCa0ABSogDWwABQmwCZrQCHkgBPlgB7iQBUewA2fwC6XQDzdABDPQDIawD2GwB6YADN+/+OUwDi3P+sRADnvv/1MwCKpP8vHwDnjP+pBQDneP+C6/9uaP/t0/91WP+FvP99Sv9Aov+NPP+6iP8MLv9xc/+0If8qYf92Gv+mUP/PFv88RP/6Fv/QPf8PHP8JPf8YJv9XP//WN/8yRf/kTv/1UP89a/9vYP++jP9Ecv9Esf8ohP8J2P+Mlv8pAAArqv/GJwDNwf8bTAC62v/UbgDg8/9LjgBsDgBipgBdJgAUuQAVOgBXyAD1SwCE0QBWWgCV0gCvYwCnzgAYaAB3xgD+aQAuuQBkaAASpgDWYgAJjwCfWwAXdQB/UwAwWgCXSgBOPwDZPwCmJQCQNQDoDQBDLQA4+P9DJQDr5f+JGwCA1v/tEQC+x/9DCgD3uf+zAgByq/+a+P9Emv9S6//oiP8X3v+jef/G0f8xbf8WxP99Zf+htv/7Yv8zrf8VZv8Lpv8BcP/Kof/Bfv9Ao/9Ckv9qqv/lq//2tf82yf88xf+O6P+o1v+oCQB86v/fKQA3AACSSACAFgAxZwDDLAAjggCWQwDamQAqWgDgrgDtbgDIwACifABbzgA1hgDl1wDbjQBz3AAckgC+2wDxkQA41QC7jQC4xwDciAAssgDLggArlwBoeQD7dwAYbwDsUwDpZAArLQCoWgDiCACTTgDf5v+bQQDQxv9zMwAKrP9VIwA2lf/xEgDagf9aAQCgcP9X7//MYP9k3f/OUP+1yP+8P/+VtP+5L/+FoP/9I/+Ojf9MGv/Cff/PE/9jcf9pEv/pZv/KFP+jXv+BG/9WWf9PKP8wV/8xPP/gWP8NVv9kXv8MdP8kZv/Wlf/ccP/+vP/Bff935v/6jP+NDQCcoP9zMwAytv8/VwDdy/+wdwDM4//hkwAD+/+iqgCPDQCgvACAHAAmygCIKgB20AB3NABQzwDuOgA9yAB1PwBbvABIQwDtqgANRQATlgCwQgBVfwDTQQDJZwApQwCBUADIQQAsOgACPwCyJADOPQBCEQB0PAC9/f/GOABs6v+UMQBQ1v8fKQCAv//qHwD6p/+aFABRkv/2BQDhgP8x9v81c//J6f9Aaf8V3v8VZP+I0f9bZv/Axf/cbf8CwP+/ef/ivv8Sif8Gvf93nP9Ju//gsv8Uvv8Xyv+7xP/64P89zP/J+f9o0/92FQCw4P8OMQCk8v8iSwDpBQAvZgDVFwA1gQDgKwC7mwDnQQD0tAD1VAC5ygDLZAB03ADWcQBd6AALegBY6wCRfgAU5QA7gACR2AD8fgBjwwB/fABUpwBWeQBnhgBQdABIZADrbwBUQQDBagBqHgBOYwAm/v9lXABq4v91VgBzyv8VTQDisv88QQD7m//lNADyhv9NIwAzc/9wDwAaXv/X+f/+SP8Y4f8EN/+kx//xJ//dsP9vG//Om/9DEv+Shv9FEP9edf9OFf/lZ/+JHv/eXv+qKf/3V/9iOv+LU/84Uf8qU/+pa//+Vv+fif+WXv+5q//+aP92zv+Jdv+K8P+3hv+IEwD1mP+ZNQCvrP+KVQARwP/ccwCE0/+1jACR5v8BoQBF+P+dsAAjBwBTugBIFAC7vABcIAAvugDvKwDoswB4NQBUqACLPQDlmAA4RQBIiQDPSwCJdwBWUQB2YwDlUwAlTgCTVAD9OAB0UwAMIwABUADECwCRSAB08/+3PwD82f+qNQAjwf+jKgCDqv/QHwC7lf+wEwAUhv9QCADxev89/f/rc/+o8f99cv+05f8bdv8O2f84ff+9zf+bhv/Vw//xkP8Wuv+Cnf8rsv+Qq//frP+xuv9Gq/9Xyv+frf923v/VtP979f+XwP9IDwAD0v9BLAC15f/CSwCa+/8ObAA5FACqiwCtKwD7qQAHQAAHxADAUQCa1wDCXwAJ4wBoaABK5gCBbACZ4QDDbAAe1AAZbQClwACUbgCdqAAAcADcjQDhcgCncAAwdwC7UwAtegD2NwAheQAFHgBKdQApBQDBcQBQ7P+EaQDH0v8TXgC5uf9yTgDnoP+GOgC7hv9SIwA9bv8FDAAHWf9+9f88Rv+a3f9gNv9Vx//cKf+Vsv9VIv/un//oHv/ajv99IP9VgP8TJP9sdP+hK/+ra/9yOP8iZP+ISP9fXv9iXP/kW//6dP+MXf8Hkf83Yv8rsP8Tav9g0f9tdv/w8//Whf+CFwDkmf98OQCZr/9hWABYxf/DdADE2P9BjQB06v8doQB2+/8+rgAVCwBrtABDGABvtQByJADosgAaLgDUrAB5NwDAogBAQABplgB9RwBVhwA9TQCbdgDBTwCUYwB3TwA+TQAeTgCzNQCISwCMGgCpSABr/v8/QwBq4v/tPADnyP+INQCRsf/0LQDznv/nJACdkP+IGADwhv/gDAAigv/q/v/1gf+B7v8+hP8I3/8uiP8E0f+Ji//Gwv+Gj/+ztf8FlP/Zqv9Zmv9Wo/9Lov9pof/Xrv/1o//tv/+Lqv8z1f/ktv+p7v8Hx/8dDgA12f++MACN7/+4VQCiAwCZeQDfFABAmgCNJADTtQCmMwCEywDLPwBO2QDJSADp3gDmTwBt3gAVWAB21wC3YABTyACxaABhtQBkcQCsngCxeQCZhwCNfwDYbgB5gQBiVACnfgDBOACSeAA0HQAdcgCWAQAUaQBV5P+HXAAXx//TTQDuq/8BPgB/kf/CLQAIef+XHAA9ZP8FCwBOU//7+f92RP+E6P8iOf/v1f/1L/8Sw/9OKP9Tr/8rI/80mv8qIv+yhv/5I/83df+WKP+1Zf/NMv+eWf9oQ/80Uf92Wf8bTv99dP9/Uv+LlP84Xf9guP+IbP/J3P92f/+EAABHlP+TIwCdqv/URAALwP+NYACa1P+veQBq5/8PkABV+P/5oQDWBwDPrgCgFQDTtgBSIQDTugDeKwDMuwCPNgDiuQDPPwDSsgAyRwCkpgD0TQAIlwBNVACpgQDCVwChZgBeWAAISABVWQArKQBIWQAsCwCMVgAZ7/9xUQCj1P/uSgB/v/9/QgCPsP8NNwCOpf9LKQB2nf/pGgALmv/0CwA6mP+q+v9Fk//S5//mjf+z1v/QiP+Rx//Ig//0uP8bgf/8q//ugf86pP9Nhv8rof+wkP8hof9Io//qo//duv/Vqv+w1/9Vtv8K+f8bwv8qHgCezv+kQwC93f/NZwB07v9diAA//v8iowBzDgBEuAApIACLxwBDMADazwBkPwDZ0wArTgDu0QAgXgCiygDQbADvvgAYeABQsADQfQDknQDxfgAyiAB2fQBQcAC/eAChVABocABeNgDuZQDcFgBqWwB89v+QUQBx1/80SAAqu/+EPgCyoP/fiAAlyf9rlwARxv/xoADrw/9GpQCgwf/nowATvv8XmwCJuP/oiQCysP9NcwAWqf/yVgDpof/JNQDem/+GFAAbl/9U8/9jk/+R0v+kk/+LtP8hmf95m/+1of/Lh//7q//QeP+nt/9Wbf//xf+iYv+B0/8rXP/r4f8TWP/58P/dUv+n//+8Tv8xDADZTP81GACVTv8TIwCJUf/KLAAHWP+3NACVYv+vOwA8cf9YQQAuhP/tRADkmv8VRADks///PgCbzf80NwBI6f+QLQBKBQDTIQAsIADDFQAeOgB5DABiUwA3BQCXawCJAQDggAClAwDTkwDzCQDEogBWEwCIrQBdHADdswArIgDptgCtJAB7tQBmJQDurwCiIQAJqABZGABCyQCWSwCmtwCzPgDEogAsMgA9igCtJgA0bwAYGwDpUADOFAC5LwAYEwBpDwD7EQBa8P8tEgDp0v9NFQAouP+fGQBcoP9nHQDUi//iHwBXfP91IACPcv+eHgCTbP8cGwDGa/8+FQD1b//BDwCheP+PCwCzgv9jBwCBjv9IAgALnf8C/v9Iq/88+f87uP+K8/+xxf++7P9S0/8F5v/o4v/D3v9q9f8Q2P87CwC30f+AIwCTzv9FPwAyz/87XADy0f/tdwD51v9qkgCs4P+NqQDV6v/GuQC48v8RwgDZ9/9swwBO+f9zvADn9/+XrQCY9v8mmABz8f9NfQB95/9nXgCM3f98PgBJ1f+WHgBPzP8t/v+txf8F4P9Hwf8Wxf+Vv//srP+vwP/Llf8GxP+vf/9/yP8ga/+Iz/8uV//62P8DRf864f+QNP9O6P+qJv/u7v/6HP/n8//kGP+n+P9cG/8J/f9DI/+rAAA3MP8+AwCAQv9CBQCqWf9ABQC9cv/XAQBkjf88/f9Yqf/v+f8Hw/989//93P9/9f+5+f+09P+4FQCi9/8aMQB3/v9TTADlCAC/ZgBwFADxfgBGIQCFlQAILgD/qACqOADCuQCuQACFyAC2RADi0wDPRADH2ABMQwBk1wBNPwBx0QCJOQC3xQBdMwBhsgCtLQA1mQDSJgBnfADdHwACXQCQGgDnPAAcFgD+GwDSEwBk/P/OEwDv3/8zEwCgxf8aFAAfrv+dFgB7m/+cGQCzjP+eGgCfg/8cGwB8f//vHQBsf/+aHgBzhP8yHwBqjP8aIABglf9yHwAYnv+7HAAtp/9nGADXr/8KEQDruP/hBQAwxP8m+v/v0v/z6/+Z4/8W3v/49f+O0/8TDQC0y///KACxx/8CRQAbyP+bXwC1zP++eQA+1f9nkQAS4P/KpAAY6v8IsgAD8v/8uAC99/+iugD8+f+OtQC6+P9iqQDk8/+mlwCx6//wgQB+4v9CaQBj2P82TgCXzf+JMgAdxP/aFwBnvP8f/f+BuP+Q4P9bt/9Txv8huv+WrP8/wv/vkf/8yv/Ud/8q0/8FXf/C3P+BRf8S5v8uMv/b7P8DI/+08f+ZGf/H9f9bGP8y+P85Hv+r+v81KP/S/P8wNf9q/v/zRP/DAAAxWP8fAwD5bf8lAwA0g//6AADUmf9W/f/Ksf+4+v/Pyv9t+f/G4/8s+P+m+/9u+P+gFQBI/P94MAC7AgBtSgDVCQBIYgC1EwDPeAB5HwDcjgDbKgAnpABnNADVtABePACvwAAAQgA/xwDiRQAhxwD+RwA7wACORgA0tAADQgA6owATOgBgjQCGMgBrdAC9KgADWQBnIgCSPQB7GgBaIQACFQB4BADeEQDI6f+0EgAX0v/qFAC8uv+EGADCpv/DHQCgmf+OIgCTk/8FJwCzkP8fKwAlkP+/LgBskv8PMQD0l//HLwBRnv/fKwDko/9FJQCiqf91HAC7sP8GEQA1uv9ZAgC6xf868v9Z0f8W4//o4P/G1f/F9P/ty/9GCgD9xf+wIgCJw/+FPQBixv+pVwAPzf+fbgD71P8RhQCN3f+EmADZ5f+LpgDU6/8TrwAB7/8dsQAr8P8YrgDI7f9dpQDl6f9YlgCF5P9HgwC23f8NcAB41f+UWgDQzf80QgA2yP9bKQCBxP9wEACjwv/N9//zxP923v8Fyf/bwv8xzv+lpv+e0/9GjP+o2P//cv893P+DW/9u4P8ASf+Z5P+SPf8q6P+qOP877P/JNv9F8P8IOf+39v8YP/+N/v/gSP/9AwAcVP9PCADNYP8ACgB4cP/2BwDOgv8iAwC2lv/F/P8pqv/O9f+zvv9s7//o0//G6/9/6v8F6v9fAwDc6f/wGwD77f9GNQCl9v/STgDCAwATZwDdEQCBfQBVIAB8kQA4LgAuogBAOgAXrQA0RADcswDPSQD/tQCVSwBesgCbSgCzqQCeRAB/nQCZPAC6jQAMMwCQeQDlKADOYgBQIQBfSQCqHADjLQBPGQBlEQAAGACq9P8MGQCp2v/JGwBjxf/nHwC4s/+jJACIpv/tKQBNn//LLgChmv89MgACmv9lNABEnP9DNADpnf+mMgC1n//NLgCLof+hJwBvo/+cHACKp/8tDwCDrf9HAQAutP8A9P/qvf8D5v8ZzP+52f9n3f/P0f8Y8f97zf/bCABSy//PIgCEy/8uOwB8zv/nUQDQ0/9cagCX2f/2fgA23//0jQDx4v/+lwD85f8hmwDs5/+imQBh6P9ElQCA5/+PjQCo5f9ogwBD4/+CdwDP3v8JaQCg2v8rVgAY2f9XQgCO1/9QKwAp1f/UEgAO0/97+P9j0f9Q2/+u0P8bvv/r0P/dof8v0v+sh/8w1f9ycf9q2f8LYP9I3v/bVP9G5P9xTf9+7P/pSf/U9v8mSf+6AAAWS/9vCAD1Tv9ADgC1Vv+HDwA9Yv+eDAC/b/8eBwDQf/+U//9BkP/v9v9JoP807v+7sv9z5v+Vx/9i4v993f+r4f+K9P+/5P+fDwBg6//BKgDe9P+0RACOAQBOXQA8EADpdQDmHACJiwCzKQCpnABrNQCAqAAYPADtrwCYPgDYtAAWQAAltgB8PwDwsADROwDVpQA6NQA0mABFLQD2hwCWKACocQAOJQCZVwA/IQDHPADjHgCjIgBEHgBGBwAeHwAp7f9nIACL1/+hIQBYxv+bIwCEuP86JQArrf9/JwCHpf9DKgBhof/FKwCEnf+oLADMmf8gLABvl/82KQDrl/9mJAAym/+ZHQDCn/9nEgBApv8pBgBOsP8m+v/Qvf+W7v+2y/9U5P8V2v9Z2/9e6/+u1P8lAAAJ0v+WFwAh0P/9LADsz/8sQQB40v84VgAy1/+YaQCw3P+udwCM4v+agABi5v8thwDp6P+EjABq6v8XjwAo6f87jQD25v/WhwAq5P/3fwA/4f/PcwCa3v+gYQC72v80SwC41v8dMgAm1P9/FgBb0v/S+P+z0P+72v9M0P94vf9D0v8Zo/+Z1f8xjf/52P8Xe//B3P/cbf+W4v9yY/8H6f92W/+K8P9HVv92+f+wUv/LAAB9UP8NBQBwUf9ABwBOVv+2BwCWXf+uAwACZv8e/v9Ib//I+P8Ue/8f9P9Xiv+J8P+jnP9H7f9rsf8C7P9fyP/F7P/44v/77/86//+r9v9eGgDg//87NAD9CAA3TQDYEgBtYwAhHQBqdgD9JACfhgCEKwC0kwC9MQDZnQC7NQAopgBlNwA3qwCAOAD7qwAkOAD/qADONQAkogB2MgBKlAA8LgDggQCBKgBabQBnJwDAVACmJAByOgDCIQCLIQDdHwDECQBVHwD18f+cHgCn3f9WHgBJzv8HIABJwP9QIwDUtP9TJQClq//iJgBdpf+aJwCQo/9KJgBZpP+jIwCcpv8jHwBeqv/IFwDVsP/lDQBsuf/ZAgBswf+A9//xyP917f/Y0P825P+r2v/z2/8y6P9U1v8E+P+w0v+5CQDp0f9DHgBD0/8+NADM1f/vRwD42f8DWgBc3v/MawAk4v9wfABR5f8figBv5//EkwDd6P/ymQDk6f9dmwCx5/97lwBT5f/4jQCe5P9NfgBl4f/uaQD03P/tUQBB2f8GNwBc1f+mGgBi0/9N///70v9V5f/Q0//ozP/e1f+ht//42P+2pf8g3f+PlP/T4f9OhP+Y5v8MdP8i7P+GZP/a8v+dV//a+P8jTf8D/v87Rf+tAQCpQv82AwBdRP/SAQDtSP9q/v+2T/8w+v/sWf+K9/8CaP9J9v9Pef+09P+LjP9v8//kov8+8/9mvP8f9f+w1f8f9/947P+1+v8yAwC/AQDkGAB4CgDILABNEgA+PgCdGQA1TgDVIABgXgCvJwB+bwDiLAB3gACFMQACkACDNQDVnADXOACkpgAzOgBlqgB+OQBMpgDaNgCimwDsMgBXjQAFLwCxeQD7KQCNYQD+JAAISQCUIADiMADBHABIGAAZGQC3AACaFgBN6/+GFgDL2f9YGADByv9aGgBIvv9FHQBxtv8rIADTsv80IgBbsv+lIQD8s/+lHwAVt/8WHABIuv+1FQDZvf//CwAIwf9LAQBQw/8D+P9Yxv+W7//Xy/+05v8o1P/J3v8i4P9r2P+u7/8y1P+mAgAG0/9mFwBI0//LKwD31v8pPwAf3P+pUgAS4f8OZQAs5f9IdAAW6f98gQB07P/xjADb7v9bkwAU8P+jkwB37/90jgA17v8ugwBT6/+ucwDl5v8GYwBF4v8oUQCE3f+JPQAd2f+5KgDf1f+BGAAD1f9/BgCC1f8H9f+k1f8Q4/+p1//Izv8y2v+XuP9K3f9coP/Y4f/Chv+H5v/8cP+e6v/ZYP8A7/8gVP/I8v/pS/8i9f+4Sf/x9v8BTP8o+f+6Uf+F+/+pWv+7/P8IZ/9j/v/6df8xAACchv84AQBdmP94AADQqv+g//+7vf9s//8Dz/+PAAAg3v+BAgCF7P9tBQDM+/90CwC2DAAmEgAHHQBsFwB6LgCfHgDlQgBOJgALWACVLQA6bACiNQDMfQDcOwD/jABGPwDElwBDQQAGmwAYQADLlgC2OwCxjgBsNgB8gwASMAAjcwAqKQDuXgCDIAD/SQA5FwAKNQDGDwCIHwDQCgDrCQC6BwAA9f9nBwBn4/80CgAG1v+SDQDnyv8CEgDJwv+0FQBsv//VFwCdvf/PGADMuv+WGAC5uP8sFwAlt/8oEgD5tP+lCgCKtP+bAgBQtf9d+v+Vt/8K8v/Gvf+q6f+5yP8g4/8Y1//R3v+05//g3P8S+/+p2/+ADgBF3f92IQCH4f/oNACG5f8MRwAv6f8mVgBY6/9MYwBE7P/ybwDR7P9eeAB77f/YfADi7P+nfQAw6/8megCj6f9xdQBk5/8TbwDj5P8dZwDR4v9iXgAl4P95VABW3f++SQDc2/9GPgC52v9+LwCc2P+cGwCt1/8OBACx1//Z6f+l2P9Uzv8L2v8ws//y2/+Omf9y3v+Gg/8h4//pcv+f6P95Zv8b7P+AX/928P+CXf969v/wXf/C+/9xYf+PAABlaP/8BQDfcf9MCgCke//0CwAnhv/2CwCHkv/nCgB6nv+ZCQC7qv/DBwDdt/+7BQA6xf99BQA31P9DBwAK5f+PCQCG9/9pDADuDACXEQDkJADKFwAzPQAzHwBhUwDSJwBpaABSMACzegBpNwA8iADXPAA2kAAOPwDikgB6PQC9kQC8OgCujADSNQC4gwD0LQBZeACYJADUagALHADTWwD4EwDRSQAjDQBCNgCWCQAfIgBWCADcDQDDCAA//P/HCwAC7v/9DgAF4f/nEQAD1v+KFQAyzv9/FwBvxv+cFwCQvv9JFgBzuP/fEgAPsf+5DQAJqv9iBwBTpf/W//8epP+5+P8Jp//W8v+yrf9d7v8gt/8g6//Jw/+k6P+20/9E5v9m5f+o5f8U9/+S5v8eCQCD5/+xGgBg5/+xKgB15v/XOAD15P+qRgBE4/81UgBu4f+dWgDE4P+QYACV4f9kZACc4v9NZwDe4/8oagDA5P84agAr5v8eaAAc6P+1ZQD75///YQDR5v+sWwAC5v9LUABd5P8JPwDa4P/PKADl3P8EDwC72P9u8/+O1v+H2P+C1v9DwP8y1/94qv8D2f/ImP8l3f/ei/824v9bgv8R6P96e/8G7/+5d/9a9v9Ldv/C/f8Xdv82BQBLd/+NCgArev/yDQBYfv+eDwBKhP8PEAAtiv9dDgAwkv/JCwDCnP+PCQDlqP/GBwCetv+UBgC9x//tBgBF2v+ZCADn7/9DDADNBwBPEQCnHwCbFwBSNwDIHwAkTgBiKADNYgDlLwAicwAzNgAdfwCMOgAtiACsPAC/jQAiPAApjwBUOQBcjQAhMwASiQDAKgApgQBfIgAvdQAFGwA7ZgCAFQBSVQBREQDiQwCjDQBLMQCRDADZHgBHDgCuDgCuEACB//+XEgCk8v/SFAAJ5/+tFQDQ2//2EwDz0P8jEQB9xv/BDQBzu/82CQDYsP98BADXqf+T///ipf8a/P8Wpv/D+f+Yqv/I9/+YsP+R9f8muf/H8/+3xP/s8v+O0f+d8f8D3/857/+Z7f8U7P87/f+G5/8/DACx4v/TGQCV3v+lJQAX2//mMABy2f/WOwAh2v8xRwA42//QUADw3f/uWQCa4v8qYwCx5v+GagAA6//WbwAh7v9/cgDc7v83cgDO7v8jbQCC7P95YgAE6P8UUgBe4//MPADK3f9ZIwD31//CBgDS0//I6/+30f/b0/9S0v9uvv/71P9HrP+o2f+mnf8J4P8Wk//s5v/Tiv/K7f/xhP/H9f+MgP87/f+4ff95AgA7fP+QBgCLev/lCQAQev+HDAAefP8tDgBff//SDQCggv9VDAA4iP9hCgC3kf9FCADznv+7BgByr/87BQBgwv9DBQD01v8xBgBN7v+LBwD1BgAZCwCfHgDdEAB6MwCFFwArRgAIHgAbWADvIwAVZwB7KQBKcgCZLQDAeQBJMACLfwDdMABwgwDYLwAbhAALLQBcggDbJwBgfQB/IQCbdAD4GwBGaAAFFwDiWQAQEwD4SQBDEQDPOACGEQDfKACAEgAXGQDiEwDVCABLFQA++f9UFgBC6v8WFwAU2//MFgAczP8vFQDtv/+OEwB2tv8MEQDzsP9oDwB6r//FDgDksP/VDgAStf/JDgCgvP+KDQDOxf8QCwCuzf/VBwD91f/1AwDj3/8s/v/H6v+/9v/09P+E7//6/v9u5/8fCgCp3/9HFQAw2f96IQBB1f9FLgA+0/87PAA00/+8SQCh1f81VwA/2f9/YwAk3f9ebQAx4f9HdgBN5P8tewDL5v+1egAa6P/FdAAq5/+saQDe5P/NWgDN4f+iRgCF3f+5LgAk2f+tFgAq1v/2///r0/986v/70/+01v+C1f/NxP8t1//MtP+G2/+rp/+M4f/7m/+Q5//+kP+A7f/lh/889P9HgP8B/P/Nef/HAgCsdf/dBwCNcv85DQDncP/7EQAlcv+3FADodf84FQAXff8cFAATiP8dEQD6lf9yDgAdpf+WCwCztv9DCAC9yv/PBADb3/8iAgAY9P/8AAB4BwAdAQBKGgDcAgBsKgD0BgAvOQAbDADnRgDdEADsUgClFgC5XQCdGgAjZwARHQCEbwBSHwBPdQCvIADUdwCHIABVdwDOHgDtcwB8HAClbQBcGgANZADVFwDDVwDFFADaSAAIEwDzOACiEwAqKACMFABXFgAxFQB7BABrFQC88/+qFgD/5P+cGACp1//VGAD2y/9DGAAjw/9nGQCSvv8hGwBrvf8SHABnvv8BHQAuwv+YHQDWx/8PHQAfzv8SHADs0/9oGQBX2v/fFABh4f+yDwDW6P/vCQB98P+AAgAB+P8a+v+W//8U8v+6CQAi6v8pFQBy4v9oIQA33P+7LQAI2P9fOwDY1f8bSQCV1f/oVgCS1v/8YQD11/9cagDH2f8XcADw2/8IcQAc3/97bQBn4f92ZgBZ4v8tWwC24f+JSwAa4P/GOQAA3f/PJwBT2f+kFQDy1v8/BAAW1v/98v9o1v+B4f8I2P+n0f/A2v9Gw//j3f8Etv9U4f+8qf9J5v8inv8F7P+Kk/818v8Div/e+f9cg/9jAQDAf/+UBwCXff9cDQBZff/EEQDPf/9LFADXhf89FQAfj/+fFACXmf+IEgBtpf9aDwBes//8CwCqwv+4CACu0P+WBQBK3v/6AgBu7P8ZAQDG+v/yAAACCQA7AgB1FgAjBAAYIwCKBwBkMAB/CwAyPgDvDQDdSQCyDwDjUwAfEgA4XQAjFAAYZAD5FQAtaAADFwCqaQByFwCMZwAzFwCEYgD1FQApWwCOFAC0UABtEwDMQwAMEgAqNQAeEgCVJQAuEwB5FQAUFABQBQBQFQDH9v8OFgB56v+7FQAM4P+dFQAt2P9vFgCf0f9cGADSzf8lGwBAzf+BHQCnzf8nHgBmzv+MHgAa0f/9HQBR1f/9GwBH2f8xGgDo3f/vFgBe4v/0EQDR5v/hCwBh7P9PBQCO8v8Y/v/Q+f+/9f88AgDX7f9xDAB35/96GABp4v+WJAAC3v8sMQA42/+fPQCZ2f8xSQCp2f/NUQBv2/9nWADi3f9fXQDl4P9mXgBX5P/nWwCQ5v98VgCQ5v8pTgDd5P+ARACg4v8POQDZ3/84LADw3P8bHwDU2f9pEgDa1/9nBQA31//B9//j1/8X6v9b2v8E3P+v3f8azv/C4f9IwP/O5v/Msv+27P9Opv9e8/8zm/+q+v9ikv/HAQBai/+cBwByh//9CwAVh/8rDgAqif9bDwBRjf8AEADjlP8nEABunv+JDwCIqP9QDgARs/9rDAAUvv/3CQAtyf8pBwAQ1f8RBADO4f9vAQCx7v9dAAAy/P8LAAA7CQCvAADOFgCJAgDRJAA4BQARMgD6BwD9PgDKCwBDSgAyEACZUwBnFADJWwCbFwAcYQAJGgDQYgBBGwBSYgC7GgBxXwAwGQBEWQD3FgD2UADwEwDXRgAgEgBsOgBHEQCALQAnEAA+IADuDwCuEgCeEAByBQCzEABX+f8WEQCT7v+3EgD65P/jFQCH3f/VGACD1/8uGwDe0f+mHQCXzv8mHwD7zP8lHwC7zP/BHgChzf84HQAmz//KGgAS0f86FwA+1P/CEgBy2f8YDQD03/99BgDk5/8C///U8P+l9v8Z+v907v8hBQAx5/8BEgBj4f/uHgB93P/6KgB/2f+5NQAd2f/gPwDF2f/pSACs2/8bUAC23v8VVAAU4v+HVQBA5f9gVgAW6P+5VACE6P9QUACQ5/+WSQAY5v+BQQCi4/8VOACu4P83LACd3v98HwAM3f96EgA+3P91BQA13P8A+P9Z3f/V6P8J4P9u2v+24/9KzP+o5/+svv+67P+Msv9O8v+5p/+O+P9Rnv9C/v/zlv8nAwBCkv8ACACPj//GCwAkj/9JDgB8kf8qEACglf9zEQAMm/8fEgCHof/NEQA7qf8AEABes/+GDACHv/+VCACgzP8HBADz2f9k//+05/8K/f9B9v+8+//uBAAN+//JEgDf+/+qHwBp/v+hKwDqAQDRNwCbBgCTQgATDADfSgArEQA5UQAXFgA0VgA8GQBmWQDaGQB+WgCaGADoWABpFgCYVAAlFACJTgCsEQCfRgCcEACrPABMEAA4MgCwDwCZJwB3DwA5HABCDwApEACUDwBDAwAGEQBZ9/80EwAM7f9QFQC95P8NGACZ3f8qGgAl2P/NGgBE1P9OGwAu0f8RHAAxz/87HABVzv9VGwCezv95GgDEz/8ZGQDE0f8rFgC31P+AEQAk2f8ECwCn3//VAwAs5/9s/P9e8P8N9P9E+/+b6/80BgCt5P/AEQCE3/+9HQDL2/+WKQAj2v9vNAD82v9TPQBO3f8jRQAb4P+cSwBl4/9tUAC/5v9VUgBW6f+4UQBN6v+3TgDs6f9/SQD65/9xQgC+5f+bOQAe4//5LwBa4f92JQBg4P8cGgDt3/91DgCx4P8HAwBs4v/Y9v+W5P9y6v/x5/+A3v9M7P/K0v+08P9bx/9o9f9GvP9X+v+Lsv/e/v9tqv9yAwDVo/88BwD4nv82CwBwm/8KDwBMmv+xEQCQm/8LFACjnv8NFQDVov9eFAC5qf92EgDVsv8YDwATvf9gCgCcyP/SBABt1P/i//9U4P/4+/8S6//X+P+99f+S9v+FAQCO9v/ADQBT+P+OGQDq+/+kJABvAACYLwBOBQASOgBnCgACQgDYDgDRSAA3EQDZTgDMEQAsUgC0EQDBUQDWEACSTwBKDwAZTAB3DQD0RQDrCwBgPgAMCwBLNQDCCgBaKwDjCgB/IQDCCgB3FgD2CwDDCgDqDQBaAADeDwDa9/8hEgAh8P99FAAB6f+lFgCr4/86GABw3/+6GQCn2/9SGwBZ2P+PHAD61f+VHQD71P+tHQCo1P+QHAAQ1f8CGQD61v9MFACY2v/cDgA73/+LBwDT5P8///+26/8P9/9N9P+H7/+R/f+s6P/dBwA44/+oEgC33/83HQAc3v+bJwAD3v9eMQAn3//6OQCW4f/QQACR4///RQCx5f/eSABF5//pSADa5//HRgCX5/9gQwB95v8KPwBI5f9hOQBg5P+SMgCn4/+PKgCX4/9HIgBN5P/hGQA+5f8EEAB35v/xBAD05/+L+f/o6f+j7f/d7P8q4f+l8P+61P/z9P/2yP9b+f8xvv9+/v/JtP8cBABPrf+rCQDAp/+VDgCGpP8BEwDOo/8HFwAupf/7GQCDqP8DGwB0rf9JGgBFtP+GFwBwu/8XEwCfwv+VDQDdyf/KBwDS0f9GAgAx2v/7/P/64v9J+f/k6/+h9//H9f+W9/9yAACa+f+VCwDx/P9IFwCbAAAdIwBRBAAXLgAECACMNwD3CgB+PwDdDAAzRQBEDQBXSADfDAA0SQBJDABbRwAmCwDuQgDHCQDvPADwCACHNgC4CACjLgB7CAAkJgBSCACEHQCzCADFFACnCQCoDAASCwCJBACDDABv/P9WDgAk9f+IEABh7v+oEgC36P+fFAAu4/8KFwB43v+bGQB22v/JGwBz1/8kHQCO1f+NHQB91P8aHQD81P9+GwAC1/8gGAB82v+VEgAX3/8iCwDb5P9PAwAh7P/8+v939P9f8v95/f/d6v+nBgAa5f8PEAC24P9RGQAa3v/zIQCI3f+MKQCY3v9RMABM4P/6NQAF4v9VOgDg4/8yPQAr5v+ZPgAF6P+CPgB76P8zPQAc6P8yOwCh5/9rOAC65v85NABf5f/SLgAw5P/aKAC04//FIQCY4/8IGABu4/9NDQDO4/8GAQBI5f/u8/+L6P8R5/9M7P9L2v9Z8P+vzv969f8Axf9n+/+3vf9CAQCPuP84BwDItP8cDQB7sv92EgBgsv8wFwCis//9GQBRtf8rGwCeuP+xGgDpvP8oGADowP9wFADNxf+VDwB5y//0CQBg0f9CBACQ2P9j//8n4f/s+/+u6v9i+f9C9f+U+P9+AAB4+f+zDACz+/+/GADp/v/YIwAjAgB3LQDfBABvNQBdBwBbOwAdCQD/PgD0CQBBQABxCgBtPwC0CgDPPQAoCwAsOwASCwCnNwBpCgDAMwAFCgC4LgAwCgDiKAA9CgCBIgDLCQDzGgD0CQDGEgDBCgCRCgB1CwATAgAbDAC5+f/5DQCt8f/REAAy6v+9EwAs4//FFgAq3f+hGQBO2P8vHAB51P+hHgCM0v/tHwDx0f/1HwAP0/9oHgDq1f9lGwDp2f81FgDZ3v9rDwA75P+hBwDu6v+F//+I8f/e9/9e+P8J8f9W//9+6/93BgAX5//xDQAm5P9RFQBK4v+tHAAm4f8uIwBi4f/qKACy4v9ELgD54/+hMgCE5f+SNQA85//qNgBX6P89NwAi6f/iNgC96f/uNQAG6v/4MgBz6v9zLgC36v8MKQBJ6v+yIQCD6f+RGAA16f+uDgBE6f+/AwBT6f9f+P/v6f/b7f/w6//W4/8v7/872/8B8/9Z1P9Y9/9qzv/h/P85yf8sAwCQxP/VCAARwf/mDQDbvv8TEgCCvf/yFAAZvf/uFQBxvf8JFQAUv/8lEgDXwf9DDgCcxf/lCQCYyv/xBAAi0f/z///t2P8q/P+F4f/M+f9t6/8Y+P/r9f9y9/+IAAAS+P/MCgA3+f/sEwD1+v/PGwAb/f+aIgA6///FJwCCAQCqKwDCAwCbLgCKBQCNMAATBwC+MQDTCAApMwDuCQDjMwD0CgAcMwB1DADdMQCLDQBwLwDiDQCHKwDVDQAYJgDBDQBYHwCRDQDfFwBhDQAJEAAKDQC7BwAVDQCu//9ADgBw+P/nDwC38f+vEQBN6//SEwD15f9PFgA84f9+GADL3f8UGgA23P8BGwDv2//LGgBu3P85GQAA3v+CFgCb4P9NEgCQ4/+8DAAe5/+JBgBE6/8bAAAL8P/g+f8j9f9C9P/o+v8U7//eAAC66v8BBwAn5/8XDQD85P9xEwDB4/9kGQCc4/9YHgBb5P+iIgDF5f9tJgB75/+xKQAS6f+tKwB36v+ALADd6//ILACp7f8+LAAe7/9VKgCe7/+oJgC87/9dIgCy7/8dHQAN7/8WFgAI7v9GDgCx7f9+BgBl7v/X/v+87/9+9/+R8f/H8P/18/8h6v8y9/8K5P8g+/9B3v+p//822P83BADc0v9PCAB3zv/GCwDMyv9vDgDjx//kDwCdxv9QEABxxv+CDwCZx/+ODQDPyf9PCwD3zP9rCACE0f/3BACr1/94AQDm3v/o/v8X5v/m/P+Y7f84+/+d9f92+v/f/P9L+v/CAwAK+v9OCgD4+f/rDwDW+v9xFABb/P/GGABr/v+kHACxAAD7HwC/AgCbIwAOBQDmJgB5BwDLKQCDCQApLAA4CwDcLAChDADEKwBwDQB8KQCSDQAYJgBZDQBdIQB9DADyGwDBCwAiFgA2CwDODwDGCgCCCQBFCwAPAwCEDAD//P/KDQCH9/+uDwCS8v/jEQAq7v/pEwBG6v/1FQDV5/9CFwCo5v+JFwDf5f/2FgCx5f96FQAv5v+DEgD15v+8DgAu6P+eCgAk6v+TBQC57P+r//8z8P/x+f+z9P/u9P9j+f9i8P8A/v9y7P8TAwBt6f8bCAAx5//aDACK5f9VEQDc5P9XFQBD5f+QGACQ5v+MGwBM6P8PHgAn6v/zHwDk6/9tIQDV7f//IQCH7/93IQDE8P8ZIACh8f/IHQBA8v+sGgCc8v/jFgCg8v8vEgCL8v8cDQAX8/88CAAa9P86AwA79f/W/f+39v9I+P/z+P+58v+E+/8Q7f9S/v+n5/9FAQBw4v8+BAC+3f8KBwC42f82CQCQ1v+YCgBc1P+4CwDY0v+MDACH0v/LDABl0//jCwC/1P8eCgBM1//1BwDY2v9hBQAD3/9pAgD/4/+Y//+d6f/F/P9M7/93+v/I9P9t+P/i+f/z9v+d/v829v8PAwDw9f+WBwCM9v+qCwAh+P+XDwA5+v/tEwC6/P9RGADk///9GwDKAgDmHgAQBQCvIQBRBwDpIwB3CQB0JAAGCwDjIwDTCwB8IgBPDAA3IABoDAAVHQB2DACkGQCYDAC9FQCFDAB8EQCzDABkDQA1DQDKCAATDgDmAwAaDwAQ//9vEACY+v/REQCC9v/nEgAI8//+EwAb8P+zFADa7f/mFAAU7P+GFACp6v9IEwDJ6f/1EACJ6f9LDgDn6f/kCgBR6/9HBgB87f+SAQAa8P8Z/f9g8//A+P8W9/+j9P/L+v+n8P+K/v9q7f8aAgAW6/91BQCq6f/LCACm6P8tDACR6P8zDwB06f9rEgCZ6v+1FQDo6/9WGAA27f9CGgB67v+mGwCi7/8XHADC8P+wGwDj8f+4GgDd8v/OGAAI9P81FgDJ9P9SEwA59f9MEADz9f/tDADQ9v/0CAC/9/+SBAD++P/l//+r+v8O+/9l/P+/9f8//v+28P9YAABc7P84AgAF6P/gAwCw4/+VBQAy4P8UBwB13f9yCAC62v/WCQDo2P9bCgDP2P8LCgCH2f9TCQAH2/8WCAAy3f8PBgD+3/+5AwA84/83AQDL5v+b/v+I6v8F/P8X7v/G+f/q8f8h+P+a9f9m9/86+f9G9/9e/f+i9/+2AQBz+P95BgAa+v9DCwAZ/P/YDwAn/v8OFABnAADHFwCfAgDEGgBgBADfHADsBQBtHgBiBwBoHwByCAAwHwA1CQApHgDJCQCNHABBCgCGGgCpCgDMFwAkCwCxFABwCwA7EQDBCwCjDQCfDADQCQCxDQDEBQCEDgCtAQAxDwA1/v/fDwDm+v83EACj9/+JEACM9P+oEAAw8v9DEAA28P9aDwCn7v/iDQDv7f+QCwD57f+zCADS7v9rBQA/8P/0AQB98f9L/v/08v/L+v/V9P+G9//e9v979P/x+P/X8f+Y+/++7/+o/v8/7v/vAQAa7f9lBQDK7P+oCAD/7P8PDABh7f+kDwAW7v/LEgDY7v91FQAP8P8xFwBZ8f8rGADF8v/FGAA39P9rGACK9f9zFwC09v/+FQDI9/8kFACO+P/eEQAT+f81DwCy+f9FDABa+v/pCADy+v9DBQDJ+/8aAQDI/P98/P/7/f/f9/9N//9N8//hAAAP7/9yAgAB6//8AwAT5/9hBQDE4//IBgA94f/TBwC+3/8vCAAf3/8PCABK3/+BBwAx4P9xBgCG4f/pBABg4/86AwBu5f91AQCZ5/+6//8G6v8M/v+S7P+8/P8g7/+L+//v8f+g+v8E9f9R+v9w+P+L+v9k/P89+/+LAABH/P+VBAC1/f+qCAAA///RDACFAABEEABGAgBAEwAgBAC4FQDWBQDJFwBFBwAfGQBECADRGQDzCADlGQCACQBEGQDpCQD9FwDaCQA+FgDrCQAzFADrCQC9EQApCgDGDgBqCgCnCwC0CgAcCADcCgBPBADcCgBxAACxCgDY/P9pCgC4+f9pCgC79v9oCgBU9P8iCgCg8v9lCQCC8f9OCADd8P/OBgDJ8P/MBABa8f+3AgBM8v90AABI8/8b/v9v9P/J+/+j9f9p+f899/8M9/8/+f8P9f+D+/9T8/8I/v/U8f+HAADn8P9JAwBi8P/+BQAo8P92CAA78P8kCwCg8P+4DQCX8f/iDwDy8v+MEQCa9P8REwAm9v9FFACX9//TFAC6+P/XFAB3+f9sFADV+f+hEwBW+v9eEgDZ+v+mEAAd+/+fDgCk+//rCwBG/P+vCADj/P/hBACT/f/sAABB/v/k/P/y/v+A+P+i///m8/+nAADA7/+1AQAq7P+9AgA36f+LAwAI5/84BAB85f+kBAB65P+hBABa5P9WBAC65P+4AwBq5f/jAgDp5v8YAgC16P87AQBZ6v9OAAAS7P9k//9A7v9q/v/D8P97/f8E8/+7/P+h9f8B/P/W+P+/+/8f/P/0+/9O//+p/P+AAgDJ/f+wBQAk///BCADHAABzCwB/AgDoDQBeBAAZEAAgBgAEEgClBwAhEwDHCADtEwBiCQCAFACvCQB+FAC0CQAIFACvCQASEwCHCQBzEQBtCQCaDwAnCQBFDQDrCABwCgCxCAA0BwB3CAAlBAB8CAD1AACOCADB/f+TCADl+v+3CAB2+P/OCABt9v+ACAC59P/kBwCK8/8uBwAJ8/8oBgAG8//IBABd8/8eAwD28/9iAQDs9P+2///s9f/U/f8j9/+a+/+a+P99+f94+v+k9/9s/P/i9f9S/v9F9P9VAAAA8/+UAgA48v+5BADu8f/VBgAL8v/SCACO8v/ECgCD8/+CDACo9P/WDQDQ9f/gDgDx9v/QDwDX9/+YEADJ+P/0EAB9+f/JEAAP+v9kEACi+v+lDwAr+/9PDgDR+/9tDACZ/P8MCgBD/f9ZBwCs/f9tBAD5/f9dAQBP/v8j/v/C/v/L+v9q//9y9/8JAABZ9P+9AADL8f99AQCR7/8bAgDU7f+ZAgCA7P8bAwCH6/+AAwAd6/+CAwBV6/96AwDY6/94AwC37P8XAwDy7f+DAgBG7/+3AQCU8P/NAAAJ8v+w//+v8/+A/v9c9f9S/f9l9/9w/P+0+f/K+//++/+W+/9D/v/c+/9bAACr/P+NAgDV/f+gBABK//+xBgDLAAC2CAA7AgBxCgC+AwDmCwAZBQDaDAARBgB0DQDGBgDJDQBYBwC1DQCeBwBZDQCkBwC3DACQBwDcCwBiBwCTCgAXBwDwCADLBgAJBwCUBgATBQB/BgA2AwCoBgA4AQC6BgAO///QBgAt/f/9BgCH+/8aBwAj+v8JBwD/+P+0BgA5+P88BgD09/+8BQAh+P/kBACN+P+zAwAl+f9jAgDY+f8KAQCU+v95//9u+//I/f+F/P8a/P+6/f91+v/a/v/2+P8oAACP9/+NAQB39v/DAgDB9f/bAwBG9f8RBQAg9f9OBgB19f9oBwAR9v93CADL9v9dCQCF9/8pCgA6+P/lCgAE+f9CCwDW+f9BCwCr+v9YCwCK+/84CwBc/P94CgAK/f9qCQCf/f8sCAAB/v+cBgA0/v/XBABO/v/GAgBP/v96AAA2/v8v/v83/v/z+/9x/v+q+f+s/v+d9/8F///b9f+N//9z9P8/AABN8//+AACI8v++AQAx8v9yAgAH8v8MAwD+8f+VAwBF8v/RAwDV8v+1AwBS8/83AwDJ8/9pAgBp9P+CAQBE9f9eAABc9v8k//+C9//w/f/K+P8D/f9F+v+A/P/T+/+J/P9S/f/p/P/d/v+L/f+ZAAB0/v9tAgCa///pAwDIAAAXBQDtAQAvBgD7AgAfBwC9AwCoBwBVBAAPCAD3BABvCABlBQDFCACeBQDSCACzBQCGCAC0BQAnCABiBQCuBwAGBQDgBgDABADXBQCFBADNBABTBACaAwAyBABGAgAeBADdAAAuBABo//9GBAAb/v9MBADw/P82BAD4+//4AwBJ+/+7AwDh+v9sAwDI+v/3AgDr+v9aAgAi+/+eAQCg+//CAABY/P/D/////P+k/v/A/f9o/f97/v8l/P8b///2+v/H//8A+v+RAAAq+f9SAQCG+P/8AQAn+P+8AgD39/+iAwDz9/+7BAAX+P+RBQBl+P80BgDG+P8GBwBS+f/eBwAV+v9VCADR+v+rCAC5+//gCADh/P/BCADp/f9KCACs/v+iBwBC//+YBgCW//9PBQCp///7AwCV//96AgBg///ZAAAr//9e//8D//8P/v/l/v+1/P/j/v94+/8b//92+v9+//+S+f8DAACo+P+1AADi9/+NAQBF9/9vAgC+9v8nAwBW9v+wAwAW9v/2AwAM9v/lAwAR9v+FAwAc9v/BAgBv9v+yAQAB9/+LAACg9/9t//+G+P9d/v+j+f+D/f/M+v8m/f/9+/8f/f80/f9S/f9F/v+2/f9j//9H/v+NAAD5/v9uAQDC//8SAgB+AACmAgAnAQAYAwDRAQCRAwBoAgAnBADxAgC0BABmAwAlBQDFAwB8BQAFBACeBQATBACPBQDzAwCEBQDRAwBRBQCvAwDVBACQAwA7BAB8AwCDAwCGAwCeAgCKAwCaAQB4AwCHAABYAwB3//8vAwCI/v8OAwDW/f/1AgBR/f/WAgAO/f+tAgD3/P94AgAR/f8pAgBv/f+2AQDP/f8vAQAW/v+fAABc/v/b//+e/v/v/v/I/v8G/v/r/v8T/f8M//8r/P9R//9Y+/+3//+s+v8qAAAe+v+yAACe+f9bAQBF+f8mAgAI+f8FAwDn+P/LAwAC+f+BBABp+f87BQAe+v/LBQAX+/8gBgA0/P9ABgBE/f8qBgBA/v/eBQAP//9VBQCT//+cBADX///ZAwDk///+AgDC//8eAgCA//9lAQAv//+6AADv/v/+///K/v9d///H/v/F/v/m/v8K/v86//88/f+///9p/P9jAACc+/8lAQDR+v/pAQAZ+v+JAgCS+f/xAgAY+f8bAwCt+P/8AgBp+P+bAgBE+P8BAgBk+P9EAQDQ+P93AABu+f/E//8e+v8u///y+v/B/v+/+/+Y/v+D/P+M/v9F/f+V/v/9/f+v/v+s/v/Z/v9H//8R///M//9n//9TAADU///sAABFAACAAQDFAAAaAgBKAQC1AgDXAQBZAwBVAgDjAwC9AgBVBAAXAwCkBABkAwDHBACbAwC/BAC1AwCHBAC7AwAjBAC2AwCkAwCdAwD9AgBpAwAzAgAbAwBnAQDQAgCYAACEAgDR//8/AgAu//8LAgCv/v/qAQBb/v/OAQAy/v+2AQAi/v+WAQAt/v9mAQBC/v8iAQBH/v/cAAA+/v+AAAAi/v/4//8J/v9j///3/f/P/v///f8z/v8i/v+O/f9a/v/g/P+r/v83/P8i//+K+/+////t+v92AABz+v83AQAV+v/4AQDu+f+cAgAm+v8yAwCr+v+nAwBo+/8HBABE/P9DBAAn/f9TBAD2/f8rBACj/v/pAwAq//+QAwCH//81AwC5///eAgDB//+BAgCn//8qAgBn///eAQAh//+HAQD1/v8TAQDT/v+VAADa/v/9//8S//89//9y//96/v/n//+u/f9oAADc/P/sAAAn/P9mAQCJ+/+9AQAU+//dAQDF+v/XAQCQ+v+vAQCG+v9fAQCn+v8CAQDj+v+dAABI+/9JAADP+/////9A/P+5//+q/P+A//8T/f9T//92/f80///X/f8Y//8x/v8F//+C/v///v/Z/v8M//8///81//+1//9t//89AADG///XAAA4AABwAQC7AAACAgA7AQCIAgCxAQD0AgAZAgBBAwB7AgBmAwDPAgBoAwACAwBCAwAPAwD/AgAFAwCmAgDxAgA4AgDAAgDBAQB+AgBIAQBAAgDVAAABAgBtAADTAQAcAAC4AQDo//+rAQC+//+fAQCZ//+QAQB5//9/AQBf//9pAQAv//9SAQDv/v8wAQC5/v/yAAB//v+lAABD/v9SAAAb/v/6//8b/v+H//85/v8N//92/v+I/v/G/v/z/f8l//9f/f+Q///T/P8RAABR/P+OAADn+//6AACt+/9NAQCt+/+SAQDX+//GAQAv/P/rAQCn/P8AAgAv/f/+AQC//f/5AQBN/v/4AQDI/v/yAQAn///vAQBj///vAQB7///xAQB8///yAQBw///iAQBX//+4AQA9//+AAQAw//8oAQAy//+6AABM//87AACA//+w///D//8k//8MAACe/v9cAAAh/v+sAAC8/f/iAABx/f8IAQA9/f8gAQAZ/f8gAQAL/f8QAQAH/f/4AAAP/f/UAAAl/f+tAABG/f+LAABi/f9jAAB0/f89AACL/f8SAACp/f/U///L/f+W///z/f9b//8q/v8o//93/v8D///S/v/2/v8+//8H//+r//81//8XAAB4//+EAADH///oAAAlAAAzAQCIAABlAQDhAACFAQAoAQCXAQBoAQCPAQCZAQB9AQCwAQBnAQCyAQBVAQCtAQBBAQCfAQAtAQCEAQAcAQBeAQAUAQA6AQAEAQAnAQDtAAAgAQDSAAAVAQC6AAAPAQCTAAAGAQBgAAD7AAAgAADyAADd///pAACX///cAABY///QAAAb//++AADw/v+iAADd/v+DAADZ/v9cAADp/v8jAAAN///a//85//+F//9w//8i//+l//+z/v/O//9K/v/2///x/f8UAACo/f8kAAB6/f81AABz/f9OAACF/f9hAACu/f9yAADt/f+NAAA2/v+wAAB+/v/LAADF/v/pAAAJ//8GAQA///8eAQBr//8yAQCG//82AQCR//80AQCQ//8kAQCL//8EAQCN///YAACP//+kAACY//9qAACo//8uAAC+///w///c//+6///8//+N//8aAABp//80AABF//9RAAAl//9pAAAF//96AADm/v+GAADK/v+LAACs/v+PAACU/v+VAAB9/v+UAABr/v+MAABd/v9/AABU/v9oAABT/v9DAABd/v8VAABv/v/m//+O/v+3//+7/v+L///v/v9u//8l//9o//9h//90//+d//+J///V//+l//8KAADL//8yAAD6//9OAAAqAABgAABVAABvAAB/AAB8AAChAACFAAC4AACOAADGAACgAADJAAC4AADFAADLAADBAADbAAC4AADpAACtAADzAACmAAD1AACcAADqAACPAADUAACCAAC4AAB4AACQAABrAABfAABhAAAuAABbAAADAABYAADd//9VAAC9//9TAACj//9TAACW//9SAACX//9OAACe//8/AACm//8sAACu//8QAAC4///n//+7//+z//+5//95//+0//9B//+v//8T//+u///x/v+x///Z/v+5///Q/v/K///Y/v/k///p/v/9//8B//8XAAAh//80AABE//9PAABn//9lAACF//94AACc//+IAACu//+PAAC+//+LAADE//+DAADF//92AADH//9pAADH//9XAADF//9IAADK//87AADS//8tAADb//8iAADl//8XAADw//8KAAD6///+//8EAADu//8NAADX//8TAAC9//8ZAACk//8fAACI//8mAABs//8rAABV//8vAABD//8wAAA2//8vAAAs//8qAAAp//8hAAAt//8TAAA0//8CAAA////v//9P///e//9i///T//91///K//+I///H//+d///K//+x///T///D///c///R///q///e///5///q//8MAAD3//8fAAADAAAxAAARAAA+AAAgAABNAAAzAABUAABFAABXAABUAABXAABhAABWAABpAABUAABvAABQAABwAABLAABwAABFAABrAABAAABgAAA9AABUAAA3AABDAAAyAAAvAAAuAAAfAAArAAAPAAAnAAABAAAlAAD3//8jAADx//8iAADr//8gAADr//8eAADr//8YAADn//8PAADk//8CAADf///w///Z///e///U///K///P//+5///M//+r///O//+f///S//+Z///Y//+W///g//+Y///t//+e///7//+k//8HAACv//8SAAC6//8cAADF//8kAADP//8oAADX//8rAADe//8tAADj//8tAADm//8qAADo//8oAADq//8lAADr//8kAADt//8jAADw//8jAADz//8iAAD3//8fAAD6//8bAAD8//8UAAD9//8NAAAAAAADAAABAAD6//8CAADu//8EAADk//8FAADb//8HAADS//8HAADM//8JAADH//8KAADF//8LAADC//8LAADD//8IAADD//8EAADG///////I///7///L///3///O///y///S///w///W///v///b///u///f///x///j///z///o///3///r///8///x//8BAAD3//8FAAD9//8KAAABAAAOAAAHAAARAAANAAATAAAPAAAUAAAUAAAUAAAVAAAUAAAYAAATAAAYAAASAAAYAAARAAAXAAAPAAAVAAAOAAATAAANAAAPAAAMAAANAAALAAAKAAAJAAAGAAAIAAAFAAAIAAACAAAHAAAAAAAHAAD+//8FAAD9//8FAAD8//8EAAD7//8DAAD7//8CAAD6//8AAAD5///9///4///6///3///5///3///2///3///0///4///y///5///y///6///y///8///y///9///0///+///1//8AAAD0//8BAAD3//8CAAD4//8DAAD5//8DAAD6//8EAAD6//8EAAD8//8EAAD9//8FAAD9//8EAAD+//8DAAD///8EAAD+//8EAAD///8DAAD///8EAAD///8DAAD///8CAAD///8CAAD///8CAAAAAAAAAAD///8AAAAAAAD+//////////8AAAD+//8AAAD+//8BAAD+//8BAAD///8BAAD+//8BAAD///8BAAD///8BAAD///8AAAD+//8AAAD///8AAAD///8AAAD///8AAAAAAAABAAD///8AAAAAAAABAAAAAAAAAAAAAAABAAD///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",
      'pulse-courier': "UklGRqS5AgBXQVZFZm10IBAAAAABAAIAgLsAAABlBAAGABgAZGF0YYC5AgAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAABAAABAAACAAACAAACAAADAAAEAAAEAAAGAAAGAAAHAAAHAAAIAAAIAAAKAAAJAAAMAAALAAAOAAANAAARAAAPAAATAAASAAAWAAAUAAAZAAAXAAAbAAAaAAAfAAAcAAAiAAAfAAAkAAAjAAAoAAAlAAAsAAAoAAAwAAAsAAA1AAAvAAA5AAAzAAA8AAA3AABBAAA7AABGAAA/AABKAABEAABPAABHAABUAABNAABZAABRAABeAABWAABkAABbAABpAABfAABuAABlAAB0AABqAAB6AABvAACAAAB0AACGAAB5AACOAAB/AACMAACAAACNAAB+AACMAAB/AACKAAB+AACLAAB+AACKAAB+AACKAAB9AACKAAB8AACKAAB8AACJAAB7AACJAAB7AACIAAB8AACIAAB7AACIAAB6AACHAAB6AACIAAB6AACHAAB5AACHAAB5AACHAAB5AACFAAB5AACGAAB4AACFAAB4AACFAAB3AACEAAB3AACFAAB2AACEAAB1AACEAAB1AACDAAB0AACCAAB1AACDAAB0AACCAAB0AACCAAB0AACCAABzAACBAAByAACCAAByAACBAAByAACAAABxAACAAAByAAB/AAByAACAAABxAAB+AABxAAB/AABwAAB/AABxAAB+AABvAAB/AABvAAB9AABuAAB9AABuAAB9AABuAAB9AABuAAB8AABuAAB8AABuAAB7AABtAAB8AABtAAB8AABsAAB7AABrAAB6AABsAAB6AABqAAB6AABrAAB6AABqAAB5AABqAAB4AABpAAB5AABqAAB4AABoAAB4AABoAAB4AABpAAB4AABoAAB3AABnAAB3AABnAAB3AABnAAB2AABnAAB2AABmAAB2AABlAAB1AABmAAB2AABmAAB1AABlAAB1AABlAAB0AABkAAB0AABkAAB0AABjAAB0AABkAAB0AABjAABzAABjAABzAABiAAByAABiAAByAABiAAByAABiAAByAABhAAByAABhAAByAABhAABxAABgAABxAABgAABxAABfAABxAABfAABwAABeAABwAABfAABvAABfAABvAABeAABvAABeAABvAABdAABvAABdAABuAABdAABuAABcAABtAABcAABuAABcAABtAABcAABtAABcAABsAABbAABsAABbAABsAABbAABrAABbAABsAABaAABrAABaAABrAABaAABrAABaAABqAABZAABrAABYAABqAABYAABpAABYAABqAABXAABpAABXAABpAABXAABpAABWAABoAABWAABpAABWAABnAABWAABoAABWAABoAABVAABnAABVAABoAABUAABnAABUAABnAABUAABmAABUAABmAABUAABmAABUAABmAABTAABlAABTAABmAABTAABlAABSAABlAABRAABkAABSAABlAABRAABkAABRAABkAABQAABkAABQAABjAABPAABkAABPAABiAABQAABkAABPAABjAABOAABjAABPAABiAABPAABiAABNAABhAABOAABhAABOAABiAABNAABhAABNAABgAABNAABhAABMAABgAABMAABhAABNAABfAABMAABgAABLAABgAABLAABgAABLAABfAABLAABfAABKAABfAABKAABfAABKAABeAABKAABeAABJAABeAABJAABdAABJAABeAABJAABeAABIAABeAABIAABcAABIAABcAABHAABbAABHAABcAABGAABcAABHAABcAABFAABcAABFAABbAABGAABbAABGAABbAABGAABaAABFAABbAABFAABaAABFAABaAABEAABZAABFAABaAABEAABaAABEAABZAABEAABZAABDAABZAABCAABYAABCAABYAABDAABZAABCAADciAA5dQD63AF0mAGzSQHEGwHovQIZWwL/DALGxQGDSgG9IQGTNQi5DAeJrgcCnAa5uwOMPwPMDAYiPQUaCgn/zQddxwtMKAp+BAYeQAVlBAaUQwXIUAxEqAo8aw65dwxx9gYBHQaSRQlVGQibZwd1hAZTGQ5OPwzZzAxXJgvw7v/bKwAk5frJ4Ps4LPltavpVAPzJ1vyTcfkfqfo/SvUeHvecbei1IuyvWOsZoe640vWqk/cMm/tng/wSX/GsxPPgcuJdBOchmeXssune4POr4vWsO/Z04vdos/KU2vSy9eN4P+hzsOgBRezDmelBB+1xs+bGh+ojIvMjIPWOZ/YG5fct/PKn8vQ3GvkVJfqT3voEoPtM9vnq0fqCYw+/Fg3iUAy1bgqM6RhzKBUmMhs7ExeuLRmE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//+8/v9fAAD4/v/kAAA0//9iAQBs///aAQCs//9JAgDr//+jAgAmAADgAgBcAAAEAwCVAAALAwDKAADxAgD2AACyAgAfAQBcAgBCAQD4AQBXAQCGAQBgAQAMAQBkAQCJAABlAQAKAABcAQCQ//9EAQAU//8nAQCU/v8KAQAU/v/nAACc/f/AAAAw/f+UAADU/P9oAACP/P88AABk/P8LAABa/P/Z//9y/P+o//+t/P95//8F/f9S//9y/f81///v/f8l//92/v8d//8A//8d//+M//8m//8YAAA4//+fAABR//8jAQBw//+mAQCT//8fAgC1//+JAgDV///eAgDy//8dAwAQAABCAwAvAABSAwBQAABEAwBtAAAXAwB8AADUAgCGAAB8AgCNAAATAgCRAACpAQCOAABFAQCBAADhAABzAAB6AABiAAAPAABOAACj//83AAA3//8gAADM/v8JAABp/v/s//8U/v/J///O/f+o//+d/f+F//+C/f9a//9+/f82//+Z/f8a///N/f8C//8V/v/y/v9o/v/p/v/G/v/o/v8s///y/v+Q//8F///u//8f//9GAABB//+hAABv///6AACh//9PAQDS//+ZAQABAADVAQAsAAAFAgBXAAApAgCDAAA3AgCsAAAsAgDPAAAIAgDsAADUAQAEAQCUAQAUAQBFAQAdAQDzAAAfAQCfAAAbAQBLAAAQAQD4//8BAQCj///pAABQ///RAAAC//+wAAC3/v+OAABv/v9rAAAx/v9EAAAB/v8eAADe/f/z///L/f/I///L/f+e///e/f95//8D/v9Z//83/v9A//94/v8u///D/v8j//8X//8g//9p//8i//+7//8s//8PAAA///9gAABY//+sAAB0///0AACV//83AQC0//9tAQDS//+cAQDw//+9AQANAADQAQApAADUAQBBAADHAQBXAACsAQBrAACEAQB5AABSAQCFAAAYAQCQAADbAACYAACgAACbAABjAACWAAAkAACNAADn//+BAACs//90AABy//9hAAA4//9MAAAF//81AADZ/v8aAAC2/v8AAACf/v/m//+Y/v/L//+d/v+v//+x/v+V///R/v9////9/v9r//8v//9f//9j//9Y//+a//9W///S//9a//8GAABl//86AAB2//9wAACJ//+iAACh///PAAC4///3AADO//8ZAQDm//8yAQD8//9CAQARAABDAQAnAAA6AQA7AAAlAQBNAAAGAQBdAADeAABsAACzAAB3AACFAAB/AABVAACGAAAlAACHAAD4//+GAADO//+CAACi//99AAB1//9zAABK//9nAAAk//9XAAAC//9EAADn/v8xAADU/v8bAADK/v8GAADK/v/y///b/v/d///1/v/K//8T//+7//86//+v//9j//+l//+O//+j//+7//+j///m//+n//8SAACt//88AAC4//9lAADF//+MAADT//+vAADf///NAADr///lAAD1///1AAD////8AAAJAAD9AAARAADzAAAaAADjAAAgAADLAAAmAACvAAAqAACSAAAtAABxAAAuAABQAAAtAAAyAAArAAARAAAnAADv//8hAADO//8aAACu//8TAACQ//8LAAB3//8BAABf///5//9M///w//9C///m//8////c//9D///S//9O///J//9f///C//92//+8//+O//+7//+o//+8///D///A///d///F///5///N//8SAADX//8qAADj//9BAADv//9VAAD7//9nAAAGAAB2AAARAACBAAAaAACIAAAkAACKAAArAACGAAAyAAB+AAA4AAByAAA8AABhAABAAABPAABCAAA8AABBAAApAABAAAAWAAA9AAAFAAA5AADz//8zAADj//8sAADR//8lAADA//8dAACx//8VAACk//8NAACZ//8DAACS///6//+P///y//+R///q//+X///j//+h///c//+s///W//+7///T///L///S///b///R///q///S///6///W//8JAADb//8XAADf//8mAADm//8yAADr//8+AADy//9HAAD3//9NAAD7//9SAAAAAABUAAADAABSAAAIAABPAAAMAABHAAAPAAA/AAARAAA1AAATAAArAAAVAAAhAAAVAAAYAAAWAAAOAAAVAAAFAAAUAAD8//8SAADy//8OAADq//8MAADi//8IAADb//8FAADV//8CAADQ///////N///7///N///3///P///0///S///x///Y///v///e///u///k///u///r///t///x///u///5///w///////y//8DAAD0//8KAAD3//8PAAD6//8TAAD7//8XAAD+//8bAAABAAAdAAACAAAdAAAFAAAdAAAFAAAbAAAIAAAYAAAIAAAWAAAKAAASAAAKAAAOAAALAAAKAAAMAAAHAAAMAAACAAALAAAAAAAKAAD8//8KAAD5//8JAAD2//8IAAD0//8GAADx//8FAADv//8EAADu//8CAADt//8BAADu//8BAADv///////w///+///y///9///1///7///3///7///5///7///7///7///9///8//8AAAD8//8CAAD9//8DAAD9//8FAAD+//8GAAD///8HAAD///8IAAD///8IAAAAAAAIAAAAAAAIAAAAAAAHAAABAAAGAAABAAAGAAABAAAFAAABAAADAAABAAADAAABAAACAAABAAACAAABAAABAAABAAABAAABAAAAAAAAAAD///8BAAD///8AAAD///8AAAD///8AAAD////////+//////////8AAAD///8AAAD///8AAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAABAAD///8AAAAAAAAAAAA=",
    });
    const embeddedChimeBytes = new Map();
    function getEmbeddedChimeArrayBuffer(id) {
      if (!BUILTIN_CHIME_IDS.includes(id)) return null;
      try {
        let bytes = embeddedChimeBytes.get(id);
        if (!bytes) {
          const encoded = EMBEDDED_CHIME_BASE64[id];
          if (typeof encoded !== 'string' || !encoded || encoded.startsWith('__GET_GLASSED_')) return null;
          if (typeof atob === 'function') {
            const binary = atob(encoded);
            bytes = new Uint8Array(binary.length);
            for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
          } else if (typeof Buffer !== 'undefined') {
            bytes = new Uint8Array(Buffer.from(encoded, 'base64'));
          } else return null;
          embeddedChimeBytes.set(id, bytes);
        }
        return bytes.slice().buffer;
      } catch (_) { return null; }
    }
    const CHIME_ERROR = Object.freeze({
      BAD_TYPE: 'cues.chimeBadType',
      BAD_SIZE: 'cues.chimeBadSize',
      DECODE_FAILED: 'cues.chimeDecodeFailed',
      SAVE_FAILED: 'cues.chimeSaveFailed',
      LOAD_FAILED: 'cues.chimeLoadFailed',
    });
    function validateChimeFile(file) {
      if (!file || typeof file !== 'object') return CHIME_ERROR.BAD_TYPE;
      const type = typeof file.type === 'string' ? file.type.toLowerCase() : '';
      if (!CHIME_MIME_TYPES.includes(type)) return CHIME_ERROR.BAD_TYPE;
      const size = typeof file.size === 'number' ? file.size : -1;
      if (!Number.isFinite(size) || size <= 0 || size > CHIME_MAX_BYTES) return CHIME_ERROR.BAD_SIZE;
      return null;
    }
    function openChimeDb() {
      return new Promise((resolve, reject) => {
        let request;
        try {
          if (typeof indexedDB === 'undefined' || !indexedDB) { reject(new Error('unavailable')); return; }
          request = indexedDB.open(CHIME_DB_NAME, CHIME_DB_VERSION);
        } catch (error) { reject(error); return; }
        let settled = false;
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          try { if (request.transaction) request.transaction.abort(); } catch (_) {}
          reject(new Error('timeout'));
        }, CHIME_DB_TIMEOUT_MS);
        request.onupgradeneeded = () => {
          try {
            const db = request.result;
            if (!db.objectStoreNames.contains(CHIME_DB_STORE)) db.createObjectStore(CHIME_DB_STORE);
          } catch (_) {}
        };
        request.onerror = () => { if (settled) return; settled = true; clearTimeout(timer); reject(request.error || new Error('open')); };
        request.onblocked = () => { if (settled) return; settled = true; clearTimeout(timer); reject(new Error('blocked')); };
        request.onsuccess = () => {
          if (settled) { try { request.result.close(); } catch (_) {} return; }
          settled = true; clearTimeout(timer); resolve(request.result);
        };
      });
    }
    async function chimeDbRequest(mode, makeRequest) {
      let db = null;
      try {
        db = await openChimeDb();
        return await new Promise((resolve, reject) => {
          let transaction; let request; let result; let failure = null;
          try {
            transaction = db.transaction(CHIME_DB_STORE, mode);
            const store = transaction.objectStore(CHIME_DB_STORE);
            request = makeRequest(store);
            request.onsuccess = () => { result = request.result; };
            request.onerror = () => { failure = request.error || new Error('request'); };
            transaction.oncomplete = () => resolve(result);
            transaction.onerror = () => reject(failure || transaction.error || new Error('transaction'));
            transaction.onabort = () => reject(failure || transaction.error || new Error('aborted'));
          } catch (error) { reject(error); }
        });
      } finally { if (db) { try { db.close(); } catch (_) {} } }
    }
    function readStoredChime() { return chimeDbRequest('readonly', (store) => store.get(CHIME_DB_KEY)); }
    function writeStoredChime(record) { return chimeDbRequest('readwrite', (store) => store.put(record, CHIME_DB_KEY)); }
    function deleteStoredChime() { return chimeDbRequest('readwrite', (store) => store.delete(CHIME_DB_KEY)); }
    // Transactional persistence helpers for the custom chime. Settings remain
    // the commit point: a replacement stages the previous IndexedDB record and
    // restores it if the settings write fails; removal writes settings before
    // deleting audio so a failed write never discards the saved sound.
    async function persistChimeReplacement(store, record, commitSettings) {
      let previous;
      try { previous = await store.read(); } catch (_) {
        return { ok: false, stage: 'read', rollback: 'none', hadPrevious: false };
      }
      const hadPrevious = previous !== undefined && previous !== null;
      try { await store.write(record); } catch (_) {
        return { ok: false, stage: 'write', rollback: 'none', hadPrevious };
      }
      let committed = false;
      try { committed = commitSettings() === true; } catch (_) { committed = false; }
      if (committed) return { ok: true, stage: 'committed', rollback: 'none', hadPrevious };
      let rollback = 'none';
      if (hadPrevious) {
        try { await store.write(previous); rollback = 'restored'; } catch (_) { rollback = 'failed'; }
      } else {
        try { await store.remove(); rollback = 'removed'; } catch (_) { rollback = 'failed'; }
      }
      return { ok: false, stage: 'settings', rollback, hadPrevious };
    }
    async function persistChimeRemoval(store, commitSettings) {
      let committed = false;
      try { committed = commitSettings() === true; } catch (_) { committed = false; }
      if (!committed) return { ok: false, stage: 'settings', deleted: false };
      let deleted = true;
      try { await store.remove(); } catch (_) { deleted = false; }
      return { ok: true, stage: 'committed', deleted };
    }
    const BACKDROP_ERROR = Object.freeze({
      BAD_TYPE: 'background.badType',
      BAD_SIZE: 'background.badSize',
      BAD_DECODE: 'background.badDecode',
      BAD_URL: 'background.badUrl',
      TOO_MANY_PIXELS: 'background.tooManyPixels',
      SAVE_FAILED: 'background.saveFailed',
      LOAD_FAILED: 'background.loadFailed',
      READ_FAILED: 'background.readFailed',
      URL_UNAVAILABLE: 'background.urlUnavailable',
    });
    // Absolute-alpha floors before the light-scheme attenuation. A null
    // brightness means the image was not sampled (remote URL, or a failed
    // local canvas read), so it uses the conservative "unknown" floor.
    const BACKDROP_SCRIM = Object.freeze({
      dark: Object.freeze({
        unknown: 48,
        high: 60,
        mid: 34,
        highThreshold: 0.55,
        midThreshold: 0.30,
        scale: 1,
      }),
      light: Object.freeze({
        unknown: 24,
        high: 32,
        mid: 16,
        highThreshold: 0.70,
        midThreshold: 0.50,
        scale: 0.58,
      }),
    });
    // Extra host-token layer, active only while a backdrop image is visible.
    // It keeps native code, menus, cards and dialogs readable over photos.
    // Both modes stay explicit here so the host can switch schemes live.
    const BACKDROP_TOKENS_SOURCE = SCHEMA.backdropTokenSource;
    const WALLPAPER_TOKENS = Object.freeze({
      '--dsw-alias-bg-base': Object.freeze({
        light: 'rgba(247, 249, 252, 0.58)', dark: 'rgba(8, 12, 19, 0.30)',
      }),
      '--dsw-alias-bg-layer-1': Object.freeze({
        light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)',
      }),
      '--dsw-alias-bg-layer-2': Object.freeze({
        light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)',
      }),
      '--dsw-alias-bg-layer-3': Object.freeze({
        light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.90)',
      }),
      '--dsw-alias-bg-layer-4': Object.freeze({
        light: 'rgba(145, 145, 145, 0.88)', dark: 'rgba(46, 46, 46, 0.96)',
      }),
      '--dsw-alias-bg-overlay': Object.freeze({
        light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)',
      }),
      '--dsw-alias-bg-module-platform': Object.freeze({
        light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)',
      }),
      '--dsw-alias-card-fill': Object.freeze({
        light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.92)',
      }),
      '--dsw-alias-card-fill-hover': Object.freeze({
        light: 'rgba(200, 200, 200, 0.94)', dark: 'rgba(67, 67, 67, 0.96)',
      }),
      '--dsw-alias-card-tile-fill': Object.freeze({
        light: 'rgba(255, 255, 255, 0.52)', dark: 'rgba(255, 255, 255, 0.10)',
      }),
      '--dsw-alias-markdown-code-block': Object.freeze({
        light: 'rgba(240, 245, 250, 0.92)', dark: 'rgba(8, 14, 24, 0.94)',
      }),
      '--dsw-alias-markdown-code-block-banner': Object.freeze({
        light: 'rgba(227, 236, 246, 0.94)', dark: 'rgba(22, 33, 48, 0.96)',
      }),
      '--dsw-alias-markdown-inline-code': Object.freeze({
        light: 'rgba(80, 105, 135, 0.11)', dark: 'rgba(180, 210, 235, 0.14)',
      }),
      '--dsw-alias-markdown-code-segment-selected': Object.freeze({
        light: 'rgba(210, 225, 240, 0.86)', dark: 'rgba(48, 64, 84, 0.90)',
      }),
      '--dsw-alias-markdown-code-segment-unselected': Object.freeze({
        light: 'rgba(241, 246, 251, 0.78)', dark: 'rgba(19, 29, 43, 0.84)',
      }),
      '--dsw-alias-markdown-placeholder': Object.freeze({
        light: 'rgba(225, 235, 246, 0.82)', dark: 'rgba(16, 25, 38, 0.88)',
      }),
      '--dsw-alias-markdown-tag': Object.freeze({
        light: 'rgba(80, 110, 145, 0.12)', dark: 'rgba(80, 110, 140, 0.28)',
      }),
      '--dsw-alias-hovercard-bg': Object.freeze({
        light: 'rgba(20, 28, 39, 0.92)', dark: 'rgba(10, 17, 27, 0.92)',
      }),
      '--dsw-alias-toast-bg': Object.freeze({
        light: 'rgba(20, 28, 39, 0.92)', dark: 'rgba(14, 22, 34, 0.92)',
      }),
      '--dsw-alias-tooltip-bg': Object.freeze({
        light: 'rgba(22, 28, 38, 0.94)', dark: 'rgba(10, 16, 25, 0.94)',
      }),
      '--dsw-alias-button-tool-bar-fill': Object.freeze({
        light: 'rgba(255, 255, 255, 0.72)', dark: 'rgba(21, 31, 45, 0.72)',
      }),
      '--dsw-alias-button-tool-bar-hover': Object.freeze({
        light: 'rgba(255, 255, 255, 0.9)', dark: 'rgba(39, 54, 73, 0.82)',
      }),
      '--dsw-alias-button-floating-fill': Object.freeze({
        light: 'rgba(247, 250, 253, 0.82)', dark: 'rgba(17, 26, 40, 0.80)',
      }),
      '--dsw-alias-button-floating-hover': Object.freeze({
        light: 'rgba(255, 255, 255, 0.92)', dark: 'rgba(30, 44, 62, 0.86)',
      }),
      '--dsw-alias-button-elevated-fill': Object.freeze({
        light: 'rgba(255, 255, 255, 0.78)', dark: 'rgba(29, 40, 56, 0.76)',
      }),
      '--dsw-alias-button-ghost-active-fill': Object.freeze({
        light: 'rgba(148, 163, 184, 0.16)', dark: 'rgba(180, 205, 230, 0.13)',
      }),
      '--dsw-menu-surface-fill': Object.freeze({
        light: 'rgba(247, 250, 253, 0.96)', dark: 'rgba(14, 22, 34, 0.96)',
      }),
      '--dsw-specific-menu': Object.freeze({
        light: 'rgba(247, 250, 253, 0.96)', dark: 'rgba(14, 22, 34, 0.96)',
      }),
      '--dsw-specific-sidebar-fill': Object.freeze({
        light: 'rgba(244, 248, 253, 0.72)', dark: 'rgba(10, 16, 25, 0.62)',
      }),
      '--dsw-alias-menu-group-header-fill': Object.freeze({
        light: 'rgba(240, 246, 252, 0.92)', dark: 'rgba(20, 30, 44, 0.9)',
      }),
      '--dsw-specific-tip': Object.freeze({
        light: 'rgba(240, 246, 252, 0.84)', dark: 'rgba(20, 30, 44, 0.84)',
      }),
      '--dsw-specific-input-major': Object.freeze({
        light: 'rgba(255, 255, 255, 0.72)', dark: 'rgba(9, 15, 25, 0.72)',
      }),
    });
    // Host theme.overrideTokens() applies WALLPAPER_TOKENS as inline body
    // custom properties, so the raw fallback itself must carry the active tint.
    // WALLPAPER_TOKENS stays the neutral base; Cool swaps only the eight shared
    // native surfaces to the same tint-aware RGB ramps the CSS bridge consumes.
    const COOL_WALLPAPER_SURFACES = Object.freeze({
      '--dsw-alias-bg-layer-1': Object.freeze({ light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' }),
      '--dsw-alias-bg-layer-2': Object.freeze({ light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' }),
      '--dsw-alias-bg-layer-3': Object.freeze({ light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.90)' }),
      '--dsw-alias-bg-layer-4': Object.freeze({ light: 'rgba(146, 158, 172, 0.88)', dark: 'rgba(40, 48, 60, 0.96)' }),
      '--dsw-alias-bg-overlay': Object.freeze({ light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' }),
      '--dsw-alias-bg-module-platform': Object.freeze({ light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' }),
      '--dsw-alias-card-fill': Object.freeze({ light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.92)' }),
      '--dsw-alias-card-fill-hover': Object.freeze({ light: 'rgba(196, 205, 213, 0.94)', dark: 'rgba(62, 69, 80, 0.96)' }),
    });
    function wallpaperTokensForTint(tint) {
      if (tint !== 'cool') return WALLPAPER_TOKENS;
      return Object.freeze(Object.fromEntries(Object.entries(WALLPAPER_TOKENS).map(([name, modes]) => [
        name,
        COOL_WALLPAPER_SURFACES[name]
          ? Object.freeze({ light: COOL_WALLPAPER_SURFACES[name].light, dark: COOL_WALLPAPER_SURFACES[name].dark })
          : modes,
      ])));
    }
    const MOTION_SELECTOR = '.timeline-progress';

    const COPY = {
      en: {
        'title': 'Get Glassed!',
        'palette': 'Get Glassed! palette',
        'dark.name': 'Dark',
        'light.name': 'Light',
        'background.title': 'Background',
        'background.active': 'Active',
        'background.none': 'None',
        'background.reset': 'Reset',
        'background.choose': 'Choose image',
        'background.chooseHint': 'PNG, JPEG, WebP · max 12 MB',
        'background.urlPlaceholder': 'Paste image URL...',
        'background.urlLabel': 'Image URL',
        'background.apply': 'Apply',
        'background.loading': 'Loading background…',
        'background.checking': 'Checking image…',
        'background.saving': 'Saving image…',
        'background.localSource': 'Local image',
        'background.blur': 'Blur',
        'background.dim': 'Dim',
        'background.badType': 'Unsupported file type. Choose a PNG, JPEG or WebP image.',
        'background.badSize': 'The image must be larger than 0 bytes and no more than 12 MB.',
        'background.badDecode': 'The image could not be loaded or decoded. Try another image.',
        'background.badUrl': 'Enter a valid HTTPS image URL without a username or password.',
        'background.tooManyPixels': 'The image is too large to use safely (more than 40 megapixels).',
        'background.saveFailed': 'Could not save the background change. Your previous setting was kept.',
        'background.loadFailed': 'The saved background image could not be loaded. Choose or reset it.',
        'background.readFailed': 'Could not read saved background settings. Using defaults for now.',
        'background.urlUnavailable': 'The saved image link could not be loaded. Check your connection, then Retry or Clear it.',
        'background.retry': 'Retry',
        'background.clear': 'Clear',
        'status.off': 'Get Glassed! is off — native appearance restored.',
        'enable.label': 'Enable Get Glassed!',
        'appearance.saveFailed': 'Could not save this change. Your previous setting was kept.',
        'appearance.reset': 'Reset Appearance Defaults',
        'density.label': 'Density',
        'density.clear': 'Clear',
        'density.standard': 'Standard',
        'density.frosted': 'Frosted',
        'density.custom': 'Custom',
        'accent.label': 'Accent',
        'accent.ruby': 'Ruby',
        'accent.carnelian': 'Carnelian',
        'accent.amber': 'Amber',
        'accent.citrine': 'Citrine',
        'accent.peridot': 'Peridot',
        'accent.emerald': 'Emerald',
        'accent.turquoise': 'Turquoise',
        'accent.aquamarine': 'Aquamarine',
        'accent.sapphire': 'Sapphire',
        'accent.tanzanite': 'Tanzanite',
        'accent.amethyst': 'Amethyst',
        'accent.tourmaline': 'Tourmaline',
        'accent.quartz': 'Quartz',
        'accent.custom': 'Custom',
        'accent.note.ruby': 'Red',
        'accent.note.carnelian': 'Orange',
        'accent.note.amber': 'Gold',
        'accent.note.citrine': 'Yellow',
        'accent.note.peridot': 'Lime',
        'accent.note.emerald': 'Green',
        'accent.note.turquoise': 'Teal',
        'accent.note.aquamarine': 'Sky',
        'accent.note.sapphire': 'Blue',
        'accent.note.tanzanite': 'Indigo',
        'accent.note.amethyst': 'Purple',
        'accent.note.tourmaline': 'Pink',
        'accent.note.quartz': 'Neutral',
        'accent.note.custom': 'Hex',
        'accent.customPickerLabel': 'Choose custom color',
        'accent.customHexLabel': 'Custom hex color',
        'accent.customError': 'Enter a valid hex color in #RRGGBB format.',
        'section.tuning': 'Glass & Surface',
        'section.progress': 'Progress Bars',
        'section.cues': 'Completion Alerts',
        'tuning.surfaceOpacity': 'Surface Opacity',
        'tuning.vignette': 'Edge Vignette',
        'tuning.tintCast': 'Glass Tint',
        'tint.cool': 'Cool',
        'tint.neutral': 'Neutral',
        'progress.barStyle': 'Bar Style',
        'barStyle.cut-prism': 'Facet',
        'barStyle.off': 'Off',
        'progress.flowSpeed': 'Motion Speed',
        'progress.flowSlow': 'Slow',
        'progress.flowBrisk': 'Brisk',
        'progress.heroGlow': 'Active Bar Glow',
        'cards.readingProtection': 'Reading Protection',
        'cards.unifiedCommandIsland': 'Unified Command Island',
        'cues.completion': 'Completion Alert',
        'cues.off': 'Off',
        'cues.pulse': 'Light Pulse',
        'cues.chime': 'Muted Chime',
        'cues.both': 'Both',
        'cues.chimeVolume': 'Chime Volume',
        'cues.chimeSound': 'Chime Sound',
        'cues.chimeNova': 'Nova',
        'cues.chimePulse': 'Pulse',
        'cues.chimeMuted': 'Muted Chime',
        'cues.chimeCustomFallback': 'Custom Chime',
        'cues.chimeChoose': 'Choose custom sound…',
        'cues.chimeHint': 'MP3, WAV, OGG or WebM · up to 2 MB',
        'cues.chimeRemove': 'Remove custom sound',
        'cues.chimeBadType': 'Unsupported audio type. Choose an MP3, WAV, OGG or WebM file.',
        'cues.chimeBadSize': 'The sound must be larger than 0 bytes and no more than 2 MB.',
        'cues.chimeDecodeFailed': 'The sound could not be decoded. Pulse will be used.',
        'cues.chimeSaveFailed': 'Could not save the sound. Your current chime is unchanged.',
        'cues.chimeLoadFailed': 'The saved sound could not be loaded. Pulse is in use.',
        'cues.minDuration': 'Minimum Duration',
        'cues.test': 'Test',
      },
    };

    // -----------------------------------------------------------------------
    // Backdrop helpers: settings validation/persistence, stored record shape,
    // scrim math, and local-only brightness sampling.
    // -----------------------------------------------------------------------
    function makeDefaultProfile() {
      return { ...PROFILE_DEFAULTS };
    }

    function makeDefaultProfiles() {
      return {
        dark: makeDefaultProfile(),
        light: makeDefaultProfile(),
      };
    }

    function makeDefaultBackdropSettings() {
      return { ...BACKDROP_DEFAULTS, profiles: makeDefaultProfiles() };
    }
    // Reset Appearance restores visual/profile appearance only. Completion,
    // volume, duration, preferred chime and custom-chime metadata/audio stay
    // exactly as they were.
    function resetAppearanceSettings(settings) {
      const defaults = makeDefaultBackdropSettings();
      const preserved = ['completionCue', 'chimeVolume', 'minRunDuration'];
      const profiles = {};
      for (const id of PROFILE_IDS) {
        const current = settings && settings.profiles && settings.profiles[id];
        const profile = { ...defaults.profiles[id] };
        if (current && typeof current === 'object') {
          for (const key of preserved) {
            if (Object.prototype.hasOwnProperty.call(current, key)) profile[key] = current[key];
          }
        }
        profiles[id] = profile;
      }
      return {
        ...settings,
        accentPreset: defaults.accentPreset,
        customAccentHex: defaults.customAccentHex,
        separateProfiles: defaults.separateProfiles,
        profiles,
      };
    }

    function clampInteger(value, min, max) {
      return Math.min(max, Math.max(min, Math.round(value)));
    }

    function sanitizeInteger(value, fallback, range) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
      return clampInteger(value, range.min, range.max);
    }

    function sanitizeBoolean(value, fallback) {
      return typeof value === 'boolean' ? value : fallback;
    }

    function sanitizeEnum(value, allowed, fallback) {
      return typeof value === 'string' && allowed.includes(value) ? value : fallback;
    }

    function normalizeHexColor(value) {
      if (typeof value !== 'string') return null;
      const trimmed = value.trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(trimmed)) return null;
      return `#${trimmed.slice(1).toUpperCase()}`;
    }
    // Pure state helpers shared by the custom hex editor and behavior tests.
    // A remount/entry/busy transition always restores the valid persisted hex
    // and clears any stale draft error; draft input only reports validity.
    function customHexEditorReset(persistedHex) {
      return {
        value: normalizeHexColor(persistedHex) || DEFAULT_CUSTOM_ACCENT_HEX,
        error: false,
      };
    }
    function customHexInputState(raw) {
      const normalized = normalizeHexColor(raw == null ? '' : String(raw));
      return { normalized, error: normalized === null };
    }

    function decodeBase64Text(encoded) {
      try {
        if (typeof atob === 'function') return atob(encoded);
      } catch (_) {}
      try {
        if (typeof Buffer !== 'undefined') return Buffer.from(encoded, 'base64').toString('utf8');
      } catch (_) {}
      return '';
    }

    function normalizeAccentPreset(value) {
      if (typeof value !== 'string') return DEFAULT_ACCENT_PRESET;
      const mapped = LEGACY_ACCENT_ID_MAP[value] || value;
      return ACCENT_PRESET_IDS.includes(mapped) ? mapped : DEFAULT_ACCENT_PRESET;
    }

    function inferGlassDensity(surfaceOpacity) {
      for (const id of Object.keys(GLASS_DENSITY_PRESETS)) {
        if (GLASS_DENSITY_PRESETS[id].surfaceOpacity === surfaceOpacity) return id;
      }
      return 'custom';
    }

    function sanitizeProfile(raw, migrateM3Density) {
      const defaults = makeDefaultProfile();
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaults;
      try {
        let glassDensity;
        if (typeof raw.glassDensity === 'string' && GLASS_DENSITY_IDS.includes(raw.glassDensity)) {
          glassDensity = raw.glassDensity;
        } else if (typeof raw.surfaceOpacity === 'number' && Number.isFinite(raw.surfaceOpacity)) {
          // A partial record without glassDensity can still be classified from
          // its custom-mix value rather than silently claiming a preset.
          glassDensity = inferGlassDensity(
            clampInteger(
              raw.surfaceOpacity,
              NUMERIC_PROFILE_RANGES.surfaceOpacity.min,
              NUMERIC_PROFILE_RANGES.surfaceOpacity.max,
            ),
          );
        } else {
          glassDensity = defaults.glassDensity;
        }
        const presetDefaults = GLASS_DENSITY_PRESETS[glassDensity];
        let source = raw;
        if (migrateM3Density && presetDefaults
          && raw.surfaceOpacity === LEGACY_GLASS_SURFACES[glassDensity]) {
          source = { ...raw, surfaceOpacity: presetDefaults.surfaceOpacity };
          if (raw.blur === PROFILE_DEFAULTS.blur && raw.dim === PROFILE_DEFAULTS.dim) {
            source = { ...source, blur: presetDefaults.blur, dim: presetDefaults.dim };
          }
        }
        // Schema-driven projection: defaults, ranges, enums and the serializer
        // below all read the same manifest, so adding a field cannot drift.
        const result = { glassDensity };
        for (const field of SCHEMA.profileFields) {
          if (field.key === 'glassDensity') continue;
          let fallback = defaults[field.key];
          if (presetDefaults && (field.key === 'surfaceOpacity' || field.key === 'rimLight')) {
            fallback = presetDefaults[field.key];
          }
          let value;
          if (field.kind === 'integer') {
            value = sanitizeInteger(source[field.key], fallback, { min: field.min, max: field.max });
          } else if (field.kind === 'boolean') {
            value = sanitizeBoolean(raw[field.key], fallback);
          } else if (field.key === 'barStyle') {
            // The retired Bar Animation Mode Off switch becomes the static Off
            // style even when an older style id was also stored. Otherwise all
            // retired optical ids fold to Facet; valid Facet/Off are preserved.
            const legacyMode = raw.barMode === 'off'
              ? LEGACY_BAR_MODE_MAP.off
              : (raw.barMode === undefined && raw.flowEnabled === false ? LEGACY_BAR_MODE_MAP.off : null);
            if (legacyMode) {
              value = sanitizeEnum(legacyMode, field.allowed, fallback);
            } else {
              const mappedBarStyle = LEGACY_BAR_STYLE_MAP[raw.barStyle] || raw.barStyle;
              value = sanitizeEnum(mappedBarStyle, field.allowed, fallback);
            }
          } else if (field.key === 'tintCast') {
            // Retired Warm tint migrates to the Neutral default without
            // disturbing any other saved profile preference.
            const mappedTint = LEGACY_TINT_CAST_MAP[raw.tintCast] || raw.tintCast;
            value = sanitizeEnum(mappedTint, field.allowed, fallback);
          } else {
            value = sanitizeEnum(raw[field.key], field.allowed, fallback);
          }
          result[field.key] = value;
        }
        return result;
      } catch (_) {
        return defaults;
      }
    }

    function validateBackdropUrl(value) {
      if (typeof value !== 'string') return null;
      const trimmed = value.trim();
      if (trimmed.length === 0 || trimmed.length > BACKDROP_MAX_URL_LENGTH) return null;
      let parsed;
      try {
        parsed = new URL(trimmed);
      } catch (_) {
        return null;
      }
      if (parsed.protocol !== 'https:') return null;
      if (parsed.username !== '' || parsed.password !== '') return null;
      if (!parsed.hostname) return null;
      if (parsed.href.length > BACKDROP_MAX_URL_LENGTH) return null;
      return parsed.href;
    }

    function sanitizeBackdropSettings(raw, preferredProfile) {
      const defaults = makeDefaultBackdropSettings();
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaults;
      try {
        const legacy = raw.version === LEGACY_BACKDROP_SETTINGS_VERSION;
        const fromM3 = raw.version === M3_BACKDROP_SETTINGS_VERSION;
        const fromM31 = raw.version === M31_BACKDROP_SETTINGS_VERSION;
        const fromM32 = raw.version === M32_BACKDROP_SETTINGS_VERSION;
        const fromM4 = raw.version === M4_BACKDROP_SETTINGS_VERSION;
        if (raw.version !== BACKDROP_SETTINGS_VERSION && !fromM4 && !fromM32 && !fromM3 && !fromM31 && !legacy) return defaults;
        let kind = BACKDROP_KINDS.includes(raw.kind) ? raw.kind : 'none';
        let url = null;
        if (kind === 'url') {
          url = validateBackdropUrl(raw.url);
          if (url === null) kind = 'none';
        }
        if (legacy) {
          // M2 stored one global blur/dim pair. Apply it to both palettes so
          // the look is retained whichever native scheme is active after
          // upgrade; the stored IndexedDB blob is untouched and still loaded
          // for kind "local".
          const legacyBlur = sanitizeInteger(raw.blur, PROFILE_DEFAULTS.blur, BACKDROP_BLUR_RANGE);
          const legacyDim = sanitizeInteger(raw.dim, PROFILE_DEFAULTS.dim, BACKDROP_DIM_RANGE);
          return {
            ...defaults,
            kind,
            url,
            profiles: {
              dark: { ...makeDefaultProfile(), blur: legacyBlur, dim: legacyDim },
              light: { ...makeDefaultProfile(), blur: legacyBlur, dim: legacyDim },
            },
          };
        }
        const rawProfiles = raw.profiles && typeof raw.profiles === 'object' && !Array.isArray(raw.profiles)
          ? raw.profiles
          : {};
        const legacyDark = rawProfiles[LEGACY_PROFILE_KEYS.dark];
        const legacyLight = rawProfiles[LEGACY_PROFILE_KEYS.light];
        const sourceDark = rawProfiles.dark !== undefined ? rawProfiles.dark : legacyDark;
        const sourceLight = rawProfiles.light !== undefined ? rawProfiles.light : legacyLight;
        // v2.0.8 uses one unified profile. Legacy split configs choose the
        // currently active mode (Dark unless the caller resolves Light) and
        // mirror it into both retained internal profile slots.
        const preferLight = preferredProfile === 'light';
        const chosenRaw = preferLight
          ? (sourceLight !== undefined ? sourceLight : sourceDark)
          : (sourceDark !== undefined ? sourceDark : sourceLight);
        const unified = sanitizeProfile(chosenRaw, fromM3);
        const savedHasCustom = sanitizeBoolean(raw.hasCustom, defaults.hasCustom);
        const explicitChimeSound = typeof raw.chimeSound === 'string' && CHIME_SOUND_IDS.includes(raw.chimeSound);
        const chimeSound = explicitChimeSound
          ? raw.chimeSound
          : (raw.chimeSound === undefined && savedHasCustom ? 'custom' : defaults.chimeSound);
        return {
          version: BACKDROP_SETTINGS_VERSION,
          kind,
          url,
          enabled: sanitizeBoolean(raw.enabled, defaults.enabled),
          accentPreset: normalizeAccentPreset(raw.accentPreset),
          customAccentHex: normalizeHexColor(raw.customAccentHex) || defaults.customAccentHex,
          customChimeName: typeof raw.customChimeName === 'string'
            ? raw.customChimeName.slice(0, 120)
            : defaults.customChimeName,
          hasCustom: savedHasCustom,
          chimeSound,
          separateProfiles: sanitizeBoolean(raw.separateProfiles, defaults.separateProfiles),
          profiles: {
            dark: { ...unified },
            light: { ...unified },
          },
        };
      } catch (_) {
        return defaults;
      }
    }

    function preserveCorruptBackdrop(raw) {
      try {
        if (typeof raw !== 'string') return false;
        window.localStorage.setItem(CORRUPT_BACKDROP_BACKUP_KEY, raw.slice(0, MAX_CORRUPT_BACKUP_LENGTH));
        return true;
      } catch (_) {
        return false;
      }
    }

    function isValidBackdropRecordShape(parsed) {
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
      return [BACKDROP_SETTINGS_VERSION, M4_BACKDROP_SETTINGS_VERSION, M32_BACKDROP_SETTINGS_VERSION,
        M31_BACKDROP_SETTINGS_VERSION, M3_BACKDROP_SETTINGS_VERSION, LEGACY_BACKDROP_SETTINGS_VERSION]
        .includes(parsed.version);
    }

    function readBackdropSettings(preferredProfile) {
      let raw;
      let migratedFromLegacyKey = false;
      try {
        raw = window.localStorage.getItem(BACKDROP_SETTINGS_KEY);
        if (raw == null) {
          const legacyKey = decodeBase64Text(LEGACY_BACKDROP_SETTINGS_KEY_B64);
          if (legacyKey) {
            raw = window.localStorage.getItem(legacyKey);
            migratedFromLegacyKey = raw != null;
          }
        }
      } catch (_) {
        return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
      }
      if (raw == null) return { settings: makeDefaultBackdropSettings(), error: null };
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (_) {
        preserveCorruptBackdrop(raw);
        return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
      }
      try {
        if (!isValidBackdropRecordShape(parsed)) {
          preserveCorruptBackdrop(raw);
          return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
        }
        const settings = sanitizeBackdropSettings(parsed, preferredProfile);
        if (migratedFromLegacyKey) {
          // One-time forward migration into the new key. The retired key is
          // deliberately left untouched; a failed write keeps the migrated
          // in-memory settings and the next real commit retries persistence.
          try { writeBackdropSettings(settings); } catch (_) {}
        }
        return { settings, error: null };
      } catch (_) {
        preserveCorruptBackdrop(raw);
        return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
      }
    }

    function serializeProfile(input) {
      const p = input || PROFILE_DEFAULTS;
      const out = {};
      for (const field of SCHEMA.profileFields) out[field.key] = p[field.key];
      return out;
    }

    function writeBackdropSettings(next) {
      try {
        const profiles = next.profiles || makeDefaultProfiles();
        const payload = {
          version: BACKDROP_SETTINGS_VERSION,
          kind: next.kind,
          url: next.kind === 'url' ? next.url : null,
          enabled: next.enabled !== false,
          accentPreset: next.accentPreset,
          customAccentHex: normalizeHexColor(next.customAccentHex) || DEFAULT_CUSTOM_ACCENT_HEX,
          customChimeName: typeof next.customChimeName === 'string' ? next.customChimeName.slice(0, 120) : '',
          hasCustom: next.hasCustom === true,
          chimeSound: CHIME_SOUND_IDS.includes(next.chimeSound) ? next.chimeSound : BACKDROP_DEFAULTS.chimeSound,
          separateProfiles: next.separateProfiles !== false,
          profiles: {
            dark: serializeProfile(profiles.dark),
            light: serializeProfile(profiles.light),
          },
        };
        window.localStorage.setItem(BACKDROP_SETTINGS_KEY, JSON.stringify(payload));
        return true;
      } catch (_) {
        return false;
      }
    }

    function createBackdropRecord(file) {
      return {
        blob: file,
        name: typeof file.name === 'string' ? file.name.slice(0, BACKDROP_MAX_NAME_LENGTH) : '',
        type: file.type,
        updatedAt: Date.now(),
      };
    }

    function backdropRecordName(record) {
      return record && typeof record.name === 'string'
        ? record.name.slice(0, BACKDROP_MAX_NAME_LENGTH)
        : '';
    }

    function isUsableBackdropRecord(record) {
      if (!record || typeof record !== 'object') return false;
      const blob = record.blob;
      if (typeof Blob === 'undefined' || !(blob instanceof Blob)) return false;
      if (!BACKDROP_MIME_TYPES.includes(blob.type)) return false;
      return blob.size > 0 && blob.size <= BACKDROP_MAX_FILE_BYTES;
    }

    function computeBackdropScrimAlpha(brightness, colorScheme, dim) {
      const policy = colorScheme === 'dark' ? BACKDROP_SCRIM.dark : BACKDROP_SCRIM.light;
      let floor;
      if (typeof brightness !== 'number' || !Number.isFinite(brightness)) floor = policy.unknown;
      else if (brightness > policy.highThreshold) floor = policy.high;
      else if (brightness > policy.midThreshold) floor = policy.mid;
      else floor = 0;
      const rawDim = typeof dim === 'number' && Number.isFinite(dim)
        ? dim
        : PROFILE_DEFAULTS.dim;
      return (Math.max(rawDim, floor) / 100) * policy.scale;
    }

    function srgbChannelToLinear(channel) {
      const normalized = channel / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : Math.pow((normalized + 0.055) / 1.055, 2.4);
    }

    function sampleLocalBackdropBrightness(image) {
      try {
        if (typeof document === 'undefined') return null;
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) return null;
        context.drawImage(image, 0, 0, 16, 16);
        const pixels = context.getImageData(0, 0, 16, 16).data;
        let weightedLuminance = 0;
        let totalAlpha = 0;
        for (let offset = 0; offset < pixels.length; offset += 4) {
          const alpha = pixels[offset + 3] / 255;
          if (alpha <= 0) continue;
          const luminance =
            0.2126 * srgbChannelToLinear(pixels[offset]) +
            0.7152 * srgbChannelToLinear(pixels[offset + 1]) +
            0.0722 * srgbChannelToLinear(pixels[offset + 2]);
          weightedLuminance += luminance * alpha;
          totalAlpha += alpha;
        }
        if (totalAlpha <= 0) return null;
        const brightness = weightedLuminance / totalAlpha;
        return Number.isFinite(brightness) ? Math.min(1, Math.max(0, brightness)) : null;
      } catch (_) {
        // Tainted canvas, unavailable 2D context, or a failed draw all degrade
        // conservatively to the "unknown brightness" scrim floor.
        return null;
      }
    }

    // -----------------------------------------------------------------------
    // Motion visibility: a shared IntersectionObserver gates the CSS water
    // current on foreground capsules. document.hidden writes our page-hidden
    // marker; window blur/focus toggles .dsh-gg-paused on <body>. Both must
    // be clear before any active share is allowed to run.
    // -----------------------------------------------------------------------
    function collectProgressElements(node, output) {
      if (!node) return;
      try {
        if (typeof node.matches === 'function' && node.matches(MOTION_SELECTOR)) output.push(node);
      } catch (_) {}
      try {
        if (typeof node.querySelectorAll === 'function') {
          const nested = node.querySelectorAll(MOTION_SELECTOR);
          for (let index = 0; index < nested.length; index += 1) output.push(nested[index]);
        }
      } catch (_) {}
    }

    // Narrow host roots that can contain timeline progress. Observers attach
    // only to these; the body fallback is used solely until one appears.
    const SCOPED_PROGRESS_ROOTS = Object.freeze(['.timeline-dock', '.dsh-timeline', '.an3WzG_composerStack']);

    function findScopedProgressRoots(doc) {
      const roots = [];
      for (const selector of SCOPED_PROGRESS_ROOTS) {
        let found = [];
        try { found = doc.querySelectorAll(selector); } catch (_) {}
        for (const node of found) if (node && !roots.includes(node)) roots.push(node);
      }
      return roots;
    }

    // v2.1.4 composer isolation: the chat scrollBody carries the readability
    // alpha mask, so its sticky composerSeat must not remain its descendant.
    // Relocate the real seat into the already-relative host body as its last
    // child, expose measurements as custom properties and let CSS own layout.
    // Every step is tracked and reversed on disable/dispose.
    function installComposerIsolation(options) {
      const opts = options || {};
      const doc = opts.document || (typeof document !== 'undefined' ? document : null);
      const win = opts.window || (typeof window !== 'undefined' ? window : null);
      if (!doc || typeof doc.querySelectorAll !== 'function') return () => {};
      const SEAT_CLASS = 'an3WzG_composerSeat';
      const SCROLL_CLASS = 'an3WzG_scrollBody';
      const BODY_CLASS = 'an3WzG_body';
      const ISOLATED_ATTR = 'data-gg-composer-isolated';
      const VAR_LEFT = '--gg-composer-isolated-left';
      const VAR_WIDTH = '--gg-composer-isolated-width';
      const VAR_HEIGHT = '--gg-composer-isolated-height';
      const VAR_NAMES = [VAR_LEFT, VAR_WIDTH, VAR_HEIGHT];
      const VAR_DOCK_CLEARANCE = '--dsh-gg-dock-clearance';
      const DOCK_CLEARANCE_GAP = 10;
      const records = new Map();
      let active = true;
      let frame = null;
      let frameFallback = false;
      let mutationObserver = null;
      let resizeObserver = null;
      let dockRoot = null;
      let priorDockClearance = null;
      let dockClearanceWritten = false;

      const formatPx = (value) => `${Math.round(value * 100) / 100}px`;
      const classHas = (node, name) => Boolean(node && node.classList && node.classList.contains(name));
      function setVar(record, name, value) {
        try {
          if (record.seat.style.getPropertyValue(name) !== value) record.seat.style.setProperty(name, value);
        } catch (_) {}
      }
      function restoreDockClearance() {
        if (!dockClearanceWritten) return;
        dockClearanceWritten = false;
        const root = dockRoot || doc.documentElement;
        const saved = priorDockClearance;
        dockRoot = null;
        priorDockClearance = null;
        if (!root || !root.style) return;
        try {
          if (saved && saved.value) root.style.setProperty(VAR_DOCK_CLEARANCE, saved.value, saved.priority || '');
          else root.style.removeProperty(VAR_DOCK_CLEARANCE);
        } catch (_) {}
      }
      function publishDockClearance(seatHeight) {
        const root = doc.documentElement;
        if (!root || !root.style) return;
        try {
          if (!dockClearanceWritten) {
            priorDockClearance = {
              value: root.style.getPropertyValue(VAR_DOCK_CLEARANCE),
              priority: root.style.getPropertyPriority(VAR_DOCK_CLEARANCE),
            };
            dockRoot = root;
            dockClearanceWritten = true;
          }
          const clearance = `${Math.ceil(seatHeight + DOCK_CLEARANCE_GAP)}px`;
          if (root.style.getPropertyValue(VAR_DOCK_CLEARANCE) !== clearance) {
            root.style.setProperty(VAR_DOCK_CLEARANCE, clearance);
          }
        } catch (_) {}
      }
      function applyMetrics(record) {
        const { seat, hostBody } = record;
        if (!seat.isConnected || seat.parentElement !== hostBody) return;
        try {
          const bodyRect = hostBody.getBoundingClientRect();
          if (!bodyRect || !(bodyRect.width > 0)) return;
          const width = Math.max(0, bodyRect.width - record.left - record.rightInset);
          setVar(record, VAR_LEFT, formatPx(record.left));
          setVar(record, VAR_WIDTH, formatPx(width));
          const seatRect = seat.getBoundingClientRect();
          if (seatRect && seatRect.height > 0) {
            setVar(record, VAR_HEIGHT, formatPx(seatRect.height));
            // Live dock-aware clearance: the host composer no longer occupies
            // flow inside the scroller, so reserve its full height plus 10px.
            publishDockClearance(seatRect.height);
          }
        } catch (_) {}
      }
      function releaseRecord(record, restorePosition) {
        if (!record) return;
        const { seat, originalParent, originalNextSibling, hostBody } = record;
        try {
          if (record.priorAttr === null) seat.removeAttribute(ISOLATED_ATTR);
          else seat.setAttribute(ISOLATED_ATTR, record.priorAttr);
        } catch (_) {}
        for (const saved of record.savedVars) {
          try {
            if (saved.value) seat.style.setProperty(saved.name, saved.value, saved.priority);
            else seat.style.removeProperty(saved.name);
          } catch (_) {}
        }
        if (restorePosition && originalParent && seat.parentElement === hostBody) {
          try {
            if (originalNextSibling && originalNextSibling.parentNode === originalParent) {
              originalParent.insertBefore(seat, originalNextSibling);
            } else {
              originalParent.appendChild(seat);
            }
          } catch (_) {}
        }
        try { if (resizeObserver) { resizeObserver.unobserve(seat); if (hostBody) resizeObserver.unobserve(hostBody); } } catch (_) {}
        records.delete(seat);
        if (records.size === 0) restoreDockClearance();
        else for (const remaining of records.values()) applyMetrics(remaining);
      }
      function adopt(seat, scrollBody, hostBody) {
        let seatRect;
        let bodyRect;
        try {
          seatRect = seat.getBoundingClientRect();
          bodyRect = hostBody.getBoundingClientRect();
        } catch (_) { return; }
        if (!seatRect || !bodyRect || !(seatRect.width > 0) || !(bodyRect.width > 0)) return;
        const record = {
          seat, hostBody,
          originalParent: scrollBody,
          originalNextSibling: seat.nextSibling,
          priorAttr: seat.hasAttribute(ISOLATED_ATTR) ? seat.getAttribute(ISOLATED_ATTR) : null,
          savedVars: VAR_NAMES.map((name) => {
            try { return { name, value: seat.style.getPropertyValue(name), priority: seat.style.getPropertyPriority(name) }; }
            catch (_) { return { name, value: '', priority: '' }; }
          }),
          left: Math.max(0, seatRect.left - bodyRect.left),
          rightInset: Math.max(0, bodyRect.right - seatRect.right),
        };
        records.set(seat, record);
        try {
          hostBody.appendChild(seat);
          seat.setAttribute(ISOLATED_ATTR, 'true');
          setVar(record, VAR_LEFT, formatPx(record.left));
          setVar(record, VAR_WIDTH, formatPx(seatRect.width));
          setVar(record, VAR_HEIGHT, formatPx(seatRect.height));
          if (resizeObserver) { try { resizeObserver.observe(hostBody); resizeObserver.observe(seat); } catch (_) {} }
          applyMetrics(record);
        } catch (_) {
          releaseRecord(record, true);
        }
      }
      function sync() {
        if (!active) return;
        for (const record of [...records.values()]) {
          if (!record.seat.isConnected || record.seat.parentElement !== record.hostBody) {
            releaseRecord(record, false);
            continue;
          }
          applyMetrics(record);
        }
        let seats = [];
        try { seats = doc.querySelectorAll(`.${SEAT_CLASS}`); } catch (_) { seats = []; }
        for (const seat of seats) {
          if (!active || records.has(seat) || !seat.isConnected) continue;
          const scrollBody = seat.parentElement;
          if (!classHas(scrollBody, SCROLL_CLASS)) continue;
          // Live host hierarchy inserts display:contents wrappers between the
          // scrollport and the real body; climb ancestors to that actual body.
          let hostBody = scrollBody.parentElement;
          while (hostBody && !classHas(hostBody, BODY_CLASS)) hostBody = hostBody.parentElement;
          if (!hostBody) continue;
          adopt(seat, scrollBody, hostBody);
        }
      }
      function cancelFrame() {
        if (frame === null) return;
        try {
          if (frameFallback) clearTimeout(frame);
          else if (win && typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(frame);
        } catch (_) {}
        frame = null;
        frameFallback = false;
      }
      function schedule() {
        if (!active || frame !== null) return;
        try {
          if (win && typeof win.requestAnimationFrame === 'function') {
            frameFallback = false;
            frame = win.requestAnimationFrame(() => { frame = null; sync(); });
          } else {
            frameFallback = true;
            frame = setTimeout(() => { frame = null; sync(); }, 16);
          }
        } catch (_) {
          try { frameFallback = true; frame = setTimeout(() => { frame = null; sync(); }, 16); } catch (_) { frame = null; }
        }
      }
      const MO = win && typeof win.MutationObserver === 'function' ? win.MutationObserver : null;
      if (MO) {
        try {
          mutationObserver = new MO(() => { schedule(); });
          const target = doc.documentElement || doc.body;
          if (target) mutationObserver.observe(target, { childList: true, subtree: true });
        } catch (_) { mutationObserver = null; }
      }
      const RO = win && typeof win.ResizeObserver === 'function' ? win.ResizeObserver : null;
      if (RO) {
        try {
          resizeObserver = new RO(() => {
            if (!active) return;
            // Event-driven: update measured variables and root clearance
            // synchronously; no extra timer or idle animation-frame loop.
            for (const record of records.values()) {
              if (record.seat.isConnected && record.seat.parentElement === record.hostBody) applyMetrics(record);
            }
          });
        } catch (_) { resizeObserver = null; }
      }
      const onResize = () => { schedule(); };
      try { if (win && typeof win.addEventListener === 'function') win.addEventListener('resize', onResize, { passive: true }); } catch (_) {}
      sync();
      schedule();
      function cleanup() {
        if (!active) return;
        active = false;
        cancelFrame();
        if (mutationObserver) { try { mutationObserver.disconnect(); } catch (_) {} mutationObserver = null; }
        if (resizeObserver) { try { resizeObserver.disconnect(); } catch (_) {} resizeObserver = null; }
        try { if (win && typeof win.removeEventListener === 'function') win.removeEventListener('resize', onResize); } catch (_) {}
        for (const record of [...records.values()]) releaseRecord(record, true);
        records.clear();
        restoreDockClearance();
      }
      return cleanup;
    }

    function installScopedMotionVisibility() {
      if (typeof document === 'undefined') return () => {};
      const doc = document;
      const root = doc.documentElement || null;
      const IO = typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function'
        ? window.IntersectionObserver : null;
      const MO = typeof window !== 'undefined' && typeof window.MutationObserver === 'function'
        ? window.MutationObserver : null;
      const observedBars = new Set();
      const rootObservers = new Map();
      let fallbackObserver = null;
      let intersectionObserver = null;
      let active = true;
      let windowFocused = true;
      let frame = null;
      let pendingNodes = [];
      try { windowFocused = typeof doc.hasFocus === 'function' ? doc.hasFocus() : true; } catch (_) { windowFocused = true; }

      function markMotion(element, visible) {
        if (!element || typeof element.setAttribute !== 'function') return;
        try {
          if (visible) element.setAttribute('data-gg-motion', 'visible');
          else element.removeAttribute('data-gg-motion');
        } catch (_) {}
      }
      function syncPageHidden() {
        if (!active || !root) return;
        try { if (doc.hidden) root.dataset.ggPageHidden = 'true'; else delete root.dataset.ggPageHidden; } catch (_) {}
        try {
          const body = doc.body || null;
          if (body && body.classList) body.classList.toggle('dsh-gg-paused', Boolean(doc.hidden) || !windowFocused);
        } catch (_) {}
      }
      function onWindowBlur() { windowFocused = false; syncPageHidden(); }
      function onWindowFocus() { windowFocused = true; syncPageHidden(); rebind(); }

      if (IO) {
        try {
          intersectionObserver = new IO((entries) => {
            if (!active) return;
            for (const entry of entries) {
              if (!observedBars.has(entry.target)) { markMotion(entry.target, false); continue; }
              markMotion(entry.target, Boolean(entry.isIntersecting && entry.intersectionRatio > 0));
            }
          }, { threshold: [0, 0.01] });
        } catch (_) { intersectionObserver = null; }
      }
      function observeBar(element) {
        if (!active || !intersectionObserver || !element || observedBars.has(element)) return;
        observedBars.add(element);
        try { intersectionObserver.observe(element); } catch (_) { observedBars.delete(element); markMotion(element, false); }
      }
      function schedule() {
        if (frame !== null || !active) return;
        try { frame = window.requestAnimationFrame(flush); }
        catch (_) { frame = setTimeout(flush, 16); }
      }
      function flush() {
        frame = null;
        if (!active) return;
        const nodes = pendingNodes;
        pendingNodes = [];
        for (const node of nodes) collectProgressElements(node, pendingNodes);
        for (const element of pendingNodes) observeBar(element);
        pendingNodes = [];
        for (const element of [...observedBars]) {
          if (element.isConnected) continue;
          markMotion(element, false);
          try { intersectionObserver && intersectionObserver.unobserve(element); } catch (_) {}
          observedBars.delete(element);
        }
        rebind();
      }
      function onMutation(records) {
        if (!active) return;
        for (const record of records) {
          if (record.type !== 'childList' || !record.addedNodes) continue;
          for (let i = 0; i < record.addedNodes.length; i += 1) pendingNodes.push(record.addedNodes[i]);
        }
        if (pendingNodes.length) schedule();
        // A narrow root being replaced must trigger rediscovery even when no
        // progress node was added in the same batch.
        if (records.some((record) => record.removedNodes && record.removedNodes.length)) schedule();
      }
      function observeRoot(node) {
        if (!MO || !node) return;
        try {
          const observer = new MO(onMutation);
          observer.observe(node, { childList: true, subtree: true });
          rootObservers.set(node, observer);
        } catch (_) {}
      }
      function rebind() {
        if (!active || !MO) return;
        const roots = findScopedProgressRoots(doc);
        if (roots.length) {
          if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
          for (const [node, observer] of [...rootObservers]) {
            if (node.isConnected && roots.includes(node)) continue;
            try { observer.disconnect(); } catch (_) {}
            rootObservers.delete(node);
          }
          for (const node of roots) {
            if (rootObservers.has(node)) continue;
            observeRoot(node);
            try { for (const bar of node.querySelectorAll(MOTION_SELECTOR)) observeBar(bar); } catch (_) {}
          }
        } else if (!fallbackObserver) {
          for (const observer of rootObservers.values()) { try { observer.disconnect(); } catch (_) {} }
          rootObservers.clear();
          try {
            fallbackObserver = new MO(onMutation);
            fallbackObserver.observe(doc.body || doc.documentElement, { childList: true, subtree: true });
          } catch (_) { fallbackObserver = null; }
        }
      }

      try { doc.addEventListener('visibilitychange', syncPageHidden); } catch (_) {}
      try { window.addEventListener('blur', onWindowBlur); window.addEventListener('focus', onWindowFocus); } catch (_) {}
      syncPageHidden();
      try { for (const bar of doc.querySelectorAll(MOTION_SELECTOR)) observeBar(bar); } catch (_) {}
      rebind();
      return function cleanupScopedMotionVisibility() {
        if (!active) return;
        active = false;
        if (frame !== null) { try { window.cancelAnimationFrame ? window.cancelAnimationFrame(frame) : clearTimeout(frame); } catch (_) {} frame = null; }
        pendingNodes = [];
        try { doc.removeEventListener('visibilitychange', syncPageHidden); } catch (_) {}
        try { window.removeEventListener('blur', onWindowBlur); window.removeEventListener('focus', onWindowFocus); } catch (_) {}
        if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
        for (const observer of rootObservers.values()) { try { observer.disconnect(); } catch (_) {} }
        rootObservers.clear();
        if (intersectionObserver) { try { intersectionObserver.disconnect(); } catch (_) {} intersectionObserver = null; }
        for (const element of observedBars) markMotion(element, false);
        observedBars.clear();
        try {
          if (root) { if (root.dataset) delete root.dataset.ggPageHidden; else root.removeAttribute('data-gg-page-hidden'); }
          if (doc.body && doc.body.classList) doc.body.classList.remove('dsh-gg-paused');
        } catch (_) {}
      };
    }

    // -----------------------------------------------------------------------
    // Appearance handoff helpers. CSS variables stay unitless ratios in 0..1
    // (or seconds for the flow duration); the persisted sliders keep their
    // human percentage integers.
    // -----------------------------------------------------------------------
    function formatUnitRatio(percentValue) {
      return String(Number((percentValue / 100).toFixed(4)));
    }

    function flowDurationSeconds(flowSpeed) {
      const speed = clampInteger(flowSpeed, NUMERIC_PROFILE_RANGES.flowSpeed.min, NUMERIC_PROFILE_RANGES.flowSpeed.max);
      return FLOW_DURATION_SLOW_SECONDS
        - (speed / 100) * (FLOW_DURATION_SLOW_SECONDS - FLOW_DURATION_BRISK_SECONDS);
    }

    function formatFlowDuration(flowSpeed) {
      return `${Number(flowDurationSeconds(flowSpeed).toFixed(2))}s`;
    }

    function hexColorToRgbTriplet(hex) {
      const value = typeof hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.slice(1) : '38BDF8';
      const red = Number.parseInt(value.slice(0, 2), 16);
      const green = Number.parseInt(value.slice(2, 4), 16);
      const blue = Number.parseInt(value.slice(4, 6), 16);
      return `${red}, ${green}, ${blue}`;
    }

    function relativeLuminance(hex) {
      const value = normalizeHexColor(hex) || '#000000';
      const channels = [1, 3, 5].map((i) => Number.parseInt(value.slice(i, i + 2), 16) / 255)
        .map((c) => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    }

    // Move an accent toward white (Dark) or black (Light) until it meets the
    // requested contrast ratio against the relevant card surface.
    function ensureContrastHex(hex, backgroundHex, minimum, lighten) {
      const source = normalizeHexColor(hex) || '#38BDF8';
      const bgLum = relativeLuminance(backgroundHex);
      const rgb = [1, 3, 5].map((i) => Number.parseInt(source.slice(i, i + 2), 16));
      for (let step = 0; step <= 100; step += 1) {
        const mix = step / 100;
        const candidate = rgb.map((c) => Math.round(lighten ? c + (255 - c) * mix : c * (1 - mix)));
        const value = '#' + candidate.map((c) => c.toString(16).padStart(2, '0')).join('');
        const lum = relativeLuminance(value);
        const ratio = (Math.max(lum, bgLum) + 0.05) / (Math.min(lum, bgLum) + 0.05);
        if (ratio >= minimum) return value.toUpperCase();
      }
      return lighten ? '#FFFFFF' : '#000000';
    }

      function formatSlowAccentDuration(flowSpeed) {
      const ratio = flowDurationSeconds(flowSpeed) / flowDurationSeconds(PROFILE_DEFAULTS.flowSpeed);
        return `${Number((SLOW_ACCENT_DURATION_DEFAULT_SECONDS * ratio).toFixed(2))}s`;
    }

    function formatBarMotionDuration(baseSeconds, flowSpeed) {
      const ratio = flowDurationSeconds(flowSpeed) / flowDurationSeconds(PROFILE_DEFAULTS.flowSpeed);
      return `${Number((baseSeconds * ratio).toFixed(2))}s`;
    }

    function rangeFillPercent(value, min, max) {
      const numericValue = typeof value === 'number' ? value : Number(value);
      const numericMin = typeof min === 'number' ? min : Number(min);
      const numericMax = typeof max === 'number' ? max : Number(max);
      if (!Number.isFinite(numericValue) || !Number.isFinite(numericMin)
        || !Number.isFinite(numericMax) || numericMax <= numericMin) return 0;
      return clampInteger(((numericValue - numericMin) / (numericMax - numericMin)) * 100, 0, 100);
    }

    // ---- Polarity-tuned accents -------------------------------------------
    // One HSL derivation handles every curated seed and arbitrary custom
    // picker colors. dark clamps to rich, low-glare jewel stops; light
    // clamps to deep ink, luminous mid and pale frosted light stops. Hue is
    // preserved; chroma-damped saturation keeps near-white/grayscale inputs
    // neutral instead of inventing saturated colors (pure black/white/gray
    // remain neutral gray at the clamped lightness anchors).
    function hexToHsl(hex) {
      const normalized = normalizeHexColor(hex) || DEFAULT_CUSTOM_ACCENT_HEX;
      const raw = normalized.slice(1);
      const red = Number.parseInt(raw.slice(0, 2), 16) / 255;
      const green = Number.parseInt(raw.slice(2, 4), 16) / 255;
      const blue = Number.parseInt(raw.slice(4, 6), 16) / 255;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const chroma = max - min;
      const lightness = (max + min) / 2;
      let hue = 0;
      if (chroma > 1e-9) {
        if (max === red) hue = ((green - blue) / chroma) % 6;
        else if (max === green) hue = ((blue - red) / chroma) + 2;
        else hue = ((red - green) / chroma) + 4;
        hue *= 60;
        if (hue < 0) hue += 360;
      }
      let saturation = 0;
      if (chroma > 1e-9) {
        const denominator = 1 - Math.abs((2 * lightness) - 1);
        saturation = denominator > 1e-9 ? chroma / denominator : 0;
      }
      return {
        hue,
        saturation: Math.min(1, Math.max(0, saturation)),
        lightness,
        chroma,
      };
    }

    function hslToHex(hue, saturation, lightness) {
      const h = ((hue % 360) + 360) % 360;
      const s = Math.min(1, Math.max(0, saturation));
      const l = Math.min(1, Math.max(0, lightness));
      const c = (1 - Math.abs((2 * l) - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - (c / 2);
      let red = 0;
      let green = 0;
      let blue = 0;
      if (h < 60) { red = c; green = x; blue = 0; }
      else if (h < 120) { red = x; green = c; blue = 0; }
      else if (h < 180) { red = 0; green = c; blue = x; }
      else if (h < 240) { red = 0; green = x; blue = c; }
      else if (h < 300) { red = x; green = 0; blue = c; }
      else { red = c; green = 0; blue = x; }
      const channel = (value) => Math.round(Math.min(1, Math.max(0, value + m)) * 255)
        .toString(16)
        .padStart(2, '0')
        .toUpperCase();
      return `#${channel(red)}${channel(green)}${channel(blue)}`;
    }

    function tuneAccentColors(baseHex, palette) {
      const source = hexToHsl(baseHex);
      // HSL saturation alone can be high for a barely tinted near-white;
      // damping by absolute chroma keeps such picker colors neutral and robust.
      const effectiveSaturation = Math.min(1, source.saturation, source.chroma * 2.5);
      const stops = ACCENT_POLARITY_STOPS[palette] || ACCENT_POLARITY_STOPS.dark;
      return Object.freeze(stops.map((stop) => {
        const saturationPercent = Math.min(stop.saturationCap, effectiveSaturation * stop.saturationFactor * 100);
        return hslToHex(source.hue, saturationPercent / 100, stop.lightness / 100);
      }));
    }

    function resolveAccent(id, palette, customHex) {
      const resolvedPalette = palette === 'light' ? 'light' : 'dark';
      let rawBase;
      if (id === 'custom') {
        rawBase = normalizeHexColor(customHex) || DEFAULT_CUSTOM_ACCENT_HEX;
      } else {
        const curated = ACCENT_PALETTES[id] || ACCENT_PALETTES[DEFAULT_ACCENT_PRESET] || ACCENT_PALETTES.sapphire;
        const rawStops = curated[resolvedPalette] || curated.dark || curated.light;
        rawBase = rawStops[1];
      }
      return Object.freeze({
        raw: rawBase,
        colors: tuneAccentColors(rawBase, resolvedPalette),
      });
    }

    // Lightweight picker-drag preview for the two-element custom editor: the
      // native color input itself is the swatch, so its value/style is
    // updated together with the editable hex input's live DOM value. No React
    // state, no controller publish, no root/storage change during the drag.
    function previewAccentInControl(colorEl, hexEl, palette, hex) {
      const normalized = normalizeHexColor(hex);
      if (normalized === null) return false;
      const colors = resolveAccent('custom', palette, normalized).colors;
      if (colorEl) {
        try { colorEl.value = normalized.toLowerCase(); } catch (_) {}
        if (colorEl.style) {
          try {
            colorEl.style.backgroundColor = colors[1];
            colorEl.style.setProperty('--dsh-gg-swatch-1', colors[0]);
            colorEl.style.setProperty('--dsh-gg-swatch-2', colors[1]);
            colorEl.style.setProperty('--dsh-gg-swatch-3', colors[2]);
          } catch (_) {}
        }
      }
      if (hexEl) {
        try {
          hexEl.value = normalized;
        } catch (_) {}
      }
      return true;
    }

    // -----------------------------------------------------------------------
    // Run cue engine: isolated, disposable observation of the hero progress
    // capsule and native approval cards. Completion is a <100 -> done/100
    // crossing from an active run and obeys Minimum Run Duration. Pause /
    // approval is immediate amber and ignores the threshold. All state,
    // observers, listeners, timers and audio nodes live in this closure and
    // are released by stop(); nothing here runs while Get Glassed! is off.
    // -----------------------------------------------------------------------
    const CUE_ANIMATION_FALLBACK_MS = 1600;
    const HERO_TRACK_SELECTORS = Object.freeze([
      '.timeline-overall .timeline-progress',
      '.timeline-overview .timeline-progress',
      '.timeline-dock .timeline-progress',
    ]);
    const APPROVAL_ATTENTION_STATUSES = new Set([
      'paused',
      'blocked',
      'waiting',
      'awaiting',
      'approval',
      'waiting-approval',
      'awaiting-approval',
      'pending-approval',
      'needs-approval',
      'requires-approval',
      'suspended',
      'on-hold',
    ]);
    const APPROVAL_ATTENTION_STATUS_PATTERN = /(?:^|-)(?:approval|awaiting|waiting|paused|blocked)(?:-|$)/;
    const APPROVAL_LABEL_PATTERN = /(?:\bpaused\b|\bapproval\b|\b(?:waiting|awaiting)\b[^.]{0,36}\b(?:approval|confirmation|permission|input|decision|user|review)\b)/i;
    const CUE_HERO_OBSERVED_ATTRIBUTES = Object.freeze([
      'data-status',
      'data-state',
      'aria-valuenow',
      'aria-valuetext',
      'aria-label',
      'aria-busy',
      'title',
    ]);

    function normalizeHeroStatus(rawStatus, percent) {
      let status = typeof rawStatus === 'string'
        ? rawStatus.trim().toLowerCase().replace(/[_\s]+/g, '-')
        : '';
      const aliases = {
        running: 'active',
        'in-progress': 'active',
        working: 'active',
        busy: 'active',
        complete: 'done',
        completed: 'done',
        finished: 'done',
        success: 'done',
        succeeded: 'done',
        idle: 'pending',
        queued: 'pending',
        'not-started': 'pending',
        suspend: 'paused',
        paused: 'paused',
      };
      if (aliases[status]) status = aliases[status];
      if (!status) {
        if (percent !== null && percent >= 100) status = 'done';
        else if (percent !== null && percent > 0) status = 'active';
        else if (percent !== null) status = 'pending';
        else status = 'unknown';
      }
      return status;
    }

    function readHeroState(track) {
      let rawStatus = '';
      try {
        rawStatus = track.getAttribute('data-status') || track.getAttribute('data-state') || '';
      } catch (_) {}
      let percent = null;
      try {
        const nowAttr = track.getAttribute('aria-valuenow');
        if (nowAttr !== null && nowAttr !== '') {
          const parsed = Number.parseFloat(String(nowAttr).replace(',', '.'));
          if (Number.isFinite(parsed)) percent = parsed;
        }
        if (percent === null) {
          const text = track.getAttribute('aria-valuetext');
          if (typeof text === 'string') {
            const match = text.match(/(-?\d+(?:[.,]\d+)?)\s*%/);
            if (match) {
              const parsed = Number.parseFloat(match[1].replace(',', '.'));
              if (Number.isFinite(parsed)) percent = parsed;
            }
          }
        }
        if (percent === null && track.firstElementChild && track.firstElementChild.style) {
          const width = track.firstElementChild.style.width;
          if (typeof width === 'string' && width.trim().endsWith('%')) {
            const parsed = Number.parseFloat(width);
            if (Number.isFinite(parsed)) percent = parsed;
          }
        }
      } catch (_) {}
      if (percent !== null) percent = Math.min(100, Math.max(0, percent));
      let rawStatusSafe = typeof rawStatus === 'string' ? rawStatus : '';
      let status = normalizeHeroStatus(rawStatusSafe, percent);
      // A paused/blocked/waiting status keeps its identity for attention
      // checks even if it is not one of the core task statuses.
      let labelText = '';
      try {
        labelText = [
          track.getAttribute('aria-label'),
          track.getAttribute('aria-valuetext'),
          track.getAttribute('title'),
        ].filter((value) => typeof value === 'string' && value.length > 0).join(' ');
      } catch (_) {}
      const attention = APPROVAL_ATTENTION_STATUSES.has(status)
        || APPROVAL_ATTENTION_STATUS_PATTERN.test(status)
        || APPROVAL_LABEL_PATTERN.test(labelText);
      const complete = !attention
        && status !== 'retired'
        && (status === 'done' || (percent !== null && percent >= 100));
      const ongoing = !attention && !complete
        && (status === 'active'
          || (status === 'unknown' && percent !== null && percent > 0 && percent < 100));
      return { rawStatus: rawStatusSafe, status, percent, attention, complete, ongoing };
    }

    function createCueEngine(options) {
      const opts = options || {};
      const win = opts.window || (typeof window !== 'undefined' ? window : null);
      const doc = opts.document || (typeof document !== 'undefined' ? document : null);
      const getProfile = typeof opts.getProfile === 'function' ? opts.getProfile : () => PROFILE_DEFAULTS;
      const isEnabled = typeof opts.isEnabled === 'function' ? opts.isEnabled : () => true;
      const MutationObserverCtor = win && typeof win.MutationObserver === 'function'
        ? win.MutationObserver
        : null;
      let active = false;
      const observers = new Map();
      let cueFrame = null;
      let fallbackObserver = null;
      let trackedHero = null;
      let lastComplete = null;
      let lastAttention = null;
      let runActive = false;
      let runStartedAt = null;
      let cueEl = null;
      let cueTimer = null;
      let rootCueTarget = null;
      let audioContext = null;
      let audioEra = 0;
      let audioGestureCleanup = null;
      const activeAudioNodes = new Set();
      let activeCustomSource = null;
      let activeCustomGain = null;
      let decodedChimeBlob = null;
      let decodedChimeBuffer = null;
      let failedChimeBlob = null;
      let chimeDecodeTask = null;
      const decodedBuiltinBuffers = new Map();
      const failedBuiltinChimes = new Set();
      const builtinDecodeTasks = new Map();
      const getCustomChime = typeof opts.getCustomChime === 'function' ? opts.getCustomChime : () => null;
      const getChimeSound = typeof opts.getChimeSound === 'function' ? opts.getChimeSound : () => PRIMARY_CHIME_SOUND;
      const knownApprovalKeys = new Set();
      const knownApprovalNodes = new WeakSet();

      function currentProfile() {
        try {
          return getProfile() || PROFILE_DEFAULTS;
        } catch (_) {
          return PROFILE_DEFAULTS;
        }
      }

      function enabledNow() {
        try {
          return active && isEnabled() !== false;
        } catch (_) {
          return false;
        }
      }

      function findHeroTrack() {
        if (!doc) return null;
        const candidates = [];
        for (const selector of HERO_TRACK_SELECTORS) {
          try {
            const found = typeof doc.querySelectorAll === 'function'
              ? doc.querySelectorAll(selector)
              : (typeof doc.querySelector === 'function' ? [doc.querySelector(selector)] : []);
            for (let index = 0; index < found.length; index += 1) {
              const node = found[index];
              if (node && !candidates.includes(node)) candidates.push(node);
            }
          } catch (_) {}
        }
        if (candidates.length === 0) return null;
        // Prefer a track that is actually laid out: an overview panel can stay
        // mounted (display:none) while the always-visible dock is the live
        // hero. In non-layout environments every rect list is empty, so the
        // first matching track (the contract's primary hero) wins.
        for (const candidate of candidates) {
          try {
            if (typeof candidate.getClientRects === 'function' && candidate.getClientRects().length > 0) {
              return candidate;
            }
          } catch (_) {}
        }
        return candidates[0];
      }

      // ---- Visual run cue overlay ------------------------------------------
      function cueRootElement() {
        try { return doc && doc.documentElement ? doc.documentElement : null; } catch (_) { return null; }
      }

      function clearRootCuePulse() {
        const root = cueRootElement();
        if (!root) return;
        try { root.removeAttribute('data-gg-cue-pulse'); } catch (_) {}
      }

      function bindRootCueAnimationEnd() {
        const root = cueRootElement();
        if (!root || rootCueTarget === root || typeof root.addEventListener !== 'function') return;
        if (rootCueTarget) {
          try { rootCueTarget.removeEventListener('animationend', onCueAnimationEnd); } catch (_) {}
        }
        try {
          root.addEventListener('animationend', onCueAnimationEnd);
          rootCueTarget = root;
        } catch (_) { rootCueTarget = null; }
      }

      function unbindRootCueAnimationEnd() {
        const root = rootCueTarget;
        rootCueTarget = null;
        if (!root) return;
        try { root.removeEventListener('animationend', onCueAnimationEnd); } catch (_) {}
      }

      function finishVisualCue() {
        if (cueTimer !== null) {
          clearTimeout(cueTimer);
          cueTimer = null;
        }
        // The shared root rim attribute clears even if the overlay node was
        // already removed or creation failed.
        clearRootCuePulse();
        if (!cueEl) return;
        try { cueEl.setAttribute('data-gg-animating', 'false'); } catch (_) {}
      }

      function onCueAnimationEnd(event) {
        if (!event) return;
        const root = cueRootElement();
        if (cueEl && event.target === cueEl) {
          finishVisualCue();
          return;
        }
        if (root && event.target === root) {
          try {
            if (root.getAttribute('data-gg-cue-pulse') === 'running') finishVisualCue();
          } catch (_) {}
        }
      }

      function ensureCueElement() {
        if (cueEl && cueEl.isConnected) return cueEl;
        if (!doc || !doc.body) return null;
        try {
          const stale = typeof doc.getElementById === 'function' ? doc.getElementById('dsh-gg-run-cue') : null;
          if (stale && stale.parentNode) stale.parentNode.removeChild(stale);
        } catch (_) {}
        try {
          const node = doc.createElement('div');
          node.id = 'dsh-gg-run-cue';
          node.className = 'dsh-gg-run-cue';
          node.setAttribute('data-cue', 'completion');
          node.setAttribute('data-gg-animating', 'false');
          node.setAttribute('aria-hidden', 'true');
          const line = doc.createElement('span');
          line.className = 'dsh-gg-run-cue-line';
          node.appendChild(line);
          node.addEventListener('animationend', onCueAnimationEnd);
          doc.body.appendChild(node);
          cueEl = node;
          return node;
        } catch (_) {
          cueEl = null;
          return null;
        }
      }

      function fireVisualCue(kind) {
        if (!enabledNow()) return;
        const element = ensureCueElement();
        if (!element) return;
        const root = cueRootElement();
        const accentPulse = kind === 'completion' || kind === 'test';
        bindRootCueAnimationEnd();
        if (cueTimer !== null) {
          clearTimeout(cueTimer);
          cueTimer = null;
        }
        try {
          element.setAttribute('data-cue', kind);
          // Toggle through a flushed false state so repeating the same cue
          // restarts the CSS animation from the beginning.
          element.setAttribute('data-gg-animating', 'false');
          if (root) {
            // Accent pulses also echo on the shared root rim. Approval stays
            // amber-only and never receives that echo.
            if (accentPulse) root.setAttribute('data-gg-cue-pulse', 'false');
            else root.removeAttribute('data-gg-cue-pulse');
          }
          void element.offsetWidth;
          element.setAttribute('data-gg-animating', 'true');
          if (accentPulse && root) root.setAttribute('data-gg-cue-pulse', 'running');
        } catch (_) {
          return;
        }
        cueTimer = setTimeout(() => {
          cueTimer = null;
          finishVisualCue();
        }, CUE_ANIMATION_FALLBACK_MS);
      }

      // ---- Synthesized muted glass chime (Web Audio only) ------------------
      function getAudioContext() {
        if (!active) return null;
        if (audioContext && audioContext.state !== 'closed') return audioContext;
        const Ctor = win && (win.AudioContext || win.webkitAudioContext);
        if (typeof Ctor !== 'function') return null;
        try {
          audioContext = new Ctor();
        } catch (_) {
          audioContext = null;
        }
        return audioContext;
      }

      function cancelActiveCustomChime() {
        const source = activeCustomSource;
        const gain = activeCustomGain;
        activeCustomSource = null;
        activeCustomGain = null;
        if (!source && !gain) return;
        if (source) {
          try { source.onended = null; } catch (_) {}
          try { source.stop(); } catch (_) {}
          try { source.disconnect(); } catch (_) {}
        }
        if (gain) { try { gain.disconnect(); } catch (_) {} }
      }

      function scheduleCustomChime(context, buffer, volumePercent) {
        const mode = currentProfile().completionCue;
        if (!enabledNow() || (mode !== 'chime' && mode !== 'both')
          || context !== audioContext || context.state !== 'running' || !buffer) return false;
        const duration = typeof buffer.duration === 'number' && Number.isFinite(buffer.duration) ? buffer.duration : 0;
        if (duration <= 0) return false;
        cancelActiveChimeNodes();
        cancelActiveCustomChime();
        const volume = Math.min(1, Math.max(0.1, volumePercent / 100));
        const base = typeof context.currentTime === 'number' ? context.currentTime : 0;
        const length = Math.min(duration, CHIME_MAX_PLAY_SECONDS);
        const peak = Math.max(0.0002, 0.24 * volume);
        let source = null;
        let gain = null;
        try {
          source = context.createBufferSource();
          gain = context.createGain();
          source.buffer = buffer;
          const fadeIn = Math.min(0.02, length * 0.2);
          const fadeOutStart = Math.max(base + fadeIn + 0.01, base + length - Math.min(0.25, length * 0.3));
          gain.gain.setValueAtTime(0.0001, base);
          gain.gain.exponentialRampToValueAtTime(peak, base + fadeIn);
          gain.gain.setValueAtTime(peak, fadeOutStart);
          gain.gain.exponentialRampToValueAtTime(0.0001, base + length);
          source.connect(gain);
          gain.connect(context.destination);
          activeCustomSource = source;
          activeCustomGain = gain;
          source.onended = () => {
            if (activeCustomSource === source) { activeCustomSource = null; activeCustomGain = null; }
            try { source.disconnect(); } catch (_) {}
            try { gain.disconnect(); } catch (_) {}
          };
          source.start(base);
          source.stop(base + length + 0.03);
          return true;
        } catch (_) {
          try { if (source) source.disconnect(); } catch (_) {}
          try { if (gain) gain.disconnect(); } catch (_) {}
          if (activeCustomSource === source) { activeCustomSource = null; activeCustomGain = null; }
          return false;
        }
      }

      function decodeChimeBytes(context, bytes) {
        return new Promise((resolve, reject) => {
          try {
            const maybe = context.decodeAudioData(bytes, resolve, reject);
            if (maybe && typeof maybe.then === 'function') maybe.then(resolve, reject);
          } catch (error) { reject(error); }
        });
      }

      // Decode each embedded PCM built-in once per audio context lifetime and
      // keep its AudioBuffer in memory. Pending work is invalidated by era.
      function ensureBuiltinChimeBuffer(id, context) {
        if (!context) return Promise.resolve(null);
        if (decodedBuiltinBuffers.has(id)) return Promise.resolve(decodedBuiltinBuffers.get(id));
        if (failedBuiltinChimes.has(id)) return Promise.resolve(null);
        if (builtinDecodeTasks.has(id)) return builtinDecodeTasks.get(id);
        const eraAt = audioEra;
        let task;
        try {
          const bytes = getEmbeddedChimeArrayBuffer(id);
          task = bytes ? decodeChimeBytes(context, bytes).catch(() => null) : Promise.resolve(null);
        } catch (_) { task = Promise.resolve(null); }
        task = task.then((buffer) => {
          if (builtinDecodeTasks.get(id) === task) builtinDecodeTasks.delete(id);
          if (eraAt !== audioEra || context !== audioContext) return null;
          const valid = buffer && !(typeof buffer.duration === 'number' && buffer.duration <= 0);
          if (valid) { decodedBuiltinBuffers.set(id, buffer); return buffer; }
          failedBuiltinChimes.add(id);
          return null;
        });
        builtinDecodeTasks.set(id, task);
        return task;
      }

      function prewarmChime() {
        try {
          if (!active || !audioContext || audioContext.state === 'closed' || !enabledNow()) return;
          const mode = currentProfile().completionCue;
          if (mode !== 'chime' && mode !== 'both') return;
          const preference = getChimeSound();
          if (BUILTIN_CHIME_IDS.includes(preference)) void ensureBuiltinChimeBuffer(preference, audioContext);
        } catch (_) {}
      }

      function playBuiltinChime(id, context, volumePercent, era) {
        const sound = BUILTIN_CHIME_IDS.includes(id) ? id : PRIMARY_CHIME_SOUND;
        const cached = decodedBuiltinBuffers.get(sound);
        if (cached) {
          if (!scheduleCustomChime(context, cached, volumePercent)) scheduleChime(context, volumePercent);
          return;
        }
        ensureBuiltinChimeBuffer(sound, context).then((buffer) => {
          if (era !== audioEra || !enabledNow() || context !== audioContext || context.state !== 'running') return;
          const mode = currentProfile().completionCue;
          if (mode !== 'chime' && mode !== 'both') return;
          if (buffer) {
            if (!scheduleCustomChime(context, buffer, volumePercent)) scheduleChime(context, volumePercent);
          } else {
            // Both embedded WAVs failing to decode falls back to the legacy
            // synthesized chime; never throw into the host timeline.
            scheduleChime(context, volumePercent);
          }
        });
      }

      function playChimeSound(context, volumePercent, era) {
        let preference = PRIMARY_CHIME_SOUND;
        try { preference = getChimeSound() || PRIMARY_CHIME_SOUND; } catch (_) {}
        if (preference === LEGACY_CHIME_SOUND) {
          scheduleChime(context, volumePercent);
          return;
        }
        if (preference === 'custom') {
          const blob = (() => { try { return getCustomChime(); } catch (_) { return null; } })();
          if (blob && validateChimeFile(blob) === null) {
            if (decodedChimeBlob === blob && decodedChimeBuffer) {
              if (scheduleCustomChime(context, decodedChimeBuffer, volumePercent)) return;
              playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
              return;
            }
            if (failedChimeBlob !== blob) {
              if (!chimeDecodeTask || chimeDecodeTask.blob !== blob) {
                const task = { blob, buffer: null };
                chimeDecodeTask = task;
                try {
                  task.buffer = Promise.resolve(blob.arrayBuffer())
                    .then((bytes) => decodeChimeBytes(context, bytes))
                    .catch(() => null);
                } catch (_) { task.buffer = Promise.resolve(null); }
                task.buffer.then((buffer) => {
                  if (chimeDecodeTask === task) chimeDecodeTask = null;
                  if (era !== audioEra || context !== audioContext) return;
                  const valid = buffer && !(typeof buffer.duration === 'number' && buffer.duration <= 0);
                  if (!valid) failedChimeBlob = blob;
                  else { decodedChimeBlob = blob; decodedChimeBuffer = buffer; }
                  if (!enabledNow() || context.state !== 'running') return;
                  const mode = currentProfile().completionCue;
                  if (mode !== 'chime' && mode !== 'both') return;
                  if (valid) {
                    if (!scheduleCustomChime(context, decodedChimeBuffer, volumePercent)) {
                      playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
                    }
                  } else {
                    // A missing/unreadable custom blob prefers primary Nova;
                    // synthesized audio is only reached if Nova also fails.
                    playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
                  }
                });
              }
              return;
            }
          }
          // Custom preference without a usable stored blob: fall back to the
          // primary embedded built-in, then to the synthesized chime on failure.
          playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
          return;
        }
        playBuiltinChime(BUILTIN_CHIME_IDS.includes(preference) ? preference : PRIMARY_CHIME_SOUND,
          context, volumePercent, era);
      }

      function scheduleChime(context, volumePercent) {
        const mode = currentProfile().completionCue;
        if (!enabledNow() || (mode !== 'chime' && mode !== 'both')
          || context !== audioContext || context.state !== 'running') return;
        const volume = Math.min(1, Math.max(0.1, volumePercent / 100));
        const base = typeof context.currentTime === 'number' ? context.currentTime : 0;
        const partials = [
          { type: 'sine', frequency: 880, peak: 0.085 * volume, attack: 0.012, duration: 0.62, delay: 0 },
          { type: 'triangle', frequency: 1318.51, peak: 0.032 * volume, attack: 0.018, duration: 0.46, delay: 0.008 },
        ];
        for (const partial of partials) {
          let oscillator = null;
          let gain = null;
          let handle = null;
          try {
            oscillator = context.createOscillator();
            gain = context.createGain();
            oscillator.type = partial.type;
            oscillator.frequency.setValueAtTime(partial.frequency, base + partial.delay);
            const start = base + partial.delay;
            const end = start + partial.duration;
            const peak = Math.max(0.0002, partial.peak);
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(peak, start + partial.attack);
            gain.gain.exponentialRampToValueAtTime(0.0001, end);
            oscillator.connect(gain);
            gain.connect(context.destination);
            handle = { oscillator, gain };
            activeAudioNodes.add(handle);
            oscillator.onended = () => {
              try { oscillator.disconnect(); } catch (_) {}
              try { gain.disconnect(); } catch (_) {}
              activeAudioNodes.delete(handle);
            };
            oscillator.start(start);
            oscillator.stop(end + 0.03);
          } catch (_) {
            if (handle) activeAudioNodes.delete(handle);
            if (oscillator) {
              try { oscillator.onended = null; } catch (_) {}
              try { oscillator.disconnect(); } catch (_) {}
            }
            if (gain) {
              try { gain.disconnect(); } catch (_) {}
            }
          }
        }
      }

      function playChime(rawVolume) {
        if (!enabledNow()) return;
        const era = audioEra;
        const context = getAudioContext();
        if (!context) return;
        const volume = typeof rawVolume === 'number' && Number.isFinite(rawVolume)
          ? clampInteger(rawVolume, NUMERIC_PROFILE_RANGES.chimeVolume.min, NUMERIC_PROFILE_RANGES.chimeVolume.max)
          : PROFILE_DEFAULTS.chimeVolume;
        if (context.state === 'running') {
          playChimeSound(context, volume, era);
          return;
        }
        if (context.state === 'suspended' && typeof context.resume === 'function') {
          // Browsers only allow resume after a user gesture. A rejected or
          // pending resume simply previews nothing; it must never throw into
          // the host timeline or retry in a loop.
          let activationAllowed = true;
          try {
            const activation = win && win.navigator && win.navigator.userActivation;
            if (activation && activation.hasBeenActive === false) activationAllowed = false;
          } catch (_) {}
          if (!activationAllowed) return;
          try {
            const resumed = context.resume();
            if (resumed && typeof resumed.then === 'function') {
              resumed.then(() => {
                // A cancel/toggle-off increments audioEra, invalidating this
                // pending resume even if it resolves immediately afterwards.
                if (era !== audioEra || context !== audioContext) return;
                const mode = currentProfile().completionCue;
                if (!enabledNow() || (mode !== 'chime' && mode !== 'both')) return;
                if (context.state === 'running') playChimeSound(context, volume, era);
              }).catch(() => {});
            } else if (context.state === 'running') {
              playChimeSound(context, volume, era);
            }
          } catch (_) {}
        }
      }

      function stopAudio() {
        audioEra += 1;
        cancelActiveChimeNodes();
        decodedChimeBlob = null;
        decodedChimeBuffer = null;
        failedChimeBlob = null;
        chimeDecodeTask = null;
        decodedBuiltinBuffers.clear();
        failedBuiltinChimes.clear();
        builtinDecodeTasks.clear();
        const context = audioContext;
        audioContext = null;
        if (!context) return;
        try {
          const closed = context.close();
          if (closed && typeof closed.catch === 'function') closed.catch(() => {});
        } catch (_) {}
      }

      function cancelActiveChimeNodes() {
        for (const handle of [...activeAudioNodes]) {
          try { handle.oscillator.onended = null; } catch (_) {}
          try { handle.oscillator.stop(); } catch (_) {}
          try { handle.oscillator.disconnect(); } catch (_) {}
          try { handle.gain.disconnect(); } catch (_) {}
        }
        activeAudioNodes.clear();
        cancelActiveCustomChime();
      }

      function armPassiveAudioUnlock() {
        if (audioGestureCleanup || !win || typeof win.addEventListener !== 'function') return;
        const unlock = () => {
          const context = getAudioContext();
          if (!context) return;
          if (context.state === 'suspended' && typeof context.resume === 'function') {
            try { const pending = context.resume(); if (pending && pending.catch) pending.catch(() => {}); } catch (_) {}
          }
          prewarmChime();
          if (audioGestureCleanup) { audioGestureCleanup(); audioGestureCleanup = null; }
        };
        try {
          win.addEventListener('pointerdown', unlock, { passive: true, capture: true });
          win.addEventListener('keydown', unlock, { passive: true, capture: true });
          audioGestureCleanup = () => {
            try { win.removeEventListener('pointerdown', unlock, true); } catch (_) {}
            try { win.removeEventListener('keydown', unlock, true); } catch (_) {}
          };
        } catch (_) { audioGestureCleanup = null; }
      }

      function syncAudioPreferences() {
        const mode = currentProfile().completionCue;
        if (enabledNow() && (mode === 'chime' || mode === 'both')) {
          armPassiveAudioUnlock();
          return;
        }
        audioEra += 1;
        cancelActiveChimeNodes();
      }

      // ---- Cue dispatch -----------------------------------------------------
      function fireCompletionCue() {
        if (!enabledNow()) return;
        const profile = currentProfile();
        const mode = profile.completionCue;
        if (mode === 'pulse' || mode === 'both') fireVisualCue('completion');
        if (mode === 'chime' || mode === 'both') playChime(profile.chimeVolume);
      }

      function fireApprovalCue() {
        if (!enabledNow()) return;
        // Approval / pause is always an immediate amber visual, independent of
        // the completion selector and the minimum-duration anti-spam.
        fireVisualCue('approval');
      }

      function preview() {
        if (!enabledNow()) return false;
        const profile = currentProfile();
        const mode = profile.completionCue;
        if (mode === 'off') return false;
        if (mode === 'pulse' || mode === 'both') fireVisualCue('test');
        if (mode === 'chime' || mode === 'both') playChime(profile.chimeVolume);
        return true;
      }

      // ---- Hero transition tracking ----------------------------------------
      function resetHeroTracking() {
        trackedHero = null;
        lastComplete = null;
        lastAttention = null;
        runActive = false;
        runStartedAt = null;
      }

      function syncHero() {
        if (!active) return;
        const hero = findHeroTrack();
        if (!hero) {
          if (trackedHero !== null) resetHeroTracking();
          return;
        }
        let observed;
        try {
          observed = readHeroState(hero);
        } catch (_) {
          return;
        }
        if (hero !== trackedHero) {
          // Initial hydration, a session switch or a remounted hero: record a
          // fresh baseline and never cue from it.
          trackedHero = hero;
          lastComplete = observed.complete;
          lastAttention = observed.attention;
          runActive = observed.ongoing;
          runStartedAt = runActive ? Date.now() : null;
          return;
        }
        const now = Date.now();
        const previouslyComplete = lastComplete === true;
        const previouslyAttention = lastAttention === true;
        if (observed.ongoing && !runActive) {
          runActive = true;
          runStartedAt = now;
        }
        if (observed.attention) {
          if (!previouslyAttention) fireApprovalCue();
          runActive = false;
          runStartedAt = null;
        } else if (observed.complete) {
          if (runActive && !previouslyComplete && runStartedAt !== null) {
            const profile = currentProfile();
            const minimum = typeof profile.minRunDuration === 'number' && Number.isFinite(profile.minRunDuration)
              ? clampInteger(profile.minRunDuration, NUMERIC_PROFILE_RANGES.minRunDuration.min, NUMERIC_PROFILE_RANGES.minRunDuration.max)
              : PROFILE_DEFAULTS.minRunDuration;
            const elapsed = Math.max(0, now - runStartedAt);
            if (elapsed >= minimum * 1000) fireCompletionCue();
          }
          runActive = false;
          runStartedAt = null;
        } else if (!observed.ongoing) {
          runActive = false;
          runStartedAt = null;
        }
        lastComplete = observed.complete;
        lastAttention = observed.attention;
      }

      // Native approval takeovers carry data-approval-key. Existing cards at
      // startup form the baseline; only a newly appearing request cues.
      function syncApprovals(baseline) {
        if (!active || !doc || typeof doc.querySelectorAll !== 'function') return;
        let nodes;
        try {
          nodes = doc.querySelectorAll('[data-approval-key]');
        } catch (_) {
          return;
        }
        let newlyObserved = false;
        for (let index = 0; index < nodes.length; index += 1) {
          const node = nodes[index];
          let key = '';
          try { key = node.getAttribute('data-approval-key') || ''; } catch (_) {}
          if (key) {
            if (!knownApprovalKeys.has(key)) {
              knownApprovalKeys.add(key);
              newlyObserved = true;
            }
          } else if (node && typeof node === 'object' && !knownApprovalNodes.has(node)) {
            knownApprovalNodes.add(node);
            newlyObserved = true;
          }
        }
        if (!baseline && newlyObserved) fireApprovalCue();
      }

      function handleMutations() {
        if (!active) return;
        if (cueFrame !== null) return;
        const run = () => {
          cueFrame = null;
          if (!active) return;
          syncHero();
          syncApprovals(false);
        };
        try { cueFrame = win.requestAnimationFrame(run); }
        catch (_) { cueFrame = setTimeout(run, 16); }
      }

      function cueRoots() {
        const roots = [];
        for (const selector of ['.an3WzG_root', ...SCOPED_PROGRESS_ROOTS]) {
          let found = [];
          try { found = doc.querySelectorAll(selector); } catch (_) {}
          for (const node of found) if (node && !roots.includes(node)) roots.push(node);
        }
        return roots;
      }
      function bindCueObservers() {
        if (!active || !MutationObserverCtor) return;
        const roots = cueRoots();
        if (roots.length) {
          if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
          for (const [node, obs] of [...observers]) {
            if (node.isConnected && roots.includes(node)) continue;
            try { obs.disconnect(); } catch (_) {}
            observers.delete(node);
          }
          for (const node of roots) {
            if (observers.has(node)) continue;
            try {
              const obs = new MutationObserverCtor(handleMutations);
              obs.observe(node, {
                childList: true, subtree: true, attributes: true,
                attributeFilter: [...CUE_HERO_OBSERVED_ATTRIBUTES, 'style', 'class', 'data-approval-key'],
              });
              observers.set(node, obs);
            } catch (_) {}
          }
        } else if (!fallbackObserver) {
          try {
            fallbackObserver = new MutationObserverCtor(handleMutations);
            fallbackObserver.observe(doc.body || doc.documentElement, {
              childList: true, subtree: true, attributes: true,
              attributeFilter: [...CUE_HERO_OBSERVED_ATTRIBUTES, 'style', 'class', 'data-approval-key'],
            });
          } catch (_) { fallbackObserver = null; }
        }
      }
      function onCueFocus() {
        if (!active) return;
        bindCueObservers();
        handleMutations();
      }

      function start() {
        if (active || !doc) return;
        active = true;
        syncAudioPreferences();
        bindCueObservers();
        try { win.addEventListener('focus', onCueFocus); } catch (_) {}
        syncHero();
        syncApprovals(true);
      }

      function stop() {
        if (!active) return;
        active = false;
        unbindRootCueAnimationEnd();
        clearRootCuePulse();
        if (cueFrame !== null) {
          try { win.cancelAnimationFrame ? win.cancelAnimationFrame(cueFrame) : clearTimeout(cueFrame); } catch (_) {}
          cueFrame = null;
        }
        for (const obs of observers.values()) { try { obs.disconnect(); } catch (_) {} }
        observers.clear();
        if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
        try { win.removeEventListener('focus', onCueFocus); } catch (_) {}
        if (cueTimer !== null) {
          clearTimeout(cueTimer);
          cueTimer = null;
        }
        const cue = cueEl;
        cueEl = null;
        if (cue) {
          try { cue.removeEventListener('animationend', onCueAnimationEnd); } catch (_) {}
          try { if (cue.parentNode) cue.parentNode.removeChild(cue); } catch (_) {}
        }
        stopAudio();
        if (audioGestureCleanup) { audioGestureCleanup(); audioGestureCleanup = null; }
        trackedHero = null;
        lastComplete = null;
        lastAttention = null;
        runActive = false;
        runStartedAt = null;
        knownApprovalKeys.clear();
      }

      return { start, stop, preview, syncPreferences: syncAudioPreferences, prewarm: prewarmChime };
    }

    // -----------------------------------------------------------------------
    // Backdrop controller: owns the optional layer, its object URL, async
    // validation, IndexedDB/localStorage commits, and rollback. All browser
    // resources are created by start() inside ctx.effect and released by its
    // cleanup; dispose never removes persisted settings or the stored blob.
    // -----------------------------------------------------------------------
    function createBackdropController(ctx) {
      const listeners = new Set();
      const openDbs = new Set();
      let settings = makeDefaultBackdropSettings();
      let active = null;
      let busy = null;
      let error = null;
      let revision = 0;
      let generation = 0;
      let mounted = false;
      let disposed = false;
      let pendingProbe = null;
      let wrapper = null;
      let imageEl = null;
      let canvasEl = null;
      let resizeListener = null;
      let backdropRenderTimer = null;
      let backdropRenderKey = '';
      let wallpaperTokenDispose = null;
      let wallpaperTokenApplying = false;
      let wallpaperTokenKey = '';
      let glassTokenDispose = null;
      let glassTokenApplying = false;
      let motionCleanup = null;
      let composerIsolationCleanup = null;
      let cueEngine = null;
      let appearanceError = null;
      // Ephemeral picker-drag preview: never stored in settings, never
      // persisted and never published. Cleared by the next real publish.
      let accentPreview = null;
      let customChimeBlob = null;
      let customChimeUnavailable = false;
      let chimeBusy = false;
      let chimeError = null;
      // Production Cordis contexts are proxies that may throw on unknown
      // property reads. Only accept an explicitly shaped test store; every
      // real context falls back to the built-in IndexedDB helpers.
      let chimeStore = null;
      try {
        const injected = ctx ? ctx.chimeStore : null;
        if (injected && typeof injected.read === 'function'
          && typeof injected.write === 'function' && typeof injected.remove === 'function') {
          chimeStore = injected;
        }
      } catch (_) { chimeStore = null; }
      if (!chimeStore) {
        chimeStore = { read: readStoredChime, write: writeStoredChime, remove: deleteStoredChime };
      }

      function makeSnapshot() {
        const resolvedPalette = resolvedProfileId();
        const profiles = Object.freeze({
          dark: Object.freeze({ ...settings.profiles.dark }),
          light: Object.freeze({ ...settings.profiles.light }),
        });
        const profile = profiles[resolvedPalette];
        return Object.freeze({
          version: settings.version,
          kind: settings.kind,
          url: settings.url,
          enabled: settings.enabled,
          accentPreset: settings.accentPreset,
          customAccentHex: settings.customAccentHex,
          customChimeName: settings.customChimeName,
          hasCustom: settings.hasCustom,
          customChimeUnavailable,
          chimeSound: settings.chimeSound,
          chimeBusy,
          chimeError,
          separateProfiles: settings.separateProfiles,
          resolvedPalette,
          profiles,
          profile,
          blur: profile.blur,
          dim: profile.dim,
          ...profile,
          active: Boolean(active && active.displayUrl),
          displayUrl: active ? active.displayUrl : null,
          sourceName: active && active.kind === 'local' ? active.sourceName : null,
          busy,
          error,
          appearanceError,
        });
      }

      let snapshot = makeSnapshot();

      function subscribe(listener) {
        if (typeof listener !== 'function') return () => {};
        listeners.add(listener);
        return () => { listeners.delete(listener); };
      }

      function getSnapshot() {
        return snapshot;
      }

      function getRevision() {
        return revision;
      }

      function publish() {
        if (disposed) return;
        syncRuntimeEffects();
        if (cueEngine) { try { cueEngine.syncPreferences(); } catch (_) {} }
        syncWallpaperTokens(false);
        syncLayer();
        revision += 1;
        snapshot = makeSnapshot();
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch (_) {
            // A subscriber must not interrupt a persistence commit or rollback.
          }
        }
      }

      function canAct() {
        return mounted && !disposed && !busy;
      }

      function isCurrent(token) {
        return mounted && !disposed && token === generation;
      }

      function beginOperation() {
        generation += 1;
        cancelPendingProbe();
        return generation;
      }

      function revokeObjectUrl(value) {
        if (typeof value !== 'string' || !value) return;
        try {
          URL.revokeObjectURL(value);
        } catch (_) {}
      }

      function releaseReplacedObjectUrl(previous, next) {
        if (!previous || !previous.objectUrl || !previous.displayUrl) return;
        if (next && next.displayUrl === previous.displayUrl) return;
        revokeObjectUrl(previous.displayUrl);
      }

      function currentColorScheme() {
        try {
          const theme = ctx.theme.getTheme();
          return theme && theme.active && theme.active.colorScheme === 'dark' ? 'dark' : 'light';
        } catch (_) {
          return 'light';
        }
      }

      function resolvedProfileId() {
        return currentColorScheme() === 'dark' ? 'dark' : 'light';
      }

      function currentProfile() {
        return settings.profiles[resolvedProfileId()];
      }

      function writeAccentToRoot(root, resolved, accentId, customHex) {
        const tunedAccent = resolveAccent(accentId, resolved, customHex);
        const colors = tunedAccent.colors;
        if (root.style) {
          root.style.setProperty('--gg-accent-1', colors[0]);
          root.style.setProperty('--gg-accent-2', colors[1]);
          root.style.setProperty('--gg-accent-3', colors[2]);
          root.style.setProperty('--gg-accent-rgb', hexColorToRgbTriplet(colors[1]));
          root.style.setProperty('--gg-accent-raw', tunedAccent.raw);
          // Dedicated readable roles: vivid accent stays on fills/rims while
          // focus rings meet >=3:1 against the card surface in either palette.
          root.style.setProperty('--gg-accent-focus', ensureContrastHex(colors[1], resolved === 'dark' ? '#14171d' : '#B0BAC6', 3, resolved === 'dark'));
          root.style.setProperty('--gg-accent-ink', ensureContrastHex(colors[1], resolved === 'dark' ? '#14171d' : '#B0BAC6', 4.5, resolved === 'dark'));
        }
        if (typeof root.setAttribute === 'function') root.setAttribute('data-gg-accent', accentId);
        return tunedAccent;
      }

      // ---- Runtime -> DOM/CSS handoff --------------------------------------
      // All custom properties live on document.documentElement. Turning the
      // theme off removes them and every optional data-gg-* attribute (except
      // data-gg-enabled="off") so CSS cannot leak themed styling while off.
      function applyAppearanceDom() {
        if (typeof document === 'undefined') return;
        const root = document.documentElement;
        if (!root) return;
        // Compact Single-Row Header was removed from M4. Strip the former live
        // attribute so a document that previously ran the old runtime returns
        // to the native two-row header immediately, including on Off/dispose.
        try { root.removeAttribute('data-gg-compact-header'); } catch (_) {}
        const enabled = mounted && !disposed && settings.enabled === true;
        try { if (document.body && document.body.classList) document.body.classList.toggle('dsh-gg-active', enabled); } catch (_) {}
        // Any real publish (state, theme, locale-independent handoff, enable,
        // reset or teardown) supersedes an unfinished non-persisting preview.
        accentPreview = null;
        try {
          if (!enabled) {
            if (root.style) {
              for (const property of APPEARANCE_CSS_PROPERTIES) root.style.removeProperty(property);
            }
            if (root.dataset) {
              root.dataset.ggEnabled = 'off';
              for (const key of APPEARANCE_DATASET_KEYS) {
                if (key !== 'ggEnabled') delete root.dataset[key];
              }
            } else if (typeof root.setAttribute === 'function') {
              root.setAttribute('data-gg-enabled', 'off');
              for (const key of APPEARANCE_DATASET_KEYS) {
                if (key === 'ggEnabled') continue;
                root.removeAttribute(`data-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`);
              }
            }
            return;
          }
          const resolved = resolvedProfileId();
          const profile = settings.profiles[resolved];
          const barStyle = BAR_STYLE_IDS.includes(profile.barStyle) ? profile.barStyle : 'cut-prism';
          const motionSpeed = clampInteger(profile.flowSpeed, NUMERIC_PROFILE_RANGES.flowSpeed.min, NUMERIC_PROFILE_RANGES.flowSpeed.max);
          if (root.style) {
            root.style.setProperty('--gg-surface-opacity', formatUnitRatio(profile.surfaceOpacity));
            // Legacy wallpaperOpacity remains persisted but no longer drives
            // the layer. Wallpaper opacity is always full; Dim is the single
            // live readability control exposed as a 0..1 root variable.
            root.style.setProperty('--gg-background-opacity', '1');
            root.style.setProperty('--gg-background-dim', formatUnitRatio(profile.dim));
            root.style.setProperty('--gg-vignette', formatUnitRatio(profile.vignette));
            root.style.setProperty('--gg-motion-duration', formatFlowDuration(motionSpeed));
            root.style.setProperty('--gg-motion-slow', formatSlowAccentDuration(motionSpeed));
            root.style.setProperty('--gg-bar-active-duration', formatBarMotionDuration(BAR_MOTION_BASE_SECONDS.active, motionSpeed));
          }
          writeAccentToRoot(root, resolved, settings.accentPreset, settings.customAccentHex);
          const attributes = {
            'data-gg-enabled': 'on',
            'data-gg-palette': resolved,
            'data-gg-accent': settings.accentPreset,
            'data-gg-reading-protection': profile.readingProtection ? 'on' : 'off',
            'data-gg-bar-style': barStyle,
            'data-gg-motion-speed': String(motionSpeed),
            'data-gg-hero-glow': profile.heroGlow ? 'on' : 'off',
            'data-gg-tint': TINT_CAST_IDS.includes(profile.tintCast) ? profile.tintCast : PROFILE_DEFAULTS.tintCast,
            'data-gg-command-island': profile.unifiedCommandIsland ? 'on' : 'off',
          };
          for (const [name, value] of Object.entries(attributes)) {
            root.setAttribute(name, value);
          }
        } catch (_) {
          // DOM failures must never interrupt persistence or teardown.
        }
      }

      // Non-persisting trailing picker preview. Updates ONLY the tuned accent
      // root variables (and the current accent id) so bars/sliders/controls
      // reflect the native picker during a drag. It does not touch settings,
      // snapshot, subscribers, localStorage or any other CSS variable.
      function previewCustomAccentHex(input) {
        const normalized = normalizeHexColor(input);
        if (normalized === null) return false;
        if (!mounted || disposed || settings.enabled !== true || settings.accentPreset !== 'custom') {
          return false;
        }
        if (typeof document === 'undefined' || !document.documentElement) return false;
        try {
          accentPreview = normalized;
          writeAccentToRoot(document.documentElement, resolvedProfileId(), 'custom', normalized);
          return true;
        } catch (_) {
          return false;
        }
      }

      // Cleanup companion for previewCustomAccentHex: restores the persisted
      // custom accent on :root if a preview is still outstanding. No publish,
      // no storage, no snapshot change. Safe no-op after a real publish.
      function clearCustomAccentPreview() {
        if (accentPreview === null) return;
        accentPreview = null;
        if (!mounted || disposed || settings.enabled !== true || settings.accentPreset !== 'custom') return;
        if (typeof document === 'undefined' || !document.documentElement) return;
        try {
          writeAccentToRoot(document.documentElement, resolvedProfileId(), 'custom', settings.customAccentHex);
        } catch (_) {}
      }

      // Register the base glass token override only while enabled. The
      // override layer emits theme/change synchronously; isTokenLayerSyncing()
      // keeps the apply-level listener from treating our own registration or
      // disposal as a host theme switch.
      function syncGlassTokens(shouldApply) {
        if (glassTokenApplying) return;
        const apply = Boolean(shouldApply) && mounted && !disposed && settings.enabled === true;
        if (!apply) {
          const release = glassTokenDispose;
          glassTokenDispose = null;
          if (!release) return;
          glassTokenApplying = true;
          try {
            release();
          } catch (_) {} finally {
            glassTokenApplying = false;
          }
          return;
        }
        if (glassTokenDispose) return;
        glassTokenApplying = true;
        try {
          const nextDispose = ctx.theme.overrideTokens(TOKEN_SOURCE, GLASS_TOKENS);
          glassTokenDispose = typeof nextDispose === 'function' ? nextDispose : () => {};
        } catch (_) {
          glassTokenDispose = null;
        } finally {
          glassTokenApplying = false;
        }
      }

      function stopMotionAndCues() {
        if (composerIsolationCleanup) {
          const cleanup = composerIsolationCleanup;
          composerIsolationCleanup = null;
          try { cleanup(); } catch (_) {}
        }
        if (cueEngine) {
          const engine = cueEngine;
          cueEngine = null;
          try { engine.stop(); } catch (_) {}
        }
        if (motionCleanup) {
          const cleanup = motionCleanup;
          motionCleanup = null;
          try { cleanup(); } catch (_) {}
        }
      }

      function startMotionAndCues() {
        if (!composerIsolationCleanup) {
          try {
            const cleanup = installComposerIsolation();
            composerIsolationCleanup = typeof cleanup === 'function' ? cleanup : null;
          } catch (_) {
            composerIsolationCleanup = null;
          }
        }
        if (!motionCleanup) {
          try {
            const cleanup = installScopedMotionVisibility();
            motionCleanup = typeof cleanup === 'function' ? cleanup : null;
          } catch (_) {
            motionCleanup = null;
          }
        }
        if (!cueEngine) {
          const engine = createCueEngine({
            getProfile: () => currentProfile(),
            isEnabled: () => mounted && !disposed && settings.enabled === true,
            getCustomChime: () => customChimeBlob,
            getChimeSound: () => settings.chimeSound,
          });
          try {
            engine.start();
            cueEngine = engine;
          } catch (_) {
            try { engine.stop(); } catch (_) {}
            cueEngine = null;
          }
        }
      }

      function syncRuntimeEffects() {
        const enabled = mounted && !disposed && settings.enabled === true;
        if (enabled) {
          startMotionAndCues();
          syncGlassTokens(true);
        } else {
          stopMotionAndCues();
          syncGlassTokens(false);
        }
        applyAppearanceDom();
      }

      // ---- One-shot wallpaper bake -----------------------------------------
      // The wallpaper is scenery, not a live effect. Blur is drawn once into
      // a small opaque canvas; afterward Chromium only composites that static
      // texture. No CSS filter or backdrop-filter exists on the layer.
      const BACKDROP_BAKE_SCALE = 0.4;

      function cancelBackdropRender() {
        if (backdropRenderTimer !== null) {
          clearTimeout(backdropRenderTimer);
          backdropRenderTimer = null;
        }
      }

      function releaseBakedBitmap() {
        backdropRenderKey = '';
        if (!canvasEl) return;
        try {
          if (canvasEl.width !== 0) canvasEl.width = 0;
          if (canvasEl.height !== 0) canvasEl.height = 0;
        } catch (_) {}
      }

      function bakeBackdrop() {
        if (disposed || !mounted || !active || !wrapper || !imageEl || !canvasEl) return;
        const blur = currentProfile().blur;
        if (blur <= 0) {
          cancelBackdropRender();
          releaseBakedBitmap();
          wrapper.dataset.ggRenderMode = 'original';
          return;
        }
        if (!imageEl.complete || !imageEl.naturalWidth || !imageEl.naturalHeight) return;
        let viewportWidth = 1280;
        let viewportHeight = 720;
        try {
          viewportWidth = Math.max(1, Math.round(window.innerWidth || document.documentElement.clientWidth || viewportWidth));
          viewportHeight = Math.max(1, Math.round(window.innerHeight || document.documentElement.clientHeight || viewportHeight));
        } catch (_) {}
        const width = Math.max(1, Math.round(viewportWidth * BACKDROP_BAKE_SCALE));
        const height = Math.max(1, Math.round(viewportHeight * BACKDROP_BAKE_SCALE));
        const key = `${active.displayUrl}|${blur}|${width}x${height}`;
        if (key === backdropRenderKey && canvasEl.width === width && canvasEl.height === height) {
          wrapper.dataset.ggRenderMode = 'blurred';
          return;
        }
        try {
          if (canvasEl.width !== width) canvasEl.width = width;
          if (canvasEl.height !== height) canvasEl.height = height;
          const context = canvasEl.getContext('2d', { alpha: false });
          if (!context || !('filter' in context)) {
            wrapper.dataset.ggRenderMode = 'original';
            return;
          }
          const radius = blur * BACKDROP_BAKE_SCALE;
          // Overscan by three blur radii so the Gaussian never fades at the
          // canvas edge; only the opaque center is ever displayed.
          const margin = Math.ceil(radius * 3) + 2;
          const drawWidth = width + margin * 2;
          const drawHeight = height + margin * 2;
          const cover = Math.max(drawWidth / imageEl.naturalWidth, drawHeight / imageEl.naturalHeight);
          const paintedWidth = imageEl.naturalWidth * cover;
          const paintedHeight = imageEl.naturalHeight * cover;
          const left = -margin + (drawWidth - paintedWidth) / 2;
          const top = -margin + (drawHeight - paintedHeight) / 2;
          context.save();
          context.fillStyle = '#11151c';
          context.fillRect(0, 0, width, height);
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = 'medium';
          // This canvas-context filter runs only for this single draw. It is
          // not a CSS filter and is reset immediately after the bake.
          context.filter = `blur(${radius.toFixed(2)}px)`;
          context.drawImage(imageEl, left, top, paintedWidth, paintedHeight);
          context.filter = 'none';
          context.restore();
          backdropRenderKey = key;
          wrapper.dataset.ggRenderMode = 'blurred';
          wrapper.dataset.ggBakeWidth = String(width);
          wrapper.dataset.ggBakeHeight = String(height);
          wrapper.dataset.ggBakeScale = String(BACKDROP_BAKE_SCALE);
        } catch (_) {
          // Unsupported canvas filters fall back to the unfiltered original;
          // never restore a live CSS blur.
          releaseBakedBitmap();
          wrapper.dataset.ggRenderMode = 'original';
        }
      }

      function scheduleBackdropRender(delay) {
        if (disposed || !mounted || !active || !wrapper) return;
        cancelBackdropRender();
        if (currentProfile().blur <= 0) {
          releaseBakedBitmap();
          wrapper.dataset.ggRenderMode = 'original';
          return;
        }
        backdropRenderTimer = setTimeout(() => {
          backdropRenderTimer = null;
          bakeBackdrop();
        }, typeof delay === 'number' ? delay : 48);
      }

      function createLayer() {
        const root = document.createElement('div');
        root.id = 'dsh-gg-backdrop';
        root.className = 'dsh-gg-backdrop';
        root.setAttribute('aria-hidden', 'true');
        root.dataset.ggRenderMode = 'original';

        const image = document.createElement('img');
        image.className = 'dsh-gg-backdrop-image';
        image.alt = '';
        image.setAttribute('aria-hidden', 'true');
        image.decoding = 'async';
        image.setAttribute('decoding', 'async');
        image.draggable = false;
        image.setAttribute('draggable', 'false');
        image.referrerPolicy = 'no-referrer';
        image.setAttribute('referrerpolicy', 'no-referrer');
        root.appendChild(image);

        const canvas = document.createElement('canvas');
        canvas.className = 'dsh-gg-backdrop-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        root.appendChild(canvas);

        const scrim = document.createElement('div');
        scrim.className = 'dsh-gg-backdrop-scrim';
        scrim.setAttribute('aria-hidden', 'true');
        root.appendChild(scrim);

        wrapper = root;
        imageEl = image;
        canvasEl = canvas;
        if (typeof window !== 'undefined') {
          resizeListener = () => {
            backdropRenderKey = '';
            scheduleBackdropRender(110);
          };
          window.addEventListener('resize', resizeListener, { passive: true });
          image.addEventListener('load', resizeListener);
        }
      }

      function removeLayer() {
        cancelBackdropRender();
        releaseBakedBitmap();
        backdropRenderKey = '';
        if (resizeListener && typeof window !== 'undefined') {
          window.removeEventListener('resize', resizeListener);
          if (imageEl) imageEl.removeEventListener('load', resizeListener);
          resizeListener = null;
        }
        const owned = wrapper;
        wrapper = null;
        imageEl = null;
        canvasEl = null;
        if (owned && owned.parentNode) owned.parentNode.removeChild(owned);
        try {
          if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.removeAttribute('data-gg-backdrop');
          }
        } catch (_) {}
      }

      function syncLayer() {
        if (disposed || settings.enabled !== true || !active || typeof active.displayUrl !== 'string') {
          removeLayer();
          return;
        }
        try {
          if (typeof document === 'undefined' || !document.documentElement) return;
          if (!wrapper) createLayer();
          const scheme = currentColorScheme();
          const alpha = computeBackdropScrimAlpha(active.brightness, scheme, currentProfile().dim);
          wrapper.style.setProperty('--gg-backdrop-scrim-alpha', alpha.toFixed(4));
          if (imageEl.getAttribute('src') !== active.displayUrl) {
            backdropRenderKey = '';
            wrapper.dataset.ggRenderMode = 'original';
            imageEl.referrerPolicy = 'no-referrer';
            imageEl.setAttribute('referrerpolicy', 'no-referrer');
            imageEl.src = active.displayUrl;
          }
          const body = document.body;
          if (body && !wrapper.isConnected) {
            if (typeof body.prepend === 'function') body.prepend(wrapper);
            else body.appendChild(wrapper);
          }
          if (wrapper.isConnected) document.documentElement.dataset.ggBackdrop = 'active';
          scheduleBackdropRender();
        } catch (_) {
          // A DOM failure must never reject a storage operation. Drop the
          // owned nodes and retry attaching on the next publish.
          removeLayer();
        }
      }

      function refreshTheme() {
        if (!mounted || disposed) return;
        // ThemeRuntime may rebuild its composed layers on a theme change, so
        // replace our conditional token layer before repainting the scrim.
        syncWallpaperTokens(true);
        publish();
      }

      function isTokenLayerSyncing() {
        return wallpaperTokenApplying || glassTokenApplying;
      }

      // Register the readability token layer only while an image is active.
      // overrideTokens() and its disposer may emit theme/change synchronously;
      // the apply-level listener ignores those while this guard is set, just
      // as it ignores a teardown-triggered event while the controller unmounts.
      function syncWallpaperTokens(forceReplace) {
        if (wallpaperTokenApplying) return;
        const shouldApply = mounted && !disposed && settings.enabled === true
          && Boolean(active && active.displayUrl);
        if (!shouldApply) {
          const release = wallpaperTokenDispose;
          wallpaperTokenDispose = null;
          wallpaperTokenKey = '';
          if (!release) return;
          wallpaperTokenApplying = true;
          try {
            release();
          } catch (_) {} finally {
            wallpaperTokenApplying = false;
          }
          return;
        }
        const tint = currentProfile().tintCast === 'cool' ? 'cool' : 'neutral';
        if (wallpaperTokenDispose && !forceReplace && wallpaperTokenKey === tint) return;
        wallpaperTokenApplying = true;
        try {
          const release = wallpaperTokenDispose;
          wallpaperTokenDispose = null;
          wallpaperTokenKey = '';
          if (release) {
            try {
              release();
            } catch (_) {}
          }
          if (!mounted || disposed || settings.enabled !== true || !active
            || typeof active.displayUrl !== 'string') return;
          const nextDispose = ctx.theme.overrideTokens(BACKDROP_TOKENS_SOURCE, wallpaperTokensForTint(tint));
          wallpaperTokenDispose = typeof nextDispose === 'function' ? nextDispose : () => {};
          wallpaperTokenKey = tint;
        } catch (_) {
          wallpaperTokenDispose = null;
          wallpaperTokenKey = '';
        } finally {
          wallpaperTokenApplying = false;
        }
      }

      // ---- IndexedDB (one short-lived connection per transaction) ----------
      function closeDb(db) {
        if (!db) return;
        openDbs.delete(db);
        try { db.close(); } catch (_) {}
      }

      function openDb() {
        return new Promise((resolve, reject) => {
          let request;
          try {
            if (typeof indexedDB === 'undefined' || !indexedDB) {
              reject(new Error('IndexedDB is unavailable'));
              return;
            }
            request = indexedDB.open(BACKDROP_DB_NAME, BACKDROP_DB_VERSION);
          } catch (openError) {
            reject(openError);
            return;
          }
          let settled = false;
          let timer = null;
          const failOpen = (reason) => {
            if (settled) return;
            settled = true;
            if (timer !== null) {
              clearTimeout(timer);
              timer = null;
            }
            reject(reason instanceof Error ? reason : new Error('IndexedDB open failed'));
          };
          timer = setTimeout(() => {
            timer = null;
            try {
              if (request.transaction) request.transaction.abort();
            } catch (_) {}
            failOpen(new Error('IndexedDB open timed out'));
          }, BACKDROP_DB_TIMEOUT_MS);
          request.onupgradeneeded = () => {
            try {
              const db = request.result;
              if (!db.objectStoreNames.contains(BACKDROP_DB_STORE)) {
                db.createObjectStore(BACKDROP_DB_STORE);
              }
            } catch (upgradeError) {
              try { if (request.transaction) request.transaction.abort(); } catch (_) {}
              // Even an abandoned (timed-out) open must create its store if
              // the browser later delivers the upgrade, otherwise a version-1
              // database without the store would poison every retry.
              if (!settled) failOpen(upgradeError);
            }
          };
          request.onerror = () => {
            failOpen(request.error || new Error('IndexedDB open failed'));
          };
          request.onblocked = () => {
            failOpen(new Error('IndexedDB open was blocked'));
          };
          request.onsuccess = () => {
            const db = request.result;
            // A blocked request may still succeed later. Close the abandoned
            // handle instead of leaving it open without an owner.
            if (settled) {
              closeDb(db);
              return;
            }
            settled = true;
            if (timer !== null) {
              clearTimeout(timer);
              timer = null;
            }
            try {
              db.onversionchange = () => { closeDb(db); };
              db.onerror = () => { closeDb(db); };
              db.onclose = () => { openDbs.delete(db); };
            } catch (_) {}
            openDbs.add(db);
            resolve(db);
          };
        });
      }

      async function runDbTransaction(mode, makeRequest) {
        let db = null;
        try {
          db = await openDb();
          return await new Promise((resolve, reject) => {
            let transaction = null;
            let timer = null;
            let finished = false;
            const settle = (handler, value) => {
              if (finished) return;
              finished = true;
              if (timer !== null) {
                clearTimeout(timer);
                timer = null;
              }
              handler(value);
            };
            try {
              transaction = db.transaction(BACKDROP_DB_STORE, mode);
              const store = transaction.objectStore(BACKDROP_DB_STORE);
              const request = makeRequest(store);
              let result;
              let requestError = null;
              request.onsuccess = () => { result = request.result; };
              request.onerror = () => {
                requestError = request.error || new Error('IndexedDB request failed');
              };
              timer = setTimeout(() => {
                settle(reject, new Error('IndexedDB transaction timed out'));
                try {
                  transaction.abort();
                } catch (_) {}
                closeDb(db);
              }, BACKDROP_DB_TIMEOUT_MS);
              transaction.oncomplete = () => { settle(resolve, result); };
              transaction.onerror = () => {
                settle(reject, transaction.error || requestError || new Error('IndexedDB transaction failed'));
              };
              transaction.onabort = () => {
                settle(reject, transaction.error || requestError || new Error('IndexedDB transaction aborted'));
              };
            } catch (transactionError) {
              settle(reject, transactionError);
            }
          });
        } finally {
          closeDb(db);
        }
      }

      function readStoredBackdropRecord() {
        return runDbTransaction('readonly', (store) => store.get(BACKDROP_DB_KEY));
      }

      async function writeStoredBackdropRecord(record) {
        await runDbTransaction('readwrite', (store) => store.put(record, BACKDROP_DB_KEY));
      }

      async function deleteStoredBackdropRecord() {
        await runDbTransaction('readwrite', (store) => store.delete(BACKDROP_DB_KEY));
      }

      async function restoreStoredBackdropRecord(previousRecord) {
        try {
          if (previousRecord) await writeStoredBackdropRecord(previousRecord);
          else await deleteStoredBackdropRecord();
          return true;
        } catch (_) {
          return false;
        }
      }

      // ---- Image decode probes --------------------------------------------
      function cancelPendingProbe() {
        const pending = pendingProbe;
        pendingProbe = null;
        if (pending) {
          try { pending.cancel(); } catch (_) {}
        }
      }

      function probeImage(src, options) {
        cancelPendingProbe();
        return new Promise((resolve) => {
          let image;
          let settled = false;
          let timer = null;
          let handle = null;
          const finish = (result) => {
            if (settled) return;
            settled = true;
            if (timer !== null) {
              clearTimeout(timer);
              timer = null;
            }
            if (image) {
              image.onload = null;
              image.onerror = null;
              if (!result || !result.ok) {
                // Detach first, then actively release an in-flight or failed
                // probe. Clearing these attributes lets the browser abort it.
                try { image.srcset = ''; } catch (_) {}
                try { image.removeAttribute('srcset'); } catch (_) {}
                try { image.src = ''; } catch (_) {}
                try { image.removeAttribute('src'); } catch (_) {}
              }
            }
            if (pendingProbe === handle) pendingProbe = null;
            resolve(result);
          };
          handle = { cancel: () => { finish({ ok: false, reason: 'cancelled' }); } };
          pendingProbe = handle;
          try {
            image = new Image();
            image.referrerPolicy = 'no-referrer';
            image.setAttribute('referrerpolicy', 'no-referrer');
            image.decoding = 'async';
          } catch (_) {
            finish({ ok: false, reason: 'decode' });
            return;
          }
          image.onload = () => {
            if (settled) return;
            const width = image.naturalWidth;
            const height = image.naturalHeight;
            if (!(typeof width === 'number' && typeof height === 'number'
              && Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0)) {
              finish({ ok: false, reason: 'decode' });
              return;
            }
            if (options && options.maxPixels && width * height > options.maxPixels) {
              finish({ ok: false, reason: 'tooManyPixels' });
              return;
            }
            const brightness = options && options.sampleBrightness
              ? sampleLocalBackdropBrightness(image)
              : null;
            finish({ ok: true, width, height, brightness });
          };
          image.onerror = () => { finish({ ok: false, reason: 'decode' }); };
          timer = setTimeout(() => {
            timer = null;
            finish({ ok: false, reason: 'timeout' });
          }, BACKDROP_PROBE_TIMEOUT_MS);
          try {
            image.src = src;
          } catch (_) {
            finish({ ok: false, reason: 'decode' });
          }
        });
      }

      // Binary header dimension reader: rejects oversized local images before
      // any Image/ImageBitmap decode can allocate the full bitmap.
      async function readImageHeaderDimensions(blob) {
        try {
          const bytes = new Uint8Array(await blob.slice(0, 262144).arrayBuffer());
          const view = new DataView(bytes.buffer);
          const ascii = (offset, length) => String.fromCharCode(...bytes.subarray(offset, offset + length));
          if (bytes.length >= 24 && bytes[0] === 0x89 && ascii(1, 3) === 'PNG'
            && ascii(12, 4) === 'IHDR') {
            return { type: 'png', width: view.getUint32(16, false), height: view.getUint32(20, false) };
          }
          if (bytes.length >= 30 && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') {
            const chunk = ascii(12, 4);
            if (chunk === 'VP8X') {
              return {
                type: 'webp', width: 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16)),
                height: 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16)),
              };
            }
            if (chunk === 'VP8 ' && bytes[23] === 0x9d && bytes[24] === 0x01 && bytes[25] === 0x2a) {
              return { type: 'webp', width: view.getUint16(26, true) & 0x3fff, height: view.getUint16(28, true) & 0x3fff };
            }
            if (chunk === 'VP8L' && bytes[20] === 0x2f) {
              const bits = view.getUint32(21, true);
              return { type: 'webp', width: 1 + (bits & 0x3fff), height: 1 + ((bits >>> 14) & 0x3fff) };
            }
          }
          if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
            let offset = 2;
            while (offset + 9 < bytes.length) {
              if (bytes[offset] !== 0xff) { offset += 1; continue; }
              let marker = bytes[offset + 1];
              while (marker === 0xff && offset + 2 < bytes.length) { offset += 1; marker = bytes[offset + 1]; }
              offset += 2;
              if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
              if (marker === 0xda || marker === 0xd9) break;
              if (offset + 2 > bytes.length) break;
              const length = view.getUint16(offset, false);
              const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
              if (isSof && offset + 7 <= bytes.length) {
                return { type: 'jpeg', height: view.getUint16(offset + 3, false), width: view.getUint16(offset + 5, false) };
              }
              if (length < 2) break;
              offset += length;
            }
          }
        } catch (_) {}
        return null;
      }

      async function probeLocalBlob(blob) {
        const header = await readImageHeaderDimensions(blob);
        if (header && header.width > 0 && header.height > 0
          && header.width * header.height > BACKDROP_MAX_PIXELS) {
          return { ok: false, reason: 'tooManyPixels' };
        }
        let temporaryUrl;
        try {
          temporaryUrl = URL.createObjectURL(blob);
        } catch (_) {
          return { ok: false, reason: 'decode' };
        }
        try {
          return await probeImage(temporaryUrl, {
            maxPixels: BACKDROP_MAX_PIXELS,
            sampleBrightness: true,
          });
        } finally {
          revokeObjectUrl(temporaryUrl);
        }
      }

      // ---- Startup restoration ---------------------------------------------
      async function initialize() {
        const token = beginOperation();
        busy = 'loading';
        error = null;
        try {
        const loaded = readBackdropSettings(resolvedProfileId());
          if (!isCurrent(token)) return;
          settings = loaded.settings;
          error = loaded.error || null;
          if (error) {
            busy = null;
            publish();
            return;
          }
          // Apply the saved appearance before any wallpaper await. Reading the
          // local blob is asynchronous, but the control state, enabled marker,
          // token layers and root variables are live from this first publish.
          publish();
          if (settings.kind === 'none') {
            busy = null;
            active = null;
            publish();
            return;
          }
          if (settings.kind === 'url') {
            if (!settings.url) {
              busy = null;
              error = BACKDROP_ERROR.LOAD_FAILED;
              publish();
              return;
            }
            // The persisted URL is HTTPS-validated by sanitize. Health-check
            // it before calling it Active; offline/404/blocked images remain
            // saved so the card can offer Retry or Clear instead of lying.
            busy = 'checking';
            publish();
            const urlProbe = await probeImage(settings.url, {
              maxPixels: BACKDROP_MAX_PIXELS,
              sampleBrightness: false,
            });
            if (!isCurrent(token)) return;
            if (!urlProbe.ok) {
              busy = null;
              active = null;
              error = BACKDROP_ERROR.URL_UNAVAILABLE;
              publish();
              return;
            }
            active = {
              kind: 'url',
              displayUrl: settings.url,
              objectUrl: false,
              brightness: null,
              sourceName: null,
            };
            busy = null;
            error = null;
            publish();
            return;
          }

          let record;
          try {
            record = await readStoredBackdropRecord();
          } catch (_) {
            if (!isCurrent(token)) return;
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          if (!isCurrent(token)) return;
          if (!isUsableBackdropRecord(record)) {
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          const probe = await probeLocalBlob(record.blob);
          if (!isCurrent(token)) return;
          if (!probe.ok) {
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          let displayUrl;
          try {
            displayUrl = URL.createObjectURL(record.blob);
          } catch (_) {
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          active = {
            kind: 'local',
            displayUrl,
            objectUrl: true,
            brightness: typeof probe.brightness === 'number' && Number.isFinite(probe.brightness)
              ? probe.brightness
              : null,
            sourceName: backdropRecordName(record),
          };
          busy = null;
          error = null;
          publish();
        } catch (_) {
          if (!isCurrent(token)) return;
          busy = null;
          active = null;
          error = BACKDROP_ERROR.LOAD_FAILED;
          publish();
        }
      }

      // ---- Local image choice ----------------------------------------------
      async function chooseFile(file) {
        if (!canAct()) return false;
        const token = beginOperation();
        error = null;
        try {
          if (!file || typeof file.type !== 'string' || typeof file.size !== 'number'
            || !BACKDROP_MIME_TYPES.includes(file.type)) {
            error = BACKDROP_ERROR.BAD_TYPE;
            publish();
            return false;
          }
          if (!(file.size > 0 && file.size <= BACKDROP_MAX_FILE_BYTES)) {
            error = BACKDROP_ERROR.BAD_SIZE;
            publish();
            return false;
          }

          busy = 'checking';
          publish();
          const probe = await probeLocalBlob(file);
          if (!isCurrent(token)) return false;
          if (!probe.ok) {
            busy = null;
            error = probe.reason === 'tooManyPixels'
              ? BACKDROP_ERROR.TOO_MANY_PIXELS
              : BACKDROP_ERROR.BAD_DECODE;
            publish();
            return false;
          }

          busy = 'saving';
          publish();
          let previousRecord;
          try {
            previousRecord = await readStoredBackdropRecord();
          } catch (_) {
            if (isCurrent(token)) {
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }
          if (!isCurrent(token)) return false;
          if (previousRecord === undefined) previousRecord = null;

          const record = createBackdropRecord(file);
          try {
            await writeStoredBackdropRecord(record);
          } catch (_) {
            if (isCurrent(token)) {
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }
          if (!isCurrent(token)) {
            // Teardown or a superseding attempt arrived while the Blob was
            // committing. Settings were not written, so restore the prior record.
            await restoreStoredBackdropRecord(previousRecord);
            return false;
          }

          const previousSettings = settings;
          const nextSettings = {
            ...previousSettings,
            kind: 'local',
            url: null,
          };
          if (!writeBackdropSettings(nextSettings)) {
            await restoreStoredBackdropRecord(previousRecord);
            if (isCurrent(token)) {
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }

          let displayUrl;
          try {
            // The active layer uses the Blob just persisted in IndexedDB.
            displayUrl = URL.createObjectURL(record.blob);
          } catch (_) {
            writeBackdropSettings(previousSettings);
            await restoreStoredBackdropRecord(previousRecord);
            if (isCurrent(token)) {
              // Keep the snapshot on the still-valid previous image even if a
              // best-effort rollback write or restore failed. Reset/retry stays
              // available, and the error below reports the failed save.
              settings = previousSettings;
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }
          if (!isCurrent(token)) {
            writeBackdropSettings(previousSettings);
            await restoreStoredBackdropRecord(previousRecord);
            if (!mounted) settings = previousSettings;
            return false;
          }

          const previousActive = active;
          settings = nextSettings;
          active = {
            kind: 'local',
            displayUrl,
            objectUrl: true,
            brightness: typeof probe.brightness === 'number' && Number.isFinite(probe.brightness)
              ? probe.brightness
              : null,
            sourceName: backdropRecordName(record),
          };
          busy = null;
          error = null;
          publish();
          releaseReplacedObjectUrl(previousActive, active);
          return true;
        } catch (_) {
          if (isCurrent(token)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
          }
          return false;
        }
      }

      // ---- Explicit HTTPS URL apply ----------------------------------------
      async function applyUrl(rawValue) {
        if (!canAct()) return false;
        const token = beginOperation();
        error = null;
        try {
          const url = validateBackdropUrl(rawValue);
          if (url === null) {
            error = BACKDROP_ERROR.BAD_URL;
            publish();
            return false;
          }
          const previousSettings = settings;
          busy = 'checking';
          publish();
          const probe = await probeImage(url, {
            maxPixels: BACKDROP_MAX_PIXELS,
            sampleBrightness: false,
          });
          if (!isCurrent(token)) return false;
          if (!probe.ok) {
            busy = null;
            error = probe.reason === 'tooManyPixels'
              ? BACKDROP_ERROR.TOO_MANY_PIXELS
              : BACKDROP_ERROR.BAD_DECODE;
            publish();
            return false;
          }

          busy = 'saving';
          publish();
          const nextSettings = {
            ...previousSettings,
            kind: 'url',
            url,
          };
          if (!writeBackdropSettings(nextSettings)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
            return false;
          }

          if (previousSettings.kind === 'local') {
            let deleted = false;
            try {
              await deleteStoredBackdropRecord();
              deleted = true;
            } catch (_) {}
            if (!isCurrent(token)) return false;
            if (!deleted) {
              writeBackdropSettings(previousSettings);
              if (isCurrent(token)) {
                // Whether or not the rollback write succeeds, keep showing the
                // previous image and its settings together rather than a new
                // snapshot with an old active layer. Reset/retry remains usable.
                settings = previousSettings;
                busy = null;
                error = BACKDROP_ERROR.SAVE_FAILED;
                publish();
              }
              return false;
            }
          }
          if (!isCurrent(token)) return false;

          const previousActive = active;
          settings = nextSettings;
          active = {
            kind: 'url',
            displayUrl: url,
            objectUrl: false,
            brightness: null,
            sourceName: null,
          };
          busy = null;
          error = null;
          publish();
          releaseReplacedObjectUrl(previousActive, active);
          return true;
        } catch (_) {
          if (isCurrent(token)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
          }
          return false;
        }
      }

      // ---- Explicit reset / clear ------------------------------------------
      async function reset() {
        if (!canAct()) return false;
        const token = beginOperation();
        error = null;
        try {
          const previousSettings = settings;
          // Reset removes the wallpaper everywhere, but Blur and Dim are now
          // profile tuning: restore their defaults in the edited profile, or
          // in both profiles while Separate Profiles is Off (synced).
          const resetPreset = GLASS_DENSITY_PRESETS[currentProfile().glassDensity] || PROFILE_DEFAULTS;
          const resetPatch = { blur: resetPreset.blur, dim: resetPreset.dim };
          const nextProfiles = {
            dark: { ...settings.profiles.dark, ...resetPatch },
            light: { ...settings.profiles.light, ...resetPatch },
          };
          const nextSettings = {
            ...previousSettings,
            kind: 'none',
            url: null,
            profiles: nextProfiles,
          };
          busy = 'saving';
          publish();
          if (!writeBackdropSettings(nextSettings)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
            return false;
          }
          // Reset is the recovery path. Only a local blob needs an IDB delete,
          // and even that deletion is best-effort: a broken/unavailable IDB
          // must never trap the user with an un-clearable wallpaper. The
          // settings commit above already removes every visible reference.
          if (previousSettings.kind === 'local') {
            try { await deleteStoredBackdropRecord(); } catch (_) {}
          }
          if (!isCurrent(token)) return false;
          const previousActive = active;
          settings = nextSettings;
          active = null;
          busy = null;
          error = null;
          publish();
          releaseReplacedObjectUrl(previousActive, null);
          return true;
        } catch (_) {
          if (isCurrent(token)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
          }
          return false;
        }
      }

      // ---- Controlled appearance / tuning commits --------------------------
      // Every setter computes an immutable next document, writes the whole v4
      // payload, and publishes. A failed write leaves the in-memory state at
      // the previous value (rollback) and exposes an appearance error.
      function profilesEqual(left, right) {
        for (const id of PROFILE_IDS) {
          const a = left && left[id];
          const b = right && right[id];
          if (!a || !b) return false;
          for (const key of Object.keys(b)) {
            if (a[key] !== b[key]) return false;
          }
        }
        return true;
      }

      function profilesWithPatch(patch) {
        const profiles = settings.profiles;
        // v2.0.8: one unified profile for both native schemes. The resolved
        // slot is the live source; both retained internal slots mirror it.
        const resolved = resolvedProfileId();
        const base = { ...profiles[resolved], ...patch };
        return { dark: { ...base }, light: { ...base } };
      }

      function commitAppearance(nextSettings, changed) {
        if (!changed) {
          if (appearanceError) {
            appearanceError = null;
            publish();
          }
          return true;
        }
        if (!writeBackdropSettings(nextSettings)) {
          appearanceError = APPEARANCE_ERROR.SAVE_FAILED;
          publish();
          return false;
        }
        settings = nextSettings;
        appearanceError = null;
        publish();
        return true;
      }

      function setProfileSetting(key, input) {
        if (!canAct()) return false;
        let patch = null;
        if (Object.prototype.hasOwnProperty.call(NUMERIC_PROFILE_RANGES, key)) {
          const numeric = typeof input === 'number' ? input : Number(input);
          if (!Number.isFinite(numeric)) return false;
          const range = NUMERIC_PROFILE_RANGES[key];
          const value = clampInteger(numeric, range.min, range.max);
          patch = { [key]: value };
          // Any manual edit to a density-governed slider is a custom mix and
          // never snaps back to a nearby preset value.
          if (DENSITY_TUNING_KEYS.includes(key)) patch.glassDensity = 'custom';
        } else if (BOOLEAN_PROFILE_FIELDS.includes(key)) {
          if (typeof input !== 'boolean') return false;
          patch = { [key]: input };
        } else if (key === 'completionCue') {
          if (!COMPLETION_CUE_IDS.includes(input)) return false;
          patch = { completionCue: input };
        } else if (key === 'barStyle') {
          if (!BAR_STYLE_IDS.includes(input)) return false;
          patch = { barStyle: input };
        } else if (key === 'tintCast') {
          if (!TINT_CAST_IDS.includes(input)) return false;
          patch = { tintCast: input };
        } else {
          return false;
        }
        const nextProfiles = profilesWithPatch(patch);
        const changed = !profilesEqual(settings.profiles, nextProfiles);
        return commitAppearance({ ...settings, profiles: nextProfiles }, changed);
      }

      // Zero-lag slider preview: writes only the single CSS property that
      // controls the dragged field. No storage, snapshot, React or wallpaper
      // work occurs here; commit happens once on release/key-up/blur.
      function previewProfileSetting(key, input) {
        if (!mounted || disposed || settings.enabled !== true) return false;
        const range = NUMERIC_PROFILE_RANGES[key];
        if (!range) return false;
        const numeric = typeof input === 'number' ? input : Number(input);
        if (!Number.isFinite(numeric)) return false;
        const value = clampInteger(numeric, range.min, range.max);
        const root = document.documentElement;
        try {
          if (key === 'surfaceOpacity') root.style.setProperty('--gg-surface-opacity', formatUnitRatio(value));
          else if (key === 'dim') root.style.setProperty('--gg-background-dim', formatUnitRatio(value));
          else if (key === 'vignette') root.style.setProperty('--gg-vignette', formatUnitRatio(value));
          else if (key === 'flowSpeed') {
            root.style.setProperty('--gg-motion-duration', formatFlowDuration(value));
            root.style.setProperty('--gg-motion-slow', formatSlowAccentDuration(value));
            root.style.setProperty('--gg-bar-active-duration', formatBarMotionDuration(BAR_MOTION_BASE_SECONDS.active, value));
          }
          return true;
        } catch (_) { return false; }
      }

      function setGlassDensity(presetId) {
        if (!canAct()) return false;
        if (!Object.prototype.hasOwnProperty.call(GLASS_DENSITY_PRESETS, presetId)) return false;
        const preset = GLASS_DENSITY_PRESETS[presetId];
        const nextProfiles = profilesWithPatch({
          glassDensity: preset.glassDensity,
          surfaceOpacity: preset.surfaceOpacity,
          rimLight: preset.rimLight,
          blur: preset.blur,
          dim: preset.dim,
        });
        const changed = !profilesEqual(settings.profiles, nextProfiles);
        return commitAppearance({ ...settings, profiles: nextProfiles }, changed);
      }

      function setAccentPreset(id) {
        if (!canAct()) return false;
        if (!ACCENT_PRESET_IDS.includes(id)) return false;
        return commitAppearance({ ...settings, accentPreset: id }, settings.accentPreset !== id);
      }

      function setCustomAccentHex(input) {
        if (!canAct()) return false;
        const normalized = normalizeHexColor(input);
        if (normalized === null) return false;
        // A committed value supersedes any trailing non-persisting preview,
        // including the unchanged-value fast path that does not publish.
        accentPreview = null;
        return commitAppearance(
          { ...settings, customAccentHex: normalized },
          settings.customAccentHex !== normalized,
        );
      }

      function setSeparateProfiles(flag) {
        if (!canAct()) return false;
        if (typeof flag !== 'boolean') return false;
        const base = { ...settings.profiles[resolvedProfileId()] };
        const profiles = { dark: { ...base }, light: { ...base } };
        const changed = settings.separateProfiles !== true || !profilesEqual(settings.profiles, profiles);
        return commitAppearance({ ...settings, separateProfiles: true, profiles }, changed);
      }

      function setEnabled(flag) {
        if (!canAct()) return false;
        if (typeof flag !== 'boolean') return false;
        return commitAppearance({ ...settings, enabled: flag }, settings.enabled !== flag);
      }

      function resetAppearance() {
        if (!canAct()) return false;
        // Master enable and every audio/completion preference are intentionally
        // left untouched; only visual/profile appearance is reset.
        const nextSettings = resetAppearanceSettings(settings);
        const changed = settings.accentPreset !== nextSettings.accentPreset
          || settings.customAccentHex !== nextSettings.customAccentHex
          || settings.separateProfiles !== nextSettings.separateProfiles
          || !profilesEqual(settings.profiles, nextSettings.profiles);
        return commitAppearance(nextSettings, changed);
      }

      async function decodeChimeForValidation(blob) {
        const Ctor = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
        if (typeof Ctor !== 'function') return true;
        let context = null;
        try {
          context = new Ctor();
          const bytes = await blob.arrayBuffer();
          await new Promise((resolve, reject) => {
            try {
              const maybe = context.decodeAudioData(bytes, resolve, reject);
              if (maybe && typeof maybe.then === 'function') maybe.then(resolve, reject);
            } catch (error) { reject(error); }
          });
          return true;
        } catch (_) {
          return false;
        } finally {
          if (context) { try { const closed = context.close(); if (closed && closed.catch) closed.catch(() => {}); } catch (_) {} }
        }
      }

      function setChimeSound(input) {
        if (!mounted || disposed || chimeBusy) return false;
        const choosingCustom = input === 'custom';
        if (choosingCustom) {
          if (settings.hasCustom !== true || !customChimeBlob
            || validateChimeFile(customChimeBlob) !== null) return false;
        } else if (!BUILTIN_CHIME_IDS.includes(input)) return false;
        if (settings.chimeSound === input) {
          if (chimeError) { chimeError = null; publish(); }
          return true;
        }
        const nextSettings = { ...settings, chimeSound: input };
        if (!writeBackdropSettings(nextSettings)) {
          chimeError = CHIME_ERROR.SAVE_FAILED;
          publish();
          return false;
        }
        settings = nextSettings;
        chimeError = null;
        publish();
        if (cueEngine && typeof cueEngine.prewarm === 'function') {
          try { cueEngine.prewarm(); } catch (_) {}
        }
        return true;
      }

      async function chooseChimeFile(file) {
        if (!mounted || disposed || chimeBusy) return false;
        chimeError = null;
        const invalid = validateChimeFile(file);
        if (invalid) { chimeError = invalid; publish(); return false; }
        chimeBusy = true;
        publish();
        try {
          const decoded = await decodeChimeForValidation(file);
          if (!mounted || disposed) return false;
          if (!decoded) { chimeError = CHIME_ERROR.DECODE_FAILED; chimeBusy = false; publish(); return false; }
          const rawName = typeof file.name === 'string' ? file.name.trim() : '';
          const name = (rawName || 'Custom Chime').slice(0, CHIME_MAX_NAME_LENGTH);
          const record = { blob: file, name, type: file.type, updatedAt: Date.now() };
          const nextSettings = { ...settings, hasCustom: true, customChimeName: name, chimeSound: 'custom' };
          let persisted;
          try {
            persisted = await persistChimeReplacement(chimeStore, record, () => {
              if (!mounted || disposed) return false;
              return writeBackdropSettings(nextSettings);
            });
          } catch (_) { persisted = { ok: false, stage: 'write', rollback: 'none', hadPrevious: false }; }
          if (!persisted.ok) {
            if (!mounted || disposed) return false;
            chimeError = CHIME_ERROR.SAVE_FAILED; chimeBusy = false; publish(); return false;
          }
          if (!mounted || disposed) return false;
          settings = nextSettings;
          customChimeBlob = file;
          customChimeUnavailable = false;
          chimeError = null;
          chimeBusy = false;
          publish();
          return true;
        } catch (_) {
          if (mounted && !disposed) { chimeError = CHIME_ERROR.SAVE_FAILED; chimeBusy = false; publish(); }
          return false;
        }
      }

      async function resetChime() {
        if (!mounted || disposed || chimeBusy) return false;
        chimeBusy = true;
        publish();
        const nextSettings = { ...settings, hasCustom: false, customChimeName: '', chimeSound: PRIMARY_CHIME_SOUND };
        let removed;
        try {
          removed = await persistChimeRemoval(chimeStore, () => {
            if (!mounted || disposed) return false;
            return writeBackdropSettings(nextSettings);
          });
        } catch (_) { removed = { ok: false, stage: 'settings', deleted: false }; }
        if (!removed.ok) {
          if (mounted && !disposed) {
            chimeBusy = false; chimeError = CHIME_ERROR.SAVE_FAILED; publish();
          }
          return false;
        }
        if (!mounted || disposed) return false;
        settings = nextSettings;
        customChimeBlob = null;
        customChimeUnavailable = false;
        chimeError = removed.deleted ? null : CHIME_ERROR.SAVE_FAILED;
        chimeBusy = false;
        publish();
        return true;
      }

      async function initializeChime() {
        if (!mounted || disposed || !settings.hasCustom) {
          customChimeBlob = null;
          customChimeUnavailable = false;
          return;
        }
        try {
          const record = await chimeStore.read();
          if (!mounted || disposed) return;
          if (!record || typeof Blob === 'undefined' || !(record.blob instanceof Blob)
            || validateChimeFile(record.blob) !== null) {
            // The store answered but no usable audio exists. Reconcile the
            // stale metadata so the menu cannot offer an unplayable custom
            // entry. If the preferred sound was custom, fall back to Pulse
            // with the existing load-failed explanation.
            customChimeBlob = null;
            customChimeUnavailable = true;
            const wantedCustom = settings.chimeSound === 'custom';
            const nextSettings = {
              ...settings, hasCustom: false, customChimeName: '',
              chimeSound: wantedCustom ? PRIMARY_CHIME_SOUND : settings.chimeSound,
            };
            try { writeBackdropSettings(nextSettings); } catch (_) {}
            if (!mounted || disposed) return;
            settings = nextSettings;
            chimeError = wantedCustom ? CHIME_ERROR.LOAD_FAILED : null;
            publish();
            return;
          }
          customChimeBlob = record.blob;
          customChimeUnavailable = false;
          if (typeof record.name === 'string' && record.name && record.name !== settings.customChimeName) {
            const nextSettings = { ...settings, customChimeName: record.name.slice(0, CHIME_MAX_NAME_LENGTH) };
            if (writeBackdropSettings(nextSettings)) settings = nextSettings;
          }
          chimeError = null;
          publish();
        } catch (_) {
          if (!mounted || disposed) return;
          customChimeBlob = null;
          // A read failure may be transient. Keep the metadata so Remove is
          // available and a later reload can recover, but do not offer the
          // unavailable entry in the menu during this session.
          customChimeUnavailable = true;
          chimeError = settings.chimeSound === 'custom' ? CHIME_ERROR.LOAD_FAILED : null;
          publish();
        }
      }

      function testCue() {
        if (!cueEngine) return false;
        try {
          return cueEngine.preview();
        } catch (_) {
          return false;
        }
      }

      // ---- Immediate wallpaper slider commits ------------------------------
      // Blur and Dim now edit the resolved profile and are written to both
      // profiles in synced mode. They keep the M2 wallpaper error channel.
      function setAdjustment(field, input) {
        if (!canAct()) return false;
        let range;
        if (field === 'blur') range = BACKDROP_BLUR_RANGE;
        else if (field === 'dim') range = BACKDROP_DIM_RANGE;
        else return false;
        const numeric = typeof input === 'number' ? input : Number(input);
        if (!Number.isFinite(numeric)) return false;
        const value = clampInteger(numeric, range.min, range.max);
        const patch = { [field]: value };
        if (DENSITY_TUNING_KEYS.includes(field) && currentProfile().glassDensity !== 'custom') {
          patch.glassDensity = 'custom';
        }
        const nextProfiles = profilesWithPatch(patch);
        if (profilesEqual(settings.profiles, nextProfiles)) {
          if (error) {
            error = null;
            publish();
          }
          return true;
        }
        const nextSettings = { ...settings, profiles: nextProfiles };
        if (!writeBackdropSettings(nextSettings)) {
          error = BACKDROP_ERROR.SAVE_FAILED;
          publish();
          return false;
        }
        settings = nextSettings;
        error = null;
        appearanceError = null;
        publish();
        return true;
      }

      // ---- Lifecycle --------------------------------------------------------
      function start() {
        if (mounted) return;
        mounted = true;
        disposed = false;
        active = null;
        busy = null;
        error = null;
        appearanceError = null;
        chimeBusy = false;
        chimeError = null;
        customChimeBlob = null;
        customChimeUnavailable = false;
        settings = makeDefaultBackdropSettings();
        void initialize();
        void initializeChime();
      }

      function dispose() {
        if (disposed && !mounted) return;
        disposed = true;
        mounted = false;
        generation += 1;
        cancelPendingProbe();
        const previousActive = active;
        active = null;
        busy = null;
        appearanceError = null;
        customChimeBlob = null;
        customChimeUnavailable = false;
        chimeBusy = false;
        chimeError = null;
        stopMotionAndCues();
        syncGlassTokens(false);
        syncWallpaperTokens(false);
        removeLayer();
        applyAppearanceDom();
        try {
          if (typeof document !== 'undefined' && document.documentElement
            && document.documentElement.dataset) {
            delete document.documentElement.dataset.ggEnabled;
          }
        } catch (_) {}
        releaseReplacedObjectUrl(previousActive, null);
        for (const db of [...openDbs]) closeDb(db);
      }

      return {
        start,
        dispose,
        refreshTheme,
        isTokenLayerSyncing,
        getSnapshot,
        getRevision,
        subscribe,
        chooseFile,
        applyUrl,
        reset,
        setAdjustment,
        previewProfileSetting,
        setProfileSetting,
        setGlassDensity,
        setAccentPreset,
        setCustomAccentHex,
        previewCustomAccentHex,
        clearCustomAccentPreview,
        setSeparateProfiles,
        setEnabled,
        resetAppearance,
        chooseChimeFile,
        resetChime,
        setChimeSound,
        testCue,
      };
    }

    return {
      inject: ['theme', 'slots', 'locale'],

      apply(ctx) {
        let themeRevision = 0;
        const themeListeners = new Set();
        const backdrop = createBackdropController(ctx);

        // Legacy diagnostic shield is now owned by an effect and exists only
        // while the theme is enabled; teardown removes it completely.
        ctx.effect(() => {
          let shield = null;
          const syncShield = () => {
            const enabled = backdrop.getSnapshot().enabled === true;
            if (enabled) {
              if (!shield || !shield.isConnected) {
                shield = document.getElementById('dsh-gg-diagnostic-shield');
                if (!shield && document.head) {
                  shield = document.createElement('style');
                  shield.id = 'dsh-gg-diagnostic-shield';
                  shield.textContent = '#lg-m41-geom,#lg-m4-pacing{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}';
                  document.head.appendChild(shield);
                }
              }
            } else if (shield) {
              try { if (shield.parentNode) shield.parentNode.removeChild(shield); } catch (_) {}
              shield = null;
            }
          };
          const unsubscribe = backdrop.subscribe(syncShield);
          syncShield();
          return () => {
            try { unsubscribe(); } catch (_) {}
            if (shield) { try { if (shield.parentNode) shield.parentNode.removeChild(shield); } catch (_) {} shield = null; }
          };
        }, 'get-glassed: owned diagnostic shield');

        ctx.effect(() => ctx.on('theme/change', () => {
          // Our own token-layer registration/disposal emits theme/change.
          // Ignore it here so it can neither recurse nor resurrect a layer
          // during shutdown; real theme changes fall through exactly once.
          if (backdrop.isTokenLayerSyncing()) return;
          themeRevision += 1;
          for (const listener of [...themeListeners]) listener();
          backdrop.refreshTheme();
        }), 'get-glassed: theme subscription');

        const themeStore = {
          subscribe(listener) {
            themeListeners.add(listener);
            return () => { themeListeners.delete(listener); };
          },
          getRevision() { return themeRevision; },
        };

        ctx.effect(() => ctx.locale.register(LOCALE_NS, 'en', COPY.en), 'get-glassed: English copy');
        const t = ctx.locale.bind(LOCALE_NS);

        // The backdrop controller is created once per apply and owns every
        // layer node, URL, probe timer, DB handle and async callback it starts.
        // It also owns the enabled-gated material token layer, foreground
        // motion observers, run cue engine and root appearance handoff, so a
        // live Off switch disposes every one of them and On rebuilds them.
        ctx.effect(() => {
          backdrop.start();
          return () => { backdrop.dispose(); };
        }, 'get-glassed: backdrop controller');

        // Selecting a palette means selecting the matching durable built-in
        // scheme. The host writes it to user settings for us.
        const choose = (colorScheme) => {
          ctx.theme.setTheme(colorScheme === 'dark' ? 'dark' : 'light');
        };

        // The stylesheet can stay mounted while Get Glassed! is off; it is the
        // data-get-glass-active attribute that activates every scoped
        // declaration. The controller's external store flips that marker live
        // and unregisters/registers the host token override alongside it.
        function GlassOverlay() {
          React.useSyncExternalStore(backdrop.subscribe, backdrop.getSnapshot);
          const enabled = backdrop.getSnapshot().enabled === true;
          if (!enabled) return null;
          return h('style', {
            'data-dsh-get-glass': '',
            'data-get-glass-active': '',
          }, CSS);
        }

        function PaletteCard() {
          React.useSyncExternalStore(themeStore.subscribe, themeStore.getRevision);
          React.useSyncExternalStore(
            (listener) => ctx.locale.subscribe(listener),
            () => ctx.locale.getSnapshot().revision,
          );
          React.useSyncExternalStore(backdrop.subscribe, backdrop.getSnapshot);
          const theme = ctx.theme.getTheme();
          const bg = backdrop.getSnapshot();
          const active = theme.active.colorScheme === 'dark' ? 'dark' : 'light';
          const enabled = bg.enabled === true;
          const busy = Boolean(bg.busy);
          const profile = bg.profiles[active] || bg.profile;
          const isLight = active === 'light';
          const selectedAccent = ACCENT_PRESET_IDS.includes(bg.accentPreset) ? bg.accentPreset : DEFAULT_ACCENT_PRESET;
          const option = (id, badge, name) => h('button', {
            type: 'button',
            className: 'dsh-gg-palette',
            'data-palette': badge,
            'aria-pressed': active === id ? 'true' : 'false',
            onClick: () => { choose(id === 'dark' ? 'dark' : 'light'); },
          },
          h('span', { className: 'dsh-gg-orb', 'data-palette': badge, 'aria-hidden': 'true' }),
          h('span', { className: 'dsh-gg-palette-name' }, t(name)));

          const surfaceOpacityId = React.useId();
          const vignetteId = React.useId();
          const flowSpeedId = React.useId();
          const barStyleId = React.useId();
          const completionCueId = React.useId();
          const chimeVolumeId = React.useId();
          const minRunDurationId = React.useId();
          const blurId = React.useId();
          const dimId = React.useId();
          const accentListId = React.useId();
          const accentHexInputId = React.useId();
          const accentHexErrorId = React.useId();
          const chimeListId = React.useId();
          const fileInputRef = React.useRef(null);
          const chimeInputRef = React.useRef(null);
          const hexTimerRef = React.useRef(null);
          const colorInputRef = React.useRef(null);
          const hexInputRef = React.useRef(null);
          const pickerRafRef = React.useRef(null);
          const pickerPreviewTimerRef = React.useRef(null);
          const pickerPendingHexRef = React.useRef(null);
          const pickerContextRef = React.useRef({ active, busy, persisted: bg.customAccentHex });
          pickerContextRef.current = { active, busy, persisted: bg.customAccentHex };
          const [urlDraft, setUrlDraft] = React.useState('');
          const [openMenu, setOpenMenu] = React.useState(null);
          const [hexError, setHexError] = React.useState(false);
          const cancelPendingHexCommit = () => {
            if (hexTimerRef.current !== null) {
              clearTimeout(hexTimerRef.current);
              hexTimerRef.current = null;
            }
          };
          React.useEffect(() => {
            if (bg.chimeBusy) setOpenMenu((current) => (current === 'chimeSound' ? null : current));
          }, [bg.chimeBusy]);
          React.useEffect(() => {
            setOpenMenu((current) => (current === 'chimeSound' ? null : current));
          }, [bg.hasCustom, bg.customChimeName, bg.chimeSound]);
          React.useEffect(() => {
            // A persisted change, entering/leaving Custom or a busy transition
            // resets the editable text to the current valid persisted colour.
            // Cancel stale pending commits and clear any obsolete draft error
            // when the custom editor is remounted or disabled.
            cancelPendingHexCommit();
            const resetState = customHexEditorReset(bg.customAccentHex);
            setHexError(resetState.error);
            try {
              if (hexInputRef.current) hexInputRef.current.value = resetState.value;
            } catch (_) {}
          }, [selectedAccent, busy, bg.customAccentHex]);
          React.useEffect(() => () => { cancelPendingHexCommit(); }, []);
          // M4 native color picker: React only renders the controlled node.
          // Native input/change/blur listeners are owned here so continuous
          // drag input does rAF-only local preview DOM writes (no React state,
          // no publish, no persistence). A trailing 150ms pauses applies a
          // non-persisting :root accent preview; change/blur commit persist.
          React.useEffect(() => {
            if (selectedAccent !== 'custom') return undefined;
            const input = colorInputRef.current;
            if (!input || typeof input.addEventListener !== 'function') return undefined;
            let disposed = false;
            let rafFallback = false;
            const hasRaf = typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function';
            const cancelRaf = () => {
              const handle = pickerRafRef.current;
              if (handle === null) return;
              pickerRafRef.current = null;
              try {
                if (hasRaf && !rafFallback) window.cancelAnimationFrame(handle);
                else clearTimeout(handle);
              } catch (_) {}
            };
            const clearTrailing = () => {
              const timer = pickerPreviewTimerRef.current;
              if (timer === null) return;
              pickerPreviewTimerRef.current = null;
              clearTimeout(timer);
            };
            const clearPending = () => {
              cancelRaf();
              clearTrailing();
              pickerPendingHexRef.current = null;
            };
            const resetLocalPreview = () => {
              const ctx = pickerContextRef.current;
              previewAccentInControl(colorInputRef.current, hexInputRef.current, ctx.active, ctx.persisted);
            };
            const onNativeInput = (event) => {
              const ctx = pickerContextRef.current;
              if (ctx.busy) return;
              const normalized = normalizeHexColor(
                event && event.target ? event.target.value : input.value,
              );
              if (normalized === null) return;
              // Picker interaction supersedes an unfinished text debounce.
              cancelPendingHexCommit();
              pickerPendingHexRef.current = normalized;
              clearTrailing();
              pickerPreviewTimerRef.current = setTimeout(() => {
                pickerPreviewTimerRef.current = null;
                if (disposed) return;
                const pending = pickerPendingHexRef.current;
                if (pending === null) return;
                backdrop.previewCustomAccentHex(pending);
              }, 150);
              if (pickerRafRef.current !== null) return;
              const paint = () => {
                pickerRafRef.current = null;
                if (disposed) return;
                const pending = pickerPendingHexRef.current;
                if (pending === null) return;
                const live = pickerContextRef.current;
                if (live.busy) return;
                previewAccentInControl(
                  colorInputRef.current,
                  hexInputRef.current,
                  live.active,
                  pending,
                );
              };
              if (hasRaf) {
                try {
                  pickerRafRef.current = window.requestAnimationFrame(paint);
                } catch (_) {
                  rafFallback = true;
                  pickerRafRef.current = setTimeout(paint, 16);
                }
              } else {
                rafFallback = true;
                pickerRafRef.current = setTimeout(paint, 16);
              }
            };
            const commitPicker = (event) => {
              const ctx = pickerContextRef.current;
              if (ctx.busy) return;
              let normalized = null;
              if (event && event.type === 'change' && event.target) {
                normalized = normalizeHexColor(event.target.value);
              }
              if (normalized === null) normalized = pickerPendingHexRef.current;
              clearPending();
              cancelPendingHexCommit();
              if (normalized === null) return;
              const applied = backdrop.setCustomAccentHex(normalized);
              if (applied) {
                setHexError(false);
                try { if (hexInputRef.current) hexInputRef.current.value = normalized; } catch (_) {}
              } else {
                resetLocalPreview();
              }
            };
            input.addEventListener('input', onNativeInput);
            input.addEventListener('change', commitPicker);
            input.addEventListener('blur', commitPicker);
            // A committed hex publishes a new snapshot and React may replace
            // both custom inputs while reconciling this editor. Native
            // listeners belong to the DOM node, not to the component: rebind
            // them whenever the persisted colour changes, otherwise the
            // replacement swatch looks interactive but silently ignores every
            // later pick. The first selection worked; the second did not.
            return () => {
              disposed = true;
              clearPending();
              try { input.removeEventListener('input', onNativeInput); } catch (_) {}
              try { input.removeEventListener('change', commitPicker); } catch (_) {}
              try { input.removeEventListener('blur', commitPicker); } catch (_) {}
              try { backdrop.clearCustomAccentPreview(); } catch (_) {}
              try { resetLocalPreview(); } catch (_) {}
            };
          }, [selectedAccent, bg.customAccentHex]);

          // Disabled state: the theme stylesheet is intentionally unmounted,
          // so never leave the host's Settings page with raw unstyled plugin
          // controls. Render one self-contained native-token card whose only
          // action is the master switch; enabling mounts the full appearance
          // editor and its scoped styles immediately.
          if (!enabled) {
            const ink = 'var(--dsw-alias-label-primary, #e6e9ef)';
            const ink2 = 'var(--dsw-alias-label-secondary, #b6bdc9)';
            const line = 'var(--dsw-alias-border-l2, rgba(127, 137, 153, 0.34))';
            const surface = 'var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1, #1c2028))';
            const radius = '999px';
            return h('div', {
              className: 'dsh-gg-row dsh-gg-off-row',
              style: { minWidth: 0, padding: '16px 0', borderBottom: `0.5px solid ${line}` },
            }, h('section', {
              className: 'dsh-gg-card dsh-gg-off-card',
              'aria-labelledby': 'dsh-get-glassed-title',
              style: {
                position: 'relative', boxSizing: 'border-box', minWidth: 0, overflow: 'hidden',
                padding: '16px 18px', border: `1px solid ${line}`, borderRadius: '22px',
                color: ink, background: surface, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14), var(--dsw-elevation-soft)',
                fontFamily: 'var(--dsw-font-family)',
              },
            }, h('div', {
              style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 12px', minWidth: 0 },
            }, h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 } },
              h('span', {
                'aria-hidden': 'true',
                style: {
                  position: 'relative', flex: 'none', boxSizing: 'border-box', width: '34px', height: '34px', borderRadius: '12px',
                  background: 'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.9) 0 5%, transparent 22%), conic-gradient(from 215deg, #fafafa, #b4bac3, #555b65, #d9dde3, #808994, #fafafa)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.72), inset 0 -5px 10px rgba(15,18,24,0.28), 0 6px 14px -8px rgba(15,18,24,0.46)',
                },
              }),
              h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px', minWidth: 0 } },
                h('h3', {
                  id: 'dsh-get-glassed-title',
                  style: { margin: 0, color: ink, fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, lineHeight: '22px', letterSpacing: '0.01em' },
                }, t('title')),
                h('span', {
                  style: {
                    display: 'inline-flex', alignItems: 'center', boxSizing: 'border-box', height: '20px', padding: '0 7px',
                    border: `1px solid ${line}`, borderRadius: radius, color: ink2,
                    fontFamily: 'var(--ds-font-family-code, ui-monospace, "Cascadia Code", Consolas, monospace)',
                    fontSize: '10.5px', fontVariantNumeric: 'tabular-nums', fontWeight: 600, letterSpacing: '0.035em', lineHeight: '18px', whiteSpace: 'nowrap',
                  },
                }, `v${GET_GLASSED_VERSION}`),
              ),
            ), h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' } },
              h('span', { style: { color: ink2, fontSize: '12px', fontWeight: 500 } }, t('enable.label')),
              h('button', {
                type: 'button', role: 'switch', 'aria-checked': 'false', 'aria-label': t('enable.label'),
                className: 'dsh-gg-off-toggle',
                onClick: () => { if (!busy) backdrop.setEnabled(true); },
                style: {
                  boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', width: '38px', height: '22px', padding: '2px',
                  margin: 0, border: `1px solid ${line}`, borderRadius: radius,
                  background: `color-mix(in srgb, ${ink} 14%, ${surface})`, cursor: 'pointer', outline: 'none',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.26)',
                },
              }, h('span', {
                'aria-hidden': 'true',
                style: {
                  display: 'block', width: '16px', height: '16px', borderRadius: '50%',
                  background: 'linear-gradient(145deg, #f8fafc, #d5dde8)',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.92)',
                },
              })),
            ))));
          }

          const flowDurationText = formatFlowDuration(profile.flowSpeed);
          const blurText = `${bg.blur} px`;
          const dimText = `${bg.dim}%`;
          const resetDisabled = busy
            || (bg.kind === 'none'
              && bg.blur === PROFILE_DEFAULTS.blur
              && bg.dim === PROFILE_DEFAULTS.dim
              && !bg.active);

          let hintText;
          if (busy) hintText = t(`background.${bg.busy}`);
          else if (bg.active && bg.kind === 'local') hintText = bg.sourceName || t('background.localSource');
          else if (bg.error) hintText = t(bg.error);
          else hintText = null;

          const handleFileChange = (event) => {
            const input = event.target;
            const file = input && input.files && input.files[0];
            if (file && !busy) void backdrop.chooseFile(file);
            // Clear after handing the File off so selecting it again fires change.
            try { if (input) input.value = ''; } catch (_) {}
          };

          const handleUrlSubmit = (event) => {
            event.preventDefault();
            if (busy) return;
            void backdrop.applyUrl(urlDraft);
          };

          const handleChimeFileChange = (event) => {
            const input = event.target;
            const file = input && input.files && input.files[0];
            if (file) void backdrop.chooseChimeFile(file);
            try { if (input) input.value = ''; } catch (_) {}
          };

          const handleCustomHexChange = (event) => {
            if (busy) return;
            const raw = event && event.target ? String(event.target.value) : '';
            cancelPendingHexCommit();
            const { normalized, error: invalidHex } = customHexInputState(raw);
            setHexError(invalidHex);
            if (normalized === null) return;
            hexTimerRef.current = setTimeout(() => {
              hexTimerRef.current = null;
              const applied = backdrop.setCustomAccentHex(normalized);
              if (applied) {
                try { if (hexInputRef.current) hexInputRef.current.value = normalized; } catch (_) {}
              }
            }, 180);
          };

          const commitCustomHexNow = (rawValue) => {
            if (busy) return false;
            cancelPendingHexCommit();
            const raw = rawValue == null ? '' : String(rawValue);
            const { normalized, error: invalidHex } = customHexInputState(raw);
            setHexError(invalidHex);
            if (normalized === null) return false;
            const applied = backdrop.setCustomAccentHex(normalized);
            if (applied) {
              try { if (hexInputRef.current) hexInputRef.current.value = normalized; } catch (_) {}
            }
            return applied;
          };

          const handleCustomHexKeyDown = (event) => {
            if (!event || event.key !== 'Enter') return;
            event.preventDefault();
            commitCustomHexNow(event.target ? event.target.value : '');
          };

          const handleCustomHexBlur = (event) => {
            commitCustomHexNow(event && event.target ? event.target.value : '');
          };

          // ---- Small controlled-control helpers ----------------------------
          const previewText = (field, numeric) => {
            const fieldDef = PROFILE_FIELD_MAP[field];
            const format = fieldDef && fieldDef.ui ? fieldDef.ui.format : 'percent';
            if (format === 'speed') return formatFlowDuration(numeric);
            if (format === 'px') return `${numeric} px`;
            if (format === 'seconds') return `${numeric}s`;
            return `${numeric}%`;
          };
          // rAF-throttled preview then one commit on release/key-up/blur.
          // Mirrors the native color picker's zero-lag interaction model.
          const SliderControl = (props) => {
            const { id, labelKey, min, max, value, valueText, field, disabledNow, commit } = props;
            const inputRef = React.useRef(null);
            const outputRef = React.useRef(null);
            const rafRef = React.useRef(null);
            const pendingRef = React.useRef(null);
            const commitRef = React.useRef(commit);
            commitRef.current = commit;
            const paint = (numeric) => {
              const input = inputRef.current;
              const output = outputRef.current;
              if (input) {
                input.value = String(numeric);
                input.style.setProperty('--gg-range-fill', `${rangeFillPercent(numeric, min, max)}%`);
                input.setAttribute('aria-valuetext', previewText(field, numeric));
              }
              if (output) output.textContent = previewText(field, numeric);
            };
            React.useEffect(() => {
              paint(value);
              return () => {
                if (rafRef.current !== null) {
                  try { window.cancelAnimationFrame ? window.cancelAnimationFrame(rafRef.current) : clearTimeout(rafRef.current); } catch (_) {}
                  rafRef.current = null;
                }
              };
            }, [value]);
            const flushPreview = () => {
              rafRef.current = null;
              const numeric = pendingRef.current;
              if (numeric === null) return;
              paint(numeric);
              try { backdrop.previewProfileSetting(field, numeric); } catch (_) {}
            };
            const onInput = (event) => {
              if (disabledNow) return;
              pendingRef.current = Number(event.target.value);
              paint(pendingRef.current);
              if (rafRef.current !== null) return;
              try { rafRef.current = window.requestAnimationFrame(flushPreview); }
              catch (_) { rafRef.current = setTimeout(flushPreview, 16); }
            };
            const finish = () => {
              if (pendingRef.current === null) return;
              const numeric = pendingRef.current;
              pendingRef.current = null;
              if (rafRef.current !== null) {
                try { window.cancelAnimationFrame ? window.cancelAnimationFrame(rafRef.current) : clearTimeout(rafRef.current); } catch (_) {}
                rafRef.current = null;
              }
              paint(numeric);
              commitRef.current(numeric);
            };
            const onPointerDown = () => {
              if (disabledNow || typeof window === 'undefined') return;
              const release = () => {
                try { window.removeEventListener('pointerup', release, true); window.removeEventListener('pointercancel', release, true); } catch (_) {}
                finish();
              };
              try { window.addEventListener('pointerup', release, true); window.addEventListener('pointercancel', release, true); } catch (_) {}
            };
            return h('div', { className: 'dsh-gg-slider-row' },
              h('label', { htmlFor: id, className: 'dsh-gg-slider-label' }, t(labelKey)),
              h('input', {
                type: 'range', className: 'dsh-gg-range', id, ref: inputRef, min, max, step: 1, value,
                'aria-valuetext': valueText,
                disabled: Boolean(disabledNow),
                onChange: onInput,
                onPointerDown,
                onKeyUp: finish,
                onBlur: finish,
              }),
              h('output', { htmlFor: id, className: 'dsh-gg-value', ref: outputRef }, valueText));
          };
          const sliderRow = (id, labelKey, min, max, value, valueText, field, commit, disabledNow) => h(SliderControl, {
            key: id, id, labelKey, min, max, value, valueText, field, commit, disabledNow,
          });
          const profileSlider = (field, id, labelKey, min, max, value, valueText) => sliderRow(
            id, labelKey, min, max, value, valueText, field,
            (next) => {
              if (field === 'blur' || field === 'dim') backdrop.setAdjustment(field, next);
              else backdrop.setProfileSetting(field, next);
            },
            busy,
          );

          const toggleRow = (field, labelKey, checked, onToggle) => h('div', {
            className: 'dsh-gg-switch-row',
            'data-setting': field,
          },
          h('span', { className: 'dsh-gg-switch-label' }, t(labelKey)),
          h('button', {
            type: 'button',
            className: 'dsh-gg-toggle',
            role: 'switch',
            'aria-checked': checked ? 'true' : 'false',
            'aria-label': t(labelKey),
            disabled: busy,
            onClick: () => {
              if (!busy) onToggle(!checked);
            },
          }, h('span', { className: 'dsh-gg-toggle-knob', 'aria-hidden': 'true' })));

          // Reusable glass listbox for enum settings. It follows the accent /
          // chime keyboard model while leaving each caller's persistence
          // handler, option order and displayed COPY untouched.
          // One shared glass listbox powers Accent, Completion Cue, Chime Sound
          // and Bar Style. All open/close, ARIA, keyboard, typeahead, outside
          // dismissal and focus restoration live here; callers supply only
          // their option/action rows and persistence callback.
          const GlassSelect = (props) => {
            const {
              controlKey, controlId, modifier, setting, rowClass, labelKey, labelClass,
              valueLabel, entries, disabled, onChoose, open, setOpen, triggerPrefix,
              footer, after, menuPalette,
            } = props;
            const wrapRef = React.useRef(null);
            const triggerRef = React.useRef(null);
            const typeRef = React.useRef({ buffer: '', at: 0 });
            const navigable = entries.filter((entry) => entry.kind !== 'divider');
            const selectedIndex = Math.max(0, navigable.findIndex((entry) => entry.selected));
            const [active, setActive] = React.useState(selectedIndex);
            const selectedEntry = navigable[selectedIndex] || navigable[0];
            const activeEntry = navigable[active] || selectedEntry;
            const labelId = `${controlId}-label`;
            const valueId = `${controlId}-value`;
            const menuId = `${controlId}-menu`;
            const entryId = (entry) => entry.id || `${controlId}-${entry.kind}-${entry.key}`;
            React.useEffect(() => {
              if (!open || typeof document === 'undefined') return undefined;
              const closeOutside = (event) => {
                const wrap = wrapRef.current;
                if (wrap && event && event.target && !wrap.contains(event.target)) setOpen(false);
              };
              document.addEventListener('pointerdown', closeOutside, true);
              return () => { document.removeEventListener('pointerdown', closeOutside, true); };
            }, [open]);
            React.useEffect(() => {
              if (disabled && open) setOpen(false);
            }, [disabled, open]);
            const closeMenu = (restoreFocus) => {
              setOpen(false);
              if (restoreFocus) {
                try { if (triggerRef.current) triggerRef.current.focus(); } catch (_) {}
              }
            };
            const openMenu = (index) => {
              if (disabled) return;
              const count = navigable.length;
              if (!count) return;
              const chosen = typeof index === 'number' ? Math.max(0, Math.min(count - 1, index)) : selectedIndex;
              setActive(chosen);
              typeRef.current = { buffer: '', at: 0 };
              setOpen(true);
            };
            const chooseEntry = (entry) => {
              if (!entry || disabled || entry.disabled) return;
              onChoose(entry);
              closeMenu(true);
            };
            const onKeyDown = (event, isTrigger) => {
              if (!event || disabled) return;
              const key = event.key;
              const count = navigable.length;
              if (!count) return;
              if (!open) {
                if (isTrigger && (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ' || key === 'Home' || key === 'End')) {
                  event.preventDefault();
                  if (key === 'Home') openMenu(0);
                  else if (key === 'End') openMenu(count - 1);
                  else openMenu(selectedIndex);
                }
                return;
              }
              if (key === 'ArrowDown') {
                event.preventDefault();
                setActive((index) => (Math.min(index, count - 1) + 1) % count);
                return;
              }
              if (key === 'ArrowUp') {
                event.preventDefault();
                setActive((index) => (Math.min(index, count - 1) - 1 + count) % count);
                return;
              }
              if (key === 'Home') { event.preventDefault(); setActive(0); return; }
              if (key === 'End') { event.preventDefault(); setActive(count - 1); return; }
              if (key === 'Escape') {
                event.preventDefault();
                if (typeof event.stopPropagation === 'function') event.stopPropagation();
                closeMenu(true);
                return;
              }
              if (key === 'Tab') { setOpen(false); return; }
              if (key === 'Enter' || key === ' ') {
                if (isTrigger) {
                  event.preventDefault();
                  chooseEntry(activeEntry);
                }
                return;
              }
              if (isTrigger && key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
                const now = Date.now();
                const typed = typeRef.current;
                typed.buffer = (now - typed.at > 600 ? key : typed.buffer + key).toLowerCase();
                typed.at = now;
                const match = navigable.findIndex((entry, index) => index > active
                  && String(entry.label || '').toLowerCase().startsWith(typed.buffer));
                if (match >= 0) { event.preventDefault(); setActive(match); }
              }
            };
            const menu = open
              ? h('div', {
                className: `dsh-gg-select-menu dsh-gg-select-menu--${modifier}`,
                id: menuId,
                role: 'listbox',
                'aria-labelledby': labelId,
                'data-palette': menuPalette,
              }, entries.map((entry) => {
                if (entry.kind === 'divider') {
                  return h('div', { key: entry.key, className: 'dsh-gg-select-divider', role: 'separator' });
                }
                const navIndex = navigable.indexOf(entry);
                const activeNow = activeEntry && activeEntry.key === entry.key;
                const common = {
                  key: entry.key,
                  id: entryId(entry),
                  type: 'button',
                  tabIndex: -1,
                  'data-active': activeNow ? 'true' : 'false',
                  disabled: Boolean(entry.disabled),
                  onMouseEnter: () => setActive(navIndex),
                  onMouseDown: (event) => { try { event.preventDefault(); } catch (_) {} },
                  onClick: () => { chooseEntry(entry); },
                  onKeyDown: (event) => { onKeyDown(event, false); },
                };
                if (entry.kind === 'action') {
                  const children = [h('span', { key: 'label', className: 'dsh-gg-select-action-label' }, entry.label)];
                  if (entry.hint) children.push(h('span', { key: 'hint', className: 'dsh-gg-select-action-hint' }, entry.hint));
                  return h('button', {
                    ...common,
                    className: `dsh-gg-select-action dsh-gg-select-action--${modifier}`,
                    'data-action': entry.action,
                  }, ...children);
                }
                const children = [];
                if (entry.prefix) children.push(entry.prefix);
                children.push(h('span', { key: 'name', className: 'dsh-gg-select-option-name' }, entry.label));
                if (entry.note) {
                  children.push(h('span', {
                    key: 'note',
                    className: 'dsh-gg-select-option-note' + (entry.noteClass ? ` ${entry.noteClass}` : ''),
                  }, entry.note));
                }
                if (entry.selected) children.push(h('span', { key: 'check', className: 'dsh-gg-select-check', 'aria-hidden': 'true' }, '✓'));
                return h('button', {
                  ...common,
                  className: `dsh-gg-select-option dsh-gg-select-option--${modifier}`,
                  role: 'option',
                  style: entry.style,
                  'data-value': entry.value,
                  'aria-selected': entry.selected ? 'true' : 'false',
                }, ...children);
              }))
              : null;
            return h('div', {
              className: rowClass,
              'data-setting': setting,
              'data-control': controlKey,
            },
            h('span', { className: labelClass || 'dsh-gg-select-label', id: labelId }, labelKey),
            h('div', { className: 'dsh-gg-select-picker', ref: wrapRef },
              h('button', {
                type: 'button',
                ref: triggerRef,
                className: `dsh-gg-select-trigger dsh-gg-select-trigger--${modifier}`,
                id: `${controlId}-trigger`,
                disabled: Boolean(disabled),
                'aria-haspopup': 'listbox',
                'aria-expanded': open ? 'true' : 'false',
                'aria-controls': open ? menuId : undefined,
                'aria-labelledby': `${labelId} ${valueId}`,
                'aria-activedescendant': open && activeEntry ? entryId(activeEntry) : undefined,
                'aria-autocomplete': 'none',
                onClick: () => {
                  if (disabled) return;
                  if (open) closeMenu(true);
                  else openMenu(selectedIndex);
                },
                onKeyDown: (event) => { onKeyDown(event, true); },
              },
              triggerPrefix || null,
              h('span', { className: 'dsh-gg-select-value', id: valueId }, valueLabel),
              h('span', { className: 'dsh-gg-select-caret', 'aria-hidden': 'true' })),
              menu,
              footer || null),
            after || null);
          };

          const rangeScale = (lowKey, highKey) => h('div', { className: 'dsh-gg-range-scale' },
            h('span', { className: 'dsh-gg-range-end' }, t(lowKey)),
            h('span', { className: 'dsh-gg-range-end' }, t(highKey)));

          const segmentButton = (setting, id, labelKey, pressed, onSelect) => h('button', {
            key: id,
            type: 'button',
            className: 'dsh-gg-segment-btn',
            'data-setting': setting,
            'data-value': id,
            'aria-pressed': pressed ? 'true' : 'false',
            disabled: busy,
            onClick: () => {
              if (!busy) onSelect(id);
            },
          }, t(labelKey));

          const disclosure = (id, titleKey, children, hintText) => h('details', {
            className: 'dsh-gg-disclosure',
            'data-disclosure': id,
          },
          h('summary', { className: 'dsh-gg-disclosure-summary' },
            h('span', { className: 'dsh-gg-disclosure-title' }, t(titleKey)),
            hintText ? h('span', { className: 'dsh-gg-acc-hint' }, hintText) : null,
            h('span', { className: 'dsh-gg-chevron', 'aria-hidden': 'true' }),
          ),
          h('div', { className: 'dsh-gg-disclosure-body' }, ...children));

          const cueOptions = [
            ['off', 'cues.off'],
            ['pulse', 'cues.pulse'],
            ['chime', 'cues.chime'],
            ['both', 'cues.both'],
          ];
          const chimeSelected = profile.completionCue === 'chime' || profile.completionCue === 'both';
          const densityIds = ['clear', 'standard', 'frosted'];
          const accentKeys = {
            ruby: 'accent.ruby',
            carnelian: 'accent.carnelian',
            amber: 'accent.amber',
            citrine: 'accent.citrine',
            peridot: 'accent.peridot',
            emerald: 'accent.emerald',
            turquoise: 'accent.turquoise',
            aquamarine: 'accent.aquamarine',
            sapphire: 'accent.sapphire',
            tanzanite: 'accent.tanzanite',
            amethyst: 'accent.amethyst',
            tourmaline: 'accent.tourmaline',
            quartz: 'accent.quartz',
            custom: 'accent.custom',
          };
          const accentColors = (id) => {
            // Swatches mirror exactly what the root handoff emits for this
            // resolved palette, including polarity tuning and Custom's hex.
            return resolveAccent(id, active, bg.customAccentHex).colors;
          };
          const customAccentColors = accentColors('custom');
          const swatchStyle = (colors) => ({
            '--dsh-gg-swatch-1': colors[0],
            '--dsh-gg-swatch-2': colors[1],
            '--dsh-gg-swatch-3': colors[2],
          });
          const densityKeys = {
            clear: 'density.clear',
            standard: 'density.standard',
            frosted: 'density.frosted',
            custom: 'density.custom',
          };

          const densitySegment = h('div', { className: 'dsh-gg-segment-row', 'data-setting': 'glassDensity' },
            h('span', { className: 'dsh-gg-control-label dsh-gg-slider-label' }, t('density.label')),
            h('div', {
              className: 'dsh-gg-segment',
              role: 'group',
              'aria-label': t('density.label'),
            },
            densityIds.map((id) => segmentButton(
              'glassDensity',
              id,
              densityKeys[id],
              profile.glassDensity === id,
              (selected) => { backdrop.setGlassDensity(selected); },
            )),
            profile.glassDensity === 'custom'
              ? segmentButton('glassDensity', 'custom', densityKeys.custom, true, () => {})
              : null));

          const accentDropdown = h(GlassSelect, {
            controlKey: 'accent',
            controlId: accentListId,
            modifier: 'accent',
            rowClass: 'dsh-gg-segment-row dsh-gg-accent-row',
            labelClass: 'dsh-gg-select-label dsh-gg-control-label dsh-gg-slider-label',
            setting: 'accentPreset',
            labelKey: t('accent.label'),
            valueLabel: t(accentKeys[selectedAccent]),
            menuPalette: active,
            entries: ACCENT_PRESET_IDS.map((id) => {
              const colors = accentColors(id);
              return {
                kind: 'option', key: id, value: id, label: t(accentKeys[id]),
                note: t(`accent.note.${id}`), noteClass: 'dsh-gg-accent-option-note',
                selected: selectedAccent === id, style: swatchStyle(colors),
                prefix: h('span', { key: 'swatch', className: 'dsh-gg-accent-swatch', 'aria-hidden': 'true' }),
              };
            }),
            disabled: busy,
            onChoose: (entry) => { backdrop.setAccentPreset(entry.value); },
            open: openMenu === 'accent',
            setOpen: (next) => setOpenMenu((current) => (next ? 'accent' : (current === 'accent' ? null : current))),
            triggerPrefix: h('span', {
              className: 'dsh-gg-accent-swatch',
              style: swatchStyle(accentColors(selectedAccent)),
              'aria-hidden': 'true',
            }),
            after: selectedAccent === 'custom'
              ? h('div', {
                className: 'dsh-gg-accent-custom dsh-gg-accent-custom-row',
                'data-setting': 'customAccentHex',
              },
              h('input', {
                type: 'color',
                className: 'dsh-gg-accent-color',
                ref: colorInputRef,
                value: bg.customAccentHex.toLowerCase(),
                style: {
                  backgroundColor: customAccentColors[1],
                  '--dsh-gg-swatch-1': customAccentColors[0],
                  '--dsh-gg-swatch-2': customAccentColors[1],
                  '--dsh-gg-swatch-3': customAccentColors[2],
                },
                'aria-label': t('accent.customPickerLabel'),
                title: t('accent.customPickerLabel'),
                disabled: busy,
                readOnly: true,
              }),
              h('input', {
                type: 'text',
                className: 'dsh-gg-accent-hex',
                id: accentHexInputId,
                ref: hexInputRef,
                defaultValue: bg.customAccentHex,
                placeholder: '#RRGGBB',
                'aria-label': t('accent.customHexLabel'),
                'aria-invalid': hexError ? 'true' : 'false',
                'aria-describedby': hexError ? accentHexErrorId : undefined,
                autoComplete: 'off',
                autoCapitalize: 'off',
                spellCheck: false,
                maxLength: 16,
                disabled: busy,
                onChange: handleCustomHexChange,
                onKeyDown: handleCustomHexKeyDown,
                onBlur: handleCustomHexBlur,
              }),
              hexError
                ? h('span', {
                  className: 'dsh-gg-accent-hex-error dsh-gg-accent-error',
                  id: accentHexErrorId,
                  role: 'alert',
                }, t('accent.customError'))
                : null)
              : null,
          });

          const tintSegment = h('div', {
            className: 'dsh-gg-segment-row',
            'data-setting': 'tintCast',
          },
          h('span', { className: 'dsh-gg-control-label dsh-gg-slider-label' }, t('tuning.tintCast')),
          h('div', {
            className: 'dsh-gg-segment',
            role: 'group',
            'aria-label': t('tuning.tintCast'),
          }, TINT_CAST_IDS.map((id) => segmentButton(
            'tintCast',
            id,
            `tint.${id}`,
            profile.tintCast === id,
            (selected) => { backdrop.setProfileSetting('tintCast', selected); },
          ))));

          const tuningBody = [
            h('div', { className: 'dsh-gg-controls' },
              densitySegment,
              tintSegment,
              profileSlider(
                'surfaceOpacity', surfaceOpacityId, 'tuning.surfaceOpacity', 0, 100,
                profile.surfaceOpacity, `${profile.surfaceOpacity}%`,
              ),
              profileSlider(
                'vignette', vignetteId, 'tuning.vignette', 0, 60,
                profile.vignette, `${profile.vignette}%`,
              ),
              h('div', { className: 'dsh-gg-controls-divider', 'aria-hidden': 'true' }),
              toggleRow(
                'unifiedCommandIsland',
                'cards.unifiedCommandIsland',
                profile.unifiedCommandIsland,
                (next) => { backdrop.setProfileSetting('unifiedCommandIsland', next); },
              ),
              toggleRow(
                'readingProtection',
                'cards.readingProtection',
                profile.readingProtection,
                (next) => { backdrop.setProfileSetting('readingProtection', next); },
              ),
            ),
          ];

          const progressBody = [
            h('div', { className: 'dsh-gg-controls' },
              h(GlassSelect, {
                key: 'barStyle',
                controlKey: 'barStyle',
                controlId: barStyleId,
                modifier: 'bar-style',
                rowClass: 'dsh-gg-select-row dsh-gg-select-row--bar-style',
                setting: 'barStyle',
                labelKey: t('progress.barStyle'),
                value: BAR_STYLE_IDS.includes(profile.barStyle) ? profile.barStyle : 'cut-prism',
                valueLabel: t(`barStyle.${BAR_STYLE_IDS.includes(profile.barStyle) ? profile.barStyle : 'cut-prism'}`),
                entries: BAR_STYLE_IDS.map((id) => ({
                  kind: 'option', key: id, value: id, label: t(`barStyle.${id}`),
                  selected: (BAR_STYLE_IDS.includes(profile.barStyle) ? profile.barStyle : 'cut-prism') === id,
                })),
                disabled: busy,
                onChoose: (entry) => { if (!busy) backdrop.setProfileSetting('barStyle', entry.value); },
                open: openMenu === 'barStyle',
                setOpen: (next) => setOpenMenu((current) => (next ? 'barStyle' : (current === 'barStyle' ? null : current))),
              }),
              h('div', { className: 'dsh-gg-flow-speed' },
                profileSlider(
                  'flowSpeed', flowSpeedId, 'progress.flowSpeed', 0, 100,
                  profile.flowSpeed, flowDurationText,
                ),
                rangeScale('progress.flowSlow', 'progress.flowBrisk')),
              toggleRow(
                'heroGlow',
                'progress.heroGlow',
                profile.heroGlow,
                (next) => { backdrop.setProfileSetting('heroGlow', next); },
              ),
            ),
          ];

          const chimeHasCustom = bg.hasCustom === true;
          const chimeCustomName = chimeHasCustom && bg.customChimeName
            ? bg.customChimeName.slice(0, 40)
            : t('cues.chimeCustomFallback');
          const chimeStoredPreference = CHIME_SOUND_IDS.includes(bg.chimeSound) ? bg.chimeSound : PRIMARY_CHIME_SOUND;
          const chimeEffective = chimeStoredPreference === 'custom' && (!chimeHasCustom || bg.customChimeUnavailable === true)
            ? PRIMARY_CHIME_SOUND
            : chimeStoredPreference;
          const chimeNovaLabel = t('cues.chimeNova');
          const chimePulseLabel = t('cues.chimePulse');
          const chimeDisplayName = chimeEffective === 'custom'
            ? chimeCustomName
            : (chimeEffective === 'pulse-courier'
              ? chimePulseLabel
              : (chimeEffective === 'muted-chime' ? t('cues.chimeMuted') : chimeNovaLabel));

          const completionValue = cueOptions.some(([value]) => value === profile.completionCue) ? profile.completionCue : 'both';
          const completionLabelKey = (cueOptions.find(([value]) => value === completionValue) || ['both', 'cues.both'])[1];
          const chimeEntries = [
            { kind: 'option', key: 'pulse-courier', value: 'pulse-courier', label: chimePulseLabel, selected: chimeEffective === 'pulse-courier' },
            { kind: 'option', key: 'nova-blip', value: 'nova-blip', label: chimeNovaLabel, selected: chimeEffective === 'nova-blip' },
          ];
          if (chimeHasCustom && bg.customChimeUnavailable !== true) {
            chimeEntries.push({ kind: 'option', key: 'custom', value: 'custom', label: chimeCustomName, selected: chimeEffective === 'custom' });
          }
          chimeEntries.push({ kind: 'divider', key: 'divider' });
          chimeEntries.push({ kind: 'action', key: 'choose', action: 'choose', label: t('cues.chimeChoose'), hint: t('cues.chimeHint') });
          if (chimeHasCustom) {
            chimeEntries.push({ kind: 'action', key: 'remove', action: 'remove', label: t('cues.chimeRemove') });
          }
          const chooseChimeEntry = (entry) => {
            if (entry.kind === 'action' && entry.action === 'choose') {
              try { if (chimeInputRef.current) chimeInputRef.current.click(); } catch (_) {}
              return;
            }
            if (entry.kind === 'action' && entry.action === 'remove') {
              if (chimeHasCustom) void backdrop.resetChime();
              return;
            }
            if (entry.kind === 'option' && entry.value === 'custom') {
              backdrop.setChimeSound('custom');
            } else if (entry.kind === 'option' && BUILTIN_CHIME_IDS.includes(entry.value)) {
              backdrop.setChimeSound(entry.value);
            }
          };
          const chimeTriggerIcon = h('svg', {
            className: 'dsh-gg-chime-icon', viewBox: '0 0 16 16', width: 14, height: 14,
            fill: 'none', stroke: 'currentColor', strokeWidth: 1.4,
            strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
          },
          h('path', { d: 'M2.5 6h2.2L8 3.4v9.2L4.7 10H2.5z' }),
          h('path', { d: 'M10.5 5.6a3.5 3.5 0 0 1 0 4.8' }),
          h('path', { d: 'M12.4 3.8a6 6 0 0 1 0 8.4' }));
          const testCueButton = h('button', {
            type: 'button',
            className: 'dsh-gg-test-cue dsh-gg-chime-test',
            disabled: !enabled || profile.completionCue === 'off',
            onClick: () => { backdrop.testCue(); },
          }, t('cues.test'));
          const cuesBody = [
            h('div', { className: 'dsh-gg-controls' },
              h(GlassSelect, {
                key: 'completionCue',
                controlKey: 'completionCue',
                controlId: completionCueId,
                modifier: 'completion-cue',
                rowClass: 'dsh-gg-select-row dsh-gg-select-row--completion-cue',
                setting: 'completionCue',
                labelKey: t('cues.completion'),
                valueLabel: t(completionLabelKey),
                entries: cueOptions.map(([value, key]) => ({
                  kind: 'option', key: value, value, label: t(key), selected: completionValue === value,
                })),
                disabled: busy,
                onChoose: (entry) => { if (!busy) backdrop.setProfileSetting('completionCue', entry.value); },
                open: openMenu === 'completionCue',
                setOpen: (next) => setOpenMenu((current) => (next ? 'completionCue' : (current === 'completionCue' ? null : current))),
              }),
              chimeSelected
                ? h(GlassSelect, {
                  key: 'chimeSound',
                  controlKey: 'chimeSound',
                  controlId: chimeListId,
                  modifier: 'chime-sound',
                  rowClass: 'dsh-gg-chime-row',
                  labelClass: 'dsh-gg-select-label dsh-gg-chime-label',
                  setting: 'chimeSound',
                  labelKey: t('cues.chimeSound'),
                  valueLabel: chimeDisplayName,
                  entries: chimeEntries,
                  disabled: Boolean(bg.chimeBusy),
                  onChoose: chooseChimeEntry,
                  open: openMenu === 'chimeSound',
                  setOpen: (next) => setOpenMenu((current) => (next ? 'chimeSound' : (current === 'chimeSound' ? null : current))),
                  triggerPrefix: chimeTriggerIcon,
                  footer: h('input', {
                    type: 'file',
                    className: 'dsh-gg-file',
                    accept: CHIME_MIME_TYPES.join(','),
                    ref: chimeInputRef,
                    tabIndex: -1,
                    disabled: Boolean(bg.chimeBusy),
                    onChange: handleChimeFileChange,
                  }),
                  after: testCueButton,
                })
                : h('div', { className: 'dsh-gg-chime-row dsh-gg-chime-row--test-only' }, testCueButton),
              chimeSelected && bg.chimeError
                ? h('p', { className: 'dsh-gg-chime-error dsh-gg-backdrop-error', role: 'alert' }, t(bg.chimeError))
                : null,
              chimeSelected
                ? profileSlider(
                  'chimeVolume', chimeVolumeId, 'cues.chimeVolume', 10, 100,
                  profile.chimeVolume, `${profile.chimeVolume}%`,
                )
                : null,
              profileSlider(
                'minRunDuration', minRunDurationId, 'cues.minDuration', 0, 60,
                profile.minRunDuration, `${profile.minRunDuration}s`,
              ),
            ),
          ];

          return h('div', { className: 'dsh-gg-row' },
            h('section', {
              className: openMenu !== null ? 'dsh-gg-card dsh-gg-accent-open' : 'dsh-gg-card',
              'data-get-glassed-card': 'active',
              'aria-labelledby': 'dsh-get-glassed-title',
            },
            h('div', { className: 'dsh-gg-head' },
              h('div', { className: 'dsh-gg-heading' },
                h('span', { className: 'dsh-gg-mark', 'aria-hidden': 'true' }),
                h('div', { className: 'dsh-gg-heading-copy' },
                  h('h3', { className: 'dsh-gg-title', id: 'dsh-get-glassed-title' }, t('title')),
                  h('span', { className: 'dsh-gg-version' }, `v${GET_GLASSED_VERSION}`),
                ),
              ),
              h('div', { className: 'dsh-gg-actions' },
                toggleRow(
                  'enabled',
                  'enable.label',
                  enabled,
                  (next) => { backdrop.setEnabled(next); },
                ),
              ),
            ),
            h('div', { className: 'dsh-gg-palettes', role: 'group', 'aria-label': t('palette') },
              option('dark', 'dark', 'dark.name'),
              option('light', 'light', 'light.name'),
            ),
            h('div', { className: 'dsh-gg-controls dsh-gg-appearance-controls' },
              accentDropdown,
            ),
            bg.appearanceError
              ? h('p', {
                className: 'dsh-gg-backdrop-error dsh-gg-appearance-error',
                role: 'alert',
              }, t(bg.appearanceError))
              : null,
            disclosure('background', 'background.title', [
            h('section', {
              className: 'dsh-gg-backdrop dsh-gg-backdrop-accordion',
              'aria-label': t('background.title'),
              'aria-busy': busy ? 'true' : 'false',
            },
            h('div', { className: 'dsh-gg-backdrop-head dsh-gg-backdrop-banner' },
              bg.active && bg.displayUrl
                ? h('div', { className: 'dsh-gg-backdrop-preview' },
                  h('img', {
                    src: bg.displayUrl,
                    alt: '',
                    referrerPolicy: 'no-referrer',
                    decoding: 'async',
                    draggable: false,
                  }))
                : null,
              h('button', {
                type: 'button',
                className: 'dsh-gg-reset dsh-gg-backdrop-reset',
                disabled: resetDisabled,
                onClick: () => { if (!busy) void backdrop.reset(); },
              }, t('background.reset')),
            ),
            h('div', { className: 'dsh-gg-backdrop-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-gg-choose',
                disabled: busy,
                onClick: () => {
                  if (!busy && fileInputRef.current) fileInputRef.current.click();
                },
              }, t('background.choose')),
              h('input', {
                type: 'file',
                className: 'dsh-gg-file',
                accept: BACKDROP_MIME_TYPES.join(','),
                ref: fileInputRef,
                disabled: busy,
                tabIndex: -1,
                onChange: handleFileChange,
              }),
              h('span', { className: 'dsh-gg-choose-hint' }, t('background.chooseHint')),
            ),
            h('form', {
              className: 'dsh-gg-url-form',
              noValidate: true,
              onSubmit: handleUrlSubmit,
            },
            h('input', {
              type: 'url',
              className: 'dsh-gg-url-input',
              value: urlDraft,
              placeholder: t('background.urlPlaceholder'),
              'aria-label': t('background.urlLabel'),
              autoComplete: 'off',
              spellCheck: false,
              inputMode: 'url',
              disabled: busy,
              onChange: (event) => { setUrlDraft(event.target.value); },
            }),
            h('button', {
              type: 'submit',
              className: 'dsh-gg-url-apply',
              disabled: busy,
            }, t('background.apply'))),
            hintText
              ? h('p', {
                className: 'dsh-gg-backdrop-hint',
                role: 'status',
                'aria-live': 'polite',
              }, hintText)
              : null,
            bg.error
              ? h('p', { className: 'dsh-gg-backdrop-error', role: 'alert' }, t(bg.error))
              : null,
            bg.kind === 'url' && bg.url && (bg.error || !bg.active)
              ? h('div', { className: 'dsh-gg-backdrop-recovery' },
                h('button', {
                  type: 'button', className: 'dsh-gg-url-apply dsh-gg-url-retry', disabled: busy,
                  onClick: () => { if (!busy) void backdrop.applyUrl(bg.url); },
                }, t('background.retry')),
                h('button', {
                  type: 'button', className: 'dsh-gg-reset dsh-gg-url-clear', disabled: busy,
                  onClick: () => { if (!busy) void backdrop.reset(); },
                }, t('background.clear')))
              : null,
            h('div', { className: 'dsh-gg-controls' },
              sliderRow(
                blurId, 'background.blur', BACKDROP_BLUR_RANGE.min, BACKDROP_BLUR_RANGE.max,
                bg.blur, blurText, 'blur', (next) => { backdrop.setAdjustment('blur', next); }, busy,
              ),
              sliderRow(
                dimId, 'background.dim', BACKDROP_DIM_RANGE.min, BACKDROP_DIM_RANGE.max,
                bg.dim, dimText, 'dim', (next) => { backdrop.setAdjustment('dim', next); }, busy,
              ),
            ),
            ),
            ], bg.active ? t('background.active') : t('background.none')),
            disclosure('tuning', 'section.tuning', tuningBody),
            disclosure('progress', 'section.progress', progressBody),
            disclosure('cues', 'section.cues', cuesBody),
            h('div', { className: 'dsh-gg-footer' },
              h('button', {
                type: 'button',
                className: 'dsh-gg-reset-appearance',
                disabled: busy,
                onClick: () => { if (!busy) backdrop.resetAppearance(); },
              }, t('appearance.reset')),
            ),
          ));
        }

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'get-glassed-overlay',
          order: 0,
        }, GlassOverlay));

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'get-glassed',
          order: 9,
        }, PaletteCard));

      },
      GET_GLASSED_VERSION,
      // Internal, non-enumerable-style test hooks (no UI, no host injection).
      __test: {
        SCHEMA, PROFILE_DEFAULTS, NUMERIC_PROFILE_RANGES, GLASS_DENSITY_PRESETS, WALLPAPER_TOKENS, wallpaperTokensForTint,
        makeDefaultBackdropSettings, sanitizeProfile, sanitizeBackdropSettings,
        serializeProfile, readBackdropSettings, writeBackdropSettings, resetAppearanceSettings,
        normalizeHexColor, customHexEditorReset, customHexInputState, validateBackdropUrl, preserveCorruptBackdrop,
        persistChimeReplacement, persistChimeRemoval,
        readStoredChime, writeStoredChime, deleteStoredChime,
        createBackdropController, createCueEngine, readHeroState, installComposerIsolation,
        validateChimeFile, CHIME_ERROR, CHIME_MAX_BYTES, CHIME_MIME_TYPES,
        CHIME_DB_NAME, CHIME_DB_STORE, CHIME_DB_KEY, CHIME_MAX_PLAY_SECONDS,
        EMBEDDED_CHIME_BASE64, CHIME_SOUND_IDS, BUILTIN_CHIME_IDS, PRIMARY_CHIME_SOUND,
      },
    };
  },
});
