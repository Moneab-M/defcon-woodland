/**@author Rakhuzuwo
 * @file NaturalBurial.jsx
 * @description React component presenting Natural Burial information, including
 * interactive modals, text-to-speech accessibility, and image-based learning cards,
 * recreated in the "Rooted" woodland theme and localized via LanguageContext.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import "./NaturalBurial.css";
import burialImage from "../assets/use.png";
import coffinImage from "../assets/coffin.png";
import markerImage from "../assets/Marker.png";
import gpsImage from "../assets/Gps.png";
import React, { useState, useEffect } from "react";
import { FaVolumeUp, FaPause } from "react-icons/fa";
import { usePageText } from "../context/LanguageContext";

const NaturalBurial = () => {
  const { pageText, commonText, speechLang } = usePageText("naturalBurial");
  const cards = pageText.cards || {};

  const [speakingText, setSpeakingText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [activeModalKey, setActiveModalKey] = useState(null);

  const modalLookup = {
    types: {
      img: coffinImage,
      title: cards.types?.modalTitle || "Types of Natural Burial",
      description: cards.types?.modalDescription || "",
    },
    markers: {
      img: markerImage,
      title: cards.markers?.modalTitle || "Burial Markers",
      description: cards.markers?.modalDescription || "",
    },
    locations: {
      img: gpsImage,
      title: cards.locations?.modalTitle || "Burial Locations",
      description: cards.locations?.modalDescription || "",
    },
  };

  const openModal = (key) => {
    setActiveModalKey(key);
    setShowModal(true);
  };

  useEffect(() => {
    if (!window.speechSynthesis) return;
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const handleSpeakText = (text) => {
    if (!window.speechSynthesis || !text) return;
    if (speakingText === text) {
      window.speechSynthesis.cancel();
      setSpeakingText("");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const targetLang = speechLang || "en-CA";
    const standardVoice = voices.find((v) => v.lang === targetLang);
    if (standardVoice) utterance.voice = standardVoice;

    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    utterance.volume = 1.0;
    utterance.lang = targetLang;

    utterance.onend = () => setSpeakingText("");
    utterance.onerror = () => setSpeakingText("");

    window.speechSynthesis.speak(utterance);
    setSpeakingText(text);
  };

  const modalContent = activeModalKey ? modalLookup[activeModalKey] : null;

  const cardItems = [
    {
      key: "types",
      img: coffinImage,
      alt: cards.types?.title || "Types of Burial",
      data: cards.types || {},
    },
    {
      key: "markers",
      img: markerImage,
      alt: "A wooden heart-shaped grave marker",
      data: cards.markers || {},
    },
    {
      key: "locations",
      img: gpsImage,
      alt: "A handheld GPS device marking a burial location",
      data: cards.locations || {},
    },
  ];

  return (
    <div
      className="natural-burial min-h-screen bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100"
      data-cy="natural-burial-page"
    >
      {/* Misty Hero Header */}
      <section className="relative w-full h-[380px] sm:h-[440px] overflow-hidden -mt-20 pt-24 flex items-center justify-center">
        <img
          src={burialImage}
          alt={
            pageText.headerAlt ||
            "A burial mound covered in wildflowers and moss in a forest clearing"
          }
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.72) 55%, rgba(10,12,11,1) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.72) 55%, rgba(238,241,238,1) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-700 mb-2">
            {pageText.badge || "SUSTAINABLE REMEMBRANCE"}
          </p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-neutral-950">
            {pageText.pageTitle || "Natural Burial"}
          </h1>
        </div>
      </section>

      {/* Dark Rooted Section: Description + 3 Info Cards */}
      <div className="bg-[#eef1ee] text-neutral-950 dark:bg-[#0a0c0b] dark:text-white py-16 sm:py-20 px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          {/* Description Box */}
          <section className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-2xl sm:text-3xl font-normal text-neutral-950 dark:text-white">
                {pageText.descriptionHeading ||
                  "Description of Natural burial"}
              </h2>
              <button
                type="button"
                onClick={() => handleSpeakText(pageText.descriptionBody)}
                className="p-2.5 rounded-full bg-black/5 hover:bg-black/10 text-neutral-950 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition shrink-0"
                aria-label="Read description out loud"
                title="Listen to description"
              >
                {speakingText === pageText.descriptionBody ? (
                  <FaPause className="text-sm" />
                ) : (
                  <FaVolumeUp className="text-sm" />
                )}
              </button>
            </div>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
              {pageText.descriptionBody}
            </p>
          </section>

          {/* 3 Cards Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cardItems.map((item, idx) => (
              <div
                key={item.key}
                className="bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between p-6 hover:border-black/25 dark:hover:border-white/25 transition"
              >
                <div>
                  <div className="relative h-48 rounded-xl overflow-hidden mb-5 bg-black/5 dark:bg-black/40">
                    <img
                      src={item.img}
                      alt={item.alt}
                      onClick={() => openModal(item.key)}
                      className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleSpeakText(item.data.tts)}
                      className="absolute top-3 right-3 p-2.5 rounded-full bg-black/70 hover:bg-black text-white transition"
                      aria-label={
                        commonText.tts?.readOutLoud || "Read out loud"
                      }
                    >
                      {speakingText === item.data.tts ? (
                        <FaPause className="text-xs" />
                      ) : (
                        <FaVolumeUp className="text-xs" />
                      )}
                    </button>
                  </div>

                  <h3 className="text-xl font-normal text-neutral-950 dark:text-white mb-2">
                    {item.data.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                    {item.data.short}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className={`w-1.5 h-1.5 ${
                        idx === 0 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 ${
                        idx === 1 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 ${
                        idx === 2 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                      }`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(item.key)}
                    className="rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-2 text-xs font-medium transition"
                  >
                    {pageText.learnMoreBtn || "Learn more"}
                  </button>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      {/* Modal */}
      {showModal && modalContent && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-content bg-white dark:bg-[#151816] text-neutral-900 dark:text-white border border-black/10 dark:border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={modalContent.img}
              alt={modalContent.title}
              className="modal-image"
            />
            <h2 className="text-2xl font-normal mb-3 !text-neutral-950 dark:!text-white">{modalContent.title}</h2>
            <p
              className="text-sm !text-neutral-700 dark:!text-neutral-300 leading-relaxed"
              style={{ whiteSpace: "pre-wrap" }}
            >
              {modalContent.description}
            </p>
            <button
              type="button"
              className="mt-6 w-full py-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black text-sm font-medium hover:opacity-90 transition"
              onClick={() => setShowModal(false)}
            >
              {pageText.closeBtn || "Close"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NaturalBurial;
