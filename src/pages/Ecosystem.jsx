/**@author Dejuan
 * @file Ecosystem.jsx
 * @description Component displaying ecosystem information through images, text,
 * and prerecorded narration, recreated in the "Rooted" woodland theme and localized
 * via LanguageContext.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import { useState } from "react";
import { IoPaw } from "react-icons/io5";
import { PiPlantFill } from "react-icons/pi";
import { TbMushroomFilled, TbTrees } from "react-icons/tb";
import { usePageText } from "../context/LanguageContext";
import { getSectionAudioId } from "../audio/sectionAudio";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { reviewPhotos } from "../content/reviewPhotos";
import { useText } from "../i18n/useText";
import DetailDialog from "../Components/DetailDialog";
import DetailTrigger from "../Components/DetailTrigger";
import NarrationButton from "../Components/NarrationButton";
import SectionAudioButton from "../Components/SectionAudioButton";

import deer from "../assets/deer.jpg";
import fern from "../assets/fern.png";
import lake from "../assets/lake.jpg";
import heron from "../assets/heron.jpg";
import coyote from "../assets/coyote.jpg";

const featureIds = ["birch", "wetlands", "artifacts"];
const pillarImages = { flora: fern, fauna: deer, fungi: reviewPhotos.fungi };

const Ecosystem = ({ sectionRecordings }) => {
  const { pageText, commonText, language, getPageText } = usePageText("ecosystem");
  const t = useText();
  const [selection, setSelection] = useState(null);
  const hasRecordings = language !== "mic";
  const { activeId, toggleMikmaqSpeech } = usePrerecordedAudio();

  const features = pageText.features || [];
  const pillars = pageText.pillars || [];
  const title = pageText.title || "Ecosystem";
  const narration = (id, text, heading, tone) => {
    if (hasRecordings) {
      return <SectionAudioButton pageId="ecosystem" sectionId={id} sectionTitle={heading} recordings={sectionRecordings} tone={tone} />;
    }
    const speechId = getSectionAudioId("ecosystem", id);
    const playing = activeId === speechId;
    const action = playing ? commonText.tts?.pause : commonText.tts?.readOutLoud;
    return <NarrationButton label={`${action}: ${heading}`} playing={playing} aria-pressed={playing} tone={tone} onClick={() => toggleMikmaqSpeech(speechId, text)} />;
  };
  const pillarIcons = {
    flora: <PiPlantFill className="woodland-ink  text-4xl" />,
    fauna: <IoPaw className="woodland-ink  text-4xl" />,
    fungi: <TbMushroomFilled className="woodland-ink  text-4xl" />,
  };

  const speciesCards = [
    {
      id: "heron",
      img: heron,
      title: pageText.heronTitle || "Great Blue Heron",
      text: pageText.heronText,
    },
    {
      id: "deer",
      img: deer,
      title: pageText.deerTitle || "White-Tailed Deer",
      text: pageText.deerText,
    },
    {
      id: "coyote",
      img: coyote,
      title: pageText.coyoteTitle || "Eastern Coyote",
      text: pageText.coyoteText,
    },
  ];
  const selectedSpecies = speciesCards.find((item) => item.id === selection?.id);
  const selectedPillar = pillars.find((item) => item.id === selection?.id);
  const selectedDeer = selection?.id === "deer" ? getPageText("about").speciesDetails?.["spotlight-deer"] : null;
  const detailTitle = selectedDeer?.title || selectedSpecies?.title || selectedPillar?.title;

  return (
    <div
      className="woodland-content min-h-screen woodland-page"
      data-cy="ecosystem-page"
    >
      {/* Misty Hero Header */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-16 px-6"
        style={{ backgroundImage: `url(${fern})` }}
      >
        <div className="absolute inset-0 pointer-events-none woodland-photo-overlay" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="woodland-copy uppercase tracking-[0.22em] woodland-ink mb-2">
            {pageText.badge || "BIODIVERSITÉ & HABITATS"}
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-3 woodland-ink">
            <TbTrees className="woodland-ink text-4xl sm:text-5xl" />
            <h1 className="text-4xl sm:text-6xl font-normal tracking-tight woodland-ink">
              {title}
            </h1>
            {narration("intro", pageText.intro, title, "light")}
          </div>
          <p className="mt-4 woodland-copy sm:text-lg woodland-ink max-w-3xl mx-auto woodland-line">
            {pageText.intro}
          </p>
          <p className="woodland-copy mt-2">{t("common.detail.illustrativeLocation")}</p>
        </div>
      </section>

      {/* Dark Rooted Section: Lake Showcase + Interactive Species Cards */}
      <section className="woodland-page py-16 sm:py-20 px-6">
        <div className="mx-auto max-w-6xl space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <img
                src={lake}
                alt={pageText.lakeAlt || "Lake"}
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-black/10 dark:border-white/10 shadow-xl"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="woodland-copy uppercase tracking-[0.2em] woodland-ink ">
                {pageText.badge || "BIODIVERSITY & HABITATS"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-normal woodland-line woodland-ink ">
                {pageText.keyFeaturesHeading || "Key features of our ecosystem:"}
              </h2>
              <ul className="space-y-4 woodland-copy woodland-ink  woodland-line">
                {features.map((feat, idx) => (
                  <li
                    key={feat.id || idx}
                    className="p-4 rounded-xl woodland-surface border border-black/10 dark:border-white/10"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 [&>div:nth-child(2)]:contents [&>div:nth-child(2)>p]:col-span-2">
                      <div>
                        <strong className="woodland-ink  font-normal">
                          {feat.label}
                        </strong>{" "}
                        <span>{feat.text}</span>
                      </div>
                      {narration(feat.id || featureIds[idx], `${feat.label} ${feat.text}`, feat.label.replace(/\s*:\s*$/, ""))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3 Flip / Interactive Wildlife Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {speciesCards.map((sp) => (
              <div
                key={sp.id}
                className="group relative min-h-80 rounded-2xl overflow-hidden border border-black/15 dark:border-white/15 shadow-lg flex flex-col justify-between gap-4 p-5"
              >
                {hasRecordings ? (
                  <DetailTrigger
                    title={sp.title}
                    data-cy={`detail-open-${sp.id}`}
                    onClick={(event) => setSelection({ id: sp.id, opener: event.currentTarget })}
                    className="absolute inset-0 cursor-zoom-in rounded-2xl focus-visible:-outline-offset-4"
                  >
                    <img src={sp.img} alt={pageText.detailImageAlts?.[sp.id] || sp.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </DetailTrigger>
                ) : (
                  <img src={sp.img} alt={pageText.detailImageAlts?.[sp.id] || sp.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />

                <div className="pointer-events-none relative z-10 flex justify-end text-right woodland-ink [&_button]:pointer-events-auto">
                  {narration(sp.id, sp.text, sp.title, "lightImage")}
                </div>

                <div className="pointer-events-none relative z-10 woodland-photo-copy rounded-xl p-3">
                  <h3 className="text-xl font-normal woodland-ink mb-1.5">
                    {sp.title}
                  </h3>
                  <p className="woodland-copy woodland-ink woodland-line">
                    {sp.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flora, Fauna, and Fungi Section (Rooted Cards) */}
      <section className="py-16 px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.id || idx}
              className="woodland-surface p-8 rounded-2xl border border-black/10 dark:border-white/10 shadow-md flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 [&>div]:contents [&>div>p]:col-span-2">
                  {hasRecordings ? (
                    <DetailTrigger
                      title={pillar.title}
                      data-cy={`detail-open-${pillar.id}`}
                      onClick={(event) => setSelection({ id: pillar.id, opener: event.currentTarget })}
                      className="inline-flex items-center gap-2 justify-self-start rounded-lg px-1.5 woodland-action"
                    >
                      <span aria-hidden="true">{pillarIcons[pillar.id]}</span>
                      {pillarImages[pillar.id] && (
                        <img src={pillarImages[pillar.id]} alt={pageText.detailImageAlts[pillar.id]} className="h-11 w-14 rounded object-cover" />
                      )}
                    </DetailTrigger>
                  ) : (
                    pillarIcons[pillar.id]
                  )}
                  {narration(pillar.id, pillar.text, pillar.title)}
                </div>
                <h3 className="text-2xl font-normal woodland-ink  mb-3">
                  {pillar.title}
                </h3>
                <p className="woodland-copy woodland-ink  woodland-line">
                  {pillar.text}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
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
            </div>
          ))}
        </div>
      </section>
      {hasRecordings && selection && detailTitle && (
        <DetailDialog
          dialogId="ecosystem-detail-dialog"
          opener={selection.opener}
          onClose={() => setSelection(null)}
          closeLabel={t("common.tts.close")}
          title={detailTitle}
          category={selectedDeer?.category}
          image={selectedSpecies?.img || pillarImages[selection.id]}
          imageAlt={pageText.detailImageAlts[selection.id]}
          imageUnavailable={t("common.detail.imageUnavailable")}
          paragraphs={selectedDeer?.paragraphs || pageText.details[selection.id]}
          narration={(
            <SectionAudioButton
              pageId={selectedDeer ? "about" : "ecosystem"}
              sectionId={selectedDeer ? "spotlight-deer-detail" : `${selection.id}-detail`}
              sectionTitle={detailTitle}
              recordings={sectionRecordings}
            />
          )}
        />
      )}
    </div>
  );
};

export default Ecosystem;
