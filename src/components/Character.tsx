// ============================================================================
// CHARACTER SYSTEM — simple basic-shapes characters (restarted)
// Design rules:
//   • Head = simple circle/oval, no neck — head sits directly on the body
//   • Body = basic rounded shape
//   • Arms & legs = sticks, with a round circle at each wrist / ankle joint
//   • Face = simple dots (eyes) + simple brows/mouth for expression & lip-sync
// Keeps the same CHARACTERS definitions + prop API so all scenes still work.
// ============================================================================
import React from "react";
import { PALETTE, LINE, LINE_THIN } from "../design/palette";

// Character definitions: colors, proportions, clothing, hair (unchanged)
export type CharacterDef = {
  id: string;
  skin: string;
  skinShadow: string;
  hair: string;
  blouse: string;      // upper garment
  sari: string;        // lower garment / drape
  sariDeep: string;
  accent: string;      // border/trim
  hairStyle: "short" | "bun" | "long" | "bald";
  build: "slim" | "medium" | "stout";
  age: "child4" | "child6" | "adult" | "elder";
};

export const CHARACTERS: Record<string, CharacterDef> = {
  jahanara: {
    id: "jahanara", skin: "#D8A878", skinShadow: "#B8815A",
    hair: "#3A2A20", blouse: "#6B7A4E", sari: "#7A6A52", sariDeep: "#5F5140",
    accent: "#C9A24B", hairStyle: "bun", build: "slim", age: "adult",
  },
  salma: {
    id: "salma", skin: "#E0B088", skinShadow: "#C2925F",
    hair: "#2A1E16", blouse: "#A8443A", sari: "#C0564A", sariDeep: "#9C4A36",
    accent: "#E0C070", hairStyle: "long", build: "slim", age: "adult",
  },
  dadi: {
    id: "dadi", skin: "#D0A070", skinShadow: "#A87A52",
    hair: "#5A4A38", blouse: "#4F7069", sari: "#678E88", sariDeep: "#4F7069",
    accent: "#D5A94F", hairStyle: "bun", build: "stout", age: "elder",
  },
  jamal: {
    id: "jamal", skin: "#D0A078", skinShadow: "#B08058",
    hair: "#2A1E14", blouse: "#5A4A38", sari: "#4A3A28", sariDeep: "#3A2A18",
    accent: "#8A7050", hairStyle: "short", build: "medium", age: "adult",
  },
  kamal: {
    id: "kamal", skin: "#D8A880", skinShadow: "#B88860",
    hair: "#332418", blouse: "#6B5A42", sari: "#5A4A32", sariDeep: "#4A3A22",
    accent: "#9A8060", hairStyle: "short", build: "medium", age: "adult",
  },
  child6: {
    id: "child6", skin: "#E8BC92", skinShadow: "#D0A078",
    hair: "#3A2618", blouse: "#7FA39C", sari: "#8FA792", sariDeep: "#6B8070",
    accent: "#D5A94F", hairStyle: "short", build: "slim", age: "child6",
  },
  child4: {
    id: "child4", skin: "#EABF98", skinShadow: "#D4A880",
    hair: "#3A2618", blouse: "#A8C8C0", sari: "#B8D0C8", sariDeep: "#90B0A8",
    accent: "#E0C070", hairStyle: "short", build: "slim", age: "child4",
  },
  narrator: {
    id: "narrator", skin: "#D8A878", skinShadow: "#B8815A",
    hair: "#2A1E14", blouse: "#5A6A78", sari: "#4A5A68", sariDeep: "#3A4A58",
    accent: "#8A9AA8", hairStyle: "short", build: "slim", age: "adult",
  },
};

export type Expression =
  | "neutral" | "smile" | "sad" | "thinking" | "angry"
  | "quiet" | "soft" | "worried" | "resigned";

export type Pose =
  | "idle" | "walk" | "standTalk" | "sit" | "sewing" | "holding"
  | "pointing" | "handOnHead" | "armsDown";

type CharProps = {
  def: CharacterDef;
  expression?: Expression;
  pose?: Pose;
  facing?: "left" | "right" | "front";
  walkPhase?: number;       // 0..1 walking cycle phase
  armGesture?: "down" | "up" | "forward" | "sewing" | "onHead" | "pointing";
  scale?: number;
  x?: number;
  y?: number;
  mouthOpen?: number;        // 0..1 lip-sync
  opacity?: number;
};

// ============================================================================
// Proportions — local coords, head at top, feet at bottom (~155px tall @1)
// ============================================================================
const isChild = (d: CharacterDef) => d.age === "child4" || d.age === "child6";
const isElder = (d: CharacterDef) => d.age === "elder";

// Per-character proportions (scaled by build/age)
function prop(d: CharacterDef) {
  const child = isChild(d);
  const elder = isElder(d);
  const headR = child ? 30 : (elder ? 28 : 26);          // head radius
  const headCY = -headR - 2;                              // head center y (top at -2*headR-2)
  const bodyTop = -4;                                     // body top (head sits directly on it)
  const bodyW = child ? 46 : (elder ? 56 : 50);          // torso half-width
  const bodyH = child ? 44 : 52;                          // torso height
  const hipY = bodyTop + bodyH;                           // hip line
  const shoulDX = bodyW - 2;                               // arm attach x (±)
  const shoulY = bodyTop + 6;                              // arm attach y
  const hipDX = child ? 10 : 12;                           // leg attach x (±)
  const armLen = child ? 40 : 46;                          // arm stick length
  const legLen = child ? 38 : 46;                          // leg stick length
  const armW = child ? 6 : 7;                               // arm stick width
  const legW = child ? 7 : 8;                               // leg stick width
  const wristR = child ? 7 : 8;                            // wrist joint radius
  const ankleR = child ? 6 : 7;                            // ankle joint radius
  return { child, elder, headR, headCY, bodyTop, bodyW, bodyH, hipY, shoulDX, shoulY, hipDX, armLen, legLen, armW, legW, wristR, ankleR };
}

// ============================================================================
// HEAD + FACE — simple circle, dots for eyes, simple brows/mouth
// ============================================================================
function Head({ d, expression, mouthOpen }: { d: CharacterDef; expression: Expression; mouthOpen: number }) {
  const ink = PALETTE.ink;
  const p = prop(d);
  const cx = 0, cy = p.headCY;

  // Eyes — simple dots, look slightly toward facing (handled by flip)
  const eyeDX = p.headR * 0.42;
  const eyeY = cy + p.headR * 0.18;
  const eyeR = p.child ? 3.2 : 3.8;
  const droop = (expression === "sad" || expression === "worried" || expression === "resigned") ? 2 : 0;

  // Brows — simple lines for expression
  const browY = eyeY - p.headR * 0.32;
  const browDX = eyeDX;
  let browL: React.ReactNode = null, browR: React.ReactNode = null;
  const browSw = LINE_THIN + 1;
  if (expression === "angry") {
    browL = <path d={`M ${cx - browDX - 8} ${browY + 5} L ${cx - browDX + 7} ${browY - 2}`} stroke={ink} strokeWidth={browSw} strokeLinecap="round" />;
    browR = <path d={`M ${cx + browDX - 7} ${browY - 2} L ${cx + browDX + 8} ${browY + 5}`} stroke={ink} strokeWidth={browSw} strokeLinecap="round" />;
  } else if (expression === "sad" || expression === "resigned" || expression === "worried") {
    browL = <path d={`M ${cx - browDX - 8} ${browY - 3} L ${cx - browDX + 7} ${browY + 3}`} stroke={ink} strokeWidth={browSw} strokeLinecap="round" />;
    browR = <path d={`M ${cx + browDX - 7} ${browY + 3} L ${cx + browDX + 8} ${browY - 3}`} stroke={ink} strokeWidth={browSw} strokeLinecap="round" />;
  } else if (expression === "thinking") {
    browL = <path d={`M ${cx - browDX - 8} ${browY} L ${cx - browDX + 7} ${browY - 5}`} stroke={ink} strokeWidth={browSw} strokeLinecap="round" />;
    browR = <path d={`M ${cx + browDX - 7} ${browY} L ${cx + browDX + 8} ${browY}`} stroke={ink} strokeWidth={browSw} strokeLinecap="round" />;
  } else {
    // neutral / soft / smile / quiet — gentle raised brow
    browL = <path d={`M ${cx - browDX - 8} ${browY + 2} Q ${cx - browDX} ${browY - 3} ${cx - browDX + 7} ${browY}`} stroke={ink} strokeWidth={browSw} fill="none" strokeLinecap="round" />;
    browR = <path d={`M ${cx + browDX - 7} ${browY} Q ${cx + browDX} ${browY - 3} ${cx + browDX + 8} ${browY + 2}`} stroke={ink} strokeWidth={browSw} fill="none" strokeLinecap="round" />;
  }

  // Mouth — simple
  const mouthY = cy + p.headR * 0.52;
  const mo = Math.max(0, Math.min(1, mouthOpen));
  let mouth: React.ReactNode = null;
  if (expression === "smile" || expression === "soft") {
    mouth = <path d={`M ${cx - 11} ${mouthY} Q ${cx} ${mouthY + 8 + mo * 4} ${cx + 11} ${mouthY}`} stroke={ink} strokeWidth={LINE_THIN + 1} fill="none" strokeLinecap="round" />;
  } else if (expression === "angry") {
    mouth = <path d={`M ${cx - 10} ${mouthY + 3} Q ${cx} ${mouthY - 5} ${cx + 10} ${mouthY + 3}`} stroke={ink} strokeWidth={LINE_THIN + 1} fill="none" strokeLinecap="round" />;
  } else if (expression === "sad" || expression === "resigned" || expression === "worried") {
    mouth = <path d={`M ${cx - 10} ${mouthY + 5} Q ${cx} ${mouthY - 2} ${cx + 10} ${mouthY + 5}`} stroke={ink} strokeWidth={LINE_THIN + 1} fill="none" strokeLinecap="round" />;
  } else if (mo > 0.15) {
    // talking / open mouth
    mouth = <ellipse cx={cx} cy={mouthY + 1} rx={6 + mo * 2} ry={2 + mo * 6} fill={ink} opacity={0.75} />;
  } else {
    mouth = <path d={`M ${cx - 9} ${mouthY} L ${cx + 9} ${mouthY}`} stroke={ink} strokeWidth={LINE_THIN + 1} strokeLinecap="round" />;
  }

  return (
    <g>
      {/* Head — simple circle/oval */}
      <ellipse cx={cx} cy={cy} rx={p.headR} ry={p.headR * 1.04} fill={d.skin} stroke={ink} strokeWidth={LINE} />
      {/* soft cheek shadow */}
      <ellipse cx={cx - p.headR * 0.5} cy={mouthY - 2} rx={p.headR * 0.3} ry={p.headR * 0.16} fill={d.skinShadow} opacity={0.2} />
      <ellipse cx={cx + p.headR * 0.5} cy={mouthY - 2} rx={p.headR * 0.3} ry={p.headR * 0.16} fill={d.skinShadow} opacity={0.2} />
      {browL}{browR}
      {/* Eyes — simple dots */}
      <circle cx={cx - eyeDX} cy={eyeY + droop} r={eyeR} fill={ink} />
      <circle cx={cx + eyeDX} cy={eyeY + droop} r={eyeR} fill={ink} />
      {/* eye highlights */}
      <circle cx={cx - eyeDX - 1} cy={eyeY + droop - 1} r={eyeR * 0.35} fill={PALETTE.white} />
      <circle cx={cx + eyeDX - 1} cy={eyeY + droop - 1} r={eyeR * 0.35} fill={PALETTE.white} />
      {mouth}
    </g>
  );
}

// ============================================================================
// HAIR — simple shapes on top of the head
// ============================================================================
function Hair({ d }: { d: CharacterDef }) {
  const ink = PALETTE.ink;
  const p = prop(d);
  const cx = 0, cy = p.headCY;
  const r = p.headR;
  if (d.hairStyle === "bald") return null;

  if (d.hairStyle === "bun") {
    return (
      <g>
        {/* hair cap */}
        <path d={`M ${cx - r + 2} ${cy - r * 0.35} Q ${cx} ${cy - r * 1.45} ${cx + r - 2} ${cy - r * 0.35} Q ${cx + r * 0.5} ${cy - r * 0.7} ${cx} ${cy - r * 0.78} Q ${cx - r * 0.5} ${cy - r * 0.7} ${cx - r + 2} ${cy - r * 0.35} Z`} fill={d.hair} stroke={ink} strokeWidth={LINE} />
        {/* bun */}
        <circle cx={cx} cy={cy - r * 1.3} r={r * 0.42} fill={d.hair} stroke={ink} strokeWidth={LINE} />
      </g>
    );
  }
  if (d.hairStyle === "long") {
    return (
      <g>
        <path d={`M ${cx - r + 2} ${cy - r * 0.4} Q ${cx} ${cy - r * 1.5} ${cx + r - 2} ${cy - r * 0.4} L ${cx + r * 0.7} ${cy + r * 0.9} Q ${cx + r * 0.4} ${cy + r * 0.4} ${cx + r * 0.1} ${cy - r * 0.1} Q ${cx - r * 0.1} ${cy - r * 0.1} ${cx - r * 0.4} ${cy + r * 0.4} Q ${cx - r * 0.7} ${cy + r * 0.9} ${cx - r + 2} ${cy - r * 0.4} Z`} fill={d.hair} stroke={ink} strokeWidth={LINE} />
      </g>
    );
  }
  // short — simple cap
  return (
    <g>
      <path d={`M ${cx - r + 2} ${cy - r * 0.35} Q ${cx - r * 0.9} ${cy - r * 0.9} ${cx} ${cy - r * 1.1} Q ${cx + r * 0.9} ${cy - r * 0.9} ${cx + r - 2} ${cy - r * 0.35} Q ${cx + r * 0.4} ${cy - r * 0.6} ${cx} ${cy - r * 0.66} Q ${cx - r * 0.4} ${cy - r * 0.6} ${cx - r + 2} ${cy - r * 0.35} Z`} fill={d.hair} stroke={ink} strokeWidth={LINE} />
    </g>
  );
}

// ============================================================================
// BODY — simple rounded torso + lower garment (no neck, head sits on top)
// ============================================================================
function Body({ d, bodyBob }: { d: CharacterDef; bodyBob: number }) {
  const ink = PALETTE.ink;
  const p = prop(d);
  const bob = bodyBob;
  const bodyTop = p.bodyTop - bob;
  const hipY = p.hipY - bob;
  const bodyW = p.bodyW;
  const bodyH = p.bodyH;

  return (
    <g>
      {/* Lower garment (sari/dhoti) — simple trapezoid from waist */}
      <path d={`M ${-bodyW * 0.82} ${hipY - 2} L ${bodyW * 0.82} ${hipY - 2} L ${bodyW * 0.95} ${hipY + 22} Q 0 ${hipY + 30} ${-bodyW * 0.95} ${hipY + 22} Z`} fill={d.sari} stroke={ink} strokeWidth={LINE} strokeLinejoin="round" />
      {/* garment border */}
      <path d={`M ${-bodyW * 0.95} ${hipY + 22} Q 0 ${hipY + 30} ${bodyW * 0.95} ${hipY + 22}`} stroke={d.accent} strokeWidth={LINE_THIN + 1} fill="none" />

      {/* Torso — simple rounded rectangle (blouse) */}
      <rect x={-bodyW} y={bodyTop} width={bodyW * 2} height={bodyH} rx={bodyW * 0.32} fill={d.blouse} stroke={ink} strokeWidth={LINE} />
      {/* blouse neckline (simple curve) */}
      <path d={`M ${-bodyW * 0.32} ${bodyTop + 4} Q 0 ${bodyTop + 14} ${bodyW * 0.32} ${bodyTop + 4}`} stroke={ink} strokeWidth={LINE_THIN} fill="none" />
      {/* shoulder trim */}
      <path d={`M ${-bodyW} ${bodyTop + 3} L ${bodyW} ${bodyTop + 3}`} stroke={d.accent} strokeWidth={LINE_THIN} fill="none" opacity={0.7} />
    </g>
  );
}

// ============================================================================
// ARM — stick + round wrist joint
// angle: degrees from straight-down (positive = forward toward facing)
// ============================================================================
function Arm({ d, x, y, angle, len, width, wristR }: {
  d: CharacterDef; x: number; y: number; angle: number; len: number; width: number; wristR: number;
}) {
  const ink = PALETTE.ink;
  const a = (angle * Math.PI) / 180;
  const wx = x + Math.sin(a) * len;
  const wy = y + Math.cos(a) * len;
  return (
    <g>
      {/* stick */}
      <line x1={x} y1={y} x2={wx} y2={wy} stroke={d.skin} strokeWidth={width} strokeLinecap="round" />
      <line x1={x} y1={y} x2={wx} y2={wy} stroke={ink} strokeWidth={1.5} strokeLinecap="round" opacity={0.5} />
      {/* round wrist joint (the hand) */}
      <circle cx={wx} cy={wy} r={wristR} fill={d.skin} stroke={ink} strokeWidth={LINE_THIN} />
    </g>
  );
}

// ============================================================================
// LEG — stick + round ankle joint + small foot
// ============================================================================
function Leg({ d, x, y, angle, len, width, ankleR }: {
  d: CharacterDef; x: number; y: number; angle: number; len: number; width: number; ankleR: number;
}) {
  const ink = PALETTE.ink;
  const a = (angle * Math.PI) / 180;
  const ax = x + Math.sin(a) * len;
  const ay = y + Math.cos(a) * len;
  return (
    <g>
      {/* stick */}
      <line x1={x} y1={y} x2={ax} y2={ay} stroke={d.sariDeep} strokeWidth={width} strokeLinecap="round" />
      <line x1={x} y1={y} x2={ax} y2={ay} stroke={ink} strokeWidth={1.5} strokeLinecap="round" opacity={0.5} />
      {/* round ankle joint */}
      <circle cx={ax} cy={ay} r={ankleR} fill={d.skin} stroke={ink} strokeWidth={LINE_THIN} />
      {/* small foot */}
      <ellipse cx={ax + Math.sin(a) * (ankleR + 3)} cy={ay + 2} rx={ankleR + 4} ry={4} fill={ink} />
    </g>
  );
}

// ============================================================================
// POSE + WALK geometry — compute arm/leg angles for each pose
// ============================================================================
function poseAngles(d: CharacterDef, pose: Pose, armGesture: NonNullable<CharProps["armGesture"]>, walkPhase: number) {
  const p = prop(d);
  const wp = walkPhase || 0;
  const swing = Math.sin(wp * Math.PI * 2);

  // default: arms straight down, legs straight
  let armL = 4, armR = -4;            // slight natural splay
  let legL = 2, legR = -2;
  let bodyBob = 0;

  if (pose === "walk") {
    armL = 14 * swing;
    armR = -14 * swing;
    legL = 18 * swing;
    legR = -18 * swing;
    bodyBob = Math.abs(swing) * 3;
  } else if (pose === "standTalk") {
    armL = 6; armR = -12;             // right arm slightly forward
  } else if (pose === "idle") {
    armL = 5; armR = -5;
    // subtle breathing bob
    bodyBob = Math.sin(wp * Math.PI * 2) * 1.2;
  } else if (pose === "armsDown") {
    armL = 2; armR = -2;
  } else if (pose === "holding") {
    armL = 38; armR = 34;             // both arms forward (holding something)
  } else if (pose === "sewing") {
    armL = 48; armR = 40;             // both arms forward-down toward work
  } else if (pose === "pointing") {
    armL = 6; armR = 70;              // right arm extended forward
  } else if (pose === "handOnHead") {
    armL = 110; armR = 6;             // left arm up to head
  } else if (pose === "sit") {
    armL = 20; armR = 16;
    legL = 55; legR = 50;             // legs bent forward
    bodyBob = 26;                     // body lowered
  }

  // armGesture overrides / refinements
  if (armGesture === "up") {
    armL = 110; armR = 100;
  } else if (armGesture === "forward") {
    armL = 40; armR = 36;
  } else if (armGesture === "sewing") {
    armL = 48; armR = 40;
  } else if (armGesture === "onHead") {
    armL = 110; armR = 6;
  } else if (armGesture === "pointing") {
    armR = 70;
  } else if (armGesture === "down") {
    armL = Math.min(armL, 8); armR = Math.min(-armR, 8) * -1;
    armL = 4; armR = -4;
  }

  return { armL, armR, legL, legR, bodyBob };
}

// ============================================================================
// CHARACTER — main exported component
// ============================================================================
export const Character: React.FC<CharProps> = ({
  def, expression = "neutral", pose = "idle", facing = "front",
  walkPhase = 0, armGesture = "down", scale = 1, x = 0, y = 0,
  mouthOpen = 0, opacity = 1,
}) => {
  const ink = PALETTE.ink;
  const p = prop(def);
  const { armL, armR, legL, legR, bodyBob } = poseAngles(def, pose, armGesture, walkPhase);
  const flip = facing === "left" ? -1 : 1;

  // Arm/leg attach points (body-local), account for body bob
  const shoulY = p.shoulY - bodyBob;
  const hipY = p.hipY - bodyBob;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * flip} ${scale})`} opacity={opacity}>
      {/* Legs (behind body) */}
      <Leg d={def} x={-p.hipDX} y={hipY} angle={legL} len={p.legLen} width={p.legW} ankleR={p.ankleR} />
      <Leg d={def} x={p.hipDX} y={hipY} angle={legR} len={p.legLen} width={p.legW} ankleR={p.ankleR} />

      {/* Body + lower garment */}
      <Body d={def} bodyBob={bodyBob} />

      {/* Arms (in front of body) */}
      <Arm d={def} x={-p.shoulDX} y={shoulY} angle={armL} len={p.armLen} width={p.armW} wristR={p.wristR} />
      <Arm d={def} x={p.shoulDX} y={shoulY} angle={armR} len={p.armLen} width={p.armW} wristR={p.wristR} />

      {/* Hair (behind head) */}
      <Hair d={def} />

      {/* Head + face */}
      <Head d={def} expression={expression} mouthOpen={mouthOpen} />
    </g>
  );
};
