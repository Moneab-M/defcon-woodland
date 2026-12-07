/**
 * Shared section narration control and unavailable status.
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * COTS: React (https://react.dev/)
 */
import { useId, useLayoutEffect } from "react";
import { getLocalSectionAudioSrc, getSectionAudioId, getSectionAudioSrc } from "../audio/sectionAudio";
import { useLanguage } from "../context/LanguageContext";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { useText } from "../i18n/useText";
import NarrationButton from "./NarrationButton";

// Tests can supply a recording manifest to control availability.
export default function SectionAudioButton({
  pageId, sectionId, sectionTitle, recordings, tone, className, readLabel,
  noticeClassName = "text-lg leading-[1.2]", testId,
}) {
  const { language } = useLanguage();
  const t = useText();
  const { activeId, playingId, unavailableId, toggle, stop } = usePrerecordedAudio();
  const id = getSectionAudioId(pageId, sectionId);
  const noticeId = useId();
  const localSrc = recordings === undefined ? getLocalSectionAudioSrc(pageId, sectionId, language) : null;
  const src = localSrc ?? getSectionAudioSrc(pageId, sectionId, language, recordings);
  const playing = playingId === id;
  const active = activeId === id;
  const unavailable = !src || unavailableId === id;
  const action = active ? t("common.sectionAudio.stop") : t("common.sectionAudio.play");
  const label = (!active && readLabel) || (sectionTitle ? `${action}: ${sectionTitle}` : action);

  useLayoutEffect(() => () => stop(id), [id, src, stop]);

  return (
    <div>
      <NarrationButton
        label={label}
        tone={tone}
        className={className}
        playing={playing}
        pending={active && !playing}
        unavailable={unavailable}
        aria-pressed={active}
        aria-disabled={!src || undefined}
        aria-describedby={unavailable ? noticeId : undefined}
        data-cy={testId || `section-audio-${pageId}-${sectionId}`}
        data-section-audio-id={id}
        onClick={() => toggle(id, src)}
      />
      <p id={noticeId} role="status" lang={language === "mic" ? "en" : undefined} className={unavailable ? noticeClassName : "sr-only"}>
        {unavailable ? t("common.sectionAudio.unavailable") : ""}
      </p>
    </div>
  );
}
