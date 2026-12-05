/**@author xavier Mcdonald
 * @file Home.jsx
 * @description Main landing page recreated in the "Rooted" woodland theme,
 * featuring localized Page Text via LanguageContext (English / French / Mi'kmaq),
 * hero image rotation, prerecorded section narration, weather widget integration, and featured species modal.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import React, { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { usePageText } from "../context/LanguageContext";
import { useText } from "../i18n/useText";
import DetailDialog from "../Components/DetailDialog";
import DetailTrigger from "../Components/DetailTrigger";
import LivingForestTwin from "../Components/LivingForestTwin";
import SectionAudioButton from "../Components/SectionAudioButton";
import { reviewPhotos } from "../content/reviewPhotos";

import image from "../assets/Light BG Image.jpg"; // Background hero image
import quotePhoto from "../assets/woodland/image1.jpg";
import image2 from "../assets/woodland/image2.jpg";
import image3 from "../assets/woodland/image3.jpg";
import image4 from "../assets/woodland/image4.jpg";

const heroImages = [image2, image3, image4];

// Subtle pine tree outline watermark SVG for the dark "About Us" section (matching theme image)
function PineWatermark() {
  return (
    <svg
      viewBox="0 0 260 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -right-10 bottom-0 w-[340px] sm:w-[440px] h-auto text-black/[0.05] dark:text-white/[0.04]"
    >
      <path
        d="M130 16L55 120H98L38 212H88L25 305H110V348H150V305H235L172 212H222L162 120H205L130 16Z"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// -----------------------------------------------------------------------------
// Weather widget (H4) — Localized via LanguageContext
// -----------------------------------------------------------------------------
function WeatherWidget({ weatherText, imageAlts }) {
  const DEFAULT = {
    lat: 44.6511,
    lon: -63.582,
    isUserLocation: false,
  };

  const [coords, setCoords] = useState(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [errKey, setErrKey] = useState("");
  const [data, setData] = useState(null);

  async function loadWeather(lat, lon) {
    try {
      setLoading(true);
      setErrKey("");
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather unavailable");
      const json = await res.json();
      setData({
        temp: json?.current?.temperature_2m,
        wind: json?.current?.wind_speed_10m,
        tz: json?.timezone ?? "local",
      });
    } catch {
      setErrKey("unavailable");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather(coords.lat, coords.lon);
  }, [coords.lat, coords.lon]);

  const requestLocation = () => {
    if (!("geolocation" in navigator)) {
      setErrKey("geoUnsupported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          isUserLocation: true,
        });
      },
      () => {
        setErrKey("permissionDenied");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const locationLabel = coords.isUserLocation
    ? weatherText?.yourLocationLabel || "Your location"
    : weatherText?.defaultLabel || "Local woodland";

  const errorMessage = errKey ? weatherText?.[errKey] || "" : "";

  return (
    <section className="w-full h-full">
      <div className="h-full rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#151816] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h3 className="text-xl font-medium flex items-center gap-2 text-neutral-900 dark:text-white">
              <FaMapMarkerAlt className="text-emerald-800 dark:text-emerald-400" />
              <span>{weatherText?.title || "Weather"}</span> —{" "}
              <span className="text-neutral-500 dark:text-neutral-300">
                {locationLabel}
              </span>
            </h3>
            <button
              type="button"
              onClick={requestLocation}
              className="text-xs sm:text-sm px-4 py-1.5 rounded-full border border-black/15 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              {weatherText?.useMyLocation || "Use my location"}
            </button>
          </div>

          <div className="mt-6 text-sm text-neutral-600 dark:text-neutral-300">
            {loading && (
              <p>{weatherText?.loading || "Loading current conditions…"}</p>
            )}
            {!loading && errorMessage && <p>{errorMessage}</p>}
            {!loading && !errorMessage && data && (
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-[#f4f6f4] dark:bg-black/30">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {weatherText?.temperature || "Temperature"}
                  </div>
                  <div className="text-xl font-semibold text-neutral-900 dark:text-white mt-1">
                    {Math.round(data.temp)}°C
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#f4f6f4] dark:bg-black/30">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {weatherText?.wind || "Wind"}
                  </div>
                  <div className="text-xl font-semibold text-neutral-900 dark:text-white mt-1">
                    {Math.round(data.wind)} km/h
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#f4f6f4] dark:bg-black/30">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {weatherText?.timezone || "Timezone"}
                  </div>
                  <div className="text-sm font-medium text-neutral-900 dark:text-white mt-1 truncate">
                    {data.tz}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Rotating forest thumbnail strip */}
        <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10 grid grid-cols-3 gap-3">
          {heroImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={imageAlts?.[idx] || ""}
              loading="lazy"
              className="h-20 w-full object-cover rounded-lg border border-black/10 dark:border-white/10"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Home page
// -----------------------------------------------------------------------------
export default function Home({ sectionRecordings }) {
  const { pageText, commonText, language } = usePageText("home");
  const t = useText();
  const [featuredOpener, setFeaturedOpener] = useState(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const welcomePrefix = pageText.welcomePrefix || "Welcome to the";
  const welcomeHighlight = pageText.welcomeHighlight || "Woodland Conservation Site";

  // Rotate hero images every 6 seconds
  useEffect(() => {
    const id = setInterval(
      () => setHeroIndex((prev) => (prev + 1) % heroImages.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  const featuredSpecies = pageText.featuredSpecies || {};
  const featuredName = featuredSpecies.name || "Yellow Birch";
  const hasBatchNarration = language !== "mic";

  const cards = pageText.cards || [];
  const stats = pageText.stats || [];
  const articles = pageText.articles || [];
  const articleImages = [image2, image3, image4];

  return (
    <div
      className="min-h-screen bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100"
      data-cy="home-page"
    >
      {/* ============================ [H3] HERO (Rooted Theme) ============================ */}
      <section
        className="relative w-full min-h-[580px] lg:min-h-[660px] bg-cover bg-center flex flex-col justify-between overflow-hidden -mt-20 pt-28 pb-24"
        style={{ backgroundImage: `url(${image})` }}
      >
        {/* Atmospheric mist gradient: soft white mist at top, forest depth at bottom */}
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.68) 38%, rgba(16,28,22,0.55) 78%, rgba(10,12,11,1) 100%)",
          }}
        />
        {/* Light mode: mist fades into the light "About" section instead of black */}
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.7) 38%, rgba(238,241,238,0.62) 78%, rgba(238,241,238,1) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-10 sm:pt-14 text-center">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-neutral-700 font-medium mb-3">
            {pageText.heroBadge || "ST. MARGARET'S BAY STEWARDSHIP"}
          </p>

          {/* Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-neutral-950 leading-[1.08] whitespace-pre-line">
            {pageText.heroHeadline ||
              "Rooted in purpose,\ngrowing for tomorrow."}
          </h1>

          {/* Subtitle / Welcome line (preserves baseline test string in English) */}
          <p data-cy="home-welcome" className="mt-4 text-base sm:text-xl font-medium text-neutral-900">
            {welcomePrefix}{" "}
            <span className="underline decoration-emerald-800/60 underline-offset-4">
              {welcomeHighlight}
            </span>
          </p>

          <div className="mt-3 max-w-xl mx-auto grid grid-cols-[auto_1fr] items-center gap-x-2 text-sm sm:text-base text-neutral-800 [&>div]:contents [&>div>p]:order-last [&>div>p]:col-span-2">
            <SectionAudioButton
              pageId="home"
              sectionId="hero"
              sectionTitle={`${welcomePrefix} ${welcomeHighlight}`}
              recordings={sectionRecordings}
              tone="light"
            />
            <p data-cy="home-welcome-introduction">{pageText.heroSubtitle}</p>
          </div>

          {/* Two signature pill CTA buttons from the theme */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="/contacts"
              className="rounded-full bg-black text-white px-7 py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-neutral-800 transition"
            >
              {pageText.joinCommunityBtn || "Join Community"}
            </a>
            <a
              href="#our-impact"
              className="rounded-full bg-white text-neutral-950 px-7 py-3 text-xs sm:text-sm font-medium shadow-md border border-black/10 hover:bg-neutral-100 transition"
            >
              {pageText.seeImpactBtn || "See Our Impact"}
            </a>
          </div>
        </div>

        {/* Hidden rotating image preloaders for accessibility/test compatibility */}
        <div className="sr-only" aria-hidden="true">
          {heroImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt=""
              className={heroIndex === idx ? "opacity-100" : "opacity-0"}
            />
          ))}
        </div>
      </section>

      {/* ======================= DARK "ABOUT US / WHAT WE DO" SECTION ======================== */}
      <section className="relative bg-[#eef1ee] text-neutral-950 dark:bg-[#0a0c0b] dark:text-white py-20 sm:py-24 px-6 overflow-hidden">
        <PineWatermark />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
              {hasBatchNarration ? pageText.whatWeDoHeading : pageText.aboutLabel}
            </h2>
            {hasBatchNarration && (
              <SectionAudioButton pageId="home" sectionId="what-we-do" sectionTitle={pageText.whatWeDoHeading} recordings={sectionRecordings} />
            )}
          </div>

          <p className="text-2xl sm:text-3xl lg:text-[34px] font-normal leading-[1.32] text-neutral-950 dark:text-white max-w-4xl">
            {pageText.missionStatement}
          </p>

          <p className="mt-6 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl">
            {pageText.missionSubtext}
          </p>

          <div className="my-12 border-t border-black/10 dark:border-white/10" />

          {/* 3 Dark Feature Cards (matching bottom-left of theme image) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((card, i) => (
              <div
                key={card.id || i}
                data-cy={`home-card-${card.id}`}
                className="bg-white dark:bg-[#151816] border border-black/[0.08] dark:border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between min-h-[220px] hover:border-black/25 dark:hover:border-white/25 transition"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400/80 mb-1">
                    {card.subtitle}
                  </p>
                  <h3 className="text-lg sm:text-xl font-normal text-neutral-950 dark:text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-3 text-right">
                  {/* Three square dots from the Rooted card design */}
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className={`w-1.5 h-1.5 ${
                        i === 0 ? "bg-neutral-950 dark:bg-white" : "bg-black/25 dark:bg-white/30"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 ${
                        i === 1 ? "bg-neutral-950 dark:bg-white" : "bg-black/25 dark:bg-white/30"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 ${
                        i === 2 ? "bg-neutral-950 dark:bg-white" : "bg-black/25 dark:bg-white/30"
                      }`}
                    />
                  </div>

                  <SectionAudioButton
                    pageId="home"
                    sectionId={card.id}
                    sectionTitle={card.title}
                    recordings={sectionRecordings}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= LIVING FOREST DIGITAL TWIN & TIME-TRAVEL SIMULATOR ======================== */}
      <LivingForestTwin sectionRecordings={sectionRecordings} />

      {/* ===================== STEWARDSHIP QUOTE & OUR IMPACT SECTION ==================== */}
      <section
        id="our-impact"
        className="bg-[#f4f6f4] dark:bg-[#111413] pt-14 pb-16 px-6"
      >
        {/* Quote Card (top of right panel in theme image) */}
        <div className="mx-auto max-w-4xl bg-white dark:bg-[#171a18] rounded-2xl p-5 sm:p-6 shadow-sm border border-black/5 dark:border-white/10 flex flex-col sm:flex-row items-center gap-6 mb-16">
          <img
            src={quotePhoto}
            alt=""
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0"
          />
          <div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed italic">
              {pageText.quoteText}
            </p>
            <p className="mt-3 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              — {pageText.quoteAuthor}
            </p>
          </div>
        </div>

        {/* Misty Impact Header */}
        <div className="mx-auto max-w-6xl text-center py-8 px-4 rounded-3xl bg-gradient-to-b from-neutral-200/70 via-neutral-300/40 to-transparent dark:from-white/5 dark:via-white/[0.02] dark:to-transparent">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 mb-2">
            {pageText.impactLabel || "OUR IMPACT"}
          </p>
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight text-neutral-900 dark:text-white">
            {pageText.impactHeading || "Measurable change, organic growth."}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto">
            {pageText.impactSubtitle}
          </p>

          {/* 4-Column Stat Counters */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/10 dark:divide-white/10">
            {stats.map((st, idx) => (
              <div key={idx} className="py-4 px-4 text-center">
                <div className="text-2xl sm:text-4xl font-normal text-neutral-950 dark:text-white tracking-tight">
                  {st.value}
                </div>
                <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== RELEVANT ARTICLES / LATEST EVENTS SECTION ==================== */}
      <section className="py-16 px-6 mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 mb-2">
              {pageText.articlesLabel || "LATEST EVENTS & STORIES"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
              {pageText.articlesSubheading || "Grow with Woodland."}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              {pageText.articlesHeading || "Relevant Articles"} —{" "}
              {pageText.articlesIntro}
            </p>
          </div>

          <a
            href="/ecosystem"
            className="self-start sm:self-auto rounded-full bg-black dark:bg-white text-white dark:text-black px-5 py-2.5 text-xs font-medium hover:opacity-90 transition shrink-0"
          >
            {pageText.exploreAllBtn || "Explore Ecosystem"}
          </a>
        </div>

        {/* Image Overlay Cards (matching "Grow with Rooted" cards in theme image) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art, idx) => {
            const bgImg = articleImages[idx % articleImages.length];
            return (
              <div
                key={art.id || idx}
                className="group relative h-[380px] rounded-2xl overflow-hidden shadow-md border border-black/10 dark:border-white/10 flex flex-col justify-between p-5"
              >
                <img
                  src={bgImg}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

                {/* Top-left date pill */}
                <div className="relative z-10">
                  <span className="inline-block rounded-md bg-white/95 text-neutral-900 px-3 py-1 text-[11px] font-medium shadow">
                    {art.date}
                  </span>
                </div>

                {/* Bottom content + white pill CTA */}
                <div className="relative z-10 flex flex-col gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-medium text-white leading-snug">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-neutral-200 leading-relaxed line-clamp-3">
                      {art.description}
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-white text-neutral-950 px-4 py-1.5 text-xs font-medium shadow hover:bg-neutral-200 transition"
                    >
                      {art.cta || commonText.tts?.readMore || "Read More"}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========== Weather + Featured Species row (H4 + modal) ========== */}
      <section className="py-10 px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Weather column */}
          <div className="lg:col-span-7">
            <WeatherWidget weatherText={pageText.weather} imageAlts={pageText.woodlandImageAlts} />
          </div>

          {/* Featured species column */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#151816] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-1">
                  SPOTLIGHT
                </p>
                <h2 className="text-2xl font-medium text-neutral-900 dark:text-white mb-4">
                  {featuredSpecies.sectionTitle || "Featured Species"}
                </h2>

                {hasBatchNarration && reviewPhotos.yellowBirch && (
                  <img
                    src={reviewPhotos.yellowBirch}
                    alt={featuredSpecies.imageAlt}
                    loading="lazy"
                    className="mb-4 h-44 w-full rounded-xl object-cover"
                  />
                )}
                <div className="rounded-xl bg-[#f4f6f4] dark:bg-black/40 p-4 border border-black/5 dark:border-white/5">
                  <div className="flex flex-wrap items-start gap-4">
                    <div>
                      <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
                        {featuredName}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                        {featuredSpecies.shortDesc}
                      </p>
                    </div>
                    {hasBatchNarration && (
                      <SectionAudioButton pageId="home" sectionId="featured-yellow-birch" sectionTitle={featuredName} recordings={sectionRecordings} />
                    )}
                  </div>
                </div>
              </div>

              <DetailTrigger
                title={featuredName}
                label={`${featuredSpecies.learnMore || commonText.tts?.learnMore}: ${featuredName}`}
                onClick={(event) => setFeaturedOpener(event.currentTarget)}
                data-cy="detail-open-featured-yellow-birch"
                className="mt-6 w-full py-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs sm:text-sm font-medium hover:opacity-90 transition"
              >
                {featuredSpecies.learnMore ||
                  commonText.tts?.learnMore ||
                  "Learn More"}
              </DetailTrigger>
            </div>
          </div>
        </div>
      </section>

      {/* ========== Bottom Misty Forest CTA Banner (matches bottom-right of theme image) ========== */}
      <section
        className="relative w-full py-24 px-6 mt-8 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.95) 0%, rgba(233,236,234,0.78) 50%, rgba(233,236,234,0.95) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-neutral-600 mb-3">
            {pageText.ctaSection?.badge || "READY TO LEAVE YOUR MARK?"}
          </p>
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight text-neutral-950 leading-snug">
            {pageText.ctaSection?.heading ||
              "Join our mission to restore nature's balance and secure a sustainable future."}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-neutral-700 max-w-xl mx-auto">
            {pageText.ctaSection?.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contacts"
              className="rounded-full bg-black text-white px-6 py-2.5 text-xs sm:text-sm font-medium shadow hover:bg-neutral-800 transition"
            >
              {pageText.joinCommunityBtn || "Join Community"}
            </a>
            <a
              href="/about"
              className="rounded-full bg-white text-neutral-900 px-6 py-2.5 text-xs sm:text-sm font-medium shadow border border-black/10 hover:bg-neutral-100 transition"
            >
              {pageText.seeImpactBtn || "See Our Impact"}
            </a>
          </div>
        </div>
      </section>

      {featuredOpener && (
        <DetailDialog
          dialogId="featured-dialog"
          opener={featuredOpener}
          onClose={() => setFeaturedOpener(null)}
          closeLabel={featuredSpecies.close || commonText.tts?.close || "Close"}
          title={featuredName}
          image={hasBatchNarration ? reviewPhotos.yellowBirch : undefined}
          imageAlt={featuredSpecies.imageAlt}
          imageUnavailable={hasBatchNarration ? t("common.detail.imageUnavailable") : undefined}
          paragraphs={featuredSpecies.modalParagraphs || [featuredSpecies.modalDesc]}
          narration={hasBatchNarration && (
            <SectionAudioButton pageId="home" sectionId="featured-yellow-birch-detail" sectionTitle={featuredName} recordings={sectionRecordings} />
          )}
        />
      )}
    </div>
  );
}
