# Get Glassed!

**A calm, tactile glass theme for DeepSeek Harness.**

Get Glassed! adds smoked graphite Dark mode, brushed-silver Light mode, gemstone accents, wallpapers, animated progress bars and optional completion cues to DeepSeek Harness. It runs as a local plugin and never edits the harness itself.

**Current version:** v2.2.2

## Core features

### Appearance
- **Dark, Light and System** modes that follow the native theme setting.
- **13 gemstone accents + Custom** with live color preview.
- **Neutral or Cool tint cast** — pure neutral greys or subtle blue-slate glass.
- **Clear, Standard and Frosted** glass densities, plus manual fine-tuning.
- Cohesive S2/S3 glass across Settings, cards, menus, dropdowns, tabs, the inspector, timeline and reports.
- One clear active-control style: neutral/cool glass with a single continuous `1px` accent rim.
- Neutral prompt bubbles, clean column alignment, and automatic native-matched bottom spacing above the Command Island.

### Background Image
- Choose a local image or an HTTPS URL.
- Optional one-shot **canvas blur** from 0–32px — no live CSS blur filters.
- **Dim** from 0–100% controls how strongly the wallpaper is suppressed; default **40%**.
- Local images stay on-device in IndexedDB.

### Progress Bars
Five optical styles, all driven by the same native progress percentage:

1. **Cut Prism** — machined crystal facets and a refined completion glint.
2. **Optical Scanner** — photon tip and a travelling light packet.
3. **Edge-Lit** — illuminated bevels, breathing rim and a leading flare.
4. **Arc Surge** — high-voltage arcs, micro-sparks and twin idle tracers.
5. **Velocity Stream** — seamless racing chevrons and a comet flare.

Progress controls:
- **Bar Animation Mode:** All States (Subtle) · Active Only · Off.
- **Motion Speed:** 0–100, from Slow to Brisk.
- **Hero Bar Glow:** static gemstone halo on active hero/dock bars.
- **100% Completion Sweep:** one-shot specular finish at 100%.

Completed, paused and error bars visibly settle down. Mini task bars stay still, and animation only runs while visible, allowed by your motion preferences, and using compositor-friendly `transform`/`opacity`.

### Run Cues
- **Completion Cue:** Off · Light Pulse · Muted Chime · Both. Default: **Both**.
- **Chime Sound:** **Pulse** (default) · **Nova** · your custom sound.
- **Custom audio:** MP3, WAV, OGG or WebM up to 2 MB, stored locally in IndexedDB and played through the same volume-controlled chime pipeline.
- **Chime Volume:** 10–100%.
- **Minimum Run Duration:** 0–60 seconds, default 10s.
- **Test Cue:** previews the selected sound and cue.

### Glass Tuning
- Glass Density
- Glass Tint Cast
- Surface Opacity
- Edge Vignette
- Reading Protection
- Light Silver Tone (Light mode only)
- Accent picker at the top of the card
- One unified profile shared by Dark and Light

New installs start with **Sapphire**, **Standard** glass, **Neutral** tint and **Cut Prism** bars.

## Performance and privacy
- **Zero CSS `filter` declarations** and **zero positive `backdrop-filter` blurs**.
- Motion uses only `transform` and `opacity`; static effects are not animated.
- Bars pause when hidden, blurred, offscreen, disabled or when reduced motion is requested.
- No telemetry, network accounts or cloud storage. Settings use local storage; images and custom audio use on-device IndexedDB.
- Clean disable/teardown removes injected controls, classes, observers and temporary attributes.

## Install
1. In DeepSeek Harness **0.3.0-rc.4**, add this folder as a local bundle/plugin.
2. Enable **Get Glassed!**.
3. Open **Settings → General → Get Glassed!** to customize it.

Built for DSH Desktop `0.3.0-rc.4`. Because the theme styles host internals, a future harness update may require updating `src/host-selectors.cjs`.

## Project layout

| Path | Purpose |
|---|---|
| `src/runtime.js` | Settings UI, theme application, wallpaper, cues and lifecycle |
| `src/schema.cjs` | Version, defaults, controls and persisted fields |
| `src/get-glassed.css` | Glass, layout polish, progress effects and motion |
| `src/host-selectors.cjs` | Centralized mapping for host CSS-module classes |
| `src/palettes.cjs` | Dark/Light material palettes |
| `assets/chimes/` | Original Pulse and Nova WAV files |
| `scripts/build.cjs` | Builds the self-contained `client.js` |
| `tests/run.cjs` | Regression, migration and guardrail checks |
| `CHANGELOG.md` | Detailed release history |

## Development
```powershell
node .\scripts\build.cjs
npm test
```

The suite currently runs **35 checks**, including embedded chime byte/SHA verification and compositor-only motion guardrails.

## License

[MIT](LICENSE) © 2026 Slopzilla
