# Changelog

A plain record of what changed in each release of Get Glassed!. Newest first.

## [2.2.10] — 2026-12-22

- **Queued prompts now sit cleanly on the Unified Command Island.** While a turn is running, queued messages were painted before the later composer card, whose merged island fill and static sheen overlapped the tray and dimmed its text and edit, delete and steer-up icons. The existing queue wrapper now sits above that one island paint without moving any host nodes. Queued message text uses crisp primary ink and its action icons secondary ink in Dark and Light, Neutral and Cool, and the task-progress dock remains attached inside the same rounded slab rather than floating above it.
- **Quiet action feedback without nested boxes.** With Unified Command Island on, the queued tray's native background, border, shadow and row separators become transparent, so queued rows sit directly on the shared glass. Edit and delete get a quiet neutral hover wash, Steer/send-up gets a restrained accent-aware hover, and keyboard focus uses the accent outline; disabled actions keep their native dimming. The island is now painted on the composer stack's own `::before` in real layout flow: `top: 0` is physically locked to the stack top, `height: auto` grows with the task-progress dock, every collapsed or expanded queued row, wrapped previews and multiline drafts, while a constant bottom inset stops cleanly above the native metrics strip. This removes the earlier negative-top reach estimates and per-row-count selectors entirely, so top padding stays tight and the transcript clearance updates with the real rendered height. While a queue is present the inherited neutral fill and backing are densified to `.97` and `.92` so transcript text cannot ghost through the taller slab.
- **Unified off stays self-contained.** With Unified Command Island off, the queued tray keeps its own native themed sheet and crisp ink. Under reduced transparency that sheet becomes an opaque tint-aware solid; when the island is on, the queue is already transparent over the opaque island slab.
- **Presentation fix only.** The same 16 profile fields, defaults, schema v6 storage and enums are unchanged. The fix adds CSS and verified host-selector aliases only, with no new runtime behavior, filters or backdrop blur.

## [2.2.9] — 2026-12-21

- **Shared native dialogs now sit in dense smoked glass.** Native DeepSeek Harness popups outside Settings — including **Add plugin** and confirmation modals — now use a dense, tint-aware neutral glass surface at roughly .988 opacity, with a restrained static 140° sheen, neutral rim, top lip and gentle elevation. Their inputs are quieter recessed neutral fields and footer buttons use restrained frosted S2/S3 treatments, while warning symbols keep their semantic amber. Under reduced transparency the dialog, its nested input fields and its footer buttons become 100% opaque tint-aware solids; the header close control keeps its quiet transparent resting style. The outer Settings frame keeps its own separate finish.
- **Clearer Settings labels and copy.** Visible names are now tighter and easier to scan: **Enabled** (previously Enable Get Glassed!), **Choose Image**, **Tint** (previously Glass Tint), **Opacity** (previously Surface Opacity), **Style** (previously Bar Style), **Active Glow**, **Slow** and **Fast** at the Motion Speed endpoints, and **Alert Mode**, **Sound** and **Volume** under Completion Alerts. **Minimum Duration** keeps its name, the Background hint now reads **Drop, paste, or choose PNG, JPEG, WebP · up to 12 MB**, and compact numeric units read cleanly, for example **18px**.
- **Calmer appearance tiles and unchanged structure.** Unselected **Dark** and **Light** theme tiles now rest on a quiet, symmetric neutral glass surface with a fine hairline instead of competing with the selected tile; the selected look keeps its accent outline and elevation. A subtle divider in **Glass & Surface** still separates the sliders from **Unified Command Island** and **Reading Protection**.
- **Style is now a one-click Animated | Static pill.** The Progress Bars section replaces the previous **Bar Style** dropdown with a two-way segmented control. The selected side uses the existing raised neutral S2 pressed-pill surface with a fine accent rim. **Animated** is selected by default and maps to the existing persisted `cut-prism` value; **Static** maps to `off`. Static dims and disables **Motion Speed** and its endpoint legend in place, keeping the row height and layout stable, and choosing Animated restores them. Saved profiles and retired legacy style values load exactly as before, with no key change or new migration.
- **Completion audio controls align in one right-hand column.** **Sound** and its inline **Test** button now sit together in a flush right-aligned group, with the test-only layout staying right-aligned when no Sound picker is shown. The controls also use the new **Alert Mode**, **Sound** and **Volume** labels.
- **Presentation polish only.** No new settings or user features were added. Saved configuration still uses schema v6 with the same 16 profile fields, defaults, storage keys and enum values — only visible labels, control presentation and dialog styling changed.

## [2.2.8] — 2026-12-21

- **Settings sits in a denser smoked-glass finish.** The outer **Settings** frame now has a fuller glass surface with a soft angled sheen, tint-aware neutral rims, restrained depth and quieter nested cards. When the system asks for reduced transparency, both the outer frame and its inner surfaces switch to solid opaque sheets.
- **Pwsh terminal and stdout now share denser smoked neutral glass.** The outer terminal frame and stdout pane use the same tint-aware deep glass gradients — Dark `rgba(hi,.64)` to `rgba(mid,.76)` and Light `rgba(hi,.82)` to `rgba(mid,.68)` — as one unified rounded 16 px outer frame with overflow clipping, a quiet neutral rim, top lip and soft shadow. Nested stdout stays transparent with no border or shadow, and reduced transparency turns the outer Pwsh wells into opaque neutral solids.
- **Inline code stays quietly in the same material family.** Inline code chips are translucent tint-aware neutral glass with a hairline, top highlight and primary ink, falling back to solid opaque neutrals under reduced transparency. Diff panes and ordinary terminal styles are unchanged.
- **Automation, Plugins and Code review join the same material family.** **Automation → Recommended** icon tiles now use frosted neutral glass. **Plugins** segmented tabs sit on a recessed neutral track with a frosted accent-hairline indicator and clear selected and hover ink; both halves of the **Add plugin** split dropdown share a frosted neutral face with a hairline divider and rounded outer corners. In **Code review**, search is recessed translucent neutral glass, lists and notice cards use smoked glass with neutral borders, and action buttons including Open settings use frosted neutral fills with primary ink. Each surface stays tint-aware for Dark and Light, with solid opaque reduced-transparency fallbacks.
- **Pwsh sticky headers now fully mask scrolling output.** The expanded terminal stays isolated as its own stacking block, and its sticky header uses the canonical tint-aware opaque `rgb(var(--gg-neu-mid))` in normal rendering: subtle slate for Dark Cool and an equal-channel neutral for Dark Neutral, following the active tint rather than a fixed color. Under reduced transparency it stays opaque and tint-aware, using `rgb(var(--gg-neu-lo))` in Dark and `rgb(var(--gg-neu-mid))` in Light. The inner command is fully transparent with no separate field — no background, border, radius or shadow in either mode — so the working directory and command sit directly on one dense header. The header's stacking isolation and sticky placement above the output are retained.
- **Recorded result receipts now use neutral dense glass instead of native navy.** Receipts returned by **Send message** and other control tools are styled through the registered **ToolDetails** root alias as neutral recorded-result panels; the caption and list classes remain registered in `src/host-selectors.cjs` for selector coverage. They use the standard dense assistant/Think material: assistant background and border tokens, primary ink, rounded 18 px corners and a soft shadow. Under reduced transparency they resolve to the opaque assistant solid.
- **Copy buttons stay quiet until hover or focus.** The real Copy controls on Pwsh terminal blocks and fenced code blocks — including the native copy button attached to Pwsh output — rest transparent with muted secondary ink and compact 2 × 7 padding. Only hover or keyboard focus-visible reveals a subtle frosted neutral pill with primary ink and an inset hairline; reduced transparency uses an opaque hover fallback.
- **Floating selection actions now sit on dense frosted glass.** The floating text-selection action bar for Copy and its companion actions uses a dense frosted neutral gradient — `.95 → .94` in Dark and `.95 → .92` in Light — in a rounded pill with a hairline, top lip and gentle elevation. Its actions rest transparent and gain a subtle neutral hover wash, with opaque solid fallbacks under reduced transparency. The shared shell menu material is also lighter dense frosted neutral glass with a translucent surface and hover wash.
- **Code review search and buttons tightened up.** Search now draws one recessed translucent neutral outer box with a transparent inner input, avoiding a doubled field. Open settings, notice and action buttons are reinforced with robust frosted neutral S2/S3 treatments, primary ink and accent hover layered over the native navy, so no stock navy shows through.
- **Context injection matches the standard smoked-glass cards.** Its expanded panel now uses the same dense tint-aware assistant material as the updated Recorded result and Think/assistant surfaces: neutral assistant fill, border rim, radius 18 and soft depth shadow across Dark/Light Neutral/Cool, with crisp primary ink. Under reduced transparency it resolves to the existing solid opaque neutral surface with a neutral rim and no shadow.
- **Light Plugins header lost its white slab.** The page-bar banner's pseudo layers are transparent in normal Light mode, with neutral opaque backing only when reduced transparency is requested.
- **Light Automation is less milky.** The page veil's white overlay is reduced to a balanced translucent neutral wash, letting the wallpaper through again, and turns opaque neutral under reduced transparency.
- **Completed and Analysis-completed rows stay plain at rest.** These rows are fully transparent, borderless and shadowless when idle, with no forced accent. Only hover or keyboard focus gives them a subtle 10 px rounded neutral smoked-glass highlight, a lighter neutral wash in Dark and a softer deeper neutral wash in Light. Under reduced transparency the highlight becomes a solid neutral fill with a neutral inset ring.
- **The floating Back-to-bottom button is now smoked neutral glass.** The circular button uses dense frosted neutral glass with the primary-ink chevron, a hairline rim and top lip. Dark uses a .92 neutral high tint and Light .90, with Cool Neutral and Cool using the same Cool ramp. Hover brightens the glass, lifts it slightly and adds an accent rim; under reduced transparency it becomes a solid opaque neutral.
- **Subagent completion cards match ordinary chat cards.** The completed receipt card for a subagent run now has a denser smoked-neutral gradient for the card body, a neutral S2 border, a 16 px radius, top lip and soft shadow. Its integrated header, title and body content stay transparent, and reduced transparency falls back to solid opaque Dark or Light neutrals.
- **Expanded Think headers are clean and optional on hover.** Scoped to the reasoning row, the native sticky background is removed, leaving the header transparent with no border or shadow and disabling sticky positioning to prevent ghost trails. Hover or keyboard focus adds a rounded 10 px subtle neutral glass highlight on the inner row, with an opaque hover fallback under reduced transparency.
- **Automation +New follows the frosted glass.** The split button's Dark half uses a frosted neutral gradient with light ink; its Light half uses the lighter neutral gradient with primary dark ink. Both halves share 10 px radii, a hairline divider and synchronized hover brightening with an accent rim, turning to opaque neutral solids under reduced transparency. The Plugins Add button and other Plugins controls were not changed by this pass.
- **Housekeeping only.** Removed confirmed dead CSS left behind by earlier looks, including three obsolete Settings branches and unused variables. Behavior, saved settings and the four existing Settings sections are unchanged: still the same 16 profile fields and schema, with no new controls or features.

## [2.2.7] — 2026-12-21

- **Completion Alerts now follow the actual conversation run.** Detection was rebuilt around DeepSeek Harness's authoritative session and turn state instead of timeline activity alone. Ordinary chat replies with no timeline trail and multi-step or tool-using runs now stay counted as running until the final idle and alert when that work genuinely finishes. Session detection uses event subscriptions only — no animation-frame or polling loop was added — and the existing DOM progress fallback remains only for when the session service is unavailable.
- **Clean starts stay silent, and completion still respects errors.** The first active run seen after boot, a reload or hydration is treated as a silent baseline, and switching sessions or creating a new binding does not fire an alert either. Subagent activity is excluded, removed or forgotten sessions cannot alert, repeated idle reports are deduplicated, and aborted, errored, interrupted or blocked turn endings and new agent or prompt errors suppress the alert.
- **Minimum Duration uses real elapsed time.** The minimum is now checked against wall-clock elapsed time for the run, so completion alerts depend on how long the work actually took.
- **More dependable chime audio.** The guarded passive audio unlock now stays armed until audio is actually running. Built-in **Pulse** and **Nova** sounds are decoded and cached ahead of time, and custom sounds are decoded proactively. If direct playback cannot be used, an HTML audio fallback plays the embedded built-in chime or the saved custom sound, with cleaned-up temporary URLs.
- **Pulses clear in focused and unfocused windows.** Light Pulse and its Command Island echo now clean up reliably for completions in both focused and background windows, leaving no stuck overlay or rim state. Their visual attributes are unchanged, and the existing 1600 ms cleanup wall stays as a safety net.
- **Reliability only.** Existing alert choices, controls and settings are unchanged. Saved configuration stays on the same 16-field schema v6 with the same defaults.

## [2.2.6] — 2026-12-20

- **Telemetry hover panels now match the glass.** The popovers for **Session statistics**, **Token usage** and **Context used** now draw from the shared popup surface tokens for a dense, tint-aware finish: smoked graphite, slate or brushed silver suited to the current look. No navy cast or ghosted content bleeds through, and with reduced transparency the panels fall back to solid opaque surfaces.
- **Clearer context and usage breakdown.** The **Context used** progress track is now recessed neutral glass, while the three **System / Tools / Messages** segments and their legend swatches use stepped active gemstone accent tones that stay crisp in Dark and Light, with Neutral or Cool tints.
- **Sibling surfaces follow the same bridge.** Other tooltip and menu surfaces built on those shared popup tokens now inherit the tint-aware treatment too.
- **Accent selection restored.** Picking a gemstone from the Accent dropdown now commits the chosen accent again. The compact names-only menu had dropped the option key and value; the complete selectable entry is restored, so mouse, keyboard and custom hex selection all work as expected.
- **Completion chimes recover from a blocked audio unlock.** If the browser leaves the first audio resume pending or rejects it, Get Glassed! now keeps its passive pointer/keyboard unlock armed until the audio context is actually running. Completion chimes and the Settings **Test** preview then play normally; the muted visual pulse still works independently.
- **Timeline task meters stay inside their cards.** Multi-layer progress fills in Task Tree rows now stack within their own bounded pill instead of forming a horizontal chain that ran past the Timeline pane and off the screen. The main Progress bar is unchanged.
- **Gallery refreshed.** All five README captures now show the final v2.2.6 interface, including Dark and Light homes with the Start workbench and both live Settings screens. Personal session values are not shown: model scope and usage figures are replaced with generic display labels.
- **Bug fixes only.** No new features or settings were added, and saved configuration is unchanged.

## [2.2.5] — 2026-12-20

- **Fixed fullscreen/maximized workbench bleed-through.** When the right workbench expands to cover the window in fullscreen or a maximized layout, the covered center chat pane no longer peeks out behind Start, Timeline or the other workbench views. Its header, transcript, dock and composer are hidden as one covered pane, so nothing bleeds through the glass that sits in front.
- **Hidden visually, not torn out of the page.** The runtime marks the covered center pane with a state flag, and the styling uses visibility, opacity and pointer-events to keep it out of sight without `display: none` or moving the chat DOM. Your scroll position is restored when you leave the covering view.
- **The rest of the glass stays intact.** The left navigation and the right workbench keep their own glass surfaces, along with semantic tabs and cards, the Dark and Light tint treatments, and opaque reduced-transparency fallbacks.
- **Cleaner Accent menu.** The Accent dropdown now shows just the gemstone names, making the list quicker to scan. The helpful hue hints — Red, Blue and so on — are still available in the hover tooltip and accessibility label for each stone.
- **Telemetry without a dark capsule.** The telemetry strip beneath the Unified Command Island now reads as borderless floating stats instead of sitting inside a dark box. The figures stay crisp and legible in both Dark and Light looks.
- **Drop or paste a background.** The Background editor now accepts a local PNG, JPEG or WebP dropped straight onto it, plus a scoped clipboard paste of a supported image or HTTPS image link while you are in the editor. These routes reuse the same validation, error messages and on-device storage as the existing chooser and URL field, and the editor hint reflects the extra options. No new buttons, controls or settings were added.
- **Small Start-page cleanup.** Hid a redundant decorative compass watermark that sat above the Start guide cards, using CSS only; the compass icon on the top Start tab is still there. The **More tools** icon now inherits the primary label ink through `currentColor`, just like Timeline, so it stays crisp in the Dark and Light tints, including reduced transparency. Start cards stay balanced whether the window is docked or maximized.
- **Gallery capture refreshed.** The unified message block now shows the final Dark v2.2.5 look with borderless floating telemetry. Its model scope and usage values were replaced with generic display labels for the public gallery.
- **Polish and reliability only.** Beyond the fullscreen workbench fix above, these are presentation and interaction refinements. No new controls or settings were added, saved configuration is unchanged, and verification remains maintenance-free through the existing test commands rather than a hardcoded check total.

## [2.2.4] — 2026-12-20

- **Reduced transparency now works unconditionally.** When the system asks for less transparency, the glass falls back to its solid surfaces straight away, without depending on another appearance setting. The running-session orbital indicator now also respects reduced motion and holds still when motion is reduced.
- **More native Settings and Trajectory surfaces now match the glass.** The Appearance Light and System cards, Font size pill, Edit shortcuts and Import controls in Settings, along with Trajectory's toolbar, waterfall, search and event surfaces, now use Get Glassed!'s neutral token bridge: smoked graphite in Dark, Cool slate where the Cool tint applies, and brushed silver in Light. Semantic badges and timeline colors keep their meaning, and reduced-transparency fallbacks stay fully opaque.
- **Safer custom chime changes.** Replacing or removing a custom sound is now transactional. If saving the change fails partway, the previous stored sound and sound preference are restored instead of leaving a half-applied setting behind.
- **Standard density matches the Dim default.** Choosing the Standard preset now keeps Dim at **40%**, the same balanced value fresh installs already use, instead of dropping it back to 24%.
- **Stale custom Accent errors cleaned up.** An old invalid custom hex message no longer lingers after the value is corrected or the Accent selection moves on.
- **Reset Appearance Defaults is appearance-only for audio.** It no longer changes your completion alert, chime volume, minimum duration, chosen sound or custom audio. Those audio choices stay exactly as you set them.
- **Executable behavioral checks added.** Alongside the existing contract checks, a new behavioral harness exercises real helpers and failure paths. `npm test` runs both the verification and behavioral checks.
- **Accurate docs and current Progress Lab labels.** The README developer notes now describe the real build, test and packaging commands without a stale hardcoded check total, Progress Lab and version labels are updated, and the four-section Settings wording remains current. The Gallery's unified message block now uses the clean Dark v2.2.4 capture with generic model-scope and usage labels instead of personal session values. The two Settings gallery images still show the older interface; recapturing them from the final v2.2.4 Electron build remains pending.
- **Release packaging hardened.** Added a dependency-free release packager, `npm run pack:release` (or `node scripts/package-release.cjs`). It builds a deterministic sorted ZIP under `artifacts/release-v<version>/get-glassed-v<version>.zip` containing the installable plugin, tests, and the `docs/screenshots/v2` gallery files, so relative README images resolve inside the extracted archive. It reports the archive path, contents, size and SHA-256.
- **No new features or settings.** This is an accessibility, reliability, documentation and packaging polish release. Saved settings stay schema v6 with the same 16 fields and keys and the same fresh defaults.

## [2.2.3] — 2026-12-20

### Settings and controls
- Reorganized Get Glassed! Settings into four clear sections: **Background**, **Glass & Surface**, **Progress Bars**, and **Completion Alerts**. The Dark/Light theme cards, Accent selector, and Reset Appearance Defaults footer are unchanged.
- Merged Glass Tuning and Cards & Surface into **Glass & Surface**. Its controls run from top to bottom: Density, Glass Tint, Surface Opacity, Edge Vignette, a subtle divider, Unified Command Island, and Reading Protection.
- Simplified visible control names: **Glass Density** became **Density**, **Glass Tint Cast** became **Glass Tint**, **Hero Bar Glow** became **Active Bar Glow**, **Completion Cue** became **Completion Alert**, **Run Cues** became **Completion Alerts**, and **Minimum Run Duration** became **Minimum Duration**.
- Moved **Reading Protection** beside Unified Command Island in Glass & Surface and made it start **off** for fresh installs and Reset, keeping the clearer, glassier look by default. Turning it on still adds denser backing behind text. Its saved preference key is unchanged.
- Cleaned up **Background**: the preview banner carries Reset at its top-right with no helper paragraph, the stray Image link label is gone, the image row reads Choose image with PNG, JPEG, WebP · max 12 MB, the URL field reads Paste image URL..., and Blur and Dim follow in order.
- Placed a compact **Test** button directly beside **Chime Sound** and removed the separate Test Cue row. It still previews the selected alert and sound immediately.
- These were naming and layout changes only: existing settings, defaults, behavior, and persisted configuration field names remain compatible.

### Menus and appearance
- Unified all four custom Settings dropdowns — Accent, Bar Style, Completion Alert, and Chime Sound — on one shared GlassSelect control and one dense, raised glass surface. Open menus no longer let sliders or switches bleed through, and all use the same selected-row rim, check mark, focus, and keyboard behavior.
- Removed the obsolete per-menu dropdown styling and dormant legacy rules.
- **Removed Light Silver Tone.** Light mode permanently keeps the balanced middle silver tone — the previous 50% setting — that matches the native Light chrome. Older saved tone values are silently ignored without resetting any other preference, and the slider, readout, Mist/Deep Pewter labels, and runtime tone calculation are gone.
- Kept the Light-mode titlebar flat and opaque beneath the native minimize, maximize, and close controls. Edge Vignette is clipped below the caption strip, so raising Edge Vignette or changing Surface Opacity no longer produces a mismatched grey box in Light mode, including with the Cool tint.
- Fixed the active **Chat** tab. It had inherited the boxed pill used by the separate Timeline/Reports pane tabs; Chat now stays plain, equal typography with Trajectory and uses a thin accent underline like the other main-view tabs.
- Fixed the **custom accent color picker**. The first pick worked, but committing it caused React to replace the native color input without rebinding its native listeners, so later picks were ignored. Listeners now rebind whenever the persisted color changes; repeated picks update the preview, swatch, hex field, theme accent, and saved value correctly.

### Progress Bars
- Streamlined Progress Bars from five controls to three: **Bar Style**, **Motion Speed**, and **Active Bar Glow**.
- **Bar Style** now offers **Facet** (default) or **Off**. Facet sends crisp, crystal-like angled light sweeps through the active fill. Off keeps a clean, static accent gemstone fill with no motion.
- Rebuilt Facet from a clean slate. It moves continuously only while genuinely progressing from 1% through 99%; at 100% it settles to a crisp static finish. Starting, paused, blocked, and error states are static too, and Off never animates.
- Removed the other bar styles, including Tracer, Bevel, Mercury, Caustic, Arc Surge, Velocity Stream, and the earlier experimental looks. Removed Bar Animation Mode, the 100% Completion Sweep toggle and effect, their runtime code, obsolete variables, and unused keyframes.
- **Motion Speed** still runs from Slow to Brisk and scales Facet's active sweep. **Active Bar Glow** remains a quiet static gemstone halo around active progress bars; the halo itself does not move.
- Saved settings migrate safely: Bar Animation Mode Off becomes **Bar Style: Off**; removed or retired styles fall back to **Facet**; obsolete mode and completion-sweep keys are dropped while every other preference is preserved.
- The final stylesheet uses compositor-only bar motion and no theme CSS filters or positive backdrop filters.

### Completion alerts
- Upgraded the existing **Light Pulse** visual cue without adding any settings, toggles, sliders, dropdown choices, or host DOM manipulation.
- A high-contrast **3 px accent ribbon** now tops a **48 px** multi-stop light curtain that extends down past the caption strip. Light mode uses saturated deep accent colors at high opacity so it remains visible on brushed silver; Dark mode uses a bright accent core and softer luminous wash. Approval cues keep their separate amber look.
- Added a synchronized **Command Island rim echo**: a static accent border with subtle inset highlights on the bottom unified composer island, animated in opacity only alongside the top pulse.
- The normal one-shot cue lasts **1.4 seconds**, expanding from center and holding a brief crest before fading. It animates only opacity, transform, and scale; reduced motion replaces the sweep with a brief roughly **650 ms** opacity fade. Runtime clears the shared running state on completion, fallback timeout, retrigger, and teardown, returning idle compositor hints to auto.
- Fixed a cascade bug that had pinned the new overlay at opacity zero, and updated contract checks so an !important idle declaration cannot break the running animation again.

### Docs, demo, and release
- Rebuilt the local **Progress Lab** as a single-bar v2.2.3 Facet showcase with an Off comparison, gemstone accent choices, speed control, pause/resume, and replay.
- Updated README, package and locale metadata, runtime version reporting, and release documentation to **2.2.3** and the final control names.
- Rebuilt client.js and expanded the contract suite to **36 checks**, covering the shared dropdown contract, final keyframes and compositor-only motion, the three-control Progress Bars, migration and saved setting behavior, the global titlebar/glass tuning cleanup, cue lifecycle and cascade, and custom-picker listener rebinding. Embedded Pulse and Nova audio contracts remain intact.
- Version metadata is now **2.2.3**. Existing user settings, including Reading Protection and saved custom accent colors, remain compatible.

## [2.2.2] — 2026-12-20

- Made **Pulse** the default completion sound and put it first in the Chime Sound menu, ahead of **Nova**.
- Shortened the two built-in sound names to **Pulse** and **Nova**. The audio itself is unchanged.
- Fresh installs and Reset now use Pulse. Missing or invalid sound settings also fall back to Pulse.
- Saved sound choices stay as they are, so an existing Nova selection is not overwritten.

## [2.2.1] — 2026-12-20

- Removed the Dual Plasma and Spectral Caustic bar styles after trying them in the live app. They did not make the final set.
- The five bar styles are now Cut Prism, Optical Scanner, Edge-Lit, Arc Surge and Velocity Stream.
- Saved settings that point to a removed style now fall back to Cut Prism and keep every other preference.
- Cleaned out the unused styles and their animation code.

## [2.2.0] — 2026-12-20

- Added two new bar styles that are still here: **Arc Surge**, with electric arcs and sparks, and **Velocity Stream**, with fast repeating light streaks and a comet flare.
- Refined the existing Cut Prism, Optical Scanner and Edge-Lit effects for a cleaner, more consistent look.
- Improved the dock and hero progress layout so titles, bars and percentages fit together neatly at different widths.
- Made Hero Bar Glow more consistent across hero and dock progress bars.
- Removed the fullscreen button and its related code. Native window controls cannot stay visible in fullscreen on this host, so the feature could not do what it promised.
- Also introduced Dual Plasma and Spectral Caustic here. I removed both in 2.2.1 after previewing them.

## [2.1.7] — 2026-12-20

- Polished the custom fullscreen exit control so it stayed clean and easy to find when native title-bar controls were hidden.
- Made the layout update straight away when entering or leaving fullscreen.
- Documented the real fullscreen limitation instead of pretending native window controls could be kept.
- This whole feature was removed in 2.2.0.

## [2.1.6] — 2026-12-20

- Re-measured the composer against the native DeepSeek Harness layout.
- Reduced the extra space reserved beneath the dock while keeping enough room for messages to scroll clear of it.
- Kept the message fade and natural auto-scrolling behavior intact.

## [2.1.5] — 2026-12-20

- Fixed messages being hidden behind the composer after the bottom area was isolated.
- Added live bottom spacing based on the actual height of the dock and composer.
- Kept native scrolling so the last message can still reach the top of the chat area.

## [2.1.4] — 2026-12-20

- Fixed the bottom chat fade affecting the composer as well as the messages.
- Isolated the composer so only the message area fades behind it.
- Removed an extra highlight that made the sidebar and right pane look slightly misaligned.
- Fixed a stray painted box around the Workspaces tooltip area.

## [2.1.3] — 2026-12-20

- Adjusted the bottom chat fade so more of the conversation stays visible near the composer.
- Styled the empty Reports block with the same recessed glass as the rest of the theme.
- Aligned the Accent row with the surrounding settings cards.
- Fixed the hover treatment on Workspaces View Options.

## [2.1.2] — 2026-12-20

- Matched the Completion Cue, Chime Sound and Bar Style dropdowns to the Accent dropdown.
- Only the look of those triggers changed. Their behavior and the rest of the settings stayed the same.

## [2.1.1] — 2026-12-20

- Split the settings into tidy, separate glass cards so each section is easier to scan.
- Replaced the browser's plain dropdowns for Completion Cue and Bar Style with the custom glass menus.
- Added full keyboard and focus support for those menus.
- Improved sidebar and title-bar spacing and added the native title-bar hook.
- Kept the built-in and custom sound behavior from 2.1.0 unchanged.

## [2.1.0] — 2026-12-20

- Added two built-in completion sounds, now called **Pulse** and **Nova**. At the time, Nova was the default; Pulse became the default in 2.2.2.
- Added a proper Chime Sound picker alongside the existing custom sound option.
- Played built-in and custom sounds through the same volume-controlled audio path.
- Added a saved sound preference and made the custom sound feature easier to use.

## [2.0.9] — 2026-12-20

- Made the top header transparent and gave the native caption area a closer color match to the theme.
- Removed four Cards & Surface options that were doing little or nothing: Enhanced Chat & Tool Traces, Frosted Cards & Tables, Hover-Only Card Actions, and Code & Diff Opacity.
- Reordered the Run Cues controls and redesigned the custom chime picker.
- Added keyboard navigation and clearer focus handling to the sound picker.
- Gave the Test Cue button a quieter neutral look.

## [2.0.8] — 2026-12-20

- Returned user message bubbles to neutral glass and kept gemstone rims for active controls.
- Removed extra opaque gradients at the bottom of the chat, timeline and sidebar so only real glass surfaces show.
- Kept slider handles and their filled tracks together while dragging.
- Removed the Specular Rim Light slider and replaced it with one consistent edge treatment.
- Combined Dark and Light appearance settings into one shared setup.
- Made Both the default completion cue and added optional custom completion sounds stored on your device.
- Added volume control, an eight-second playback limit and safe fallback if a custom sound cannot play.

## [2.0.7] — 2026-12-20

- Gave active controls and selected items one consistent look: neutral glass with a thin gemstone-colored rim.
- Applied that look across buttons, tabs, navigation, selected chats, settings choices and other active states.
- Made unselected mode buttons easier to read.
- Tidied hover and selected states in the sidebar, Timeline, inspector and Start cards.

## [2.0.6] — 2026-12-20

- Applied the Neutral and Cool glass colors consistently to controls, menus and the inspector.
- Removed extra boxes around inspector headings and a harsh fade above the sidebar's More button.
- Improved how wallpapers show through the glass.
- Changed Dim to a simple 0–100% control, with 40% as the default.
- Removed the old Wallpaper Opacity slider while keeping existing brightness preferences intact.

## [2.0.5] — 2026-12-20

- Moved to simple three-part version numbers such as 2.0.5.
- Renamed internal classes, attributes and variables to one consistent Get Glassed! naming scheme.
- Replaced the Warm tint with pure neutral greys. Cool now has a subtle blue-grey tone.
- Brought the outer Settings panels onto the same glass colors as the theme.
- Reordered the Glass Tuning controls and removed an unnecessary edit pill.
- Kept the existing defaults and polished the work from earlier internal builds.

## [2.0.4] — 2026-12-20

- Organized the look into three clear layers: quiet glass for the shell, a shared neutral glass for cards and messages, and brighter raised surfaces for menus and popups.
- Removed stray boxes around icon-only and menu-trigger buttons.
- Made completed progress bars follow the selected gemstone color instead of a fixed teal.
- Changed fresh-install and Reset defaults to Sapphire, Standard, Neutral and Cut Prism.
- Retired the old Charged Rail style. Saved setups using it move to Cut Prism without losing other settings.
- Removed obsolete motion-observer code and kept the lighter scoped observers.

## [2.0.3] — 2026-12-20

- Brought assistant replies, tool cards, files, Inspector and Timeline boxes and Start cards into one neutral glass family.
- Gave the Start guide consistent glass cards and a simpler More tools wrapper.
- Added a rotating gemstone ring for running sessions. It pauses when the window is unfocused or hidden and stays still when reduced motion is requested.

## [2.0.2] — 2026-12-20

- Made settings defaults, limits and validation come from one central schema.
- Scoped Timeline and progress observers to the areas they actually need, reducing background work.
- Made sliders preview smoothly on the next animation frame and save only when you finish adjusting them.
- Improved reliability, recovery from bad saved data, keyboard accessibility and resilience after host updates.

## [2.0.1] — 2026-12-20

- Replaced the early water-themed progress bars with light-and-metal effects.
- Added the first Bar Style choices and the controls that are still used today: Bar Animation Mode, Motion Speed, Hero Bar Glow and 100% Completion Sweep.
- Fixed the seam where the dock and composer meet.
- Fixed sidebar clipping after opening an earlier chat and cleaned up a mismatched corner on user message bubbles.

## [2.0.0] — 2026-12-19

- Released the first unified version as **Get Glassed!**, with Dark and Light as the two looks.
- Added the small read-only version pill beside the settings title.
- Added the gemstone accent palette with a cleaner custom color editor.
- Organized settings into five collapsible sections and simplified the card header.
- Moved to storage schema v6 under the new Get Glassed! key and migrated earlier saved settings automatically.

## Earlier development milestones

Before 2.0.0, the theme grew through a series of internal milestones. It was not yet published under separate release numbers.

- **Foundations.** Started with dark and light glass materials, theme overrides for the host interface and simple motion-only progress effects.
- **Wallpapers.** Added local PNG, JPEG and WebP images, secure image links, on-device storage and a one-time canvas blur so the background stays smooth and private.
- **Tuning and controls.** Added glass density presets, Dark and Light tuning, opacity and vignette controls, reading protection, tint choices and live slider previews.
- **Glass system.** Built shared surface styles for the sidebar, cards, messages, menus and the combined dock-and-composer island.
- **Motion and cues.** Added animated progress effects, optional glow and completion sweeps, completion pulses and chimes, and controls for when and how fast they play.
- **Polish.** Reworked the Light palette into a deeper brushed-silver finish, matched native geometry and spacing, and improved contrast and readability.
