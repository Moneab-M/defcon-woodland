/** Opt-in GPS storytelling. No location storage, new coordinates or TTS. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useText } from "../i18n/useText";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { getTreeAudio } from "../talkingTrees/treeAudio";
import { getSectionAudioSrc, getLocalSectionAudioSrc } from "../audio/sectionAudio";
import TreeKnotHole from "./TreeKnotHole";
import { WoodlandScenery } from "./TreeAdventure";
import usePageVisibility from "./usePageVisibility";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

// Original, short tapered tone. Starts only in the consent click; the same
// media element is reused to improve (not guarantee) mobile autoplay support.
const WELCOME = "data:audio/wav;base64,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";
const WELCOME_ID = "trail:welcome";

export default function ImmersiveTrail({ language, enabled, nearestPoi, nearbyTree, getTreeText, onStart, onExit }) {
  const t = useText();
  const fr = language === "fr";
  const { activeId, playingId, unavailableId, toggle, stop, pauseRecording, resumeRecording, setRecordingVolume } = usePrerecordedAudio();
  const [landmarks, setLandmarks] = useState(false);
  const [story, setStory] = useState(null);
  const [heard, setHeard] = useState([]);
  const [paused, setPaused] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [motion, setMotion] = useState(true);
  const [reaction, setReaction] = useState(null);
  const reduced = usePrefersReducedMotion();
  const visible = usePageVisibility();
  const animate = motion && !reduced && visible;
  const mediaRef = useRef(null);
  const ownedId = useRef(null);
  const attempted = useRef(new Set());
  const startButton = useRef(null);
  const wasEnabled = useRef(false);
  const restoreStartFocus = useRef(false);

  function release() {
    if (ownedId.current) stop(ownedId.current);
    ownedId.current = null;
    mediaRef.current = null;
  }
  // Strictly scoped cleanup: never stops unrelated manually selected audio.
  useLayoutEffect(() => () => {
    if (ownedId.current) stop(ownedId.current);
    ownedId.current = null;
    mediaRef.current = null;
  }, [stop]);
  useLayoutEffect(() => {
    if (enabled) wasEnabled.current = true;
    else if (wasEnabled.current) {
      wasEnabled.current = false;
      release();
      setStory(null);
      setPaused(false);
    }
    if (!enabled && restoreStartFocus.current) {
      restoreStartFocus.current = false;
      startButton.current?.focus();
    }
  }, [enabled]);

  // Build candidates from the existing map/tree association, not new GPS data.
  const candidate = nearbyTree ? {
    id: `trail:tree:${nearbyTree.id}`,
    tree: nearbyTree,
    name: t(`trees.species.${nearbyTree.species}.name`),
    src: getTreeAudio(nearbyTree.id, language)?.src,
  } : landmarks && nearestPoi ? {
    id: `trail:poi:${nearestPoi.id}`,
    name: getTreeText(nearestPoi.id)?.name,
    text: getTreeText(nearestPoi.id)?.tts,
    src: getSectionAudioSrc("map", nearestPoi.id, language) ?? getLocalSectionAudioSrc("map", nearestPoi.id, language),
  } : null;

  function startStory(next) {
    if (!next) return;
    attempted.current.add(next.id);
    setStory(next);
    setPaused(false);
    ownedId.current = next.id;
    setReaction({ state: "welcome" });
    toggle(next.id, next.src, {
      restart: true,
      mediaElement: mediaRef.current,
      volume,
      onEnded: () => setReaction({ state: "complete" }),
    });
  }

  // Never interrupt another story. Reconsider the current GPS fix only after
  // the shared player is idle. Once attempted, a story requires manual replay.
  useEffect(() => {
    if (!enabled || !candidate || activeId || attempted.current.has(candidate.id)) return;
    startStory(candidate);
  }, [enabled, candidate?.id, candidate?.src, activeId]);
  useEffect(() => {
    if (story?.id && playingId === story.id) {
      setHeard(old => old.includes(story.id) ? old : [...old, story.id]);
    }
    if (story && activeId !== story.id) setPaused(false);
  }, [story, playingId, activeId]);

  function begin() {
    attempted.current.clear();
    setHeard([]);
    setStory(null);
    setPaused(false);
    mediaRef.current = new Audio();
    ownedId.current = WELCOME_ID;
    toggle(WELCOME_ID, WELCOME, { restart: true, mediaElement: mediaRef.current, volume });
    onStart();
  }
  function end() {
    restoreStartFocus.current = true;
    release();
    setStory(null);
    setPaused(false);
    onExit();
  }
  const playing = !!story && playingId === story.id;
  const active = !!story && activeId === story.id;
  const failed = !!story && unavailableId === story.id;
  const facts = story?.tree ? t(`trees.species.${story.tree.species}.facts`) : [];
  const lines = story?.tree ? [t(`trees.species.${story.tree.species}.greeting`), ...(Array.isArray(facts) ? facts : [])] : [story?.text].filter(Boolean);
  const buttonClass = "woodland-action rounded-full px-4 py-2";
  return (
    <section className="mx-auto max-w-6xl mb-4 woodland-surface woodland-status border rounded-2xl p-4 space-y-3" data-cy="immersive-trail">
      <h2 className="text-2xl font-normal">{fr ? "Le sentier du boisé vivant" : "The Living Woodland Trail"}</h2>
      <p className="woodland-copy">{fr ? "Activez ce mode pour écouter automatiquement les histoires près des arbres. Restez sur les sentiers balisés." : "Start this mode to hear stories automatically near trees. Stay on marked trails."}</p>
      <p className="woodland-copy">{fr ? "Les positions sont approximatives. Gardez cette page ouverte. Le GPS et la lecture automatique peuvent être limités par votre appareil." : "Locations are approximate. Keep this page open. Your device may limit GPS and automatic playback."}</p>
      <label className="flex items-center gap-3 min-h-[44px] woodland-copy">
        <input type="checkbox" className="w-6 h-6" checked={landmarks} onChange={e => setLandmarks(e.target.checked)} data-cy="trail-landmarks" />
        {fr ? "Inclure les histoires des lieux historiques et naturels" : "Include historical and natural landmark stories"}
      </label>
      {!enabled ? (
        <button type="button" ref={startButton} className={buttonClass} onClick={begin} data-cy="trail-start">{fr ? "Commencer le sentier immersif" : "Start Immersive Trail"}</button>
      ) : (
        <>
          <button type="button" className={buttonClass} onClick={end} data-cy="trail-exit">{fr ? "Quitter le sentier immersif" : "Exit Immersive Trail"}</button>
          <p role="status" className="woodland-copy" data-cy="trail-progress">{fr ? "Histoires découvertes" : "Stories discovered"}: {heard.length}</p>
          {!story && <p role="status" className="woodland-copy" data-cy="trail-waiting">{fr ? "Promenez-vous sur le sentier pour découvrir une histoire." : "Walk along the trail to discover a story."}</p>}
          {story && (
            <div className="woodland-page rounded-xl p-4 space-y-3" data-cy="trail-story">
              <h3 className="text-xl font-normal" role="status">{story.name}</h3>
              {story.tree && (
                <div className="tree-trail-presentation">
                  <div className="tree-scene tree-scene-compact" data-species={story.tree.species}
                    data-motion={animate ? "on" : "off"} data-cy="trail-tree-scene">
                    <WoodlandScenery species={story.tree.species} />
                    <TreeKnotHole key={story.tree.id} species={story.tree.species} speaking={playing}
                      playback={paused && active ? "paused" : undefined} reaction={reaction}
                      animate={animate} interactive className="tree-scene-character" />
                  </div>
                  <div>
                    <p className="woodland-copy">{lines[0]}</p>
                    <label className="tree-motion-setting">
                      <input type="checkbox" className="woodland-range" checked={motion && !reduced} disabled={reduced}
                        onChange={(event) => setMotion(event.target.checked)} />
                      {t("trees.adventure.motion")}
                    </label>
                  </div>
                </div>
              )}
              <p role="status" className="woodland-copy" data-cy="trail-playback-state">{failed ? (fr ? "Lecture indisponible. Essayez de relancer l’histoire." : "Playback unavailable. Try replaying the story.") : playing ? (fr ? "Lecture en cours" : "Now playing") : paused && active ? (fr ? "En pause" : "Paused") : active ? (fr ? "Chargement…" : "Loading…") : (fr ? "Histoire prête à réécouter" : "Story ready to replay")}</p>
              <div className="flex flex-wrap gap-3">
                {active && <button type="button" className={buttonClass} data-cy="trail-pause" onClick={() => {
                  if (paused) { if (resumeRecording(story.id)) setPaused(false); }
                  else if (pauseRecording(story.id)) setPaused(true);
                }}>{paused ? (fr ? "Reprendre" : "Resume") : (fr ? "Pause" : "Pause")}</button>}
                <button type="button" className={buttonClass} data-cy="trail-replay" onClick={() => startStory(story)}>{fr ? "Réécouter" : "Replay"}</button>
                {active && <button type="button" className={buttonClass} data-cy="trail-stop" onClick={() => { stop(story.id); setPaused(false); }}>{fr ? "Arrêter" : "Stop"}</button>}
              </div>
              <label className="flex flex-wrap items-center gap-3 min-h-[44px] woodland-copy">
                {fr ? "Volume" : "Volume"}
                <input type="range" min="0" max="1" step="0.05" value={volume} className="min-h-[44px]" data-cy="trail-volume" onChange={e => {
                  const value = Number(e.target.value); setVolume(value);
                  if (ownedId.current) setRecordingVolume(ownedId.current, value);
                }} />
              </label>
              <details><summary className="cursor-pointer min-h-[44px] woodland-copy">{t("trees.audio.transcript")}</summary>
                {lines.map((line, i) => <p key={i} className="woodland-copy mt-2">{line}</p>)}
              </details>
              {story.tree && <Link className="woodland-action inline-flex items-center rounded-full px-4 py-2" to={`/trees/${story.tree.id}`}>{t("trees.nearby.meet")}</Link>}
            </div>
          )}
        </>
      )}
    </section>
  );
}
