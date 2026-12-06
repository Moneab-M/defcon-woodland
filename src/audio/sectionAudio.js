import { CHAPTER_START_YEARS, CHRONICLE_CHAPTERS } from "../content/woodlandModel";

export const SECTION_AUDIO_FOLDER = "/audio/sections";

const CHRONICLE_PASSAGES = ["title", "species", "overview", "land", "people"];

export function getChronicleSectionId(startYear, passage) {
  return `chapter-${startYear}-${passage}`;
}

// These scripts changed with the model alignment. Re-enable each passage only
// after its matching recordings are approved. See docs/woodland-timeline-audit.md.
const CHRONICLE_RECORDINGS_ON_HOLD = new Set([
  getChronicleSectionId(CHAPTER_START_YEARS.early, "overview"),
  getChronicleSectionId(CHAPTER_START_YEARS.livingWoodland, "overview"),
  getChronicleSectionId(CHAPTER_START_YEARS.future, "land"),
  getChronicleSectionId(CHAPTER_START_YEARS.climax, "overview"),
]);

const SECTION_IDS = {
  home: [
    "hero", "conservation", "sustainable", "wildlife",
    "what-we-do", "featured-yellow-birch", "featured-yellow-birch-detail",
  ],
  about: [
    "about", "mission", "vision",
    "spotlight-red-maple", "spotlight-red-maple-detail",
    "spotlight-chickadee", "spotlight-chickadee-detail",
    "spotlight-deer", "spotlight-deer-detail",
    "spotlight-fern", "spotlight-fern-detail",
    "timeline-early", "timeline-growth", "timeline-today",
    "intro", "faq-protect-woodlands", "faq-website-purpose", "faq-read-aloud", "faq-mobile",
  ],
  ecosystem: [
    "intro", "heron", "deer", "coyote", "birch",
    "wetlands", "artifacts", "flora", "fauna", "fungi",
    "heron-detail", "coyote-detail", "flora-detail", "fauna-detail", "fungi-detail",
  ],
  naturalburial: [
    "description", "types", "markers", "locations",
    "modal_types", "modal_markers", "modal_locations",
  ],
  gallery: ["intro"],
  contact: ["intro"],
  "forest-twin": ["intro"],
  chronicle: [
    "intro",
    ...CHRONICLE_CHAPTERS.flatMap(({ startYear }) =>
      CHRONICLE_PASSAGES.map((passage) => getChronicleSectionId(startYear, passage))
    ),
  ],
  map: ["trailhead", "farmhouse", "well", "sittingArea", "yellowBirch"],
};

// Add a language here only when its approved MP3 ships with the site.
// Shape: { pageId: { sectionId: ["en", "fr"] } }.
const PUBLISHED_SECTION_AUDIO = {};

const BILINGUAL = ["en", "fr"];
const LOCAL_SECTION_AUDIO = {
  home: {
    hero: BILINGUAL,
    conservation: BILINGUAL,
    sustainable: BILINGUAL,
    wildlife: BILINGUAL,
    "what-we-do": BILINGUAL,
    "featured-yellow-birch": BILINGUAL,
    "featured-yellow-birch-detail": BILINGUAL,
  },
  about: {
    about: BILINGUAL,
    mission: BILINGUAL,
    vision: BILINGUAL,
    "spotlight-red-maple": BILINGUAL,
    "spotlight-red-maple-detail": BILINGUAL,
    "spotlight-chickadee": BILINGUAL,
    "spotlight-chickadee-detail": BILINGUAL,
    "spotlight-deer": BILINGUAL,
    "spotlight-deer-detail": BILINGUAL,
    "spotlight-fern": BILINGUAL,
    "spotlight-fern-detail": BILINGUAL,
    "timeline-early": BILINGUAL,
    "timeline-growth": BILINGUAL,
    "timeline-today": BILINGUAL,
    intro: BILINGUAL,
    "faq-protect-woodlands": BILINGUAL,
    "faq-website-purpose": BILINGUAL,
    "faq-read-aloud": BILINGUAL,
    "faq-mobile": BILINGUAL,
  },
  ecosystem: {
    intro: BILINGUAL,
    heron: BILINGUAL,
    deer: BILINGUAL,
    coyote: BILINGUAL,
    birch: BILINGUAL,
    wetlands: BILINGUAL,
    artifacts: BILINGUAL,
    flora: BILINGUAL,
    fauna: BILINGUAL,
    fungi: BILINGUAL,
    "heron-detail": BILINGUAL,
    "coyote-detail": BILINGUAL,
    "flora-detail": BILINGUAL,
    "fauna-detail": BILINGUAL,
    "fungi-detail": BILINGUAL,
  },
  naturalburial: {
    description: BILINGUAL,
    types: BILINGUAL,
    markers: BILINGUAL,
    locations: BILINGUAL,
    modal_types: BILINGUAL,
    modal_markers: BILINGUAL,
    modal_locations: BILINGUAL,
  },
  gallery: { intro: BILINGUAL },
  contact: { intro: BILINGUAL },
  map: {
    trailhead: BILINGUAL,
    farmhouse: BILINGUAL,
    well: BILINGUAL,
    sittingArea: BILINGUAL,
    yellowBirch: BILINGUAL,
  },
  "forest-twin": { intro: BILINGUAL },
  chronicle: {
    intro: BILINGUAL,
    ...Object.fromEntries(
      CHRONICLE_CHAPTERS.flatMap(({ startYear }) =>
        CHRONICLE_PASSAGES.map(passage => [
          getChronicleSectionId(startYear, passage),
          BILINGUAL,
        ])
      )
    ),
  },
};

export function getSectionAudioId(pageId, sectionId) {
  return `section:${pageId}:${sectionId}`;
}

/**
 * Return the approved MP3 URL for this exact page, section and language.
 * A null result means unavailable. The player also handles files that fail to load.
 */
export function getSectionAudioSrc(pageId, sectionId, language, recordings = PUBLISHED_SECTION_AUDIO) {
  return getRegisteredSrc(pageId, sectionId, language, recordings, SECTION_AUDIO_FOLDER);
}

// Vite enables this staging path only for the opted-in development server.
export function getLocalSectionAudioSrc(pageId, sectionId, language) {
  if (!__WOODLAND_LOCAL_SECTION_AUDIO__) return null;
  return getRegisteredSrc(pageId, sectionId, language, LOCAL_SECTION_AUDIO, "/local-audio/sections");
}

function getRegisteredSrc(pageId, sectionId, language, recordings, folder) {
  if (language !== "en" && language !== "fr") return null;
  if (pageId === "chronicle" && CHRONICLE_RECORDINGS_ON_HOLD.has(sectionId)) return null;
  if (!Object.hasOwn(SECTION_IDS, pageId) || !SECTION_IDS[pageId].includes(sectionId)) return null;
  if (!Object.hasOwn(recordings, pageId)) return null;
  if (!recordings[pageId][sectionId]?.includes(language)) return null;
  return `${folder}/${pageId}_${sectionId}_${language}.mp3`;
}
