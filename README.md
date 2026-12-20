# Get Glassed!

**A calm, tactile glass theme for DeepSeek Harness.**

It gives the app polished glass surfaces, rich gemstone colors, subtle motion and a few delightful finishing touches — without changing how DeepSeek Harness works.

**Version 2.2.2** · **MIT License** · Built for DeepSeek Harness Desktop `0.3.0-rc.4`

**[Try the live Progress Lab →](https://slopzilla.github.io/Get-Glassed/)**  
An interactive browser demo of all five progress-bar styles. Switch colors, change the speed or pause the motion.

## Gallery

<table>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/v2/dark-home.webp" alt="Get Glassed! Dark mode home screen"><br><sub><b>Dark mode</b> &middot; Home</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/v2/light-home.webp" alt="Get Glassed! Light mode home screen"><br><sub><b>Light mode</b> &middot; Home</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/v2/dark-settings.webp" alt="Get Glassed! Dark mode Settings"><br><sub><b>Dark mode</b> &middot; Settings</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/v2/light-settings.webp" alt="Get Glassed! Light mode Settings"><br><sub><b>Light mode</b> &middot; Settings</sub></td>
</tr>
</table>

<p>
<img src="docs/screenshots/v2/unified-message-block.webp" alt="Get Glassed! unified message block showing the Workspace setup task, Ruby progress bar at 100 percent and generic Default Model High selector">
<br><sub><b>Unified message block</b> &middot; Workspace setup with the Ruby progress bar.</sub>
</p>

## Core features

### Two looks, one theme

- **Dark mode** — smoked graphite glass with bright metallic edges and rich, low-glare color.
- **Light mode** — brushed-silver glass over softer grey tones, designed to stay comfortable to read.
- **System mode** — follows the same Dark or Light choice as DeepSeek Harness.
- Your appearance settings are shared across both looks, so you only need to set things up once.

### Make it yours

- **14 accent choices** — 13 gemstone colors plus a custom color picker.
- **Three glass densities** — Clear, Standard and Frosted, with fine controls when you want them.
- **Two tint styles** — Neutral for pure greys, or Cool for a subtle blue-slate feel.
- Fine-tune **surface opacity, wallpaper blur and dimming, vignette, rim brightness, reading protection** and the Light-mode silver tone.
- Every setting lives in one compact **Get Glassed!** card under Settings → General.

### Background images

- Use a local image or a secure web link.
- Blur and dim the image so foreground text stays easy to read.
- Local images are prepared on your device and stored there. Nothing is uploaded.

### Progress bars with personality

Choose one of five optical styles:

| Style | What it looks like |
|---|---|
| **Cut Prism** | Crystal-like light sweeps across the bar, with a quiet glint when finished. |
| **Optical Scanner** | A bright scanning point leads the bar while a soft pulse travels behind it. |
| **Edge-Lit** | The top edge glows, breathes gently and carries a warm flare toward the finish. |
| **Arc Surge** | Jagged electric arcs and tiny sparks crackle across the bar. |
| **Velocity Stream** | Fast diagonal light streaks race beneath a bright comet-like flare. |

You can also choose **when** bars animate:

- **All States** — gentle character while running and a calm finish at 100%.
- **Active Only** — effects appear only while work is progressing.
- **Off** — keep the glass fill, with no extra bar effects.

Speed, active-bar glow and the 100% completion sweep can each be adjusted separately.

### Finishing cues

- Choose a soft **Light Pulse**, a gentle **Muted Chime**, **Both**, or turn completion cues **Off**.
- Two built-in sounds: **Pulse** (default) and **Nova**.
- Upload your own MP3, WAV, OGG or WebM clip up to 2 MB. Custom audio stays on your device.
- Adjust chime volume and the minimum task length before a cue can play, with a **Test Cue** button to preview it.

### Designed to stay out of the way

- Keeps the native layout, controls, text and keyboard behavior you already know.
- Progress effects use lightweight motion and pause when hidden, disabled, offscreen or when reduced motion is requested.
- No live blur filters are used for progress effects.
- No accounts, telemetry or cloud storage. Wallpapers and custom sounds stay on your computer.
- Does not edit DeepSeek Harness files. Disable the plugin at any time to return to the stock look.

## Install

1. In DeepSeek Harness Desktop, install this folder as a local plugin or bundle.
2. Enable **Get Glassed!**.
3. Open **Settings → General → Get Glassed!** and make it yours.

Fresh installs start with a **Sapphire** accent, **Standard** glass, **Neutral** tint and **Cut Prism** progress bars. Completion cues are **Both**, using **Pulse** by default.

> Built for DeepSeek Harness Desktop `0.3.0-rc.4`. Because themes style the app's interface, a future DeepSeek Harness update may need a small compatibility update.

## Developers

The plugin is plain JavaScript and CSS with no runtime dependencies. Source is in [`src`](src), the built plugin is [`client.js`](client.js), and release history is in [`CHANGELOG.md`](CHANGELOG.md).

```powershell
node .\scripts\build.cjs   # rebuild client.js
npm test                   # 35 checks
```

## License

[MIT](LICENSE) © 2026 Slopzilla
