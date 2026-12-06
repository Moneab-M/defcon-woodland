import { useId, useLayoutEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";
import { getTreeTopicAudio, TREE_TOPICS } from "../talkingTrees/treeAudio";
import { useText } from "../i18n/useText";
import TreeAudio from "./TreeAudio";
import TreeKnotHole from "./TreeKnotHole";
import TreeAmbience from "./TreeAmbience";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import usePageVisibility from "./usePageVisibility";
import "./TreeAdventure.css";

const FEATURES = ["foliage", "bark", "branches"];

export function WoodlandScenery({ species }) {
  return (
    <svg viewBox="0 0 500 420" preserveAspectRatio="xMidYMid slice" className="tree-scenery" aria-hidden="true" focusable="false">
      <circle className="tree-scenery-sun" cx="310" cy="110" r="71" />
      <path className="tree-scenery-rays" d="M321 35 118 362 251 362 359 42Z M302 39 24 359 69 359 329 36Z" />
      <path className="tree-scenery-distance" d="M0 215Q85 161 155 210T318 198T500 211V420H0Z" />
      <path className="tree-scenery-distance" d="M28 236V112l-17 14 20-31L40 69l11 30 19 29-17-11v119zm55 5v-97l-13 7 15-25 10-26 8 25 18 22-17-5v101zm292 0V118l-19 14 22-34 11-34 12 34 21 30-18-9v126zm58 14V163l-18 12 18-29 11-29 13 31 17 27-16-12v87z" />
      <path className="tree-scenery-middle" d="M0 267q91-57 167-21 43 19 86 5 110-26 247 23v146H0Z" />
      <path className="tree-scenery-edge" d="M0 0h35q7 49-1 102T38 249L28 370H0ZM500 0h-42q-3 62 9 130t-4 138l8 109h29Z" />
      <path className="tree-scenery-branches" d="M16 159q49-43 74-107M25 114Q58 96 89 90M477 186q-21-59-68-90M478 126q-14-44-7-92" />
      <path className="tree-scenery-ground" d="M0 355q115-31 222-12 118-27 278 35v42H0Z" />
      <path className="tree-scenery-foreground" d="M0 420v-54q18 14 34 37-2-22-17-36 31 10 44 35-3-25-24-38 44 4 67 41l39 15zM500 420v-57q-20 20-35 42 1-28 17-42-29 11-46 39 5-26 24-42-46 13-69 50l-20 10z" />
      {species === "redMaple" || species === "yellowBirch" ? (
        <path className="tree-scenery-species" d="M70 383q-19-16-8-28 16 4 21 19 0-13 13-17 7 16-15 25zM408 390q5-17 25-18-1 13-17 17 13-4 20 4-15 10-28-3Z" />
      ) : (
        <path className="tree-scenery-species" d="M46 387q17-20 36-25m-28 20-4-16m15 10 2-21m12 10 10-14m352 39q-16-21-35-29m28 20 5-14m-16 10-2-20m-11 14-9-13"
          fill="none" strokeWidth="3" strokeLinecap="round" />
      )}
      <g className="tree-scenery-drift">
        <path d="M100 145q-8-6-6-14 12 2 12 13zM394 171q9-12 18-7-5 10-18 7zM334 93q1-8 8-9 3 8-8 9z" />
        {species === "redMaple" && (
          <path className="tree-scenery-maple-leaf" d="M396 112l-5-5 3-1-1-5 5 2 3-6 3 6 6-2-2 5 3 1-8 5-1 4-2-3z" />
        )}
      </g>
    </svg>
  );
}

export default function TreeAdventure({ tree }) {
  const t = useText();
  const { language } = useLanguage();
  const { activeId, playingId, pausedId, unavailableId, toggle, stop,
    pauseRecording, resumeRecording, setRecordingVolume } = usePrerecordedAudio();
  const [topicVolume, setTopicVolume] = useState(0.8);
  const [selected, setSelected] = useState(null);
  const [discovered, setDiscovered] = useState(() => new Set());
  const [feature, setFeature] = useState(null);
  const [reaction, setReaction] = useState(null);
  const [playback, setPlayback] = useState("idle");
  const [motion, setMotion] = useState(true);
  const reduced = usePrefersReducedMotion();
  const visible = usePageVisibility();
  const animate = motion && !reduced && visible;
  const progressId = useId();
  const dialogueId = useId();
  const featureId = useId();

  const species = tree.species;
  const speciesText = `trees.adventure.species.${species}`;
  const name = t(`trees.species.${species}.name`);
  const greeting = t(`trees.species.${species}.greeting`);
  const facts = t(`trees.species.${species}.facts`);
  const evergreen = species === "redSpruce" || species === "whitePine";
  const completed = discovered.size === TREE_TOPICS.length;
  const movementLabel = t("trees.adventure.motion");

  const topicAudioId = (topic) => `tree-topic:${tree.id}:${topic}`;
  const selectedId = selected ? topicAudioId(selected) : null;
  const selectedAudio = selected ? getTreeTopicAudio(tree.id, selected, language) : null;
  const topicActive = selectedId !== null && activeId === selectedId;
  const topicPlaying = topicActive && playingId === selectedId;
  const topicPaused = topicActive && pausedId === selectedId;
  const topicUnavailable = selectedId !== null && unavailableId === selectedId;
  const topicState = topicPlaying ? "speaking" : topicPaused ? "paused" : topicActive ? "loading" : "idle";
  const characterPlayback = topicActive ? topicState : playback;

  // Scope cleanup to this tree's topic IDs. The provider also stops on route/language changes.
  useLayoutEffect(() => () => {
    TREE_TOPICS.forEach((topic) => stop(`tree-topic:${tree.id}:${topic}`));
  }, [tree.id, language, stop]);

  function playTopic(topic, celebrate = false) {
    const audio = getTreeTopicAudio(tree.id, topic, language);
    if (!audio) return; // Production remains written-only until publication approval.
    toggle(topicAudioId(topic), audio.src, {
      restart: true, volume: topicVolume,
      onEnded: () => setReaction({ state: celebrate ? "complete" : "happy" }),
    });
  }

  function chooseTopic(topic) {
    const next = new Set(discovered).add(topic);
    setDiscovered(next);
    setSelected(topic);
    setFeature(null);
    const celebrate = !completed && next.size === TREE_TOPICS.length;
    setReaction({ state: celebrate ? "complete" : topic === "meet" ? "happy" : "topic" });
    // The topic button is the visitor gesture: no timers or effect-based autoplay.
    playTopic(topic, celebrate);
  }

  function describeFeature(part) {
    setFeature((previous) => previous === part ? null : part);
    setReaction({ state: "topic" });
  }

  const response = selected && selected !== "meet" ? t(`${speciesText}.${selected}`) : greeting;
  const treeFeatureLabel = (part) => t(`trees.adventure.featureLabels.${part === "foliage" && evergreen ? "needles" : part}`);

  return (
    <>
      <div className="tree-adventure">
        <div className="tree-scene" data-cy="tree-scene" data-species={species} data-motion={animate ? "on" : "off"}>
          <WoodlandScenery species={species} />
          <TreeKnotHole species={species} playback={characterPlayback} reaction={reaction} highlight={feature}
            interactive welcome animate={animate} className="tree-scene-character" />
        </div>
        <div className="tree-adventure-panel">
          <header className="tree-adventure-heading">
            <p>{t(`${speciesText}.character`)}</p>
            <h1 className="woodland-line" data-cy="tree-name">{name}</h1>
          </header>
          <div className="tree-dialogue" id={dialogueId} role="status">
            {selected && <p className="tree-dialogue-topic">{t(`trees.adventure.topics.${selected}`)}</p>}
            <p data-cy={selected && selected !== "meet" ? "tree-topic-response" : "tree-greeting"}>{response}</p>
          </div>
          {selected && (
            <div className="tree-topic-audio" data-cy="tree-topic-audio">
              {selectedAudio && (
                <>
                  <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("trees.adventure.topicAudio.controls")}>
                    <button type="button" className="woodland-action rounded-full px-3 min-h-[44px]" data-cy="tree-topic-play"
                      onClick={() => playTopic(selected)}>{t(topicActive ? "trees.adventure.replay" : "trees.adventure.topicAudio.play")}</button>
                    {topicActive && (
                      <>
                        <button type="button" className="woodland-action rounded-full px-3 min-h-[44px]" data-cy="tree-topic-pause"
                          onClick={() => { if (topicPaused) resumeRecording(selectedId); else pauseRecording(selectedId); }}>
                          {t(topicPaused ? "trees.adventure.resume" : "trees.adventure.pause")}
                        </button>
                        <button type="button" className="woodland-action rounded-full px-3 min-h-[44px]" data-cy="tree-topic-stop"
                          onClick={() => stop(selectedId)}>{t("trees.adventure.topicAudio.stop")}</button>
                      </>
                    )}
                  </div>
                  <label className="tree-volume">
                    {t("trees.adventure.topicAudio.volume")}
                    <input type="range" className="woodland-range" min={0} max={1} step={0.05} value={topicVolume}
                      data-cy="tree-topic-volume" onChange={(event) => {
                        const next = Number(event.target.value);
                        setTopicVolume(next);
                        setRecordingVolume(selectedId, next);
                      }} />
                  </label>
                </>
              )}
              <p role="status" data-cy="tree-topic-audio-status">
                {!selectedAudio || topicUnavailable ? t("trees.adventure.topicAudio.unavailable")
                  : topicActive ? t(`trees.adventure.topicAudio.${topicState}`) : ""}
              </p>
            </div>
          )}
          <div className="tree-adventure-topics">
            <h2>{t("trees.adventure.writtenTopics")}</h2>
            <div className="tree-choices">
              {TREE_TOPICS.map((topic) => (
                <button key={topic} type="button" className="woodland-action tree-choice"
                  aria-pressed={selected === topic} aria-controls={dialogueId}
                  data-cy={`tree-topic-${topic}`} onClick={() => chooseTopic(topic)}>
                  {discovered.has(topic) && <span aria-hidden="true">✓</span>}
                  {t(`trees.adventure.topics.${topic}`)}
                </button>
              ))}
            </div>
            <div className="tree-progress">
              <progress max={TREE_TOPICS.length} value={discovered.size} aria-labelledby={progressId} />
              <p id={progressId} role="status" data-cy="tree-topic-progress">
                {t("trees.adventure.progress", { count: discovered.size, total: TREE_TOPICS.length })}
              </p>
            </div>
            {completed && <p role="status" data-cy="tree-topics-complete">{t("trees.adventure.complete")}</p>}
          </div>
          <div className="tree-adventure-audio">
            <h2>{t("trees.adventure.fullStory")}</h2>
            <TreeAudio tree={tree} transport onPlaybackStateChange={setPlayback}
              onStoryEnd={() => setReaction({ state: "complete", storyEnded: true })} />
            <p role="status" data-cy="tree-story-complete">
              {characterPlayback === "idle" && reaction?.storyEnded ? t("trees.adventure.listenComplete") : ""}
            </p>
          </div>
        </div>
        <div className="tree-adventure-controls">
          <label className="tree-motion-setting">
            <input type="checkbox" checked={motion && !reduced} disabled={reduced} onChange={(event) => setMotion(event.target.checked)}
              className="woodland-range" data-cy="tree-motion" />
            {movementLabel}
          </label>
          <TreeAmbience />
          <div className="tree-adventure-features" role="group" aria-label={t("trees.adventure.features")}>
            <h2>{t("trees.adventure.features")}</h2>
            <div className="tree-choices">
              {FEATURES.map((part) => (
                <button key={part} type="button" className="woodland-action tree-choice"
                  aria-pressed={feature === part} aria-controls={featureId}
                  onClick={() => describeFeature(part)} data-cy={`tree-feature-${part}`}>
                  {treeFeatureLabel(part)}
                </button>
              ))}
            </div>
            <p id={featureId} role="status" data-cy="tree-feature-text">
              {feature ? t(`${speciesText}.${feature}`) : ""}
            </p>
            {feature && <button type="button" className="woodland-action tree-choice"
              onClick={(event) => {
                event.currentTarget.parentElement.querySelector('[aria-pressed="true"]')?.focus();
                setFeature(null);
              }}>{t("trees.adventure.hideFeature")}</button>}
          </div>
        </div>
      </div>
      <h2 className="tree-facts-heading">{t("trees.page.factsLabel")}</h2>
      <ul aria-label={t("trees.page.factsLabel")} className="tree-facts woodland-line" data-cy="tree-facts">
        {(Array.isArray(facts) ? facts : []).map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </>
  );
}
