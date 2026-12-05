/**@author Rakhuzuwo
 * @file NaturalBurial.jsx
 * @description React component presenting Natural Burial information, including
 * interactive dialogs, prerecorded narration, and image-based learning cards,
 * recreated in the "Rooted" woodland theme and localized via LanguageContext.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import "./NaturalBurial.css";
import burialImage from "../assets/use.png";
import coffinImage from "../assets/coffin.png";
import markerImage from "../assets/Marker.png";
import gpsImage from "../assets/Gps.png";
import { useState } from "react";
import { usePageText } from "../context/LanguageContext";
import { getSectionAudioId } from "../audio/sectionAudio";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { useText } from "../i18n/useText";
import DetailDialog from "../Components/DetailDialog";
import DetailTrigger from "../Components/DetailTrigger";
import NarrationButton from "../Components/NarrationButton";
import SectionAudioButton from "../Components/SectionAudioButton";

const burialImages = { types: coffinImage, markers: markerImage, locations: gpsImage };

const NaturalBurial = ({ sectionRecordings }) => {
  const { pageText, commonText, language } = usePageText("naturalBurial");
  const t = useText();
  const cards = pageText.cards || {};
  const descriptionHeading = pageText.descriptionHeading || "Description of Natural burial";
  const hasRecordings = language !== "mic";
  const [selection, setSelection] = useState(null);
  const { activeId, toggleMikmaqSpeech } = usePrerecordedAudio();

  const narration = (id, text, heading, tone) => {
    if (hasRecordings) {
      return <SectionAudioButton pageId="naturalburial" sectionId={id} sectionTitle={heading} recordings={sectionRecordings} tone={tone} />;
    }
    const speechId = getSectionAudioId("naturalburial", id);
    const playing = activeId === speechId;
    const action = playing ? commonText.tts?.pause : commonText.tts?.readOutLoud;
    return <NarrationButton label={`${action}: ${heading}`} playing={playing} aria-pressed={playing} tone={tone} onClick={() => toggleMikmaqSpeech(speechId, text, { rate: 0.95, pitch: 1.05, matchVoice: true })} />;
  };

  const openDetail = (event, id) => setSelection({ id, opener: event.currentTarget });
  const detail = selection && cards[selection.id];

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
            <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 [&>div]:contents [&>div>p]:col-span-2">
              <h2 className="text-2xl sm:text-3xl font-normal text-neutral-950 dark:text-white">
                {descriptionHeading}
              </h2>
              {narration("description", pageText.descriptionBody, descriptionHeading)}
            </div>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
              {pageText.descriptionBody}
            </p>
            {hasRecordings && (
              <p className="mt-3 max-w-4xl text-sm text-neutral-700 dark:text-neutral-300">
                {pageText.scopeNote}
              </p>
            )}
          </section>

          {/* 3 Cards Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(cards).map(([id, card], idx) => (
              <div
                key={id}
                className="bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between p-6 hover:border-black/25 dark:hover:border-white/25 transition"
              >
                <div>
                  <div className="relative mb-5 rounded-xl bg-black/5 dark:bg-black/40">
                    <DetailTrigger
                      title={card.title}
                      label={hasRecordings ? undefined : `${pageText.learnMoreBtn}: ${card.title}`}
                      data-cy="card-image-button"
                      onClick={(event) => openDetail(event, id)}
                      className="block h-48 w-full cursor-zoom-in overflow-hidden rounded-xl"
                    >
                      <img src={burialImages[id]} alt={card.imageAlt || card.title} className="card-image h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    </DetailTrigger>
                    <div className="pointer-events-none absolute inset-x-3 top-3 text-right [&_button]:pointer-events-auto [&_[role=status]:not(.sr-only)]:rounded [&_[role=status]:not(.sr-only)]:bg-black/80 [&_[role=status]:not(.sr-only)]:p-1 [&_[role=status]:not(.sr-only)]:text-white">
                      {narration(id, card.tts, card.title, "darkImage")}
                    </div>
                  </div>

                  <h3 className="text-xl font-normal text-neutral-950 dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                    {card.short}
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

                  <DetailTrigger
                    title={card.title}
                    label={`${pageText.learnMoreBtn}: ${card.title}`}
                    onClick={(event) => openDetail(event, id)}
                    className="rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-2 text-xs font-medium transition"
                  >
                    {pageText.learnMoreBtn || "Learn more"}
                  </DetailTrigger>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      {detail && (
        <DetailDialog
          dialogId="burial-dialog"
          opener={selection.opener}
          onClose={() => setSelection(null)}
          closeLabel={pageText.closeBtn}
          title={detail.modalTitle}
          image={burialImages[selection.id]}
          imageAlt={detail.imageAlt || detail.modalTitle}
          paragraphs={hasRecordings ? detail.paragraphs : detail.modalDescription.split("\n\n")}
          note={hasRecordings ? pageText.scopeNote : undefined}
          narration={hasRecordings && (
            <SectionAudioButton
              pageId="naturalburial"
              sectionId={`modal_${selection.id}`}
              sectionTitle={detail.modalTitle}
              recordings={sectionRecordings}
            />
          )}
        />
      )}
    </div>
  );
};

export default NaturalBurial;
