// =============================================================================
// PROPS — reusable code-authored SVG props used across scenes
// =============================================================================
import React from "react";
import { PALETTE, LINE, LINE_THIN } from "../design/palette";

// ---------------------------------------------------------------------------
// Chicken — parameterized (big/small, color, walkPhase, headTurn)
// ---------------------------------------------------------------------------
export const Chicken: React.FC<{
  size?: number;
  big?: boolean;
  color?: string;
  walkPhase?: number;
  headTurn?: number; // -1..1
  x?: number;
  y?: number;
  opacity?: number;
}> = ({ size = 1, big = false, color = "#D8A868", walkPhase = 0, headTurn = 0, x = 0, y = 0, opacity = 1 }) => {
  const s = size * (big ? 1.15 : 0.85);
  const legSwing = Math.sin(walkPhase) * 8 * s;
  const bob = Math.abs(Math.sin(walkPhase)) * 4 * s;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`} opacity={opacity}>
      {/* legs */}
      <line x1="-10" y1="30" x2={-10 + legSwing} y2="58" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
      <line x1="10" y1="30" x2={10 - legSwing} y2="58" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
      {/* feet */}
      <path d={`M ${-14 + legSwing} 58 L ${-6 + legSwing} 58 L ${-10 + legSwing} 62 Z`} fill={PALETTE.ink} />
      <path d={`M ${6 - legSwing} 58 L ${14 - legSwing} 58 L ${10 - legSwing} 62 Z`} fill={PALETTE.ink} />
      {/* body */}
      <ellipse cx="0" cy="18" rx="34" ry="24" fill={color} stroke={PALETTE.ink} strokeWidth={LINE} />
      {/* wing */}
      <path d="M -20 14 Q -30 22 -14 26 Q -8 20 -14 12 Z" fill={PALETTE.amberDeep} opacity={0.6} stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
      {/* tail feathers */}
      <path d="M 30 14 Q 48 4 44 22 Q 42 14 34 18 Z" fill={PALETTE.amberDeep} stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
      {/* head */}
      <g transform={`translate(${headTurn * 10} -8)`}>
        <circle cx="0" cy="-14" r="12" fill={color} stroke={PALETTE.ink} strokeWidth={LINE} />
        {/* comb */}
        <path d="M -4 -26 L -2 -18 L 0 -26 L 2 -18 L 4 -26 L 6 -18 Z" fill={PALETTE.blood} stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        {/* beak */}
        <path d="M 8 -14 L 18 -12 L 8 -10 Z" fill={PALETTE.amberDeep} stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        {/* eye */}
        <circle cx="3" cy="-15" r="2.5" fill={PALETTE.ink} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Pot (হাঁড়ি) — with lid, steam, big/small
// ---------------------------------------------------------------------------
export const Pot: React.FC<{
  size?: number;
  big?: boolean;
  steam?: boolean;
  steamPhase?: number;
  x?: number;
  y?: number;
  opacity?: number;
}> = ({ size = 1, big = false, steam = false, steamPhase = 0, x = 0, y = 0, opacity = 1 }) => {
  const s = size * (big ? 1.2 : 0.8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      {steam && (
        <g opacity={0.5}>
          {[0, 1, 2].map(i => {
            const rise = ((steamPhase + i * 0.4) % 1);
            return (
              <g key={i} transform={`translate(${-15 + i * 15} ${-40 - rise * 30})`} opacity={1 - rise}>
                <path d="M -6 0 Q -10 -12 -4 -24 Q 2 -12 -2 0 Z" fill={PALETTE.cream} />
              </g>
            );
          })}
        </g>
      )}
      {/* body */}
      <path d="M -38 0 Q -42 40 -28 50 L 28 50 Q 42 40 38 0 Z" fill="#5A5A5A" stroke={PALETTE.ink} strokeWidth={LINE} />
      {/* pot rim */}
      <ellipse cx="0" cy="0" rx="38" ry="10" fill="#6A6A6A" stroke={PALETTE.ink} strokeWidth={LINE} />
      <ellipse cx="0" cy="-2" rx="34" ry="7" fill="#3A3A3A" />
      {/* lid */}
      <path d="M -34 -4 Q -34 -22 0 -22 Q 34 -22 34 -4 Z" fill="#7A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
      <ellipse cx="0" cy="-4" rx="34" ry="8" fill="#8A7A5A" stroke={PALETTE.ink} strokeWidth={LINE} />
      <circle cx="0" cy="-14" r="4" fill={PALETTE.ink} />
      {/* handles */}
      <path d="M -38 10 Q -50 18 -44 30" fill="none" stroke={PALETTE.ink} strokeWidth={LINE} />
      <path d="M 38 10 Q 50 18 44 30" fill="none" stroke={PALETTE.ink} strokeWidth={LINE} />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Door — courtyard room door (open/closed variants)
// ---------------------------------------------------------------------------
export const Door: React.FC<{
  x?: number;
  y?: number;
  open?: number; // 0..1 open amount
  width?: number;
  height?: number;
}> = ({ x = 0, y = 0, open = 0, width = 160, height = 260 }) => {
  const w = width;
  const h = height;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* frame */}
      <rect x={-w / 2 - 12} y="0" width={w + 24} height={h} fill="#B89878" stroke={PALETTE.ink} strokeWidth={LINE} />
      {/* opening */}
      <rect x={-w / 2} y="0" width={w} height={h} fill="#3A2A1A" />
      {/* door panel (swings) */}
      <g transform={`rotate(${-open * 70} -${-w / 2} 0)`}>
        <rect x={-w / 2} y="0" width={w} height={h} fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
        <rect x={-w / 2 + 8} y="8" width={w / 2 - 10} height={h / 2 - 10} fill="none" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <rect x={-w / 2 + 8} y={h / 2 + 2} width={w / 2 - 10} height={h / 2 - 12} fill="none" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <rect x={4} y="8" width={w / 2 - 10} height={h / 2 - 10} fill="none" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <rect x={4} y={h / 2 + 2} width={w / 2 - 10} height={h / 2 - 12} fill="none" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
        <circle cx={w / 2 - 18} cy={h / 2} r="6" fill={PALETTE.amber} stroke={PALETTE.ink} strokeWidth="2" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Ledger / accounting book
// ---------------------------------------------------------------------------
export const Ledger: React.FC<{ x?: number; y?: number; rotate?: number; open?: boolean }> = ({ x = 0, y = 0, rotate = 0, open = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <rect x="-70" y={open ? -50 : -10} width="140" height="110" rx="6" fill="#D4B888" stroke={PALETTE.ink} strokeWidth={LINE} />
    <rect x="-60" y={open ? -42 : -4} width="120" height="90" fill="#E8D8B0" stroke={PALETTE.ink} strokeWidth={LINE_THIN} />
    {open && (
      <g stroke={PALETTE.ink} strokeWidth={LINE_THIN} opacity={0.6}>
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={i} x1="-52" y1={-34 + i * 16} x2="52" y2={-34 + i * 16} />
        ))}
        {/* pencil */}
        <line x1="30" y1="-30" x2="60" y2="-10" stroke={PALETTE.amberDeep} strokeWidth="4" />
      </g>
    )}
  </g>
);

// ---------------------------------------------------------------------------
// Sewing: needle, thread, garment button
// ---------------------------------------------------------------------------
export const Sewing: React.FC<{ x?: number; y?: number; threadPhase?: number }> = ({ x = 0, y = 0, threadPhase = 0 }) => {
  const thread = Math.sin(threadPhase) * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* garment (school uniform button area) */}
      <rect x="-50" y="-30" width="100" height="80" rx="8" fill={PALETTE.fabricBlue} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.9} />
      {/* buttonhole */}
      <circle cx="0" cy="10" r="6" fill={PALETTE.ink} />
      {/* needle */}
      <line x1={thread} y1="10" x2={28 + thread} y2="-18" stroke={PALETTE.ink} strokeWidth="3" />
      <circle cx={28 + thread} cy="-18" r="3" fill={PALETTE.ink} />
      {/* thread */}
      <path d={`M ${28 + thread} -18 Q ${14 + thread} -28 ${thread} -14`} fill="none" stroke={PALETTE.amber} strokeWidth="2" />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Blood bag (restrained, silhouette only)
// ---------------------------------------------------------------------------
export const BloodBag: React.FC<{ x?: number; y?: number; opacity?: number }> = ({ x = 0, y = 0, opacity = 0.8 }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <path d="M -12 0 Q -16 30 -8 48 L 8 48 Q 16 30 12 0 Z" fill={PALETTE.blood} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.7} />
    <path d="M -12 0 Q -16 30 -8 48 L 8 48 Q 16 30 12 0 Z" fill="none" stroke={PALETTE.ink} strokeWidth={LINE} />
    {/* tube */}
    <path d="M 0 48 Q 4 56 0 64" fill="none" stroke={PALETTE.ink} strokeWidth="3" />
    <line x1="-4" y1="20" x2="4" y2="20" stroke={PALETTE.ink} strokeWidth="2" opacity={0.5} />
  </g>
);

// ---------------------------------------------------------------------------
// Phone
// ---------------------------------------------------------------------------
export const Phone: React.FC<{ x?: number; y?: number; rotate?: number; glow?: boolean }> = ({ x = 0, y = 0, rotate = 0, glow = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <rect x="-22" y="-44" width="44" height="88" rx="8" fill={PALETTE.ink} stroke={PALETTE.ink} strokeWidth={LINE} />
    <rect x="-18" y="-40" width="36" height="72" rx="4" fill={glow ? PALETTE.amber : "#3A4A52"} opacity={glow ? 0.8 : 0.5} />
    {glow && <circle cx="0" cy="-36" r="3" fill={PALETTE.cream} />}
  </g>
);

// ---------------------------------------------------------------------------
// Foot shadow (grounds the character)
// ---------------------------------------------------------------------------
export const FootShadow: React.FC<{ x?: number; y?: number; w?: number; opacity?: number }> = ({ x = 0, y = 0, w = 60, opacity = 0.25 }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.28} fill={PALETTE.ink} opacity={opacity} />
);

// ---------------------------------------------------------------------------
// Rice tray (চাল শুকানোর ডালা)
// ---------------------------------------------------------------------------
export const RiceTray: React.FC<{ x?: number; y?: number; shake?: number }> = ({ x = 0, y = 0, shake = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${shake * 2})`}>
    <ellipse cx="0" cy="0" rx="120" ry="34" fill="#C4A06A" stroke={PALETTE.ink} strokeWidth={LINE} />
    <ellipse cx="0" cy="-4" rx="110" ry="26" fill="#D4B07A" />
    {Array.from({ length: 40 }).map((_, i) => (
      <circle key={i} cx={(i - 20) * 5 + Math.sin(i) * 3} cy={-6 + (i % 4) * 4} r="3" fill={PALETTE.amberDeep} opacity={0.6} />
    ))}
  </g>
);

// ---------------------------------------------------------------------------
// Pillar/veranda post (foreground frame element)
// ---------------------------------------------------------------------------
export const VerandaPost: React.FC<{ x?: number; y?: number; h?: number }> = ({ x = 0, y = 0, h = 300 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-14" y="0" width="28" height={h} fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
    <rect x="-18" y="0" width="36" height="14" fill="#7A5A3A" stroke={PALETTE.ink} strokeWidth={LINE} />
  </g>
);
