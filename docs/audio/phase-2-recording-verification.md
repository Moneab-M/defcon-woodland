# Phase 2 recording verification

Phase 2A · December 3, 2026 · Rooted branch `feature/rooted-ui-integration-v2` at `1b58488`

**70 of 70 reference MP3s passed the decode check.** On December 4, 2026 the project member reported English listening results and general French audio quality results for 14 Home and About pairs, including the About Story cards and timeline. The other 42 recordings still await listening verification. The [Phase 1 inventory](phase-1-reconciliation.md) identifies the 35 pairs. The [production standard](audio-production-standard.md) records the settings and release requirements.

## Reference files and provenance

- Each table row’s stem gives two filenames, `<stem>_en.mp3` and `<stem>_fr.mp3`, at `ecd0a22:public/audio/sections/`. Rooted at `1b58488` contains no section MP3s. All 70 measured blobs match the corresponding files at `73b7326`. The 48 script-backed files also match `64abacc`. Retrieve the exact reference asset with `git show ecd0a22:public/audio/sections/<stem>_<lang>.mp3`.
- Original pack `~/Downloads/Woodland_About_Kokoro_Offline`. The 14 Home/About section clips match `generated_audio/<stem>_<lang>.mp3` byte for byte. The 34 SCRUM-28 clips match `generated_audio/scrum28/<stem>_<lang>.mp3` byte for byte. The script-backed rows link to the exact recoverable text inputs. Matching bytes tie the Git assets to the pack’s outputs. Per-run arguments and emitted phonemes remain unverified. The dated listening results below record the scope of human verification.
- The other 22 files are About Story assets from `98df305` and `73b7326`. Their scripts and local output copies were absent from the inspected generation pack. The About Story review and historical dictionaries establish the intended content and order. The retired Home full-page pair belongs to a different page sequence and is outside the 70-file set.
- Compare Rooted wording with the English or French entry in `1b58488:src/content/multilingualContentStore.js`. Phase 1 retains the historical source and page key for each passage. The source-text comparisons below treat punctuation, whitespace, apostrophe style and decorative emoji as display details except where the spoken segmentation matters.

## Measurement results

All 70 files have an MP3 container and one MP3 stream at **24,000 Hz, mono, 128 kbps**. Duration spans **2.852–45.011 seconds**. Integrated loudness spans **−27.40 to −22.84 LUFS** and true peak spans **−9.68 to −3.85 dBTP**. **49** are inside the proposed loudness band. **21** are outside it, **8** low and **13** high. **0** exceed the proposed −1.5 dBTP ceiling. The true-peak values are decoded audio measurements. The FFmpeg metadata names the muxer, and the libmp3lame encoder choice is evidenced by the scripts.

Each EN/FR measurement cell lists **seconds / LUFS integrated / dBTP**. **†** flags loudness outside −26.5 to −23.5 LUFS inclusive. Bitrates in the table’s common format are stream bitrates. The file-level rates reported by ffprobe include metadata and framing overhead and range from 128.248 to 132.237 kbps.

I measured the Git blobs with ffprobe and decoded each to FFmpeg’s null muxer with `-xerror -af loudnorm=print_format=json`, recording the JSON `input_i` and `input_tp` fields (ffprobe and FFmpeg 9.0.2). Durations are ffprobe container durations from seekable files. Reference files were read from Git and checked in scratch storage.

A decoded signal check found about **0.27–0.40 seconds of low-level tail** after the last 10 ms RMS window at or above −45 dBFS in every file. A clean file ending leaves open the possibility of missing speech before the tail. Prioritize the French Heron clip (5.698 seconds for about 22 words), the brief About Story cards and the longer multi-part dialogs for word-by-word and ending checks. No truncation was confirmed. The short Natural Burial cards have a documented scope explanation below.

## Main-page narration

These 18 pairs have original generation inputs. The body text matches the historical translations in `a5776e4` for Home and About and `64abacc` for Ecosystem and Natural Burial. Phase 1 mapped the Home paragraphs. The Home generators prepend the welcome or card title, which Rooted already displays in English. The current Home browser Read Aloud button receives only the paragraph. Home’s Rooted marketing headline and card subtitles are outside the script. The three About section clips are paragraph-only. Ecosystem feature clips include the label, while its species and pillar clips use the body only.

| Passage and MP3 stem | Input provenance | EN | FR | Text comparison with Rooted at `1b58488` | Listening focus |
| --- | --- | ---: | ---: | --- | --- |
| [Welcome and introduction](#home_hero) · `home_hero` | `generate_home_{en,fr}.py` | 9.419 / −26.26 / −8.23 | 8.598 / −24.21 / −6.11 | EN welcome and subtitle align. FR welcome and subtitle both differ. | Welcome, site name and end of the subtitle. |
| [Conservation Projects](#home_conservation) · `home_conservation` | `generate_home_{en,fr}.py` | 9.130 / −26.71 / −7.25 † | 8.288 / −24.19 / −5.05 | EN title and body align. FR body rewritten. | Title and “générations futures”. |
| [Sustainable Practices](#home_sustainable) · `home_sustainable` | `generate_home_{en,fr}.py` | 8.695 / −26.02 / −8.35 | 7.341 / −23.68 / −6.60 | EN title and body align. FR switches from informal “Apprends” to “Découvrez” and rewrites the body. | Title and French register. |
| [Wildlife Protection](#home_wildlife) · `home_wildlife` | `generate_home_{en,fr}.py` | 8.501 / −26.03 / −6.65 | 8.803 / −23.90 / −5.32 | EN title and body align. FR body rewritten, including “espèces menacées”. | Title and complete biodiversity sentence. |
| [About Us](#about_about) · `about_about` | `generate_about.py` + matching `.txt` | 11.208 / −25.71 / −7.16 | 12.373 / −24.12 / −4.89 | EN paragraph aligns. FR rewrites the paragraph and local name. | St. Margaret’s Bay in both languages. |
| [Mission](#about_mission) · `about_mission` | `generate_about.py` + matching `.txt` | 11.893 / −25.47 / −6.02 | 14.169 / −24.17 / −5.72 | EN paragraph aligns. FR rewrites the paragraph. | All three sentences and “activités”. |
| [Vision](#about_vision) · `about_vision` | `generate_about.py` + matching `.txt` | 10.677 / −25.85 / −7.94 | 13.634 / −24.17 / −5.77 | EN paragraph aligns. FR rewrites the opening and the space-to-live wording. | Sentence endings and “de nombreuses années”. |
| [Ecosystem introduction](#ecosystem_intro) · `ecosystem_intro` | `generate_scrum28_{en,fr}.py` | 16.884 / −26.13 / −6.41 | 14.409 / −24.38 / −5.39 | EN body aligns. FR body rewritten. | Both sentences and “l’équilibre de la nature”. |
| [Great Blue Heron card](#ecosystem_heron) · `ecosystem_heron` | `generate_scrum28_{en,fr}.py` | 5.748 / −27.40 / −6.79 † | 5.698 / −23.44 / −5.28 † | EN body aligns. FR body rewritten. Species title is outside input. | Fast FR delivery and the final “près de l’eau”. |
| [White-Tailed Deer card](#ecosystem_deer) · `ecosystem_deer` | `generate_scrum28_{en,fr}.py` | 4.553 / −25.93 / −8.79 | 4.751 / −23.85 / −5.73 | EN body aligns. FR body rewritten. Species title is outside input. | Both FR sentences and “prairies”. |
| [Eastern Coyote card](#ecosystem_coyote) · `ecosystem_coyote` | `generate_scrum28_{en,fr}.py` | 11.337 / −26.40 / −8.60 | 9.195 / −24.09 / −6.24 | EN body aligns. FR input omits Rooted’s “opportuniste”. Species title is outside input. | Coyote and the complete small-mammals phrase. |
| [Yellow Birch Trees feature](#ecosystem_birch) · `ecosystem_birch` | `generate_scrum28_{en,fr}.py` | 13.121 / −25.95 / −6.65 | 11.395 / −23.82 / −5.89 | EN label and body align. FR body rewritten. | Label and all FR sentences. |
| [Wetlands feature](#ecosystem_wetlands) · `ecosystem_wetlands` | `generate_scrum28_{en,fr}.py` | 12.838 / −26.24 / −8.10 | 12.002 / −23.85 / −5.08 | EN label and body align. FR body rewritten. | Label and the plants at the end. |
| [Historical Artifacts feature](#ecosystem_artifacts) · `ecosystem_artifacts` | `generate_scrum28_{en,fr}.py` | 9.291 / −26.20 / −7.14 | 6.999 / −23.32 / −5.41 † | EN label and body align. FR “Objets historiques” replaces the Rooted label “Artefacts historiques” in the input, and the body differs. | FR label and final sentence at the faster pace. |
| [Flora card](#ecosystem_flora) · `ecosystem_flora` | `generate_scrum28_{en,fr}.py` | 8.810 / −26.63 / −8.17 † | 7.937 / −23.72 / −5.38 | EN body aligns. FR body rewritten. Pillar title is outside input. | Bouleaux jaunes, fleurs sauvages and fougères. |
| [Fauna card](#ecosystem_fauna) · `ecosystem_fauna` | `generate_scrum28_{en,fr}.py` | 9.382 / −25.89 / −8.11 | 8.204 / −24.11 / −4.58 | EN body aligns. FR body rewritten. Pillar title is outside input. | All species mentions and both FR sentences. |
| [Fungi card](#ecosystem_fungi) · `ecosystem_fungi` | `generate_scrum28_{en,fr}.py` | 9.375 / −26.57 / −8.12 † | 7.629 / −23.82 / −5.97 | EN body aligns. FR input uses a simpler description in place of the Rooted symbiosis wording. Pillar title is outside input. | Fungi terms and final plant reference. |
| [Natural Burial introduction](#naturalburial_description) · `naturalburial_description` | `generate_scrum28_{en,fr}.py` | 23.806 / −26.32 / −6.99 | 18.242 / −24.68 / −5.78 | EN body aligns. FR body rewritten. Heading is outside input. | All sentences, especially the final biodegradable-materials phrase. |

## Phase 3 popup narration

These three Natural Burial pairs have original segmented inputs. Historical `64abacc` dialog headings and bodies are consistent with the script literals. Phase 1 quoted the bodies. The generators also say the headings, vocalize Types list labels, add punctuation and separate the English Markers opening title. Long clips still need listening through every segment. Four further About popups are listed under uncertain provenance.

| Passage and MP3 stem | Input provenance | EN | FR | Text reconciliation with Rooted | Listening focus (pending in EN and FR) |
| --- | --- | ---: | ---: | --- | --- |
| [Types](#naturalburial_modal_types) · `naturalburial_modal_types` | `generate_scrum28_modals_{en,fr}.py` | 43.781 / −26.26 / −6.45 | 45.011 / −23.20 / −3.85 † | EN heading and body align after list vocalization. FR body differs and the input qualifies tree pod burial as a concept. | Both list sections, three items in each, and the final concept qualifier. |
| [Markers](#naturalburial_modal_markers) · `naturalburial_modal_markers` | `generate_scrum28_modals_{en,fr}.py` | 38.825 / −26.25 / −6.97 | 38.510 / −23.45 / −4.25 † | EN heading and body align, with an added sentence break. FR heading and body differ. The FR input includes upright and flat marker examples missing from Rooted. | Heading, all examples, clean sentence joins and the closing landscape phrase. |
| [Locations](#naturalburial_modal_locations) · `naturalburial_modal_locations` | `generate_scrum28_modals_{en,fr}.py` | 9.853 / −25.99 / −7.78 | 10.270 / −24.01 / −5.95 | EN heading and body align. FR heading and terms differ. | Heading and the last cemetery option. Confirm approved local scope. |

## Recordings requiring text or pronunciation review

### Natural Burial short cards

The six MP3s run **4.557–5.663 seconds**. The script comments and effective inputs specify the matching `64abacc` `naturalBurial.<card>.title` and `.summary`. Phase 1 mapped the much longer `.speech` fields, which correspond to Rooted’s `naturalBurial.cards.<card>.tts`. These short MP3s are candidates for the title and short summary. The longer browser narration needs its own approved recording if the team wants to replace it with prerecorded audio.

| Passage and MP3 stem | Input provenance | EN | FR | Text reconciliation with Rooted | Listening focus (pending in EN and FR) |
| --- | --- | ---: | ---: | --- | --- |
| [Types card](#naturalburial_types) · `naturalburial_types` | `generate_scrum28_{en,fr}.py` | 5.605 / −26.94 / −8.78 † | 5.663 / −23.45 / −6.16 † | EN title and short summary align. FR summary differs (“autres choix” vs. “options”). | Both headings, final words and whether the team wants the short scope. |
| [Markers card](#naturalburial_markers) · `naturalburial_markers` | `generate_scrum28_{en,fr}.py` | 4.557 / −26.61 / −8.65 † | 5.216 / −23.34 / −6.61 † | EN title and short summary align after omitting the decorative emoji. FR title and summary use “Marqueurs” where Rooted uses “Repères”. | Marqueurs pronunciation, the complete examples and the approved short wording. |
| [Locations card](#naturalburial_locations) · `naturalburial_locations` | `generate_scrum28_{en,fr}.py` | 4.778 / −26.67 / −9.19 † | 4.557 / −23.35 / −4.99 † | EN title and short summary align after omitting the decorative emoji. FR uses “Lieux de sépulture” and “Terrains” where Rooted uses “Lieux d’inhumation” and “Sites”. | The heading and complete conservation-area phrase. |

### Corrections across the set

- **French copy alignment.** Every script-backed FR clip differs from the intended current Rooted passage in wording or scope. After listening, use the approved matching source text for existing clips if the project chooses that wording. If the approved Rooted wording differs, regenerate the affected FR clip. Confirm Home Hero’s welcome, Ecosystem Coyote’s “opportuniste”, Historical Artifacts’ label, all three Natural Burial card summaries and the expanded French Markers dialog. Preserve approved additions where they can be read independently.
- **Content approval.** Retain the Types dialog’s tree pod burial concept qualifier in both languages. Verify statements about permanent protection and distinguish general burial options from offerings at the site. The English Markers opening runs two phrases together in Rooted copy. Break them into a heading or separate sentence to align with the input. The About Story timeline dates and proposed detail copy need approval before release.
- **Speech corrections.** No pronunciation defect has been confirmed in this pass. A fluent Canadian French reviewer must check the France French voice, register, technical terms and names. If the approved language or accent requires a different performance, regenerate using the approved text and pronunciation. Use the individual listening notes to locate omissions, rushed delivery, bad joins and malformed list readings.
- **Level exceptions.** Review the 21 † recordings in context before deciding on gain correction or regeneration. Genuine word loss, unacceptable pronunciation or an approved substantive script change warrants a revised recording. Decode success and loudness in range are technical checks only.

## Recordings with uncertain generation provenance

The `73b7326:docs/about-story-review.md` notes link the files to `73b7326:src/i18n/{en,fr}.js` through the IDs in `73b7326:src/pages/aboutStory.js`. The historical comparison text remains in the [Phase 1 inventory](phase-1-reconciliation.md#existing-prerecorded-sections). Start with that text and record any spoken differences. Exact text concatenation, punctuation, rendered phonemes and per-file settings are unknown. The documented order for card clips is name then note. For timeline clips it is period then text. For details it is name, category, both intro paragraphs and the labelled habitat, role and closing fact sections.

### Main-page About Story cards and timeline

| Passage and MP3 stem | Input provenance | EN | FR | Baseline text comparison | Listening focus from the original audit |
| --- | --- | ---: | ---: | --- | --- |
| Red Maple card · `about_spotlight-red-maple` | About Story review + dictionaries | 2.883 / −26.36 / −7.12 | 3.950 / −23.25 / −5.61 † | EN name and note match the reference. FR note differs. | Name and complete autumn-leaves note. The apparent EN pace is high. |
| Black-Capped Chickadee card · `about_spotlight-chickadee` | About Story review + dictionaries | 3.125 / −26.38 / −6.94 | 3.799 / −23.72 / −6.23 | EN name and note match the reference. FR note differs. | Both species names and the complete mixed-woods note. |
| White-Tailed Deer card · `about_spotlight-deer` | About Story review + dictionaries | 3.252 / −26.89 / −9.68 † | 3.085 / −22.84 / −6.40 † | EN name and note match the reference. FR note differs. | Fast FR delivery, “Cerf de Virginie” and the end of the note. |
| Bracken Fern card · `about_spotlight-fern` | About Story review + dictionaries | 2.852 / −26.30 / −9.22 | 4.270 / −23.02 / −7.11 † | EN name and note match the reference. FR differs only in the display hyphen in “Fougère-aigle”. | The fast EN line, complete note and French species name. |
| Early 2000s chapter · `about_timeline-early` | About Story review + dictionaries | 6.373 / −26.35 / −8.68 | 7.985 / −23.32 / −5.85 † | EN period and text match the reference. FR body rewritten. | Spoken 2000s and cleanup wording. |
| 2010s chapter · `about_timeline-growth` | About Story review + dictionaries | 6.725 / −26.12 / −6.21 | 6.749 / −23.55 / −5.08 | EN period and text match the reference. FR adds that the groups were formal and rewrites their role. | Spoken 2010s, final education clause and client-approved chronology. |
| Today chapter · `about_timeline-today` | About Story review + dictionaries | 5.999 / −26.09 / −9.32 | 6.280 / −23.64 / −5.07 | EN period and text match the reference. FR shifts from small conservation projects to community projects. | Period label and the approved description of current use. |

### Phase 3 About Story popups

| Passage and MP3 stem | Input provenance | EN | FR | Text reconciliation with Rooted | Listening focus (pending in EN and FR) |
| --- | --- | ---: | ---: | --- | --- |
| Red Maple dialog · `about_spotlight-red-maple-detail` | About Story review + dictionaries | 30.047 / −25.85 / −5.46 | 31.800 / −23.44 / −4.12 † | No equivalent Rooted dialog. Adopt approved EN/FR source passages before pairing. | Both intros, three labelled detail blocks and the flower fact. |
| Black-Capped Chickadee dialog · `about_spotlight-chickadee-detail` | About Story review + dictionaries | 30.242 / −26.10 / −7.26 | 31.703 / −23.60 / −4.31 | No equivalent Rooted dialog. Adopt approved EN/FR source passages before pairing. | Both intros, all labels and the final seed-caching fact. |
| White-Tailed Deer dialog · `about_spotlight-deer-detail` | About Story review + dictionaries | 30.782 / −26.32 / −7.67 | 32.020 / −23.45 / −4.97 † | No equivalent Rooted dialog. The Ecosystem Deer dialog may share the clip and matching text after approval. | Both intros, all labels and the ending about the fawn’s coat. |
| Bracken Fern dialog · `about_spotlight-fern-detail` | About Story review + dictionaries | 34.739 / −26.01 / −6.74 | 35.533 / −23.64 / −4.36 | No equivalent Rooted dialog. Adopt approved EN/FR source passages before pairing. | Both intros, all labels and the final spores fact. |

## Phase 2C listening results

User-reported on December 4, 2026 for the exact `64abacc:public/audio/sections/` files. English passed for wording, clarity, pacing and perceived volume. French passed general audio quality. Fluent review of the French wording and pronunciation and confirmation of Canadian French suitability remain pending for all seven French clips.

| Stem | English listening | French audio quality | Fluent Canadian French review |
| --- | --- | --- | --- |
| `home_hero` | Passed | Passed | Pending |
| `home_conservation` | Passed | Passed | Pending |
| `home_sustainable` | Passed | Passed | Pending |
| `home_wildlife` | Passed | Passed | Pending |
| `about_about` | Passed | Passed | Pending |
| `about_mission` | Passed | Passed | Pending |
| `about_vision` | Passed | Passed | Pending |

The English Conservation Projects clip still measures −26.71 LUFS against the preliminary lower bound of −26.5 LUFS. Its perceived volume passed listening. Disposition of the measurement exception, content approval, rights and credits, and publication approval remain pending. See the [Phase 2C implementation report](phase-2c-implementation-report.md) for the provisional integration.

The user also reported that the preceding Phase 2C batch passed all 12 manual browser acceptance checks.

## Phase 2C.2 About Story listening results

The user reported these results on December 4, 2026 for the `73b7326:public/audio/sections/` recordings.

| Stem | English listening | French general audio quality |
| --- | --- | --- |
| `about_spotlight-red-maple` | Passed | Passed |
| `about_spotlight-chickadee` | Passed | Passed |
| `about_spotlight-deer` | Passed | Passed |
| `about_spotlight-fern` | Passed | Passed |
| `about_timeline-early` | Passed | Passed |
| `about_timeline-growth` | Passed | Passed |
| `about_timeline-today` | Passed | Passed |

The historical dictionaries provide comparison passages. Exact generation inputs remain unverified because the executable scripts were unavailable. Fluent Canadian French text and pronunciation review, client approval of species facts and the timeline, and publication approval are pending. The five preliminary loudness exceptions marked above remain for disposition. See the [About Story report](phase-2c-about-story-report.md) for the copy and asset reconciliation.

## Phase 2A reuse shortlist

- **First main-page English candidates (14).** `home_{hero,sustainable,wildlife}`, `about_{about,mission,vision}`, `ecosystem_{intro,deer,coyote,birch,wetlands,artifacts,fauna}` and `naturalburial_description`, taking the `_en` file of each. Their script wording aligns with the visible passage and measurements are inside the preliminary targets. The Home control is scoped to the welcome or title plus paragraph. Home and About listening outcomes are listed above. The other candidates still await listening verification.
- **Phase 3 English candidates (3).** The three `naturalburial_modal_*_en` clips are inside the preliminary targets and align with the Rooted dialog wording. Approve the facts, the scope and the minor Markers punctuation update before reuse.
- **Conditional reuse.** The other seven script-backed English clips fall outside the preliminary loudness band. Three of those seven are the intentionally short Natural Burial cards. The 24 script-backed French clips require approved matching visible copy or regeneration for the approved wording. Any About Story reuse requires a listening comparison against the documented passages and approved visible copy. All categories require the production standard’s release checks.

## Listening and approval checklist

- [ ] Open the exact reference blob in each language beside its input or historical comparison passage. Record the filename, Git reference, language, reviewer and date for each clip.
- [ ] Mark whether the spoken wording is complete and whether the same passage is visible in Rooted. Check any heading, list labels, first and last words of every segment and all content called out in the row.
- [ ] Check intelligibility, pace, pauses, abrupt starts or ends, repeats, joins, distracting noise and perceived loudness during navigation and language switching. Listen through the shortest card clips and each long dialog in full.
- [ ] Confirm local and technical pronunciation. Obtain fluent Canadian French review of every French clip and its proposed text.
- [ ] Record the verdict for each language as approved, align visible text, review levels, regenerate, or pending. Capture any defect with a timestamp and note the approved visible passage and any client sign-off.

## Exact recovered generation inputs

Each block is the English input text or, for French, the text before phonemization. The script uses each single-line block in one synthesis call after any source-string assembly. Each line in a Natural Burial popup block is a separate synthesis segment, in order. This preserves generator punctuation, numbered-list spelling and segment boundaries. Check the prepared inputs against the audio by ear.

### `home_hero`

**EN**

```text
Welcome to the Woodland Conservation Site. Explore the serenity of nature and contribute to preserving the delicate balance of our ecosystem.
```

**FR**

```text
Bienvenue sur le Site de conservation Woodland. Découvre le calme de la nature et aide à protéger l'équilibre fragile de notre écosystème.
```

### `home_conservation`

**EN**

```text
Conservation Projects. We focus on preserving natural habitats and wildlife to ensure a healthy ecosystem for future generations.
```

**FR**

```text
Projets de conservation. Nous protégeons les habitats naturels et la faune pour garder un écosystème en santé pour les générations futures.
```

### `home_sustainable`

**EN**

```text
Sustainable Practices. Learn about eco-friendly practices that help reduce our carbon footprint and contribute to a greener planet.
```

**FR**

```text
Pratiques durables. Apprends des gestes écologiques qui réduisent notre empreinte carbone et aident à bâtir une planète plus verte.
```

### `home_wildlife`

**EN**

```text
Wildlife Protection. We are committed to protecting endangered species and restoring biodiversity to our natural surroundings.
```

**FR**

```text
Protection de la faune. Nous nous engageons à protéger les espèces en voie de disparition et à rendre la biodiversité à notre milieu naturel.
```

### `about_about`

**EN**

```text
We care for the woodlands around St. Margaret’s Bay. We work with neighbours to protect trees, clean water, and wildlife. We share simple steps that anyone can take to help nature.
```

**FR**

```text
Nous prenons soin des boisés autour de St. Margaret’s Bay. Nous travaillons avec nos voisins pour protéger les arbres, l'eau propre et la faune. Nous partageons des gestes simples que tout le monde peut faire pour aider la nature.
```

### `about_mission`

**EN**

```text
Our mission is to protect local habitats and support a healthy forest. We plant trees, remove waste, and invite people to join events. Small actions add up when we work together.
```

**FR**

```text
Notre mission est de protéger les habitats d'ici et de garder la forêt en santé. Nous plantons des arbres, nous ramassons les déchets et nous invitons les gens à se joindre à nos activités. Les petits gestes comptent quand on travaille ensemble.
```

### `about_vision`

**EN**

```text
We see a future where our woodlands thrive. Trails are safe, streams run clean, and animals have space to live. Families can learn and enjoy nature for many years.
```

**FR**

```text
Nous voyons un avenir où nos boisés sont en pleine santé. Les sentiers sont sécuritaires, les ruisseaux sont propres et les animaux ont de la place pour vivre. Les familles peuvent apprendre et profiter de la nature pendant de nombreuses années.
```

### `ecosystem_intro`

**EN**

```text
This woodland conservation site is home to a diverse and vibrant ecosystem, teeming with life and natural beauty. Our woodlands are characterized by a rich variety of flora and fauna, each playing a crucial role in maintaining the ecological balance.
```

**FR**

```text
Ce site de conservation du boisé abrite un écosystème riche et vivant, rempli de vie et de beauté naturelle. Nos boisés comptent une grande variété de plantes et d'animaux, et chacun joue un rôle important pour garder l'équilibre de la nature.
```

### `ecosystem_heron`

**EN**

```text
Herons are wading birds known for their long legs and necks, often found near water bodies.
```

**FR**

```text
Les hérons sont des oiseaux échassiers qui ont de longues pattes et un long cou. On les voit souvent près de l'eau.
```

### `ecosystem_deer`

**EN**

```text
Deer are graceful herbivores, commonly found in forests and grasslands.
```

**FR**

```text
Les cerfs sont des herbivores gracieux. On les trouve souvent dans les forêts et les prairies.
```

### `ecosystem_coyote`

**EN**

```text
The coyote is a highly adaptable, opportunistic predator, playing a key role in maintaining the balance of local ecosystems by controlling populations of small mammals.
```

**FR**

```text
Le coyote est un prédateur très adaptable. Il aide à garder l'équilibre des écosystèmes de la région en contrôlant le nombre de petits mammifères.
```

### `ecosystem_birch`

**EN**

```text
Yellow Birch Trees: These majestic trees are a hallmark of our woodland, providing habitat and food for numerous species. Their distinctive yellow bark and graceful form make them a standout feature.
```

**FR**

```text
Bouleaux jaunes : Ces arbres majestueux sont un symbole de notre boisé. Ils offrent un abri et de la nourriture à de nombreuses espèces. Leur écorce jaune et leur belle forme les font remarquer.
```

### `ecosystem_wetlands`

**EN**

```text
Wetlands: Our wetlands are vital for water purification, flood control, and providing a habitat for a wide range of wildlife. They are a haven for birds, amphibians, and aquatic plants.
```

**FR**

```text
Milieux humides : Nos milieux humides sont importants pour nettoyer l'eau, limiter les inondations et abriter toutes sortes d'animaux. Ce sont des refuges pour les oiseaux, les amphibiens et les plantes aquatiques.
```

### `ecosystem_artifacts`

**EN**

```text
Historical Artifacts: Scattered throughout the woodland are remnants of the past, providing insight into how people lived in a time long forgotten.
```

**FR**

```text
Objets historiques : Dans le boisé, on trouve des traces du passé. Elles nous montrent comment les gens vivaient il y a très longtemps.
```

### `ecosystem_flora`

**EN**

```text
Our woodlands are adorned with a variety of plant species, including towering Yellow Birch Trees, delicate wildflowers, and lush ferns.
```

**FR**

```text
Nos boisés sont ornés de nombreuses espèces de plantes, dont de grands bouleaux jaunes, de délicates fleurs sauvages et de belles fougères.
```

### `ecosystem_fauna`

**EN**

```text
Among the fauna, you can find graceful deer, playful foxes, and a myriad of bird species, each contributing to the vibrant ecosystem.
```

**FR**

```text
Parmi les animaux, on peut voir des cerfs gracieux, des renards joueurs et une foule d'espèces d'oiseaux. Tous contribuent à la vie de l'écosystème.
```

### `ecosystem_fungi`

**EN**

```text
Woodland fungi play a vital role in the ecosystem, breaking down organic matter and forming symbiotic relationships with trees and plants.
```

**FR**

```text
Les champignons du boisé sont très utiles. Ils transforment la matière morte et s'associent aux arbres et aux plantes pour s'entraider.
```

### `naturalburial_description`

**EN**

```text
Natural burial is an eco-friendly alternative to conventional burial methods that emphasizes the conservation of natural resources and the reduction of environmental impact. This practice involves the interment of the body in a biodegradable coffin, shroud, or directly in the soil, without the use of embalming fluids or non-biodegradable materials.
```

**FR**

```text
L'inhumation naturelle est une façon respectueuse de la nature de mettre un défunt en terre. Elle protège les ressources naturelles et réduit l'effet sur l'environnement. Le corps est déposé dans un cercueil biodégradable, dans un linceul ou directement dans le sol, sans produit d'embaumement ni matériau qui ne se décompose pas.
```

### `naturalburial_modal_types`

**EN**

```text
Types of Natural Burial.
Natural burial (or green burial) focuses on environmentally sustainable ways of returning a body to the earth.
Part one: Traditional Natural Burial Sites.
One: Conservation Burial Grounds - Highest standard, land is protected forever.
Two: Natural Burial Grounds - Managed woodland/meadow habitats.
Three: Hybrid Cemeteries - Conventional cemeteries with natural burial sections.
Part two: Alternative Eco-Friendly Methods.
One: Natural Organic Reduction (Human Composting).
Two: Alkaline Hydrolysis (Water Cremation).
Three: Tree Pod Burial (Concept).
```

**FR**

```text
Types d'inhumation naturelle.
L'inhumation naturelle (ou inhumation verte) cherche des façons de remettre un corps à la terre qui respectent l'environnement.
Première partie : Sites d'inhumation naturelle traditionnels.
Un : Terrains de conservation - Le plus haut niveau de protection, la terre est protégée pour toujours.
Deux : Terrains d'inhumation naturelle - Milieux de boisés ou de prés bien entretenus.
Trois : Cimetières hybrides - Cimetières habituels qui ont une section d'inhumation naturelle.
Deuxième partie : Autres méthodes respectueuses de la nature.
Un : Réduction organique naturelle (compostage humain).
Deux : Hydrolyse alcaline (crémation par l'eau).
Trois : Inhumation dans une capsule d'arbre (idée à l'étude).
```

### `naturalburial_modal_markers`

**EN**

```text
Burial Markers.
Traditional and Natural Burial Markers.
Physical markers range from the traditional to the environmentally sensitive.
Upright Headstones are common in conventional cemeteries but are generally avoided in natural settings.
Flat Markers (plaques set flush with the ground) are often used in hybrid cemeteries for simple identification.
In strict natural burial grounds, the preferred markers are a Natural Stone/Fieldstone or a Living Marker, such as a native tree or shrub, ensuring the memorial blends into and supports the natural landscape.
```

**FR**

```text
Marqueurs de sépulture.
Marqueurs de sépulture traditionnels et naturels.
Les marqueurs vont des plus traditionnels aux plus respectueux de l'environnement.
Les pierres tombales debout sont courantes dans les cimetières habituels, mais on les évite en général dans un cadre naturel.
Les marqueurs plats (plaques posées au ras du sol) servent souvent dans les cimetières hybrides pour identifier simplement une tombe.
Dans les terrains d'inhumation naturelle stricts, on préfère une pierre naturelle ou un marqueur vivant, comme un arbre ou un arbuste de la région.
Ainsi, le souvenir se fond dans le paysage naturel et l'appuie.
```

### `naturalburial_modal_locations`

**EN**

```text
Burial Locations.
Natural burials take place in natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries.
```

**FR**

```text
Lieux de sépulture.
Les inhumations naturelles ont lieu dans des terrains d'inhumation naturelle, des aires de conservation, des boisés, des prés ou des cimetières verts.
```

### `naturalburial_types`

**EN**

```text
Types of Burial. Biodegradable coffins, shrouds, and natural burial options.
```

**FR**

```text
Types d'inhumation. Cercueils biodégradables, linceuls et autres choix d'inhumation naturelle.
```

### `naturalburial_markers`

**EN**

```text
Burial Markers. Natural markers like trees, stones, or plants.
```

**FR**

```text
Marqueurs de sépulture. Des marqueurs naturels comme des arbres, des pierres ou des plantes.
```

### `naturalburial_locations`

**EN**

```text
Burial Locations. Natural burial grounds and conservation areas.
```

**FR**

```text
Lieux de sépulture. Terrains d'inhumation naturelle et aires de conservation.
```
