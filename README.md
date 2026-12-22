# Get Glassed!

**A calm, tactile glass theme for DeepSeek Harness.**

Get Glassed! adds glass surfaces, accent colors, optional wallpaper, progress-bar effects and completion sounds to DeepSeek Harness. It runs as a local plugin and never edits the harness itself.

**Version 2.2.10** · **MIT License** · Built for DeepSeek Harness Desktop `0.3.0-rc.4`

[Live Demo](https://slopzilla.github.io/Get-Glassed/) · [Gallery](#gallery) · [Features](#features) · [Install](#install) · [Developers](#developers)

> **Progress Lab — try it live**
>
> **[Open the interactive demo →](https://slopzilla.github.io/Get-Glassed/)**
>
> Watch the signature Facet optical bar beside Off for a static comparison. Switch gemstone accents, change the speed or pause the motion. It runs entirely in your browser.

## Gallery

<table>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/v2/dark-home.webp" alt="Get Glassed! Dark mode home screen with the right Start workbench open"><br><sub><b>Dark mode</b> &middot; Home with Start workbench</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/v2/light-home.webp" alt="Get Glassed! Light mode home screen with the right Start workbench open"><br><sub><b>Light mode</b> &middot; Home with Start workbench</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/v2/dark-settings.webp" alt="Get Glassed! Dark mode Settings showing Get Glassed! v2.2.6 with the Ruby accent"><br><sub><b>Dark mode</b> &middot; Settings</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/v2/light-settings.webp" alt="Get Glassed! Light mode Settings showing Get Glassed! v2.2.6 with the Ruby accent"><br><sub><b>Light mode</b> &middot; Settings</sub></td>
</tr>
</table>

<p>
<img src="docs/screenshots/v2/unified-message-block.webp" alt="Get Glassed! Dark mode unified message block showing the Workspace review task, a completed Ruby progress bar, the message composer, and borderless generic usage labels floating underneath">
<br><sub><b>Unified message block</b> &middot; Dark mode Workspace review with the Ruby progress bar, borderless floating telemetry, and generic usage labels.</sub>
</p>

## Features

### Dark, Light, or System

- **Dark mode** — smoked graphite glass with bright metallic edges and rich, low-glare color.
- **Light mode** — brushed-silver glass over softer grey tones, designed to stay comfortable to read.
- **System mode** — follows the same light or dark appearance as DeepSeek Harness.
- One set of appearance controls applies to both looks, so you only need to set things up once.

### Make it yours

- **Accent** — choose from 13 gemstone colors or pick your own with the custom color picker.
- **Clear menus** — every dropdown in Get Glassed! Settings shares one dense, legible glass surface matched to Accent, so open choices stay easy to read.
- **Native glass dialogs** — shared DeepSeek Harness popups such as **Add plugin** and confirmation prompts now sit in dense, tint-aware smoked glass with a restrained static sheen, neutral rim and gentle elevation. Fields and buttons inside are quieter, warning symbols keep their amber meaning, and reduced transparency turns the dialog and its contents solid opaque.

Everything lives in one **Get Glassed!** card under **Settings → General**. Inside it are four collapsible sections, in this order: **Background**, **Glass & Surface**, **Progress Bars**, and **Completion Alerts**.

### Background

- **Choose or link an image** — pick a local PNG, JPEG or WebP image up to 12 MB with **Choose Image** (the hint reads **Drop, paste, or choose PNG, JPEG, WebP · up to 12 MB**), or type an HTTPS image URL into the **Paste image URL...** field and press **Apply**. You can also drop a local PNG, JPEG or WebP onto the Background editor, or paste an image or HTTPS image link while you're in it; the same checks and on-device storage apply. Local images stay on your device.
- **Blur and Dim** — keep the wallpaper readable behind the glass while leaving the theme's own surfaces and text comfortable to read.

### Glass & Surface

- **Density** — choose Clear, Standard or Frosted, then fine-tune the result if you want to.
- **Tint** — use Neutral for pure greys or Cool for a softer blue-slate feel.
- **Opacity and Edge Vignette** — fine-tune how solid the glass feels and how much the outer edge is shaded. Values use compact units such as **18px**.
- **Unified Command Island** — on by default; keeps the dock and composer together as one continuous piece of glass. Turn it off for separate pieces.
- **Reading Protection** — starts **off** for the clearer, glassier look. Turn it on when you want denser backing behind text. A subtle divider separates the sliders from the two switches below.

### Progress Bars

Choose one of two **Style** looks with the one-click **Animated | Static** pill:

| Style | What it looks like |
|---|---|
| **Animated** (default) | Crisp, crystal-like angled light sweeps move through the active fill. A finished bar settles into a clean, crisp static look at 100%. |
| **Static** | A clean, accent gemstone glass fill with no motion at all. |

The Progress Bars section has three controls:

- **Style** — pick **Animated** (the default) or **Static** with one click. Animated is the existing optical style stored as `cut-prism`; Static maps to the existing `off` value.
- **Motion Speed** — the Slow↔Fast slider sets how fast Animated's active sweep travels. Choosing Static dims and disables Motion Speed and its endpoint labels in place, keeping the row height and layout steady. Animated restores them.
- **Active Glow** — adds a quiet static gemstone halo around active progress bars. The halo does not move.

Animated stays live while a bar is actually progressing from 1% to 99%. At 100% it becomes a clean, crisp static finished bar. Paused, blocked and error states are static too, and Static is always still. Mini task rows stay still. Animated uses only `transform` and `opacity` for motion.

### Completion Alerts

- **Alert Mode** — choose **Off**, **Light Pulse**, **Muted Chime**, or **Both**. Fresh installs use **Both**.
- **When alerts fire** — after a conversation run genuinely starts and then finishes, whether it is a simple chat reply or a multi-step tool task. Starting up, reloading or switching sessions stays quiet, and runs that are aborted, interrupted or end in error do not alert.
- **Light Pulse** — a one-time visual alert. A crisp accent ribbon and a softly fading curtain of light cross the top of the window, with a quiet matching glow on the Command Island. It needs no extra setting and plays once.
- **Sound** — the built-in choices are **Pulse** (the default) and **Nova**.
- **Custom sound** — upload an MP3, WAV, OGG or WebM clip up to 2 MB. It is stored on your device and played through the same sound controls.
- **Sound and Test** share one right-aligned group, flush with the right-hand column. **Test** previews the selected alert and sound immediately; when there is no Sound picker, Test stays right-aligned. It is enabled for Light Pulse, Muted Chime and Both, and disabled when Alert Mode is Off.
- **Volume** runs from 10% to 100%, shown when the alert includes a sound.
- **Minimum Duration** runs from 0 to 60 seconds. The limit is checked against real elapsed wall-clock time, so only runs that last at least that long trigger a completion alert.

### Performance & privacy

- **Native behavior intact** — the native layout, controls, text and keyboard behavior stay the same, and no DeepSeek Harness files are edited.
- **Zero live blur** — glass depth comes from transparency, gradients and shadows. The theme uses no CSS blur filters; wallpaper blur is prepared once rather than recalculated every frame.
- **Lightweight Animated motion** — Animated's sweep uses only `transform` and `opacity`. At 100% it settles to a crisp static finish; Static shows a clean motionless gemstone fill.
- **Smart motion pausing** — Animated's sweep pauses when hidden, offscreen or when reduced motion is requested. Paused, blocked and error states stay still, and Static never animates.
- **Accessibility fixes** — reduced transparency is honored unconditionally with fully opaque fallbacks, and the orbital session indicator respects reduced motion instead of keeping its rotation.
- **Cohesive native details** — Automation's Recommended icon tiles, Plugins segmented tabs and Add plugin menu, and Code review search, cards and action buttons now share restrained neutral glass treatments matched to Dark and Light tints. Inline code chips and Pwsh terminal blocks use the same calm material family, and the outer Settings frame has a denser smoked-glass finish with quieter nested cards. All fall back to solid opaque sheets under reduced transparency.
- **Fullscreen workbench fix** — when the right workbench fills a maximized or fullscreen window, the covered chat pane is hidden so its header, transcript, dock and composer cannot bleed behind Start, Timeline or other workbench views. Your scroll position comes back when you leave, and the left navigation and right workbench keep their own glass.
- **100% local** — settings, local wallpapers and custom sounds stay on your computer. No accounts, telemetry or cloud storage.
- **Non-destructive** — disable **Get Glassed!** at any time to return to the stock look.
## Install

1. **Get the files.** Clone the repository with `git clone https://github.com/Slopzilla/Get-Glassed.git`, or download and extract the repository ZIP or the [latest release](https://github.com/Slopzilla/Get-Glassed/releases/latest).
2. **Load the plugin.** In DeepSeek Harness Desktop, install the extracted `Get-Glassed` folder as a local plugin or bundle.
3. **Turn it on.** Switch **Enabled** on, then customize it under **Settings → General → Get Glassed!**.

Fresh installs start with the **Sapphire** accent, **Standard** glass, **Neutral** tint and **Animated** bars. **Alert Mode** is set to **Both** with **Pulse** as the **Sound**, Reading Protection starts **off**, and no wallpaper is selected.

> DeepSeek Harness updates can change its internal interface. Because this theme styles those surfaces, a future harness update may need a small compatibility update.

## Developers

Get Glassed! is plain JavaScript and CSS with no runtime dependencies. Source lives in [`src`](src), the compiled plugin is [`client.js`](client.js), tests are in [`tests/run.cjs`](tests/run.cjs), and release history is in [`CHANGELOG.md`](CHANGELOG.md).

```bash
node scripts/build.cjs   # rebuild client.js
npm test                 # run verification and behavioral checks
npm run pack:release     # create the release ZIP with screenshots included
```

The verification suite combines contract checks with executable behavioral checks. Run `npm test` for the current result. The release packager is a dependency-free Node script; it builds a deterministic ZIP under `artifacts/release-v<version>/` containing the plugin, tests, and the gallery screenshots the bundled README links to.

## License

[MIT](LICENSE) © 2026 Slopzilla
