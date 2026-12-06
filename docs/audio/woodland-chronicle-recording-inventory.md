# Woodland Chronicle and Living Forest Twin recording inventory

December 5, 2026 · Master Batch 2A

The Chronicle has 31 passages and 62 proposed files. The six titles, six key-species passages and 18 subsection passages each have an English and a French file. The introduction adds one bilingual pair. Living Forest Twin has a separate introductory pair, bringing this inventory to 64 files. All 64 are awaiting recording and approval.

Each entry gives the shared-player ID and the two filenames planned under `public/audio/sections/`. Use the passage verbatim after client copy and pronunciation approval. The introduction recordings cover the visible subtitle body. Titles cover the visible chapter title. Key-species passages include the common and scientific names shown together on screen. Subsection recordings cover the selected tab's body. The timeline labels, tab labels and telemetry overlays sit outside these recordings.

The [timeline audit](../woodland-timeline-audit.md#proposed-replacement-narration) provides the proposed scripts for the 2005 overview, 2022 overview, 2035 land and 2055 overview. Their entries below preserve the legacy scripts for reference. The player holds these eight English and French files until the replacement recordings are approved.

The passage source is `MULTILINGUAL_CONTENT_STORE.<language>.home.digitalTwin`. Its rendering and passage selection are in [LivingForestTwin.jsx](../../src/Components/LivingForestTwin.jsx). Review the current simulation figures, dates, local history and service references with the client before recording. Formal Canadian French verification remains deferred.

## Chronicle introduction

Shared ID `section:chronicle:intro`.

**EN** · `chronicle_intro_en.mp3` · [source](../../src/content/multilingualContentStore.js#L260)

```text
Pick a chapter or drag the timeline above — the story follows how soil, canopy, wildlife, and community transform the land from 1995 to 2075.
```

**FR** · `chronicle_intro_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1034)

```text
Choisissez un chapitre ou déplacez le curseur ci-dessus — le récit suit l'évolution du sol, de la canopée, de la faune et de la communauté de 1995 à 2075.
```

## Chapter starting in 1995

### Chapter title

Shared ID `section:chronicle:chapter-1995-title`.

**EN** · `chronicle_chapter-1995-title_en.mp3` · [source](../../src/content/multilingualContentStore.js#L274)

```text
Post-Disturbance & The Pioneer Awakening
```

**FR** · `chronicle_chapter-1995-title_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1048)

```text
Après la coupe et l'éveil des plantes pionnières
```

### Key species names

Shared ID `section:chronicle:chapter-1995-species`.

**EN** · `chronicle_chapter-1995-species_en.mp3` · [source](../../src/content/multilingualContentStore.js#L275)

```text
Bracken Fern (Pteridium aquilinum)
```

**FR** · `chronicle_chapter-1995-species_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1049)

```text
Fougère-aigle (Pteridium aquilinum)
```

### At a glance / En un coup d'œil

Shared ID `section:chronicle:chapter-1995-overview`.

**EN** · `chronicle_chapter-1995-overview_en.mp3` · [source](../../src/content/multilingualContentStore.js#L276)

```text
At the simulation's inception in 1995, the land is recovering from historical timber clearing. With only 18% canopy cover, direct sunlight bakes the exposed soil and rainwater runs off rapidly.
```

**FR** · `chronicle_chapter-1995-overview_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1050)

```text
Au début de la simulation en 1995, le terrain se remet d'anciennes coupes forestières. Avec seulement 18 % de canopée, le soleil réchauffe le sol à nu et l'eau de pluie ruisselle rapidement.
```

### On the land / Sur le terrain

Shared ID `section:chronicle:chapter-1995-land`.

**EN** · `chronicle_chapter-1995-land_en.mp3` · [source](../../src/content/multilingualContentStore.js#L278)

```text
Bracken Ferns are the first ecological heroes to colonize the sunny clearings. Their underground rhizomes weave a living net that stops soil erosion, traps moisture, and gathers fallen organic matter—creating the cool, shaded micro-climate that future tree seeds need to germinate.
```

**FR** · `chronicle_chapter-1995-land_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1052)

```text
Les fougères-aigles sont les premières héroïnes écologiques à coloniser les clairières. Leurs rhizomes souterrains stabilisent le sol contre l'érosion, retiennent l'humidité et créent le microclimat frais nécessaire à la germination des futurs arbres.
```

### In the community / Dans la communauté

Shared ID `section:chronicle:chapter-1995-people`.

**EN** · `chronicle_chapter-1995-people_en.mp3` · [source](../../src/content/multilingualContentStore.js#L280)

```text
Neighbours around St. Margaret's Bay begin walking the old logging tracks, recognizing that if this coastal land is protected from development, the native Acadian forest can heal itself.
```

**FR** · `chronicle_chapter-1995-people_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1054)

```text
Les voisins de la baie St. Margaret parcourent les anciens sentiers et réalisent que si ce terrain côtier est protégé, la forêt acadienne indigène peut renaître.
```

## Chapter starting in 2005

### Chapter title

Shared ID `section:chronicle:chapter-2005-title`.

**EN** · `chronicle_chapter-2005-title_en.mp3` · [source](../../src/content/multilingualContentStore.js#L287)

```text
The First Shade Canopy & Trail Clean-Ups
```

**FR** · `chronicle_chapter-2005-title_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1061)

```text
La première voûte d'ombre et l'entretien des sentiers
```

### Key species names

Shared ID `section:chronicle:chapter-2005-species`.

**EN** · `chronicle_chapter-2005-species_en.mp3` · [source](../../src/content/multilingualContentStore.js#L288)

```text
Acadian Red Maple (Acer rubrum)
```

**FR** · `chronicle_chapter-2005-species_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1062)

```text
Érable rouge acadien (Acer rubrum)
```

### At a glance / En un coup d'œil

Shared ID `section:chronicle:chapter-2005-overview`.

**EN** · `chronicle_chapter-2005-overview_en.mp3` · [source](../../src/content/multilingualContentStore.js#L289)

```text
Ten years into recovery, hardy young hardwood saplings rise above the fern layer. Canopy cover doubles toward 35%, cooling the forest floor and slowing spring snowmelt.
```

**FR** · `chronicle_chapter-2005-overview_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1063)

```text
Dix ans plus tard, de jeunes feuillus robustes dépassent les fougères. La couverture forestière double vers 35 %, rafraîchissant le sol forestier.
```

### On the land / Sur le terrain

Shared ID `section:chronicle:chapter-2005-land`.

**EN** · `chronicle_chapter-2005-land_en.mp3` · [source](../../src/content/multilingualContentStore.js#L291)

```text
Fast-growing Red Maples form the woodland's first true shade canopy. Every autumn, their vibrant red leaves carpet the ground, decomposing into rich forest humus that feeds earthworms, beetles, and beneficial soil microbes.
```

**FR** · `chronicle_chapter-2005-land_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1065)

```text
Les érables rouges à croissance rapide forment la première voûte d'ombre. Chaque automne, leurs feuilles rouges se décomposent en un humus fertile qui nourrit les micro-organismes du sol.
```

### In the community / Dans la communauté

Shared ID `section:chronicle:chapter-2005-people`.

**EN** · `chronicle_chapter-2005-people_en.mp3` · [source](../../src/content/multilingualContentStore.js#L293)

```text
Matches our site's Early 2000s history: local residents organize informal clean-ups, remove old waste from streams, and clear walking paths past the historic farmhouse foundation and stone well.
```

**FR** · `chronicle_chapter-2005-people_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1067)

```text
Correspond au début des années 2000 : les résidents locaux organisent des corvées de nettoyage, retirent les déchets des ruisseaux et balisent les sentiers près de l'ancienne fondation de ferme et du puits.
```

## Chapter starting in 2015

### Chapter title

Shared ID `section:chronicle:chapter-2015-title`.

**EN** · `chronicle_chapter-2015-title_en.mp3` · [source](../../src/content/multilingualContentStore.js#L300)

```text
Coastal Yellow Birch & Underground Fungal Networks
```

**FR** · `chronicle_chapter-2015-title_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1074)

```text
Le bouleau jaune côtier et le réseau mycorhizien
```

### Key species names

Shared ID `section:chronicle:chapter-2015-species`.

**EN** · `chronicle_chapter-2015-species_en.mp3` · [source](../../src/content/multilingualContentStore.js#L301)

```text
Coastal Yellow Birch (Betula alleghaniensis)
```

**FR** · `chronicle_chapter-2015-species_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1075)

```text
Bouleau jaune côtier (Betula alleghaniensis)
```

### At a glance / En un coup d'œil

Shared ID `section:chronicle:chapter-2015-overview`.

**EN** · `chronicle_chapter-2015-overview_en.mp3` · [source](../../src/content/multilingualContentStore.js#L302)

```text
With moist, shaded soil now established, the flagship tree of St. Margaret's Bay—the Coastal Yellow Birch—takes root across the rewilding zone.
```

**FR** · `chronicle_chapter-2015-overview_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1076)

```text
Grâce au sol humide et ombragé, l'arbre emblématique de la baie St. Margaret — le bouleau jaune côtier — s'enracine dans la zone de réensauvagement.
```

### On the land / Sur le terrain

Shared ID `section:chronicle:chapter-2015-land`.

**EN** · `chronicle_chapter-2015-land_en.mp3` · [source](../../src/content/multilingualContentStore.js#L304)

```text
Yellow Birch seedlings sprout on mossy nurse logs. Beneath your feet, mycorrhizal fungi link the roots of birches, maples, and firs into an underground network that shares water and nutrients, causing carbon sequestration to accelerate rapidly.
```

**FR** · `chronicle_chapter-2015-land_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1078)

```text
Les semis de bouleau jaune germent sur le bois moussu. Sous terre, les champignons mycorhiziens relient les racines des bouleaux et des érables en un réseau d'échange d'eau et de nutriments, accélérant le stockage du carbone.
```

### In the community / Dans la communauté

Shared ID `section:chronicle:chapter-2015-people`.

**EN** · `chronicle_chapter-2015-people_en.mp3` · [source](../../src/content/multilingualContentStore.js#L306)

```text
Matches our 2010s milestone: formal volunteer stewardship groups form to plant native saplings, protect wetland buffers, and host outdoor nature education for local families.
```

**FR** · `chronicle_chapter-2015-people_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1080)

```text
Correspond aux années 2010 : des groupes de bénévoles officiels se forment pour planter des arbres indigènes, protéger les milieux humides et éduquer les familles.
```

## Chapter starting in 2022

### Chapter title

Shared ID `section:chronicle:chapter-2022-title`.

**EN** · `chronicle_chapter-2022-title_en.mp3` · [source](../../src/content/multilingualContentStore.js#L313)

```text
4,200+ Trees Protected & Returning Songbirds
```

**FR** · `chronicle_chapter-2022-title_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1087)

```text
Plus de 4 200 arbres protégés et le retour des oiseaux chanteurs
```

### Key species names

Shared ID `section:chronicle:chapter-2022-species`.

**EN** · `chronicle_chapter-2022-species_en.mp3` · [source](../../src/content/multilingualContentStore.js#L314)

```text
Black-Capped Chickadee (Poecile atricapillus)
```

**FR** · `chronicle_chapter-2022-species_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1088)

```text
Mésange à tête noire (Poecile atricapillus)
```

### At a glance / En un coup d'œil

Shared ID `section:chronicle:chapter-2022-overview`.

**EN** · `chronicle_chapter-2022-overview_en.mp3` · [source](../../src/content/multilingualContentStore.js#L315)

```text
In our current era (2026), the woodland reaches 64% canopy coverage with over 4,200 trees planted and protected across 75+ restored hectares.
```

**FR** · `chronicle_chapter-2022-overview_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1089)

```text
À notre époque actuelle (2026), le boisé atteint 64 % de canopée avec plus de 4 200 arbres plantés et protégés sur 75+ hectares restaurés.
```

### On the land / Sur le terrain

Shared ID `section:chronicle:chapter-2022-land`.

**EN** · `chronicle_chapter-2022-land_en.mp3` · [source](../../src/content/multilingualContentStore.js#L317)

```text
A multi-layered mixed forest now thrives. Black-Capped Chickadees and songbirds excavate nests in maturing birches, keeping leaf-eating caterpillars in check and dispersing berry seeds throughout the sanctuary.
```

**FR** · `chronicle_chapter-2022-land_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1091)

```text
Une forêt mixte diversifiée prospère. Les mésanges à tête noire nichent dans les bouleaux en croissance, régulent les insectes foliaires et dispersent les graines à travers le sanctuaire.
```

### In the community / Dans la communauté

Shared ID `section:chronicle:chapter-2022-people`.

**EN** · `chronicle_chapter-2022-people_en.mp3` · [source](../../src/content/multilingualContentStore.js#L319)

```text
Visitors explore the Labyrinth trail, listen to GPS Talking Trees on the interactive site map, embrace eco-friendly natural burial remembrance, and join weekend stewardship days.
```

**FR** · `chronicle_chapter-2022-people_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1093)

```text
Les visiteurs marchent sur le sentier du labyrinthe, écoutent les arbres parlants par GPS, découvrent l'inhumation naturelle écologique et participent aux plantations communautaires.
```

## Chapter starting in 2035

### Chapter title

Shared ID `section:chronicle:chapter-2035-title`.

**EN** · `chronicle_chapter-2035-title_en.mp3` · [source](../../src/content/multilingualContentStore.js#L326)

```text
Deep Forest Shelter & Connected Habitats
```

**FR** · `chronicle_chapter-2035-title_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1100)

```text
Refuge forestier profond et habitats connectés
```

### Key species names

Shared ID `section:chronicle:chapter-2035-species`.

**EN** · `chronicle_chapter-2035-species_en.mp3` · [source](../../src/content/multilingualContentStore.js#L327)

```text
White-Tailed Deer (Odocoileus virginianus)
```

**FR** · `chronicle_chapter-2035-species_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1101)

```text
Cerf de Virginie (Odocoileus virginianus)
```

### At a glance / En un coup d'œil

Shared ID `section:chronicle:chapter-2035-overview`.

**EN** · `chronicle_chapter-2035-overview_en.mp3` · [source](../../src/content/multilingualContentStore.js#L328)

```text
By mid-century, saplings planted in the 2020s stand 18 metres tall. The rewilding polygon merges seamlessly into the surrounding St. Margaret's Bay watershed.
```

**FR** · `chronicle_chapter-2035-overview_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1102)

```text
Au milieu du siècle, les jeunes arbres plantés dans les années 2020 atteignent 18 mètres de haut, reliant le site au bassin versant de la baie St. Margaret.
```

### On the land / Sur le terrain

Shared ID `section:chronicle:chapter-2035-land`.

**EN** · `chronicle_chapter-2035-land_en.mp3` · [source](../../src/content/multilingualContentStore.js#L330)

```text
Dense evergreen stands of Balsam Fir and spruce interlock with Yellow Birch to form winter thermal shelter ('deer yards'). White-Tailed Deer, red foxes, and eastern coyotes travel safely through the connected corridor while deep roots filter over 50 million litres of groundwater annually.
```

**FR** · `chronicle_chapter-2035-land_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1104)

```text
Les sapins baumiers et les bouleaux jaunes forment un abri thermique hivernal. Les cerfs de Virginie, les renards et les coyotes circulent en sécurité tandis que les racines filtrent plus de 50 millions de litres d'eau souterraine par an.
```

### In the community / Dans la communauté

Shared ID `section:chronicle:chapter-2035-people`.

**EN** · `chronicle_chapter-2035-people_en.mp3` · [source](../../src/content/multilingualContentStore.js#L332)

```text
The seedlings planted by today's students and volunteers now form a towering living monument, teaching a new generation how patient conservation transforms a landscape.
```

**FR** · `chronicle_chapter-2035-people_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1106)

```text
Les arbres plantés par les étudiants et bénévoles d'aujourd'hui forment désormais une cathédrale vivante pour la nouvelle génération d'intendants.
```

## Chapter starting in 2055

### Chapter title

Shared ID `section:chronicle:chapter-2055-title`.

**EN** · `chronicle_chapter-2055-title_en.mp3` · [source](../../src/content/multilingualContentStore.js#L339)

```text
Old-Growth Acadian Forest & Wetland Harmony
```

**FR** · `chronicle_chapter-2055-title_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1113)

```text
Forêt acadienne ancienne et harmonie des milieux humides
```

### Key species names

Shared ID `section:chronicle:chapter-2055-species`.

**EN** · `chronicle_chapter-2055-species_en.mp3` · [source](../../src/content/multilingualContentStore.js#L340)

```text
Great Blue Heron (Ardea herodias)
```

**FR** · `chronicle_chapter-2055-species_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1114)

```text
Grand héron (Ardea herodias)
```

### At a glance / En un coup d'œil

Shared ID `section:chronicle:chapter-2055-overview`.

**EN** · `chronicle_chapter-2055-overview_en.mp3` · [source](../../src/content/multilingualContentStore.js#L341)

```text
Eighty years after inception, the site reaches a 96% old-growth climax canopy storing over 9,400 tonnes of CO₂ and filtering 84 million litres of clean water every year.
```

**FR** · `chronicle_chapter-2055-overview_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1115)

```text
Quatre-vingts ans après le début, le site atteint 96 % de canopée ancienne, séquestrant plus de 9 400 tonnes de CO₂ et filtrant 84 millions de litres d'eau pure chaque année.
```

### On the land / Sur le terrain

Shared ID `section:chronicle:chapter-2055-land`.

**EN** · `chronicle_chapter-2055-land_en.mp3` · [source](../../src/content/multilingualContentStore.js#L343)

```text
Majestic 80-to-100-year-old Yellow Birches and Red Maples create a self-sustaining cathedral canopy. Sensitive indicator species like the Great Blue Heron nest high in the undisturbed crowns overlooking crystal-clear wetlands.
```

**FR** · `chronicle_chapter-2055-land_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1117)

```text
De majestueux bouleaux jaunes et érables centenaires forment une canopée autonome. Des espèces indicatrices sensibles comme le grand héron nichent au sommet des grands arbres près des milieux humides.
```

### In the community / Dans la communauté

Shared ID `section:chronicle:chapter-2055-people`.

**EN** · `chronicle_chapter-2055-people_en.mp3` · [source](../../src/content/multilingualContentStore.js#L345)

```text
A permanent ecological legacy for St. Margaret's Bay—proving that collective community action can restore nature's balance for generations to come.
```

**FR** · `chronicle_chapter-2055-people_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1119)

```text
Un héritage écologique permanent pour la baie St. Margaret, prouvant que l'action collective permet de rétablir durablement l'équilibre de la nature.
```

## Living Forest Twin introduction

Shared ID `section:forest-twin:intro`.

**EN** · `forest-twin_intro_en.mp3` · [source](../../src/content/multilingualContentStore.js#L227)

```text
Scrub across 80 years of woodland restoration (1995–2075) to watch the Acadian forest regenerate and hear the live wind-synced soundscape.
```

**FR** · `forest-twin_intro_fr.mp3` · [source](../../src/content/multilingualContentStore.js#L1001)

```text
Parcourez 80 ans de restauration forestière (1995–2075) pour observer la régénération de la forêt acadienne et écouter l'ambiance sonore liée au vent.
```
