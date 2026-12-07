import { useSyncExternalStore } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

const KEY = "wc_slideshow_preference";
const EVENT = "woodland-slideshow-change";

function readPreference() {
  return window.localStorage.getItem(KEY);
}

function subscribe(callback) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function useSlideshowPreference() {
  const reduceMotion = usePrefersReducedMotion();

  const preference = useSyncExternalStore(
    subscribe,
    readPreference,
    () => null
  );

  const paused =
    preference === "paused" ||
    (preference !== "playing" && reduceMotion);

  function toggle() {
    window.localStorage.setItem(
      KEY,
      paused ? "playing" : "paused"
    );
    window.dispatchEvent(new Event(EVENT));
  }

  return { paused, toggle };
}
