// =============================================================================
// SCENES — 50 Remotion scene components, faithful to the storyboard.
// Each scene receives its durationInFrames and uses useCurrentFrame for animation.
// =============================================================================
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PALETTE, LINE, LINE_THIN, FONT_SERIF } from "../design/palette";
import { Character, CHARACTERS } from "../components/Character";
import { VillageCourtyard, HospitalCorridor, VillageMarket, InteriorRoom } from "../components/Backgrounds";
import { DialogueBubble, NarrationText } from "../components/UI";
import { Chicken, Pot, Door, Ledger, Sewing, BloodBag, Phone, FootShadow, RiceTray, VerandaPost } from "../components/Props";
import { dialogueTextFor, narrationTextFor } from "../timing";

type SceneProps = { duration: number };

// Local progress 0..1 across the shot
const progress = (frame: number, duration: number) => (duration > 0 ? Math.min(1, frame / duration) : 0);
const ease = (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

// Camera transform helper — returns a transform string
const cam = (frame: number, duration: number, opts: { tx?: number; ty?: number; scale?: number; rot?: number }) => {
  const p = progress(frame, duration);
  return `translate(${opts.tx ?? 0} ${opts.ty ?? 0}) scale(${opts.scale ?? 1}) rotate(${opts.rot ?? 0})`;
};

// ============================== SHOT 01 — chickens top-down =================
export const ChickensTopDown: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const pushIn = 1 + ease(p) * 0.12;
  const bigWalk = Math.sin(frame * 0.15) * 0.5;
  const smallTurn = Math.sin(frame * 0.1) * 1;
  // hand enters from top indicating big chicken
  const handY = -120 + ease(Math.min(1, p * 1.5)) * 120;
  const handStop = p > 0.6 ? 60 * (1 - ease((p - 0.6) / 0.4)) : 0;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pushIn}) translate(-960 -540)`}>
        {/* courtyard ground top-down */}
        <rect x="0" y="0" width="1920" height="1080" fill="#C9B68F" />
        <ellipse cx="960" cy="540" rx="500" ry="300" fill="#B8A580" opacity={0.5} />
        {/* shadow line between them */}
        <line x1="960" y1="200" x2="960" y2="900" stroke={PALETTE.ink} strokeWidth="3" opacity={0.18} />
        <Chicken x={620} y={540} big walkPhase={frame * 0.15} headTurn={bigWalk} size={1.4} />
        <Chicken x={1300} y={540} walkPhase={frame * 0.1} headTurn={smallTurn} size={1.1} color="#C89858" />
      </g>
      {/* hand */}
      <g transform={`translate(960 ${handY + handStop})`} opacity={0.95}>
        <path d="M -30 0 Q -30 -30 0 -34 Q 30 -30 30 0 Q 30 24 14 40 L 0 48 L -14 40 Q -30 24 -30 0 Z" fill={CHARACTERS.jahanara.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
        <line x1="-20" y1="8" x2="-22" y2="28" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <line x1="-10" y1="8" x2="-10" y2="30" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <line x1="0" y1="8" x2="0" y2="32" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <line x1="10" y1="8" x2="10" y2="30" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <line x1="20" y1="8" x2="18" y2="28" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(0), Math.round(duration))} visible={p < 0.85} />
    </svg>
  );
};

// ============================== SHOT 02 — courtyard wide, two pots ===========
export const CourtyardWide: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const lateral = -40 + ease(p) * 80;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={cam(frame, duration, { tx: lateral })}>
        <VillageCourtyard />
        {/* two sons at courtyard ends */}
        <FootShadow x={380} y={980} w={70} />
        <Character def={CHARACTERS.jamal} x={380} y={860} scale={0.8} pose="standTalk" expression="quiet" facing="right" />
        <FootShadow x={1560} y={980} w={70} />
        <Character def={CHARACTERS.kamal} x={1560} y={860} scale={0.8} pose="standTalk" expression="quiet" facing="left" />
        {/* child runs across mid */}
        <Character def={CHARACTERS.child6} x={400 + ease(p) * 1100} y={900} scale={0.62} pose="walk" walkPhase={frame * 0.3} facing="right" />
        {/* pots at two doors */}
        <Pot x={180} y={820} big steam steamPhase={frame * 0.1} />
        <Pot x={1740} y={820} steam steamPhase={frame * 0.1} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(9.27 * 24), Math.round(21.39 * 24))} />
    </svg>
  );
};

// ============================== SHOT 03 — child POV plate ==================
export const ChildPovPlate: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const tiltDown = -20 + ease(Math.min(1, p * 1.4)) * 50;
  const tiltUp = tiltDown + ease(Math.max(0, (p - 0.5) / 0.5)) * 40;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={cam(frame, duration, { ty: tiltUp, scale: 1 + ease(p) * 0.08 })}>
        {/* plate with meat pieces */}
        <g transform="translate(960 620)">
          <ellipse cx="0" cy="0" rx="320" ry="180" fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
          <ellipse cx="0" cy="-6" rx="300" ry="165" fill="#F0E0C0" />
          {/* big piece */}
          <path d="M -120 -30 Q -90 -70 -40 -50 Q -10 -80 40 -40 Q 90 -60 110 -20 Q 80 20 20 30 Q -60 40 -120 -30 Z" fill="#9A5A3A" stroke={PALETTE.ink} strokeWidth={LINE} />
          {/* small piece */}
          <path d="M 60 30 Q 90 10 120 40 Q 130 70 100 80 Q 70 70 60 30 Z" fill="#8A4A2A" stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        {/* adult waists/hands in background (blurred via opacity) */}
        <g opacity={0.5}>
          <rect x="120" y="0" width="200" height="500" fill={PALETTE.fabricBlue} />
          <rect x="1600" y="0" width="200" height="500" fill={PALETTE.teal} />
        </g>
        {/* child's hand measuring */}
        <g transform={`translate(${520 + ease(p) * 120} ${560})`}>
          <path d="M 0 0 Q -20 -10 -30 -30 L -20 -40 Q -10 -45 0 -38 Q 20 -45 25 -35 L 30 -25 Q 30 -10 15 0 Z" fill={CHARACTERS.child6.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(22.29 * 24), Math.round(35.22 * 24))} />
    </svg>
  );
};

// ============================== SHOT 04 — courtyard establishing ==========
export const CourtyardEstablish: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  // slow vertical descent then pan
  const yOffset = -60 + ease(Math.min(1, p * 1.3)) * 60;
  const xOffset = p > 0.3 ? (p - 0.3) * 200 : 0;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={cam(frame, duration, { tx: xOffset, ty: yOffset })}>
        <VillageCourtyard />
        {/* Dadi on cot sorting rice */}
        <g transform="translate(280 760)">
          <FootShadow x={120} y={180} w={90} />
          <Character def={CHARACTERS.dadi} x={120} y={60} scale={0.78} pose="sit" expression="quiet" facing="right" armGesture="sewing" />
          <RiceTray x={60} y={150} />
        </g>
        {/* Jamal entering with market bag */}
        <Character def={CHARACTERS.jamal} x={300 + ease(Math.min(1, p * 1.6)) * 200} y={900} scale={0.78} pose="walk" walkPhase={frame * 0.25} facing="right" armGesture="down" />
        {/* Kamal moving water pot */}
        <Character def={CHARACTERS.kamal} x={1400} y={900} scale={0.78} pose="standTalk" expression="quiet" facing="left" armGesture="forward" />
        {/* Salma holding child */}
        <g transform="translate(1080 820)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.salma} x={120} y={40} scale={0.78} pose="holding" expression="soft" facing="left" />
          <Character def={CHARACTERS.child6} x={120} y={120} scale={0.5} pose="idle" expression="soft" facing="left" />
        </g>
        {/* Jahanara with ledger near kitchen */}
        <g transform="translate(120 760)">
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="right" armGesture="forward" />
          <Ledger x={150} y={120} />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(36.21 * 24), Math.round(52.84 * 24))} />
    </svg>
  );
};

// ============================== SHOT 05 — village women ====================
export const VillageWomen: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const pushIn = p > 0.5 ? 1 + (p - 0.5) * 0.15 : 1;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="afternoon" />
      <g transform={`translate(960 540) scale(${pushIn}) translate(-960 -540)`}>
        {/* two women talking */}
        <g transform="translate(720 720)">
          <FootShadow x={110} y={150} w={90} />
          <Character def={CHARACTERS.salma} x={110} y={40} scale={0.85} pose="standTalk" expression="quiet" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.5} />
        </g>
        <g transform="translate(1100 720)">
          <FootShadow x={110} y={150} w={90} />
          <Character def={CHARACTERS.dadi} x={110} y={40} scale={0.8} pose="standTalk" expression="quiet" facing="left" mouthOpen={Math.abs(Math.sin(frame * 0.2 + 1)) * 0.5} />
        </g>
        {/* foreground: vegetable cutting */}
        <g transform="translate(150 880)" opacity={0.85}>
          <rect x="0" y="0" width="220" height="30" rx="6" fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
          <ellipse cx="40" cy="-6" rx="18" ry="10" fill="#6A8E4A" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
          <ellipse cx="80" cy="-8" rx="16" ry="9" fill="#5A7E3A" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        </g>
        {/* Dadi reaction in foreground edge */}
        <g transform="translate(1600 720)" opacity={p > 0.6 ? 1 : 0}>
          <FootShadow x={110} y={150} w={90} />
          <Character def={CHARACTERS.dadi} x={110} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="left" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(53.56 * 24), Math.round(71.85 * 24))} />
    </svg>
  );
};

// ============================== SHOT 06 — Jahanara drying rice ============
export const JahanaraDrying: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const shake = Math.sin(frame * 0.4) * 0.5;
  const walkX = p > 0.5 ? ease((p - 0.5) / 0.5) * 600 : 0;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      <g transform={`translate(0 ${-walkX * 0.3})`} opacity={0.4}>
        {/* blurred women bg */}
        <g transform="translate(1100 720)"><Character def={CHARACTERS.salma} x={110} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="right" /></g>
      </g>
      <g transform={`translate(${walkX} 0)`}>
        <FootShadow x={820} y={940} w={90} />
        <Character def={CHARACTERS.jahanara} x={820} y={820} scale={0.9} pose="standTalk" expression="quiet" facing="right" armGesture="forward" />
        <RiceTray x={820} y={910} shake={shake} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(73.04 * 24), Math.round(82.05 * 24))} />
    </svg>
  );
};

// ============================== SHOT 07 — ledger kitchen ==================
export const LedgerKitchen: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="afternoon" />
      {/* kitchen floor area */}
      <rect x="0" y="700" width="500" height="380" fill="#B89868" />
      <g transform="translate(760 720)">
        <FootShadow x={120} y={180} w={100} />
        <Character def={CHARACTERS.jahanara} x={120} y={60} scale={0.85} pose="sit" expression="quiet" facing="right" armGesture="sewing" />
        <Ledger x={120} y={150} open />
        {/* Dadi approaches */}
        <g transform={`translate(${-100 + ease(Math.min(1, p * 1.4)) * 180} 0)`}>
          <Character def={CHARACTERS.dadi} x={0} y={60} scale={0.75} pose="standTalk" expression="quiet" facing="left" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(83.24 * 24), Math.round(100.02 * 24))} />
    </svg>
  );
};

// ============================== SHOT 08 — Jamal avoidance ==================
export const JamalAvoidance: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      {/* Jahanara at her door right, looking */}
      <g transform="translate(1400 760)">
        <FootShadow x={120} y={160} w={90} />
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="worried" facing="left" />
      </g>
      {/* Jamal left, looks then avoids */}
      <g transform="translate(360 820)">
        <FootShadow x={120} y={150} w={90} />
        <Character def={CHARACTERS.jamal} x={120} y={40} scale={0.82} pose="standTalk" expression={p > 0.4 ? "quiet" : "neutral"} facing="right" armGesture={p > 0.5 ? "down" : "forward"} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(101.04 * 24), Math.round(118.71 * 24))} />
    </svg>
  );
};

// ============================== SHOT 09 — Salma feeding child ==============
export const SalmaFeeding: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <InteriorRoom warm />
      <g transform="translate(760 680)">
        <FootShadow x={200} y={220} w={120} />
        <Character def={CHARACTERS.salma} x={200} y={60} scale={0.85} pose="holding" expression="soft" facing="right" />
        <Character def={CHARACTERS.child6} x={200} y={150} scale={0.55} pose="idle" expression="soft" facing="right" />
        {/* Dadi takes child */}
        <g transform={`translate(${ease(Math.min(1, p * 1.3)) * 120} 0)`}>
          <Character def={CHARACTERS.dadi} x={200} y={60} scale={0.8} pose="holding" expression="soft" facing="left" />
        </g>
        {/* Kamal behind smiling */}
        <g transform="translate(520 720)" opacity={0.9}>
          <Character def={CHARACTERS.kamal} x={100} y={40} scale={0.75} pose="standTalk" expression="soft" facing="left" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(119.65 * 24), Math.round(137.38 * 24))} />
    </svg>
  );
};

// ============================== SHOT 10 — Jahanara caring, 3 moments =====
export const JahanaraCaring: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const seg = Math.min(2, Math.floor(p * 3));
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      {seg === 0 && (
        <g transform="translate(820 720)">
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="soft" facing="right" armGesture="sewing" />
          <rect x={220} y={120} width="120" height="100" rx="8" fill={PALETTE.fabricBlue} stroke={PALETTE.ink} strokeWidth={LINE} transform="rotate(15 280 170)" />
        </g>
      )}
      {seg === 1 && (
        <g transform="translate(900 640)">
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="soft" facing="right" armGesture="forward" />
          <Character def={CHARACTERS.child6} x={120} y={130} scale={0.5} pose="idle" expression="soft" facing="right" />
        </g>
      )}
      {seg === 2 && (
        <g transform="translate(900 700)">
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="worried" facing="right" armGesture="forward" />
          <rect x={180} y={120} width="200" height="80" rx="10" fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
          <Character def={CHARACTERS.child6} x={280} y={140} scale={0.45} pose="idle" expression="quiet" facing="left" />
          {/* Dadi passing, looks at Salma's room, ignores Jahanara */}
          <g transform="translate(500 760)"><Character def={CHARACTERS.dadi} x={100} y={40} scale={0.7} pose="walk" walkPhase={frame * 0.2} facing="left" expression="soft" /></g>
        </g>
      )}
      <NarrationText text={narrationTextFor(Math.round(138.58 * 24), Math.round(160.71 * 24))} />
    </svg>
  );
};

// ============================== SHOT 11 — Dadi returns with chickens ======
export const DadiChickensReturn: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      {/* Dadi walking in with cage */}
      <g transform={`translate(${200 + ease(p) * 500} ${900 - ease(p) * 0})`}>
        <FootShadow x={120} y={150} w={90} opacity={0.2} />
        <Character def={CHARACTERS.dadi} x={120} y={40} scale={0.82} pose="holding" expression="neutral" facing="right" />
        {/* cage with chickens */}
        <g transform="translate(180 80)">
          <rect x="0" y="0" width="120" height="90" fill="#9A7A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
          <Chicken x={30} y={40} big size={0.5} headTurn={Math.sin(frame * 0.2)} />
          <Chicken x={80} y={50} size={0.4} color="#C89858" headTurn={Math.sin(frame * 0.15)} />
        </g>
      </g>
      {/* Jahanara at kitchen door watching */}
      <g transform="translate(120 760)">
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="right" />
      </g>
      <NarrationText text={narrationTextFor(Math.round(161.72 * 24), Math.round(170.91 * 24))} />
    </svg>
  );
};

// ============================== SHOT 12 — chicken division dialogue =======
export const ChickenDivision: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(171.95 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      <g transform="translate(820 760)">
        <FootShadow x={140} y={160} w={90} />
        <Character def={CHARACTERS.dadi} x={140} y={40} scale={0.85} pose="standTalk" expression="neutral" facing="right" armGesture="pointing" mouthOpen={Math.abs(Math.sin(frame * 0.25)) * 0.5} />
        <Chicken x={240} y={150} big size={0.7} headTurn={Math.sin(frame * 0.2)} />
        <Chicken x={60} y={160} size={0.6} color="#C89858" headTurn={Math.sin(frame * 0.15)} />
      </g>
      <g transform="translate(1320 780)">
        <FootShadow x={120} y={160} w={90} />
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.82} pose="standTalk" expression="quiet" facing="left" armGesture="forward" mouthOpen={Math.abs(Math.sin(frame * 0.22)) * 0.4} />
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(178.16 * 24))} position="top-right" />
      <NarrationText text={narrationTextFor(startFrame, Math.round(178.16 * 24))} />
    </svg>
  );
};

// ============================== SHOT 13 — Dadi counting ===================
export const DadiCounting: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(179.14 * 24);
  const dolly = 1 + ease(Math.min(1, p * 0.8)) * 0.15;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${dolly}) translate(-960 -540)`}>
        <VillageCourtyard />
        {/* chickens foreground */}
        <Chicken x={420} y={900} big size={0.9} headTurn={Math.sin(frame * 0.2)} />
        <Chicken x={1500} y={900} size={0.8} color="#C89858" headTurn={Math.sin(frame * 0.15)} />
        <g transform="translate(820 760)">
          <FootShadow x={140} y={160} w={90} />
          <Character def={CHARACTERS.dadi} x={140} y={40} scale={0.82} pose="standTalk" expression="neutral" facing="right" armGesture="pointing" mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.5} />
        </g>
        <g transform="translate(1320 780)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="quiet" facing="left" armGesture="down" />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(198.29 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 14 — Dadi irritated ==================
export const DadiIrritated: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(199.17 * 24);
  const microDrift = Math.sin(frame * 0.1) * 3;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="afternoon" />
      <g transform={`translate(${microDrift} 0)`}>
        <g transform="translate(860 740)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.dadi} x={120} y={40} scale={0.9} pose="standTalk" expression="angry" facing="right" armGesture="pointing" mouthOpen={Math.abs(Math.sin(frame * 0.25)) * 0.6} />
        </g>
        {/* Jahanara shoulder foreground */}
        <g transform="translate(1200 780)">
          <FootShadow x={80} y={150} w={70} />
          <Character def={CHARACTERS.jahanara} x={80} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="left" armGesture="down" />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(209.58 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 15 — Jahanara protest ================
export const JahanaraProtest: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(210.42 * 24);
  const dolly = p > 0.5 ? 1 + ease((p - 0.5) / 0.5) * 0.12 : 1;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${dolly}) translate(-960 -540)`}>
        <VillageCourtyard />
        <g transform="translate(820 760)">
          <FootShadow x={140} y={160} w={90} />
          <Character def={CHARACTERS.jahanara} x={140} y={40} scale={0.85} pose="standTalk" expression="worried" facing="right" armGesture="forward" mouthOpen={Math.abs(Math.sin(frame * 0.18)) * 0.5} />
        </g>
        <g transform="translate(1320 780)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.dadi} x={120} y={40} scale={0.8} pose="standTalk" expression="angry" facing="left" armGesture="down" />
        </g>
        {/* kitchen area hint */}
        <g transform="translate(60 700)" opacity={0.7}>
          <Ledger x={80} y={120} />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(224.35 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 16 — Dadi dismiss ====================
export const DadiDismiss: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(225.27 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      {/* Dadi foreground left */}
      <g transform="translate(380 740)">
        <FootShadow x={120} y={160} w={90} />
        <Character def={CHARACTERS.dadi} x={120} y={40} scale={0.85} pose="standTalk" expression="angry" facing="right" armGesture="pointing" mouthOpen={Math.abs(Math.sin(frame * 0.22)) * 0.6} />
      </g>
      {/* Jahanara center, takes pot lid, exits */}
      <g transform={`translate(${820 + ease(Math.max(0, (p - 0.4) / 0.6)) * 300} 800)`}>
        <FootShadow x={120} y={160} w={90} opacity={1 - ease(Math.max(0, (p - 0.7) / 0.3))} />
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.82} pose="holding" expression="resigned" facing="right" walkPhase={p > 0.4 ? frame * 0.25 : 0} />
        <Pot x={200} y={120} />
      </g>
      {/* Jamal background, half-step then stops */}
      <g transform="translate(1400 820)">
        <FootShadow x={100} y={150} w={80} />
        <Character def={CHARACTERS.jamal} x={100} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="left" />
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(243.02 * 24))} position="top-left" />
    </svg>
  );
};

// ============================== SHOT 17 — two pots cooking ================
export const TwoPotsCooking: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      {/* kitchen 3/4 angle */}
      <rect x="0" y="640" width="600" height="440" fill="#B89868" />
      <g transform="translate(280 760)">
        <Pot x={-120} y={40} big steam steamPhase={frame * 0.1} />
        <Pot x={120} y={40} steam steamPhase={frame * 0.12} />
        {/* Dadi hands off big pot to Salma */}
        <Character def={CHARACTERS.dadi} x={-120} y={-60} scale={0.7} pose="holding" expression="neutral" facing="right" armGesture="forward" />
        <g transform={`translate(${ease(Math.min(1, p * 1.4)) * 60} 0)`}>
          <Character def={CHARACTERS.salma} x={120} y={-60} scale={0.7} pose="holding" expression="soft" facing="left" armGesture="forward" />
        </g>
        <g transform="translate(420 80)">
          <Character def={CHARACTERS.jahanara} x={100} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="right" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(244.17 * 24), Math.round(256.19 * 24))} />
    </svg>
  );
};

// ============================== SHOT 18 — pot open =========================
export const PotOpen: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const lidY = -ease(Math.min(1, p * 1.5)) * 40;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      <g transform="translate(820 780)">
        <FootShadow x={120} y={180} w={90} />
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.82} pose="standTalk" expression="quiet" facing="right" armGesture="forward" />
        {/* pot with open lid */}
        <Pot x={260} y={120} />
        <g transform={`translate(260 ${116 + lidY})`}>
          <path d="M -34 -4 Q -34 -22 0 -22 Q 34 -22 34 -4 Z" fill="#7A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
          <ellipse cx="0" cy="-4" rx="34" ry="8" fill="#8A7A5A" stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        {/* steam rising */}
        <g opacity={0.5}>
          <path d="M 250 100 Q 245 70 255 40" fill="none" stroke={PALETTE.cream} strokeWidth="8" opacity={0.5} />
        </g>
      </g>
      {/* Salma at door behind */}
      <g transform="translate(1380 800)" opacity={0.9}>
        <Character def={CHARACTERS.salma} x={100} y={40} scale={0.72} pose="standTalk" expression="quiet" facing="left" />
      </g>
      <NarrationText text={narrationTextFor(Math.round(257.02 * 24), Math.round(261.66 * 24))} />
    </svg>
  );
};

// ============================== SHOT 19 — Jahanara asks Salma ============
export const JahanaraAsksSalma: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(262.73 * 24);
  const pushIn = p > 0.5 && p < 0.85 ? 1 + (p - 0.5) * 0.2 : p >= 0.85 ? 1.2 : 1;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      <g transform={`translate(960 540) scale(${pushIn}) translate(-960 -540)`}>
        <g transform="translate(700 780)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.82} pose="standTalk" expression="worried" facing="right" armGesture="forward" mouthOpen={Math.abs(Math.sin(frame * 0.18)) * 0.5} />
        </g>
        <g transform="translate(1240 780)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.salma} x={120} y={40} scale={0.8} pose="standTalk" expression="worried" facing="left" armGesture="down" mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.4} />
        </g>
        {/* pot between them */}
        <Pot x={960} y={920} steam steamPhase={frame * 0.1} />
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(288.63 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 20 — Jahanara leaves, eating ============
export const JahanaraLeavesEating: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard />
      {/* Jahanara walking to her room, back view */}
      <g transform={`translate(${400 + ease(Math.min(1, p * 1.2)) * 700} 840)`}>
        <FootShadow x={120} y={160} w={90} />
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="holding" expression="resigned" facing="right" walkPhase={frame * 0.25} />
        <Pot x={200} y={120} />
      </g>
      {/* dining wide: family on mat */}
      <g transform="translate(0 0)" opacity={p > 0.3 ? 1 : 0}>
        <g transform="translate(900 820)">
          <FootShadow x={200} y={180} w={140} />
          <Character def={CHARACTERS.dadi} x={80} y={60} scale={0.7} pose="sit" expression="soft" facing="right" />
          <Character def={CHARACTERS.kamal} x={240} y={60} scale={0.7} pose="sit" expression="quiet" facing="left" />
          <Character def={CHARACTERS.salma} x={320} y={60} scale={0.7} pose="sit" expression="quiet" facing="left" />
          <Character def={CHARACTERS.child6} x={200} y={140} scale={0.45} pose="idle" expression="soft" facing="right" />
          {/* plate with big piece for child */}
          <ellipse cx={200} cy={200} rx={50} ry={20} fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        {/* Jahanara's closed door edge */}
        <g transform="translate(1500 700)"><Door x={160} y={0} open={0} width={140} height={240} /></g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(289.80 * 24), Math.round(302.74 * 24))} />
    </svg>
  );
};

// ============================== SHOT 21 — Dadi asks if she ate ==========
export const DadiAsksAte: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="afternoon" />
      {/* seated family, lateral dolly */}
      <g transform={`translate(${-30 + ease(p) * 60} 0)`}>
        <g transform="translate(820 800)">
          <FootShadow x={200} y={180} w={140} />
          <Character def={CHARACTERS.dadi} x={60} y={60} scale={0.72} pose="sit" expression="neutral" facing="right" armGesture="forward" />
          <Character def={CHARACTERS.salma} x={200} y={60} scale={0.72} pose="sit" expression="quiet" facing="left" />
          <Character def={CHARACTERS.kamal} x={340} y={60} scale={0.72} pose="sit" expression="quiet" facing="left" />
          <Character def={CHARACTERS.jamal} x={480} y={60} scale={0.72} pose="sit" expression="quiet" facing="left" />
        </g>
        {/* closed door */}
        <g transform="translate(1480 700)"><Door x={120} y={0} open={0} width={130} height={230} /></g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(303.83 * 24), Math.round(311.61 * 24))} />
    </svg>
  );
};

// ============================== SHOT 22 — Dadi line, child asks ==========
export const DadiLineChildAsks: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(312.77 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="afternoon" />
      {p < 0.45 && (
        <g transform="translate(860 720)">
          <FootShadow x={120} y={170} w={90} />
          <Character def={CHARACTERS.dadi} x={120} y={40} scale={0.88} pose="sit" expression="neutral" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.5} />
        </g>
      )}
      {p >= 0.45 && (
        <g>
          {/* child POV table */}
          <g transform="translate(960 620)">
            <rect x="0" y="0" width="1000" height="400" fill="#C9B68F" opacity={0.5} />
            <ellipse cx={200} cy={180} rx={80} ry={30} fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
            <path d="M 170 170 Q 200 140 230 170 Q 220 195 200 190 Q 180 195 170 170 Z" fill="#9A5A3A" stroke={PALETTE.ink} strokeWidth={LINE} />
            <ellipse cx={700} cy={180} rx={70} ry={28} fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
          </g>
          {/* child looking at closed door */}
          <g transform="translate(1480 820)"><Door x={120} y={0} open={0} width={130} height={230} /></g>
          <g transform="translate(900 820)">
            <FootShadow x={100} y={150} w={80} />
            <Character def={CHARACTERS.child6} x={100} y={40} scale={0.6} pose="standTalk" expression="soft" facing="right" />
            <Character def={CHARACTERS.salma} x={260} y={40} scale={0.7} pose="sit" expression="quiet" facing="left" armGesture="forward" />
          </g>
        </g>
      )}
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(340.19 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 23 — Jamal comfort ================
export const JamalComfort: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(341.38 * 24);
  const arc = Math.sin(p * Math.PI) * 30;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="evening" />
      <g transform={`translate(${arc} 0)`}>
        <g transform="translate(760 780)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.82} pose="standTalk" expression="resigned" facing="right" armGesture="sewing" />
        </g>
        <g transform={`translate(${ease(Math.min(1, p * 1.3)) * 80} 0)`}>
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jamal} x={120} y={40} scale={0.8} pose="standTalk" expression="quiet" facing="left" armGesture={p > 0.6 ? "down" : "forward"} mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.4} />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(361.16 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 24 — brothers argument ==============
export const BrothersArgument: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(362.21 * 24);
  const pullBack = 1 - ease(p) * 0.12;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pullBack}) translate(-960 -540)`}>
        <VillageCourtyard timeOfDay="evening" />
        {/* foreground clothesline divider */}
        <g transform="translate(960 400)">
          <line x1="-100" y1="0" x2="100" y2="0" stroke={PALETTE.ink} strokeWidth="3" />
          <path d="M -40 0 L -35 80 L -45 80 Z" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE_THIN} opacity={0.7} />
        </g>
        <g transform="translate(420 800)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jamal} x={120} y={40} scale={0.8} pose="standTalk" expression="quiet" facing="right" armGesture="forward" mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.5} />
        </g>
        <g transform="translate(1380 800)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.kamal} x={120} y={40} scale={0.8} pose="standTalk" expression="worried" facing="left" armGesture="up" mouthOpen={Math.abs(Math.sin(frame * 0.22)) * 0.5} />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(383.49 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 25 — after Eid, cold courtyard ======
export const AfterEidCold: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const lateral = -50 + ease(p) * 250;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="evening" />
      <g transform={cam(frame, duration, { tx: lateral })}>
        {/* empty cot */}
        <g transform="translate(420 760)">
          <rect x="0" y="0" width="160" height="60" fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
          <rect x="0" y="-4" width="160" height="14" fill="#6A5A3A" stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        {/* Jahanara-child warmth */}
        <g transform="translate(900 780)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="soft" facing="right" armGesture="forward" />
          <Character def={CHARACTERS.child6} x={200} y={130} scale={0.5} pose="idle" expression="soft" facing="left" />
        </g>
        {/* Salma passing, looks back then enters */}
        <g transform={`translate(${1200 + ease(Math.max(0, (p - 0.5) / 0.5)) * 200} 820)`}>
          <FootShadow x={100} y={150} w={80} />
          <Character def={CHARACTERS.salma} x={100} y={40} scale={0.75} pose="walk" walkPhase={frame * 0.2} facing="right" expression="quiet" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(384.38 * 24), Math.round(396.44 * 24))} />
    </svg>
  );
};

// ============================== SHOT 26 — child sewing question ==========
export const ChildSewingQuestion: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(397.60 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <InteriorRoom warm showWindow />
      <g transform="translate(900 700)">
        <FootShadow x={140} y={200} w={100} />
        <Character def={CHARACTERS.jahanara} x={140} y={60} scale={0.82} pose="sit" expression="soft" facing="right" armGesture="sewing" />
        <Sewing x={220} y={150} threadPhase={frame * 0.3} />
        {/* child entering */}
        <g transform={`translate(${-200 + ease(Math.min(1, p * 1.2)) * 200} 0)`}>
          <FootShadow x={100} y={180} w={80} />
          <Character def={CHARACTERS.child6} x={100} y={80} scale={0.55} pose="idle" expression="soft" facing="right" />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(415.46 * 24))} position="top-left" />
    </svg>
  );
};

// ============================== SHOT 27 — Jahanara deep question =========
export const JahanaraDeepQuestion: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(416.26 * 24);
  const pullBack = 1 - ease(Math.min(1, p * 1.2)) * 0.1;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pullBack}) translate(-960 -540)`}>
        <InteriorRoom warm showWindow />
        <g transform="translate(900 720)">
          <FootShadow x={120} y={180} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.88} pose="sit" expression="sad" facing="right" armGesture="sewing" mouthOpen={Math.abs(Math.sin(frame * 0.15)) * 0.4} />
          <Sewing x={200} y={140} threadPhase={frame * 0.25} />
          <g transform="translate(400 760)" opacity={0.7}>
            <Character def={CHARACTERS.child6} x={100} y={40} scale={0.5} pose="idle" expression="quiet" facing="left" />
          </g>
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(432.49 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 28 — hospital flashback age 4 ========
export const HospitalFlashback4: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g opacity={1}>
        <HospitalCorridor />
        {/* hospital bed with child */}
        <g transform="translate(760 640)">
          <rect x="0" y="0" width="400" height="180" rx="12" fill="#E8E8E8" stroke={PALETTE.ink} strokeWidth={LINE} />
          <rect x="0" y="0" width="400" height="40" fill="#D0D0D0" stroke={PALETTE.ink} strokeWidth={LINE} />
          {/* child small hand on sheet */}
          <g transform="translate(280 30)">
            <path d="M 0 0 Q -15 -8 -20 -25 L -10 -30 Q 0 -32 12 -26 L 18 -18 Q 20 -5 10 0 Z" fill={CHARACTERS.child6.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
          </g>
          {/* mother's hand holding */}
          <g transform="translate(300 40)">
            <path d="M 0 0 Q -18 -6 -22 -24 L -12 -28 Q 2 -30 14 -24 L 18 -14 Q 20 -4 10 0 Z" fill={CHARACTERS.salma.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
          </g>
        </g>
        {/* flashback warm edge */}
        <rect x="0" y="0" width="1920" height="1080" fill={PALETTE.amber} opacity={0.05} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(433.29 * 24), Math.round(445.14 * 24))} />
    </svg>
  );
};

// ============================== SHOT 29 — hospital fever rush =============
export const HospitalFeverRush: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const seg = Math.min(2, Math.floor(p * 3));
  const sway = Math.sin(frame * 0.2) * 4;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(${sway} 0)`}>
        {seg === 0 && (
          <>
            <InteriorRoom warm={false} showWindow={false} />
            <g transform="translate(900 620)">
              <rect x="0" y="0" width="360" height="160" rx="12" fill="#E8E8E8" stroke={PALETTE.ink} strokeWidth={LINE} />
              <Character def={CHARACTERS.child6} x={180} y={40} scale={0.4} pose="idle" expression="sad" facing="right" />
              <Character def={CHARACTERS.salma} x={280} y={20} scale={0.5} pose="standTalk" expression="worried" facing="left" armGesture="forward" />
            </g>
          </>
        )}
        {seg === 1 && (
          <>
            <InteriorRoom warm={false} showWindow={false} />
            <g transform="translate(900 640)">
              <Character def={CHARACTERS.salma} x={160} y={40} scale={0.55} pose="holding" expression="worried" facing="right" />
              <Character def={CHARACTERS.child6} x={240} y={100} scale={0.4} pose="idle" expression="sad" facing="left" />
            </g>
          </>
        )}
        {seg === 2 && (
          <>
            <HospitalCorridor />
            <g transform={`translate(${200 + ease(p) * 600} 700)`}>
              <Character def={CHARACTERS.salma} x={120} y={40} scale={0.6} pose="holding" expression="worried" facing="right" walkPhase={frame * 0.3} />
              <rect x="200" y="80" width="160" height="60" rx="10" fill="#E8E8E8" stroke={PALETTE.ink} strokeWidth={LINE} />
              <Character def={CHARACTERS.child6} x={280} y={90} scale={0.35} pose="idle" expression="sad" facing="left" />
            </g>
          </>
        )}
      </g>
      <NarrationText text={narrationTextFor(Math.round(446.49 * 24), Math.round(468.86 * 24))} />
    </svg>
  );
};

// ============================== SHOT 30 — corridor blood mismatch =========
export const CorridorBloodMismatch: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <HospitalCorridor />
      {/* mother seated */}
      <g transform="translate(500 760)">
        <FootShadow x={120} y={180} w={90} />
        <Character def={CHARACTERS.salma} x={120} y={40} scale={0.75} pose="sit" expression="worried" facing="right" armGesture="down" />
        <Phone x={220} y={40} glow />
      </g>
      {/* doctor/nurse with clipboard */}
      <g transform="translate(1200 720)">
        <FootShadow x={120} y={200} w={90} />
        <Character def={CHARACTERS.kamal} x={120} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="left" armGesture="forward" />
        <rect x="200" y="80" width="50" height="70" fill="#D8C8A8" stroke={PALETTE.ink} strokeWidth={LINE} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(469.96 * 24), Math.round(487.02 * 24))} />
    </svg>
  );
};

// ============================== SHOT 31 — Jahanara comes to hospital =====
export const JahanaraComesHospital: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {p < 0.35 ? (
        <>
          <VillageCourtyard timeOfDay="evening" />
          <g transform="translate(820 760)">
            <FootShadow x={120} y={160} w={90} />
            <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="worried" facing="right" />
          </g>
        </>
      ) : (
        <>
          <HospitalCorridor />
          <g transform={`translate(${200 + ease((p - 0.35) / 0.65) * 900} 760)`}>
            <FootShadow x={120} y={160} w={90} />
            <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="walk" walkPhase={frame * 0.3} facing="right" expression="worried" armGesture="forward" />
          </g>
          {/* Salma in background */}
          <g transform="translate(1400 760)" opacity={0.85}>
            <Character def={CHARACTERS.salma} x={100} y={40} scale={0.65} pose="sit" expression="worried" facing="left" />
          </g>
        </>
      )}
      <NarrationText text={narrationTextFor(Math.round(488.09 * 24), Math.round(502.21 * 24))} />
    </svg>
  );
};

// ============================== SHOT 32 — blood donation ==================
export const BloodDonation: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <HospitalCorridor />
      <g transform="translate(900 680)">
        <FootShadow x={120} y={180} w={90} />
        <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="sit" expression="quiet" facing="right" armGesture="forward" />
        {/* arm with bandage */}
        <g transform="translate(240 80)">
          <path d="M 0 0 Q 40 10 80 0 L 80 30 Q 40 40 0 30 Z" fill={CHARACTERS.jahanara.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
          <rect x="30" y="6" width="30" height="20" fill="#E8E0D0" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
          <BloodBag x={120} y={-20} opacity={0.7} />
        </g>
        {/* nurse */}
        <g transform="translate(420 700)">
          <Character def={CHARACTERS.salma} x={100} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="left" />
        </g>
      </g>
      {/* OT door indicator */}
      <g transform="translate(1700 500)">
        <rect x="-60" y="0" width="60" height="200" fill="#A0A8AC" stroke={PALETTE.ink} strokeWidth={LINE} />
        <circle cx="-10" cy="40" r="8" fill={PALETTE.blood} opacity={0.7} />
      </g>
      <NarrationText text={narrationTextFor(Math.round(503.24 * 24), Math.round(514.28 * 24))} />
    </svg>
  );
};

// ============================== SHOT 33 — Jahanara weak after ===========
export const JahanaraWeakAfter: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const lean = Math.sin(frame * 0.1) * 3;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <HospitalCorridor />
      <g transform={`translate(${lean} 0)`}>
        <g transform="translate(760 720)">
          <FootShadow x={120} y={160} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="sit" expression="quiet" facing="right" armGesture="down" />
          {/* water glass */}
          <g transform="translate(220 60)">
            <rect x="0" y="0" width="28" height="40" fill={PALETTE.skyDay} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.8} />
          </g>
        </g>
        {/* staff passing foreground parallax */}
        <g transform={`translate(${ease(p) * 200} 600)`} opacity={0.6}>
          <Character def={CHARACTERS.kamal} x={100} y={40} scale={0.6} pose="walk" walkPhase={frame * 0.2} facing="right" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(515.37 * 24), Math.round(523.25 * 24))} />
    </svg>
  );
};

// ============================== SHOT 34 — Salma thanks =================
export const SalmaThanks: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(523.98 * 24);
  const dollyIn = 1 + ease(Math.min(1, p * 0.8)) * 0.12;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${dollyIn}) translate(-960 -540)`}>
        <HospitalCorridor />
        <g transform="translate(820 680)">
          <rect x="0" y="120" width="440" height="140" rx="12" fill="#E8E8E8" stroke={PALETTE.ink} strokeWidth={LINE} />
          <Character def={CHARACTERS.child6} x={220} y={120} scale={0.4} pose="idle" expression="quiet" facing="right" />
          <Character def={CHARACTERS.salma} x={120} y={40} scale={0.7} pose="standTalk" expression="sad" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.18)) * 0.4} />
          <Character def={CHARACTERS.jahanara} x={320} y={40} scale={0.7} pose="standTalk" expression="soft" facing="left" armGesture="forward" />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(545.56 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 35 — Jahanara secret request ===========
export const JahanaraSecretRequest: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(546.53 * 24);
  const pushIn = 1 + ease(Math.min(1, p * 0.7)) * 0.15;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pushIn}) translate(-960 -540)`}>
        <HospitalCorridor />
        {/* window frame foreground */}
        <g transform="translate(400 200)" opacity={0.5}>
          <rect x="0" y="0" width="300" height="200" fill="none" stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        <g transform="translate(820 700)">
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.16)) * 0.4} />
          <Character def={CHARACTERS.salma} x={300} y={40} scale={0.75} pose="standTalk" expression="sad" facing="left" />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(569.29 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 36 — Salma silence match ============
export const SalmaSilenceMatch: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {p < 0.5 ? (
        <>
          <HospitalCorridor />
          <g transform="translate(900 720)">
            <Character def={CHARACTERS.salma} x={120} y={40} scale={0.8} pose="standTalk" expression="sad" facing="right" />
          </g>
        </>
      ) : (
        <>
          <VillageCourtyard timeOfDay="evening" />
          <g transform="translate(820 740)">
            <FootShadow x={120} y={170} w={90} />
            <Character def={CHARACTERS.salma} x={120} y={40} scale={0.82} pose="sit" expression="quiet" facing="right" />
          </g>
          {/* dining table others */}
          <g transform="translate(1100 820)" opacity={0.8}>
            <Character def={CHARACTERS.dadi} x={80} y={40} scale={0.6} pose="sit" expression="soft" facing="right" />
            <Character def={CHARACTERS.kamal} x={200} y={40} scale={0.6} pose="sit" expression="quiet" facing="left" />
          </g>
        </>
      )}
      <NarrationText text={narrationTextFor(Math.round(570.14 * 24), Math.round(583.38 * 24))} />
    </svg>
  );
};

// ============================== SHOT 37 — Salma fear internal =============
export const SalmaFearInternal: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const slide = -80 + ease(p) * 160;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="evening" />
      <g transform={`translate(${slide} 0)`}>
        {/* Salma's clasped hands foreground */}
        <g transform="translate(760 820)">
          <path d="M 0 0 Q -20 -10 -25 -30 L -10 -35 Q 5 -37 20 -30 L 25 -15 Q 28 -2 14 0 Z" fill={CHARACTERS.salma.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
          <path d="M 30 0 Q 50 -10 55 -30 L 40 -35 Q 25 -37 10 -30 Z" fill={CHARACTERS.salma.skin} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.9} />
        </g>
        {/* blurred family background */}
        <g opacity={0.4}>
          <g transform="translate(1100 740)"><Character def={CHARACTERS.dadi} x={100} y={40} scale={0.7} pose="standTalk" expression="angry" facing="left" /></g>
          <g transform="translate(1400 760)"><Character def={CHARACTERS.kamal} x={100} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="left" /></g>
          <g transform="translate(400 740)"><Character def={CHARACTERS.jamal} x={100} y={40} scale={0.7} pose="standTalk" expression="quiet" facing="right" /></g>
        </g>
        {/* Salma alone at end */}
        <g transform="translate(900 760)" opacity={p > 0.7 ? 1 : 0}>
          <FootShadow x={120} y={170} w={90} />
          <Character def={CHARACTERS.salma} x={120} y={40} scale={0.8} pose="standTalk" expression="sad" facing="right" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(584.15 * 24), Math.round(602.00 * 24))} />
    </svg>
  );
};

// ============================== SHOT 38 — after Eid three times =========
export const AfterEidThreeTimes: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const seg = Math.min(2, Math.floor(p * 3));
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay={seg === 0 ? "evening" : "afternoon"} flashback={seg > 0} />
      {seg === 0 && (
        <g transform="translate(900 760)">
          <FootShadow x={120} y={170} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="standTalk" expression="soft" facing="right" armGesture="forward" />
          <Character def={CHARACTERS.child6} x={220} y={140} scale={0.5} pose="idle" expression="soft" facing="left" />
          <g transform="translate(1200 800)" opacity={0.7}><Character def={CHARACTERS.salma} x={100} y={40} scale={0.6} pose="standTalk" expression="quiet" facing="left" /></g>
        </g>
      )}
      {seg === 1 && (
        <g transform="translate(700 700)">
          <rect x="0" y="0" width="200" height="120" fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.6} />
          <rect x="10" y="10" width="180" height="100" fill="#6A5A3A" stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.5} />
          {/* dust in window */}
          <g opacity={0.4}>{Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={20 + i * 18} cy={30 + (i % 3) * 20} r="2" fill={PALETTE.amber} />)}</g>
        </g>
      )}
      {seg === 2 && (
        <g transform="translate(700 760)">
          <FootShadow x={120} y={170} w={90} />
          <Character def={CHARACTERS.jamal} x={120} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="right" />
          <FootShadow x={320} y={170} w={90} />
          <Character def={CHARACTERS.kamal} x={320} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="left" />
          {/* boundary stake */}
          <g transform="translate(220 820)">
            <rect x="-4" y="0" width="8" height="80" fill="#8A6A3A" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
          </g>
        </g>
      )}
      <NarrationText text={narrationTextFor(Math.round(603.78 * 24), Math.round(620.97 * 24))} />
    </svg>
  );
};

// ============================== SHOT 39 — two houses, school =============
export const TwoHousesSchool: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageCourtyard timeOfDay="morning" />
      {/* path between two houses */}
      <path d="M 820 1080 L 1100 700" stroke="#D4C098" strokeWidth="60" fill="none" opacity={0.5} />
      {/* old big house left */}
      <g transform="translate(120 500)"><Door x={160} y={0} open={0.3} width={150} height={250} /></g>
      {/* new house right */}
      <g transform="translate(1500 500)"><Door x={160} y={0} open={0.2} width={150} height={250} /></g>
      {/* Jahanara on veranda calling */}
      <g transform="translate(240 720)">
        <FootShadow x={100} y={160} w={80} />
        <Character def={CHARACTERS.jahanara} x={100} y={40} scale={0.75} pose="standTalk" expression="soft" facing="right" armGesture="forward" mouthOpen={Math.abs(Math.sin(frame * 0.15)) * 0.4} />
      </g>
      {/* grown girl walking with schoolbag */}
      <g transform={`translate(${600 + ease(p) * 500} 800)`}>
        <FootShadow x={100} y={150} w={80} />
        <Character def={CHARACTERS.child6} x={100} y={40} scale={0.7} pose="walk" walkPhase={frame * 0.25} facing="right" />
        <rect x="140" y="60" width="40" height="50" rx="6" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE} />
      </g>
      {/* Salma watching from shadow */}
      <g transform="translate(1400 740)" opacity={0.7}>
        <Character def={CHARACTERS.salma} x={100} y={40} scale={0.6} pose="standTalk" expression="quiet" facing="left" />
      </g>
      <NarrationText text={narrationTextFor(Math.round(622.35 * 24), Math.round(648.06 * 24))} />
    </svg>
  );
};

// ============================== SHOT 40 — adult asks Mom ==================
export const AdultAsksMom: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(649.04 * 24);
  const slide = p > 0.4 ? ease((p - 0.4) / 0.6) * 80 : 0;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <InteriorRoom warm showWindow />
      <g transform={`translate(${slide} 0)`}>
        <g transform="translate(760 700)">
          <FootShadow x={140} y={180} w={100} />
          <Character def={CHARACTERS.child6} x={140} y={40} scale={0.85} pose="standTalk" expression="soft" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.15)) * 0.4} />
        </g>
        <g transform="translate(1140 700)">
          <FootShadow x={120} y={180} w={90} />
          <Character def={CHARACTERS.salma} x={120} y={40} scale={0.85} pose="sit" expression="sad" facing="left" />
        </g>
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(675.58 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 41 — forgiveness =====================
export const Forgiveness: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(676.44 * 24);
  const isMemory = p > 0.6 && p < 0.82;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {isMemory ? (
        <>
          <InteriorRoom warm={false} showWindow={false} />
          <g transform="translate(900 700)">
            <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.9} pose="standTalk" expression="soft" facing="right" />
          </g>
          <rect x="0" y="0" width="1920" height="1080" fill={PALETTE.amber} opacity={0.08} />
        </>
      ) : (
        <>
          <InteriorRoom warm showWindow />
          <g transform="translate(820 700)">
            <FootShadow x={140} y={180} w={100} />
            <Character def={CHARACTERS.child6} x={140} y={40} scale={0.85} pose="standTalk" expression="soft" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.15)) * 0.4} />
            <Character def={CHARACTERS.salma} x={320} y={40} scale={0.82} pose="sit" expression="sad" facing="left" />
            {/* tea cup foreground */}
            <g transform="translate(540 760)">
              <ellipse cx="0" cy="0" rx="24" ry="10" fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
              <path d="M 0 -2 Q -2 -14 0 -14 Q 2 -14 0 -2 Z" fill="none" opacity={0.5} />
            </g>
          </g>
        </>
      )}
      {!isMemory && <DialogueBubble text={dialogueTextFor(startFrame, Math.round(699.03 * 24))} position="top-center" />}
    </svg>
  );
};

// ============================== SHOT 42 — Jahanara old, market ==========
export const JahanaraOldMarket: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const pullBack = 1 + ease(p) * 0.08;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pullBack}) translate(-960 -540)`}>
        <VillageCourtyard timeOfDay="morning" />
        {/* old Jahanara on veranda */}
        <g transform="translate(700 740)">
          <FootShadow x={120} y={170} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.8} pose="sit" expression="quiet" facing="right" armGesture="down" />
        </g>
        {/* Jamal with stick nearby */}
        <g transform="translate(1100 760)">
          <FootShadow x={100} y={160} w={80} />
          <Character def={CHARACTERS.jamal} x={100} y={40} scale={0.75} pose="sit" expression="quiet" facing="left" />
          <line x1="140" y1="20" x2="140" y2="120" stroke={PALETTE.ink} strokeWidth="4" />
        </g>
        {/* narrator walking to market */}
        <g transform={`translate(${200 + ease(p) * 600} 860)`}>
          <FootShadow x={100} y={140} w={70} />
          <Character def={CHARACTERS.narrator} x={100} y={40} scale={0.7} pose="walk" walkPhase={frame * 0.28} facing="right" />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(700.81 * 24), Math.round(712.27 * 24))} />
    </svg>
  );
};

// ============================== SHOT 43 — equal chickens shop =============
export const EqualChickensShop: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(712.84 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageMarket timeOfDay="morning" />
      {/* chicken coop foreground */}
      <g transform="translate(250 640)">
        <rect x="0" y="0" width="220" height="180" fill="#9A7A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
        <Chicken x={60} y={80} big size={0.6} headTurn={Math.sin(frame * 0.2)} />
        <Chicken x={150} y={90} size={0.6} color="#C89858" headTurn={Math.sin(frame * 0.15)} />
      </g>
      {/* shopkeeper behind counter */}
      <g transform="translate(1100 700)">
        <FootShadow x={120} y={200} w={90} />
        <Character def={CHARACTERS.kamal} x={120} y={40} scale={0.8} pose="standTalk" expression="soft" facing="right" armGesture="forward" mouthOpen={Math.abs(Math.sin(frame * 0.2)) * 0.5} />
        <rect x="-100" y="150" width="440" height="40" fill="#C4A06A" stroke={PALETTE.ink} strokeWidth={LINE} />
      </g>
      {/* narrator right */}
      <g transform="translate(1500 760)">
        <FootShadow x={100} y={160} w={80} />
        <Character def={CHARACTERS.narrator} x={100} y={40} scale={0.78} pose="standTalk" expression="quiet" facing="left" mouthOpen={Math.abs(Math.sin(frame * 0.18)) * 0.4} />
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(727.19 * 24))} position="top-right" />
    </svg>
  );
};

// ============================== SHOT 44 — carry equal chickens ==========
export const CarryEqualChickens: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <VillageMarket timeOfDay="morning" />
      {/* narrator carrying two equal packets, rear tracking */}
      <g transform={`translate(960 760)`}>
        <FootShadow x={120} y={170} w={90} />
        <Character def={CHARACTERS.narrator} x={120} y={40} scale={0.82} pose="holding" expression="quiet" facing="right" walkPhase={frame * 0.28} />
        {/* two equal packets */}
        <g transform="translate(180 100)">
          <rect x="0" y="0" width="60" height="70" rx="8" fill={PALETTE.fabricRed} stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        <g transform="translate(260 100)">
          <rect x="0" y="0" width="60" height="70" rx="8" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
      </g>
      {/* two carriers going opposite directions */}
      <g transform={`translate(${300 + ease(p) * 200} 820)`}>
        <Character def={CHARACTERS.kamal} x={80} y={40} scale={0.65} pose="walk" walkPhase={frame * 0.25} facing="left" />
      </g>
      <g transform={`translate(${1400 - ease(p) * 200} 820)`}>
        <Character def={CHARACTERS.jamal} x={80} y={40} scale={0.65} pose="walk" walkPhase={frame * 0.25} facing="right" />
      </g>
      <NarrationText text={narrationTextFor(Math.round(727.98 * 24), Math.round(735.00 * 24))} />
    </svg>
  );
};

// ============================== SHOT 45 — Jahanara calls =================
export const JahanaraCalls: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(735.88 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {p < 0.5 ? (
        <>
          <VillageCourtyard timeOfDay="morning" />
          <g transform="translate(820 760)">
            <FootShadow x={120} y={170} w={90} />
            <Character def={CHARACTERS.narrator} x={120} y={40} scale={0.8} pose="standTalk" expression="quiet" facing="right" armGesture="forward" />
            <Phone x={240} y={40} glow />
          </g>
        </>
      ) : (
        <>
          <InteriorRoom warm showWindow />
          <g transform="translate(820 720)">
            <FootShadow x={120} y={180} w={90} />
            <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.85} pose="sit" expression="soft" facing="right" armGesture="down" mouthOpen={Math.abs(Math.sin(frame * 0.18)) * 0.4} />
            <Phone x={240} y={30} glow={p < 0.85} />
          </g>
        </>
      )}
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(752.50 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 46 — Jahanara asks Mom, invite =======
export const JahanaraAsksMomInvite: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(753.23 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {p < 0.45 ? (
        <>
          <InteriorRoom warm showWindow />
          <g transform="translate(900 700)">
            <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.85} pose="sit" expression="soft" facing="right" mouthOpen={Math.abs(Math.sin(frame * 0.15)) * 0.4} />
          </g>
        </>
      ) : (
        <>
          <VillageCourtyard timeOfDay="morning" />
          <g transform={`translate(${200 + ease((p - 0.45) / 0.55) * 600} 800)`}>
            <FootShadow x={100} y={150} w={80} />
            <Character def={CHARACTERS.narrator} x={100} y={40} scale={0.75} pose="walk" walkPhase={frame * 0.25} facing="right" />
          </g>
          {/* Mom's room door shadow */}
          <g transform="translate(1500 680)"><Door x={120} y={0} open={0.3} width={140} height={240} /></g>
        </>
      )}
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(767.75 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 47 — Mom, one day ==================
export const MomOneDay: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const startFrame = Math.round(768.46 * 24);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <InteriorRoom warm showWindow />
      {/* doorway frame */}
      <g transform="translate(640 360)">
        <rect x="0" y="0" width="640" height="440" fill="none" stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.5} />
      </g>
      <g transform="translate(820 720)">
        <FootShadow x={140} y={180} w={100} />
        <Character def={CHARACTERS.salma} x={140} y={40} scale={0.82} pose="sit" expression="quiet" facing="right" armGesture="sewing" />
        {/* folding cloth stops */}
        <rect x={240} y={120} width={120} height={80} fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.8} transform={`rotate(${Math.sin(frame * 0.1) * 3} 300 160)`} />
      </g>
      <g transform="translate(1280 760)">
        <FootShadow x={80} y={150} w={70} />
        <Character def={CHARACTERS.narrator} x={80} y={40} scale={0.75} pose="standTalk" expression="quiet" facing="left" />
      </g>
      <DialogueBubble text={dialogueTextFor(startFrame, Math.round(777.60 * 24))} position="top-center" />
    </svg>
  );
};

// ============================== SHOT 48 — three memory beats =============
export const ThreeMemoryBeats: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const seg = Math.min(2, Math.floor(p * 3));
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {seg === 0 && (
        <>
          <HospitalCorridor />
          <g transform="translate(820 680)">
            <rect x="0" y="120" width="400" height="140" rx="12" fill="#E8E8E8" stroke={PALETTE.ink} strokeWidth={LINE} />
            <Character def={CHARACTERS.child6} x={180} y={120} scale={0.4} pose="idle" expression="quiet" facing="right" />
            <g transform="translate(280 150)"><path d="M 0 0 Q -15 -6 -18 -22 L -8 -26 Q 2 -28 12 -22 L 16 -12 Q 18 -2 8 0 Z" fill={CHARACTERS.jahanara.skin} stroke={PALETTE.ink} strokeWidth={LINE} /></g>
          </g>
        </>
      )}
      {seg === 1 && (
        <>
          <VillageCourtyard timeOfDay="evening" />
          <g transform="translate(900 740)">
            <Character def={CHARACTERS.child6} x={120} y={40} scale={0.5} pose="idle" expression="soft" facing="right" />
            <ellipse cx={200} cy={120} rx={50} ry={20} fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE} />
            <path d="M 175 115 Q 200 95 225 115 Q 218 130 200 128 Z" fill="#9A5A3A" stroke={PALETTE.ink} strokeWidth={LINE} />
          </g>
        </>
      )}
      {seg === 2 && (
        <>
          <VillageCourtyard timeOfDay="evening" />
          <g transform="translate(820 740)">
            <FootShadow x={120} y={170} w={90} />
            <Character def={CHARACTERS.salma} x={120} y={40} scale={0.82} pose="sit" expression="quiet" facing="right" />
            {/* trembling fingers */}
            <g transform="translate(240 90)">
              <path d="M 0 0 Q -10 -5 -12 -20 L -4 -24 Q 4 -26 12 -20 L 14 -8 Q 15 -2 6 0 Z" fill={CHARACTERS.salma.skin} stroke={PALETTE.ink} strokeWidth={LINE} transform={`translate(${Math.sin(frame * 0.5) * 2} 0)`} />
            </g>
          </g>
        </>
      )}
      <NarrationText text={narrationTextFor(Math.round(778.15 * 24), Math.round(790.97 * 24))} />
    </svg>
  );
};

// ============================== SHOT 49 — Jahanara affection, distance ===
export const JahanaraAffectionDistance: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const pullBack = 1 + ease(p) * 0.12;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pullBack}) translate(-960 -540)`}>
        <VillageCourtyard timeOfDay="morning" />
        {/* veranda post foreground */}
        <VerandaPost x={300} y={440} h={360} />
        <g transform="translate(760 720)">
          <FootShadow x={120} y={170} w={90} />
          <Character def={CHARACTERS.jahanara} x={120} y={40} scale={0.85} pose="standTalk" expression="soft" facing="right" armGesture="forward" />
          <Character def={CHARACTERS.narrator} x={240} y={60} scale={0.7} pose="idle" expression="soft" facing="left" />
          {/* phone/photo */}
          <Phone x={320} y={80} glow={p < 0.6} />
        </g>
        {/* distant Salma's house */}
        <g transform="translate(1480 560)" opacity={0.6}>
          <Door x={120} y={0} open={0.2} width={130} height={220} />
        </g>
      </g>
      <NarrationText text={narrationTextFor(Math.round(791.98 * 24), Math.round(799.72 * 24))} />
    </svg>
  );
};

// ============================== SHOT 50 — final equal chickens ============
export const FinalEqualChickens: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, duration);
  const pullBack = 1 + ease(p) * 0.25;
  const fadeOut = p > 0.88 ? 1 - ease((p - 0.88) / 0.12) : 1;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${pullBack}) translate(-960 -540)`} opacity={fadeOut}>
        <VillageCourtyard timeOfDay="morning" />
        {/* two equal chicken packets center */}
        <g transform="translate(820 820)">
          <Chicken x={0} y={0} big={false} size={1.0} color="#D8A868" headTurn={Math.sin(frame * 0.15)} />
          <Chicken x={220} y={0} size={1.0} color="#C89858" headTurn={Math.sin(frame * 0.15 + 1)} />
          <line x1="110" y1="-40" x2="110" y2="60" stroke={PALETTE.ink} strokeWidth="2" opacity={0.2} />
        </g>
        {/* narrator's hand placing them equal distance */}
        <g transform={`translate(960 ${780 - ease(Math.min(1, p * 1.2)) * 40})`} opacity={p < 0.6 ? 1 : 0}>
          <path d="M -30 0 Q -30 -25 0 -28 Q 30 -25 30 0 Q 30 20 14 34 L 0 42 L -14 34 Q -30 20 -30 0 Z" fill={CHARACTERS.narrator.skin} stroke={PALETTE.ink} strokeWidth={LINE} />
        </g>
        {/* two houses distant, doors */}
        <g transform="translate(180 460)"><Door x={120} y={0} open={0.4} width={130} height={220} /></g>
        <g transform="translate(1500 460)"><Door x={120} y={0} open={0.2} width={130} height={220} /></g>
      </g>
      {p > 0.8 && <rect x="0" y="0" width="1920" height="1080" fill={PALETTE.ink} opacity={ease((p - 0.8) / 0.2) * 0.85} />}
      <NarrationText text={narrationTextFor(Math.round(800.72 * 24), Math.round(813.78 * 24))} visible={p < 0.8} />
    </svg>
  );
};

// Map of scene key -> component
export const SCENES: Record<string, React.FC<SceneProps>> = {
  chickensTopDown: ChickensTopDown,
  courtyardWide: CourtyardWide,
  childPovPlate: ChildPovPlate,
  courtyardEstablish: CourtyardEstablish,
  villageWomen: VillageWomen,
  jahanaraDrying: JahanaraDrying,
  ledgerKitchen: LedgerKitchen,
  jamalAvoidance: JamalAvoidance,
  salmaFeeding: SalmaFeeding,
  jahanaraCaring: JahanaraCaring,
  dadiChickensReturn: DadiChickensReturn,
  chickenDivision: ChickenDivision,
  dadiCounting: DadiCounting,
  dadiIrritated: DadiIrritated,
  jahanaraProtest: JahanaraProtest,
  dadiDismiss: DadiDismiss,
  twoPotsCooking: TwoPotsCooking,
  potOpen: PotOpen,
  jahanaraAsksSalma: JahanaraAsksSalma,
  jahanaraLeavesEating: JahanaraLeavesEating,
  dadiAsksAte: DadiAsksAte,
  dadiLineChildAsks: DadiLineChildAsks,
  jamalComfort: JamalComfort,
  brothersArgument: BrothersArgument,
  afterEidCold: AfterEidCold,
  childSewingQuestion: ChildSewingQuestion,
  jahanaraDeepQuestion: JahanaraDeepQuestion,
  hospitalFlashback4: HospitalFlashback4,
  hospitalFeverRush: HospitalFeverRush,
  corridorBloodMismatch: CorridorBloodMismatch,
  jahanaraComesHospital: JahanaraComesHospital,
  bloodDonation: BloodDonation,
  jahanaraWeakAfter: JahanaraWeakAfter,
  salmaThanks: SalmaThanks,
  jahanaraSecretRequest: JahanaraSecretRequest,
  salmaSilenceMatch: SalmaSilenceMatch,
  salmaFearInternal: SalmaFearInternal,
  afterEidThreeTimes: AfterEidThreeTimes,
  twoHousesSchool: TwoHousesSchool,
  adultAsksMom: AdultAsksMom,
  forgiveness: Forgiveness,
  jahanaraOldMarket: JahanaraOldMarket,
  equalChickensShop: EqualChickensShop,
  carryEqualChickens: CarryEqualChickens,
  jahanaraCalls: JahanaraCalls,
  jahanaraAsksMomInvite: JahanaraAsksMomInvite,
  momOneDay: MomOneDay,
  threeMemoryBeats: ThreeMemoryBeats,
  jahanaraAffectionDistance: JahanaraAffectionDistance,
  finalEqualChickens: FinalEqualChickens,
};
