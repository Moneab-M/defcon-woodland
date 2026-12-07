import files from "./publishedAudio.json";

const published = new Set(files);

export function getPublishedAudioSrc(category, id, language) {
  if (language !== "en" && language !== "fr") return null;
  const file = `${category}/${id}_${language}.mp3`;
  return published.has(file) ? `/audio/${file}` : null;
}
