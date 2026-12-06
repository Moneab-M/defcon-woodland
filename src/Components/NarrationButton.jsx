import { FiSquare, FiVolume2, FiVolumeX } from "react-icons/fi";

// Keep the tone prop compatible with existing callers; use one shared palette.
export default function NarrationButton({
  label, playing = false, pending = false, paused = false, unavailable = false, tone = "neutral", className = "", ...buttonProps
}) {
  const state = unavailable ? "unavailable" : playing ? "playing" : paused ? "paused" : pending ? "loading" : "ready";
  const Icon = unavailable ? FiVolumeX : playing || pending || paused ? FiSquare : FiVolume2;

  return (
    <button
      {...buttonProps}
      type="button"
      aria-label={label}
      data-narration-state={state}
      className={`inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full transition-colors aria-disabled:cursor-default woodland-narration ${className}`}
    >
      <Icon size={20} aria-hidden="true" focusable="false" />
    </button>
  );
}
