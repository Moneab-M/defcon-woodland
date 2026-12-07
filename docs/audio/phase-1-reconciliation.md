# Phase 1 audio reconciliation inventory

Prepared December 2, 2026, against Rooted commit `4ea1520`. Use this inventory to reconcile Home, About, Ecosystem and Natural Burial section audio. Image descriptions, Map proximity and Talking Trees are inventoried so their existing controls and missing files remain visible.

| Page | Existing EN/FR section pairs | Missing or conditional entries |
| --- | --- | --- |
| Home | 4 | 10 editorial candidates |
| About | 14 | 6 editorial candidates and 3 image-description pairs |
| Ecosystem | 10 | 6 detail slots, including the option to reuse About’s Deer dialog |
| Natural Burial | 7 | Existing section, card and dialog pairs cover the reference text |
| Map | 0 | 5 later-phase proximity scripts |
| Talking Trees | 0 | 4 later-phase tree pairs |

## Evidence and recording decisions

- Current text is quoted exactly from `4ea1520:src/content/multilingualContentStore.js` unless a row says otherwise. Text corresponding to a narration control is inventoried separately from labels, chrome and interactive mechanics. The study covers all section recordings in the combined reference, the retired full-page pair, and current prerecorded placeholders.
- Source text comes from the named commit’s English and French dictionaries and the page component’s audio ID and text binding. About Story’s recording order is documented in `73b7326:docs/about-story-review.md` and tied to the files introduced together in `98df305`. The other sections have source mappings but lack a line-by-line generation record in Git. The mapped source text below is the comparison script. Confirm wording and label inclusion against each clip before releasing it.
- All active files below were checked as MP3 audio streams in `ecd0a22` with `ffprobe`. Availability and the measured duration establish a media asset. Audio was neither listened to nor transcribed in this pass. Placeholders are tracked text files. Phase 1 adds no MP3s and applies no text replacements.
- English keeps matching current text. When it differs, preserve genuinely new material and use the existing clip on a verified matching passage or request a revised English recording if the canonical displayed passage must keep new wording. French gives the existing recording priority on the aligned passage. Replace the rewritten text with the verified original and retain any additional approved information separately. Recording decisions below follow this policy.
- Site-wide data needs approval. Home presents 50,000+ native trees protected and 120+ hectares restored, with 2,500+ active stewards and 450+ events. About presents 4,200+ trees planted, 75+ hectares restored and 18 species monitored. Protected and planted trees are different measures. Ask the client to reconcile hectare totals, substantiate all figures, and confirm dates and definitions before narration.

## Existing prerecorded sections

### Home — Hero introduction

- English `public/audio/sections/home_hero_en.mp3` · available in `ecd0a22` · approx. 9.5 s
- French `public/audio/sections/home_hero_fr.mp3` · available in `ecd0a22` · approx. 8.7 s
- Current key `home.heroSubtitle`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `home.hero.intro`.

**Current English**

> Explore the serenity of nature and contribute to preserving the delicate balance of our ecosystem.

**Original source-mapped text · English**

> Explore the serenity of nature and contribute to preserving the delicate balance of our ecosystem.

**Current French**

> Explorez la sérénité de la nature et contribuez à préserver l'équilibre délicat de notre écosystème.

**Original source-mapped text · French**

> Découvre le calme de la nature et aide à protéger l'équilibre fragile de notre écosystème.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the Rooted headline, subtitle placement and stewardship badge. The mapped clip is for the welcome paragraph.

### Home — Conservation Projects

- English `public/audio/sections/home_conservation_en.mp3` · available in `ecd0a22` · approx. 9.2 s
- French `public/audio/sections/home_conservation_fr.mp3` · available in `ecd0a22` · approx. 8.4 s
- Current key `home.cards[0].description`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `home.whatWeDo.conservation.text`.

**Current English**

> We focus on preserving natural habitats and wildlife to ensure a healthy ecosystem for future generations.

**Original source-mapped text · English**

> We focus on preserving natural habitats and wildlife to ensure a healthy ecosystem for future generations.

**Current French**

> Nous nous concentrons sur la préservation des habitats naturels et de la faune afin d'assurer un écosystème sain pour les générations futures.

**Original source-mapped text · French**

> Nous protégeons les habitats naturels et la faune pour garder un écosystème en santé pour les générations futures.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the Rooted card subtitle. The audio is mapped to the description.

### Home — Sustainable Practices

- English `public/audio/sections/home_sustainable_en.mp3` · available in `ecd0a22` · approx. 8.8 s
- French `public/audio/sections/home_sustainable_fr.mp3` · available in `ecd0a22` · approx. 7.4 s
- Current key `home.cards[1].description`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `home.whatWeDo.sustainable.text`.

**Current English**

> Learn about eco-friendly practices that help reduce our carbon footprint and contribute to a greener planet.

**Original source-mapped text · English**

> Learn about eco-friendly practices that help reduce our carbon footprint and contribute to a greener planet.

**Current French**

> Découvrez des pratiques écologiques qui aident à réduire notre empreinte carbone et contribuent à une planète plus verte.

**Original source-mapped text · French**

> Apprends des gestes écologiques qui réduisent notre empreinte carbone et aident à bâtir une planète plus verte.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the Rooted card subtitle. The audio is mapped to the description.

### Home — Wildlife Protection

- English `public/audio/sections/home_wildlife_en.mp3` · available in `ecd0a22` · approx. 8.6 s
- French `public/audio/sections/home_wildlife_fr.mp3` · available in `ecd0a22` · approx. 8.9 s
- Current key `home.cards[2].description`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `home.whatWeDo.wildlife.text`.

**Current English**

> We are committed to protecting endangered species and restoring biodiversity to our natural surroundings.

**Original source-mapped text · English**

> We are committed to protecting endangered species and restoring biodiversity to our natural surroundings.

**Current French**

> Nous nous engageons à protéger les espèces menacées et à restaurer la biodiversité dans notre environnement naturel.

**Original source-mapped text · French**

> Nous nous engageons à protéger les espèces en voie de disparition et à rendre la biodiversité à notre milieu naturel.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the Rooted card subtitle. The audio is mapped to the description.

### About — About Us

- English `public/audio/sections/about_about_en.mp3` · available in `ecd0a22` · approx. 11.3 s
- French `public/audio/sections/about_about_fr.mp3` · available in `ecd0a22` · approx. 12.5 s
- Current key `about.sections[0].text`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `about.sections.about.text`.

**Current English**

> We care for the woodlands around St. Margaret’s Bay. We work with neighbours to protect trees, clean water, and wildlife. We share simple steps that anyone can take to help nature.

**Original source-mapped text · English**

> We care for the woodlands around St. Margaret’s Bay. We work with neighbours to protect trees, clean water, and wildlife. We share simple steps that anyone can take to help nature.

**Current French**

> Nous prenons soin des forêts entourant la baie St. Margaret. Nous travaillons avec les voisins pour protéger les arbres, l'eau propre et la faune. Nous partageons des gestes simples que chacun peut poser pour aider la nature.

**Original source-mapped text · French**

> Nous prenons soin des boisés autour de St. Margaret’s Bay. Nous travaillons avec nos voisins pour protéger les arbres, l'eau propre et la faune. Nous partageons des gestes simples que tout le monde peut faire pour aider la nature.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Section narration and the photograph description use separate controls and files.

### About — Mission

- English `public/audio/sections/about_mission_en.mp3` · available in `ecd0a22` · approx. 12.0 s
- French `public/audio/sections/about_mission_fr.mp3` · available in `ecd0a22` · approx. 14.3 s
- Current key `about.sections[1].text`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `about.sections.mission.text`.

**Current English**

> Our mission is to protect local habitats and support a healthy forest. We plant trees, remove waste, and invite people to join events. Small actions add up when we work together.

**Original source-mapped text · English**

> Our mission is to protect local habitats and support a healthy forest. We plant trees, remove waste, and invite people to join events. Small actions add up when we work together.

**Current French**

> Notre mission est de protéger les habitats locaux et de soutenir une forêt en santé. Nous plantons des arbres, retirons les déchets et invitons les gens à participer à nos activités. Les petits gestes comptent lorsque nous travaillons ensemble.

**Original source-mapped text · French**

> Notre mission est de protéger les habitats d'ici et de garder la forêt en santé. Nous plantons des arbres, nous ramassons les déchets et nous invitons les gens à se joindre à nos activités. Les petits gestes comptent quand on travaille ensemble.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Section narration and the photograph description use separate controls and files.

### About — Vision

- English `public/audio/sections/about_vision_en.mp3` · available in `ecd0a22` · approx. 10.8 s
- French `public/audio/sections/about_vision_fr.mp3` · available in `ecd0a22` · approx. 13.7 s
- Current key `about.sections[2].text`. Original source-mapped text `a5776e4:src/i18n/{en,fr}.js`, `about.sections.vision.text`.

**Current English**

> We see a future where our woodlands thrive. Trails are safe, streams run clean, and animals have space to live. Families can learn and enjoy nature for many years.

**Original source-mapped text · English**

> We see a future where our woodlands thrive. Trails are safe, streams run clean, and animals have space to live. Families can learn and enjoy nature for many years.

**Current French**

> Nous envisageons un avenir où nos forêts prospèrent. Les sentiers sont sécuritaires, les ruisseaux sont propres et les animaux ont de l'espace pour vivre. Les familles peuvent apprendre et profiter de la nature pendant de nombreuses années.

**Original source-mapped text · French**

> Nous voyons un avenir où nos boisés sont en pleine santé. Les sentiers sont sécuritaires, les ruisseaux sont propres et les animaux ont de la place pour vivre. Les familles peuvent apprendre et profiter de la nature pendant de nombreuses années.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Section narration and the photograph description use separate controls and files.

### About — Red Maple card

- English `public/audio/sections/about_spotlight-red-maple_en.mp3` · available in `ecd0a22` · approx. 3.0 s
- French `public/audio/sections/about_spotlight-red-maple_fr.mp3` · available in `ecd0a22` · approx. 4.0 s
- Current key `about.species.0.{name,note}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.redMaple.{name,note}`.

**Current English**

> Red Maple
>
> A hardy tree known for bright red leaves in autumn.

**Documented recording input · English**

> Red Maple
>
> A hardy tree known for bright red leaves in autumn.

**Current French**

> Érable rouge
>
> Un arbre robuste reconnu pour ses feuilles rouge vif à l'automne.

**Documented recording input · French**

> Érable rouge
>
> Un arbre robuste connu pour ses feuilles d'un rouge éclatant à l'automne.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The card category is displayed separately. The recording script covers the species name and note.

### About — Red Maple dialog

- English `public/audio/sections/about_spotlight-red-maple-detail_en.mp3` · available in `ecd0a22` · approx. 30.1 s
- French `public/audio/sections/about_spotlight-red-maple-detail_fr.mp3` · available in `ecd0a22` · approx. 31.9 s
- Current key `No dialog copy in Rooted`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.redMaple.{name,type,intro,closer,habitat,role,fact} and about.detail.{habitat,role,fact}`.

**Current English**

—

**Documented recording input · English**

> Red Maple
>
> Tree
>
> Look at the outline of a red maple leaf. It has three to five points, with tiny teeth along the edges.
>
> A young tree has smooth, pale grey bark. As the tree grows older, the bark darkens and begins to flake.
>
> Where to look
>
> Red maples grow well in damp soil. They can also grow on drier ground.
>
> Life in the woods
>
> Squirrels eat the seeds. Deer and rabbits feed on the leaves and young shoots.
>
> Did you know?
>
> Look for flowers before you look for leaves. Red maples bloom in little clusters early in the year.

**Current French**

—

**Documented recording input · French**

> Érable rouge
>
> Arbre
>
> Regardez le contour d’une feuille d’érable rouge. Elle a de trois à cinq pointes et de petites dents le long du bord.
>
> Quand l’arbre est jeune, son écorce est lisse et gris pâle. Avec le temps, elle devient plus foncée et se détache par plaques.
>
> Où chercher
>
> L’érable rouge pousse bien dans les sols humides. Il peut aussi pousser dans des endroits plus secs.
>
> La vie dans le bois
>
> Les écureuils mangent ses graines. Les cerfs et les lapins se nourrissent de ses feuilles et de ses jeunes pousses.
>
> Le saviez-vous?
>
> Les premières fleurs arrivent avant les feuilles. Elles poussent en petits bouquets au début de l’année.

**Phase 2 decision**

Add the documented English detail with the existing clip after review. Add the documented French detail and use its existing clip. Neither language needs a new recording for the reference passage once alignment is confirmed. Use the recorded passages for the initial English and French dialog. The species claims are general natural history and the images are illustrative.

### About — Black-Capped Chickadee card

- English `public/audio/sections/about_spotlight-chickadee_en.mp3` · available in `ecd0a22` · approx. 3.2 s
- French `public/audio/sections/about_spotlight-chickadee_fr.mp3` · available in `ecd0a22` · approx. 3.9 s
- Current key `about.species.1.{name,note}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.chickadee.{name,note}`.

**Current English**

> Black-Capped Chickadee
>
> A small songbird often found in mixed woodlands.

**Documented recording input · English**

> Black-Capped Chickadee
>
> A small songbird often found in mixed woodlands.

**Current French**

> Mésange à tête noire
>
> Un petit oiseau chanteur souvent observé dans les forêts mixtes.

**Documented recording input · French**

> Mésange à tête noire
>
> Un petit oiseau chanteur qu'on trouve souvent dans les boisés mixtes.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The card category is displayed separately. The recording script covers the species name and note.

### About — Black-Capped Chickadee dialog

- English `public/audio/sections/about_spotlight-chickadee-detail_en.mp3` · available in `ecd0a22` · approx. 30.3 s
- French `public/audio/sections/about_spotlight-chickadee-detail_fr.mp3` · available in `ecd0a22` · approx. 31.8 s
- Current key `No dialog copy in Rooted`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.chickadee.{name,type,intro,closer,habitat,role,fact} and about.detail.{habitat,role,fact}`.

**Current English**

—

**Documented recording input · English**

> Black-Capped Chickadee
>
> Bird
>
> A black cap and a patch of black feathers under the beak frame this little bird’s white cheeks.
>
> A chickadee pair can peck out a nest hole in soft, rotting wood. The female lines the nest with soft materials such as moss and fur.
>
> Where to look
>
> Look among the branches in mixed woods or in parks with trees.
>
> Life in the woods
>
> Chickadees search leaves and twigs for insects. Insects are an important part of their diet.
>
> Did you know?
>
> A chickadee can tuck seeds into different hiding places and remember where to find them later.

**Current French**

—

**Documented recording input · French**

> Mésange à tête noire
>
> Oiseau
>
> Un capuchon noir et une tache noire sous le bec encadrent les joues blanches de ce petit oiseau.
>
> Un couple de mésanges peut creuser un trou dans du bois pourri pour y faire son nid. La femelle garnit le nid de matières douces comme de la mousse et des poils.
>
> Où chercher
>
> Cherchez la mésange dans les branches des forêts mixtes ou dans les parcs boisés.
>
> La vie dans le bois
>
> La mésange cherche des insectes sur les feuilles et les brindilles. Ils forment une part importante de sa nourriture.
>
> Le saviez-vous?
>
> La mésange peut cacher ses graines à plusieurs endroits et se rappeler où les retrouver.

**Phase 2 decision**

Add the documented English detail with the existing clip after review. Add the documented French detail and use its existing clip. Neither language needs a new recording for the reference passage once alignment is confirmed. Use the recorded passages for the initial English and French dialog. The species claims are general natural history and the images are illustrative.

### About — White-Tailed Deer card

- English `public/audio/sections/about_spotlight-deer_en.mp3` · available in `ecd0a22` · approx. 3.3 s
- French `public/audio/sections/about_spotlight-deer_fr.mp3` · available in `ecd0a22` · approx. 3.2 s
- Current key `about.species.2.{name,note}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.deer.{name,note}`.

**Current English**

> White-Tailed Deer
>
> Common in forest edges where they browse on plants.

**Documented recording input · English**

> White-Tailed Deer
>
> Common in forest edges where they browse on plants.

**Current French**

> Cerf de Virginie
>
> Commun à l'orée des forêts où il broute les plantes.

**Documented recording input · French**

> Cerf de Virginie
>
> Fréquent en bordure de forêt, où il broute les plantes.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The card category is displayed separately. The recording script covers the species name and note.

### About — White-Tailed Deer dialog

- English `public/audio/sections/about_spotlight-deer-detail_en.mp3` · available in `ecd0a22` · approx. 30.9 s
- French `public/audio/sections/about_spotlight-deer-detail_fr.mp3` · available in `ecd0a22` · approx. 32.1 s
- Current key `No dialog copy in Rooted`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.deer.{name,type,intro,closer,habitat,role,fact} and about.detail.{habitat,role,fact}`.

**Current English**

—

**Documented recording input · English**

> White-Tailed Deer
>
> Mammal
>
> A white-tailed deer takes its name from a part that can be hard to see when it stands still.
>
> Watch what happens when a startled deer lifts its tail. The bright white underside comes into view as it bounds away.
>
> Where to look
>
> Deer often stay near the edge of the woods, where open feeding areas meet the shelter of trees.
>
> Life in the woods
>
> Deer nibble the growing tips of young trees and shrubs. This shapes which plants grow within their reach.
>
> Did you know?
>
> A young deer is called a fawn. Its first coat is reddish brown with white spots.

**Current French**

—

**Documented recording input · French**

> Cerf de Virginie
>
> Mammifère
>
> La queue du cerf de Virginie cache un détail qu’on voit mal quand il reste immobile.
>
> Quand un cerf surpris relève la queue, on aperçoit le dessous tout blanc tandis qu’il s’éloigne par bonds.
>
> Où chercher
>
> Les cerfs restent souvent à la lisière du bois. Ils y trouvent des espaces ouverts pour manger et des arbres pour se mettre à couvert.
>
> La vie dans le bois
>
> Les cerfs grignotent les pousses des jeunes arbres et des arbustes. Cela influence les plantes qui poussent à leur portée.
>
> Le saviez-vous?
>
> Le petit du cerf s’appelle un faon. Son premier pelage est brun roux avec des taches blanches.

**Phase 2 decision**

Add the documented English detail with the existing clip after review. Add the documented French detail and use its existing clip. Neither language needs a new recording for the reference passage once alignment is confirmed. Use the recorded passages for the initial English and French dialog. The species claims are general natural history and the images are illustrative.

### About — Bracken Fern card

- English `public/audio/sections/about_spotlight-fern_en.mp3` · available in `ecd0a22` · approx. 2.9 s
- French `public/audio/sections/about_spotlight-fern_fr.mp3` · available in `ecd0a22` · approx. 4.3 s
- Current key `about.species.3.{name,note}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.fern.{name,note}`.

**Current English**

> Bracken Fern
>
> A fern that grows in sunny clearings and paths.

**Documented recording input · English**

> Bracken Fern
>
> A fern that grows in sunny clearings and paths.

**Current French**

> Fougère-aigle
>
> Une fougère qui pousse dans les clairières ensoleillées et le long des sentiers.

**Documented recording input · French**

> Fougère aigle
>
> Une fougère qui pousse dans les clairières ensoleillées et le long des sentiers.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The card category is displayed separately. The recording script covers the species name and note.

### About — Bracken Fern dialog

- English `public/audio/sections/about_spotlight-fern-detail_en.mp3` · available in `ecd0a22` · approx. 34.8 s
- French `public/audio/sections/about_spotlight-fern-detail_fr.mp3` · available in `ecd0a22` · approx. 35.6 s
- Current key `No dialog copy in Rooted`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.species.fern.{name,type,intro,closer,habitat,role,fact} and about.detail.{habitat,role,fact}`.

**Current English**

—

**Documented recording input · English**

> Bracken Fern
>
> Plant
>
> Trace the outline of a bracken leaf and you can see a large triangle. Each leaf, called a frond, divides again and again into smaller parts.
>
> The fronds rise from stems that grow sideways underground. Several fronds that look like separate plants can be joined below the soil.
>
> Where to look
>
> Bracken grows in open woods and sunny clearings.
>
> Life in the woods
>
> Its arching fronds give small animals cover as they move across the ground.
>
> Did you know?
>
> Look along the edges underneath a mature frond. This is where bracken makes tiny spores that help new ferns grow.

**Current French**

—

**Documented recording input · French**

> Fougère aigle
>
> Plante
>
> Suivez du regard le contour d’une feuille de fougère aigle. Elle forme un grand triangle. Cette feuille, appelée fronde, se divise en parties de plus en plus petites.
>
> Les frondes sortent de tiges qui poussent à l’horizontale sous terre. Plusieurs frondes qui semblent séparées peuvent être reliées sous le sol.
>
> Où chercher
>
> La fougère aigle pousse dans les bois ouverts et les clairières ensoleillées.
>
> La vie dans le bois
>
> Ses frondes courbées offrent un abri aux petits animaux qui se déplacent au sol.
>
> Le saviez-vous?
>
> Regardez sous une fronde adulte, le long des bords. C’est là que se forment de minuscules spores qui permettent à de nouvelles fougères de pousser.

**Phase 2 decision**

Add the documented English detail with the existing clip after review. Add the documented French detail and use its existing clip. Neither language needs a new recording for the reference passage once alignment is confirmed. Use the recorded passages for the initial English and French dialog. The species claims are general natural history and the images are illustrative.

### About — Timeline — Early 2000s

- English `public/audio/sections/about_timeline-early_en.mp3` · available in `ecd0a22` · approx. 6.5 s
- French `public/audio/sections/about_timeline-early_fr.mp3` · available in `ecd0a22` · approx. 8.1 s
- Current key `about.timeline.0.{year,text}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.timeline.early2000s.{year,text}`.

**Current English**

> Early 2000s
>
> Local residents begin organizing clean-ups and informal trail care.

**Documented recording input · English**

> Early 2000s
>
> Local residents begin organizing clean-ups and informal trail care.

**Current French**

> Début des années 2000
>
> Les résidents locaux commencent à organiser des corvées de nettoyage et l'entretien informel des sentiers.

**Documented recording input · French**

> Début des années 2000
>
> Des résidents commencent à organiser des nettoyages et à entretenir les sentiers de façon informelle.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm dates and events with the client and review spoken French years before publication.

### About — Timeline — 2010s

- English `public/audio/sections/about_timeline-growth_en.mp3` · available in `ecd0a22` · approx. 6.8 s
- French `public/audio/sections/about_timeline-growth_fr.mp3` · available in `ecd0a22` · approx. 6.8 s
- Current key `about.timeline.1.{year,text}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.timeline.tens.{year,text}`.

**Current English**

> 2010s
>
> Formal volunteer groups form to support woodland stewardship and education.

**Documented recording input · English**

> 2010s
>
> Formal volunteer groups form to support woodland stewardship and education.

**Current French**

> Années 2010
>
> Des groupes de bénévoles officiels se forment pour soutenir l'intendance et l'éducation forestières.

**Documented recording input · French**

> Années 2010
>
> Des groupes de bénévoles se forment pour prendre soin du boisé et pour sensibiliser les gens.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm dates and events with the client and review spoken French years before publication.

### About — Timeline — Today

- English `public/audio/sections/about_timeline-today_en.mp3` · available in `ecd0a22` · approx. 6.1 s
- French `public/audio/sections/about_timeline-today_fr.mp3` · available in `ecd0a22` · approx. 6.4 s
- Current key `about.timeline.2.{year,text}`. Original documented recording input `73b7326:src/i18n/{en,fr}.js`, `about.timeline.today.{year,text}`.

**Current English**

> Today
>
> The area is used for walking, learning, and small conservation projects.

**Documented recording input · English**

> Today
>
> The area is used for walking, learning, and small conservation projects.

**Current French**

> Aujourd'hui
>
> Le site est utilisé pour la marche, l'apprentissage et des projets de conservation communautaires.

**Documented recording input · French**

> Aujourd'hui
>
> L'endroit sert à la marche, à l'apprentissage et à de petits projets de conservation.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm dates and events with the client and review spoken French years before publication.

### Ecosystem — Introduction

- English `public/audio/sections/ecosystem_intro_en.mp3` · available in `ecd0a22` · approx. 17.0 s
- French `public/audio/sections/ecosystem_intro_fr.mp3` · available in `ecd0a22` · approx. 14.5 s
- Current key `ecosystem.intro`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.intro`.

**Current English**

> This woodland conservation site is home to a diverse and vibrant ecosystem, teeming with life and natural beauty. Our woodlands are characterized by a rich variety of flora and fauna, each playing a crucial role in maintaining the ecological balance.

**Original source-mapped text · English**

> This woodland conservation site is home to a diverse and vibrant ecosystem, teeming with life and natural beauty. Our woodlands are characterized by a rich variety of flora and fauna, each playing a crucial role in maintaining the ecological balance.

**Current French**

> Ce site de conservation boisé abrite un écosystème diversifié et dynamique, débordant de vie et de beauté naturelle. Nos forêts se caractérisent par une riche variété de flore et de faune, chacune jouant un rôle essentiel dans le maintien de l'équilibre écologique.

**Original source-mapped text · French**

> Ce site de conservation du boisé abrite un écosystème riche et vivant, rempli de vie et de beauté naturelle. Nos boisés comptent une grande variété de plantes et d'animaux, et chacun joue un rôle important pour garder l'équilibre de la nature.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the Rooted page badge and heading.

### Ecosystem — Great Blue Heron card

- English `public/audio/sections/ecosystem_heron_en.mp3` · available in `ecd0a22` · approx. 5.8 s
- French `public/audio/sections/ecosystem_heron_fr.mp3` · available in `ecd0a22` · approx. 5.8 s
- Current key `ecosystem.heronText`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.heron`.

**Current English**

> Herons are wading birds known for their long legs and necks, often found near water bodies.

**Original source-mapped text · English**

> Herons are wading birds known for their long legs and necks, often found near water bodies.

**Current French**

> Les hérons sont des oiseaux échassiers reconnus pour leurs longues pattes et leur long cou, souvent observés près des plans d'eau.

**Original source-mapped text · French**

> Les hérons sont des oiseaux échassiers qui ont de longues pattes et un long cou. On les voit souvent près de l'eau.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the current species title. This recording is a card summary. The corresponding proposed dialog is listed among the missing recordings.

### Ecosystem — White-Tailed Deer card

- English `public/audio/sections/ecosystem_deer_en.mp3` · available in `ecd0a22` · approx. 4.6 s
- French `public/audio/sections/ecosystem_deer_fr.mp3` · available in `ecd0a22` · approx. 4.8 s
- Current key `ecosystem.deerText`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.deer`.

**Current English**

> Deer are graceful herbivores, commonly found in forests and grasslands.

**Original source-mapped text · English**

> Deer are graceful herbivores, commonly found in forests and grasslands.

**Current French**

> Les cerfs sont de gracieux herbivores que l'on retrouve fréquemment dans les forêts et les prairies.

**Original source-mapped text · French**

> Les cerfs sont des herbivores gracieux. On les trouve souvent dans les forêts et les prairies.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the current species title. This recording is a card summary. The corresponding proposed dialog is listed among the missing recordings.

### Ecosystem — Eastern Coyote card

- English `public/audio/sections/ecosystem_coyote_en.mp3` · available in `ecd0a22` · approx. 11.4 s
- French `public/audio/sections/ecosystem_coyote_fr.mp3` · available in `ecd0a22` · approx. 9.3 s
- Current key `ecosystem.coyoteText`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.coyote`.

**Current English**

> The coyote is a highly adaptable, opportunistic predator, playing a key role in maintaining the balance of local ecosystems by controlling populations of small mammals.

**Original source-mapped text · English**

> The coyote is a highly adaptable, opportunistic predator, playing a key role in maintaining the balance of local ecosystems by controlling populations of small mammals.

**Current French**

> Le coyote est un prédateur opportuniste très adaptable, jouant un rôle clé dans le maintien de l'équilibre des écosystèmes locaux en régulant les populations de petits mammifères.

**Original source-mapped text · French**

> Le coyote est un prédateur très adaptable. Il aide à garder l'équilibre des écosystèmes de la région en contrôlant le nombre de petits mammifères.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the current species title. This recording is a card summary. The corresponding proposed dialog is listed among the missing recordings.

The current French also calls the coyote opportunistic. If the project member approves retaining that detail in the dialog, add the sentence « C’est un prédateur opportuniste. » to the approved `ecosystem_coyote-detail_fr.mp3` script. The existing English summary already includes this detail.

### Ecosystem — Yellow Birch Trees

- English `public/audio/sections/ecosystem_birch_en.mp3` · available in `ecd0a22` · approx. 13.2 s
- French `public/audio/sections/ecosystem_birch_fr.mp3` · available in `ecd0a22` · approx. 11.5 s
- Current key `ecosystem.features.0.{label,text}`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.keyFeatures.birch.{title,text}`.

**Current English**

> Yellow Birch Trees:
>
> These majestic trees are a hallmark of our woodland, providing habitat and food for numerous species. Their distinctive yellow bark and graceful form make them a standout feature.

**Original source-mapped text · English**

> Yellow Birch Trees:
>
> These majestic trees are a hallmark of our woodland, providing habitat and food for numerous species. Their distinctive yellow bark and graceful form make them a standout feature.

**Current French**

> Bouleaux jaunes :
>
> Ces arbres majestueux sont l'emblème de notre boisé, offrant habitat et nourriture à de nombreuses espèces. Leur écorce jaune distinctive et leur port gracieux en font un élément remarquable.

**Original source-mapped text · French**

> Bouleaux jaunes :
>
> Ces arbres majestueux sont un symbole de notre boisé. Ils offrent un abri et de la nourriture à de nombreuses espèces. Leur écorce jaune et leur belle forme les font remarquer.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The source renders both the label and paragraph. Confirm whether the voice includes the label.

### Ecosystem — Wetlands

- English `public/audio/sections/ecosystem_wetlands_en.mp3` · available in `ecd0a22` · approx. 12.9 s
- French `public/audio/sections/ecosystem_wetlands_fr.mp3` · available in `ecd0a22` · approx. 12.1 s
- Current key `ecosystem.features.1.{label,text}`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.keyFeatures.wetlands.{title,text}`.

**Current English**

> Wetlands:
>
> Our wetlands are vital for water purification, flood control, and providing a habitat for a wide range of wildlife. They are a haven for birds, amphibians, and aquatic plants.

**Original source-mapped text · English**

> Wetlands:
>
> Our wetlands are vital for water purification, flood control, and providing a habitat for a wide range of wildlife. They are a haven for birds, amphibians, and aquatic plants.

**Current French**

> Milieux humides :
>
> Nos milieux humides sont essentiels à la purification de l'eau, à la prévention des inondations et à l'hébergement d'une faune variée. Ils constituent un refuge pour les oiseaux, les amphibiens et les plantes aquatiques.

**Original source-mapped text · French**

> Milieux humides :
>
> Nos milieux humides sont importants pour nettoyer l'eau, limiter les inondations et abriter toutes sortes d'animaux. Ce sont des refuges pour les oiseaux, les amphibiens et les plantes aquatiques.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The source renders both the label and paragraph. Confirm whether the voice includes the label.

### Ecosystem — Historical Artifacts

- English `public/audio/sections/ecosystem_artifacts_en.mp3` · available in `ecd0a22` · approx. 9.4 s
- French `public/audio/sections/ecosystem_artifacts_fr.mp3` · available in `ecd0a22` · approx. 7.1 s
- Current key `ecosystem.features.2.{label,text}`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.keyFeatures.artifacts.{title,text}`.

**Current English**

> Historical Artifacts:
>
> Scattered throughout the woodland are remnants of the past, providing insight into how people lived in a time long forgotten.

**Original source-mapped text · English**

> Historical Artifacts:
>
> Scattered throughout the woodland are remnants of the past, providing insight into how people lived in a time long forgotten.

**Current French**

> Artefacts historiques :
>
> Dispersés à travers le boisé, des vestiges du passé témoignent de la façon dont les habitants vivaient autrefois dans cette région.

**Original source-mapped text · French**

> Objets historiques :
>
> Dans le boisé, on trouve des traces du passé. Elles nous montrent comment les gens vivaient il y a très longtemps.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. The source renders both the label and paragraph. Confirm whether the voice includes the label.

### Ecosystem — Flora card

- English `public/audio/sections/ecosystem_flora_en.mp3` · available in `ecd0a22` · approx. 8.9 s
- French `public/audio/sections/ecosystem_flora_fr.mp3` · available in `ecd0a22` · approx. 8.0 s
- Current key `ecosystem.pillars[0].text`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.floraText`.

**Current English**

> Our woodlands are adorned with a variety of plant species, including towering Yellow Birch Trees, delicate wildflowers, and lush ferns.

**Original source-mapped text · English**

> Our woodlands are adorned with a variety of plant species, including towering Yellow Birch Trees, delicate wildflowers, and lush ferns.

**Current French**

> Nos forêts sont ornées d'une grande variété d'espèces végétales, notamment d'imposants bouleaux jaunes, de délicates fleurs sauvages et de luxuriantes fougères.

**Original source-mapped text · French**

> Nos boisés sont ornés de nombreuses espèces de plantes, dont de grands bouleaux jaunes, de délicates fleurs sauvages et de belles fougères.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the pillar in its current section. Reuse this summary in the illustrated card phase after matching it to the spoken paragraph. A separate full-detail recording depends on approved dialog copy.

### Ecosystem — Fauna card

- English `public/audio/sections/ecosystem_fauna_en.mp3` · available in `ecd0a22` · approx. 9.5 s
- French `public/audio/sections/ecosystem_fauna_fr.mp3` · available in `ecd0a22` · approx. 8.3 s
- Current key `ecosystem.pillars[1].text`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.faunaText`.

**Current English**

> Among the fauna, you can find graceful deer, playful foxes, and a myriad of bird species, each contributing to the vibrant ecosystem.

**Original source-mapped text · English**

> Among the fauna, you can find graceful deer, playful foxes, and a myriad of bird species, each contributing to the vibrant ecosystem.

**Current French**

> Parmi la faune, vous pourrez observer des cerfs gracieux, des renards joueurs et une multitude d'espèces d'oiseaux qui enrichissent cet écosystème vibrant.

**Original source-mapped text · French**

> Parmi les animaux, on peut voir des cerfs gracieux, des renards joueurs et une foule d'espèces d'oiseaux. Tous contribuent à la vie de l'écosystème.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the pillar in its current section. Reuse this summary in the illustrated card phase after matching it to the spoken paragraph. A separate full-detail recording depends on approved dialog copy.

### Ecosystem — Fungi card

- English `public/audio/sections/ecosystem_fungi_en.mp3` · available in `ecd0a22` · approx. 9.5 s
- French `public/audio/sections/ecosystem_fungi_fr.mp3` · available in `ecd0a22` · approx. 7.7 s
- Current key `ecosystem.pillars[2].text`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `ecosystem.fungiText`.

**Current English**

> Woodland fungi play a vital role in the ecosystem, breaking down organic matter and forming symbiotic relationships with trees and plants.

**Original source-mapped text · English**

> Woodland fungi play a vital role in the ecosystem, breaking down organic matter and forming symbiotic relationships with trees and plants.

**Current French**

> Les champignons forestiers jouent un rôle vital dans l'écosystème en décomposant la matière organique et en formant des relations symbiotiques avec les arbres et les plantes.

**Original source-mapped text · French**

> Les champignons du boisé sont très utiles. Ils transforment la matière morte et s'associent aux arbres et aux plantes pour s'entraider.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Keep the pillar in its current section. Reuse this summary in the illustrated card phase after matching it to the spoken paragraph. A separate full-detail recording depends on approved dialog copy.

### Natural Burial — Description

- English `public/audio/sections/naturalburial_description_en.mp3` · available in `ecd0a22` · approx. 23.9 s
- French `public/audio/sections/naturalburial_description_fr.mp3` · available in `ecd0a22` · approx. 18.3 s
- Current key `naturalBurial.descriptionBody`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.descriptionText`.

**Current English**

> Natural burial is an eco-friendly alternative to conventional burial methods that emphasizes the conservation of natural resources and the reduction of environmental impact. This practice involves the interment of the body in a biodegradable coffin, shroud, or directly in the soil, without the use of embalming fluids or non-biodegradable materials.

**Original source-mapped text · English**

> Natural burial is an eco-friendly alternative to conventional burial methods that emphasizes the conservation of natural resources and the reduction of environmental impact. This practice involves the interment of the body in a biodegradable coffin, shroud, or directly in the soil, without the use of embalming fluids or non-biodegradable materials.

**Current French**

> L'inhumation naturelle est une alternative écologique aux méthodes funéraires conventionnelles qui met l'accent sur la conservation des ressources naturelles et la réduction de l'impact environnemental. Cette pratique consiste à inhumer le corps dans un cercueil biodégradable, un linceul ou directement dans la terre, sans fluides d'embaumement ni matériaux non biodégradables.

**Original source-mapped text · French**

> L'inhumation naturelle est une façon respectueuse de la nature de mettre un défunt en terre. Elle protège les ressources naturelles et réduit l'effet sur l'environnement. Le corps est déposé dans un cercueil biodégradable, dans un linceul ou directement dans le sol, sans produit d'embaumement ni matériau qui ne se décompose pas.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed.

### Natural Burial — Types card

- English `public/audio/sections/naturalburial_types_en.mp3` · available in `ecd0a22` · approx. 5.7 s
- French `public/audio/sections/naturalburial_types_fr.mp3` · available in `ecd0a22` · approx. 5.7 s
- Current key `naturalBurial.cards.types.short`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.types.speech`.

**Current English**

> Biodegradable coffins, shrouds, and natural burial options

**Current browser speech input · English**

> Kinds of burial include biodegradable coffins made from natural materials like wood or bamboo, burial shrouds made from natural fibers, and direct earth burial where the body is placed directly in contact with the soil.

**Original source-mapped text · English**

> Kinds of burial include biodegradable coffins made from natural materials like wood or bamboo, burial shrouds made from natural fibers, and direct earth burial where the body is placed directly in contact with the soil.

**Current French**

> Cercueils biodégradables, linceuls et options d'inhumation naturelle

**Current browser speech input · French**

> Les types d'inhumation comprennent les cercueils biodégradables fabriqués à partir de matériaux naturels comme le bois ou le bambou, les linceuls en fibres naturelles et l'inhumation directe en pleine terre.

**Original source-mapped text · French**

> Les types d'inhumation comprennent des cercueils biodégradables faits de matériaux naturels comme le bois ou le bambou, des linceuls en fibres naturelles, et l'inhumation directe en pleine terre, où le corps est déposé directement au contact du sol.

**Phase 2 decision**

The current English speech input matches the source while the visible summary is shorter. Show the matching passage with the narrator. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm the audio against the longer source speech. If it matches, render that copy next to the narrator in both languages. Keep the short summary as a separate label where it helps scanning.

### Natural Burial — Types dialog

- English `public/audio/sections/naturalburial_modal_types_en.mp3` · available in `ecd0a22` · approx. 43.9 s
- French `public/audio/sections/naturalburial_modal_types_fr.mp3` · available in `ecd0a22` · approx. 45.1 s
- Current key `naturalBurial.cards.types.modalDescription`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.types.modalText`.

**Current English**

> Natural burial (or green burial) focuses on environmentally sustainable ways of returning a body to the earth.
>
> I. Traditional Natural Burial Sites
> 1. Conservation Burial Grounds - Highest standard, land is protected forever.
> 2. Natural Burial Grounds - Managed woodland/meadow habitats.
> 3. Hybrid Cemeteries - Conventional cemeteries with natural burial sections.
>
> II. Alternative Eco-Friendly Methods
> 1. Natural Organic Reduction (Human Composting)
> 2. Alkaline Hydrolysis (Water Cremation)
> 3. Tree Pod Burial (Concept)

**Original source-mapped text · English**

> Natural burial (or green burial) focuses on environmentally sustainable ways of returning a body to the earth.
>
> I. Traditional Natural Burial Sites
> 1. Conservation Burial Grounds - Highest standard, land is protected forever.
> 2. Natural Burial Grounds - Managed woodland/meadow habitats.
> 3. Hybrid Cemeteries - Conventional cemeteries with natural burial sections.
>
> II. Alternative Eco-Friendly Methods
> 1. Natural Organic Reduction (Human Composting)
> 2. Alkaline Hydrolysis (Water Cremation)
> 3. Tree Pod Burial (Concept)

**Current French**

> L'inhumation naturelle (ou écologique) privilégie des façons durables de rendre le corps à la terre.
>
> I. Sites d'inhumation naturelle traditionnels
> 1. Cimetières de conservation - Norme la plus élevée, la terre est protégée à perpétuité.
> 2. Cimetières naturels - Habitats boisés ou prés gérés de façon écologique.
> 3. Cimetières hybrides - Cimetières conventionnels comportant une section naturelle.
>
> II. Méthodes écologiques alternatives
> 1. Réduction organique naturelle (compostage humain)
> 2. Hydrolyse alcaline (aquamation)
> 3. Capsules d'arbre funéraires

**Original source-mapped text · French**

> L'inhumation naturelle (ou inhumation verte) cherche des façons de remettre un corps à la terre qui respectent l'environnement.
>
> I. Sites d'inhumation naturelle traditionnels
> 1. Terrains de conservation - Le plus haut niveau de protection, la terre est protégée pour toujours.
> 2. Terrains d'inhumation naturelle - Milieux de boisés ou de prés bien entretenus.
> 3. Cimetières hybrides - Cimetières habituels qui ont une section d'inhumation naturelle.
>
> II. Autres méthodes respectueuses de la nature
> 1. Réduction organique naturelle (compostage humain)
> 2. Hydrolyse alcaline (crémation par l'eau)
> 3. Inhumation dans une capsule d'arbre (idée à l'étude)

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Client review for permanent-protection wording and for any implication that the listed methods are approved, available, or offered locally.

The Rooted French list names tree pod burial without a qualification. Both the Rooted English list and the reference French passage describe it as a concept. Preserve that qualification and confirm the approved wording with the client.

### Natural Burial — Markers card

- English `public/audio/sections/naturalburial_markers_en.mp3` · available in `ecd0a22` · approx. 4.6 s
- French `public/audio/sections/naturalburial_markers_fr.mp3` · available in `ecd0a22` · approx. 5.3 s
- Current key `naturalBurial.cards.markers.short`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.markers.speech`.

**Current English**

> Natural markers like trees, stones, or plants

**Current browser speech input · English**

> Burial markers in natural burials use environmentally friendly options like native trees, shrubs, natural stones, wooden posts, or GPS coordinates instead of traditional headstones made from non-biodegradable materials.

**Original source-mapped text · English**

> Burial markers in natural burials use environmentally friendly options like native trees, shrubs, natural stones, wooden posts, or GPS coordinates instead of traditional headstones made from non-biodegradable materials.

**Current French**

> Repères naturels comme des arbres, des pierres ou des plantes

**Current browser speech input · French**

> Les repères funéraires dans les inhumations naturelles utilisent des options respectueuses de l'environnement comme des arbres indigènes, des arbustes, des pierres naturelles, des poteaux de bois ou des coordonnées GPS.

**Original source-mapped text · French**

> Dans les inhumations naturelles, les marqueurs de sépulture utilisent des choix respectueux de l'environnement comme des arbres ou des arbustes de la région, des pierres naturelles, des poteaux de bois ou des coordonnées GPS, au lieu des pierres tombales traditionnelles faites de matériaux qui ne se décomposent pas.

**Phase 2 decision**

The current English speech input matches the source while the visible summary is shorter. Show the matching passage with the narrator. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm the audio against the longer source speech. If it matches, render that copy next to the narrator in both languages. Keep the short summary as a separate label where it helps scanning.

### Natural Burial — Markers dialog

- English `public/audio/sections/naturalburial_modal_markers_en.mp3` · available in `ecd0a22` · approx. 38.9 s
- French `public/audio/sections/naturalburial_modal_markers_fr.mp3` · available in `ecd0a22` · approx. 38.6 s
- Current key `naturalBurial.cards.markers.modalDescription`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.markers.modalText`.

**Current English**

> Traditional and Natural Burial Markers Physical markers range from the traditional to the environmentally sensitive. Upright Headstones are common in conventional cemeteries but are generally avoided in natural settings. Flat Markers (plaques set flush with the ground) are often used in hybrid cemeteries for simple identification. In strict natural burial grounds, the preferred markers are a Natural Stone/Fieldstone or a Living Marker, such as a native tree or shrub, ensuring the memorial blends into and supports the natural landscape.

**Original source-mapped text · English**

> Traditional and Natural Burial Markers Physical markers range from the traditional to the environmentally sensitive. Upright Headstones are common in conventional cemeteries but are generally avoided in natural settings. Flat Markers (plaques set flush with the ground) are often used in hybrid cemeteries for simple identification. In strict natural burial grounds, the preferred markers are a Natural Stone/Fieldstone or a Living Marker, such as a native tree or shrub, ensuring the memorial blends into and supports the natural landscape.

**Current French**

> Les repères physiques vont du traditionnel à l'écologique. Dans les sites d'inhumation naturelle stricts, on privilégie une pierre des champs naturelle ou un repère vivant, tel qu'un arbre ou un arbuste indigène, afin que le mémorial s'intègre harmonieusement au paysage.

**Original source-mapped text · French**

> Marqueurs de sépulture traditionnels et naturels. Les marqueurs vont des plus traditionnels aux plus respectueux de l'environnement. Les pierres tombales debout sont courantes dans les cimetières habituels, mais on les évite en général dans un cadre naturel. Les marqueurs plats (plaques posées au ras du sol) servent souvent dans les cimetières hybrides pour identifier simplement une tombe. Dans les terrains d'inhumation naturelle stricts, on préfère une pierre naturelle ou un marqueur vivant, comme un arbre ou un arbuste de la région. Ainsi, le souvenir se fond dans le paysage naturel et l'appuie.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm which marker rules are general examples and which apply locally.

### Natural Burial — Locations card

- English `public/audio/sections/naturalburial_locations_en.mp3` · available in `ecd0a22` · approx. 4.9 s
- French `public/audio/sections/naturalburial_locations_fr.mp3` · available in `ecd0a22` · approx. 4.6 s
- Current key `naturalBurial.cards.locations.short`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.locations.speech`.

**Current English**

> Natural burial grounds and conservation areas

**Current browser speech input · English**

> Natural burials take place in designated natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries that are specifically dedicated to environmentally friendly burial practices and habitat preservation.

**Original source-mapped text · English**

> Natural burials take place in designated natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries that are specifically dedicated to environmentally friendly burial practices and habitat preservation.

**Current French**

> Sites d'inhumation naturelle et aires de conservation

**Current browser speech input · French**

> Les inhumations naturelles ont lieu dans des cimetières naturels désignés, des aires de conservation, des boisés ou des prairies dédiés à la préservation des habitats.

**Original source-mapped text · French**

> Les inhumations naturelles ont lieu dans des terrains d'inhumation naturelle désignés, des aires de conservation, des boisés, des prés ou des cimetières verts, qui sont spécialement consacrés à des pratiques d'inhumation respectueuses de l'environnement et à la préservation des habitats.

**Phase 2 decision**

The current English speech input matches the source while the visible summary is shorter. Show the matching passage with the narrator. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm the audio against the longer source speech. If it matches, render that copy next to the narrator in both languages. Keep the short summary as a separate label where it helps scanning.

### Natural Burial — Locations dialog

- English `public/audio/sections/naturalburial_modal_locations_en.mp3` · available in `ecd0a22` · approx. 9.9 s
- French `public/audio/sections/naturalburial_modal_locations_fr.mp3` · available in `ecd0a22` · approx. 10.3 s
- Current key `naturalBurial.cards.locations.modalDescription`. Original source-mapped text `64abacc:src/i18n/{en,fr}.js`, `naturalBurial.locations.modalText`.

**Current English**

> Natural burials take place in natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries.

**Original source-mapped text · English**

> Natural burials take place in natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries.

**Current French**

> Les inhumations naturelles se déroulent dans des sites d'inhumation naturelle, des aires de conservation, des forêts, des prairies ou des cimetières écologiques.

**Original source-mapped text · French**

> Les inhumations naturelles ont lieu dans des terrains d'inhumation naturelle, des aires de conservation, des boisés, des prés ou des cimetières verts.

**Phase 2 decision**

Keep the English text and reuse the existing clip after the listening check. Put the original French source passage shown above in the narrated slot once checked against the clip. Preserve additional approved information outside that slot. Neither language needs a new recording for the reference passage once alignment is confirmed. Confirm the site’s actual burial offerings separately from general location examples.

## Missing recordings and candidate scripts

Paths in this section are relative to `public/audio/`. Expand `{en,fr}` into two filenames. Conditional rows need scope approval. Proposed readouts reproduce current content in order unless a row specifies a replacement. Claims and translations marked for review remain drafts.

### Home — What We Do introduction

- Expected files `sections/home_what-we-do-intro_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.{missionStatement,missionSubtext}`.
- New editorial text. EN and FR recordings required if this section is included in narration.

**Current English**

> We keep our mission simple: Restore. Educate. Sustain. By focusing on native species and evidence-based conservation methods, we ensure that every tree we protect is a step toward a resilient, healthy ecosystem.
>
> At the St. Margaret's Bay Woodland Conservation Site, we believe that true restoration starts with collective action. Founded by a dedicated community of nature stewards, our work empowers visitors to protect local habitats, restore biodiversity, and teach future generations the value of sustainable woodland care.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Notre mission est simple : Restaurer. Éduquer. Préserver. En misant sur les espèces indigènes et des méthodes de conservation éprouvées, chaque arbre protégé renforce la résilience de notre écosystème.
>
> Au site de conservation boisé de la baie St. Margaret, nous croyons que la véritable restauration commence par l'action collective. Fondé par des passionnés de la nature, notre mouvement permet aux citoyens de protéger les habitats locaux, de restaurer la biodiversité et de transmettre aux générations futures la valeur de l'intendance durable.

**Proposed French script** Use the quoted current text above, in order.

### Home — Stewardship quote

- Expected files `sections/home_stewardship-quote_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.{quoteText,quoteAuthor}`.
- New editorial text. EN and FR if narrated. Confirm attribution and permission before recording.

**Current English**

> “To create a woodland sanctuary where every neighbour actively participates in the restoration and protection of their natural landscape, creating a greener, more breathable planet for generations to come.”
>
> St. Margaret's Bay Woodland Stewardship Association

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> « Créer un sanctuaire forestier où chaque voisin participe activement à la restauration et à la protection de son paysage naturel, pour une planète plus verte et plus respirable pour les générations à venir. »
>
> Association d'intendance forestière de la baie St. Margaret

**Proposed French script** Use the quoted current text above, in order.

### Home — Impact overview and statistics

- Expected files `sections/home_impact_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.{impactHeading,impactSubtitle,stats}`.
- EN and FR if narrated. HOLD for definitions, source, timeframe and metric validation.

**Current English**

> Measurable change, organic growth.
>
> Our progress is a testament to the collective power of neighbours who care.
>
> 50,000+ Native Trees Protected
>
> 120+ Hectares Restored
>
> 2,500+ Active Stewards
>
> 450+ Community Events

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Un changement mesurable, une croissance organique.
>
> Nos progrès témoignent de la force collective d'une communauté engagée.
>
> 50 000+ Arbres indigènes protégés
>
> 120+ Hectares restaurés
>
> 2 500+ Intendants actifs
>
> 450+ Événements communautaires

**Proposed French script** Use the quoted current text above, in order.

### Home — Articles introduction

- Expected files `sections/home_articles-intro_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.{articlesHeading,articlesSubheading,articlesIntro}`.
- EN and FR if the articles introduction is included. Omit the dynamic weather and Twin interfaces from Phase 2.

**Current English**

> Relevant Articles
>
> Grow with Woodland.
>
> Explore our ongoing conservation initiatives, research reports, and community stories across Nova Scotia.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Articles pertinents
>
> Grandir avec Woodland.
>
> Découvrez nos initiatives de conservation en cours, nos rapports écologiques et les récits de notre communauté en Nouvelle-Écosse.

**Proposed French script** Use the quoted current text above, in order.

### Home — Article 1 teaser

- Expected files `sections/home_article-1_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.articles.0.{title,description}`.
- EN and FR only if the linked teaser is narrated. Confirm the exact link, title, and teaser. Article contents are outside this script.

**Current English**

> Proposed Conservation Area
>
> Discover how the proposed conservation area will bring us closer to achieving our ecological goals.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Aire de conservation proposée
>
> Découvrez comment l'aire de conservation proposée nous rapprochera de nos objectifs écologiques.

**Proposed French script** Use the quoted current text above, in order.

### Home — Article 2 teaser

- Expected files `sections/home_article-2_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.articles.1.{title,description}`.
- EN and FR only if the linked teaser is narrated. Confirm the exact link, title, and teaser. Article contents are outside this script.

**Current English**

> A Final Footprint
>
> Learn more about the final footprint of conservation efforts in our local area.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Une dernière empreinte
>
> Apprenez-en davantage sur l'empreinte écologique durable des efforts de conservation dans notre région.

**Proposed French script** Use the quoted current text above, in order.

### Home — Article 3 teaser

- Expected files `sections/home_article-3_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.articles.2.{title,description}`.
- EN and FR only if the linked teaser is narrated. Confirm the exact link, title, and teaser. Article contents are outside this script.

**Current English**

> St. Paul's Nova Scotia
>
> This article explores the ongoing conservation and restoration efforts at St. Paul's, Nova Scotia.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> St. Paul's Nouvelle-Écosse
>
> Cet article explore les efforts continus de conservation et de restauration à St. Paul's, en Nouvelle-Écosse.

**Proposed French script** Use the quoted current text above, in order.

### Home — Featured Yellow Birch card

- Expected files `sections/home_featured-birch_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.featuredSpecies.{name,shortDesc}`.
- EN and FR if narrated. Different presentation from Ecosystem Yellow Birch and Talking Trees. Confirm the existing image and associated local wording.

**Current English**

> Yellow Birch
>
> The Yellow Birch is an important species in the area, known for its distinctive yellow bark.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Bouleau jaune
>
> Le bouleau jaune est une espèce importante de la région, reconnue pour son écorce jaune distinctive.

**Proposed French script** Use the quoted current text above, in order.

### Home — Featured Yellow Birch dialog

- Expected files `sections/home_featured-birch-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.featuredSpecies.modalDesc`.
- EN and FR if narrated. Confirm the existing local habitat wording.

**Current English**

> The Yellow Birch is an important species in the area, known for its distinctive yellow bark and role in local biodiversity. It thrives in woodland areas, providing shelter for various wildlife.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Le bouleau jaune est une espèce importante de la région, reconnue pour son écorce jaune distinctive et son rôle dans la biodiversité locale. Il prospère dans les zones boisées et offre un abri à de nombreuses espèces sauvages.

**Proposed French script** Use the quoted current text above, in order.

### Home — Closing call to action

- Expected files `sections/home_join_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `home.ctaSection.{heading,subtitle}`.
- EN and FR if this editorial section is narrated.

**Current English**

> Join our mission to restore nature's balance and secure a sustainable future.
>
> Nature doesn't wait, and neither should you. Every visit and conservation action helps protect our coastal forest.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Rejoignez notre mission pour rétablir l'équilibre de la nature et assurer un avenir durable.
>
> La nature n'attend pas. Chaque visite et chaque geste de conservation aide à protéger notre forêt côtière.

**Proposed French script** Use the quoted current text above, in order.

### About — Page introduction

- Expected files `sections/about_intro_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `about.heroLead`.
- New editorial text. EN and FR if the introduction is included in narration.

**Current English**

> We keep our mission simple: Restore. Educate. Sustain. Protecting the Acadian forest of St. Margaret's Bay through community stewardship.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Notre mission est simple : Restaurer. Éduquer. Préserver. Protéger la forêt acadienne de la baie St. Margaret grâce à l'engagement communautaire.

**Proposed French script** Use the quoted current text above, in order.

### About — Impact statistics

- Expected files `sections/about_impact_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `about.{impactTrees,impactHectares,impactSpecies}`.
- EN and FR if narrated. HOLD for client validation alongside Home.

**Current English**

> Trees Planted: 4,200+
>
> Hectares Restored: 75+
>
> Species Monitored: 18

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Arbres plantés : 4 200+
>
> Hectares restaurés : 75+
>
> Espèces suivies : 18

**Proposed French script** Use the quoted current text above, in order.

### About — FAQ — help

- Expected files `sections/about_faq-help_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `about.faqs.0.{question,answer}`.
- EN and FR only if FAQs are narrated.

**Current English**

> How can I help protect woodlands?
>
> Small actions like staying on marked trails, taking litter home, joining clean-ups, and planting native species all make a difference.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Comment puis-je aider à protéger les boisés ?
>
> De petits gestes comme rester sur les sentiers balisés, rapporter ses déchets, participer aux nettoyages et planter des espèces indigènes font toute la différence.

**Proposed French script** Use the quoted current text above, in order.

### About — FAQ — purpose

- Expected files `sections/about_faq-purpose_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `about.faqs.1.{question,answer}`.
- EN and FR only if FAQs are narrated.

**Current English**

> What is the purpose of this website?
>
> The site shares simple information about the woodland, highlights key features, and shows ways people can support conservation.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Quel est l'objectif de ce site Web ?
>
> Le site partage des informations simples sur le boisé, met en valeur ses caractéristiques clés et présente des façons d'appuyer la conservation.

**Proposed French script** Use the quoted current text above, in order.

### About — FAQ — read-aloud

- Expected files `sections/about_faq-read-aloud_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `about.faqs.2.{question,answer}`.
- EN and FR only if FAQs are narrated. HOLD. Replace the browser speech description with the actual player behavior first.

**Current English**

> How does the Read Aloud feature work?
>
> The Read Aloud button uses the browser’s Text-to-Speech engine to speak the text out loud. You can pause or resume using the spacebar.

**Proposed English script**

> How does the Read Aloud feature work?
>
> The speaker button plays a prerecorded section recording. Select it again to stop. Starting another section recording stops the previous one.

**Current French**

> Comment fonctionne la lecture à haute voix ?
>
> Le bouton Lire à haute voix utilise le moteur de synthèse vocale du navigateur. Vous pouvez mettre en pause ou reprendre avec la barre d'espace.

**Proposed French script**

> Comment fonctionne la lecture à haute voix ?
>
> Le bouton du haut-parleur lance un enregistrement de la section. Appuyez de nouveau pour arrêter la lecture. Si vous lancez un autre enregistrement, le précédent s’arrête.

### About — FAQ — phone

- Expected files `sections/about_faq-phone_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `about.faqs.3.{question,answer}`.
- EN and FR only if FAQs are narrated.

**Current English**

> Can I use this site on my phone?
>
> Yes. The layout is responsive, so the cards, buttons, and text all adjust to smaller screens.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Puis-je utiliser ce site sur mon téléphone ?
>
> Oui. La mise en page est adaptative, de sorte que les cartes, les boutons et le texte s'ajustent aux petits écrans.

**Proposed French script** Use the quoted current text above, in order.

### About — Image description — about

- Expected files `images/about_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `about.sections.0.{imgAlt,caption,ttsFallback} and docs/audio/image-audio-recording-script.md`.
- EN and FR MP3s required for prerecorded image descriptions. Current page attempts /audio/about-desc.mp3, which is absent. Use the language-aware ImageAudioButton mapping after image and script approval. Confirm the actual photograph and its location wording.

**Current English**

> Green ferns in a woodland
>
> Ferns along a shaded woodland trail
>
> A photo showing green ferns along a shaded woodland trail near St. Margaret’s Bay.

**Proposed English script**

> A photo showing green ferns along a shaded woodland trail near St. Margaret’s Bay.

**Current French**

> Fougères vertes dans un boisé
>
> Fougères le long d'un sentier boisé ombragé
>
> Une photo montrant des fougères vertes le long d'un sentier boisé ombragé près de la baie St. Margaret.

**Proposed French script**

> Une photo montrant des fougères vertes le long d'un sentier boisé ombragé près de la baie St. Margaret.

### About — Image description — mission

- Expected files `images/mission_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `about.sections.1.{imgAlt,caption,ttsFallback} and docs/audio/image-audio-recording-script.md`.
- EN and FR MP3s required for prerecorded image descriptions. Current page attempts /audio/mission-desc.mp3, which is absent. Use the language-aware ImageAudioButton mapping after image and script approval. HOLD. The photo depicts low vegetation while the alt, caption, and proposed old script describe volunteers planting trees. Approve an accurate replacement photograph or new description before recording.

**Current English**

> Volunteers planting trees
>
> Volunteers planting small trees along a trail
>
> A photo of volunteers planting small trees along a forest trail.

**Proposed English script**

—

**Current French**

> Bénévoles plantant des arbres
>
> Bénévoles plantant de jeunes arbres le long d'un sentier
>
> Une photo de bénévoles plantant de jeunes arbres le long d'un sentier forestier.

**Proposed French script**

—

### About — Image description — vision

- Expected files `images/vision_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `about.sections.2.{imgAlt,caption,ttsFallback} and docs/audio/image-audio-recording-script.md`.
- EN and FR MP3s required for prerecorded image descriptions. Current page attempts /audio/vision-desc.mp3, which is absent. Use the language-aware ImageAudioButton mapping after image and script approval. Confirm the actual photograph and its location wording.

**Current English**

> Red maple leaves
>
> Red maple leaves lit by autumn sunlight
>
> A photo showing red maple leaves lit by autumn sunlight.

**Proposed English script**

> A photo showing red maple leaves lit by autumn sunlight.

**Current French**

> Feuilles d'érable rouge
>
> Feuilles d'érable rouge éclairées par le soleil d'automne
>
> Une photo montrant des feuilles d'érable rouge éclairées par la lumière d'automne.

**Proposed French script**

> Une photo montrant des feuilles d'érable rouge éclairées par la lumière d'automne.

### Ecosystem — Great Blue Heron dialog

- Expected files `sections/ecosystem_heron-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `src/pages/Ecosystem.jsx and the current summary above`.
- EN and FR required once distinct detail is approved. HOLD for approved bilingual content. The existing summary cannot serve as an expanded detail script.

**Current English**

—

**Proposed English script**

—

**Current French**

—

**Proposed French script**

—

### Ecosystem — White-Tailed Deer dialog

- Expected files `sections/ecosystem_deer-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `src/pages/Ecosystem.jsx and the current summary above`.
- Reuse the existing About white-tailed deer dialog and its EN/FR pair if approved for both pages verbatim. The filenames above are needed only if the client chooses distinct Ecosystem detail.

**Current English**

—

**Proposed English script**

—

**Current French**

—

**Proposed French script**

—

### Ecosystem — Eastern Coyote dialog

- Expected files `sections/ecosystem_coyote-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `src/pages/Ecosystem.jsx and the current summary above`.
- EN and FR required once distinct detail is approved. HOLD for approved bilingual content. The existing summary cannot serve as an expanded detail script.

**Current English**

—

**Proposed English script**

—

**Current French**

—

**Proposed French script**

—

### Ecosystem — Flora dialog

- Expected files `sections/ecosystem_flora-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `src/pages/Ecosystem.jsx and the current summary above`.
- EN and FR required once distinct detail is approved. HOLD for approved bilingual content. The existing summary cannot serve as an expanded detail script.

**Current English**

—

**Proposed English script**

—

**Current French**

—

**Proposed French script**

—

### Ecosystem — Fauna dialog

- Expected files `sections/ecosystem_fauna-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `src/pages/Ecosystem.jsx and the current summary above`.
- EN and FR required once distinct detail is approved. HOLD for approved bilingual content. The existing summary cannot serve as an expanded detail script.

**Current English**

—

**Proposed English script**

—

**Current French**

—

**Proposed French script**

—

### Ecosystem — Fungi dialog

- Expected files `sections/ecosystem_fungi-detail_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `src/pages/Ecosystem.jsx and the current summary above`.
- EN and FR required once distinct detail is approved. HOLD for approved bilingual content. The existing summary cannot serve as an expanded detail script.

**Current English**

—

**Proposed English script**

—

**Current French**

—

**Proposed French script**

—

### Map — Trailhead proximity narration

- Expected files `map/trailhead_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `map.markers.trailhead.{desc,tts}`.
- EN and FR if the later Map phase replaces this current speech. No actual Map POI MP3 in the references. Confirm the POI and coordinate association, preserve the display description, and expose the actual narration text when prerecorded playback is offered.

**Current English**

> Main entrance to the woodland trails.
>
> You are at the trailhead. This path leads into the St. Margaret’s Bay woodland, where visitors begin their walk through the conservation area.

**Proposed English script**

> You are at the trailhead. This path leads into the St. Margaret’s Bay woodland, where visitors begin their walk through the conservation area.

**Current French**

> Entrée principale des sentiers boisés.
>
> Vous êtes au départ du sentier. Ce chemin mène dans le boisé de la baie St. Margaret, où les visiteurs commencent leur promenade.

**Proposed French script**

> Vous êtes au départ du sentier. Ce chemin mène dans le boisé de la baie St. Margaret, où les visiteurs commencent leur promenade.

### Map — Farmhouse Foundation proximity narration

- Expected files `map/farmhouse_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `map.markers.farmhouse.{desc,tts}`.
- EN and FR if the later Map phase replaces this current speech. No actual Map POI MP3 in the references. Confirm the POI and coordinate association, preserve the display description, and expose the actual narration text when prerecorded playback is offered.

**Current English**

> The remains of an early farmhouse.
>
> This is the farmhouse foundation. It is a remaining footprint of an early homestead and shows how people once lived and worked in this woodland area.

**Proposed English script**

> This is the farmhouse foundation. It is a remaining footprint of an early homestead and shows how people once lived and worked in this woodland area.

**Current French**

> Les vestiges d'une ancienne ferme.
>
> Voici la fondation de la ferme. C'est l'empreinte restante d'une ancienne propriété qui témoigne de la vie d'autrefois dans ce boisé.

**Proposed French script**

> Voici la fondation de la ferme. C'est l'empreinte restante d'une ancienne propriété qui témoigne de la vie d'autrefois dans ce boisé.

### Map — Well proximity narration

- Expected files `map/well_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `map.markers.well.{desc,tts}`.
- EN and FR if the later Map phase replaces this current speech. No actual Map POI MP3 in the references. Confirm the POI and coordinate association, preserve the display description, and expose the actual narration text when prerecorded playback is offered.

**Current English**

> This old well supplied water to the area.
>
> You are near the old well. It once provided fresh water for residents and visitors.

**Proposed English script**

> You are near the old well. It once provided fresh water for residents and visitors.

**Current French**

> Cet ancien puits alimentait autrefois le secteur en eau.
>
> Vous êtes près de l'ancien puits. Il fournissait autrefois de l'eau douce aux résidents et aux visiteurs.

**Proposed French script**

> Vous êtes près de l'ancien puits. Il fournissait autrefois de l'eau douce aux résidents et aux visiteurs.

### Map — Sitting Area proximity narration

- Expected files `map/sitting-area_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `map.markers.sittingArea.{desc,tts}`.
- EN and FR if the later Map phase replaces this current speech. No actual Map POI MP3 in the references. Confirm the POI and coordinate association, preserve the display description, and expose the actual narration text when prerecorded playback is offered.

**Current English**

> A quiet place to rest and observe nature.
>
> This is a sitting area. People use this space to rest, listen to the forest, and observe wildlife.

**Proposed English script**

> This is a sitting area. People use this space to rest, listen to the forest, and observe wildlife.

**Current French**

> Un endroit paisible pour se reposer et observer la nature.
>
> Voici une aire de repos. Les visiteurs utilisent cet espace pour se reposer, écouter la forêt et observer la faune.

**Proposed French script**

> Voici une aire de repos. Les visiteurs utilisent cet espace pour se reposer, écouter la forêt et observer la faune.

### Map — Coastal Yellow Birch proximity narration

- Expected files `map/yellow-birch_{en,fr}.mp3`.
- Availability No corresponding prerecorded English or French file in the references. Original recorded text is unavailable.
- Source `map.markers.yellowBirch.{desc,tts}`.
- EN and FR if the later Map phase replaces this current speech. No actual Map POI MP3 in the references. Confirm the POI and coordinate association, preserve the display description, and expose the actual narration text when prerecorded playback is offered.

**Current English**

> An important tree species for biodiversity.
>
> You are near a Coastal Yellow Birch. This species is important for local biodiversity.

**Proposed English script**

> You are near a Coastal Yellow Birch. This species is important for local biodiversity.

**Current French**

> Une espèce d'arbre importante pour la biodiversité.
>
> Vous êtes près d'un bouleau jaune côtier. Cette espèce est essentielle à la biodiversité locale.

**Proposed French script**

> Vous êtes près d'un bouleau jaune côtier. Cette espèce est essentielle à la biodiversité locale.

### Talking Trees — yellow-birch-1

- Expected files `trees/yellow-birch-1_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `src/i18n/{en,fr}.js trees.species.yellowBirch.{greeting,facts}, docs/talking-trees/recording-script.md`.
- EN and FR required in the later Talking Trees audio phase. Confirm facts, species-to-tree mapping, live use and Canadian French.

**Current English**

> Hello! I am a yellow birch.
>
> My bark is shiny and yellowish bronze, and it peels in thin, curly strips.
>
> If you scratch a young twig, it smells like wintergreen.
>
> My leaves turn yellow in the fall.
>
> My small seeds give birds food in the winter.
>
> I can live for well over a hundred years.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Bonjour ! Je suis un bouleau jaune.
>
> Mon écorce est luisante, d'un jaune bronze, et elle se détache en fines bandes frisées.
>
> Si on gratte une jeune brindille, elle sent la gaulthérie.
>
> Mes feuilles deviennent jaunes à l'automne.
>
> Mes petites graines nourrissent les oiseaux en hiver.
>
> Je peux vivre bien plus de cent ans.

**Proposed French script** Use the quoted current text above, in order.

### Talking Trees — red-spruce-1

- Expected files `trees/red-spruce-1_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `src/i18n/{en,fr}.js trees.species.redSpruce.{greeting,facts}, docs/talking-trees/recording-script.md`.
- EN and FR required in the later Talking Trees audio phase. Confirm facts, species-to-tree mapping, live use and Canadian French.

**Current English**

> Hello! I am a red spruce.
>
> I am the provincial tree of Nova Scotia.
>
> My needles are short, sharp and four-sided.
>
> My cones hang down from my branches.
>
> I can live for several hundred years.
>
> I like the cool, damp air near the coast.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Bonjour ! Je suis une épinette rouge.
>
> Je suis l'arbre provincial de la Nouvelle-Écosse.
>
> Mes aiguilles sont courtes, piquantes et à quatre côtés.
>
> Mes cônes pendent de mes branches.
>
> Je peux vivre plusieurs centaines d'années.
>
> J'aime l'air frais et humide près de la côte.

**Proposed French script** Use the quoted current text above, in order.

### Talking Trees — red-maple-1

- Expected files `trees/red-maple-1_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `src/i18n/{en,fr}.js trees.species.redMaple.{greeting,facts}, docs/talking-trees/recording-script.md`.
- EN and FR required in the later Talking Trees audio phase. Confirm facts, species-to-tree mapping, live use and Canadian French.

**Current English**

> Hello! I am a red maple.
>
> In early spring I grow red buds and red flowers.
>
> My leaves have three to five points, and they turn bright colours in the fall.
>
> My seeds have wings, so they spin as they fall.
>
> I can grow in wet ground and in dry ground.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Bonjour ! Je suis un érable rouge.
>
> Au début du printemps, j'ai des bourgeons et des fleurs rouges.
>
> Mes feuilles ont trois à cinq pointes, et elles prennent de vives couleurs à l'automne.
>
> Mes graines ont des ailes, alors elles tournent en tombant.
>
> Je peux pousser dans un sol mouillé comme dans un sol sec.

**Proposed French script** Use the quoted current text above, in order.

### Talking Trees — white-pine-1

- Expected files `trees/white-pine-1_{en,fr}.mp3`.
- Availability Two `.PLACEHOLDER.txt` files at `4ea1520`. No recordings. Original recorded text is unavailable.
- Source `src/i18n/{en,fr}.js trees.species.whitePine.{greeting,facts}, docs/talking-trees/recording-script.md`.
- EN and FR required in the later Talking Trees audio phase. Confirm facts, species-to-tree mapping, live use and Canadian French.

**Current English**

> Hello! I am an eastern white pine.
>
> My needles are long and soft, and they grow in bundles of five.
>
> My cones are long and thin.
>
> I am one of the tallest trees in eastern Canada.
>
> My branches grow in flat layers.

**Proposed English script** Use the quoted current text above, in order.

**Current French**

> Bonjour ! Je suis un pin blanc.
>
> Mes aiguilles sont longues et douces, et elles poussent en groupes de cinq.
>
> Mes cônes sont longs et minces.
>
> Je suis l'un des plus grands arbres de l'est du Canada.
>
> Mes branches poussent en étages plats.

**Proposed French script** Use the quoted current text above, in order.

### About — ambient forest sound

The existing control in `4ea1520:src/pages/About.jsx` refers to `public/audio/forest-ambient.mp3`. That asset is absent in the active and combined references. A future client-approved ambience file is language-independent and has no script.

### Home — retired full-page recordings

The retired `public/audio/sections/home_full_en.mp3` and `home_full_fr.mp3` pair exists at `a5776e4` and was removed in `64abacc` and `ecd0a22`. The retired Home layout is a different sequence from Rooted. No current full-page narration control or verified full-page script maps to these assets. Leave the pair retired and use the four mapped Home section recordings.

### Gallery and Contact

Gallery and Contact have no mapped prerecorded section controls in the Phase 1 references. Keep their introductory text as written. No new recordings are required under the existing section-audio scope.

**Gallery · current English Showcase introduction**

> Explore moments captured across the trails, canopy, and coastal waters of the St. Margaret's Bay woodland.

**Gallery · current French Showcase introduction**

> Explorez des moments capturés le long des sentiers, sous la canopée et près des eaux côtières du boisé de la baie St. Margaret.

**Contact · current English Form introduction**

> Reach out to schedule a guided woodland walk, ask about natural burial conservation, or join our volunteer stewardship days.

**Contact · current French Form introduction**

> Écrivez-nous pour planifier une visite guidée du boisé, poser une question sur l'inhumation naturelle ou participer à nos journées de bénévolat.

## Phase 2 implementation handoff

1. Listen to each candidate MP3 beside the mapped English and French source. Verify spoken headings, inclusions and pronunciation. Record approved changes and confirm the current photographs and factual gaps with the project member.
2. Import the approved pairs into `public/audio/sections` with the existing filenames. Port the section ID resolver and `SectionAudioButton` from the reference selectively, using the production `PrerecordedAudioProvider`. Use explicit IDs for existing and future sections. Return an unavailable state for missing media and avoid mapping placeholders or the retired Home pair.
3. Wire only matched English and French section controls into the Rooted layout. Apply French source replacements in the structured page store and leave approved additive facts as separate copy or future recording targets. Share the player for cards, section controls and dialog narration. Keep the existing Mi’kmaq settings and UI policy intact.
4. Verify asset loading, visible text equivalence, EN/FR switching, stop and restart behavior, missing audio, one active stream, route and dialog close cleanup, keyboard labels and announcements. Include the approved scripts when the project member creates additional recordings.
