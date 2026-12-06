# DEFCON Woodland · Talking Trees immersive upgrade

December 5, 2026 · CSCI 3428 Software Engineering · `feature/rooted-ui-integration-v2`

## Repository baseline

The Talking Trees work started at `9ca9eda63a56b1f25c425c1fe33ea02b7387ca36`, aligned with `origin/feature/rooted-ui-integration-v2`. The workspace was already dirty. The initial status listed 24 modified tracked files and 21 untracked paths. This included the ongoing accessibility styling, shared player transport controls, an untracked Immersive Trail component, 196 staged MP3s, five provisional review photographs, a manual Cypress component spec, and 17 prior screenshot directories.

| Initial tracked area | Files |
| --- | --- |
| Components | `AccessibilityButton.jsx`, `AccessibilityTab.jsx`, `DetailDialog.jsx`, `LivingForestTwin.jsx`, `NarrationButton.jsx`, `QrScanner.jsx`, `TreeAudio.jsx`, `TreeKnotHole.jsx`, `TreeNearbyPrompt.jsx`, `navi.jsx` |
| Audio and styles | `src/context/PrerecordedAudioContext.jsx`, `src/index.css`, `tailwind.config.js` |
| Pages and styles | `About.jsx`, `Contact.jsx`, `Ecosystem.jsx`, `Gallery.css`, `Gallery.jsx`, `Home.jsx`, `MapView.jsx`, `NaturalBurial.css`, `NaturalBurial.jsx`, `TalkingTrees.jsx`, `TreePage.jsx` |

The original untracked paths were `cypress/components/section-audio-manual.cy.jsx`, `src/Components/ImmersiveTrail.jsx`, `local-audio/`, `src/assets/review/`, and the following directories under `cypress/screenshots/`.

```text
about-text.cy.jsx             about.cy.jsx                 confirmations.cy.jsx
contact-text.cy.jsx           dialogs-keyboard.cy.jsx      ecosystem-text.cy.jsx
forest-waiting.cy.jsx          gentle-messages.cy.jsx      home-text.cy.jsx
location-fallback.cy.jsx      natural-burial-text.cy.jsx   reduced-motion.cy.jsx
shared-text.cy.jsx            talking-trees-flow.cy.jsx    tree-character.cy.jsx
tree-easter-egg.cy.jsx        tree-nearby-prompt.cy.jsx
```

## Character and scene design

Each character is an original layered SVG. The shared drawing has separately articulated branches, trunk, crown, brows, eyes, pupils and mouth. Species configurations supply the silhouette, bark, foliage, expression height, timing and gesture range. The scenes add a backlit sky, distant trees, middle-ground ridges and foreground branches. All dialogue and controls sit on opaque Rooted surfaces. The roster links use static previews of the same artwork.

| Tree | Appearance | Character movement |
| --- | --- | --- |
| Yellow Birch | Rounded golden canopy, small oval leaves, pale bronze trunk, curls and marks across the bark | Friendly wave, gentle sway and a short lift and nod |
| Red Maple | Broad amber canopy, lobed maple leaves and softly rounded branch tips | Faster, wider wave and a larger greeting lift, with a drifting maple leaf in the scene |
| Red Spruce | Narrow evergreen silhouette, overlapping tiers and a hanging cone | Lively gestures and a curious tilt |
| Eastern White Pine | Tall trunk, spreading layers and fine needle clusters | Slower wave and sway with calm, restrained reactions |

## Animation and narration

| State | Behaviour |
| --- | --- |
| Idle | Species-timed crown and body motion, gentle branch shifts, glances and occasional blinking |
| Welcome | The page begins with a bounded wave and rise, then returns to idle |
| Attention | A fine pointer can shift the pupils within a small range. Pointer exit resets their position |
| Speaking | The shared player's actual start event or resolved play request enables mouth, brow, canopy and branch motion |
| Paused | Mouth and speaking gestures stop. The character holds a relaxed listening expression |
| Happy reaction | The accessible avatar target triggers a wave and smile without requesting audio |
| Topic selection | The crown tilts and the character changes expression while the dialogue updates |
| Story completion | Exploring all topics or reaching the real end of a recording triggers a short celebration. Audio failures and manual stops return the character to an idle pose |

The shared provider tracks the active, actually playing and paused states. It delivers a scoped completion callback only for the current attempt. Full-story controls offer play, pause, resume, replay, stop and volume. A replay starts from the beginning and pause preserves position. Tree captions still use cues when a recording has verified timing. The eight provisionally staged recordings have no verified cue sheet. Their full transcript is available in both languages. Mouth movement is driven by playback state. Phoneme timing and amplitude analysis remain unavailable.

The four tree routes retain their existing full-story recording IDs and filenames. The local-audio server serves those files in opt-in mode. Production continues to require an approved manifest entry. The story panel distinguishes written choices from the shared full-story control. A topic can be read while the recording is playing or paused.

## Topics, hotspots and progress

The dialogue starts with the existing greeting. The visitor can explore five written topics for each species in English or French. Foliage, bark and branch buttons highlight the corresponding artwork and display a short identification explanation. The labels say Leaves for deciduous trees and Needles for conifers. A second activation or Clear highlight dismisses the explanation.

The local, in-memory progress counter records explicitly explored topics for the open tree. The QR scanner and scan-based milestones retain their existing storage and navigation. Opening a page, choosing a topic or playing its audio does not mark a physical tree as found. The existing facts and full transcript remain readable. [Exact proposed English and French recording scripts](topic-recording-scripts.md)

## Forest sound and trail integration

Talking Trees reuses the Twin's procedural Web Audio wind and birdsong. The sound toggle is off at entry. The selected volume applies to one shared output for wind and birds. Actual narration applies a multiplier of `0.2` to that output. Pausing, stopping, finishing or losing playback restores the selected level. Switching forest sounds off closes the context. Leaving the tree scene also clears the timer and closes the context. The bird timer skips hidden browser tabs.

The existing Immersive Trail, including its welcome chime, reuses the upgraded character and shows the current tree greeting beside its playback controls. That character responds to actual playing, pause and completion. Map retains its accepted GPS tracking and manual mode. The existing three-metre proximity rule, one automatic attempt per eligible story per session, optional landmarks, and release on exit are unchanged. Yellow Birch is the only currently mapped tree. The other species are available through the roster and existing QR routes. Browser rejection leaves a visible replay control. Background and locked-screen behavior varies by device.

## Accessibility and responsive behavior

The scene uses existing Rooted page colors, Calibri preference, text size and line-spacing settings. The narrative and all choices use native controls. Motion can be turned off from the scene and trail. System reduced motion disables the decorative motion and pointer tracking, and the visibility state suspends scene animation while the tab is hidden. The face still shows the current expression. The shared header compresses the brand to its accessible logo at narrow sizes so language, appearance and menu controls stay in bounds.

The tested default dialogue colors give a 15.78:1 light-mode ratio (black on `#E6DFCB`) and an 11.23:1 dark-mode ratio (`#FFF4B0` on `#38332A`). The adjoining panel ratios are 21.00:1 and 13.91:1. These are checks of the scene and dialogue tokens under the default themes.

English and French have separate localized dialogue, controls and status text. The Mi’kmaq route keeps its existing educational layout, copy, recording availability and verification flag. The new conversation, hotspot, progress and scene controls require verified Mi’kmaq copy before expansion. The existing Mi’kmaq page uses a static rendering of the updated character.

## Scene screenshots

The captures use the local production preview. Desktop screenshots show the same selected habitat topic across the four species. The mobile capture shows a French Red Maple topic in dark mode.

| Scene | Screenshot |
| --- | --- |
| Yellow Birch, desktop in light mode | [Yellow Birch](screenshots/yellow-birch-1-desktop.png) |
| Red Maple, desktop in light mode | [Red Maple](screenshots/red-maple-1-desktop.png) |
| Red Spruce, desktop in light mode | [Red Spruce](screenshots/red-spruce-1-desktop.png) |
| Eastern White Pine, desktop in light mode | [Eastern White Pine](screenshots/white-pine-1-desktop.png) |
| Red Maple, 390 px in dark mode | [French mobile scene](screenshots/red-maple-mobile-dark.png) |

## Files changed for this upgrade

| Area | Files |
| --- | --- |
| Characters and scene | `src/Components/TreeCharacter.jsx`, `TreeCharacter.css`, `TreeKnotHole.jsx`, `TreeAdventure.jsx`, `TreeAdventure.css`, `usePageVisibility.js` |
| Pages and integration | `src/pages/TalkingTrees.jsx`, `src/pages/TreePage.jsx`, `src/Components/ImmersiveTrail.jsx`, `navi.jsx` |
| Shared audio and ambience | `src/context/PrerecordedAudioContext.jsx`, `src/Components/TreeAudio.jsx`, `NarrationButton.jsx`, `TreeAmbience.jsx`, `LivingForestTwin.jsx`, `src/audio/forestSoundscape.js` |
| QR waiting presentation | `src/Components/ForestWaiting.jsx`, `ForestWaiting.css` |
| Localization | `src/i18n/en.js`, `src/i18n/fr.js`, `src/i18n/treeAdventure.js` |
| Cypress additions | `cypress/components/tree-adventure.cy.jsx`, `cypress/e2e/talking-trees-adventure.e2e.cy.js`, `cypress/local-audio/talking-trees-adventure.spec.js` |
| Cypress existing checks updated | `forest-waiting.cy.jsx`, `header-responsive.cy.jsx`, `location-fallback.cy.jsx`, `talking-trees-flow.cy.jsx`, `tree-character.cy.jsx`, `tree-easter-egg.cy.jsx`, `tree-nearby-prompt.cy.jsx` under `cypress/components/` |
| Deliverables | This report, the [topic recording scripts](topic-recording-scripts.md) and the five screenshots |

The final workspace remains at `9ca9eda`. The final short status has 35 modified tracked files and 35 untracked path entries. The tracked diff against HEAD includes the accepted work already present at the start. Audio and image approval remain client decisions before release.

## Automated verification

The targeted Cypress work ran in Electron 138 with Cypress 15.7.1. Component tests exercised the avatar states and palette, pointer and keyboard reactions, topic discovery, hotspots, reduced motion, transcript, QR scanner, scan milestones, nearby prompts, location fallback, shared audio and the header. The native runs used the real browser media element, decoded each of the four tree recordings in both languages, and checked actual time advancement, pause, resume, replay, volume, completion, media failure, scoped cleanup, forest sound level and GPS behavior. The rendered production preview was checked at 320, 390, 1180 and 1440 CSS pixels across the different cases. Header component tests also exercised intermediate widths.

| Final verification | Result |
| --- | --- |
| Targeted Cypress components | **123/123 passed** across 17 specs |
| Cypress with the opt-in local-audio server | **15/15 passed**, including all eight native tree recordings and simulated-GPS trail and manual Map flows |
| Cypress against the production preview | **9/9 passed** across the adventure, unavailable narration and Map specs |
| Screenshot recapture | **6/6 passed** in the repeated adventure spec, counted within the nine production-preview cases |
| Production build | `npm run build -- --outDir /private/tmp/wood-trees-production-verified` completed |
| Workspace whitespace | `git diff --check` completed with no output |

The final Cypress suites had zero skipped or pending cases. The playback tests use real browser playback with local files. The GPS and browser-permission scenarios use browser test fixtures.

The first component run had 17 failures in 109 cases. The failures exposed stale Map label and GPS mocks, the removed QR waiting stylesheet, a test action taken before the welcome timer started, and an audio hit-test that queried below the visible viewport. Follow-up runs refreshed the fixtures, restored bounded waiting motion and exercised the controls in view. Two intermediate header cases expected inline links at 1120 and 1280 pixels. The existing accepted 1440-pixel breakpoint is now tested on both sides, including the 390-pixel overflow fix.

The first native run had three failures because its synthetic range changes bypassed React's input handler. The follow-up dispatched input events through the browser's native value setter. Two concurrent-run page-load timeouts were superseded by a clean serial native run. The initial browser run targeted the already running local-audio dev server, so its unavailable-media assertions failed there. Those assertions passed against the production build. The in-app Browser connection was unavailable and screenshots were captured with Cypress.

## Publication checks and remaining verification

The production build completed with 45 files and zero MP3s. The build contains none of the five provisional review filenames and no local-audio staging URLs. Production-preview checks requested representative URLs for a provisional tree MP3, an unpublished tree MP3, a staged Home section and a review photograph. The requests returned no audio or image content. SHA-256 comparison across the local-audio tree confirmed the same 196 MP3 paths and bytes before and after the work (174 section, 14 image and eight tree recordings). The existing Cypress screenshots were preserved.

The automated browser tests used native playback of the supplied provisional MP3s. GPS positions, permission denial and autoplay rejection were simulated. Mobile browser background behavior, GPS in the woodland and client listening approval remain manual verification. The new spoken topic files are pending script approval and recording. The application build retains its existing large-chunk advisory and Browserslist data warning.

## Manual acceptance checklist

- [ ] On desktop and mobile, open the four trees from the roster. Check species silhouettes, readable dialogue, welcome gestures, the avatar button and the knot-hole.
- [ ] Use keyboard and touch to select each topic, explore the hotspots, dismiss a highlight, read the facts and open the transcript. Confirm that written choices do not start audio and that the QR found count stays independent.
- [ ] With opt-in local audio, listen to each full story in English and French. Try pause, resume, replay, stop, volume, language change and navigation. Watch the character's mouth when playback pauses or ends.
- [ ] Turn on forest sounds, change the level, start a story and stop it. Check ducking and full restoration. Turn forest sounds off before playing another story.
- [ ] Enable system reduced motion, then repeat the topics, audio and keyboard controls. Try the page motion toggle separately.
- [ ] On a safe, marked path at the mapped Yellow Birch, test the consent flow, manual replay if autoplay is blocked, once-per-session behavior and stopping GPS on exit. Compare the simulated tests with at least one supported mobile browser.
- [ ] Review the proposed illustrations, bilingual education copy, voice recordings and topic scripts with the client before publication.
