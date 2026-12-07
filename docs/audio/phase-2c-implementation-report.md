# Phase 2C Home and About prerecorded narration implementation report

December 4, 2026 · `feature/rooted-ui-integration-v2` · HEAD `1b58488`

## Files created and modified

| File | Phase 2C work |
| --- | --- |
| `src/pages/Home.jsx` and `src/pages/About.jsx` | Connected seven section controls to the existing `PrerecordedAudioProvider`. Kept Home's icon controls and About's pill controls and active-card highlight. |
| `src/Components/SectionAudioButton.jsx` and `src/audio/sectionAudio.js` | Extended the Phase 2B control with page styling and an icon-only option. Added a separate development-only language registry. |
| `src/content/multilingualContentStore.js` | Restored the seven recorded French passages in Rooted's active content. |
| `vite.config.js` | Added the `local-audio` development mode and the default development file-access exclusion. |
| `local-audio/sections/*.mp3` | Staged the 14 exact reference files listed below. |
| `docs/audio/phase-2-recording-verification.md` | Recorded the December 4 listening results and remaining approvals. |
| `cypress/components/home-about-section-audio.cy.jsx` | Added seven targeted Home and About tests with the real pages and mocked media. |
| `cypress/components/{home,home-text,dialogs-keyboard,reduced-motion}.cy.jsx` | Matched the existing Home mounts to the application's provider structure and updated the Home narration assertions for the section controls. |
| `cypress/e2e/home-about-section-audio.e2e.cy.js` | Added two default-mode cases for unavailable controls and unreachable staged assets. |
| `cypress.local-audio.config.cjs` and `cypress/local-audio/home-about.spec.js` | Added the isolated loopback Vite configuration and four native-media E2E cases. |
| `docs/audio/phase-2c-implementation-report.md` | Recorded the reconciliation, safeguards and verification. |

The accepted Phase 2A and 2B work remains in the working tree. All 98 existing Cypress screenshots retain their starting SHA-256 hashes.

## Imported recordings and hashes

Each staged file came from `git show 64abacc:public/audio/sections/<filename>`. Its SHA-256 matched the Phase 2A audit, and its Git blob ID matched the corresponding file at `64abacc`. The staged bytes also matched `ecd0a22` and `73b7326` for every file. The original filenames and encoding are intact. The audited format is MP3, 24 kHz, mono, 128 kbps. Import used byte copies from Git.

| Exact filename in `local-audio/sections/` | Verified SHA-256 |
| --- | --- |
| `about_about_en.mp3` | `56bc9f9d12473420c4fb1249f8d09580ae4bbfc5312b464c9786215b1ec5bfcd` |
| `about_about_fr.mp3` | `2eb20b8efa1b953ce2dcd1cc3c4c36c0cce7226633bf2c831c0774b07fdff5cf` |
| `about_mission_en.mp3` | `ee0bcf2b4a0095588ce2d5e30f385735ee0f2eafb94c0cbfc90bfc20bf05a20c` |
| `about_mission_fr.mp3` | `b4b32f111331e394bacea3efde8b7e2a86d0b93ccf2c201e110f7d1a2f56c803` |
| `about_vision_en.mp3` | `f5bb519cb460b6929222716f4250ba58af8ea1ddbb4a4b3f4d52a4acdb3eb662` |
| `about_vision_fr.mp3` | `62dba9a7ae626373feb56c468ef87345daf54512f699a67221ed11692bf93981` |
| `home_conservation_en.mp3` | `53fb2a6db2a8a64259260a4b6cb71ccaf2e7044fa2c41dc8c0f371f15cdd0e34` |
| `home_conservation_fr.mp3` | `d045972c0a5d8e8073fac7d01b065e959abf670938fffd1c0c3166f3137c5798` |
| `home_hero_en.mp3` | `e46c997a74f25e753c91302136bf453dbc27ca7d357448a9ca070e22896b85e8` |
| `home_hero_fr.mp3` | `9d3370b6f291c074db12d45705582181be24850f9530bc51b20dffb3246e7ecd` |
| `home_sustainable_en.mp3` | `434914956f425cd4444e63bbb687040ab7e70234f71dc56caaac3c10d35a37e2` |
| `home_sustainable_fr.mp3` | `13f014270146cbc9b46741f41370494b3a38054cba761baf6503079278da0461` |
| `home_wildlife_en.mp3` | `ea966a53f90c370e4265d76c3778baff65c253ee4ee4005e3c5c5d82ce737e56` |
| `home_wildlife_fr.mp3` | `d6481fdfd9e2b25ae49e704553d24497a99f27bc86e93d1b34d1336d8bcfc025` |

## English and French content reconciliation

English before and after uses the same wording. Home displays the welcome or card title and paragraph as separate elements. The generator adds a spoken sentence break after the title. About's three recordings contain the paragraph only. Their displayed section headings identify the controls.

| Section | English before and after |
| --- | --- |
| `home_hero` | Welcome to the Woodland Conservation Site. Explore the serenity of nature and contribute to preserving the delicate balance of our ecosystem. |
| `home_conservation` | Conservation Projects. We focus on preserving natural habitats and wildlife to ensure a healthy ecosystem for future generations. |
| `home_sustainable` | Sustainable Practices. Learn about eco-friendly practices that help reduce our carbon footprint and contribute to a greener planet. |
| `home_wildlife` | Wildlife Protection. We are committed to protecting endangered species and restoring biodiversity to our natural surroundings. |
| `about_about` | We care for the woodlands around St. Margaret’s Bay. We work with neighbours to protect trees, clean water, and wildlife. We share simple steps that anyone can take to help nature. |
| `about_mission` | Our mission is to protect local habitats and support a healthy forest. We plant trees, remove waste, and invite people to join events. Small actions add up when we work together. |
| `about_vision` | We see a future where our woodlands thrive. Trails are safe, streams run clean, and animals have space to live. Families can learn and enjoy nature for many years. |

| Section | French before | French after |
| --- | --- | --- |
| `home_hero` | Bienvenue au Site de conservation boisé. Explorez la sérénité de la nature et contribuez à préserver l'équilibre délicat de notre écosystème. | Bienvenue sur le Site de conservation Woodland. Découvre le calme de la nature et aide à protéger l'équilibre fragile de notre écosystème. |
| `home_conservation` | Projets de conservation. Nous nous concentrons sur la préservation des habitats naturels et de la faune afin d'assurer un écosystème sain pour les générations futures. | Projets de conservation. Nous protégeons les habitats naturels et la faune pour garder un écosystème en santé pour les générations futures. |
| `home_sustainable` | Pratiques durables. Découvrez des pratiques écologiques qui aident à réduire notre empreinte carbone et contribuent à une planète plus verte. | Pratiques durables. Apprends des gestes écologiques qui réduisent notre empreinte carbone et aident à bâtir une planète plus verte. |
| `home_wildlife` | Protection de la faune. Nous nous engageons à protéger les espèces menacées et à restaurer la biodiversité dans notre environnement naturel. | Protection de la faune. Nous nous engageons à protéger les espèces en voie de disparition et à rendre la biodiversité à notre milieu naturel. |
| `about_about` | Nous prenons soin des forêts entourant la baie St. Margaret. Nous travaillons avec les voisins pour protéger les arbres, l'eau propre et la faune. Nous partageons des gestes simples que chacun peut poser pour aider la nature. | Nous prenons soin des boisés autour de St. Margaret’s Bay. Nous travaillons avec nos voisins pour protéger les arbres, l'eau propre et la faune. Nous partageons des gestes simples que tout le monde peut faire pour aider la nature. |
| `about_mission` | Notre mission est de protéger les habitats locaux et de soutenir une forêt en santé. Nous plantons des arbres, retirons les déchets et invitons les gens à participer à nos activités. Les petits gestes comptent lorsque nous travaillons ensemble. | Notre mission est de protéger les habitats d'ici et de garder la forêt en santé. Nous plantons des arbres, nous ramassons les déchets et nous invitons les gens à se joindre à nos activités. Les petits gestes comptent quand on travaille ensemble. |
| `about_vision` | Nous envisageons un avenir où nos forêts prospèrent. Les sentiers sont sécuritaires, les ruisseaux sont propres et les animaux ont de l'espace pour vivre. Les familles peuvent apprendre et profiter de la nature pendant de nombreuses années. | Nous voyons un avenir où nos boisés sont en pleine santé. Les sentiers sont sécuritaires, les ruisseaux sont propres et les animaux ont de la place pour vivre. Les familles peuvent apprendre et profiter de la nature pendant de nombreuses années. |

### Wording for review

- Confirm French site and place names. The welcome uses “Site de conservation Woodland,” and the About paragraph says “St. Margaret’s Bay.” Other Rooted French copy uses “site de conservation boisé” and “baie St. Margaret.” Compare “boisés” with Rooted’s “forêts” in About and Vision.
- Confirm the French register. The welcome and Sustainable Practices use “Découvre” and “Apprends.” Surrounding page copy generally addresses visitors with “vous.”
- Confirm the scope of the Wildlife Protection claim. “Espèces en voie de disparition” can imply a narrower or stronger claim than “espèces menacées.” Confirm the applicable species and intended terminology before publication.
- Confirm the stronger claims in French Conservation Projects (“Nous protégeons” versus “Nous nous concentrons sur la préservation”) and Sustainable Practices (“réduisent” versus “aident à réduire”). Mission’s “ramassons les déchets” specifies collection where the former text says removal.
- Rooted's marketing headlines, subtitles, impact statistics and editorial blocks retain their existing copy. The replaced passages are recorded above. The review found no distinct additional factual passage to move into a new section.

## Local activation and publication safeguards

Use `npm run dev:frontend -- --mode local-audio` for manual verification. Vite binds this development mode to `127.0.0.1`. The dedicated Cypress configuration starts the same mode on port 5192 and selects only the native MP3 spec.

Vite copies its entire `public` directory during a normal build. The staged MP3s sit outside `public` and outside the import graph. `getSectionAudioSrc` and `PUBLISHED_SECTION_AUDIO` retain the publication path and empty manifest. The separate local registry resolves only the seven EN/FR pairs and only while Vite is serving in `local-audio` mode. Vite's default development file-access deny list also covers the staging directory. Build and preview keep local activation off even if the mode name is supplied. The default controls provide localized unavailable feedback.

The normal build and an additional build with `--mode local-audio` each produced 49 files. A scan of every output file found zero matching staged hashes and zero references to the local staging URL. Vite config resolution confirmed access to staged files only in opt-in development mode. The production-preview E2E cases also requested both URL forms for every file and verified that neither served audio.

## Controls migrated

| Page | Stable section IDs |
| --- | --- |
| Home | `section:home:hero`, `section:home:conservation`, `section:home:sustainable`, `section:home:wildlife` |
| About | `section:about:about`, `section:about:mission`, `section:about:vision` |

The controls use the Phase 2B provider for language selection, single-stream playback, stop and restart, and cleanup on language or route changes. Native buttons have a section-specific accessible name, visible focus and a minimum 44 × 44 px target. The provider reports missing or failed media through the localized status. The seven migrated controls have no browser speech synthesis path.

## Remaining legacy audio

- About’s three image-description buttons still use their existing `/audio/*-desc.mp3` paths and browser speech fallback. About’s separate forest sound control uses `/audio/forest-ambient.mp3`. These paths are outside the shared provider and can overlap a section recording if they play. The existing image speech shortcut yields to native button keyboard activation. The existing About FAQ still describes section narration as browser speech with Space to pause or resume. Its editorial copy remains in place and needs an update before publication.
- Home’s Living Forest Twin, Ecosystem and Natural Burial retain browser read-aloud. Map retains its proximity speech. These also operate outside the shared provider and independently manage playback. Existing shared image and Talking Trees components retain their Phase 2B behavior.

## Test commands and results

Cypress 15.7.1 ran in headless Electron 138 on macOS. The full E2E suite used the built site at `http://127.0.0.1:5191`. Its scratch config started Vite Preview with `root: config.projectRoot` and `preview: { host: "127.0.0.1", port: 5191, strictPort: true }`, set `pageLoadTimeout` to 20,000 ms, closed the server in `after:run` and directed screenshots to `/private/tmp/wood-phase2c-e2e-screens` with video disabled. Each suite wrote screenshots outside the repository. The initial sandboxed Cypress launches exited with `SIGABRT`. Running Electron with approved local execution allowed the tests to run.

```sh
npm run build
npm run build -- --mode local-audio --outDir /private/tmp/wood-phase2c-mode-build --emptyOutDir
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --spec 'cypress/components/{home-about-section-audio,section-audio-button,image-audio-button,tree-audio,i18n-keys,accessible-names,confirmations,header-responsive,map-accessibility,map-text,map,navi,page-title,targets-focus-skip,use-text}.cy.jsx' \
  --config 'screenshotsFolder=/private/tmp/wood-phase2c-targeted-screens,video=false'
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component \
  --config 'screenshotsFolder=/private/tmp/wood-phase2c-full-ct-screens,video=false'
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --project . \
  --config-file /private/tmp/wood-phase2c-preview.cjs
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e \
  --config-file cypress.local-audio.config.cjs
git diff --check
git status --short
```

The build output check ran from the repository root.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib

staged = {
    hashlib.sha256(path.read_bytes()).digest()
    for path in Path("local-audio/sections").glob("*.mp3")
}
assert len(staged) == 14
for directory in (Path("dist"), Path("/private/tmp/wood-phase2c-mode-build")):
    assert (directory / "index.html").is_file()
    for path in directory.rglob("*"):
        if path.is_file():
            data = path.read_bytes()
            assert hashlib.sha256(data).digest() not in staged, path
            assert b"/local-audio/sections" not in data, path
PY
```

| Verification | Phase 2C result | Phase 2B baseline |
| --- | ---: | ---: |
| Targeted components | 106/106 passed across 15 specs | 99/99 passed |
| New Home and About component tests | 7/7 passed | — |
| Full components | 201/245 passed across 43 specs, 44 inherited failures | 194/238 passed, 44 inherited failures |
| Full E2E against default production preview | 42/42 passed across 12 specs | 40/40 passed |
| Opt-in E2E with real browser media | 4/4 passed | — |
| Production build, default and `local-audio` modes | Both passed, zero staged assets | Passed |

The targeted component run used controlled media to verify the exact EN/FR URL for each control, visible text against the recovered inputs, start and stop, restart from zero, keyboard focus, touch target dimensions, language and route cleanup, localized failure feedback and the absence of speech calls. The inherited Phase 2B controlled playback, late event isolation, shared player, dialog-close and native 404 tests passed within that run.

The 44 failing test names and their 16 spec files matched the Phase 2B full component run exactly. The seven new tests account for the increase from 194 to 201 passes. All browser runs finished with zero skipped or pending tests. `git diff --check` passed, and `git status --short` showed both the pre-existing work and the Phase 2C files listed above. HEAD remains `1b58488`.

## Native MP3 playback evidence

The opt-in tests used the actual staged MP3s and the browser's native `HTMLMediaElement.play`. A spy observed native calls without replacing playback. Both Home welcome endpoints returned HTTP 206 with `audio/mpeg` and the requested 1,024 bytes. For each of the 14 clips, the browser selected the exact staged URL, reported no media error, reached `readyState ≥ 2`, exposed a duration between 7 and 15 seconds and advanced `currentTime` past 0.20 seconds. Starting another section, toggling stop, changing languages and navigating between Home and About paused the previous element, removed its source and reset its time to zero. Restart created a fresh native element and advanced playback again. A separate intercepted HTTP 404 exercised browser media failure and the French unavailable announcement. The seven migrated controls produced zero speech synthesis calls.

## Outstanding approval requirements

- The user reported that all seven English clips passed wording, clarity, pacing and perceived volume checks on December 4. All seven French clips passed general audio quality. Fluent review of the French wording, local and technical pronunciation, and Canadian French suitability is pending.
- Resolve the terminology and factual scope above. Decide whether to accept the English Conservation Projects clip's measured −26.71 LUFS against the preliminary −26.5 LUFS lower bound. Its perceived volume passed the listening check.
- Confirm rights for publishing the Kokoro output, applicable voice and dataset credits, final project attribution, and explicit language-by-language content and release approval. The approved publishing registry remains empty.

## Recommended next batch for About Story narration

Start with the four Species Spotlight summaries from `73b7326` and their established EN/FR IDs for Red Maple, Black-Capped Chickadee, White-Tailed Deer and Bracken Fern. Verify that each clip says the species name and short description documented in `73b7326:docs/about-story-review.md`. Confirm species facts and photograph attribution, and obtain fluent Canadian French listening and content approval. The About Story originals have historical copy and timing evidence while their generator inputs remain unverified. Use the shared player for media that passes review. Take up the four detail dialogs and three timeline pairs separately so their longer scripts and dialog close behavior can be verified against their own scope.
