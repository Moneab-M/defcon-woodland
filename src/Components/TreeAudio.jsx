/**
 * @file TreeAudio.jsx
 * @description Plays a Talking Tree's prerecorded audio, with captions while it plays
 * and a full transcript that is always available.
 *
 * Author: Moneab Milad (DEFCON)
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * Jira: SCRUM-57 | SRS: Talking Tree, [ID 103], [ID 307], [ID 317]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - React Icons: https://react-icons.github.io/react-icons/
 *
 * Notes:
 * - Prerecorded MP3 only, through the shared player. Never text-to-speech and never
 *   another language's recording. Nothing plays until the visitor taps the button.
 * - With no recording for the Selected Language a gentle notice shows and nothing
 *   plays; the transcript stays readable. Changing the language stops playback.
 * - The line being spoken is marked with aria-current and an underline (not colour).
 */

import { useEffect, useId, useLayoutEffect, useState } from "react";
import NarrationButton from "./NarrationButton";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { useLanguage } from "../context/LanguageContext";
import { getTreeAudio } from "../talkingTrees/treeAudio";
import { useText } from "../i18n/useText";

/**
 * Purpose: Play or stop one tree's recording and show its captions and transcript.
 *
 * Parameters:
 * - tree: an entry from TALKING_TREES ({ id, species, ... })
 * - audioOverride: optional { src, cues } used instead of the manifest (for tests)
 * - onSpeakingChange: optional function called with true/false as playback starts/ends
 */
export default function TreeAudio({
  tree, audioOverride, onSpeakingChange, onPlaybackStateChange, onStoryEnd, transport = false,
}) {
  const t = useText();
  const { language } = useLanguage();
  const {
    activeId, playingId, pausedId, unavailableId, currentTime, toggle, stop,
    pauseRecording, resumeRecording, setRecordingVolume,
  } = usePrerecordedAudio();
  const [volume, setVolume] = useState(0.8);
  const id = `tree:${tree.id}`;
  const playing = playingId === id;
  const active = activeId === id;
  const paused = pausedId === id;
  const audio = language === "mic" ? null : audioOverride || getTreeAudio(tree.id, language);
  const showNotice = !audio || unavailableId === id;
  const action = t(active ? "trees.audio.stop" : "trees.audio.play");
  const treeName = t(`trees.species.${tree.species}.name`);
  const noticeId = useId();

  // Greeting then facts, in the Selected Language (line 0 is the greeting)
  const facts = t(`trees.species.${tree.species}.facts`);
  const lines = [t(`trees.species.${tree.species}.greeting`), ...(Array.isArray(facts) ? facts : [])];
  const playbackState = playing ? "speaking" : paused ? "paused" : active ? "loading"
    : unavailableId === id ? "unavailable" : "idle";
  const play = (restart = false) => {
    toggle(id, audio?.src, { restart, volume: transport ? volume : undefined, onEnded: onStoryEnd });
  };

  // Tell the page whether this tree is speaking
  useEffect(() => {
    if (onSpeakingChange) onSpeakingChange(playing);
  }, [playing, onSpeakingChange]);
  useLayoutEffect(() => {
    onPlaybackStateChange?.(playbackState);
  }, [playbackState, onPlaybackStateChange]);

  useLayoutEffect(() => () => stop(id), [id, audio?.src, stop]);

  // Which line is being spoken now (index into lines), or -1
  const cues = audio && Array.isArray(audio.cues) ? audio.cues : null;
  const currentCue = playing && cues ? cues.find((c) => currentTime >= c.start && currentTime < c.end) : null;
  const currentLine = currentCue ? currentCue.line : -1;

  return (
    <div className="w-full flex flex-col items-start gap-3" data-cy="tree-audio">
      <div className="flex flex-wrap items-center gap-2" role={transport ? "group" : undefined}
        aria-label={transport ? t("trees.adventure.fullStory") : undefined}>
        <NarrationButton
          label={`${action}: ${treeName}`}
          playing={playing}
          pending={active && !playing && !paused}
          unavailable={showNotice}
          paused={paused}
          aria-pressed={active}
          aria-disabled={!audio ? "true" : undefined}
          aria-describedby={showNotice ? noticeId : undefined}
          data-cy="tree-audio-button"
          onClick={() => play()}
        />
        {transport && audio && (
          <>
            {active && (
              <button type="button" className="woodland-action rounded-full px-3" data-cy="tree-audio-pause"
                onClick={() => { if (paused) resumeRecording(id); else pauseRecording(id); }}>
                {t(paused ? "trees.adventure.resume" : "trees.adventure.pause")}
              </button>
            )}
            <button type="button" className="woodland-action rounded-full px-3" data-cy="tree-audio-replay"
              onClick={() => play(true)}>{t("trees.adventure.replay")}</button>
          </>
        )}
      </div>
      {transport && audio && (
        <label className="tree-volume">
          {t("trees.adventure.storyVolume")}
          <input type="range" className="woodland-range" min={0} max={1} step={0.05} value={volume}
            data-cy="tree-audio-volume" onChange={(event) => {
              const next = Number(event.target.value);
              setVolume(next);
              setRecordingVolume(id, next);
            }} />
        </label>
      )}
      {showNotice && (
        <p id={noticeId} lang={language === "mic" ? "en" : undefined} className="text-lg woodland-line" data-cy="tree-audio-unavailable">
          {t("trees.audio.unavailable")}
        </p>
      )}
      {/* Live region: empty until the visitor activates the button, then announces the notice */}
      <p role="status" lang={language === "mic" ? "en" : undefined} className="sr-only" data-cy="tree-audio-status">
        {unavailableId === id ? t("trees.audio.unavailable") : transport && active
          ? t(`trees.adventure.playback.${playbackState}`) : ""}
      </p>
      {playing && (
        <div role="group" aria-label={t("trees.audio.captionsLabel")} className="text-lg woodland-line" data-cy="tree-captions">
          {cues
            ? currentLine >= 0 && lines[currentLine] !== undefined && (
                <p aria-current="true" className="underline underline-offset-4" data-cy="tree-caption-line">
                  {lines[currentLine]}
                </p>
              )
            : lines.map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
        </div>
      )}
      <details className="w-full" data-cy="tree-transcript" onToggle={(event) => {
        if (!event.currentTarget.open) stop(id);
      }}>
        <summary className="cursor-pointer min-h-[44px] flex items-center text-lg woodland-line">
          {t("trees.audio.transcript")}
        </summary>
        <div className="text-lg woodland-line flex flex-col gap-2 pt-2">
          {lines.map((line, i) => (
            <p key={i} data-cy="tree-transcript-line">{line}</p>
          ))}
        </div>
      </details>
    </div>
  );
}
