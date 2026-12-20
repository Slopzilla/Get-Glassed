# Get Glassed!

**A calm, tactile glass theme for DeepSeek Harness.**

Get Glassed! adds glass surfaces, accent colors, optional wallpaper, progress-bar effects and completion sounds to DeepSeek Harness. It runs as a local plugin and never edits the harness itself.

**Version 2.2.2** · **MIT License** · Built for DeepSeek Harness Desktop `0.3.0-rc.4`

[Live Demo](https://slopzilla.github.io/Get-Glassed/) · [Gallery](#gallery) · [Features](#features) · [Install](#install) · [Developers](#developers)

> **Progress Lab — try it live**
>
> **[Open the interactive demo →](https://slopzilla.github.io/Get-Glassed/)**
>
> Watch all five progress-bar styles fill and complete. Switch gemstone accents, change the speed or pause the motion. It runs entirely in your browser.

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
<img src="docs/screenshots/v2/unified-message-block.webp" alt="Get Glassed! Light mode unified message block showing the Workspace setup task, a completed Ruby progress bar, and the message composer">
<br><sub><b>Unified message block</b> &middot; Workspace setup with the Ruby progress bar.</sub>
</p>

## Features

### Dark, Light, or System

- **Dark mode** — smoked graphite glass with bright metallic edges and rich, low-glare color.
- **Light mode** — brushed-silver glass over softer grey tones, designed to stay comfortable to read.
- **System mode** — follows the same light or dark appearance as DeepSeek Harness.
- One set of appearance controls applies to both looks, so you only need to set things up once.

### Make it yours

- **Accent** — choose from 13 gemstone colors or pick your own with the custom color picker.
- **Glass Density** — choose Clear, Standard or Frosted, then fine-tune the result if you want to.
- **Glass Tint Cast** — use Neutral for pure greys or Cool for a softer blue-slate feel.
- **Fine-tuning** — adjust Surface Opacity, Edge Vignette and Reading Protection. Light mode also gets a Light Silver Tone control.
- **Background Image** — use a local PNG, JPEG or WebP image up to 12 MB, or paste an HTTPS image link. Local images stay on your device.
- **Wallpaper controls** — set Blur and Dim to keep the image readable behind the glass.

Everything lives in one **Get Glassed!** card under **Settings → General**.

### Progress bars

Choose one of five styles:

| Style | What it looks like |
|---|---|
| **Cut Prism** | Crystal-like light sweeps across the bar, with a quiet glint when finished. |
| **Optical Scanner** | A bright scanning point leads the bar while a soft pulse travels behind it. |
| **Edge-Lit** | A glowing top edge, a gently breathing rim and a soft flare toward the finish. |
| **Arc Surge** | Jagged electric arcs and tiny sparks crackle across the bar. |
| **Velocity Stream** | Fast diagonal light streaks race beneath a bright comet-like flare. |

**Bar Animation Mode** controls how much motion you see:

- **All States (Subtle)** — gentle effects while running and a calm, finished look at 100%.
- **Active Only** — effects appear only while work is progressing.
- **Off** — keep the glass fill without the extra bar effects.

**Motion Speed** runs from Slow to Brisk. **Hero Bar Glow** adds a gemstone halo to active hero and dock bars, and **100% Completion Sweep** adds a one-time light sweep when a bar reaches the end. Mini task rows stay still.

### Finishing cues

- **Completion Cue** — choose **Off**, **Light Pulse**, **Muted Chime**, or **Both**. Fresh installs use **Both**.
- **Chime Sound** — the built-in choices are **Pulse** (the default) and **Nova**.
- **Custom sound** — upload an MP3, WAV, OGG or WebM clip up to 2 MB. It is stored on your device and played through the same chime controls.
- **Chime Volume** runs from 10% to 100%.
- **Minimum Run Duration** runs from 0 to 60 seconds. Only tasks that run at least that long trigger a completion cue.
- **Test Cue** lets you preview the selected cue and sound immediately.

### Performance & privacy

- **Native behavior intact** — the native layout, controls, text and keyboard behavior stay the same, and no DeepSeek Harness files are edited.
- **Zero live blur** — glass depth comes from transparency, gradients and shadows. The theme uses no CSS blur filters; wallpaper blur is prepared once rather than recalculated every frame.
- **Lightweight bar motion** — progress effects animate only `transform` and `opacity`.
- **Smart motion pausing** — effects pause when hidden, offscreen, turned off or when reduced motion is requested. Completed and paused bars settle down instead of looping.
- **100% local** — settings, local wallpapers and custom sounds stay on your computer. No accounts, telemetry or cloud storage.
- **Non-destructive** — disable **Get Glassed!** at any time to return to the stock look.

## Install

1. **Get the files.** Clone the repository with `git clone https://github.com/Slopzilla/Get-Glassed.git`, or download and extract the repository ZIP or the [latest release](https://github.com/Slopzilla/Get-Glassed/releases/latest).
2. **Load the plugin.** In DeepSeek Harness Desktop, install the extracted `Get-Glassed` folder as a local plugin or bundle.
3. **Turn it on.** Enable **Get Glassed!**, then customize it under **Settings → General → Get Glassed!**.

Fresh installs start with the **Sapphire** accent, **Standard** glass, **Neutral** tint and **Cut Prism** bars. Completion cues are set to **Both** with **Pulse** as the chime, and no wallpaper is selected.

> DeepSeek Harness updates can change its internal interface. Because this theme styles those surfaces, a future harness update may need a small compatibility update.

## Developers

Get Glassed! is plain JavaScript and CSS with no runtime dependencies. Source lives in [`src`](src), the compiled plugin is [`client.js`](client.js), tests are in [`tests/run.cjs`](tests/run.cjs), and release history is in [`CHANGELOG.md`](CHANGELOG.md).

```bash
node scripts/build.cjs   # rebuild client.js
npm test                 # run build & contract checks
```

The test suite currently runs **35 checks**.

## License

[MIT](LICENSE) © 2026 Slopzilla
