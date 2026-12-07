/**
 * @file ImageAudioButton.jsx
 * @description The Image Audio Button shown with an Image that has an Image Audio
 * Description. Activating it plays the prerecorded description; activating it again
 * during playback stops it.
 *
 * Author: Moneab Milad (DEFCON)
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * Jira: SCRUM-9, SCRUM-10, SCRUM-11 | SRS: [ID 103], [ID 305], [ID 307], [ID 317]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - React Icons: https://react-icons.github.io/react-icons/
 *
 * Notes:
 * - Show exactly one of these per Image that has an Image Audio Description.
 * - Playback goes through the shared player in PrerecordedAudioContext, so starting
 *   one recording stops any other.
 * - If the recording is missing or fails, a short notice replaces any sound (no
 *   text-to-speech); it stays until the visitor activates a button again.
 * - The file comes from the Selected Language (see src/audio/imageAudio.js). With no
 *   file for that language (Mi'kmaq has none) the notice shows and nothing plays.
 *   Changing the language stops a description that is playing.
 * - Uses the shared narration button presentation ([ID 317]).
 */

import { useId, useLayoutEffect } from "react";
import NarrationButton from "./NarrationButton";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { useLanguage } from "../context/LanguageContext";
import { getImageAudioSrc } from "../audio/imageAudio";
import { useText } from "../i18n/useText";

/**
 * Purpose: Play or stop the Image Audio Description for one Image.
 *
 * Parameters:
 * - imageId: short id of the Image (string)
 * - imageTitle: optional localized title for pages with multiple image controls
 * - src: optional path overriding the language lookup (string)
 * - onUnavailable: optional function called if the recording cannot play
 */
export default function ImageAudioButton({ imageId, imageTitle, src, onUnavailable, localReview = false }) {
  const t = useText();
  const { language } = useLanguage();
  const { activeId, playingId, unavailableId, toggle, stop } = usePrerecordedAudio();
  const id = `image:${imageId}`;
  const noticeId = useId();
  const playing = playingId === id;
  const active = activeId === id;
  const unavailable = unavailableId === id;
  const localFile = localReview && typeof __WOODLAND_LOCAL_SECTION_AUDIO__ !== "undefined" && __WOODLAND_LOCAL_SECTION_AUDIO__ &&
    ["about", "mission", "vision", "gallery-1", "gallery-2", "gallery-3", "gallery-4"].includes(imageId) &&
    ["en", "fr"].includes(language)
    ? `/local-audio/images/${imageId}_${language}.mp3`
    : null;
  const file = language === "mic" ? null : src || localFile || getImageAudioSrc(imageId, language);
  const action = t(active ? "common.imageAudio.stop" : "common.imageAudio.play");

  useLayoutEffect(() => () => stop(id), [id, file, stop]);

  // Play the file, or just show the notice when there is none for this language
  const handleClick = () => {
    toggle(id, file, { onUnavailable });
  };

  return (
    <>
      <NarrationButton
        label={imageTitle ? `${action}: ${imageTitle}` : action}
        playing={playing}
        pending={active && !playing}
        unavailable={!file || unavailable}
        aria-disabled={!file || undefined}
        aria-pressed={active}
        aria-describedby={unavailable ? noticeId : undefined}
        data-cy={`image-audio-button-${imageId}`}
        onClick={handleClick}
      />
      {unavailable && (
        <p id={noticeId} role="status" lang={language === "mic" ? "en" : undefined} className="text-lg leading-[1.2]" data-cy={`image-audio-unavailable-${imageId}`}>
          {t("common.imageAudio.unavailable")}
        </p>
      )}
    </>
  );
}
