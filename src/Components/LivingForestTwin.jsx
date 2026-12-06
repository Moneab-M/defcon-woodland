/**
 * @file LivingForestTwin.jsx
 * @description Interactive Ecological Digital Twin & 80-Year Canopy Time-Travel Simulator
 * for the St. Margaret's Bay Woodland Conservation Site.
 *
 * Features:
 * 1. Interactive 1995–2075 Reforestation Scrubber + Auto-Play Timeline with animated
 *    multi-layer forest canvas, wind-reactive swaying trees, drifting coastal mist,
 *    and canopy fireflies.
 * 2. Woodland Chronicle: an interactive chapter rail + tabbed field journal explaining
 *    what each year represents from inception (1995) to old-growth climax (2075),
 *    with per-chapter canopy/carbon change.
 * 3. Web Audio API procedural forest wind & birdsong soundscape synthesizer.
 * 4. Fully localized via LanguageContext (English / French / Mi'kmaq [ID 410]).
 * 5. Light / dark theme aware (the simulation canvas itself is always a night scene).
 */

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { usePageText } from "../context/LanguageContext";
import { createForestSoundscape } from "../audio/forestSoundscape";
import { getChronicleSectionId, getSectionAudioId } from "../audio/sectionAudio";
import { NARRATION_AMBIENT_MULTIPLIER, usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import NarrationButton from "./NarrationButton";
import SectionAudioButton from "./SectionAudioButton";

const twinIntroId = getSectionAudioId("forest-twin", "intro");
const chronicleIntroId = getSectionAudioId("chronicle", "intro");
const chapterAudioPrefix = getSectionAudioId("chronicle", "chapter-");

// Deterministic pseudo-random tree positions for the 80-year simulation
const BASE_TREES = Array.from({ length: 46 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const norm = seed / 233280;
  return {
    id: i,
    x: 0.03 + ((i / 45) * 0.94 + (norm - 0.5) * 0.02),
    appearYear: 1995 + Math.floor(norm * 72), // Appears between 1995 and 2067
    maxHeight: 55 + (i % 5) * 22 + norm * 35,
    layer: i % 3, // 0 = back mist, 1 = mid forest, 2 = foreground
    isBirch: i % 4 === 0,
    phase: norm * Math.PI * 2,
  };
});

const DEFAULT_CHAPTERS = [
  {
    startYear: 1995,
    endYear: 2004,
    tag: "CHAPTER 1 • INCEPTION (1995–2004)",
    title: "Post-Disturbance & The Pioneer Awakening",
    keySpecies: "Bracken Fern (Pteridium aquilinum)",
    summary:
      "At the simulation's inception in 1995, the land is recovering from historical timber clearing. With only 18% canopy cover, direct sunlight bakes the exposed soil and rainwater runs off rapidly.",
    ecologicalProcess:
      "Bracken Ferns are the first ecological heroes to colonize the sunny clearings. Their underground rhizomes weave a living net that stops soil erosion, traps moisture, and gathers fallen organic matter—creating the cool, shaded micro-climate that future tree seeds need to germinate.",
    humanConnection:
      "Neighbours around St. Margaret's Bay begin walking the old logging tracks, recognizing that if this coastal land is protected from development, the native Acadian forest can heal itself.",
  },
  {
    startYear: 2005,
    endYear: 2014,
    tag: "CHAPTER 2 • EARLY RECOVERY (2005–2014)",
    title: "The First Shade Canopy & Trail Clean-Ups",
    keySpecies: "Acadian Red Maple (Acer rubrum)",
    summary:
      "Ten years into recovery, hardy young hardwood saplings rise above the fern layer. Canopy cover doubles toward 35%, cooling the forest floor and slowing spring snowmelt.",
    ecologicalProcess:
      "Fast-growing Red Maples form the woodland's first true shade canopy. Every autumn, their vibrant red leaves carpet the ground, decomposing into rich forest humus that feeds earthworms, beetles, and beneficial soil microbes.",
    humanConnection:
      "Matches our site's Early 2000s history: local residents organize informal clean-ups, remove old waste from streams, and clear walking paths past the historic farmhouse foundation and stone well.",
  },
  {
    startYear: 2015,
    endYear: 2021,
    tag: "CHAPTER 3 • STEWARDSHIP FORMATION (2015–2021)",
    title: "Coastal Yellow Birch & Underground Fungal Networks",
    keySpecies: "Coastal Yellow Birch (Betula alleghaniensis)",
    summary:
      "With moist, shaded soil now established, the flagship tree of St. Margaret's Bay—the Coastal Yellow Birch—takes root across the rewilding zone.",
    ecologicalProcess:
      "Yellow Birch seedlings sprout on mossy nurse logs. Beneath your feet, mycorrhizal fungi link the roots of birches, maples, and firs into an underground network that shares water and nutrients, causing carbon sequestration to accelerate rapidly.",
    humanConnection:
      "Matches our 2010s milestone: formal volunteer stewardship groups form to plant native saplings, protect wetland buffers, and host outdoor nature education for local families.",
  },
  {
    startYear: 2022,
    endYear: 2034,
    tag: "CHAPTER 4 • TODAY'S LIVING WOODLAND (2022–2034)",
    title: "4,200+ Trees Protected & Returning Songbirds",
    keySpecies: "Black-Capped Chickadee (Poecile atricapillus)",
    summary:
      "In our current era (2026), the woodland reaches 64% canopy coverage with over 4,200 trees planted and protected across 75+ restored hectares.",
    ecologicalProcess:
      "A multi-layered mixed forest now thrives. Black-Capped Chickadees and songbirds excavate nests in maturing birches, keeping leaf-eating caterpillars in check and dispersing berry seeds throughout the sanctuary.",
    humanConnection:
      "Visitors explore the Labyrinth trail, listen to GPS Talking Trees on the interactive site map, embrace eco-friendly natural burial remembrance, and join weekend stewardship days.",
  },
  {
    startYear: 2035,
    endYear: 2054,
    tag: "CHAPTER 5 • WILDLIFE CORRIDOR (2035–2054)",
    title: "Deep Forest Shelter & Connected Habitats",
    keySpecies: "White-Tailed Deer (Odocoileus virginianus)",
    summary:
      "By mid-century, saplings planted in the 2020s stand 18 metres tall. The rewilding polygon merges seamlessly into the surrounding St. Margaret's Bay watershed.",
    ecologicalProcess:
      "Dense evergreen stands of Balsam Fir and spruce interlock with Yellow Birch to form winter thermal shelter ('deer yards'). White-Tailed Deer, red foxes, and eastern coyotes travel safely through the connected corridor while deep roots filter over 50 million litres of groundwater annually.",
    humanConnection:
      "The seedlings planted by today's students and volunteers now form a towering living monument, teaching a new generation how patient conservation transforms a landscape.",
  },
  {
    startYear: 2055,
    endYear: 2075,
    tag: "CHAPTER 6 • CLIMAX SANCTUARY (2055–2075)",
    title: "Old-Growth Acadian Forest & Wetland Harmony",
    keySpecies: "Great Blue Heron (Ardea herodias)",
    summary:
      "Eighty years after inception, the site reaches a 96% old-growth climax canopy storing over 9,400 tonnes of CO₂ and filtering 84 million litres of clean water every year.",
    ecologicalProcess:
      "Majestic 80-to-100-year-old Yellow Birches and Red Maples create a self-sustaining cathedral canopy. Sensitive indicator species like the Great Blue Heron nest high in the undisturbed crowns overlooking crystal-clear wetlands.",
    humanConnection:
      "A permanent ecological legacy for St. Margaret's Bay—proving that collective community action can restore nature's balance for generations to come.",
  },
];

// Ecological telemetry model (shared by the live metrics and the chronicle snapshots)
const RANGE_START = 1995;
const RANGE_END = 2075;
const progressFor = (y) =>
  Math.max(0, Math.min(1, (y - RANGE_START) / (RANGE_END - RANGE_START)));
const canopyFor = (y) => Math.round(18 + Math.pow(progressFor(y), 0.85) * 78);
const co2For = (y) => Math.round(120 + Math.pow(progressFor(y), 1.55) * 9280);

// "CHAPTER 4 • TODAY'S LIVING WOODLAND (2022–2034)" -> { word: "CHAPTER", era: "TODAY'S LIVING WOODLAND" }
const parseTag = (tag = "") => {
  const [left, right] = tag.split("•");
  if (!right) return { word: "", era: tag.replace(/\(.*?\)/g, "").trim() };
  return {
    word: left.replace(/\d+/g, "").trim(),
    era: right.replace(/\(.*?\)/g, "").trim(),
  };
};

const titleCase = (s = "") =>
  s
    .toLowerCase()
    .replace(/(^|[\s'’-])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());

/* -------------------------------------------------------------------------- */
/*  Woodland Chronicle — interactive chapter rail + tabbed field journal       */
/* -------------------------------------------------------------------------- */
function WoodlandChronicle({
  chapters,
  year,
  onJumpToYear,
  twin,
  metrics,
  recordings,
}) {
  const { language, commonText } = usePageText("home");
  const { activeId, playingId, stop, toggleMikmaqSpeech } = usePrerecordedAudio();
  const [tab, setTab] = useState("overview");

  const activeIdx = Math.max(
    0,
    chapters.findIndex((c) => year >= c.startYear && year <= c.endYear)
  );
  const chapter = chapters[activeIdx] || chapters[chapters.length - 1];
  const { word: chapterWord, era } = parseTag(chapter.tag);

  const span = chapter.endYear - chapter.startYear + 1;
  const yearInChapter = Math.min(span, Math.max(1, year - chapter.startYear + 1));

  const canopyStart = canopyFor(chapter.startYear);
  const canopyEnd = canopyFor(chapter.endYear);
  const canopyNow = canopyFor(year);
  const co2Now = co2For(year);

  const tabs = [
    {
      id: "overview",
      label: twin.overviewLabel || "At a glance",
      text: chapter.summary,
    },
    {
      id: "land",
      label: twin.whatHappeningLabel || "On the land",
      text: chapter.ecologicalProcess,
    },
    {
      id: "people",
      label: twin.humanConnectionLabel || "In the community",
      text: chapter.humanConnection,
    },
  ];
  const activeTab = tabs.find((t) => t.id === tab) || tabs[0];
  const subsectionId = getChronicleSectionId(chapter.startYear, activeTab.id);
  const subsectionAudioId = getSectionAudioId("chronicle", subsectionId);
  const legacyPlaying = activeId === subsectionAudioId;
  const legacyAction = legacyPlaying ? commonText.tts?.pause : commonText.tts?.readOutLoud;

  useLayoutEffect(() => () => stop(subsectionAudioId), [subsectionAudioId, stop]);

  const narration = (sectionId, sectionTitle, testId) => (
    <SectionAudioButton
      pageId="chronicle"
      sectionId={sectionId}
      sectionTitle={sectionTitle}
      recordings={recordings}
      tone={playingId === getSectionAudioId("chronicle", sectionId) ? "forest" : "neutral"}
      noticeClassName="woodland-copy woodland-line woodland-ink "
      testId={testId}
    />
  );

  const goTo = (idx) => {
    const next = chapters[Math.max(0, Math.min(chapters.length - 1, idx))];
    if (next) onJumpToYear(next.startYear);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIdx + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIdx - 1);
    }
  };

  const progressText = (twin.chapterProgress || "Year {n} of {total}")
    .replace("{n}", yearInChapter)
    .replace("{total}", span);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className="rounded-3xl border border-black/10 dark:border-white/10 woodland-surface overflow-hidden"
      data-cy="year-chronicle-spotlight"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-6 sm:px-10 pt-8 sm:pt-10">
        <div>
          <p className="woodland-copy uppercase tracking-[0.22em] woodland-ink ">
            {twin.chronicleBadge || "THE WOODLAND CHRONICLE"}
          </p>
          <h3 className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight woodland-ink ">
            {twin.chronicleSectionTitle || "Eighty years, six chapters."}
          </h3>
        </div>
        <div className="max-w-sm sm:text-right">
          <p className="woodland-copy woodland-ink ">
            {twin.chronicleSectionSubtitle ||
              "Pick a chapter, or drag the timeline above — the story follows the forest."}
          </p>
          {language !== "mic" && narration("intro", twin.chronicleSectionTitle)}
        </div>
      </div>

      {/* Chapter rail (proportional to each chapter's length) */}
      <div
        role="tablist"
        aria-label={twin.chronicleBadge || "Woodland chronicle chapters"}
        onKeyDown={handleKeyDown}
        className="mt-8 px-6 sm:px-10 flex flex-wrap gap-2"
      >
        {chapters.map((ch, idx) => {
          const chSpan = ch.endYear - ch.startYear + 1;
          const isActive = idx === activeIdx;
          const isPast = idx < activeIdx;
          const fill = isPast
            ? 100
            : isActive
            ? Math.round((yearInChapter / chSpan) * 100)
            : 0;
          return (
            <button
              key={ch.startYear}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => goTo(idx)}
              title={ch.title}
              style={{ flexGrow: chSpan, flexBasis: "5rem" }}
              className="group min-w-0 min-h-[44px] text-left pt-1 pb-3 focus:outline-none"
            >
              <span className="block h-[3px] w-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <span
                  className="block h-full woodland-accent-fill transition-[width] duration-500 ease-out"
                  style={{ width: `${fill}%` }}
                />
              </span>
              <span className="mt-3 flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 shrink-0 transition ${
                    isActive
                      ? "bg-neutral-950 dark:bg-white"
                      : "bg-black/25 dark:bg-white/25 group-hover:bg-black/50 dark:group-hover:bg-white/50"
                  }`}
                />
                <span
                  className={`woodland-copy tabular-nums transition ${
                    isActive
                      ? "woodland-ink font-normal underline underline-offset-4"
                      : "woodland-ink "
                  }`}
                >
                  {ch.startYear}
                </span>
              </span>
              <span
                className={`mt-1 hidden lg:block woodland-copy transition ${
                  isActive
                    ? "woodland-ink "
                    : "woodland-ink "
                }`}
              >
                {titleCase(parseTag(ch.tag).era)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Field journal body */}
      <div className="border-t border-black/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12">
        {/* Left: chapter identity */}
        <div
          key={`id-${activeIdx}`}
          className="chronicle-in lg:col-span-5 p-6 sm:p-10 lg:border-r border-black/10 dark:border-white/10 flex flex-col"
        >
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden="true"
              className="text-7xl sm:text-8xl font-normal leading-none tracking-tighter text-black/[0.07] dark:text-white/[0.07] select-none"
            >
              {pad(activeIdx + 1)}
            </span>
            <span className="mt-2 woodland-copy tabular-nums woodland-ink whitespace-nowrap">
              {chapter.startYear} — {chapter.endYear}
            </span>
          </div>

          <p className="mt-4 woodland-copy uppercase tracking-[0.2em] woodland-ink ">
            {chapterWord ? `${titleCase(chapterWord)} ${activeIdx + 1} · ` : ""}
            {titleCase(era)}
          </p>
          <h4 className="mt-2 text-2xl sm:text-[28px] font-normal woodland-line tracking-tight woodland-ink ">
            {chapter.title}
          </h4>
          {language !== "mic" && narration(getChronicleSectionId(chapter.startYear, "title"), chapter.title)}

          <div className="mt-5 flex flex-wrap items-center gap-3 woodland-copy">
            <span className="w-1.5 h-1.5 bg-neutral-950 dark:bg-white shrink-0" />
            <span className="woodland-ink ">
              {twin.keySpeciesLabel || "Key species"}
            </span>
            <span className="woodland-ink min-w-0">
              {chapter.keySpecies}
            </span>
          </div>

          {language !== "mic" && narration(getChronicleSectionId(chapter.startYear, "species"), twin.keySpeciesLabel)}

          {/* Position inside the chapter */}
          <div className="mt-8">
            <div className="flex items-center justify-between woodland-copy woodland-ink ">
              <span className="tabular-nums woodland-ink woodland-copy">
                {year}
              </span>
              <span>{progressText}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-[3px]" role="group" aria-label={twin.yearLabel || "Year in chapter"}>
              {Array.from({ length: span }, (_, i) => {
                const tickYear = chapter.startYear + i;
                const isExact = i === yearInChapter - 1;
                const isPastOrPresent = i < yearInChapter;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onJumpToYear(tickYear)}
                    aria-label={String(tickYear)}
                    aria-current={isExact ? "true" : undefined}
                    title={String(tickYear)}
                    className={`min-h-[44px] min-w-[44px] flex-1 rounded-[2px] transition-all ${
                      isExact
                        ? "woodland-selected ring-1 ring-neutral-950/30 dark:ring-white/60 scale-y-110"
                        : isPastOrPresent
                        ? "woodland-accent-fill opacity-70"
                        : "bg-black/[0.06] dark:bg-white/[0.06] hover:bg-black/15 dark:hover:bg-white/15"
                    }`}
                  />
                );
              })}
            </div>
            <div className="mt-1.5 flex items-center justify-between woodland-copy tabular-nums woodland-ink ">
              <span>{chapter.startYear}</span>
              <span>{chapter.endYear}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-auto pt-8 flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label={twin.prevChapter || "Previous chapter"}
              className="woodland-action w-11 h-11 rounded-full border border-black/15 dark:border-white/20 woodland-ink flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition"
            >
              <FaArrowLeft className="woodland-copy" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              disabled={activeIdx === chapters.length - 1}
              aria-label={twin.nextChapter || "Next chapter"}
              className="woodland-action w-11 h-11 rounded-full border border-black/15 dark:border-white/20 woodland-ink flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition"
            >
              <FaArrowRight className="woodland-copy" />
            </button>
          </div>
        </div>

        {/* Right: tabbed narrative + change snapshot */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              className="flex flex-wrap items-center gap-1 bg-black/[0.03] dark:bg-white/[0.05] p-1 rounded-xl border border-black/5 dark:border-white/10 max-w-full overflow-x-auto"
            >
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => {
                    if (tab !== t.id && activeId?.startsWith(chapterAudioPrefix)) stop(activeId);
                    setTab(t.id);
                  }}
                  className={`woodland-action px-3.5 sm:px-4 py-1.5 rounded-full woodland-copy transition ${
                    tab === t.id
                      ? "woodland-selected shadow-sm"
                      : "woodland-ink "
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {language === "mic" ? (
              <NarrationButton
                label={`${legacyAction}: ${chapter.title} · ${activeTab.label}`}
                playing={legacyPlaying}
                tone={legacyPlaying ? "forest" : "neutral"}
                aria-pressed={legacyPlaying}
                data-cy="chronicle-listen-btn"
                onClick={() => toggleMikmaqSpeech(subsectionAudioId, `${chapter.title}. ${activeTab.text}`)}
              />
            ) : narration(subsectionId, `${chapter.title} · ${activeTab.label}`, "chronicle-listen-btn")}
          </div>

          <p
            key={`${activeIdx}-${activeTab.id}`}
            role="tabpanel"
            className="chronicle-in mt-7 text-lg sm:text-xl font-normal woodland-line woodland-ink min-h-[9rem]"
          >
            {activeTab.text}
          </p>

          {/* Snapshot for the currently selected year within this chapter */}
          <div className="mt-auto pt-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden">
            <div className="woodland-surface p-5">
              <div className="woodland-copy woodland-ink ">
                {metrics.canopyLabel || "Canopy Coverage"} · {year}
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2 woodland-ink ">
                <span className="text-2xl font-normal tabular-nums woodland-ink ">
                  {canopyNow}%
                </span>
                <span className="woodland-copy tabular-nums woodland-ink">
                  ({canopyStart}%–{canopyEnd}%)
                </span>
              </div>
              <div className="mt-3 h-1 w-full bg-black/[0.06] dark:bg-white/[0.08] relative overflow-hidden rounded-full">
                <span
                  className="absolute inset-y-0 left-0 woodland-accent-fill transition-all duration-300"
                  style={{ width: `${canopyNow}%` }}
                />
              </div>
            </div>
            <div className="woodland-surface p-5">
              <div className="woodland-copy woodland-ink ">
                {metrics.co2Label || "Carbon Sequestered"} · {year}
              </div>
              <div className="mt-1.5 text-2xl font-normal tabular-nums woodland-ink ">
                {co2Now.toLocaleString()}
                <span className="ml-1 woodland-copy woodland-ink ">
                  t CO₂
                </span>
              </div>
              <div className="mt-3 h-1 w-full bg-black/[0.06] dark:bg-white/[0.08] rounded-full overflow-hidden">
                <span
                  className="block h-full bg-neutral-950 dark:bg-white transition-all duration-300"
                  style={{ width: `${Math.round((co2Now / 9400) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LivingForestTwin({ sectionRecordings }) {
  const { pageText, commonText, language } = usePageText("home");
  const { activeId, playingId, stop, toggleMikmaqSpeech } = usePrerecordedAudio();
  const ambientMultiplier = playingId ? NARRATION_AMBIENT_MULTIPLIER : 1;
  const twin = pageText.digitalTwin || {};
  const twinHeading = twin.heading || "Time-Travel the St. Margaret's Bay Canopy.";
  const metrics = twin.metrics || {};
  const eras = twin.eras || {};
  const chapters =
    Array.isArray(twin.chapters) && twin.chapters.length > 0
      ? twin.chapters
      : DEFAULT_CHAPTERS;

  const [year, setYear] = useState(2026);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [windSpeed, setWindSpeed] = useState(14);
  const [soundOn, setSoundOn] = useState(false);
  const speakingSubtitle = activeId === twinIntroId;
  const subtitleAction = speakingSubtitle ? commonText.tts?.pause : commonText.tts?.readOutLoud;

  useLayoutEffect(() => {
    if (playingId) setIsAutoPlaying(false);
  }, [playingId]);

  useLayoutEffect(() => () => stop(twinIntroId), [stop]);

  const canvasRef = useRef(null);
  const soundscapeRef = useRef(null);

  // Progress ratio 0 (1995) -> 1 (2075)
  const progress = progressFor(year);

  // Ecological telemetry calculations
  const co2Tonnes = co2For(year);
  const canopyPct = canopyFor(year);
  const waterMillions = (4.2 + Math.pow(progress, 1.35) * 79.8).toFixed(1);
  const activeSpeciesCount = Math.round(6 + progress * 36);

  // Determine the active narrative chapter for the current year
  const activeChapter =
    chapters.find((c) => year >= c.startYear && year <= c.endYear) ||
    chapters[chapters.length - 1];

  const stripEraYear = (label = "") => label.replace(/^\d{4}\s*•\s*/, "").trim();

  const rawEraLabel =
    year < 2005
      ? eras.past || "Post-Clearcut Recovery"
      : year < 2015
      ? eras.early || "Community Trail Care"
      : year < 2022
      ? eras.stewardship || titleCase(parseTag(activeChapter?.tag).era) || "Stewardship Formation"
      : year <= 2034
      ? year === 2026
        ? eras.today || "Active Stewardship Today"
        : eras.livingWoodland || titleCase(parseTag(activeChapter?.tag).era) || "Today's Living Woodland"
      : year < 2055
      ? eras.future || "Thriving Mixed Canopy"
      : eras.climax || "Old-Growth Acadian Sanctuary";

  const eraDescription = `${year} • ${stripEraYear(rawEraLabel)}`;

  // Auto-Play 80-Year Timeline Journey
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setYear((prev) => {
        if (prev >= 2075) {
          setIsAutoPlaying(false);
          return 2075;
        }
        return prev + 1;
      });
    }, 260);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleToggleAutoPlay = () => {
    if (!isAutoPlaying) {
      if (activeId === twinIntroId || activeId === chronicleIntroId || activeId?.startsWith(chapterAudioPrefix)) {
        stop(activeId);
      }
      if (year >= 2075) setYear(1995);
    }
    setIsAutoPlaying((prev) => !prev);
  };

  const jumpToYear = (y) => {
    if (y !== year && activeId?.startsWith(chapterAudioPrefix)) stop(activeId);
    setIsAutoPlaying(false);
    setYear(y);
  };

  // Fetch real St. Margaret's Bay wind speed to drive the simulation
  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=44.6255&longitude=-63.9222&current=wind_speed_10m"
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.current?.wind_speed_10m) {
          setWindSpeed(Math.round(json.current.wind_speed_10m));
        }
      })
      .catch(() => {});
  }, []);

  const toggleForestSound = () => {
    if (soundscapeRef.current) {
      soundscapeRef.current.close();
      soundscapeRef.current = null;
      setSoundOn(false);
      return;
    }

    try {
      const soundscape = createForestSoundscape(280 + windSpeed * 12, ambientMultiplier);
      soundscapeRef.current = soundscape;
      setSoundOn(true);
      soundscape.ready.catch(() => {
        if (soundscapeRef.current !== soundscape) return;
        soundscape.close();
        soundscapeRef.current = null;
        setSoundOn(false);
      });
    } catch {
      // Some browsers block Web Audio.
    }
  };

  useLayoutEffect(() => {
    if (soundscapeRef.current) soundscapeRef.current.output.gain.value = ambientMultiplier;
  }, [ambientMultiplier]);

  useEffect(() => {
    const soundscape = soundscapeRef.current;
    soundscape?.filter.frequency.setTargetAtTime(
      260 + windSpeed * 14 + progress * 120,
      soundscape.context.currentTime,
      0.2
    );
  }, [windSpeed, progress]);

  useLayoutEffect(() => () => {
    soundscapeRef.current?.close();
    soundscapeRef.current = null;
  }, []);

  // Animated HTML5 Canvas Digital Twin Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.getContext !== "function") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let startTime = performance.now();

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i / 34) * 900,
      y: 40 + (i % 7) * 32,
      r: 1.2 + (i % 3) * 0.9,
      speed: 0.25 + (i % 5) * 0.12,
      phase: i * 0.7,
    }));

    const drawTree = (x, baseY, height, layer, isBirch, isGolden, sway) => {
      if (height <= 4) return;
      ctx.save();
      ctx.translate(x, baseY);

      ctx.strokeStyle = isGolden
        ? "#EADFA8"
        : isBirch
        ? "#d6d3c4"
        : layer === 0
        ? "#26313A"
        : "#3E5566";
      ctx.lineWidth = Math.max(2, height * 0.045);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sway * 0.3, -height * 0.35);
      ctx.stroke();

      const crownColors = isGolden
        ? ["rgba(201, 162, 39, 0.92)", "rgba(185, 119, 46, 0.85)"]
        : isBirch
        ? [
            layer === 2 ? "#5F7A8A" : "#3E5566",
            layer === 2 ? "#758B99" : "#465C6B",
          ]
        : layer === 0
        ? ["#202B33", "#293843"]
        : layer === 1
        ? ["#304450", "#3E5566"]
        : ["#5F7A8A", "#526C7A"];

      for (let tier = 0; tier < 3; tier++) {
        const tierRatio = tier / 3;
        const tierY = -height * (0.25 + tierRatio * 0.52);
        const tierH = height * (0.45 - tierRatio * 0.08);
        const tierW = height * (0.38 - tierRatio * 0.08);
        const tierSway = sway * (0.4 + tierRatio * 0.6);

        ctx.fillStyle = crownColors[tier % crownColors.length];
        ctx.beginPath();
        ctx.moveTo(tierSway, tierY - tierH);
        ctx.lineTo(tierSway - tierW, tierY);
        ctx.lineTo(tierSway + tierW, tierY);
        ctx.closePath();
        ctx.fill();
      }

      if (isGolden) {
        ctx.shadowColor = "rgba(201, 162, 39, 0.75)";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#EADFA8";
        ctx.beginPath();
        ctx.arc(sway, -height - 6, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = (now) => {
      const t = (now - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, progress > 0.5 ? "#172027" : "#242B30");
      skyGrad.addColorStop(0.55, progress > 0.5 ? "#263741" : "#323B43");
      skyGrad.addColorStop(1, "#171717");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Distant St. Margaret's Bay ridgeline
      ctx.fillStyle = "#222D34";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.72);
      for (let x = 0; x <= w; x += 30) {
        const ridgeY =
          h * 0.66 +
          Math.sin(x * 0.006 + 1.2) * 22 +
          Math.cos(x * 0.015) * 10;
        ctx.lineTo(x, ridgeY);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Pioneer Bracken Fern ground layer (always visible from 1995 onward)
      ctx.fillStyle = "rgba(107, 79, 58, 0.55)";
      for (let fx = 20; fx < w; fx += 28) {
        const fernH = 8 + Math.sin(fx + t * 1.4) * 2;
        ctx.beginPath();
        ctx.arc(fx, h * 0.92, fernH, Math.PI, 0);
        ctx.fill();
      }

      // Draw trees by layer (0 = back, 1 = mid, 2 = front)
      [0, 1, 2].forEach((layer) => {
        const baseY = h * (0.78 + layer * 0.08);

        BASE_TREES.filter((tr) => tr.layer === layer).forEach((tr) => {
          if (year < tr.appearYear) return;
          const age = Math.min(1, (year - tr.appearYear + 8) / 38);
          const currentH = tr.maxHeight * age * (0.65 + progress * 0.45);
          const sway =
            Math.sin(t * (1.1 + windSpeed * 0.05) + tr.phase) *
            (1.5 + windSpeed * 0.18);
          drawTree(
            tr.x * w,
            baseY,
            currentH,
            layer,
            tr.isBirch,
            false,
            sway
          );
        });

        const mistGrad = ctx.createLinearGradient(0, baseY - 45, 0, baseY + 15);
        mistGrad.addColorStop(0, "rgba(236, 244, 239, 0)");
        mistGrad.addColorStop(
          0.5,
          `rgba(210, 230, 220, ${0.04 + progress * 0.06})`
        );
        mistGrad.addColorStop(1, "rgba(10, 12, 11, 0)");
        ctx.fillStyle = mistGrad;
        ctx.fillRect(0, baseY - 45, w, 60);
      });

      const activeParticles = Math.floor(8 + progress * 26);
      for (let i = 0; i < activeParticles; i++) {
        const p = particles[i];
        const px =
          (p.x + t * p.speed * (12 + windSpeed * 0.9)) % (w + 20) - 10;
        const py = p.y + Math.sin(t * 1.5 + p.phase) * 12;
        const alpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 1.8 + p.phase));
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(234, 223, 168, ${alpha})`
            : `rgba(201, 183, 156, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#171717";
      ctx.fillRect(0, h * 0.92, w, h * 0.08);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [year, progress, windSpeed]);

  const speciesList = twin.speciesList || [
    { year: 1995, name: "Bracken Fern" },
    { year: 2005, name: "Red Maple" },
    { year: 2015, name: "Coastal Yellow Birch" },
    { year: 2022, name: "Black-Capped Chickadee" },
    { year: 2035, name: "White-Tailed Deer" },
    { year: 2055, name: "Great Blue Heron" },
  ];

  return (
    <section
      className="woodland-page woodland-content py-20 px-6 border-t border-black/10 dark:border-white/10"
      data-cy="living-forest-twin"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Top Header + Audio, Auto-Play & Wind Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="woodland-copy uppercase tracking-[0.22em] woodland-ink mb-2">
              {twin.badge || "INTERACTIVE ECOLOGICAL DIGITAL TWIN"}
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-tight woodland-ink woodland-line">
              {twinHeading}
            </h2>
            <div className="mt-3 flex flex-col-reverse sm:flex-row sm:items-start gap-2.5 max-w-2xl">
              {language === "mic" ? (
                <NarrationButton
                  label={`${subtitleAction}: ${twinHeading}`}
                  playing={speakingSubtitle}
                  tone={speakingSubtitle ? "forest" : "neutral"}
                  aria-pressed={speakingSubtitle}
                  data-cy="twin-subtitle-listen"
                  className="mt-0.5"
                  onClick={() => toggleMikmaqSpeech(twinIntroId, twin.subtitle)}
                />
              ) : (
                <SectionAudioButton
                  pageId="forest-twin"
                  sectionId="intro"
                  sectionTitle={twinHeading}
                  recordings={sectionRecordings}
                  tone={playingId === twinIntroId ? "forest" : "neutral"}
                  testId="twin-subtitle-listen"
                  className="mt-0.5"
                  noticeClassName="woodland-copy woodland-line woodland-ink "
                />
              )}
              <p className="woodland-copy woodland-ink woodland-line">
                {twin.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="rounded-full woodland-surface border border-black/10 dark:border-white/15 px-4 py-2 woodland-copy woodland-ink flex items-center gap-2">
              <span className="w-2 h-2 rounded-full woodland-accent-fill" />
              <span>
                {twin.windLabel || "Bay Wind"}: <strong>{windSpeed} km/h</strong>
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleAutoPlay}
              className={`rounded-full px-5 py-2.5 woodland-copy font-normal transition shadow ${
                isAutoPlaying
                  ? "woodland-selected"
                  : "woodland-action"
              }`}
            >
              {isAutoPlaying
                ? twin.autoPlayStop || "⏸ Pause Timeline"
                : twin.autoPlayStart || "▶ Auto-Play 80-Year Story"}
            </button>

            <button
              type="button"
              onClick={toggleForestSound}
              className={`rounded-full px-5 py-2.5 woodland-copy font-normal transition shadow ${
                soundOn
                  ? "woodland-selected"
                  : "woodland-action"
              }`}
            >
              {soundOn
                ? twin.soundOn || "⏸ Mute Forest Soundscape"
                : twin.soundOff || "🔊 Listen to Live Forest Wind"}
            </button>
          </div>
        </div>

        {/* Live Animated Digital Twin Canvas + Overlay HUD (always a night scene) */}
        <div className="relative rounded-3xl overflow-hidden border border-black/15 dark:border-white/15 woodland-surface shadow-2xl">
          <canvas
            ref={canvasRef}
            width={1100}
            height={360}
            className="w-full h-[280px] sm:h-[360px] block object-cover"
          />

          {/* Top-Left Year Badge Overlay */}
          <div className="woodland-surface border woodland-status rounded-2xl px-4 py-3 m-4">
            <div className="woodland-copy uppercase tracking-widest woodland-ink">
              {twin.yearLabel || "SIMULATION YEAR"}
            </div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-normal woodland-ink tracking-tight">
                {year}
              </span>
              <span className="woodland-copy woodland-ink font-normal">
                {activeChapter?.title || eraDescription}
              </span>
            </div>
            <div className="woodland-copy woodland-ink mt-0.5">
              {eraDescription}
            </div>
          </div>

          {/* Interactive Timeline Scrubber Bar at Bottom of Canvas */}
          <div className="woodland-surface border-t woodland-status p-5 sm:p-6">
            <div className="flex flex-wrap justify-between gap-2 woodland-copy mb-1.5 select-none">
              {[
                { year: 1995, note: "Inception", align: "start" },
                { year: 2005, note: "", align: "center" },
                { year: 2015, note: "", align: "center" },
                { year: 2026, note: "Today", align: "center", isToday: true },
                { year: 2045, note: "", align: "center" },
                { year: 2075, note: "Old-Growth", align: "end" },
              ].map((tick) => {
                const pct =
                  (tick.year - RANGE_START) / (RANGE_END - RANGE_START);
                const thumbPos = `calc(${pct * 100}% + ${(0.5 - pct) * 16}px)`;
                const isSelected = year === tick.year;
                return (
                  <React.Fragment key={tick.year}>
                    <button
                      type="button"
                      onClick={() => jumpToYear(tick.year)}
                      className={`woodland-action rounded-lg px-2 flex flex-col woodland-line transition cursor-pointer ${
                        tick.align === "start"
                          ? "items-start"
                          : tick.align === "end"
                          ? "items-end"
                          : "items-center"
                      } ${
                        isSelected
                          ? "woodland-selected"
                          : tick.isToday
                          ? "woodland-ink font-normal woodland-ink"
                          : "woodland-ink "
                      }`}
                    >
                      <span className="woodland-copy hidden sm:block">
                        {tick.note || "\u00A0"}
                      </span>
                      <span className="tabular-nums whitespace-nowrap">
                        {tick.year}
                      </span>
                    </button>
                    <span
                      aria-hidden="true"
                      style={{ left: thumbPos, transform: "translateX(-50%)" }}
                      className={`hidden ${
                        isSelected
                          ? "bg-white"
                          : tick.isToday
                          ? "woodland-accent-fill"
                          : "bg-white/25"
                      }`}
                    />
                  </React.Fragment>
                );
              })}
            </div>
            <input
              type="range"
              min={1995}
              max={2075}
              step={1}
              value={year}
              onChange={(e) => jumpToYear(Number(e.target.value))}
              aria-label={twin.yearLabel || "Simulation Year"}
              className="w-full woodland-range cursor-pointer h-2 bg-white/15 rounded-lg"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {[1995, 2005, 2015, 2026, 2040, 2060, 2075].map(
                  (presetYear) => (
                    <button
                      key={presetYear}
                      type="button"
                      onClick={() => jumpToYear(presetYear)}
                      className={`px-3 py-1 rounded-full woodland-copy transition ${
                        year === presetYear
                          ? "woodland-selected"
                          : "woodland-action"
                      }`}
                    >
                      {presetYear}
                    </button>
                  )
                )}
              </div>

              {/* Returning Wildlife Species Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {speciesList.map((sp, i) => {
                  const unlocked = year >= sp.year;
                  return (
                    <span
                      key={i}
                      className={`px-2.5 py-1 rounded-full woodland-copy border transition ${
                        unlocked
                          ? "woodland-selected"
                          : "woodland-action line-through"
                      }`}
                    >
                      {unlocked ? "🐾 " : ""}
                      {sp.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Live Ecological Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.co2Label || "Carbon Sequestered"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1">
              {co2Tonnes.toLocaleString()} t CO₂
            </div>
          </div>
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.canopyLabel || "Canopy Coverage"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1">
              {canopyPct}%
            </div>
          </div>
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.waterLabel || "Groundwater Filtered / Yr"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1">
              {waterMillions}M L
            </div>
          </div>
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.speciesLabel || "Returning Wildlife"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1">
              {activeSpeciesCount}
            </div>
          </div>
        </div>

        {/* Woodland Chronicle — what is happening in each year */}
        {activeChapter && (
          <WoodlandChronicle
            chapters={chapters}
            year={year}
            onJumpToYear={jumpToYear}
            twin={twin}
            metrics={metrics}
            recordings={sectionRecordings}
          />
        )}
      </div>
    </section>
  );
}
