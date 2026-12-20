# Changelog

A plain record of what changed in each release of Get Glassed!. Newest first.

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
