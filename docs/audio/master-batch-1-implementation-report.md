# DEFCON Woodland · Master Batch 1 implementation report

December 5, 2026 · `feature/rooted-ui-integration-v2` · HEAD `1b58488`

Batch 1 adds 62 original MP3s to the 28 Phase 2 recordings and connects them to the existing Rooted pages. The 13 core detail cards and the Home Yellow Birch detail use one accessible modal component. Four dialogs still need a suitable active photograph and five Ecosystem dialogs still need recordings. All 90 MP3s are staged for opt-in local use. Client publication approval and formal French review remain pending.

## Changes by file

| Files | Batch 1 changes |
| --- | --- |
| `src/audio/sectionAudio.js` | Registered the bilingual local pairs by page and section. The five undelivered Ecosystem detail pairs have stable IDs. `PUBLISHED_SECTION_AUDIO` remains empty. |
| `src/Components/DetailDialog.jsx`, `src/Components/DetailTrigger.jsx`, `src/Components/useDialogFocus.js` | Shared accessible dialog and separate image or text opener, with the dialog title as initial focus, a visible Close button, native modal interaction and focus return to the exact opener. Section audio releases on unmount. |
| `src/Components/ImageAudioButton.jsx`, `src/pages/About.jsx` | Uses the shared language-specific photo description path and localizes its accessible name for each main photograph in EN/FR. Existing image-description files are still absent. Added About intro, four FAQ speakers inside their existing accordion answers and four detail dialogs. |
| `src/pages/Home.jsx` | Added What We Do, Yellow Birch summary and Yellow Birch detail controls. Removed the existing test-sign graphic from the card and dialog. The EN/FR dialog displays photo availability feedback. |
| `src/pages/Ecosystem.jsx`, `src/pages/NaturalBurial.jsx` | Migrated existing EN/FR section controls and wired all requested dialogs, including the shared About Deer detail. Restored the separate Natural Burial image and Learn more openers. |
| `src/pages/Gallery.jsx`, `src/pages/Contact.jsx` | Added one EN/FR introduction speaker on each page. |
| `src/content/multilingualContentStore.js` | Reconciled the EN/FR narration text, preserved the generated passage boundaries, added the new detail text and localized control and availability strings. |
| `local-audio/sections/` | Added 62 files from the sources in the inventory. The existing 28 files match their Phase 2 hashes. |
| `cypress/components/`, `cypress/e2e/`, `cypress/local-audio/master-batch-1.spec.js` | Updated affected fixtures and assertions and added coverage of the requested detail and native playback flows. |

The Rooted sections, Home actions and conservation figures, the About Us, Mission and Vision photographs, and the FAQ accordion remain in place. ID 410 stays open. The existing Mi’kmaq verification flag and localized copy remain as found. Where Mi’kmaq previously used browser speech for these sections or About image descriptions, the legacy path remains restricted to Mi’kmaq.

## Recording verification and text reconciliation

The three historical revisions were inspected using read-only `git show` and `git ls-tree`. The 34 Ecosystem and Natural Burial files came from `64abacc:public/audio/sections/`. The eight About details came from `73b7326:public/audio/sections/`. The same filenames also exist in `ecd0a22`, which documents the removal of the retired Home full-page pair. The 20 generated files came from the supplied `Woodland_New_Audio/batch-01-k408ihho` folder. Its manifest supplied the filename, ordered segments, input source lines, SHA-256 and stream metadata for each requested file.

The sources and staged files were compared byte for byte. All 90 hashes are distinct. FFprobe verified a single MP3 stream at 24 kHz, mono, 128 kbps, and FFmpeg decoded every file with `-xerror`. The generated manifest’s duration and stream fields matched the files. The manifest describes the offline Kokoro configuration with `af_heart` in `en-us`, `ff_siwis` with `fr-fr` phonemization, speed 0.95 and a 0.4-second segment gap. The measurements establish technical validity. Listening review of the 34 restored clips, eight provisionally accepted About details and 20 new clips is still due. Prior Phase 2 listening evidence remains in the existing reports. [Phase 2 recording verification](phase-2-recording-verification.md) · [Audio production standard](audio-production-standard.md)

| Passage | Reconciliation |
| --- | --- |
| Ecosystem intro, Heron, Deer and Coyote | The matching EN bodies were kept. The FR bodies now match the exact recovered script. The four headings stay visible outside the body-only recording. The separate Coyote detail preserves the superseded FR qualifier `opportuniste`. |
| Ecosystem Birch, Wetlands and Artifacts | The recorded EN label and body were kept. FR uses the recovered labels and bodies, including `Objets historiques`, and `limiter les inondations` in the Wetlands recording. The superseded FR Artifacts text explicitly situated the historical reference in this region. Retain that interpretation for client review along with the underlying artifact claim. |
| Ecosystem Flora, Fauna and Fungi | The matching EN bodies were kept. The FR bodies follow the recovered scripts. Pillar titles stay outside their body-only recordings. The Fungi detail explains the symbiotic relationship named explicitly in the previous FR copy. |
| Natural Burial description | The EN body was kept. FR now uses the recovered three sentences, including `sans produit d'embaumement ni matériau qui ne se décompose pas`. The visible page heading is outside both recordings. The separate bilingual scope sentence identifies the material as general and leaves actual site offerings unconfirmed. |
| Natural Burial short cards | Each speaker maps to the historical title followed by the short summary, including FR `Marqueurs de sépulture`, `Lieux de sépulture`, and `Terrains d'inhumation naturelle`. The symbols omitted by recording were removed from the EN/FR card titles. The longer former browser scripts are preserved in the reconciliation below and in the legacy dictionaries. |
| Natural Burial Types, Markers and Locations dialogs | Adopted the recovered titles and body sections in both languages. Types retains both lists, spoken ordinals and the tree pod qualifier. Markers preserves the separate opening label, upright and flush markers in both languages, and the natural or living marker examples. Locations preserves the single recorded body sentence and adds the visible site-scope sentence outside the recording. |
| About four detailed species passages | The historical About Story review and EN/FR dictionaries verify intended input order and wording. The original generation scripts for these eight files are absent from the verification inventory, so exact synthesis input and spoken delivery remain unverified. The visible order is historical name, category, both opening passages, habitat label and detail, ecological role label and detail, then closing fact label and detail. The material is grouped into three paragraphs. Ecosystem Deer reuses the same text, photograph and `about_spotlight-deer-detail` MP3 pair. |
| Generated Home, About, Gallery and Contact passages | All 20 manifest inputs matched the active wording. What We Do exposes the exact spoken heading and both paragraphs. Yellow Birch summary retains the species name followed by the short description. Its detail retains the species name followed by both sentences, presented as two paragraphs. Each FAQ speaks the existing question and answer, including the Phase 2 Read Aloud wording. About, Gallery and Contact intros speak their introductory body only. |

### Superseded Natural Burial information retained for review

- **Types.** The longer card described wood or bamboo coffins, burial shrouds made of natural fibres, and direct burial where the body contacts the soil. The page description still covers coffin, shroud and direct soil interment. The more specific material examples remain general educational copy pending review.
- **Markers.** The longer card also gave wooden posts and GPS coordinates as examples and contrasted them with headstone materials. The recovered detail covers upright headstones, flat plaques, natural stone, native trees and native shrubs. Preserve the distinction between a physical memorial marker and a recorded location coordinate when reviewing the additional examples.
- **Locations.** The longer card explained that eligible sites are specifically designated for environmentally friendly burial and habitat preservation. The recovered detail lists site categories. Confirm any local designation and protection arrangements before presenting a location as available for burial. The historical Types language about permanent land protection is a general category description and warrants client review before release.
- **French terminology.** Superseded Rooted terms include `Repères funéraires`, `Lieux d'inhumation` and `aquamation`. The visible passages follow the recovered narration terms, including `crémation par l’eau`. The final terminology and French voice still need client and fluent Canadian French review.

## Popup and image inventory

| Page and dialog | Image in active workspace | Local narration |
| --- | --- | --- |
| Home · Yellow Birch | Photo unavailable. `F-Spec-home.png` is a test sign. A species-confirmed Yellow Birch photograph is needed. | EN/FR generated detail pair |
| About · Red Maple | Existing `public/red-maple.jpg`, also used on the current Vision panel. The historical review identifies it as an existing project photo. Photographer, usage rights, locality and client approval remain unverified. | EN/FR historical detail pair |
| About · Black-Capped Chickadee | Photo unavailable. `73b7326:public/images/about/black-capped-chickadee.jpg` is a historical candidate credited to Courtney Celley/USFWS in the historical review. Client approval is pending. | EN/FR historical detail pair |
| About · White-Tailed Deer | Existing `src/assets/deer.jpg`, shared with Ecosystem. Provenance and client approval remain unverified. The historical About Story photo is a separate candidate credited to Y. Laskaris/USFWS in the historical review. | EN/FR historical detail pair |
| About · Bracken Fern | Photo unavailable. `73b7326:public/images/about/bracken-fern.jpg` is a historical candidate credited to North Cascades National Park/NPS in the historical review. The existing Ecosystem fern photo lacks a verified species ID. Client approval is pending. | EN/FR historical detail pair |
| Ecosystem · Great Blue Heron | Existing `src/assets/heron.jpg`. Provenance, locality and client approval remain unverified. | Unavailable in EN/FR |
| Ecosystem · White-Tailed Deer | Existing `src/assets/deer.jpg`, also used in About. | Same About pair |
| Ecosystem · Eastern Coyote | Existing `src/assets/coyote.jpg`. Verify the image’s identification, source and client approval. | Unavailable in EN/FR |
| Ecosystem · Flora | Existing `src/assets/fern.png` shows ferns under woodland trees and illustrates the understory. Provenance, locality and client approval remain unverified. | Unavailable in EN/FR |
| Ecosystem · Fauna | Existing `src/assets/deer.jpg` illustrates one animal in the general woodland text. Provenance, locality and client approval remain unverified. | Unavailable in EN/FR |
| Ecosystem · Fungi | Photo unavailable. An approved woodland fungi photograph is needed. The card retains its existing icon as the detail opener. | Unavailable in EN/FR |
| Natural Burial · Types, Markers, Locations | Existing `coffin.png`, `Marker.png` and `Gps.png` are treated as illustrations. Their authorship, rights and client approval remain unverified. They do not establish local services or a local burial location. | Three EN/FR historical detail pairs |

The historical chickadee, deer and bracken credits come from `73b7326:docs/about-story-review.md`. None of those external historical images was copied. Existing available assets are illustrative. New sourced photographs and generated illustrations require approval before publication. Proposed main-photo swaps remain pending review. About Us proposes `image1.jpg`, Vision proposes `lake.jpg`, and Mission has no proposed replacement.

## Proposed Ecosystem detail scripts

Each draft begins with its visible title, followed by the two paragraphs shown. These are proposed general natural-history scripts. They do not establish an on-site sighting, population effect, plant or fungi inventory, or species identification from a project photograph. The existing recorded summary claims about local wildlife, artifacts and habitat warrant client confirmation before release. A fluent Canadian French reviewer still needs to verify language and pronunciation.

### Great Blue Heron · `ecosystem_heron-detail`

**EN · Great Blue Heron**

The Great Blue Heron uses its long legs to wade through shallow water at the edges of ponds, marshes, and shorelines. It often stands still or takes slow steps while watching for prey.

Its long neck and pointed bill let it strike quickly at fish. It also eats other animals, including amphibians and insects. In flight, look for its neck folded back and its long legs trailing behind.

**FR · Grand héron**

Grâce à ses longues pattes, le grand héron peut marcher dans les eaux peu profondes au bord des étangs, des marais et du littoral. Il reste souvent immobile ou avance lentement en guettant ses proies.

Son long cou et son bec pointu lui permettent de saisir rapidement des poissons. Il mange aussi d’autres animaux, dont des amphibiens et des insectes. En vol, on le reconnaît à son cou replié et à ses longues pattes tendues vers l’arrière.

General natural-history references. [Cornell Lab, Great Blue Heron life history](https://www.allaboutbirds.org/guide/great_blue_heron/lifehistory)

### Eastern Coyote · `ecosystem_coyote-detail`

**EN · Eastern Coyote**

The Eastern Coyote is an adaptable, opportunistic predator. Its diet changes with what is available and can include small mammals such as voles and snowshoe hares, as well as fruit and carrion.

By hunting small mammals, coyotes can influence their numbers. Eastern coyotes are often most active at night and generally avoid people.

**FR · Coyote de l'Est**

Le coyote de l’Est est un prédateur opportuniste qui s’adapte facilement. Son alimentation varie selon ce qu’il trouve. Il peut manger de petits mammifères comme des campagnols et des lièvres d’Amérique, ainsi que des fruits et des charognes.

En chassant les petits mammifères, il peut avoir un effet sur leurs populations. Le coyote de l’Est est souvent plus actif la nuit et évite généralement les gens.

General natural-history references. [Nova Scotia, Eastern Coyote profile](https://novascotia.ca/natr/wildlife/living-with-wildlife/eastern-profile.asp) · [Shubenacadie Wildlife Park, Eastern Coyote](https://wildlifepark.novascotia.ca/species/eastern-coyote)

### Flora · `ecosystem_flora-detail`

**EN · Flora**

Woodland plants grow in layers. Yellow birches can rise into the canopy, while wildflowers and ferns grow below. The amount of light reaching the ground varies with the canopy and affects which plants grow there.

Yellow birch provides food as well as habitat. Birds such as chickadees eat its seeds, and white-tailed deer browse young trees. Its peeling yellow-bronze bark can help you recognize it.

**FR · Flore**

Les plantes du boisé poussent à différentes hauteurs. Les bouleaux jaunes peuvent atteindre la canopée. Plus bas poussent des fleurs sauvages et des fougères. La quantité de lumière qui atteint le sol dépend du couvert forestier et influence les plantes qui s’y installent.

Le bouleau jaune fournit un abri et de la nourriture. Des oiseaux comme les mésanges mangent ses graines, et le cerf de Virginie broute les jeunes arbres. Son écorce jaune bronze, qui se détache en fines lamelles, aide à le reconnaître.

General natural-history references. [Parks Canada, Kejimkujik forests](https://www.parks.canada.ca/pn-np/ns/kejimkujik/nature/flore-flora/forets-forests) · [USDA Forest Service, Yellow Birch](https://research.fs.usda.gov/feis/species-reviews/betall)

### Fauna · `ecosystem_fauna-detail`

**EN · Fauna**

The animals of a woodland can include white-tailed deer, red foxes, and many kinds of birds. Deer often browse at forest edges, where open feeding areas meet the shelter of trees.

Different animals use different parts of the forest. Tree cavities can provide shelter for birds, while foxes hunt prey such as small mammals. Both food and shelter shape where animals spend time.

**FR · Faune**

On peut trouver dans les boisés des cerfs de Virginie, des renards roux et de nombreuses espèces d’oiseaux. Les cerfs broutent souvent en lisière, où les espaces ouverts rejoignent l’abri des arbres.

Les animaux utilisent différentes parties du boisé. Les cavités des arbres peuvent abriter des oiseaux, tandis que les renards chassent notamment de petits mammifères. La nourriture et les abris influencent les endroits qu’ils fréquentent.

General natural-history references. [Nova Scotia wildlife profiles](https://novascotia.ca/natr/wildlife/wns/wns7f.asp) · [Parks Canada, Kejimkujik forests](https://www.parks.canada.ca/pn-np/ns/kejimkujik/nature/flore-flora/forets-forests)

### Fungi · `ecosystem_fungi-detail`

**EN · Fungi**

Some woodland fungi break down fallen wood and leaf litter. As that material decays, nutrients become available to other organisms in the forest.

Other fungi form partnerships with plant roots, called mycorrhizae. These fungi can help plants take up water and nutrients from the soil. In return, the plants supply sugars to the fungi.

**FR · Champignons**

Certains champignons du boisé décomposent le bois mort et les feuilles tombées au sol. Cette décomposition rend des éléments nutritifs accessibles à d’autres organismes de la forêt.

D’autres champignons s’associent aux racines des plantes. On appelle ces associations des mycorhizes. Ces champignons peuvent aider les plantes à absorber l’eau et les éléments nutritifs du sol. En retour, les plantes leur fournissent des sucres.

General natural-history references. [USDA Forest Service, role of fungi in wood decay](https://apps.fs.usda.gov/decaid/documents/A-Review-of-the-Role-of-Fungi-in-Wood-Decay-of-Forest-Ecosystems_Marcot2017.pdf#page=3)

## Recording inventory and SHA-256 hashes

All filenames are relative to `local-audio/sections/`. Historical source labels refer to `public/audio/sections/` at the named revision. Durations are FFprobe stream durations in seconds, rounded here to three decimals.

| Inventory group | MP3s |
| --- | ---: |
| Existing Phase 2 staging | 28 |
| Ecosystem from `64abacc` | 20 |
| Natural Burial from `64abacc` | 14 |
| About detail from `73b7326` | 8 |
| User-supplied generated Batch 1 | 20 |
| **Total** | **90** |

| Filename | Source | Seconds | SHA-256 |
| --- | --- | ---: | --- |
| `about_about_en.mp3` | ecd0a22 | 11.208 | `56bc9f9d12473420c4fb1249f8d09580ae4bbfc5312b464c9786215b1ec5bfcd` |
| `about_about_fr.mp3` | ecd0a22 | 12.373 | `2eb20b8efa1b953ce2dcd1cc3c4c36c0cce7226633bf2c831c0774b07fdff5cf` |
| `about_faq-mobile_en.mp3` | Batch 1 manifest | 8.800 | `82848192a2d3af50440a76fd058e4f6f825146967f22890e090336abe3122586` |
| `about_faq-mobile_fr.mp3` | Batch 1 manifest | 9.965 | `762f52483a5d3f887d3e062e9587155a2b9ebbddcaaeec8a6a90c839793bfc96` |
| `about_faq-protect-woodlands_en.mp3` | Batch 1 manifest | 10.812 | `f28b2f0ee7126a681dd3ceddb0b633e4579f0d8aa957ce5f1f90c30191ac1939` |
| `about_faq-protect-woodlands_fr.mp3` | Batch 1 manifest | 12.567 | `255fde7ba25b772ff3f93e6ec6be9e2dd6c2b813e2146724f89f306abd9272d4` |
| `about_faq-read-aloud_en.mp3` | Batch 1 manifest | 20.985 | `278af7e7eea44007e2349ded30f48339677c72a0edde650a433a1317c005fbd4` |
| `about_faq-read-aloud_fr.mp3` | Batch 1 manifest | 23.097 | `17c3a2b5eea016301ba45904165b59c9d734489e295baac6166ea9fa820e70e7` |
| `about_faq-website-purpose_en.mp3` | Batch 1 manifest | 10.269 | `211b34dead0dbbea9336f1056053301e893ce11c74a9c79c9eed84e980dbc8c0` |
| `about_faq-website-purpose_fr.mp3` | Batch 1 manifest | 11.775 | `508e6eaca036e7afdc2096680a32e1c44b561f3193a62c92591e2265bad63e75` |
| `about_intro_en.mp3` | Batch 1 manifest | 9.299 | `c0e6fa443927e41ff3a285f93dddb8fd77911eb1ac425ef2dcdfb7a0d3961aca` |
| `about_intro_fr.mp3` | Batch 1 manifest | 9.273 | `8cd83f8dd3030043b808e7756a18ab7504bb7101254f20d12215435902db354b` |
| `about_mission_en.mp3` | ecd0a22 | 11.893 | `ee0bcf2b4a0095588ce2d5e30f385735ee0f2eafb94c0cbfc90bfc20bf05a20c` |
| `about_mission_fr.mp3` | ecd0a22 | 14.169 | `b4b32f111331e394bacea3efde8b7e2a86d0b93ccf2c201e110f7d1a2f56c803` |
| `about_spotlight-chickadee-detail_en.mp3` | 73b7326 | 30.242 | `f6d4d4cda8a79a0af91d70221c8a8a246d88bfde6b6248e7e2473f5862b7fcc7` |
| `about_spotlight-chickadee-detail_fr.mp3` | 73b7326 | 31.703 | `cf0b295ae6ed36926beb131b82293482f4494f04db22483a45538c7b7fb4c5bf` |
| `about_spotlight-chickadee_en.mp3` | ecd0a22 | 3.125 | `df1906f219db0b909fe8f2d89541daacdca0451d118265833a2a3616a3648ddf` |
| `about_spotlight-chickadee_fr.mp3` | ecd0a22 | 3.799 | `41cd12443a9f6708364dbdb0d84d1676cd7705532ee5f5845d716acb73d7c2cd` |
| `about_spotlight-deer-detail_en.mp3` | 73b7326 | 30.782 | `f3f07c3c038750d38e440626fbbd6a76e9f7fab1fb9389e20898206bc5c7ab22` |
| `about_spotlight-deer-detail_fr.mp3` | 73b7326 | 32.020 | `436f50cb5b9039c707e398263896622fa75f89128b1bb5fcc1989d59fa53e675` |
| `about_spotlight-deer_en.mp3` | ecd0a22 | 3.252 | `c8e7c249cb206efb4e1f0c5ef916539740ed0b2583a7fa16140d2fa4bb3b1dbf` |
| `about_spotlight-deer_fr.mp3` | ecd0a22 | 3.085 | `d8e5b132359826b7baf9eb09cfa433230978c378b2dea8bda98e623782261e52` |
| `about_spotlight-fern-detail_en.mp3` | 73b7326 | 34.739 | `5a6e74275fc61e4ce013b656674f862383a9ade70c03cb231bff3ebc806d98bc` |
| `about_spotlight-fern-detail_fr.mp3` | 73b7326 | 35.533 | `91528d184a06b51a884a6d1214962852822b2f67cbcb71246491d7cc1ffbd821` |
| `about_spotlight-fern_en.mp3` | ecd0a22 | 2.852 | `976c34dfc40431fda24623e73931ba0cc68528d2d678d3daf8d07e11090b5327` |
| `about_spotlight-fern_fr.mp3` | ecd0a22 | 4.270 | `a72245475a16b4a8b5afb47ac7b63f63002712b991e34a25a9878bd9d3f837f2` |
| `about_spotlight-red-maple-detail_en.mp3` | 73b7326 | 30.047 | `fc9983c38d796afcd6b4358267aa4ee166528cd0b783267673bf5ed80c811b88` |
| `about_spotlight-red-maple-detail_fr.mp3` | 73b7326 | 31.800 | `c2f8f36a43cd2905bf0b1f5faaf9802fcb2c3a3b15e8e2a41d1b020b84af82a8` |
| `about_spotlight-red-maple_en.mp3` | ecd0a22 | 2.883 | `b592694f3bac12eab55d1ac8f36fc2c91efa2ecd635bcf69214cd9d94ce1aad4` |
| `about_spotlight-red-maple_fr.mp3` | ecd0a22 | 3.950 | `2d3856047b735b305dbecd88acafc3d7108c9f18f3804505798d8393775f6e11` |
| `about_timeline-early_en.mp3` | ecd0a22 | 6.373 | `efd3af36a40b63fd11d36524f5ad91940f4ecbc388a455d89ae0816200c6f7b5` |
| `about_timeline-early_fr.mp3` | ecd0a22 | 7.985 | `965cfd59ae78afdc707d9edf3c45a245da3a891d20d95272aecc0e0acff9ba44` |
| `about_timeline-growth_en.mp3` | ecd0a22 | 6.725 | `f257a597e3a42955bf7f8fc598835cce6a35d9ebcb6e0264d719bcbc11c3b25f` |
| `about_timeline-growth_fr.mp3` | ecd0a22 | 6.749 | `69f44e5f927051325b67644441f477d80fef31c5b8b4aefe10e21f22c0868278` |
| `about_timeline-today_en.mp3` | ecd0a22 | 5.999 | `84f22fa9cb0d1d0202c4f683908d4901c6a249239c4b295a899d486ca6da79f1` |
| `about_timeline-today_fr.mp3` | ecd0a22 | 6.280 | `d61edb7f8f3d1bf34b851b6355506f99e33d6af71d3f55da6ad81b131253f678` |
| `about_vision_en.mp3` | ecd0a22 | 10.677 | `f5bb519cb460b6929222716f4250ba58af8ea1ddbb4a4b3f4d52a4acdb3eb662` |
| `about_vision_fr.mp3` | ecd0a22 | 13.634 | `62dba9a7ae626373feb56c468ef87345daf54512f699a67221ed11692bf93981` |
| `contact_intro_en.mp3` | Batch 1 manifest | 8.308 | `ef77e32d7452da8ebe2303ba76d573a5ea60a52dfdaf9c2e5462e2173719b884` |
| `contact_intro_fr.mp3` | Batch 1 manifest | 8.365 | `42b795115df807d30813d0778b886ce97045d14471ccf5b6df04f900ba81ba63` |
| `ecosystem_artifacts_en.mp3` | 64abacc | 9.291 | `a54fd6c343e2505e3767f1bdc09302faec7777914f15971058bf5b4a8f34563e` |
| `ecosystem_artifacts_fr.mp3` | 64abacc | 6.999 | `4e902d505e8e6a14588819961cea9a3994956c1f095392c8ab13794e1842111f` |
| `ecosystem_birch_en.mp3` | 64abacc | 13.121 | `1a920127b75d7a312113f1eb3bd3fdbdf76ec02ed2a08669a68b8b288fae4f55` |
| `ecosystem_birch_fr.mp3` | 64abacc | 11.395 | `e99300d9d26187a87a190d2a40284e6a25e2b90fabc22fdb56437520d4a9a9f5` |
| `ecosystem_coyote_en.mp3` | 64abacc | 11.337 | `e65af1ff2078794e48c10ec5ef16b2c4138820a988c77971465e1049f0adf001` |
| `ecosystem_coyote_fr.mp3` | 64abacc | 9.195 | `a7da7d2d3bc220a71d884a7eaeba86752fc677d15e1373511be85611a31f4c06` |
| `ecosystem_deer_en.mp3` | 64abacc | 4.553 | `17889776f579a7db85a458a90ed1806ed7585c8c3213c8d966108bc151e21b37` |
| `ecosystem_deer_fr.mp3` | 64abacc | 4.751 | `85da8ce36ccb5bf7791bad34b5869e5959ee2965ea6ce5c91bed54d87c384e69` |
| `ecosystem_fauna_en.mp3` | 64abacc | 9.382 | `9710ed7d96173b2b07b9dd37fa6289219c84cda4b32ad79415c3fc88838eab5d` |
| `ecosystem_fauna_fr.mp3` | 64abacc | 8.204 | `c71e493ee8c89210fb2a7095e69ab6db50f6ac0b6f05ec4f918d00c89933927f` |
| `ecosystem_flora_en.mp3` | 64abacc | 8.810 | `656a858f36eeaac48c221ff0b2fb7b204afde298b3337fd06d29a25a791746f6` |
| `ecosystem_flora_fr.mp3` | 64abacc | 7.937 | `d1672754a7226abae88a645f1cfa2de8c9f6149f950c1bf419ef143718ef04fb` |
| `ecosystem_fungi_en.mp3` | 64abacc | 9.375 | `6432c8f55423f88591e97e64fc22b53d0bfb8167d40956227c06707e3ffad5a9` |
| `ecosystem_fungi_fr.mp3` | 64abacc | 7.629 | `d35ed9629f301b30d40a3ce841583dd1300840360ad35b58010fae890abef5e0` |
| `ecosystem_heron_en.mp3` | 64abacc | 5.748 | `c50f713d86a6ec33e6c7200ac45c0906195ecb0271b890418a3242a8a605c9e0` |
| `ecosystem_heron_fr.mp3` | 64abacc | 5.698 | `710b5f631ea56162d586f3c358a62ab8fa81e6a16ad17ef0654fe8bccdd8905f` |
| `ecosystem_intro_en.mp3` | 64abacc | 16.884 | `ac7724728db9f2bae2cf8f240a5a206a94608cb6b071a72e9c5fd410537326d2` |
| `ecosystem_intro_fr.mp3` | 64abacc | 14.409 | `6787d27e8e8c8d703509f28d3b3b3ecaac8377c5d1dc0be7b0b3ebc472ac2003` |
| `ecosystem_wetlands_en.mp3` | 64abacc | 12.838 | `202946439b98b10802fb43c02e6b2a6d15340dde9c6183d31cb6b1c750e3a9e1` |
| `ecosystem_wetlands_fr.mp3` | 64abacc | 12.002 | `3a127c4f8dcad24aa160c4fdec71f2351b97fc52249ce43cb104b573fa8890d2` |
| `gallery_intro_en.mp3` | Batch 1 manifest | 6.742 | `9eb9158bfb1e64df5f1a91809b6fb6a51b874d9555c20d17ca6e12adc932a475` |
| `gallery_intro_fr.mp3` | Batch 1 manifest | 7.442 | `9e94b398c05d803b6a456fe0da8980668a263fcc9d690745cf3608434bf0ef2e` |
| `home_conservation_en.mp3` | ecd0a22 | 9.130 | `53fb2a6db2a8a64259260a4b6cb71ccaf2e7044fa2c41dc8c0f371f15cdd0e34` |
| `home_conservation_fr.mp3` | ecd0a22 | 8.288 | `d045972c0a5d8e8073fac7d01b065e959abf670938fffd1c0c3166f3137c5798` |
| `home_featured-yellow-birch-detail_en.mp3` | Batch 1 manifest | 15.141 | `e9f5463e26fc394f4d2b47a1e687505ad0c3afd1c3b19731e994dfd2d96f3b1c` |
| `home_featured-yellow-birch-detail_fr.mp3` | Batch 1 manifest | 15.027 | `3eee18996fee2eb034835838bcce2dbd37a2d0cca37797241de3292cf4037aeb` |
| `home_featured-yellow-birch_en.mp3` | Batch 1 manifest | 7.344 | `04cb0d78cea5f881fd6d463fe3bdfdc086b347079375fa64bc5a94a71c38fc1f` |
| `home_featured-yellow-birch_fr.mp3` | Batch 1 manifest | 7.675 | `b4482ae2bd6d9ab8fc7ef09163c9bd8e85a6ec5a19ec284cdfd7f9e469408cdc` |
| `home_hero_en.mp3` | ecd0a22 | 9.419 | `e46c997a74f25e753c91302136bf453dbc27ca7d357448a9ca070e22896b85e8` |
| `home_hero_fr.mp3` | ecd0a22 | 8.598 | `9d3370b6f291c074db12d45705582181be24850f9530bc51b20dffb3246e7ecd` |
| `home_sustainable_en.mp3` | ecd0a22 | 8.695 | `434914956f425cd4444e63bbb687040ab7e70234f71dc56caaac3c10d35a37e2` |
| `home_sustainable_fr.mp3` | ecd0a22 | 7.341 | `13f014270146cbc9b46741f41370494b3a38054cba761baf6503079278da0461` |
| `home_what-we-do_en.mp3` | Batch 1 manifest | 37.226 | `1a5ee49b855029e2d3a8bddf2b5af065cc3c46a48df6949276ff3eac32af1d81` |
| `home_what-we-do_fr.mp3` | Batch 1 manifest | 33.917 | `f325cec317b33328eaa9957a20fd785d086870bb98bdac6201b2867d1d7dd60b` |
| `home_wildlife_en.mp3` | ecd0a22 | 8.501 | `ea966a53f90c370e4265d76c3778baff65c253ee4ee4005e3c5c5d82ce737e56` |
| `home_wildlife_fr.mp3` | ecd0a22 | 8.803 | `d6481fdfd9e2b25ae49e704553d24497a99f27bc86e93d1b34d1336d8bcfc025` |
| `naturalburial_description_en.mp3` | 64abacc | 23.806 | `f747902f6484ea3963ae58ffe42fbf75136617e61f1ca7fede84e4df133c3863` |
| `naturalburial_description_fr.mp3` | 64abacc | 18.242 | `fe3afece7c861a92f006d5eeb1b2e0f27332afd2797e962e4953165754bf412c` |
| `naturalburial_locations_en.mp3` | 64abacc | 4.778 | `c9d716fb347e66084033927637c8570434fe45348612ef742538bf2fdabc5ecc` |
| `naturalburial_locations_fr.mp3` | 64abacc | 4.557 | `74d5346fdf936ee3496cbfa076b65deef3ea313c3e85c6199fae03cb355dbf2b` |
| `naturalburial_markers_en.mp3` | 64abacc | 4.557 | `1644d6f5e50e7d21e3e722ec2f791bf1722c5d38efdba7ed5352c189bd0be82c` |
| `naturalburial_markers_fr.mp3` | 64abacc | 5.216 | `882f00b09850a0ea0aac0de2392f4e6455422f2d1e0a1053286c1d416dcdc4ee` |
| `naturalburial_modal_locations_en.mp3` | 64abacc | 9.853 | `b69145e51f67d06a25fe3de0d2a409345712e5c889d29c254fdf7ae1b5504ce9` |
| `naturalburial_modal_locations_fr.mp3` | 64abacc | 10.270 | `d7af1beb8c0c7247e3f6c7595d288be41ede36bae2f351920ad261b5efb1ab7c` |
| `naturalburial_modal_markers_en.mp3` | 64abacc | 38.825 | `0f57ecc76cca19c2f37f32490b320b6cc63bd52311a62dd92feec8d4038e1697` |
| `naturalburial_modal_markers_fr.mp3` | 64abacc | 38.510 | `e8c13ed9a7483323b4d287c5fc73bfce91647e7df29e35eae928f2abcfbe5e77` |
| `naturalburial_modal_types_en.mp3` | 64abacc | 43.781 | `5609cc3500584a43cfb197858f51dffc1fdb3b6d4f75d35ef84d79f2347034e9` |
| `naturalburial_modal_types_fr.mp3` | 64abacc | 45.011 | `bbc7aa932a961aad7e9a796757395a8a151a204524da419ac0c81bcf5f320778` |
| `naturalburial_types_en.mp3` | 64abacc | 5.605 | `ff5dec43f10b4fec6f790d5af4474863af79bd0302cc69dd235ba8ca7b4b7d46` |
| `naturalburial_types_fr.mp3` | 64abacc | 5.663 | `83f3111465ec40392b798b5ba6bd16843a826e33f350fb0a571faae64701b65b` |

## Verification commands and results

Cypress 15.7.1 used headless Electron 138. The first sandboxed component launch ended with `SIGABRT` before tests ran. The following browser runs used approved local execution and scratch screenshot directories. The preliminary component run was 81/97 across 17 specs and exposed both fixture assumptions and native Tab moving out of the dialog after the last control. The shared focus helper now explicitly wraps Tab and Shift+Tab and handles Escape. The production E2E and local native E2E checks use separate loopback Vite servers.

The component commands below use comma-delimited spec paths. The initial sandbox launch used a brace glob with the same spec selection.

```sh
python3 /private/tmp/wood-batch1-audio.py
node /private/tmp/wood-batch1-copy.mjs
node /private/tmp/wood-batch1-text-check.mjs
npm run build > /private/tmp/wood-batch1-build.log 2>&1
npm run build -- --mode local-audio --outDir /private/tmp/wood-batch1-mode-build --emptyOutDir > /private/tmp/wood-batch1-mode-build.log 2>&1
python3 /private/tmp/wood-batch1-exclusion.py
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component --spec 'cypress/components/section-audio-button.cy.jsx,cypress/components/image-audio-button.cy.jsx,cypress/components/tree-audio.cy.jsx,cypress/components/home-about-section-audio.cy.jsx,cypress/components/home-text.cy.jsx,cypress/components/about.cy.jsx,cypress/components/about-text.cy.jsx,cypress/components/ecosystem.cy.jsx,cypress/components/ecosystem-text.cy.jsx,cypress/components/natural-burial.cy.jsx,cypress/components/natural-burial-text.cy.jsx,cypress/components/dialogs-keyboard.cy.jsx,cypress/components/gallery.cy.jsx,cypress/components/contact-text.cy.jsx,cypress/components/shared-text.cy.jsx,cypress/components/contacy.cy.jsx,cypress/components/gentle-messages.cy.jsx' --config 'screenshotsFolder=/private/tmp/wood-master-batch1-ct-screens,video=false' > /private/tmp/wood-master-batch1-ct.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --component --spec 'cypress/components/dialogs-keyboard.cy.jsx,cypress/components/home-text.cy.jsx,cypress/components/about-text.cy.jsx,cypress/components/natural-burial-text.cy.jsx' --config 'screenshotsFolder=/private/tmp/wood-batch1-ct-followup-screens,video=false' > /private/tmp/wood-batch1-ct-followup.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --config-file cypress.local-audio.config.cjs --config 'screenshotsFolder=/private/tmp/wood-batch1-native-screens,video=false' > /private/tmp/wood-batch1-native.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --project . --config-file /private/tmp/wood-batch1-preview.cjs > /private/tmp/wood-batch1-preview.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --project . --config-file /private/tmp/wood-batch1-preview.cjs --spec cypress/e2e/narration-buttons.e2e.cy.js --config 'screenshotsFolder=/private/tmp/wood-batch1-preview-followup-screens,video=false' > /private/tmp/wood-batch1-preview-followup.log 2>&1
env -u ELECTRON_RUN_AS_NODE npx --no-install cypress run --e2e --project . --config-file /private/tmp/wood-batch1-preview.cjs --spec 'cypress/e2e/narration-buttons.e2e.cy.js,cypress/e2e/shared-infrastructure.e2e.cy.js' --config 'screenshotsFolder=/private/tmp/wood-batch1-preview-final-screens,video=false' > /private/tmp/wood-batch1-preview-final.log 2>&1
git diff --check
git status --short --branch
```

### Component results and known failures

The final four-spec rerun passed 19/19. Combining it with unaffected specs from the initial targeted run gives **90/97 across 17 specs**, with zero skipped or pending cases. Tests covered shared image, tree and section playback, all About and Ecosystem detail content, the Home and Burial dialog controls, focus return and focus wrapping, bilingual section labels and the FAQ accordion.

All seven remaining failures match test titles in the Phase 2 baseline log. The full component baseline of 210/252 with 42 failures across 16 specs was supplied for comparison and the full component suite was outside this targeted run.

| Existing failing spec | Failures observed |
| --- | --- |
| `contact-text.cy.jsx` | Two. The French select expectation differs from the active Rooted text. The standalone component fixture’s language control is covered by the Contact hero. |
| `shared-text.cy.jsx` | One. The standalone component fixture’s language control is covered by the Gallery hero. |
| `gentle-messages.cy.jsx` | Four. The expected Contact OTP and submission status or alert elements are absent. |

### Production browser results

The full preview run passed 44/46. One test read the audio source after the shared player released the missing French image description. The assertion now captures the source when playback is attempted and checks the ambient stop against the ambient media element. That spec passed its isolated 4/4 rerun. The other failure exposed overflow in the new French Natural Burial notice at 320 pixels. The Natural Burial and Ecosystem layouts now place notices below the headings and speakers on narrow screens.

The final two-spec preview rerun passed 27/27, including the 320-pixel checks for Natural Burial and Ecosystem. The other 19 preview tests passed in the initial run, yielding **46/46 across the full run and targeted reruns**, with zero skipped or pending cases. The production Home and About tests observed localized unavailable feedback without playback and checked staged requests at both the published and local URL paths.

### Production exclusion

Both build modes completed, each with 48 output files. The scan compared each output against the filenames and SHA-256 values of all 90 staged MP3s. Both outputs had zero MP3 files, staged filename matches, staged hash matches and staging URL references in the text bundles. The existing opt-in Vite rule stays limited to the `local-audio` development mode. The builds reported the existing Browserslist data and chunk-size advisories.

### Native playback

The opt-in run passed 20/20 cases, including all 14 Batch 1 cases and the six existing Phase 2 cases. The browser played every one of the 62 added files from the exact language and section URL. For each file it reported no media error, `readyState ≥ 2` and playback progress beyond 0.15 seconds. The tests exercised the shared Ecosystem Deer playback in both languages, stream switching, route and language cleanup, a real intercepted media 404, unavailable detail audio, and stopping detail or FAQ playback when its control left the page. The Batch 1 suite observed zero browser speech synthesis calls.

### Manual acceptance checklist

1. Start Vite in opt-in mode with `npm run dev:frontend -- --mode local-audio --host 127.0.0.1`. Review English and French narration against the visible passages. Listen through the end of each section and assess levels, intelligibility and pronunciation.
2. Open every detail from its image or named detail control. Check the photo or availability notice, distinct text, and separate summary and detail speakers. Test Tab and Shift+Tab, Escape, the Close button and focus return at narrow and wide widths in both themes.
3. Play one recording, start another, stop and restart, change language and navigate. Close a playing detail and collapse a playing FAQ. Each transition should release the previous stream.
4. Review the Natural Burial scope language, verify site offerings separately and confirm the five proposed Ecosystem scripts and the four outstanding photos. Check the existing illustrations, image credits, and approval for any new or historical candidate photos.

## Remaining work and release blockers

- **SRS ID 410 remains an unresolved deployment blocker.** Obtain client verification of the St. Margaret’s Bay Mi’kmaq dialect and the appropriate deployment decision.
- Obtain client publication approval, source and rights confirmation, and fluent Canadian French review. The 62 added MP3s still need listening. Resolve historical About generation provenance if exact inputs are required for approval. Prioritize brief French Heron, the multi-part Burial dialogs and any level exceptions listed in the Phase 2 inventory.
- Record and verify the five remaining Ecosystem detail pairs after copy approval. Supply approved Yellow Birch, Black-Capped Chickadee, Bracken Fern and Fungi images. Confirm whether any current illustrative assets need replacement. About Us, Mission and Vision image descriptions and the forest ambient file remain unavailable in the current repository.
- Confirm the Natural Burial offering and protection scope, About timeline and conservation figures, and the site's observational claims. The existing Home actions and conservation figures remain in place for review.
- Ambient sound volume coordination and the global SRS styling audit are outside Batch 1. Batch 2 awaits user review.

## Final workspace status

Work is uncommitted on `feature/rooted-ui-integration-v2` at `1b58488`. All 155 paths from the initial status remain present with their original status flags. The final status lists 77 additional paths, including 62 local MP3s. All 98 pre-existing Cypress screenshots and 28 Phase 2 MP3s match their original SHA-256 hashes. The Git index is empty of changes and `git diff --check` passed.
