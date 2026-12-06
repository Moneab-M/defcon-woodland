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
import useSlideshowPreference from "../Components/useSlideshowPreference";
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

  async function loadWeather(lat, lon, signal) {
    try {
      setLoading(true);
      setErrKey("");
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&timezone=auto`;
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error("Weather unavailable");
      const json = await res.json();
      const current = json?.current;
      if (!Number.isFinite(current?.temperature_2m) || !Number.isFinite(current?.wind_speed_10m)) {
        throw new Error("Weather response lacks current conditions");
      }
      setData({
        temp: current.temperature_2m,
        wind: current.wind_speed_10m,
        tz: json?.timezone ?? "local",
      });
    } catch {
      if (signal.aborted) return;
      setErrKey("unavailable");
      setData(null);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const request = new AbortController();
    loadWeather(coords.lat, coords.lon, request.signal);
    return () => request.abort();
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
      <div className="h-full rounded-2xl border border-black/10 dark:border-white/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between woodland-surface">
        <div>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h3 className="text-xl font-normal flex items-center gap-2 woodland-line">
              <FaMapMarkerAlt className="" />
              <span>{weatherText?.title || "Weather"}</span> —{" "}
              <span className="">
                {locationLabel}
              </span>
            </h3>
            <button
              type="button"
              onClick={requestLocation}
              className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] px-4 py-1.5 rounded-full border transition woodland-action woodland-line"
            >
              {weatherText?.useMyLocation || "Use my location"}
            </button>
          </div>

          <div className="mt-6 text-[length:max(18px,1rem)] woodland-line">
            {loading && (
              <p>{weatherText?.loading || "Loading current conditions…"}</p>
            )}
            {!loading && errorMessage && <p>{errorMessage}</p>}
            {!loading && !errorMessage && data && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3 rounded-xl woodland-surface">
                  <div className="text-[length:max(18px,1rem)] woodland-line">
                    {weatherText?.temperature || "Temperature"}
                  </div>
                  <div className="text-xl font-normal mt-1 woodland-line">
                    {Math.round(data.temp)}°C
                  </div>
                </div>
                <div className="p-3 rounded-xl woodland-surface">
                  <div className="text-[length:max(18px,1rem)] woodland-line">
                    {weatherText?.wind || "Wind"}
                  </div>
                  <div className="text-xl font-normal mt-1 woodland-line">
                    {Math.round(data.wind)} km/h
                  </div>
                </div>
                <div className="p-3 rounded-xl woodland-surface">
                  <div className="text-[length:max(18px,1rem)] woodland-line">
                    {weatherText?.timezone || "Timezone"}
                  </div>
                  <div className="text-[length:max(18px,1rem)] font-normal mt-1 woodland-line">
                    {data.tz}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {heroImages.length > 0 && <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10 grid grid-cols-3 gap-3">
          {heroImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={imageAlts?.[idx] || ""}
              loading="lazy"
              className="h-20 w-full object-cover rounded-lg border border-black/10 dark:border-white/10"
            />
          ))}
        </div>}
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

  // SCRUM-68: playback is controlled through Accessibility Settings.
  const { paused: slidesPaused } = useSlideshowPreference();
  const welcomePrefix = pageText.welcomePrefix || "Welcome to the";
  const welcomeHighlight = pageText.welcomeHighlight || "Woodland Conservation Site";

  // Rotate hero images every 6 seconds unless paused.
  useEffect(() => {
    if (slidesPaused || heroImages.length < 2) return undefined;

    const id = setInterval(
      () => setHeroIndex((prev) => (prev + 1) % heroImages.length),
      6000
    );

    return () => clearInterval(id);
  }, [slidesPaused]);

  const featuredSpecies = pageText.featuredSpecies || {};
  const featuredName = featuredSpecies.name || "Yellow Birch";
  const hasBatchNarration = language !== "mic";

  const cards = pageText.cards || [];
  const stats = pageText.stats || [];
  const articles = pageText.articles || [];

  return (
    <div
      className="min-h-screen woodland-page"
      data-cy="home-page"
    >
      {/* ============================ [H3] HERO (Rooted Theme) ============================ */}
      <section
        className="relative w-full min-h-[580px] lg:min-h-[660px] bg-cover bg-center flex flex-col justify-between overflow-hidden -mt-20 pt-28 pb-24"
        style={{ backgroundImage: `url(${image})` }}
      >
        {/* Atmospheric mist gradient: soft white mist at top, forest depth at bottom */}
        <div className="absolute inset-0 pointer-events-none woodland-photo-overlay" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-10 sm:pt-14 text-center">
          <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] uppercase tracking-[0.22em] font-normal mb-3 woodland-line">
            {pageText.heroBadge || "ST. MARGARET'S BAY STEWARDSHIP"}
          </p>

          {/* Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight whitespace-pre-line woodland-line">
            {pageText.heroHeadline ||
              "Nurturing nature today, sustaining life tomorrow."}
          </h1>

          {/* Subtitle / Welcome line (preserves baseline test string in English) */}
          <p data-cy="home-welcome" className="mt-4 text-[length:max(18px,1rem)] sm:text-xl font-normal woodland-line">
            {welcomePrefix}{" "}
            <span className="underline decoration-current underline-offset-4">
              {welcomeHighlight}
            </span>
          </p>

          <div className="mt-3 max-w-xl mx-auto grid grid-cols-[auto_1fr] items-center gap-x-2 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] [&>div]:contents [&>div>p]:order-last [&>div>p]:col-span-2 woodland-line">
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
              className="rounded-full px-7 py-3 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] font-normal shadow-md transition woodland-action woodland-line"
            >
              {pageText.joinCommunityBtn || "Join Community"}
            </a>
            <a
              href="#our-impact"
              className="rounded-full px-7 py-3 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] font-normal shadow-md border transition woodland-action woodland-line"
            >
              {pageText.seeImpactBtn || "See Our Impact"}
            </a>
          </div>
        </div>

        {heroImages.length > 0 && <div className="relative z-10 w-full max-w-3xl mx-auto mt-10 px-6">
          <div
            data-cy="hero-slideshow"
            className="relative w-full h-48 sm:h-64 lg:h-72 overflow-hidden rounded-2xl border woodland-surface"
          >
            {heroImages.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={
                  heroIndex === idx
                    ? pageText.woodlandImageAlts?.[idx] ||
                      t("home.hero.imageAlt")
                    : ""
                }
                aria-hidden={heroIndex !== idx}
                className={`object-cover absolute inset-0 w-full h-full transition-opacity duration-1000 motion-reduce:transition-none ${
                  heroIndex === idx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <p className="woodland-copy mt-2 text-center">{t("common.detail.illustrativeLocation")}</p>
        </div>}
      </section>

      {/* ======================= DARK "ABOUT US / WHAT WE DO" SECTION ======================== */}
      <section className="relative py-20 sm:py-24 px-6 overflow-hidden woodland-surface">
        <PineWatermark />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <h2 className="text-[length:max(18px,1rem)] uppercase tracking-[0.2em] woodland-line">
              {hasBatchNarration ? pageText.whatWeDoHeading : pageText.aboutLabel}
            </h2>
            {hasBatchNarration && (
              <SectionAudioButton pageId="home" sectionId="what-we-do" sectionTitle={pageText.whatWeDoHeading} recordings={sectionRecordings} />
            )}
          </div>

          <p className="text-2xl sm:text-3xl lg:text-[34px] font-normal max-w-4xl woodland-line">
            {pageText.missionStatement}
          </p>

          <p className="mt-6 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] max-w-3xl woodland-line">
            {pageText.missionSubtext}
          </p>

          <div className="my-12 border-t border-black/10 dark:border-white/10" />

          {/* 3 Dark Feature Cards (matching bottom-left of theme image) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((card, i) => (
              <div
                key={card.id || i}
                data-cy={`home-card-${card.id}`}
                className="border border-black/[0.08] dark:border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between min-h-[220px] hover:border-black/25 dark:hover:border-white/25 transition woodland-surface"
              >
                <div>
                  <p className="text-[length:max(18px,1rem)] uppercase tracking-widest mb-1 woodland-line">
                    {card.subtitle}
                  </p>
                  <h3 className="text-lg sm:text-xl font-normal mb-3 woodland-line">
                    {card.title}
                  </h3>
                  <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] woodland-line">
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
        className="pt-14 pb-16 px-6 woodland-surface"
      >
        {/* Quote Card (top of right panel in theme image) */}
        <div className="mx-auto max-w-4xl rounded-2xl p-5 sm:p-6 shadow-sm border border-black/5 dark:border-white/10 flex flex-col sm:flex-row items-center gap-6 mb-16 woodland-surface">
          <img
            src={quotePhoto}
            alt=""
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0"
          />
          <div>
            <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] italic woodland-line">
              {pageText.quoteText}
            </p>
            <p className="mt-3 text-[length:max(18px,1rem)] font-normal woodland-line">
              — {pageText.quoteAuthor}
            </p>
          </div>
        </div>

        {/* Misty Impact Header */}
        <div className="mx-auto max-w-6xl text-center py-8 px-4 rounded-3xl bg-gradient-to-b from-neutral-200/70 via-neutral-300/40 to-transparent dark:from-white/5 dark:via-white/[0.02] dark:to-transparent">
          <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] uppercase tracking-[0.22em] mb-2 woodland-line">
            {pageText.impactLabel || "OUR IMPACT"}
          </p>
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight woodland-line">
            {pageText.impactHeading || "Measurable change, organic growth."}
          </h2>
          <p className="mt-2 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] max-w-lg mx-auto woodland-line">
            {pageText.impactSubtitle}
          </p>

          {/* 4-Column Stat Counters */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/10 dark:divide-white/10">
            {stats.map((st, idx) => (
              <div key={idx} className="py-4 px-4 text-center">
                {st.value && <div className="text-2xl sm:text-4xl font-normal tracking-tight woodland-line">
                  {st.value}
                </div>}
                <div className="mt-1 text-[length:max(18px,1rem)] woodland-line">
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
            <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] uppercase tracking-[0.22em] mb-2 woodland-line">
              {pageText.articlesLabel || "LATEST EVENTS & STORIES"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight woodland-line">
              {pageText.articlesSubheading || "Grow with Woodland."}
            </h2>
            <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] mt-1 woodland-line">
              {pageText.articlesHeading || "Relevant Articles"} —{" "}
              {pageText.articlesIntro}
            </p>
          </div>

          <a
            href="/ecosystem"
            className="self-start sm:self-auto rounded-full px-5 py-2.5 text-[length:max(18px,1rem)] font-normal transition shrink-0 woodland-action woodland-line"
          >
            {pageText.exploreAllBtn || "Explore Ecosystem"}
          </a>
        </div>

        {/* Image Overlay Cards (matching "Grow with Rooted" cards in theme image) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art, idx) => {
            const bgImg = heroImages[idx];
            return (
              <div
                key={art.id || idx}
                className="group relative min-h-[380px] rounded-2xl overflow-hidden shadow-md border border-black/10 dark:border-white/10 flex flex-col justify-between p-5"
              >
                {bgImg && <img
                  src={bgImg}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

                {/* Top-left date pill */}
                <div className="relative z-10">
                  <span className="inline-block rounded-md woodland-surface px-3 py-1 text-[length:max(18px,1rem)] font-normal shadow woodland-line">
                    {art.date}
                  </span>
                </div>

                {/* Bottom content + white pill CTA */}
                <div className="relative z-10 flex flex-col gap-3 woodland-surface rounded-xl p-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-normal woodland-line">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 text-[length:max(18px,1rem)] woodland-line">
                      {art.description}
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full px-4 py-1.5 text-[length:max(18px,1rem)] font-normal shadow transition woodland-action woodland-line"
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
            <div className="h-full rounded-2xl border border-black/10 dark:border-white/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between woodland-surface">
              <div>
                <p className="text-[length:max(18px,1rem)] uppercase tracking-[0.2em] mb-1 woodland-line">
                  SPOTLIGHT
                </p>
                <h2 className="text-2xl font-normal mb-4 woodland-line">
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
                <div className="rounded-xl p-4 border border-black/5 dark:border-white/5 woodland-surface">
                  <div className="flex flex-wrap items-start gap-4">
                    <div>
                      <h3 className="text-lg font-normal woodland-line">
                        {featuredName}
                      </h3>
                      <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] mt-1 woodland-line">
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
                className="mt-6 w-full py-2.5 rounded-full text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] font-normal transition woodland-action woodland-line"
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
        <div className="absolute inset-0 pointer-events-none woodland-photo-overlay" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] uppercase tracking-[0.22em] mb-3 woodland-line">
            {pageText.ctaSection?.badge || "READY TO LEAVE YOUR MARK?"}
          </p>
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight woodland-line">
            {pageText.ctaSection?.heading ||
              "Join our mission to restore nature's balance and secure a sustainable future."}
          </h2>
          <p className="mt-3 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] max-w-xl mx-auto woodland-line">
            {pageText.ctaSection?.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contacts"
              className="rounded-full px-6 py-2.5 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] font-normal shadow transition woodland-action woodland-line"
            >
              {pageText.joinCommunityBtn || "Join Community"}
            </a>
            <a
              href="/about"
              className="rounded-full px-6 py-2.5 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] font-normal shadow border transition woodland-action woodland-line"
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
