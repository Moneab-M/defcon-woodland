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

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { usePageText } from "../context/LanguageContext";
import { createForestSoundscape } from "../audio/forestSoundscape";
import { getChronicleSectionId, getSectionAudioId } from "../audio/sectionAudio";
import { MULTILINGUAL_CONTENT_STORE } from "../content/multilingualContentStore";
import {
  CHRONICLE_CHAPTERS, CO2_MAX, QUICK_SELECTION_YEARS, RANGE_END, RANGE_START,
  REFERENCE_YEAR, TIMELINE_MILESTONE_YEARS, getEcologicalMetrics, progressFor,
} from "../content/woodlandModel";
import { NARRATION_AMBIENT_MULTIPLIER, usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import NarrationButton from "./NarrationButton";
import SectionAudioButton from "./SectionAudioButton";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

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
    appearYear: RANGE_START + Math.floor(norm * 72),
    maxHeight: 55 + (i % 5) * 22 + norm * 35,
    layer: i % 3, // 0 = back mist, 1 = mid forest, 2 = foreground
    isBirch: i % 4 === 0,
    phase: norm * Math.PI * 2,
  };
});

// The localized tag keeps the heading and era together without repeating years.
const parseTag = (tag = "") => {
  const [word, era] = tag.split("•").map((part) => part.trim());
  return era ? { word, era } : { word: "", era: word };
};

const titleCase = (s = "") =>
  s
    .toLowerCase()
    .replace(/(^|[\s'’-])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());

const formatCanopy = (value, language) => `${value}${language === "fr" ? "\u00a0" : ""}%`;

/* -------------------------------------------------------------------------- */
/*  Woodland Chronicle — interactive chapter rail + tabbed field journal       */
/* -------------------------------------------------------------------------- */
function WoodlandChronicle({
  chapters,
  activeIdx,
  year,
  telemetry,
  carbonDisplay,
  onJumpToYear,
  twin,
  metrics,
  recordings,
}) {
  const { language, commonText } = usePageText("home");
  const { activeId, playingId, stop, toggleMikmaqSpeech } = usePrerecordedAudio();
  const [tab, setTab] = useState("overview");

  const chapter = chapters[activeIdx];
  const { word: chapterWord, era } = parseTag(chapter.tag);

  const span = chapter.endYear - chapter.startYear + 1;
  const yearInChapter = Math.min(span, Math.max(1, year - chapter.startYear + 1));

  const canopyStart = getEcologicalMetrics(chapter.startYear).canopyPct;
  const canopyEnd = getEcologicalMetrics(chapter.endYear).canopyPct;
  const { canopyPct, co2Tonnes } = telemetry;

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
    const next = chapters[idx];
    if (next) onJumpToYear(next.startYear);
  };

  const handleKeyDown = (e) => {
    const chapterByKey = {
      ArrowRight: Math.min(activeIdx + 1, chapters.length - 1),
      ArrowLeft: Math.max(activeIdx - 1, 0),
      Home: 0,
      End: chapters.length - 1,
    };
    if (!Object.hasOwn(chapterByKey, e.key)) return;
    e.preventDefault();
    const nextIdx = chapterByKey[e.key];
    if (nextIdx !== activeIdx) {
      e.currentTarget.querySelectorAll('[role="tab"]')[nextIdx].focus();
      goTo(nextIdx);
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
              <span data-cy="chapter-progress">{progressText}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-[3px]" role="group" aria-label={twin.timeline?.chapterYears || twin.yearLabel || "Year in chapter"}>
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
              aria-label={twin.timeline?.chapterTopics}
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
            <div className="woodland-surface p-5" data-cy="chronicle-canopy">
              <div className="woodland-copy woodland-ink ">
                {metrics.canopyLabel || "Canopy Coverage"} · {year}
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2 woodland-ink ">
                <span className="text-2xl font-normal tabular-nums woodland-ink ">
                  {formatCanopy(canopyPct, language)}
                </span>
                <span className="woodland-copy tabular-nums woodland-ink">
                  ({formatCanopy(canopyStart, language)}–{formatCanopy(canopyEnd, language)})
                </span>
              </div>
              <div className="mt-3 h-1 w-full bg-black/[0.06] dark:bg-white/[0.08] relative overflow-hidden rounded-full">
                <span
                  className="absolute inset-y-0 left-0 woodland-accent-fill transition-all duration-300"
                  style={{ width: `${canopyPct}%` }}
                />
              </div>
            </div>
            <div className="woodland-surface p-5" data-cy="chronicle-carbon">
              <div className="woodland-copy woodland-ink ">
                {metrics.co2Label || "Carbon Sequestered"} · {year}
              </div>
              <div className="mt-1.5 text-2xl font-normal tabular-nums woodland-ink ">
                {carbonDisplay}
                <span className="ml-1 woodland-copy woodland-ink ">
                  t CO₂
                </span>
              </div>
              <div className="mt-3 h-1 w-full bg-black/[0.06] dark:bg-white/[0.08] rounded-full overflow-hidden">
                <span
                  className="block h-full bg-neutral-950 dark:bg-white transition-all duration-300"
                  style={{ width: `${Math.round((co2Tonnes / CO2_MAX) * 100)}%` }}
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
  const twin = pageText.digitalTwin || MULTILINGUAL_CONTENT_STORE.en.home.digitalTwin;
  const twinHeading = twin.heading || "Time-Travel the St. Margaret's Bay Canopy.";
  const metrics = twin.metrics || {};
  const eras = twin.eras || {};
  const timeline = twin.timeline || {};
  const chapters = CHRONICLE_CHAPTERS.map((bounds, index) => ({
    ...twin.chapters[index],
    ...bounds,
  }));

  const [year, setYear] = useState(REFERENCE_YEAR);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [windSpeed, setWindSpeed] = useState(14);
  const [soundOn, setSoundOn] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const speakingSubtitle = activeId === twinIntroId;
  const subtitleAction = speakingSubtitle ? commonText.tts?.pause : commonText.tts?.readOutLoud;

  useLayoutEffect(() => {
    if (playingId) setIsAutoPlaying(false);
  }, [playingId]);

  useLayoutEffect(() => () => stop(twinIntroId), [stop]);

  const canvasRef = useRef(null);
  const soundscapeRef = useRef(null);
  const calendarLabelId = useId();

  const calendarYear = new Date().getFullYear();
  const calendarYearOnTimeline = calendarYear >= RANGE_START && calendarYear <= RANGE_END;
  const progress = progressFor(year);
  const telemetry = getEcologicalMetrics(year);
  const { co2Tonnes, canopyPct, waterMillions, activeSpeciesCount } = telemetry;
  const locale = language === "fr" ? "fr-CA" : language === "en" ? "en-CA" : undefined;
  const carbonDisplay = co2Tonnes.toLocaleString(locale);
  const waterDisplay = locale
    ? waterMillions.toLocaleString(locale, { minimumFractionDigits: 1 })
    : waterMillions.toFixed(1);

  const activeIdx = chapters.findIndex(({ startYear, endYear }) => year >= startYear && year <= endYear);
  const activeChapter = chapters[activeIdx];
  const eraLabel = (year === REFERENCE_YEAR && eras.reference) ||
    eras[activeChapter.eraKey] || titleCase(parseTag(activeChapter.tag).era);

  // Auto-Play 80-Year Timeline Journey
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setYear((prev) => Math.min(RANGE_END, prev + 1));
    }, 260);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  useLayoutEffect(() => {
    if (year === RANGE_END) setIsAutoPlaying(false);
  }, [year]);

  const handleToggleAutoPlay = () => {
    if (!isAutoPlaying) {
      if (activeId === twinIntroId || activeId === chronicleIntroId || activeId?.startsWith(chapterAudioPrefix)) {
        stop(activeId);
      }
      if (year === RANGE_END) setYear(RANGE_START);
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
    const startTime = performance.now();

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

      if (!reducedMotion) animId = requestAnimationFrame(render);
    };

    if (reducedMotion) render(startTime);
    else animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [year, progress, windSpeed, reducedMotion]);

  return (
    <section
      className="woodland-page woodland-content py-20 px-6 border-t border-black/10 dark:border-white/10"
      data-cy="living-forest-twin"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Top Header + Audio, Auto-Play & Wind Controls */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="min-w-0 xl:flex-1">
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
            {language !== "mic" && (
              <p className="mt-3 max-w-2xl woodland-copy woodland-ink woodland-line" data-cy="woodland-model-note">
                {timeline.modelNote}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 min-w-0 max-w-full xl:flex-1">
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
                {activeChapter.title}
              </span>
            </div>
            <div className="woodland-copy woodland-ink mt-0.5">
              {year} • {eraLabel}
            </div>
          </div>

          {/* Interactive Timeline Scrubber Bar at Bottom of Canvas */}
          <div className="woodland-surface border-t woodland-status p-5 sm:p-6">
            {calendarYearOnTimeline && (
              <p className="mb-2 flex flex-wrap items-center gap-2 woodland-copy woodland-ink" id={calendarLabelId}>
                <span aria-hidden="true" className="size-2 shrink-0 rotate-45 woodland-accent-fill" />
                {timeline.calendarYear || "Today"} · {calendarYear}
              </p>
            )}
            <div className="woodland-twin-slider">
              <div aria-hidden="true" className="woodland-twin-slider-marks relative h-8 woodland-ink">
                {TIMELINE_MILESTONE_YEARS.map((milestoneYear) => (
                  <span
                    key={milestoneYear}
                    data-milestone-year={milestoneYear}
                    className="absolute bottom-0 h-2 w-px -translate-x-1/2 bg-current"
                    style={{ left: `${progressFor(milestoneYear) * 100}%` }}
                  >
                    <span
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 tabular-nums ${
                        milestoneYear === RANGE_START || milestoneYear === RANGE_END ? "" : "hidden sm:block"
                      }`}
                    >
                      {milestoneYear}
                    </span>
                  </span>
                ))}
                {calendarYearOnTimeline && (
                  <span
                    data-calendar-year={calendarYear}
                    className="absolute bottom-0 size-2 -translate-x-1/2 rotate-45 woodland-accent-fill"
                    style={{ left: `${progressFor(calendarYear) * 100}%` }}
                  />
                )}
              </div>
              <input
                data-cy="simulation-year"
                type="range"
                min={RANGE_START}
                max={RANGE_END}
                step={1}
                value={year}
                onChange={(e) => jumpToYear(Number(e.target.value))}
                aria-label={twin.yearLabel || "Simulation Year"}
                aria-describedby={calendarYearOnTimeline ? calendarLabelId : undefined}
                className="woodland-twin-range block h-11 w-full cursor-pointer"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={timeline.quickSelection || twin.yearLabel}>
                {QUICK_SELECTION_YEARS.map(
                  (presetYear) => (
                    <button
                      key={presetYear}
                      type="button"
                      onClick={() => jumpToYear(presetYear)}
                      aria-pressed={year === presetYear}
                      className={`min-h-[44px] px-3 py-1 rounded-full woodland-copy transition ${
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
                {chapters.map(({ startYear, speciesName }) => {
                  const unlocked = year >= startYear;
                  return (
                    <span
                      key={startYear}
                      data-species-year={startYear}
                      data-introduced={unlocked}
                      className={`px-2.5 py-1 rounded-full woodland-copy border transition ${
                        unlocked
                          ? "woodland-selected"
                          : "woodland-action line-through"
                      }`}
                    >
                      {unlocked ? "🐾 " : ""}
                      {speciesName}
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
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1" data-cy="model-carbon">
              {carbonDisplay} t CO₂
            </div>
          </div>
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.canopyLabel || "Canopy Coverage"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1" data-cy="model-canopy">
              {formatCanopy(canopyPct, language)}
            </div>
          </div>
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.waterLabel || "Groundwater Filtered / Yr"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1" data-cy="model-water">
              {(timeline.waterUnit || "{value}M L").replace("{value}", waterDisplay)}
            </div>
          </div>
          <div className="woodland-surface border border-black/10 dark:border-white/10 p-5 rounded-2xl">
            <div className="woodland-copy woodland-ink ">
              {metrics.speciesLabel || "Returning Wildlife"}
            </div>
            <div className="text-2xl sm:text-3xl font-normal woodland-ink mt-1" data-cy="model-species">
              {activeSpeciesCount}
            </div>
          </div>
        </div>

        {/* Woodland Chronicle — what is happening in each year */}
        <WoodlandChronicle
          chapters={chapters}
          activeIdx={activeIdx}
          year={year}
          telemetry={telemetry}
          carbonDisplay={carbonDisplay}
          onJumpToYear={jumpToYear}
          twin={twin}
          metrics={metrics}
          recordings={sectionRecordings}
        />
      </div>
    </section>
  );
}
