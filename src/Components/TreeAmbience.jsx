import { useLayoutEffect, useRef, useState } from "react";
import { createForestSoundscape } from "../audio/forestSoundscape";
import { NARRATION_AMBIENT_MULTIPLIER, usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { useText } from "../i18n/useText";

export default function TreeAmbience() {
  const t = useText();
  const { playingId } = usePrerecordedAudio();
  const soundscape = useRef(null);
  const [on, setOn] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const output = volume * (playingId ? NARRATION_AMBIENT_MULTIPLIER : 1);

  useLayoutEffect(() => {
    if (soundscape.current) soundscape.current.output.gain.value = output;
  }, [output]);

  useLayoutEffect(() => () => {
    soundscape.current?.close();
    soundscape.current = null;
  }, []);

  function toggle() {
    if (soundscape.current) {
      soundscape.current.close();
      soundscape.current = null;
      setOn(false);
      return;
    }
    setUnavailable(false);
    try {
      const current = createForestSoundscape(380, output);
      soundscape.current = current;
      setOn(true);
      current.ready.catch(() => {
        if (soundscape.current !== current) return;
        current.close();
        soundscape.current = null;
        setOn(false);
        setUnavailable(true);
      });
    } catch {
      setUnavailable(true);
    }
  }

  return (
    <div>
      <button type="button" className="woodland-action tree-choice" data-cy="tree-ambient"
        aria-pressed={on} onClick={toggle}>
        {t("trees.adventure.ambient")}
      </button>
      {on && (
        <label className="tree-volume">
          {t("trees.adventure.ambientVolume")}
          <input type="range" min={0} max={1} step={0.05} className="woodland-range"
            value={volume} onChange={(event) => setVolume(Number(event.target.value))}
            data-cy="tree-ambient-volume" />
        </label>
      )}
      {unavailable && <p role="status">{t("trees.adventure.ambientUnavailable")}</p>}
    </div>
  );
}
