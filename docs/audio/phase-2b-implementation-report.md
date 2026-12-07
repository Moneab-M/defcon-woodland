# Phase 2B shared prerecorded audio implementation report

December 3, 2026 · `feature/rooted-ui-integration-v2` · HEAD `1b58488`

## 1. Infrastructure reviewed

- Rooted mounts the existing `PrerecordedAudioProvider` inside `BrowserRouter` and `LanguageProvider` in `src/main.jsx`. The provider already exposes shared playback state, unavailable feedback and elapsed time for captions. `ImageAudioButton` resolves description paths through `imageAudio.js`. `TreeAudio` uses the `treeAudio.js` recording flags and keeps its transcript readable before and during playback.
- Home, About, Ecosystem and Natural Burial still have their Rooted page-level read-aloud handlers. About also has separate legacy image-description and ambient handlers. The shared accessibility settings control text size, contrast and line spacing. The section button uses Rooted’s shared button classes and the Phase 1 focus outline.
- `64abacc` supplied the language-specific section filename convention, reusable button, bilingual control labels and dialog-close precedent. Its resolver still listed Home `full` after the files were removed. `73b7326` supplied the established About spotlight, detail and timeline IDs. The Phase 1 card plan and reconciliation were checked against the Phase 2A production standard and recording verification.

## 2. Files created and modified

| File | Change |
| --- | --- |
| `src/audio/sectionAudio.js` | Added the explicit page and section IDs, publication registry and language-specific resolver. |
| `src/Components/SectionAudioButton.jsx` | Added the shared native play/stop control and unavailable status. |
| `src/context/PrerecordedAudioContext.jsx` | Extended lifecycle, route and language cleanup, and playback attempt isolation. |
| `src/Components/ImageAudioButton.jsx`, `src/Components/TreeAudio.jsx` | Replaced per-control language watchers with scoped source-change and unmount cleanup. |
| `src/i18n/en.js`, `src/i18n/fr.js` | Added localized section play, stop and unavailable strings. |
| `cypress/components/section-audio-button.cy.jsx` | Added resolver and button tests plus shared-provider integration tests. |
| `cypress/e2e/prerecorded-audio.e2e.cy.js` | Added production-route bilingual unavailable-audio coverage. |
| `docs/audio/phase-2b-implementation-report.md` | Recorded implementation and verification. |

The two uncommitted Phase 2A documents and existing Cypress screenshots were preserved. Page content, simulation features, the existing image and tree resolvers, and Mi’kmaq content retain their baseline behavior.

## 3. Registry and control

The resolver uses 35 explicit section IDs across the four reference pages. A section can resolve to `/audio/sections/<pageId>_<sectionId>_<language>.mp3` only when its exact English or French language is present in `PUBLISHED_SECTION_AUDIO`. That registry is empty while the recordings await listening and publication approval. The retired Home `full` ID is excluded. No MP3s or placeholders were added or edited. The section control remains available for later integration into Rooted pages and popups.

The button passes the selected language directly to the audio resolver. Missing approvals, unknown IDs and unsupported languages yield a visible localized notice associated with the focusable button. A registered file that fails to play updates a polite live status and can be retried. The English or French label names the action and can include the caller’s localized section title. The control uses Rooted’s 44 px minimum targets and native keyboard behavior. Mi’kmaq uses the established text fallback policy and resolves no section recording. There is no cross-language audio substitution or speech synthesis path in the section control or provider. Tests inject a controlled recording registry while production uses the empty registry.

## 4. Playback lifecycle

The existing provider stops and releases the current media before starting another attempt. The same control stops its active recording, and the next play starts from zero. The provider resets elapsed time and clears the active ID on stop, end or failure. Each attempt owns its media element and callbacks, so a superseded attempt’s media events or rejected promise cannot change the newer state. Synchronous media errors and rejected promises use the same unavailable feedback.

The provider stops on selected-language changes and React Router location changes, including navigation between public pages. Controls release their playback when unmounted or when their bound ID or file changes. A future dialog can explicitly call `stop(getSectionAudioId(pageId, sectionId))` on close, including when its control stays mounted. Scoped cleanup leaves the recording for a different ID playing. Unscoped `stop()` clears the whole provider.

## 5. Test evidence

The browser runs used Cypress 15.7.1 with headless Electron 138 on macOS.

| Verification | Passed / total | Failed |
| --- | ---: | ---: |
| Targeted components across 14 specs | 99 / 99 | 0 |
| Phase 1 shared infrastructure subset within the targeted run | 61 / 61 | 0 |
| New section registry and control tests within the targeted run | 4 / 4 | 0 |
| New shared-provider integration tests within the targeted run | 7 / 7 | 0 |
| Existing image audio, tree audio and translation parity tests within the targeted run | 27 / 27 | 0 |
| Full component suite across 42 specs | 194 / 238 | 44 |
| Full E2E suite across 11 specs | 40 / 40 | 0 |
| Production build | Passed | 0 |

```sh
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --spec 'cypress/components/{section-audio-button,image-audio-button,tree-audio,i18n-keys,accessible-names,confirmations,header-responsive,map-accessibility,map-text,map,navi,page-title,targets-focus-skip,use-text}.cy.jsx' \
  --config 'screenshotsFolder=/private/tmp/wood-phase2b-targeted-screens,video=false'
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --config 'screenshotsFolder=/private/tmp/wood-phase2b-full-ct-screens,video=false'
npm run build
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --project . \
  --config-file /private/tmp/wood-phase2b-preview.cjs
```

The temporary E2E config served `dist` through Vite Preview at `http://127.0.0.1:5191`, with a 20-second page-load timeout. All Cypress screenshots were directed to temporary directories. The final browser runs had no pending or skipped tests. The final production build transformed 207 modules in 4.47 seconds with Vite 7.2.4 and produced the same application bundle exercised by E2E. The existing browser-data and chunk-size warnings were present. Cypress reported a non-blocking macOS utility warning.

The new section component cases verify exact ID and language resolution, focus and keyboard play/stop, unavailable feedback, and a native media 404. The provider cases verify a single stream across section, image and tree controls, restart and end, scoped dialog close, control and provider unmount, language and route cleanup, and isolated synchronous errors, rejected promises and late events. These are supporting checks for SCRUM-119. The bilingual Talking Trees E2E case verifies the unavailable announcement, usable transcript and absence of playback or speech requests. It provides supporting evidence for SRS ID106. The approved STPP cases were not executed.

A Node assertion check used only the historical filenames from `git ls-tree -r --name-only 73b7326 -- public/audio/sections`. All 70 reference paths resolved with in-memory fixture approvals. Both retired Home paths were rejected even with fixture approval. The production resolver returned `null` for all 72 paths.

The first four-spec component run passed 36 of 38 tests. The two failures were in new test setup. The rerun sent a native Enter event through Chromium’s input API and separated a Cypress attribute assertion from the following click. The first full E2E run passed 39 of 40. The new transcript comparison needed a static alias to keep the original English value after changing languages. The final runs retained the intended assertions.

## 6. Regressions and limits

The full component suite reproduced the same 44 inherited failing test identities as Phase 1. The comparison used the preserved Cypress screenshot filenames, with duplicate snapshots and the earlier resolved confirmation failure excluded. The 11 new component tests account for the increase from 183 to 194 passes. The 39 Phase 1 E2E cases and the new unavailable-audio case passed. No new failing test identities were found.

Legacy public-page speech and About’s separate legacy image and ambient paths remain outside the shared player. They require their own integration decision before those controls join shared playback. The new SectionAudioButton is exercised in Cypress component mounts. Public E2E exercises unavailable audio on the real Talking Trees route while production section narration awaits approval. Playback timing, successful starts and race conditions were verified with controlled media. The missing-file component case used the native browser media element with a controlled HTTP 404.

`git diff --check` passed. `git status --short` showed the Phase 2B files listed above and the pre-existing untracked files. The two Phase 2A documents and all 98 existing Cypress screenshot files matched their starting hashes. HEAD remains `1b58488`.

## 7. Before the first production recordings

Listen to each candidate against the approved visible passage and record approval per language. Confirm which headings, list labels and short summaries belong in each clip. Reconcile French wording with the actual Rooted passages and obtain fluent Canadian French review. Resolve any outstanding loudness exceptions and approve rights and credits before import. Add only the approved files and their exact language entries to the publishing registry. Verify successful real playback and missing-audio behavior against the built site.

## 8. Recommended Phase 2C scope

Start with a small main-page batch from the Phase 2A shortlist after listening and publication approval. For each selected control, align the visible Rooted passage with the approved recording and replace that control’s legacy read-aloud handler with the shared section button. Exercise the flow in English and French, including the unavailable state if only one language is ready. Verify matched wording, keyboard controls, language and route cleanup, and real MP3 playback. Keep the 13-card popup redesign and recording decisions for image descriptions, Map and Talking Trees in their respective later work.
