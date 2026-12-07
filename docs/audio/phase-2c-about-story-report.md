# Phase 2C.2 About Story prerecorded narration

December 4, 2026 · `feature/rooted-ui-integration-v2` · HEAD `1b58488`

## Files created and modified

| File | Change |
| --- | --- |
| `local-audio/sections/` | Created the 14 MP3s listed below. The prior 14 staged files retain their original hashes. |
| `src/audio/sectionAudio.js` | Registered the seven EN/FR pairs for opt-in development. The published registry remains empty. |
| `src/pages/About.jsx` | Added the shared narration button below each species summary and timeline passage in the existing Rooted cards. |
| `src/content/multilingualContentStore.js` | Assigned the historical IDs to the English and French rows, restored French comparison text, and corrected the visible EN/FR narration FAQ. |
| `src/i18n/en.js` and `src/i18n/fr.js` | Updated the parallel About narration FAQ entries. |
| `cypress/components/home-about-section-audio.cy.jsx` | Added seven component cases covering bilingual copy and recordings, FAQ, keyboard, missing audio, shared playback and the Mi’kmaq gate. |
| `cypress/e2e/home-about-section-audio.e2e.cy.js` | Extended production-preview availability and asset checks to all seven added About Story controls. |
| `cypress/local-audio/home-about.spec.js` | Added two browser cases for native playback of all 14 added recordings. |
| `docs/audio/phase-2-recording-verification.md` | Recorded both languages’ listening results and the preceding batch’s manual checks. |
| `docs/audio/phase-2c-about-story-report.md` | Created this implementation and verification record. |

## Imported recordings

Each file was copied byte for byte using `git show 73b7326:public/audio/sections/<filename>`. Each SHA-256 matched the saved Phase 2A measurement audit and the same bytes at `ecd0a22` and `98df305`. The MP3s retain their audited 24 kHz, mono, 128 kbps encoding. Staging now contains 28 recordings.

| Filename in `local-audio/sections/` | Verified SHA-256 |
| --- | --- |
| `about_spotlight-chickadee_en.mp3` | `df1906f219db0b909fe8f2d89541daacdca0451d118265833a2a3616a3648ddf` |
| `about_spotlight-chickadee_fr.mp3` | `41cd12443a9f6708364dbdb0d84d1676cd7705532ee5f5845d716acb73d7c2cd` |
| `about_spotlight-deer_en.mp3` | `c8e7c249cb206efb4e1f0c5ef916539740ed0b2583a7fa16140d2fa4bb3b1dbf` |
| `about_spotlight-deer_fr.mp3` | `d8e5b132359826b7baf9eb09cfa433230978c378b2dea8bda98e623782261e52` |
| `about_spotlight-fern_en.mp3` | `976c34dfc40431fda24623e73931ba0cc68528d2d678d3daf8d07e11090b5327` |
| `about_spotlight-fern_fr.mp3` | `a72245475a16b4a8b5afb47ac7b63f63002712b991e34a25a9878bd9d3f837f2` |
| `about_spotlight-red-maple_en.mp3` | `b592694f3bac12eab55d1ac8f36fc2c91efa2ecd635bcf69214cd9d94ce1aad4` |
| `about_spotlight-red-maple_fr.mp3` | `2d3856047b735b305dbecd88acafc3d7108c9f18f3804505798d8393775f6e11` |
| `about_timeline-early_en.mp3` | `efd3af36a40b63fd11d36524f5ad91940f4ecbc388a455d89ae0816200c6f7b5` |
| `about_timeline-early_fr.mp3` | `965cfd59ae78afdc707d9edf3c45a245da3a891d20d95272aecc0e0acff9ba44` |
| `about_timeline-growth_en.mp3` | `f257a597e3a42955bf7f8fc598835cce6a35d9ebcb6e0264d719bcbc11c3b25f` |
| `about_timeline-growth_fr.mp3` | `69f44e5f927051325b67644441f477d80fef31c5b8b4aefe10e21f22c0868278` |
| `about_timeline-today_en.mp3` | `84f22fa9cb0d1d0202c4f683908d4901c6a249239c4b295a899d486ca6da79f1` |
| `about_timeline-today_fr.mp3` | `d61edb7f8f3d1bf34b851b6355506f99e33d6af71d3f55da6ad81b131253f678` |

## Listening verification

| December 4, 2026 user-reported check | Result |
| --- | --- |
| English listening for the four species and three timeline clips | 7/7 passed |
| French general audio quality for the same seven subjects | 7/7 passed |
| Manual browser acceptance for the preceding Phase 2C Home and About batch | 12/12 passed |

The [recording verification checklist](phase-2-recording-verification.md#phase-2c2-about-story-listening-results) records the status by stem. The commits establish the MP3 bytes and the intended comparison passages. The original executable generators were unavailable. Exact synthesis inputs, punctuation between segments, emitted phonemes and per-file settings remain unverified.

## English and French copy reconciliation

The comparison uses `73b7326:docs/about-story-review.md`, `73b7326:src/pages/aboutStory.js` and `73b7326:src/i18n/{en,fr}.js`. The documented species sequence is **name, then short description**. The documented timeline sequence is **period, then its text**. The table shows those two visible units in order. Species categories remain visible as part of the Rooted cards.

| Stable About section ID | English before and after |
| --- | --- |
| `spotlight-red-maple` | **Red Maple**. A hardy tree known for bright red leaves in autumn. |
| `spotlight-chickadee` | **Black-Capped Chickadee**. A small songbird often found in mixed woodlands. |
| `spotlight-deer` | **White-Tailed Deer**. Common in forest edges where they browse on plants. |
| `spotlight-fern` | **Bracken Fern**. A fern that grows in sunny clearings and paths. |
| `timeline-early` | **Early 2000s**. Local residents begin organizing clean-ups and informal trail care. |
| `timeline-growth` | **2010s**. Formal volunteer groups form to support woodland stewardship and education. |
| `timeline-today` | **Today**. The area is used for walking, learning, and small conservation projects. |

| Section | French before | French after |
| --- | --- | --- |
| Red Maple | **Érable rouge**. Un arbre robuste reconnu pour ses feuilles rouge vif à l'automne. | **Érable rouge**. Un arbre robuste connu pour ses feuilles d'un rouge éclatant à l'automne. |
| Black-Capped Chickadee | **Mésange à tête noire**. Un petit oiseau chanteur souvent observé dans les forêts mixtes. | **Mésange à tête noire**. Un petit oiseau chanteur qu'on trouve souvent dans les boisés mixtes. |
| White-Tailed Deer | **Cerf de Virginie**. Commun à l'orée des forêts où il broute les plantes. | **Cerf de Virginie**. Fréquent en bordure de forêt, où il broute les plantes. |
| Bracken Fern | **Fougère-aigle**. Une fougère qui pousse dans les clairières ensoleillées et le long des sentiers. | **Fougère aigle**. Une fougère qui pousse dans les clairières ensoleillées et le long des sentiers. |
| Early 2000s | **Début des années 2000**. Les résidents locaux commencent à organiser des corvées de nettoyage et l'entretien informel des sentiers. | **Début des années 2000**. Des résidents commencent à organiser des nettoyages et à entretenir les sentiers de façon informelle. |
| 2010s | **Années 2010**. Des groupes de bénévoles officiels se forment pour soutenir l'intendance et l'éducation forestières. | **Années 2010**. Des groupes de bénévoles se forment pour prendre soin du boisé et pour sensibiliser les gens. |
| Today | **Aujourd'hui**. Le site est utilisé pour la marche, l'apprentissage et des projets de conservation communautaires. | **Aujourd'hui**. L'endroit sert à la marche, à l'apprentissage et à de petits projets de conservation. |

### Remaining factual, linguistic and release decisions

- Confirm when residents began cleanups and informal trail work, when volunteer groups formed, their formal status and their education and stewardship roles. The historical French describes awareness and care for the woodland. The current English retains the formal groups and education claims.
- Confirm which present-day activities take place and the size and community involvement of conservation projects. Rooted's French qualifier `communautaires` and the French phrasing about formal groups and forestry education remain in the before column as copy for client review. If approved, retain any additional facts outside the narrated passage or record the approved expanded passage in both languages.
- Confirm the species summaries as general natural history, including red autumn leaves, the chickadee's mixed-woods habitat, deer browsing at forest edges, and bracken in sunny clearings and along paths. Obtain approval for any use of illustrative photographs and confirm the appropriate credits before release.
- Have a fluent Canadian French reviewer check `boisés mixtes`, `bordure de forêt`, the visible spelling `Fougère aigle` versus Rooted’s hyphenated form, and the timeline's volunteer and conservation terminology. Review the recordings for complete wording, species pronunciation and spoken years, and confirm whether the documented France French voice is suitable.
- Decide how to handle five clips outside the preliminary loudness band. Red Maple FR measures −23.25 LUFS, Deer EN −26.89 and FR −22.84, Fern FR −23.02, and Early 2000s FR −23.32. The files are staged with their original bytes. Confirm factual and linguistic approval, recording rights and credits, and explicit publication approval before enabling either language in production.

## Narration and FAQ

The seven IDs above map to `section:about:<section ID>` in the shared provider. Each native button uses the visible species name or period in its localized accessible name. The existing About pill style and site-wide focus outline provide a visible focus indicator and at least a 44 × 44 px target. The controls share a single prerecorded stream with About Us, Mission and Vision. Starting another recording, stopping, changing languages or leaving the route releases playback. Replaying starts at the beginning. Missing files use the existing localized status, and the controls have no browser speech fallback. The About Story buttons render only in English and French, preserving the existing Mi’kmaq gate and placeholders.

The About FAQ now describes prerecorded narration on this page. It explains mouse clicks, touch, Enter and Space, reactivating the same button to stop, restarting from the beginning, and automatic stop when another section starts. The existing FAQ accordion and its other entries retain their behavior and copy.

## Automated verification

Cypress 15.7.1 ran in headless Electron 138 on macOS. The production E2E scratch config reused the Phase 2C Vite Preview settings on `127.0.0.1:5191`. The native suite used the repository's opt-in Vite configuration on `127.0.0.1:5192`. Cypress screenshots and logs went to scratch directories. The initial sandboxed Cypress launch failed before tests ran. Electron completed the browser runs with approved local execution. A concurrent rerun of the Vite development suites stalled, so the final component and native playback runs used serial execution.

```sh
npm run build > /private/tmp/wood-phase2c2-build.log 2>&1
npm run build -- --mode local-audio --outDir /private/tmp/wood-phase2c2-mode-build --emptyOutDir > /private/tmp/wood-phase2c2-mode-build.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --spec 'cypress/components/{home-about-section-audio,section-audio-button,image-audio-button,tree-audio,i18n-keys,accessible-names,confirmations,header-responsive,map-accessibility,map-text,map,navi,page-title,targets-focus-skip,use-text}.cy.jsx' \
  --config 'screenshotsFolder=/private/tmp/wood-phase2c2-targeted-screens,video=false' > /private/tmp/wood-phase2c2-targeted.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --config 'screenshotsFolder=/private/tmp/wood-phase2c2-full-ct-screens,video=false' > /private/tmp/wood-phase2c2-full-ct.log 2>&1
sed 's/wood-phase2c-e2e-screens/wood-phase2c2-e2e-screens/' /private/tmp/wood-phase2c-preview.cjs > /private/tmp/wood-phase2c2-preview.cjs
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --project . \
  --config-file /private/tmp/wood-phase2c2-preview.cjs > /private/tmp/wood-phase2c2-e2e.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e \
  --config-file cypress.local-audio.config.cjs \
  --config 'screenshotsFolder=/private/tmp/wood-phase2c2-local-audio-screens,video=false' > /private/tmp/wood-phase2c2-local-audio.log 2>&1
git diff --check
git status --short
```

| Check | Phase 2C baseline | Phase 2C.2 |
| --- | ---: | ---: |
| Targeted components | 106/106 | 113/113 across 15 specs |
| About Story component cases | — | 7/7 |
| Full components | 201/245, 44 inherited failures | 208/252 across 43 specs, 44 inherited failures |
| Production E2E | 42/42 | 42/42 across 12 specs |
| Local native MP3 E2E | 4/4 | 6/6, covering 28 MP3s |
| Production build, default and `local-audio` modes | Both passed | Both passed, zero staged MP3s |

The targeted suite compared all 14 visible passages with the historical dictionaries and checked every clip URL, localized accessible labels, 44 px targets on a narrow viewport, and the absence of nested controls. The keyboard flow used native Enter and Space and checked the 3 px focus outline in both languages. It also checked stop, restart from zero, switching both ways between a timeline clip and Mission, language and route cleanup, localized missing-audio feedback, and the absence of speech synthesis. Both FAQ answers were verified while opening and closing the accordion. Switching to unverified Mi’kmaq released the active recording, kept the existing placeholders and left the seven new controls inactive until switching back to a supported recording language.

## Native MP3 playback

The test spied on `HTMLMediaElement.play` and let the browser decode the files. All 14 new URLs returned HTTP 206 with `audio/mpeg` and a 1,024-byte requested range. For each new track, the browser reported the exact selected URL, no media error, `readyState ≥ 2`, duration within 0.15 seconds of its audited duration, and `currentTime > 0.20` seconds. Switching from Vision to About Story, across the story, and back to Vision released the previous element. Route changes paused playback, removed the source and reset the time to zero. The four existing native cases passed, including playback of the previous 14 MP3s, language changes and restart, and an intercepted 404 with localized feedback. The tests observed zero speech synthesis calls.

## Production asset exclusion

Both build outputs contained 49 files. A byte scan compared every output file's name and SHA-256 with all 28 staged MP3s and checked for staging URL references. Both builds had zero matches for all three checks. Vite config resolution confirmed the existing default development deny rule, activation on `127.0.0.1` in opt-in development, and deactivation during both build and preview in `local-audio` mode.

The production browser tests queried both `/audio/sections/` and `/local-audio/sections/` for each of the 28 MP3s. Both URL forms rejected the requests without serving audio. The controls showed localized unavailable feedback. The browser recorded zero calls to native media playback or speech synthesis.

## Regression and workspace checks

The full component run reported the same 44 failed tests across the same 16 specs as the preceding Phase 2C run, matched by spec and test title. The seven added cases account for all seven additional passing tests. All final Cypress runs reported zero skipped or pending tests.

`git diff --check` passed. `git status --short` showed the existing uncommitted work and the files listed in this report. HEAD is `1b58488`. All 98 Cypress screenshots in the repository match their starting SHA-256 hashes.

## Recommended Phase 2D scope

Reconcile existing Ecosystem and Natural Burial main-page recordings against the actual Rooted passages. Start with the script-backed Ecosystem introduction and matching feature passages, then review Natural Burial's main-page scope and qualifiers with the client. Complete the bilingual listening and terminology review before staging the next pairs through the existing local registry. The About Story detail recordings and dialogs remain Phase 3 work.
