# Woodland timeline data and narration audit

The Digital Twin and Woodland Chronicle present an illustrative 1995–2075 scenario. Kerwin still needs to verify site data, historical details and the ecological assumptions. The values below describe what the existing formulas calculate.

## Home and About figures

| Measure | Home impact | About impact | Question for verification |
| --- | --- | --- | --- |
| Trees | 50,000+ native trees protected | 4,200+ trees planted | Confirm the definitions, scope, dates and overlap of these counts. The 2022 Chronicle title says 4,200+ trees **protected**. Its legacy overview described the same count as **planted and protected**. |
| Area | 120+ hectares restored | 75+ hectares restored | Confirm the area, reporting dates and definition of restoration. The legacy 2022 Chronicle overview also used 75+ hectares. |
| People and events | 2,500+ active stewards and 450+ community events | No equivalent figures | Confirm the counts and reporting period. |
| Species | No equivalent figure | 18 species monitored | Confirm the inventory and monitoring period. Returning wildlife in the Digital Twin is a model output. The six Chronicle species mark stages in the scenario. |

The About timeline places informal clean-ups and trail care in the **early 2000s**, volunteer stewardship formation in the **2010s**, and walking, learning and small conservation projects under **Today**. The simulated 2005–2014 and 2015–2021 Chronicle chapters draw on those broad themes and add details about stream clean-ups, the farmhouse and well, planting, and wetland buffers. The 2022–2034 chapter refers to the Labyrinth, GPS Talking Trees, natural burial and stewardship days. Kerwin should confirm the chronology and service details. About provides no dated entry for the Chronicle’s 1995 post-disturbance scenario or its future chapters.

The **18-metre trees** in the 2035 overview and **80-to-100-year-old trees** or **centenarian trees** in the 2055 land passages are narrative assumptions. The telemetry has no tree-height or tree-age metric. The 1995 overview's **18% canopy** agrees with the model. In 2075, **96% canopy** and **84 million litres per year** also agree.

Sources for the comparison are the English and French sections of the [content store](../src/content/multilingualContentStore.js), the [Home](../src/pages/Home.jsx) and [About](../src/pages/About.jsx) renderers, and the [model](../src/content/woodlandModel.js).

## Proposed replacement narration

The following English and French passages display model-aligned text. Their prior recordings are unavailable through the published and opt-in local playback registries pending approval and replacement. The [recording inventory](audio/woodland-chronicle-recording-inventory.md) retains the legacy scripts. Formal French review and pronunciation approval remain pending.

### 2005 overview

The model gives **31% canopy in 2005**. The legacy passage said it doubled toward 35% ten years into the simulation.

**`chronicle_chapter-2005-overview_en.mp3`**

> Ten years into the simulation, hardy young hardwood saplings rise above the fern layer. The model estimates 31% canopy cover in 2005. The growing canopy cools the forest floor and slows spring snowmelt.

**`chronicle_chapter-2005-overview_fr.mp3`**

> Dix ans après le début de la simulation, de jeunes feuillus robustes dépassent les fougères. Le modèle estime la couverture forestière à 31 % en 2005. La canopée grandissante rafraîchit le sol forestier.

### 2022 overview

The model gives **53% canopy in 2026**. The legacy passage said 64% and included tree and area claims that the model does not calculate.

**`chronicle_chapter-2022-overview_en.mp3`**

> In the 2026 simulation, canopy coverage reaches 53%.

**`chronicle_chapter-2022-overview_fr.mp3`**

> Dans la simulation, la couverture forestière atteint 53 % en 2026.

### 2035 land

Annual groundwater filtration is **35.5 million litres in 2035**, **42.0 million litres in 2041**, and first exceeds 50 million litres in **2049**. The legacy passage applied “over 50 million litres” without a year. The replacement uses **52.3 million litres in 2050**, consistent with the chapter's mid-century framing.

**`chronicle_chapter-2035-land_en.mp3`**

> Dense evergreen stands of Balsam Fir and spruce interlock with Yellow Birch to form winter thermal shelter ('deer yards'). White-Tailed Deer, red foxes, and eastern coyotes travel safely through the connected corridor. In 2050, the model estimates that the forest filters 52.3 million litres of groundwater per year.

**`chronicle_chapter-2035-land_fr.mp3`**

> Les sapins baumiers et les bouleaux jaunes forment un abri thermique hivernal. Les cerfs de Virginie, les renards et les coyotes circulent en sécurité. En 2050, le modèle estime que la forêt filtre 52,3 millions de litres d’eau souterraine par an.

### 2055 overview

The model gives **exactly 9,400 tonnes of CO₂ in 2075**. The legacy English and French passages said “over 9,400” and used water purity wording outside the model.

**`chronicle_chapter-2055-overview_en.mp3`**

> In the simulated old-growth woodland in 2075, the model estimates 96% canopy coverage, 9,400 tonnes of CO₂ sequestered, and 84 million litres of groundwater filtered per year.

**`chronicle_chapter-2055-overview_fr.mp3`**

> En 2075, le modèle estime que la forêt ancienne simulée atteint 96 % de couverture forestière, séquestre 9 400 tonnes de CO₂ et filtre 84 millions de litres d’eau souterraine par an.

The Mi’kmaq passages and speech playback retain their existing wording and behavior. Reviewing the overlapping figures in that text requires the existing language review process.
