import { FiSquare, FiVolume2, FiVolumeX } from "react-icons/fi";

const tones = {
  neutral: "bg-black/5 text-neutral-800 hover:bg-black/10 dark:bg-white/10 dark:text-neutral-100 dark:hover:bg-white/20",
  light: "bg-black/10 text-neutral-900 hover:bg-black/20",
  inverse: "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200",
  lightImage: "bg-white/90 text-black hover:bg-white shadow",
  darkImage: "bg-black/70 text-white hover:bg-black",
  forest: "bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-400 dark:text-neutral-950 dark:hover:bg-emerald-300",
};

export default function NarrationButton({
  label, playing = false, pending = false, unavailable = false, tone = "neutral", className = "", ...buttonProps
}) {
  const state = unavailable ? "unavailable" : playing ? "playing" : pending ? "loading" : "ready";
  const Icon = unavailable ? FiVolumeX : playing || pending ? FiSquare : FiVolume2;

  return (
    <button
      {...buttonProps}
      type="button"
      aria-label={label}
      data-narration-state={state}
      className={`inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full transition-colors aria-disabled:cursor-default ${tones[tone]} ${className}`}
    >
      <Icon size={20} aria-hidden="true" focusable="false" />
    </button>
  );
}
