import { getPublishedAudioSrc } from "../audio/publishedAudio";
import { getTreeById } from "./trees";

export const TREE_TOPICS = Object.freeze(["meet", "habitat", "role", "neighbours", "fun-fact"]);

function getRecordingSrc(id, language) {
  if (language !== "en" && language !== "fr") return null;
  if (__WOODLAND_LOCAL_SECTION_AUDIO__) return `/local-audio/trees/${id}_${language}.mp3`;
  return getPublishedAudioSrc("trees", id, language);
}

export function getTreeAudio(treeId, language) {
  if (!getTreeById(treeId)) return null;
  const src = getRecordingSrc(treeId, language);
  return src ? { src, cues: null } : null;
}

export function getTreeTopicAudio(treeId, topicId, language) {
  if (!getTreeById(treeId) || !TREE_TOPICS.includes(topicId)) return null;
  const src = getRecordingSrc(`${treeId}_${topicId}`, language);
  return src ? { src } : null;
}
