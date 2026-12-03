/**
 * About Page Component
 *
 * Description:
 * Renders the About page for the St. Margaret’s Bay Woodland Conservation website
 * styled in the "Rooted" woodland theme and localized via LanguageContext.
 *
 * Author: Patrick Gosse (A00463761) | Multilingual & Theme: DEFCON
 * Course: CSCI 3428 – Software Engineering
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 401]–[ID 410]
 */

import { useEffect, useRef, useState } from "react";
import { usePageText } from "../context/LanguageContext";
import usePrefersReducedMotion from "../Components/usePrefersReducedMotion";
import heroBg from "../assets/Light BG Image.jpg";

const pillBtn =
  "relative overflow-hidden inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-colors " +
  "bg-white text-neutral-900 border-black/15 hover:bg-neutral-100 " +
  "dark:bg-[#171a18] dark:text-white dark:border-white/20 dark:hover:bg-white/10 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500";

export default function About() {
  const { pageText, speechLang } = usePageText("about");
  const scrollBehavior = usePrefersReducedMotion() ? "auto" : "smooth";
  const sections = pageText.sections || [];
  const species = pageText.species || [];
  const timeline = pageText.timeline || [];
  const faqs = pageText.faqs || [];

  const [activeId, setActiveId] = useState(null);
  const speechRef = useRef({ utter: null, speakingFor: null });

  const [textSize, setTextSize] = useState("text-base sm:text-lg");
  const [dyslexic, setDyslexic] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [relaxedLines, setRelaxedLines] = useState(false);

  const [progress, setProgress] = useState(0);
  const [visibleSection, setVisibleSection] = useState(null);
  const [faqOpenIndex, setFaqOpenIndex] = useState(null);
  const [ambientOn, setAmbientOn] = useState(false);
  const ambientRef = useRef(null);

  const increaseText = () => setTextSize("text-lg sm:text-xl");
  const decreaseText = () => setTextSize("text-sm sm:text-base");

  const smoothScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior });

    const leaf = document.createElement("div");
    leaf.innerHTML = "🍃";
    leaf.style.position = "fixed";
    leaf.style.bottom = "50px";
    leaf.style.left = "50%";
    leaf.style.transform = "translateX(-50%)";
    leaf.style.fontSize = "24px";
    leaf.style.opacity = "1";
    leaf.style.transition = "all 1.2s ease-out";
    leaf.style.pointerEvents = "none";
    document.body.appendChild(leaf);

    setTimeout(() => {
      leaf.style.bottom = "320px";
      leaf.style.opacity = "0";
    }, 10);

    setTimeout(() => leaf.remove(), 1300);
  };

  const toggleAmbient = () => {
    try {
      if (!ambientRef.current) {
        const audio = new Audio("/audio/forest-ambient.mp3");
        audio.loop = true;
        audio.volume = 0.15;
        ambientRef.current = audio;
      }
      if (!ambientOn) {
        ambientRef.current.play().catch(() => {});
        setAmbientOn(true);
      } else {
        ambientRef.current.pause();
        setAmbientOn(false);
      }
    } catch {
      // fail silently if audio not available
    }
  };

  const addRipple = (event) => {
    const target = event.currentTarget;
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const circle = document.createElement("span");
    const diameter = Math.max(rect.width, rect.height);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.position = "absolute";
    circle.style.borderRadius = "50%";
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.style.backgroundColor = "rgba(255,255,255,0.35)";
    circle.style.transform = "scale(0)";
    circle.style.transition = "transform 450ms ease-out, opacity 450ms ease-out";
    circle.style.opacity = "1";
    circle.style.pointerEvents = "none";

    target.appendChild(circle);

    requestAnimationFrame(() => {
      circle.style.transform = "scale(1)";
      circle.style.opacity = "0";
    });

    setTimeout(() => {
      circle.remove();
    }, 500);
  };

  const handleButtonClick = (handler) => (event) => {
    addRipple(event);
    if (typeof handler === "function") handler(event);
  };

  // Reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = window.scrollY;
      const pct = total > 0 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0;
      setProgress(pct);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section highlight
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisibleSection(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Spacebar TTS control
  useEffect(() => {
    const onKey = (e) => {
      if (e.code !== "Space") return;
      const synth = window.speechSynthesis;
      if (!synth || !speechRef.current.utter) return;
      e.preventDefault();

      if (synth.speaking && !synth.paused) synth.pause();
      else if (synth.paused) synth.resume();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      if (ambientRef.current) {
        ambientRef.current.pause();
      }
    };
  }, []);

  const speak = (sectionId, text) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = speechLang || "en-CA";
    utter.rate = 1.0;
    utter.onend = () => {
      speechRef.current.utter = null;
      speechRef.current.speakingFor = null;
      setActiveId(null);
    };

    speechRef.current.utter = utter;
    speechRef.current.speakingFor = sectionId;
    setActiveId(sectionId);

    synth.speak(utter);
  };

  const handleRead = (sectionId, text) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    if (speechRef.current.speakingFor === sectionId) {
      if (synth.speaking && !synth.paused) synth.pause();
      else if (synth.paused) synth.resume();
      else speak(sectionId, text);
      return;
    }
    speak(sectionId, text);
  };

  const playImageAudio = async (sec) => {
    if (sec.audioDescSrc) {
      const audio = new Audio(sec.audioDescSrc);
      audio.play().catch(() => speak(`${sec.id}-image`, sec.ttsFallback));
      return;
    }
    speak(`${sec.id}-image`, sec.ttsFallback);
  };

  const toggleFaq = (index) => {
    setFaqOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      data-cy="about-page"
      className={
        (dyslexic ? "font-[OpenDyslexic] " : "font-[Calibri] ") +
        "min-h-screen " +
        (highContrast
          ? "bg-white text-black dark:bg-black dark:text-yellow-50 "
          : "bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100 ")
      }
    >
      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-emerald-700 dark:bg-emerald-400 z-50 transition-all"
        style={{ width: progress + "%" }}
      />

      {/* Misty Forest Header Banner (Rooted theme) */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-16 px-6 text-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(10,12,11,1) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(238,241,238,1) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-700 mb-2">
            ABOUT US • OUR MISSION
          </p>
          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-neutral-950">
            {pageText.pageTitle ||
              "About St. Margaret’s Bay Woodland Conservation"}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-800 max-w-2xl mx-auto leading-relaxed">
            {pageText.heroLead}
          </p>
        </div>
      </section>

      {/* Dark Editorial Toolbar + Sections (matching Rooted dark section) */}
      <section className="bg-[#eef1ee] text-neutral-950 dark:bg-[#0a0c0b] dark:text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          {/* NAVIGATION + ACCESSIBILITY TOGGLES */}
          <div className="flex justify-center gap-2.5 mb-10 flex-wrap">
            <button
              type="button"
              onClick={handleButtonClick(() => smoothScroll("about"))}
              className={pillBtn}
            >
              {pageText.navAbout || "About"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(() => smoothScroll("mission"))}
              className={pillBtn}
            >
              {pageText.navMission || "Mission"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(() => smoothScroll("vision"))}
              className={pillBtn}
            >
              {pageText.navVision || "Vision"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(increaseText)}
              className={pillBtn}
            >
              A+
            </button>
            <button
              type="button"
              onClick={handleButtonClick(decreaseText)}
              className={pillBtn}
            >
              A–
            </button>
            <button
              type="button"
              onClick={handleButtonClick(() => setDyslexic((d) => !d))}
              className={pillBtn}
              title="Toggle Dyslexia-Friendly Font"
            >
              {pageText.dyslexiaFont || "Dyslexia Font"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(() => setHighContrast((c) => !c))}
              className={pillBtn}
              title="Toggle High Contrast"
            >
              {pageText.highContrast || "High Contrast"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(() => setRelaxedLines((r) => !r))}
              className={pillBtn}
              title="Toggle Line Spacing"
            >
              {pageText.lineSpacing || "Line Spacing"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(() => {
                if (navigator.share) {
                  navigator.share({ url: window.location.href }).catch(() => {});
                }
              })}
              className={pillBtn}
            >
              {pageText.share || "Share"}
            </button>
            <button
              type="button"
              onClick={handleButtonClick(toggleAmbient)}
              className={pillBtn}
            >
              {ambientOn
                ? pageText.stopForestSound || "Stop Forest Sound"
                : pageText.playForestSound || "Play Forest Sound"}
            </button>
          </div>

          {/* MAIN CONTENT CARDS (Rooted Dark Card Grid) */}
          <div className="space-y-6">
            {sections.map((sec, index) => (
              <article
                key={sec.id || index}
                id={sec.id}
                className={
                  "grid grid-cols-1 md:grid-cols-[240px,1fr] gap-6 p-6 sm:p-8 rounded-xl " +
                  "bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 transition-all " +
                  (visibleSection === sec.id || activeId === sec.id
                    ? "border-emerald-700/50 dark:border-emerald-400/50 shadow-lg"
                    : "hover:border-black/25 dark:hover:border-white/25")
                }
              >
                {/* IMAGE */}
                <div className="flex flex-col items-start gap-2.5">
                  <img
                    src={sec.imgSrc}
                    alt={sec.imgAlt}
                    loading="lazy"
                    className="w-full md:w-[240px] h-[165px] object-cover rounded-lg border border-black/10 dark:border-white/10"
                  />
                  <p className="text-xs italic text-neutral-600 dark:text-neutral-400">
                    {sec.caption}
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/5 hover:bg-black/10 text-neutral-950 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white px-3.5 py-1 text-xs transition"
                    onClick={handleButtonClick(() => playImageAudio(sec))}
                  >
                    {pageText.imageAudio || "🔊 Image Audio"}
                  </button>
                </div>

                {/* TEXT */}
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-xl sm:text-2xl font-normal text-neutral-950 dark:text-white">
                        {sec.title}
                      </h2>
                      <span className="h-[1px] flex-1 bg-black/15 dark:bg-white/15" />
                    </div>

                    <p
                      className={
                        textSize +
                        " text-neutral-700 dark:text-neutral-300 " +
                        (relaxedLines ? "leading-relaxed" : "leading-normal")
                      }
                    >
                      {sec.text}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span
                        className={`w-1.5 h-1.5 ${
                          index === 0 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                        }`}
                      />
                      <span
                        className={`w-1.5 h-1.5 ${
                          index === 1 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                        }`}
                      />
                      <span
                        className={`w-1.5 h-1.5 ${
                          index === 2 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                        }`}
                      />
                    </div>

                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-4 py-1.5 text-xs sm:text-sm font-medium transition"
                      onClick={handleButtonClick(() =>
                        handleRead(sec.id, sec.text)
                      )}
                    >
                      {pageText.readAloud || "🗣️ Read Aloud"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHT SECTIONS: IMPACT STATS, SPECIES SPOTLIGHT, TIMELINE, FAQ */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 space-y-14">
        {/* IMPACT STATS */}
        <section className="rounded-3xl bg-gradient-to-b from-neutral-200/80 via-neutral-200/40 to-white dark:from-[#171a18] dark:to-[#121513] p-8 text-center border border-black/5 dark:border-white/10">
          <h3 className="text-2xl font-normal mb-6">
            {pageText.impactTitle || "Impact Stats"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 text-base sm:text-lg font-medium">
            <p className="pt-3 sm:pt-0">
              {pageText.impactTrees || "Trees Planted: 4,200+"}
            </p>
            <p className="pt-3 sm:pt-0">
              {pageText.impactHectares || "Hectares Restored: 75+"}
            </p>
            <p className="pt-3 sm:pt-0">
              {pageText.impactSpecies || "Species Monitored: 18"}
            </p>
          </div>
        </section>

        {/* SPECIES SPOTLIGHT */}
        <section>
          <h3 className="text-2xl font-normal mb-5 text-center">
            {pageText.speciesTitle || "Species Spotlight"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {species.map((sp, i) => (
              <div
                key={sp.name || i}
                className="bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 rounded-xl p-5 text-sm shadow-sm hover:shadow-md transition"
              >
                <div className="text-base font-semibold">{sp.name}</div>
                <div className="text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mt-0.5 mb-2">
                  {sp.type}
                </div>
                <div className="text-neutral-600 dark:text-neutral-300">
                  {sp.note}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WOODLAND TIMELINE */}
        <section>
          <h3 className="text-2xl font-normal mb-5 text-center">
            {pageText.timelineTitle || "Woodland Timeline"}
          </h3>
          <div className="space-y-4 text-sm">
            {timeline.map((item, i) => (
              <div
                key={item.year || i}
                className="bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 border-l-4 border-l-emerald-700 dark:border-l-emerald-400 rounded-r-xl p-4"
              >
                <div className="font-semibold text-base">{item.year}</div>
                <div className="text-neutral-600 dark:text-neutral-300 mt-1">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section>
          <h3 className="text-2xl font-normal mb-5 text-center">
            {pageText.faqTitle || "Questions & Answers"}
          </h3>
          <div className="space-y-2.5">
            {faqs.map((faq, index) => {
              const open = faqOpenIndex === index;
              return (
                <div
                  key={index}
                  className="border border-black/10 dark:border-white/10 rounded-xl overflow-hidden bg-white dark:bg-[#151816]"
                >
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3.5 flex justify-between items-center hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition"
                    onClick={handleButtonClick(() => toggleFaq(index))}
                  >
                    <span className="font-medium text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <span className="text-lg">{open ? "−" : "+"}</span>
                  </button>
                  {open && (
                    <div className="px-5 py-3.5 text-sm text-neutral-600 dark:text-neutral-300 border-t border-black/5 dark:border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* LEARN MORE + BACK TO TOP */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="/ecosystem"
            className="px-7 py-2.5 rounded-full text-sm font-medium bg-black dark:bg-white text-white dark:text-black shadow hover:opacity-90 transition"
          >
            {pageText.learnMore || "Learn More"}
          </a>
          <button
            type="button"
            onClick={handleButtonClick(scrollTop)}
            className="px-6 py-2.5 rounded-full text-sm font-medium bg-white dark:bg-[#171a18] text-neutral-900 dark:text-white border border-black/15 dark:border-white/20 hover:bg-neutral-100 dark:hover:bg-white/10 transition"
          >
            {pageText.backToTop || "↑ Back to Top"}
          </button>
        </div>

        {/* ACCESSIBILITY STRIP */}
        <div className="text-center text-xs text-neutral-500 dark:text-neutral-400">
          {pageText.accessibilityStrip}
        </div>
      </div>
    </div>
  );
}
