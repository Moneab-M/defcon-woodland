# DEFCON final release corrections

CSCI 3428 · Saint Mary’s University · Sharwen Ahmed · December 6, 2026

## Candidate and review

The working branch is `feature/rooted-ui-integration-v2`, tracking `origin/feature/rooted-ui-integration-v2` for PR #43. Initial HEAD and the fetched tracking branch were both `afdb117bb6b0fb6fa340b3823d3401b6867b6298`, with zero commits ahead or behind. No tracked files were modified at intake. Existing untracked screenshots, the local audio staging directory and the local review JPEGs were preserved.

| Reviewer | Finding | Candidate disposition |
| --- | --- | --- |
| Moneab | 280/283 component tests passed on `8cd2895`. Three failures involved photographs. | Resolved in the candidate. The three failing assertions passed without changing their component tests. |
| Moneab | Qualified Mi’kmaq dialect verification was missing. | Partially resolved. The app accurately labels the visible drafts and disables Mi’kmaq narration. SRS ID 410 remains open. |
| Moneab | Home quotation and attribution, event dates, and the Coastal Yellow Birch wording and flagship designation had insufficient support. | Retained at Sharwen’s direction with their recorded passages. The claims are awaiting team acceptance and independent verification. |
| Moneab | Ecological statistics could be read as actual site figures. | Resolved in the interface. Both simulation views identify the figures as hypothetical educational estimates. |
| Kerwin | Rooted integration, translation-key coverage, 236 recordings and the production build passed review. Browser TTS remained for Mi’kmaq. | Preserved the Rooted integration, EN/FR key coverage and 236 files. Removed the remaining browser speech code. |
| Kerwin | 280/284 component tests passed. Three photographs failed and the reduced-motion adventure overflowed by about 8 px. | Three image failures fixed. The header overflow was reproduced with enlarged text and fixed at its source. |
| Tapiwa | Talking Trees and GPS proximity appeared preserved. Approval withheld until the four failures were addressed. | Automated adventure, proximity, map and QR checks were rerun. Teammate acceptance and any real-device GPS or QR checks remain open. |

## Defects reproduced and corrections

- The clean baseline’s About and Ecosystem dialog loops failed the `naturalWidth > 0` assertion in `cypress/components/dialogs-keyboard.cy.jsx`. About first reached the missing chickadee photograph. The same development-only URL pattern also affected the bracken fern. The Ecosystem loop reached the missing fungi photograph. French Home failed the same decoding assertion for Yellow Birch in `cypress/components/home-text.cy.jsx`. The development URLs pointed into untracked source files and the production map was empty. Static Vite imports now resolve and package the JPEGs. The three component assertions were preserved. The baseline production image spec expected the review photos to be withheld. The updated production spec expects decoding, accurate alt text, dismissal and focus restoration from the bundled assets.
- The original 320 px red-spruce test with reduced motion and default text size passed in local Electron. With Large text, the baseline document measured 325 px at a 320 px viewport. A diagnostic at a 20.33 px root measured 328 px. Bounding boxes located the right edge at the shared header’s mobile menu button. Rem-based padding and gaps enlarged the nonwrapping control group. The compact header now uses bounded spacing and 44 px controls below 420 px. The brand label can shrink when it appears at 420 px, allowing room for the controls at Massive text. The tree scene, SVG, animations and motion preferences were preserved. The original component test now also exercises Large text at 320 px and Massive text at the 420 px breakpoint.
- The two localized lookup paths previously treated verification as permission to display text. Both now resolve existing Mi’kmaq drafts while the verification flag defaults to false. Missing keys can use established English copy. The app announces the persistent draft notice in English and French with explicit language tags. Section, image, tree, map and simulation narration use the shared recording controls where offered. The shared player refuses Mi’kmaq playback even if a source is supplied and releases the active recording when language changes. Browser speech and its shortcut were removed.
- Living Forest Twin and Woodland Chronicle each display the EN/FR educational model disclaimer near their controls. The selected years, boundaries, model values, calculations, text passages, controls, visuals, motion behaviour and recordings were preserved.
- The [photo inventory](image-asset-inventory.md) records source, licence, attribution and approval status for each image. The shipped credits are linked from the footer. The Mission thicket remains paired with the production image description, and the Loch Fyne photograph appears as a separate captioned figure in the same panel. This preserves the meaning of the current recording.

### Content retained for team review

- Home’s woodland sanctuary quotation retains its existing attribution to the St. Margaret’s Bay Woodland Stewardship Association.
- Home retains the displayed dates for Proposed Conservation Area (August 12, 2026), A Final Footprint (July 23, 2026) and St. Paul’s Nova Scotia (June 15, 2026).
- The Coastal Yellow Birch wording remains in the relevant content, including the Woodland Chronicle’s description of it as the flagship tree of St. Margaret’s Bay.
- These entries and their associated recordings were retained at Sharwen’s direction. The factual claims and attribution are still awaiting team acceptance and supporting evidence.

## Verification

The baseline used a tracked-source archive of `afdb117` without the review JPEGs. It used the already installed Cypress 15.7.1 toolchain. For the candidate, a separate temporary Git repository fetched the baseline, applied the current tracked diff and added the seven explicitly selected new candidate files. A second temporary Git repository fetched candidate `66cb06a8aa0bfa7036c346311f2440ced8e2de63` and checked it out detached. All 33 selected candidate paths match that checkout byte for byte. The feature branch and its index were untouched. The fresh candidate checkout used the lockfile and a separate `npm ci --offline` install. Neither the working dependency tree nor the local audio, build output, private configuration, screenshots or unrelated work were copied. The release report and execution evidence were assembled after verification.

Run details and counts are recorded below. Cypress used headless Electron 138 with Node 24.21.0. Production previews served the Vite builds on loopback ports 4182 for the baseline and 4181 for the candidate. Temporary screenshots stayed outside the repository.

| Verification | Baseline | Detached candidate |
| --- | --- | --- |
| Components, excluding the integration spec | 277/280 | 280/280 |
| Bottom-up integration | 4/4 | 4/4 |
| Full Cypress component mode | 281/284, three photo failures | 284/284 in 49 specs |
| Full Cypress E2E | 67/67 in 18 specs | 72/72 in 18 specs |
| Affected components | — | 91/91 |
| Affected production E2E | — | 21/21 |
| Supplemental browser probe | — | 5/5 on the corrected harness |
| Production build | Passed | Passed |

The final full and STPP runs had zero failures, pending tests or skips. The production test suite added four combinations of EN/FR and reduced motion at 320, 390, 768, 1024 and 1440 px, plus one native transition test into Mi’kmaq. All seven primary routes and the Talking Trees routes were exercised. The supplemental probe verified browser-emulated reduced motion with Massive text at 320, 390, 420, 450, 480 and 768 px in both languages. It also played the EN/FR Mission files and an English tree story through the browser’s native media element. One targeted run with concurrent Cypress browsers recorded a native-audio startup timeout. The targeted and full E2E reruns ran serially with the same assertions.

| Separate STPP reruns | Passed |
| --- | ---: |
| Sharwen’s manually authored SectionAudioButton component test | 1/1 |
| AI-assisted AccessibilityTab component tests | 5/5 |
| Bottom-up integration | 4/4 |
| ID 106 E2E validation | 1/1 |
| AI-assisted SectionAudioButton reference tests | 4/4 |
| Total | 15/15 |

The [baseline component evidence](testing/evidence/DEFCON-Final-Release-Baseline-Component.txt), [full candidate component and integration evidence](testing/evidence/DEFCON-Final-Release-Clean-Component.txt), [full candidate E2E evidence](testing/evidence/DEFCON-Final-Release-Clean-E2E.txt) and [STPP reruns](testing/evidence/DEFCON-Final-Release-STPP-Rerun.txt) retain the run summaries and assertions.

### Commands

Run these commands from the detached checkout. Evidence runs redirected output outside the checkout.

```sh
npm ci --offline
npm run build
npm run preview -- --host 127.0.0.1 --port 4181 --strictPort

env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --config 'screenshotsFolder=/private/tmp/defcon-final-clean-ct-screens,video=false'

env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e \
  --config 'baseUrl=http://127.0.0.1:4181,screenshotsFolder=/private/tmp/defcon-final-clean-e2e-screens,video=false'

env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --spec 'cypress/components/section-audio-manual.cy.jsx,cypress/components/SectionAudioButton.reference.cy.jsx,cypress/components/AccessibilityTab.ai.cy.jsx,cypress/components/integration/section-audio.int.cy.jsx' \
  --config 'screenshotsFolder=/private/tmp/defcon-final-clean-stpp-ct-screens,video=false'

env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e \
  --spec 'cypress/e2e/id-106-unavailable-audio.e2e.cy.js' \
  --config 'baseUrl=http://127.0.0.1:4181,screenshotsFolder=/private/tmp/defcon-final-clean-stpp-e2e-screens,video=false'
```

The SHA-256 baseline used `git ls-files -z "public/audio/*.mp3" | xargs -0 shasum -a 256`. Verification checked the exact path set and SHA-256 of each file in the source and build directories and ran `ffmpeg -v error -xerror -i "$image" -f null -` on each emitted photograph. The supplemental Cypress probe used `--e2e --project <temporary-probe>` against the same production preview. It used the browser’s `Emulation.setEmulatedMedia` command for the Massive text smoke checks.

The affected component run used `--component --spec` with `confirmations`, `dialogs-keyboard`, `home-text`, `home-about-section-audio`, `image-audio-button`, `language-selector`, `use-text`, `tree-adventure`, `tree-audio`, `header-responsive` and `chronicle-audio` under `cypress/components/*.cy.jsx`. The affected production run used `--e2e --spec` with `batch-2a-images`, `prerecorded-audio`, `talking-trees-adventure` and `woodland-timeline` under `cypress/e2e/*.e2e.cy.js`. Baseline full runs used the same Cypress commands without `--spec`, with the verified baseline E2E URL and separate screenshot folders. An initial run reached an existing preview on a different port. The isolated baseline rerun supplied the comparison totals.

### Audio and validation limits

| Production recording category | English | French | Total |
| --- | ---: | ---: | ---: |
| Sections | 87 | 87 | 174 |
| Image descriptions | 7 | 7 | 14 |
| Talking Trees | 24 | 24 | 48 |
| Total | 118 | 118 | 236 |

The [pre-change SHA-256 manifest](testing/evidence/DEFCON-Final-Release-Audio-SHA256.txt) covers every production MP3. The [asset comparison](testing/evidence/DEFCON-Final-Release-Asset-Verification.txt) verified all 236 files byte for byte in the working copy, detached checkout and built `dist/audio` output. All five bundled JPEGs matched their local sources and decoded successfully. The mocked media tests exercise state, cleanup, notices and language rules. Production audio E2E tests use native browser MP3 decoding and playback and include an intercepted request for an unavailable file. GPS, camera, QR detection, CMS responses and weather in automated specs use browser simulations or fixtures where provided. The run did not verify a real device in the woodland, live CMS access, form delivery, SMTP, OTP or authentication. The isolated preview had no backend running and produced connection errors for unstubbed API requests. Browser data and chunk-size warnings are recorded in the build logs.

## Changed files and selective staging

All files in the following inventory are proposed for selective staging after review. The prior STPP tests and recorded execution evidence retain their existing authorship and results. HEAD still matches the tracking branch. The index is empty, the 26 tracked edits are unstaged, and the new files listed here are untracked in the feature checkout. Existing untracked screenshots and local audio are outside the candidate.

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Mount the persistent draft notice across routes. |
| `src/Components/ImageAudioButton.jsx` | Block a source override under Mi’kmaq and tag unavailable feedback. |
| `src/Components/LanguageNotice.jsx` | Present the bilingual draft notice in a persistent live region. |
| `src/Components/LanguageSelector.jsx` | Fit the three controls at narrow widths with 44 px targets. |
| `src/Components/LivingForestTwin.jsx` | Present both model disclaimers and replace speech controls with the recording control. |
| `src/Components/SectionAudioButton.jsx` | Tag English unavailable feedback in Mi’kmaq mode. |
| `src/Components/TreeAudio.jsx` | Block alternate-language overrides and tag unavailable feedback. |
| `src/Components/navi.jsx` | Fix the compact header’s spacing and link to the shipped photo credits. |
| `src/content/multilingualContentStore.js` | Default Mi’kmaq verification to false, expose drafts and provide EN/FR notices. |
| `src/content/reviewPhotos.js` | Import the five JPEGs as built assets. |
| `src/context/LanguageContext.jsx` | Remove the browser speech language mapping. |
| `src/context/PrerecordedAudioContext.jsx` | Remove speech synthesis and enforce playback for EN/FR only. |
| `src/i18n/useText.js` | Resolve existing Mi’kmaq draft keys independently of verification. |
| `src/pages/About.jsx` | Preserve Mission narration pairing, display the regeneration figure and retire image TTS. |
| `src/pages/Ecosystem.jsx` | Use the shared section recording control in place of TTS. |
| `src/pages/MapView.jsx` | Retire nearby-POI speech and use shared recording availability. |
| `src/pages/NaturalBurial.jsx` | Use the shared section recording control in place of TTS. |
| `src/assets/review/black-capped-chickadee.jpg` | About Species Spotlight. |
| `src/assets/review/bracken-fern.jpg` | About Species Spotlight. |
| `src/assets/review/mushrooms-on-dead-log.jpg` | Ecosystem Fungi card and dialog. |
| `src/assets/review/regenerating-woodland.jpg` | About Mission companion figure. |
| `src/assets/review/yellow-birch-bark.jpg` | Home Featured Species card and dialog. |
| `public/photo-credits.txt` | Publish each reused photo’s author, source and licence or rights information. |
| `cypress/components/confirmations.cy.jsx` | Verify the notice persists after navigation and selection persists. |
| `cypress/components/home-about-section-audio.cy.jsx` | Verify draft content, preceding recording release and image audio feedback. |
| `cypress/components/image-audio-button.cy.jsx` | Prove an explicit English image URL stays silent in Mi’kmaq. |
| `cypress/components/tree-adventure.cy.jsx` | Extend the original reduced-motion test to Large text and the menu edge, and check Massive text at the brand-label breakpoint. |
| `cypress/components/use-text.cy.jsx` | Verify visible drafts, false verification and bilingual notices. |
| `cypress/e2e/batch-2a-images.e2e.cy.js` | Decode the five built photographs and check alt text, modal semantics and focus restoration. |
| `cypress/e2e/prerecorded-audio.e2e.cy.js` | Check the production transition into Mi’kmaq and silent section, image and tree controls. |
| `cypress/e2e/talking-trees-adventure.e2e.cy.js` | Cover the width, language and motion combinations on the production preview. |
| `cypress/e2e/woodland-timeline.e2e.cy.js` | Verify the bilingual notices while exercising the existing timeline. |
| `docs/image-asset-inventory.md` | Document provenance, rights, image and recording associations and client approval status. |
| `docs/final-release-corrections.md` | Record release corrections, tests and remaining approvals. |
| `docs/testing/evidence/DEFCON-Final-Release-Asset-Verification.txt` | Record source, checkout and build asset comparison and decode results. |
| `docs/testing/evidence/DEFCON-Final-Release-Audio-SHA256.txt` | Record the pre-change SHA-256 checksums for all 236 production recordings. |
| `docs/testing/evidence/DEFCON-Final-Release-Baseline-Component.txt` | Preserve the reproduced component failures and the baseline suite totals. |
| `docs/testing/evidence/DEFCON-Final-Release-Baseline-E2E.txt` | Preserve the initial production E2E run. |
| `docs/testing/evidence/DEFCON-Final-Release-Baseline-Overflow.txt` | Preserve the narrow-header bounds and font-size diagnostic. |
| `docs/testing/evidence/DEFCON-Final-Release-Clean-Component.txt` | Record all clean-checkout component and integration results. |
| `docs/testing/evidence/DEFCON-Final-Release-Clean-E2E.txt` | Record all clean-checkout production E2E results. |
| `docs/testing/evidence/DEFCON-Final-Release-Clean-Install-Build.txt` | Record lockfile installation and both build results. |
| `docs/testing/evidence/DEFCON-Final-Release-Native-Browser-Probe.txt` | Record the supplemental native media and reduced-motion checks. |
| `docs/testing/evidence/DEFCON-Final-Release-STPP-Rerun.txt` | Record the separate reruns of the five existing STPP files. |
| `docs/testing/evidence/DEFCON-Final-Release-Targeted-Component.txt` | Record the affected component runs and correction of an interim Natural Burial regression. |
| `docs/testing/evidence/DEFCON-Final-Release-Targeted-E2E.txt` | Record the targeted photo, audio, timeline and adventure E2E run. |

## Walkthrough and merge gates

Start with the imported photographs and their photo credits. Review the Mission figure alongside the original image description. Then trace language selection through both text lookups and the player’s language check. Review the compact navigation with Large text at 320 px, followed by the Talking Trees and timeline regression specs. The full suite logs and asset comparison provide the recorded results for the walkthrough.

- SRS ID 410 remains unsatisfied. A qualified reviewer must confirm the accuracy and suitability of the existing drafts for the local Mi’kmaq dialect.
- SRS IDs 318 and 411 require the client’s publication decision on the five review photographs. The project has source and reuse records for each file.
- The quotation and attribution, event dates, and Coastal Yellow Birch wording and flagship designation remain pending team content acceptance. Their preservation was explicitly requested.
- The team walkthrough required by SRS ID 408, teammate approval and Sharwen’s authorization for the feature-branch commit and PR #43 merge remain pending.

Proposed feature-branch commit message

`fix: stabilize Rooted release assets, language, and layout`
