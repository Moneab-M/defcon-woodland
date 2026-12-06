import { getPublishedAudioSrc } from "./publishedAudio";

export function getImageAudioSrc(imageId, language) {
  return getPublishedAudioSrc("images", imageId, language);
}
