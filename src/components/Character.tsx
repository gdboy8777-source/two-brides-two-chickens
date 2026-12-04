// =============================================================================
// CHARACTER SYSTEM — original code-authored SVG characters
// Shared skeleton with per-character color/prop customization.
// Supports: expression, pose, facing direction, walk cycle, gestures.
// =============================================================================
import React from "react";
import { PALETTE, LINE } from "../design/palette";

// Character definitions: colors, proportions, clothing, hair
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

// --- Helper: build a rounded path for a limb segment ---
function limb(d: string, fill: string, stroke: string, sw = LINE) {
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />;
}

// =============================================================================
// HEAD + FACE — shared across all characters, parameterized by expression
// =============================================================================
function Face({ def, expression, mouthOpen }: { def: CharacterDef; expression: Expression; mouthOpen: number }) {
  const ink = PALETTE.ink;
  const skin = def.skin;
  const skinS = def.skinShadow;
  // Head geometry (local coords, head ~ 120 wide)
  const headCX = 0, headCY = -88;
  const eyeY = headCY + 8;
  const eyeDX = 26;
  const mouthY = headCY + 42;

  // Expression-driven features
  let browL: React.ReactNode = null, browR: React.ReactNode = null;
  let mouth: React.ReactNode = null;
  let eyes: React.ReactNode = null;

  const eyeOpen = expression === "sad" || expression === "worried" || expression === "resigned" ? 0.7 : 1;

  // Eyes
  eyes = (
    <>
      {/* eye whites */}
      <ellipse cx={headCX - eyeDX} cy={eyeY} rx={11} ry={13 * eyeOpen} fill={PALETTE.white} stroke={ink} strokeWidth={LINE_HAIR} />
      <ellipse cx={headCX + eyeDX} cy={eyeY} rx={11} ry={13 * eyeOpen} fill={PALETTE.white} stroke={ink} strokeWidth={LINE_HAIR} />
      {/* iris */}
      <circle cx={headCX - eyeDX} cy={eyeY + 1} r={6} fill={ink} />
      <circle cx={headCX + eyeDX} cy={eyeY + 1} r={6} fill={ink} />
      {/* highlight */}
      <circle cx={headCX - eyeDX - 2} cy={eyeY - 2} r={2} fill={PALETTE.white} />
      <circle cx={headCX + eyeDX - 2} cy={eyeY - 2} r={2} fill={PALETTE.white} />
      {/* eyelid for sad/tired */}
      {(expression === "sad" || expression === "worried" || expression === "resigned") && (
        <>
          <path d={`M ${headCX - eyeDX - 11} ${eyeY - 13*eyeOpen} Q ${headCX - eyeDX} ${eyeY - 18} ${headCX - eyeDX + 11} ${eyeY - 13*eyeOpen}`} fill="none" stroke={ink} strokeWidth={LINE} />
          <path d={`M ${headCX + eyeDX - 11} ${eyeY - 13*eyeOpen} Q ${headCX + eyeDX} ${eyeY - 18} ${headCX + eyeDX + 11} ${eyeY - 13*eyeOpen}`} fill="none" stroke={ink} strokeWidth={LINE} />
        </>
      )}
    </>
  );

  // Eyebrows
  const browY = eyeY - 20;
  switch (expression) {
    case "angry":
      browL = <path d={`M ${headCX - eyeDX - 13} ${browY + 6} Q ${headCX - eyeDX} ${browY - 4} ${headCX - eyeDX + 13} ${browY + 2}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      browR = <path d={`M ${headCX + eyeDX - 13} ${browY + 2} Q ${headCX + eyeDX} ${browY - 4} ${headCX + eyeDX + 13} ${browY + 6}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      break;
    case "sad":
    case "resigned":
      browL = <path d={`M ${headCX - eyeDX - 13} ${browY - 3} Q ${headCX - eyeDX} ${browY + 4} ${headCX - eyeDX + 13} ${browY - 2}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      browR = <path d={`M ${headCX + eyeDX - 13} ${browY - 2} Q ${headCX + eyeDX} ${browY + 4} ${headCX + eyeDX + 13} ${browY - 3}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      break;
    case "thinking":
      browL = <path d={`M ${headCX - eyeDX - 13} ${browY} Q ${headCX - eyeDX} ${browY - 6} ${headCX - eyeDX + 13} ${browY}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      browR = <path d={`M ${headCX + eyeDX - 13} ${browY} Q ${headCX + eyeDX} ${browY - 6} ${headCX + eyeDX + 13} ${browY}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      break;
    case "soft":
    case "smile":
      browL = <path d={`M ${headCX - eyeDX - 13} ${browY + 2} Q ${headCX - eyeDX} ${browY - 4} ${headCX - eyeDX + 13} ${browY}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      browR = <path d={`M ${headCX + eyeDX - 13} ${browY} Q ${headCX + eyeDX} ${browY - 4} ${headCX + eyeDX + 13} ${browY + 2}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      break;
    default:
      browL = <path d={`M ${headCX - eyeDX - 13} ${browY + 2} Q ${headCX - eyeDX} ${browY - 3} ${headCX - eyeDX + 13} ${browY + 1}`} fill="none" stroke={ink} strokeWidth={LINE} />;
      browR = <path d={`M ${headCX + eyeDX - 13} ${browY + 1} Q ${headCX + eyeDX} ${browY - 3} ${headCX + eyeDX + 13} ${browY + 2}`} fill="none" stroke={ink} strokeWidth={LINE} />;
  }

  // Mouth
  const mo = Math.max(0, Math.min(1, mouthOpen));
  if (expression === "smile" || expression === "soft") {
    mouth = <path d={`M ${headCX - 18} ${mouthY} Q ${headCX} ${mouthY + 14 + mo * 8} ${headCX + 18} ${mouthY}`} fill="none" stroke={ink} strokeWidth={LINE} strokeLinecap="round" />;
  } else if (expression === "angry") {
    mouth = <path d={`M ${headCX - 16} ${mouthY + 4} Q ${headCX} ${mouthY - 8} ${headCX + 16} ${mouthY + 4}`} fill="none" stroke={ink} strokeWidth={LINE} strokeLinecap="round" />;
  } else if (expression === "sad" || expression === "resigned") {
    mouth = <path d={`M ${headCX - 16} ${mouthY + 8} Q ${headCX} ${mouthY - 4} ${headCX + 16} ${mouthY + 8}`} fill="none" stroke={ink} strokeWidth={LINE} strokeLinecap="round" />;
  } else if (expression === "thinking" || expression === "quiet") {
    mouth = <path d={`M ${headCX - 14} ${mouthY + 2} L ${headCX + 14} ${mouthY + 2}`} fill="none" stroke={ink} strokeWidth={LINE} strokeLinecap="round" />;
  } else {
    // neutral / talking: simple line that opens with mouthOpen
    if (mo > 0.1) {
      mouth = <ellipse cx={headCX} cy={mouthY + 2} rx={9 + mo * 3} ry={2 + mo * 7} fill={PALETTE.ink} opacity={0.7} />;
    } else {
      mouth = <path d={`M ${headCX - 14} ${mouthY} L ${headCX + 14} ${mouthY}`} fill="none" stroke={ink} strokeWidth={LINE} strokeLinecap="round" />;
    }
  }

  // Nose
  const nose = <path d={`M ${headCX} ${eyeY + 14} Q ${headCX - 4} ${mouthY - 12} ${headCX - 2} ${mouthY - 4} Q ${headCX} ${mouthY - 2} ${headCX + 2} ${mouthY - 4}`} fill="none" stroke={ink} strokeWidth={LINE_HAIR} strokeLinecap="round" />;

  // Ears
  const ears = (
    <>
      <ellipse cx={headCX - 44} cy={eyeY} rx={8} ry={14} fill={skin} stroke={ink} strokeWidth={LINE_HAIR} />
      <ellipse cx={headCX + 44} cy={eyeY} rx={8} ry={14} fill={skin} stroke={ink} strokeWidth={LINE_HAIR} />
    </>
  );

  return (
    <g>
      {ears}
      {/* Head shape */}
      <ellipse cx={headCX} cy={headCY} rx={48} ry={56} fill={skin} stroke={ink} strokeWidth={LINE} />
      {/* Cheek shadow */}
      <ellipse cx={headCX - 30} cy={mouthY - 6} rx={14} ry={8} fill={skinS} opacity={0.25} />
      <ellipse cx={headCX + 30} cy={mouthY - 6} rx={14} ry={8} fill={skinS} opacity={0.25} />
      {browL}{browR}
      {eyes}
      {nose}
      {mouth}
    </g>
  );
}

// =============================================================================
// HAIR — parameterized by style
// =============================================================================
function Hair({ def }: { def: CharacterDef }) {
  const ink = PALETTE.ink;
  const hx = 0, hy = -88;
  if (def.hairStyle === "bald") return null;
  if (def.hairStyle === "bun") {
    return (
      <g>
        <path d={`M ${hx - 50} ${hy - 18} Q ${hx} ${hy - 78} ${hx + 50} ${hy - 18} Q ${hx + 40} ${hy - 10} ${hx} ${hy - 14} Q ${hx - 40} ${hy - 10} ${hx - 50} ${hy - 18}Z`} fill={def.hair} stroke={ink} strokeWidth={LINE} />
        <ellipse cx={hx} cy={hy - 62} rx={20} ry={18} fill={def.hair} stroke={ink} strokeWidth={LINE} />
        <path d={`M ${hx - 16} ${hy - 48} Q ${hx} ${hy - 58} ${hx + 16} ${hy - 48}`} fill="none" stroke={ink} strokeWidth={LINE_HAIR} />
      </g>
    );
  }
  if (def.hairStyle === "long") {
    return (
      <g>
        <path d={`M ${hx - 50} ${hy - 18} Q ${hx} ${hy - 78} ${hx + 50} ${hy - 18} Q ${hx + 56} ${hy + 20} ${hx + 44} ${hy + 50} L ${hx + 20} ${hy + 40} Q ${hx + 30} ${hy + 10} ${hx} ${hy - 10} Q ${hx - 30} ${hy + 10} ${hx - 20} ${hy + 40} L ${hx - 44} ${hy + 50} Q ${hx - 56} ${hy + 20} ${hx - 50} ${hy - 18}Z`} fill={def.hair} stroke={ink} strokeWidth={LINE} />
        <path d={`M ${hx - 20} ${hy + 30} Q ${hx} ${hy + 20} ${hx + 20} ${hy + 30}`} fill="none" stroke={ink} strokeWidth={LINE_HAIR} opacity={0.5} />
      </g>
    );
  }
  // short
  return (
    <g>
      <path d={`M ${hx - 48} ${hy - 14} Q ${hx - 50} ${hy - 60} ${hx} ${hy - 74} Q ${hx + 50} ${hy - 60} ${hx + 48} ${hy - 14} Q ${hx + 30} ${hy - 22} ${hx + 10} ${hy - 18} Q ${hx - 10} ${hy - 22} ${hx - 30} ${hy - 16} Z`} fill={def.hair} stroke={ink} strokeWidth={LINE} />
      {/* sideburns */}
      <path d={`M ${hx - 48} ${hy - 14} L ${hx - 46} ${hy + 6}`} fill="none" stroke={def.hair} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${hx + 48} ${hy - 14} L ${hx + 46} ${hy + 6}`} fill="none" stroke={def.hair} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
}

const LINE_HAIR = 2;

// =============================================================================
// BODY — torso, arms, legs, clothing. Parameterized by pose & walk phase.
// =============================================================================
function Body({ def, pose, armGesture, walkPhase }: { def: CharacterDef; pose: Pose; armGesture: NonNullable<CharProps["armGesture"]>; walkPhase: number }) {
  const ink = PALETTE.ink;
  const skin = def.skin;
  const blouse = def.blouse;
  const sari = def.sari;
  const sariDeep = def.sariDeep;
  const accent = def.accent;
  const isChild = def.age === "child4" || def.age === "child6";
  const isElder = def.age === "elder";

  // Proportions
  const torsoTop = -50;       // shoulder line
  const hipY = -10;           // hip line
  const neckY = -70;
  const shoulderW = isChild ? 52 : (isElder ? 64 : 58);
  const torsoW = shoulderW * 0.82;

  // Walk cycle: leg swing
  const wp = walkPhase || 0;
  const legSwing = Math.sin(wp * Math.PI * 2) * 22;
  const armSwing = Math.sin(wp * Math.PI * 2 + Math.PI) * 18;
  const bodyBob = Math.abs(Math.sin(wp * Math.PI * 2)) * 3;

  const walking = pose === "walk" && !isChild;

  // Arm positions based on gesture
  let armLAngle = -12 + armSwing, armRAngle = -12 - armSwing;
  let armLReach = 0, armRReach = 0;
  if (pose === "sewing") {
    armLAngle = -45; armRAngle = -35; armLReach = 18; armRReach = 22;
  } else if (armGesture === "up") {
    armLAngle = -100; armRAngle = -95;
  } else if (armGesture === "forward") {
    armLAngle = -70; armRAngle = -80; armLReach = 30; armRReach = 28;
  } else if (armGesture === "onHead") {
    armLAngle = -120; armRAngle = -115; armLReach = 40; armRReach = 38;
  } else if (armGesture === "pointing") {
    armRAngle = -105; armRReach = 45;
  }

  const armLen = isChild ? 48 : 58;

  // Arm helper: rotate around shoulder
  const armPath = (side: "L" | "R", angle: number, reach: number) => {
    const sx = side === "L" ? -shoulderW : shoulderW;
    const sy = torsoTop;
    const ex = sx + Math.sin(angle * Math.PI / 180) * (armLen + reach) * 0.5 + Math.cos(angle * Math.PI / 180) * reach * 0.3;
    const ey = sy + Math.cos(angle * Math.PI / 180) * (armLen + reach) + reach * 0.2;
    const cx = sx + Math.sin(angle * Math.PI / 180) * (armLen * 0.5);
    const cy = sy + Math.cos(angle * Math.PI / 180) * (armLen * 0.5);
    return limb(`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`, skin, ink);
  };

  // Legs
  const legLen = isChild ? 40 : 52;
  const legW = isChild ? 16 : 20;
  const legPath = (side: "L" | "R", swing: number) => {
    const hx = side === "L" ? -16 : 16;
    const hy = hipY;
    const footX = hx + swing * 0.4;
    const footY = 48 - bodyBob;
    const kneeX = hx + swing * 0.2;
    const kneeY = hy + legLen * 0.55;
    return limb(`M ${hx} ${hy} L ${kneeX} ${kneeY} L ${footX} ${footY}`, sariDeep, ink);
  };

  return (
    <g>
      {/* Legs (behind torso) */}
      <g>
        {legPath("L", walking ? legSwing : 0)}
        {legPath("R", walking ? -legSwing : 0)}
        {/* feet */}
        <ellipse cx={-16 + (walking ? legSwing : 0) * 0.4} cy={48 - bodyBob} rx={12} ry={5} fill={PALETTE.ink} />
        <ellipse cx={16 + (walking ? -legSwing : 0) * 0.4} cy={48 - bodyBob} rx={12} ry={5} fill={PALETTE.ink} />
      </g>

      {/* Saree/lower garment drape */}
      <path d={`M ${-torsoW} ${hipY - 8} Q 0 ${hipY + 30} ${torsoW} ${hipY - 8} L ${torsoW} ${46 - bodyBob} Q 0 ${56 - bodyBob} ${-torsoW} ${46 - bodyBob} Z`} fill={sari} stroke={ink} strokeWidth={LINE} />
      {/* saree folds */}
      <path d={`M ${-torsoW * 0.6} ${hipY + 2} Q 0 ${hipY + 20} ${torsoW * 0.6} ${hipY + 2}`} fill="none" stroke={sariDeep} strokeWidth={LINE_HAIR} opacity={0.6} />
      {/* saree border */}
      <path d={`M ${-torsoW} ${46 - bodyBob} L ${torsoW} ${46 - bodyBob}`} stroke={accent} strokeWidth={4} fill="none" />

      {/* Torso / blouse */}
      <path d={`M ${-shoulderW} ${torsoTop} Q ${-shoulderW - 4} ${neckY + 10} ${-10} ${neckY} L ${10} ${neckY} Q ${shoulderW + 4} ${neckY + 10} ${shoulderW} ${torsoTop} L ${torsoW} ${hipY - 6} Q 0 ${hipY + 4} ${-torsoW} ${hipY - 6} Z`} fill={blouse} stroke={ink} strokeWidth={LINE} />
      {/* blouse neckline */}
      <path d={`M ${-12} ${neckY} Q 0 ${neckY + 14} ${12} ${neckY}`} fill="none" stroke={ink} strokeWidth={LINE_HAIR} />
      {/* blouse trim */}
      <path d={`M ${-shoulderW} ${torsoTop + 2} L ${shoulderW} ${torsoTop + 2}`} stroke={accent} strokeWidth={3} fill="none" opacity={0.7} />

      {/* Arms (in front of torso, behind head) */}
      <g>
        {armPath("L", armLAngle, armLReach)}
        {armPath("R", armRAngle, armRReach)}
        {/* hands */}
        <circle cx={-shoulderW + Math.sin(armLAngle * Math.PI / 180) * (armLen + armLReach) * 0.5 + Math.cos(armLAngle * Math.PI / 180) * armLReach * 0.3}
          cy={torsoTop + Math.cos(armLAngle * Math.PI / 180) * (armLen + armLReach) + armLReach * 0.2} r={isChild ? 7 : 9} fill={skin} stroke={ink} strokeWidth={LINE_HAIR} />
        <circle cx={shoulderW + Math.sin(armRAngle * Math.PI / 180) * (armLen + armRReach) * 0.5 + Math.cos(armRAngle * Math.PI / 180) * armRReach * 0.3}
          cy={torsoTop + Math.cos(armRAngle * Math.PI / 180) * (armLen + armRReach) + armRReach * 0.2} r={isChild ? 7 : 9} fill={skin} stroke={ink} strokeWidth={LINE_HAIR} />
      </g>
    </g>
  );
}

// =============================================================================
// CHARACTER — main exported component
// =============================================================================
export const Character: React.FC<CharProps> = ({
  def, expression = "neutral", pose = "idle", facing = "front",
  walkPhase = 0, armGesture = "down", scale = 1, x = 0, y = 0,
  mouthOpen = 0, opacity = 1,
}) => {
  const flip = facing === "left" ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * flip} ${scale})`} opacity={opacity}>
      <Body def={def} pose={pose} armGesture={armGesture} walkPhase={walkPhase} />
      <Hair def={def} />
      <Face def={def} expression={expression} mouthOpen={mouthOpen} />
    </g>
  );
};
