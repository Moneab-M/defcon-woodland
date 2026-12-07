/**
 * Shared playback for English and French section, image and tree narration.
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * COTS: React Context (https://react.dev/reference/react/createContext)
 * Jira: SCRUM-9 | SRS: [ID 103], [ID 307]
 */
import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useInRouterContext, useLocation } from "react-router-dom";
import { useLanguage } from "./LanguageContext";

const PrerecordedAudioContext = createContext(null);
export const NARRATION_AMBIENT_MULTIPLIER = 0.2;

function StopOnNavigation({ stop }) {
  const location = useLocation();
  useLayoutEffect(() => () => stop(), [location, stop]);
  return null;
}

export function PrerecordedAudioProvider({ children }) {
  const { language } = useLanguage();
  const inRouter = useInRouterContext();
  const active = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const [pausedId, setPausedId] = useState(null);
  const [unavailableId, setUnavailableId] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);

  // Scoped cleanup lets dialogs and changing content release only their own audio.
  const stop = useCallback((id) => {
    const attempt = active.current;
    if (attempt && (id === undefined || attempt.id === id)) {
      active.current = null;
      attempt.release?.();
      setActiveId(null);
      setPlayingId(null);
      setPausedId(null);
      setCurrentTime(0);
    }
    setUnavailableId((previous) => (id === undefined || previous === id ? null : previous));
  }, []);

  const start = useCallback((id, play, { onUnavailable, onEnded, restart = false } = {}) => {
    const sameAttempt = active.current?.id === id;
    stop();
    if (sameAttempt && !restart) return;

    const markUnavailable = () => {
      setUnavailableId(id);
      onUnavailable?.();
    };
    if (!play) {
      markUnavailable();
      return;
    }

    const attempt = { id };
    active.current = attempt;
    setActiveId(id);
    const started = () => {
      if (active.current === attempt) setPlayingId(id);
    };
    const suspended = () => {
      if (active.current === attempt) setPlayingId(null);
    };
    const finish = (failed) => {
      if (active.current !== attempt) return;
      stop(id);
      if (failed) markUnavailable();
      else onEnded?.();
    };

    try {
      play(attempt, started, suspended, finish);
    } catch {
      finish(true);
    }
  }, [stop]);

  const toggle = useCallback((id, src, options) => {
    start(id, (language === "en" || language === "fr") && src ? (attempt, started, suspended, finish) => {
      // A media element belongs to a single attempt, including across retries.
      const audio = options?.mediaElement || new Audio();
      attempt.audio = audio;
      if (Number.isFinite(options?.volume)) audio.volume = Math.max(0, Math.min(1, options.volume));
      attempt.release = () => {
        audio.onended = audio.onerror = audio.onplaying = audio.onwaiting = audio.onpause = audio.ontimeupdate = null;
        audio.pause();
        audio.removeAttribute?.("src");
        audio.load?.();
      };
      audio.onended = () => finish(false);
      audio.onerror = () => finish(true);
      audio.onplaying = () => { if (!attempt.paused) started(); };
      audio.onwaiting = audio.onpause = suspended;
      audio.ontimeupdate = () => {
        if (active.current === attempt) setCurrentTime(audio.currentTime || 0);
      };
      audio.src = src;
      attempt.resume = () => {
        attempt.paused = false;
        setPausedId(null);
        const run = (attempt.playRun || 0) + 1;
        attempt.playRun = run;
        try {
          audio.play()?.then(
            () => { if (attempt.playRun === run && !attempt.paused) started(); },
            () => { if (attempt.playRun === run && !attempt.paused) finish(true); }
          );
        } catch { if (!attempt.paused) finish(true); }
      };
      attempt.resume();
    } : null, options);
  }, [language, start]);

  // Scoped transport controls are opt-in; existing section and image buttons
  // retain their original play/stop behaviour.
  const pauseRecording = useCallback((id) => {
    const attempt = active.current;
    if (attempt?.id !== id || !attempt.audio) return false;
    attempt.paused = true;
    attempt.playRun = (attempt.playRun || 0) + 1;
    attempt.audio.pause();
    setPlayingId(null);
    setPausedId(id);
    return true;
  }, []);
  const resumeRecording = useCallback((id) => {
    const attempt = active.current;
    if (attempt?.id !== id || !attempt.audio) return false;
    attempt.resume();
    return true;
  }, []);
  const setRecordingVolume = useCallback((id, volume) => {
    const attempt = active.current;
    if (attempt?.id !== id || !attempt.audio || !Number.isFinite(volume)) return;
    attempt.audio.volume = Math.max(0, Math.min(1, volume));
  }, []);

  useLayoutEffect(() => () => stop(), [language, stop]);

  const value = useMemo(
    () => ({ activeId, playingId, pausedId, unavailableId, currentTime, toggle, stop, pauseRecording, resumeRecording, setRecordingVolume }),
    [activeId, playingId, pausedId, unavailableId, currentTime, toggle, stop, pauseRecording, resumeRecording, setRecordingVolume]
  );

  return (
    <PrerecordedAudioContext.Provider value={value}>
      {inRouter && <StopOnNavigation stop={stop} />}
      {children}
    </PrerecordedAudioContext.Provider>
  );
}

export function usePrerecordedAudio() {
  const context = useContext(PrerecordedAudioContext);
  if (!context) {
    throw new Error("usePrerecordedAudio must be used inside <PrerecordedAudioProvider>");
  }
  return context;
}
