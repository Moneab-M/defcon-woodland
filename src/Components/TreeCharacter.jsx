/**
 * Original, articulated character illustrations for the four Talking Trees.
 * Jira: SCRUM-56, SCRUM-78 | SRS: [ID 316], [ID 318], [ID 411]
 *
 * The characters use the established illustration palette. Publication of new
 * illustrations is pending client approval. The knot coordinates are shared
 * with the native buttons in TreeKnotHole.
 */
import { useText } from "../i18n/useText";
import "./TreeCharacter.css";

const BARK_DARK = "#6B4F3A";
const BARK = "#8A6A4F";
const BIRCH_PALE = "#E8DCC8";
const BIRCH_SHADE = "#C9B79C";
const GOLD = "#C9A227";
const GOLD_DEEP = "#B9772E";
const SPRUCE = "#5F7A8A";
const SPRUCE_DEEP = "#3E5566";
const CREAM = "#EADFA8";
const OUTLINE = "currentColor";
const CHICKADEE_BLACK = "#000000";
const CHICKADEE_WHITE = "#FFFFFF";
const CHICKADEE_BODY = "#D9D4C7";

export const KNOT_POSITIONS = {
  yellowBirch: [87, 211],
  redSpruce: [97, 214],
  redMaple: [110, 212],
  whitePine: [97, 214],
};

const speciesTraits = {
  yellowBirch: { bark: BIRCH_PALE, shade: BIRCH_SHADE, leaf: GOLD, face: 172, shoulder: 178 },
  redSpruce: { bark: BARK_DARK, shade: BARK, leaf: SPRUCE, face: 178, shoulder: 183 },
  redMaple: { bark: BARK, shade: BIRCH_SHADE, leaf: GOLD_DEEP, face: 172, shoulder: 174 },
  whitePine: { bark: BARK, shade: BIRCH_SHADE, leaf: SPRUCE, face: 180, shoulder: 185 },
};

const birchLeaves = [
  [56, 77, -42], [76, 48, -23], [106, 35, 28], [136, 49, 44], [150, 79, 62],
  [52, 108, -52], [82, 85, 35], [113, 70, -21], [131, 97, 59], [111, 113, -42],
];

const mapleLeaves = [
  [56, 77, -32, .72], [87, 51, -18, .78], [121, 45, 12, .82],
  [145, 74, 25, .73], [77, 107, -26, .55], [114, 92, 18, .64], [145, 106, 38, .5],
];

const pineFans = [
  [103, 27, .53, 2], [82, 56, .70, -8], [126, 67, .65, 8],
  [58, 88, .78, -10], [123, 101, 1, 9], [73, 128, 1, -5], [144, 132, .67, 10],
];

function Leaf({ x, y, angle, scale = 1, maple = false }) {
  const outline = maple
    ? "M0 13 Q-2 10-9 10 L-8 5 Q-16 0-17-6 Q-12-4-9-6 L-6-11 L-4-9 L0-19 L4-9 L7-11 L9-5 Q13-5 17-7 Q16 1 9 6 L10 10 Q4 11 0 13Z"
    : "M0 13 Q-16 6-12-5 Q-9-12 1-15 Q15-9 13 1 Q11 10 0 13Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d={outline} fill={maple ? GOLD : CREAM} fillOpacity={maple ? ".88" : ".58"}
        stroke={GOLD_DEEP} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M0 15 Q-2 4 0-8 M0 5 L6 0 M-1 2 L-6-2"
        fill="none" stroke={BARK_DARK} strokeWidth="1.2" strokeLinecap="round" opacity=".65" />
    </g>
  );
}

function BirchCrown() {
  return (
    <>
      <path d="M33 108 C23 92 28 71 42 62 C42 47 55 33 73 34 C84 17 108 17 120 29 C140 28 158 41 158 58 C179 69 184 93 167 108 C168 127 149 140 129 135 C113 150 91 146 77 137 C57 144 39 133 33 108Z"
        fill={GOLD_DEEP} stroke={OUTLINE} strokeWidth="2" />
      <path d="M38 93 C31 79 41 65 51 62 C50 45 64 36 78 39 C90 22 110 25 119 35 C139 31 151 47 153 62 C169 72 175 89 162 102 C152 115 130 122 111 120 C83 130 49 121 38 93Z"
        fill={GOLD} />
      <path d="M44 77 Q64 47 85 51 Q108 32 130 48" fill="none" stroke={CREAM} strokeWidth="5" opacity=".42" strokeLinecap="round" />
      {birchLeaves.map(([x, y, angle]) => <Leaf key={x + y} {...{ x, y, angle }} />)}
    </>
  );
}

function MapleCrown() {
  return (
    <>
      <path d="M22 102 C15 84 23 67 41 60 C44 40 61 31 80 36 C95 16 122 20 135 36 C155 34 170 47 171 64 C187 73 192 94 175 107 C173 124 157 135 140 131 C125 143 105 147 90 135 C74 142 58 137 48 128 C34 130 24 119 22 102Z"
        fill={GOLD_DEEP} stroke={OUTLINE} strokeWidth="2" />
      <path d="M33 92 C32 76 43 73 55 65 C56 46 78 41 91 47 C105 30 125 36 135 48 C152 44 166 61 165 72 C175 80 174 92 168 100 C149 121 111 123 89 116 C65 124 41 110 33 92Z"
        fill={GOLD} fillOpacity=".60" />
      <path d="M42 88 Q53 64 79 66 Q103 50 127 57" fill="none" stroke={CREAM} strokeWidth="4" opacity=".5" strokeLinecap="round" />
      {mapleLeaves.map(([x, y, angle, scale]) => <Leaf key={x} {...{ x, y, angle, scale }} maple />)}
    </>
  );
}

const spruceTiers = [
  "M99 69 C88 88 71 119 39 136 Q33 140 39 145 Q55 151 71 144 Q76 155 92 149 Q101 159 112 150 Q128 155 136 145 Q156 150 164 143 Q169 139 162 135 C132 119 112 90 104 70 Q102 65 99 69Z",
  "M98 45 C91 64 76 91 50 108 Q46 112 52 115 Q64 120 79 115 Q86 124 100 119 Q116 126 125 117 Q141 122 149 114 Q152 110 147 108 C123 90 110 66 104 45 Q101 40 98 45Z",
  "M98 14 C90 38 77 60 61 72 Q57 76 63 79 Q73 83 83 79 Q92 87 102 81 Q113 87 121 80 Q130 83 141 78 Q145 75 140 72 C123 58 112 37 105 14 Q102 7 98 14Z",
];

function SpruceCrown() {
  return (
    <>
      {spruceTiers.map((d, index) => (
        <path key={d} d={d} fill={index === 1 ? SPRUCE : SPRUCE_DEEP} stroke={OUTLINE} strokeWidth="2" />
      ))}
      <path d="M72 68 Q89 53 98 28 M61 110 Q83 98 95 78 M48 137 Q70 128 84 116"
        fill="none" stroke={BIRCH_PALE} strokeWidth="3.2" strokeLinecap="round" opacity=".5" />
      <path d="M123 127 Q129 132 128 142 Q123 146 120 140 Q120 132 123 127Z"
        fill={GOLD_DEEP} stroke={BARK_DARK} strokeWidth="1.4" />
      <path d="M121 135 l5 2 M121 139 l4 2" fill="none" stroke={CREAM} strokeWidth="1.1" />
    </>
  );
}

function PineCrown() {
  return pineFans.map(([x, y, scale, angle], index) => (
    <g key={y} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M-35 4 C-46 0-36-12-23-12 C-17-23-2-23 4-17 C18-22 31-14 31-8 C47-8 49 3 38 8 Q11 16-35 4Z"
        fill={index % 2 ? SPRUCE_DEEP : SPRUCE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M-28 0 Q-14-10 0-7 M0-7 Q13-8 28-1 M-18 5 l-9 8 M-8 7 l-5 9 M2 8 l2 10 M12 8 l6 9 M21 6 l12 8"
        fill="none" stroke={BIRCH_PALE} strokeWidth="1.6" strokeLinecap="round" opacity=".70" />
    </g>
  ));
}

const crowns = { yellowBirch: BirchCrown, redSpruce: SpruceCrown, redMaple: MapleCrown, whitePine: PineCrown };

function Arm({ side, shoulder, traits, species }) {
  const direction = side === "left" ? -1 : 1;
  const x = 100 + 22 * direction;
  const forearm = species === "redSpruce" ? "M0 0 Q17 12 30 5 Q36 2 42-7" : "M0 0 Q14 15 28 8 Q40 4 44-9";
  return (
    <g className={`tree-character-arm tree-character-arm-${side}`} style={{ transformOrigin: `${x}px ${shoulder}px` }} data-cy={`tree-character-arm-${side}`}>
      <g transform={`translate(${x} ${shoulder}) scale(${direction} 1)`}>
        <path d={forearm} fill="none" stroke={BARK_DARK} strokeWidth="15" strokeLinecap="round" />
        <path d={forearm} fill="none" stroke={traits.bark} strokeWidth="11" strokeLinecap="round" />
        <path d="M27 5 Q37-1 41-10" fill="none" stroke={traits.shade} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M44-9 Q39-17 47-23 Q50-15 44-9Z" fill={traits.leaf} stroke={BARK_DARK} strokeWidth="1.5" />
      </g>
    </g>
  );
}

function Trunk({ traits, species }) {
  const trunk = species === "whitePine"
    ? "M89 30 Q100 23 110 30 L116 174 Q116 207 128 220 Q142 225 140 230 Q130 234 112 226 Q101 234 90 227 Q72 235 61 230 Q58 226 74 220 Q85 205 85 176Z"
    : "M80 119 Q98 108 122 119 Q117 154 120 183 Q122 209 134 220 Q149 224 143 229 Q131 235 111 226 Q101 235 89 228 Q71 234 58 229 Q55 225 70 220 Q81 199 80 180 Q83 154 80 119Z";
  return (
    <>
      <path d={trunk} fill={traits.bark} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M112 133 Q108 165 116 189 Q118 211 128 220 Q118 217 112 213 Q104 198 105 175 Q103 149 112 133Z"
        fill={traits.shade} opacity=".75" />
      {species === "yellowBirch" ? (
        <>
          <path d="M83 146 q7-2 13 0 m11-4 9 1 m-34 54 q6 1 9-1 m17 6 11-2 m-30 17 11-2"
            fill="none" stroke={BARK_DARK} strokeWidth="2" strokeLinecap="round" opacity=".7" />
          <path d="M83 152 Q70 154 75 163 Q78 169 85 163 Q78 163 80 158L86 155Z M117 190 Q129 185 128 194 Q126 200 120 197 Q126 196 123 192Z"
            fill={BIRCH_SHADE} stroke={BARK_DARK} strokeWidth="1.2" strokeLinejoin="round" />
        </>
      ) : (
        <path d="M86 141 Q90 150 85 160 M115 149 Q118 155 115 161 M83 195 Q82 210 75 217 M112 207 Q115 215 121 219"
          fill="none" stroke={traits.shade} strokeWidth="2" strokeLinecap="round" opacity=".8" />
      )}
    </>
  );
}

function Face({ height, expression, speaking }) {
  const delighted = ["welcome", "happy", "complete"].includes(expression);
  const curious = ["attention", "topic", "paused"].includes(expression);
  const mouth = delighted
    ? "M-12 10 Q0 16 12 9 Q9 24 0 23 Q-9 22-12 10Z"
    : "M-10 11 Q0 15 10 10 Q8 20 0 20 Q-7 20-10 11Z";
  return (
    <g transform={`translate(100 ${height})`} data-cy="tree-character-face">
      <path d="M-23-8 Q-24-23-12-24 Q0-25 7-22 Q24-27 24-8 Q22 14 13 19 Q7 27-5 24 Q-23 20-23-8Z"
        fill={BIRCH_PALE} />
      <ellipse cx="-16" cy="8" rx="5.5" ry="3" fill={GOLD_DEEP} opacity=".46" />
      <ellipse cx="16" cy="8" rx="5.5" ry="3" fill={GOLD_DEEP} opacity=".46" />
      <path d={curious ? "M-18-12 Q-13-20-7-17 M7-15 Q13-19 18-14" : "M-17-14 Q-13-19-7-15 M7-15 Q13-19 17-14"}
        className="tree-character-brows" fill="none" stroke={BARK_DARK} strokeWidth="2.6" strokeLinecap="round" />
      {[-11, 11].map((x) => (
        <g key={x} className="tree-character-eye">
          <ellipse cx={x} cy="-4.5" rx="8" ry="9.5" fill={CREAM} stroke={BARK_DARK} strokeWidth="1.35" />
          <g className="tree-character-pupil">
            <ellipse cx={x + (curious ? -1 : 0)} cy="-3.6" rx="5" ry="6.8" fill={BARK_DARK} />
            <circle cx={x - 1.5} cy="-6.3" r="2.2" fill={BIRCH_PALE} />
            <circle cx={x + 2} cy="-1.2" r="1" fill={BIRCH_PALE} opacity=".8" />
          </g>
        </g>
      ))}
      <path d="M-2 5 Q0 2 2 5" fill="none" stroke={BARK} strokeWidth="1.4" strokeLinecap="round" />
      <g className="tree-character-mouth">
        <path d={mouth} fill={BARK_DARK} stroke={BARK_DARK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M-6 13 Q0 16 6 13 Q3 16 0 16 Q-4 16-6 13Z" fill={CREAM} />
        {speaking && <path d="M-3 18 Q0 16 3 18 Q0 20-3 18Z" fill={GOLD_DEEP} />}
      </g>
    </g>
  );
}

function KnotHole({ species, open }) {
  const [kx, ky] = KNOT_POSITIONS[species];
  return (
    <g data-cy="tree-knot-drawing">
      <ellipse cx={kx} cy={ky} rx="6" ry="4.5" fill={SPRUCE_DEEP} stroke={OUTLINE} strokeWidth="1.2" />
      {open && (
        <g className="tree-egg-bird" data-cy="tree-egg-bird">
          <ellipse cx={kx} cy={ky - 4} rx="9" ry="8" fill={CHICKADEE_BODY} stroke={OUTLINE} strokeWidth="1" />
          <path d={`M${kx - 8} ${ky - 6} A8 8 0 0 1 ${kx + 8} ${ky - 6} Z`} fill={CHICKADEE_BLACK} />
          <ellipse cx={kx} cy={ky - 2} rx="6.5" ry="3.5" fill={CHICKADEE_WHITE} />
          <circle cx={kx - 3} cy={ky - 4} r="1.3" fill={CHICKADEE_BLACK} />
          <path d={`M${kx - 6} ${ky - 3} l-4 1.5 l4 1 Z`} fill={CHICKADEE_BLACK} />
        </g>
      )}
    </g>
  );
}

export default function TreeCharacter({
  species, speaking = false, className = "", knotOpen,
  gesture = speaking ? "speaking" : "idle", animate = true, highlight, reaction,
}) {
  const t = useText();
  if (!Object.hasOwn(speciesTraits, species)) return null;
  const traits = speciesTraits[species];
  const Crown = crowns[species];
  const name = t(`trees.species.${species}.name`).toLowerCase();
  return (
    <svg
      viewBox="0 0 200 240"
      role="img"
      aria-label={t("trees.character.alt", { name })}
      focusable="false"
      className={`tree-character-svg w-full h-auto max-w-[240px] ${speaking ? "tree-character-speaking" : ""} ${className}`.trim()}
      data-cy={`tree-character-${species}`}
      data-species={species}
      data-gesture={gesture}
      data-reaction={reaction}
      data-highlight={highlight}
      data-motion={animate ? "on" : "off"}
    >
      <g aria-hidden="true">
        <ellipse cx="100" cy="229" rx="64" ry="6" fill={BARK_DARK} opacity=".17" />
        <g className="tree-character-body">
          <Arm side="left" shoulder={traits.shoulder} {...{ traits, species }} />
          <Arm side="right" shoulder={traits.shoulder} {...{ traits, species }} />
          <g className="tree-character-bark"><Trunk {...{ traits, species }} /></g>
          <g className="tree-character-crown" data-cy="tree-character-crown">
            <Crown />
          </g>
          <Face height={traits.face} expression={reaction || gesture} speaking={speaking} />
        </g>
        {knotOpen !== undefined && <KnotHole species={species} open={knotOpen} />}
      </g>
    </svg>
  );
}
