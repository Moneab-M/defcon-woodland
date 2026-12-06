export const RANGE_START = 1995;
export const RANGE_END = 2075;
export const REFERENCE_YEAR = 2026;
export const MID_CENTURY_YEAR = 2050;

export const CHAPTER_START_YEARS = {
  past: RANGE_START,
  early: 2005,
  stewardship: 2015,
  livingWoodland: 2022,
  future: 2035,
  climax: 2055,
};

const chapterEntries = Object.entries(CHAPTER_START_YEARS);
export const CHRONICLE_CHAPTERS = chapterEntries.map(([eraKey, startYear], index) => ({
  eraKey,
  startYear,
  endYear: index === chapterEntries.length - 1 ? RANGE_END : chapterEntries[index + 1][1] - 1,
}));

export const TIMELINE_MILESTONE_YEARS = [
  ...Object.values(CHAPTER_START_YEARS), 2045, RANGE_END,
].sort((a, b) => a - b);

export const QUICK_SELECTION_YEARS = [
  ...Object.values(CHAPTER_START_YEARS), REFERENCE_YEAR, RANGE_END,
].sort((a, b) => a - b);

export const progressFor = (year) =>
  Math.max(0, Math.min(1, (year - RANGE_START) / (RANGE_END - RANGE_START)));

const CO2_START = 120;
export const CO2_MAX = 9400;

export function getEcologicalMetrics(year) {
  const progress = progressFor(year);
  return {
    canopyPct: Math.round(18 + Math.pow(progress, 0.85) * 78),
    co2Tonnes: Math.round(CO2_START + Math.pow(progress, 1.55) * (CO2_MAX - CO2_START)),
    waterMillions: Number((4.2 + Math.pow(progress, 1.35) * 79.8).toFixed(1)),
    activeSpeciesCount: Math.round(6 + progress * 36),
  };
}
