# Woodland prerecorded audio production standard

SCRUM-113 · Phase 2A · December 3, 2026

Use Kerwin’s Rooted site as the publishing foundation. Prepare English and French recordings as static MP3s for approved passages and keep the input script with each release. The [Phase 2 recording checklist](phase-2-recording-verification.md) records which existing files have recoverable inputs and what still needs review.

## Confirmed generation defaults

| Setting | Default and evidence |
| --- | --- |
| Engine | Offline Kokoro ONNX inference. Initial setup downloaded the Python dependencies and model files. |
| Model and voices | `models/kokoro-v1.0.onnx` and `models/voices-v1.0.bin`. Both local SHA-256 hashes match the published assets on release tag `model-files-v1.1`. |
| English | `af_heart` at speed `0.95`, passing text to Kokoro with `lang="en-us"`. |
| French | `ff_siwis` at speed `0.95`. Convert each input with `misaki.espeak.EspeakG2P(language="fr-fr")`, then pass the result to Kokoro with `is_phonemes=True`. The generators leave the Misaki `version` argument unset. |
| Export | Temporary PCM 16-bit WAV at Kokoro’s returned rate, then FFmpeg with `-codec:a libmp3lame -b:a 128k`. The scripts inherit sample rate and channel count from synthesis. All 70 reference MP3 streams measure 24,000 Hz, mono and 128 kbps. |

The inspected environment contains `kokoro-onnx 0.6.1` and `misaki-fork 0.9.6`. The English tokenizer uses eSpeak with punctuation and stress retained and filters to the model vocabulary. The French Misaki backend retains punctuation and stress, uses `^` to tie phonemes during conversion, removes language-switch flags and maps phonemes for the model. The pack records the English text and French pre-phonemization text in source files. Per-clip run logs and emitted phoneme strings are unavailable. [Kokoro ONNX release assets](https://github.com/thewh1teagle/kokoro-onnx/releases/expanded_assets/model-files-v1.1)

## Pauses and segmentation

| Recording family | Observed script behavior |
| --- | --- |
| About Us, Mission and Vision | `generate_about.py` reads the matching UTF-8 text file, trims its edges and makes one synthesis call per clip. The script inserts no explicit silence. |
| Home section clips | `generate_home_en.py` and `generate_home_fr.py` assemble welcome or card headings with the paragraph and make one synthesis call per clip. Their `--gap 0.45` default applies only to the retired full-page montage, between independently synthesized sections and the What We Do heading. |
| SCRUM-28 Ecosystem and Natural Burial main page | `generate_scrum28_{en,fr}.py` makes one call per clip. Feature labels and burial card titles join their body or short summary with punctuation. The script inserts no explicit gap. Both backups assemble identical effective inputs. |
| Natural Burial dialogs | `generate_scrum28_modals_{en,fr}.py` synthesizes the heading and each body segment separately and inserts `0.40` seconds of silence between segments by default. It splits at line breaks and at sentence punctuation followed by a capital letter, including accented capitals in French. It vocalizes the numbered list in Types and splits the English Markers opening label from the next sentence. |
| About Story spotlight and timeline | The review at `73b7326:docs/about-story-review.md` documents `0.40` seconds between parts. The executable generator and its per-clip run logs are unavailable. |

The inspected Kokoro package also defaults to `trim=True`, `sentence_pause=0.25` and `clause_pause=0.10` seconds. Those pauses apply at internal batch joins where punctuation calls for them. They are distinct from the explicit pauses inserted when a project script joins separate synthesis calls. For future long copy, use the dialog scripts’ segment-by-segment approach and review the first and last words of each segment.

## Loudness and acceptance

Use **−25 LUFS integrated ±1.5 LU** (−26.5 to −23.5 LUFS inclusive) and **maximum true peak −1.5 dBTP** as preliminary Woodland targets. Six sampled existing files measured −26.32 to −24.21 LUFS. This is a project-specific production target informed by that sample. It carries no accessibility conformance claim. The 70-file review found 21 clips outside the proposed loudness band and none above the true-peak ceiling. Review levels when switching between adjacent speakers and between languages before ratifying the target or deciding which files need level correction.

Check the encoded MP3 with `ffprobe` and measure integrated loudness and true peak with FFmpeg. Play each clip against the approved visible passage. Confirm wording and scope, natural pacing, intelligibility, complete endings and natural language pronunciation. A fluent Canadian French reviewer must review both the French text and the sound, including local names, liaison, scientific terms and spoken numbers. `ff_siwis` with `fr-fr` is the pack’s France French setup. Canadian French suitability remains pending. [Kokoro voice documentation](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md#french)

## Production workflow

1. Approve the visible EN/FR passage, including which headings and list labels belong to the clip. Keep any longer browser speech input distinct from the short card narration where the page still has both. Assign the existing stable section, image or tree ID where applicable.
2. Work in a copy of the offline production pack. The original macOS instructions use Homebrew, `uv`, Python 3.12, eSpeak NG, FFmpeg, `kokoro-onnx`, `soundfile` and `misaki-fork[en]`. The setup helper installs or upgrades packages and invokes the About generator. Reuse a prepared environment for offline runs and record package versions, model and voice hashes, exact inputs, segment order, voice, speed and any manual edits.
3. Preview with the applicable `--show-text` option. For About, review the six `about_*_{en,fr}.txt` inputs directly. The English Home preview checks legacy website literals when its checkout is present. The regular SCRUM-28 previews check legacy translations when available, and the modal previews require exact heading and body literals in the configured SCRUM-28 checkout. These are historical checks. Compare approved Rooted text directly and resolve differences before a future run.
4. Generate into a staging copy. About and Home can replace files under `generated_audio/` on rerun. SCRUM-28 writes under `generated_audio/scrum28/`, supports `--only`, and skips existing outputs unless `--overwrite` is given. Check the encoded files, record listening approval and complete the publication and attribution review before importing assets into Rooted.

## File naming and registry conventions

| Family | Existing convention | Open decisions |
| --- | --- | --- |
| Sections and dialogs | References `64abacc` and `73b7326` use `public/audio/sections/<pageId>_<sectionId>_<language>.mp3`, resolved by `src/audio/sectionAudio.js` from an explicit ID list and `en` or `fr`. The About Story player uses `section:about:<sectionId>`. Keep established IDs such as `about_spotlight-deer-detail_fr.mp3` and `naturalburial_modal_types_en.mp3`. | Rooted at `1b58488` has no section registry or section MP3s. The reference resolver still lists retired Home `full`. Confirm the approved Rooted ID list, including any new popup IDs, before importing assets. |
| Image descriptions | `src/audio/imageAudio.js` and `public/audio/images/README.md` describe `public/audio/images/<imageId>_<lang>.mp3` with `about`, `mission` and `vision` IDs. The registry lists planned languages and the directory contains placeholders. | Team agreement on the convention is pending in the README. Rooted’s About content also references older `/audio/*-desc.mp3` paths. Resolve which binding the shared player should use before activating image tracks. |
| Talking Trees | `src/talkingTrees/treeAudio.js` uses `public/audio/trees/<treeId>_<lang>.mp3` and a per-language `recorded` flag, with optional caption cues. The four live tree IDs have EN/FR placeholders. | Verify each recording, tree ID and cue timing before changing availability. |
| Map | `src/pages/MapView.jsx` uses browser speech with the nearest POI’s localized `tts` text. The Phase 1 inventory records `map/<poiId>_{en,fr}.mp3` as a proposal. | Confirm a directory, POI ID mapping and availability rules if the Map later adopts MP3s. Rooted has no Map MP3 registry or approved Map filenames. |

The EN/FR recordings follow the existing language policy. Keep the project’s Mi’kmaq content and behavior intact. About’s separately referenced forest ambience has no approved source and falls outside this narration standard.

## AI assistance, licensing and credit

- Identify these recordings in project credits as AI-synthesized narration using **Kokoro v1.0 by hexgrad, run offline with Kokoro ONNX**, using `af_heart` and `ff_siwis`. Record any known AI-assisted drafting or translation separately from synthesis and record human approvals. The historical pack establishes the synthesis method but supplies no complete record of authoring or translation assistance.
- The upstream Kokoro model card identifies the weights as **Apache-2.0**. For redistribution of the covered model or derivatives, include the license, preserve applicable notices, carry forward any applicable `NOTICE` text and mark modified files. The Kokoro ONNX runtime is **MIT**. Include its copyright and permission notices when redistributing the software or substantial portions. [Kokoro model card](https://huggingface.co/hexgrad/Kokoro-82M) · [Apache License §4](https://www.apache.org/licenses/LICENSE-2.0#redistribution) · [Kokoro ONNX license](https://github.com/thewh1teagle/kokoro-onnx/blob/main/LICENSE)
- Kokoro’s upstream credits identify the SIWIS French Speech Synthesis Database as CC BY 4.0 training data used for `ff_siwis`, and list Koniwa data under CC BY 3.0. Preserve upstream credits where applicable. For distribution of CC BY material, credit its creators and source, include the applicable license and indicate changes as required. The SIWIS citation names Junichi Yamagishi, Pierre-Edouard Honnet, Philip Garner and Alexandros Lazaridis. Confirm which voice, dataset and output terms apply before publication. The model and runtime licenses alone do not establish the terms of the Woodland MP3s or determine the required placement of website credits. [Upstream training-data credits](https://huggingface.co/hexgrad/Kokoro-82M#creative-commons-attribution) · [SIWIS dataset citation and terms](https://doi.org/10.7488/ds/1705) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- The About README predates the Home Kokoro replacements. The eight measured Home section files match the Kokoro output pack byte for byte. Any earlier Murf-derived files or historical Git blobs require their own rights review if proposed for distribution.

## Phase 2B scope

Adapt the reference section resolver and button to Rooted’s existing `PrerecordedAudioProvider` and language context. Use explicit asset IDs tied to approved visible EN/FR passages and release only approved registry entries. Use the same player for main-page and later dialog controls, preserve the existing image and tree lookups until their assets are approved, and keep missing or unsupported audio in an unavailable state. Test single-stream playback, start/stop and restart, language and route changes, dialog close cleanup, isolated media errors, localized accessible control labels and keyboard behavior. Roll out the approved main-page set first. Keep popup content integration and missing recordings in Phase 3, and Map and Talking Trees recording decisions in their own phases.
