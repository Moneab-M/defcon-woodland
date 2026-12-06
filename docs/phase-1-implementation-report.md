# Woodland Conservation website Phase 1 implementation report

December 2, 2026

## A. Executive summary

Phase 1 reconnected the Talking Trees and unknown-route experiences within Rooted, restored bilingual document titles and shared accessibility controls, and prepared the prerecorded-audio and card work for review. The seven original Rooted pages continue to render through their existing page components.

## B. Starting and ending repository state

| Item | Start | End |
| --- | --- | --- |
| Working directory | `/Users/sharwenahmed/Desktop/defcon-woodland-rooted-v2` | Same active worktree |
| Branch | `feature/rooted-ui-integration-v2` | Same branch |
| HEAD | `4ea1520` · Initial UI and simulation preview | Same commit |
| Working tree | Clean | Uncommitted Phase 1 source, Cypress and documentation changes |
| Reference | `ea2ccc7` · PR #40 merge | Read from Git along with the named audio and About Story commits |

Before editing, `pwd`, `git status --short --branch`, `git rev-parse --short HEAD` and `git worktree list` confirmed the requested baseline. All six reference worktrees retained their original registrations and HEADs. A temporary export of `4ea1520` supplied the isolated test baseline.

## C. Implementation and file list

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Mounts titles and language feedback, adds the skip link and one main destination, and registers the restored routes. |
| `src/Components/PageTitle.jsx` | Handles the Natural Burial aliases, decoded tree links, unknown routes and language updates. |
| `src/Components/navi.jsx` | Localizes navigation and social-link names, identifies the current page, adds mobile disclosure semantics and Escape handling, and increases selected header and footer control targets. |
| `src/Components/LanguageSelector.jsx` | Localizes the group name and gives each language pill a 44 px minimum target. |
| `src/Components/LanguageChangeMessage.jsx` | Uses a persistent polite status region for English and French selections, shows a dismissible confirmation and restores focus to the previous control when dismissed. |
| `src/Components/GentleMessage.jsx` | Lets a separate live region announce the language confirmation once, while retaining the original announcements for other messages. |
| `src/Components/AccessibilityButton.jsx` | Restores localized open/close names, disclosure state and the controlled panel ID. |
| `src/Components/AccessibilityTab.jsx` | Associates each display setting with its visible label. |
| `src/i18n/useText.js` | Bridges EN/FR dotted-key lookups to the current structured store with the legacy dictionaries as a per-key fallback. |
| `src/i18n/en.js` | Adds English names for the main navigation and its open-menu action. |
| `src/i18n/fr.js` | Adds French names for the main navigation and its open-menu action. |
| `src/index.css` | Restores shared focus outlines and reduced-motion rules, with a sticky-header scroll offset. |
| `src/pages/About.jsx` | Applies the existing motion preference hook to its two programmatic scroll actions. |
| `src/pages/MapView.jsx` | Adds the Talking Trees discovery link, localized attribution, a polite status region and named markers. Keeps Leaflet layers below the header. |
| `src/pages/NaturalBurial.jsx` | Removes the duplicate main landmark wrapper while retaining the current layout classes. |
| `cypress/components/accessible-names.cy.jsx` | Checks social links in the current footer and the localized settings disclosure. |
| `cypress/components/confirmations.cy.jsx` | Checks persistent announcement text and keyboard focus after dismissing the confirmation. |
| `cypress/components/header-responsive.cy.jsx` | Checks navigation behavior from 320 through 1,280 px, including the 1,120 px desktop breakpoint. |
| `cypress/components/map-accessibility.cy.jsx` | Mounts with a router and checks keyboard-accessible marker names in the current Rooted wording. |
| `cypress/components/map-text.cy.jsx` | Mounts with a router and checks the current bilingual map-controls, GPS notice and attribution text. |
| `cypress/components/map.cy.jsx` | Mounts with a router and verifies the visible Rooted location control. |
| `cypress/components/navi.cy.jsx` | Verifies exactly seven primary links in both languages and retains the language-switch timing check. |
| `cypress/components/page-title.cy.jsx` | Adds coverage for the hyphenated burial alias and trailing slash. |
| `cypress/components/targets-focus-skip.cy.jsx` | Mirrors the production provider order for App mounts. |
| `cypress/components/use-text.cy.jsx` | Verifies the canonical store, legacy fallback, placeholders and the existing legacy Mi’kmaq behavior. |
| `cypress/e2e/about.e2e.cy.js` | Uses the configured test server for existing About assertions. |
| `cypress/e2e/contact.e2e.cy.js` | Uses the configured test server for existing Contact assertions. |
| `cypress/e2e/ecosystem.e2e.cy.js` | Uses the configured test server for existing Ecosystem assertions. |
| `cypress/e2e/gallery.e2e.cy.js` | Uses the configured test server for existing Gallery assertions. |
| `cypress/e2e/home.e2e.cy.js` | Uses the configured test server for existing Home assertions. |
| `cypress/e2e/map.e2e.cy.js` | Uses the configured test server for existing Map assertions. |
| `cypress/e2e/natural-burial.e2e.cy.js` | Uses the configured test server for existing Natural Burial assertions. |
| `cypress/e2e/spec-copy-1.cy.js` | Uses the configured test server for the existing local smoke test. |
| `cypress/e2e/shared-infrastructure.e2e.cy.js` | Adds production-browser coverage of routing, bilingual titles and feedback, landmarks, first-tab focus, mobile navigation, and reduced-motion scrolling. |
| `docs/audio/phase-1-reconciliation.md` | Records current and source English/French text, files, status, reconciliation decisions and proposed scripts. |
| `docs/phase-1-card-integration.md` | Maps approved cards to photos, copy and recordings and defines the shared interaction and acceptance tests. |
| `docs/phase-1-implementation-report.md` | Records implementation details, baseline and final checks, and the Phase 2 handoff. |

## D. Routing and accessibility

- The seven original destinations remain `/`, `/about`, `/ecosystem`, `/gallery`, `/naturalburial`, `/map` and `/contacts`. React Router’s case-insensitive match preserves `/NaturalBurial`. The hyphenated alias `/natural-burial` renders the same page and sets the same title and active navigation state.
- The Map links to `/trees`, which lists four known tree routes at `/trees/:treeId`. Individual tree titles use the localized species name. An unknown tree ID shows the tree recovery state and link to the list. Other unmatched paths show the localized off-trail page and focus its heading. The client-side fallback was exercised through Vite’s SPA history fallback.
- The Rooted header retains its link order, pill design, theme and language selector. Desktop links switch to the disclosure below 1,120 px to fit the language targets. At widths below 360 px, the brand mark keeps the home link identifiable and its text remains available to assistive technology.
- The first ordinary keyboard tab reaches the localized skip link, which moves focus to the single main landmark. Shared controls have visible focus in light and dark modes. CSS respects reduced motion, and About’s section jumps use immediate scrolling under that preference. The Map status remains an on-page polite region and Leaflet’s keyboard-focusable markers use the current localized names.
- Camera, GPS and audio components were exercised only where Cypress used test doubles or checked their UI. Live camera scanning, site GPS proximity and real Talking Trees playback remain later verification work.

## E. English and French compatibility

Rooted’s `usePageText` continues to read `MULTILINGUAL_CONTENT_STORE`. An English or French `useText` lookup resolves the structured store first, then the selected language’s legacy dictionary for that key, then English when the key is missing. This preserves existing tree, status and recovery keys without moving the Rooted page copy or maintaining a second set of new shared strings. Placeholders and array values still work. The production provider order was already `BrowserRouter → LanguageProvider → PrerecordedAudioProvider` and the application entry point retains that order.

The existing Mi’kmaq content, selector and structured verification implementation remain in place. Legacy dotted keys still follow their original separate verification and English fallback behavior. Phase 1 made no verification determination about the language.

## F. Audio reconciliation

The [audio inventory](audio/phase-1-reconciliation.md) contains exact current and source passages where available, filenames, the availability check and language-specific reconciliation decisions for all 35 existing EN/FR section pairs. It also includes 34 missing or conditional entries, four Talking Trees placeholder pairs and three image-description placeholder pairs within that count. The two full-page Home tracks remain retired.

All 70 active reference MP3s decoded. About Story has documented recording input and order. The other section references provide historical source text tied to code mappings and audio assets. Listening confirmation is pending before text replacement or reuse. The client review items include the differing impact metrics, Mission photo and description mismatch, timeline details, the French coyote sentence and the Natural Burial description of tree pod burial as a concept. The proposed phase preserves important new material beside the matching narration.

## G. Thirteen-card integration

The [card integration plan](phase-1-card-integration.md) covers About’s Red Maple, Chickadee, Deer and Bracken Fern, Ecosystem’s Heron, Deer, Coyote, Flora, Fauna and Fungi, and Natural Burial’s Types, Markers and Locations. It identifies the available images, pending dedicated imagery and details, reference transcripts and new recording slots. One shared card presentation, one reusable detail dialog, and the existing shared player provide the small reusable architecture. Dialog focus, Escape, focus restoration, localized labels, image alt text and independent audio controls are part of the acceptance criteria.

## H. Test results

### Final verification — December 2, 2026

| Verification | Total | Passed | Failed |
| --- | ---: | ---: | ---: |
| Original Rooted component baseline (4ea1520) | 224 | 125 | 99 |
| Phase 1 full component suite | 227 | 183 | 44 |
| Targeted Phase 1 component suite (subset) | 61 | 61 | 0 |
| Final full E2E suite | 39 | 39 | 0 |
| Manual browser checks | 14 | 14 | 0 |
| Manual keyboard accessibility checks | 6 | 6 | 0 |

Production build: PASS. Vite 7.2.4 transformed 207 modules
and completed in 10.70 seconds.

The component failure count decreased from 99 to 44,
a net reduction of 55 failures (55.6%).

All 44 remaining failing test identities also failed in
the original baseline. Of these, 39 retain identical
failure messages, four retain the same language-control
obstruction with updated button styling, and one reaches
a later tree-animation assertion.

No newly failing test identities were identified.
This does not establish the absence of untested regressions.

The final E2E suite includes 23 shared-infrastructure tests.
Eight additional tests verify English/French switching
on Home, Contact, Gallery and Natural Burial at 320px
and 1440px. All eight passed using the actual application
header without forced clicks.

The older component tests mount LanguageSelector separately
from the production Navbar, explaining the likely source
of their inherited overlap failures under test conditions.

A language-confirmation overlap discovered during targeted
testing was corrected by adding relative positioning and
z-10 to its wrapper. Confirmation dismissal and keyboard
focus restoration subsequently passed.

No tests were skipped or left pending.
Tracked changes passed git diff --check.

### Remaining component failures and proposed follow-up

| Area | Failures | Follow-up |
| --- | ---: | --- |
| Legacy component language-selector mounts | 4 | Reconcile test fixtures during affected page work |
| Public-page text and audio | 9 | Phase 2 |
| Card and dialog accessibility | 5 | Phase 3 |
| Map location and Talking Trees | 13 | Phase 4 |
| Tree animation and reduced motion | 3 | Phase 4 |
| Forest Waiting animation | 2 | Phases 4-5 |
| Slideshow controls and reduced motion | 3 | Phases 5-6 |
| Contact translations and status messages | 5 | Phase 6 |
| Total | 44 | |

These failures remain open. Their assignment to later
phases does not waive the associated requirements.

### Non-blocking warnings and limitations

- Outdated baseline-browser-mapping and Browserslist data.
- Main JavaScript bundle: 643.90 kB, gzip 203.11 kB.
- Four large photographs total approximately 35.96 MB.
- Cypress reported non-fatal macOS utility warnings.
- Performance optimization and dependency maintenance
  are proposed for Phase 7.
- Existing audio streams have not been listening-verified.
- Client content approvals and live-system verification
  remain outstanding.
- Component and browser checks do not constitute a complete
  accessibility compliance audit.

Phase 1 is recommended for acceptance within its scoped
shared-infrastructure objectives, subject to project
member approval. Full website acceptance remains pending.


## I. Remaining issues

- Human listening and the project member’s approval are needed before promoting the original French passages and activating recordings. An on-device speech-model check returned no installed recognition locales.
- Approvals are pending for impact metrics and timelines, relevant photos and local claims, the Natural Burial wording and which additional editorial passages should be narrated. The Ecosystem fauna and fungi imagery and expanded detail scripts are outstanding. The Deer dialog may share the approved About detail and recordings.
- The audio controls in the current Rooted public pages, the existing Talking Trees placeholders and the full 13-card implementation remain later-phase work. Gallery storage, contact OTP, live camera and site GPS were outside live-system verification.

## J. Recommended Phase 2 implementation

1. Listen to each mapped reference clip with the corresponding EN/FR source in the inventory. Confirm headings and exact spoken scope. Reuse English where the written text matches and use the original recorded French for the corresponding written passages. Keep client-approved additions adjacent or assign them their own recording IDs.
2. Import the approved MP3s. Adapt the reference section resolver and section audio button to the existing player and current Rooted structured content. Keep image and Tree playback mappings distinct. Treat missing files as unavailable and leave the retired Home pair outside the active map.
3. Wire English and French playback into the existing page and card positions. Verify identical spoken and visible text, language switch and navigation cleanup, conflict-free playback, labels, and missing-file feedback. Record approved additions through the project member’s recording workflow.

## K. Scope and repository confirmation

All Git commits, pushes, merges, resets, stashes, rebases, cherry-picks and Jira updates during Phase 1 total zero. File edits were confined to the active worktree and disposable local test scratch. The other six worktrees were preserved. The implementation ends with Phase 1 and awaits the project member’s review.
