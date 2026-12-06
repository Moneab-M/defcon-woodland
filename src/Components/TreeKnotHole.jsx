/**
 * @file TreeKnotHole.jsx
 * @description The tree character with a small hidden knot-hole on its trunk. A real
 * button sits over the knot-hole; pressing it shows or hides a chickadee peeking out
 * and one short line of text, announced politely. No sound is played.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-78 | SRS: Talking Tree, [ID 316], [ID 317]
 *
 * NEEDS VERIFICATION: black-capped chickadee chosen as a bird found in the
 * St. Margaret's Bay woods; confirm with the client.
 *
 * Notes:
 * - The button cannot live inside the svg, so it is placed over it in a relative wrapper.
 *   Its hit area is 44 x 44 px; only the small knot-hole is drawn.
 * - The line sits below the character, so it never covers the audio button, facts or transcript.
 * - Nothing is stored. Motion is in src/index.css (tree-egg-) and off for reduced motion.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useText } from "../i18n/useText";
import TreeCharacter, { KNOT_POSITIONS } from "./TreeCharacter";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import usePageVisibility from "./usePageVisibility";

/**
 * Purpose: Draw the tree character with its knot-hole button and the line of text.
 *
 * Parameters:
 * - species: yellowBirch, redSpruce, redMaple or whitePine
 * - speaking: passed to the character
 * - className: sizing classes for the wrapper
 */
export default function TreeKnotHole({
  species, speaking = false, playback, className = "", welcome = false, animate = true,
  interactive = false, reaction, highlight,
}) {
  const t = useText();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [moment, setMoment] = useState(welcome ? { state: "welcome" } : null);
  const visible = usePageVisibility();
  const reduced = usePrefersReducedMotion();
  const artwork = useRef(null);
  const pos = KNOT_POSITIONS[species];
  const motion = animate && !reduced && visible;
  const gesture = speaking || playback === "speaking" ? "speaking"
    : playback === "paused" ? "paused"
      : moment?.state || (hovered && motion ? "attention" : "idle");
  const waveLabel = interactive ? t("trees.adventure.wave", { name: t(`trees.species.${species}.name`) }) : "";

  useEffect(() => {
    if (reaction) setMoment(reaction);
  }, [reaction]);

  useLayoutEffect(() => {
    if (!moment) return;
    const timer = window.setTimeout(() => setMoment(null), moment.state === "topic" ? 800 : 1850);
    return () => window.clearTimeout(timer);
  }, [moment]);

  function lookAtPointer(event) {
    if (!interactive || !motion || event.pointerType !== "mouse") return;
    const { width, height, left, top } = artwork.current.getBoundingClientRect();
    if (!width || !height) return;
    const x = Math.max(-1, Math.min(1, ((event.clientX - left) / width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - top) / height - 0.68) * 2));
    artwork.current.style.setProperty("--tree-look-x", `${x * 2.2}px`);
    artwork.current.style.setProperty("--tree-look-y", `${y * 1.45}px`);
  }

  function resetLook() {
    artwork.current.style.removeProperty("--tree-look-x");
    artwork.current.style.removeProperty("--tree-look-y");
    setHovered(false);
  }

  if (!pos) return <TreeCharacter species={species} speaking={speaking} className={className} />;
  return (
    <div>
      <div ref={artwork} className={`relative w-full max-w-[240px] ${className}`.trim()}
        data-cy="tree-knot-wrapper"
        onPointerEnter={interactive ? (event) => setHovered(event.pointerType === "mouse") : undefined}
        onPointerMove={interactive ? lookAtPointer : undefined}
        onPointerLeave={interactive ? resetLook : undefined}>
        <TreeCharacter species={species} speaking={gesture === "speaking"} knotOpen={open}
          gesture={gesture} reaction={moment?.state} animate={motion} highlight={highlight}
          className="!max-w-none !mx-0 !mb-0" />
        {interactive && (
          <button type="button" aria-label={waveLabel} data-cy="tree-wave"
            className="tree-wave-target" onClick={() => setMoment({ state: "happy" })} />
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-label={t("trees.easterEgg.button")}
          onClick={() => {
            setOpen(!open);
            if (interactive && !open) setMoment({ state: "topic" });
          }}
          className="absolute min-h-[44px] min-w-[44px] w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent"
          style={{ left: `${(pos[0] / 200) * 100}%`, top: `${(pos[1] / 240) * 100}%` }}
          data-cy="tree-knot-hole"
        />
      </div>
      <p role="status" className="text-lg woodland-line text-center mt-2" data-cy="knot-hole-line">
        {open ? t("trees.easterEgg.line") : ""}
      </p>
    </div>
  );
}
