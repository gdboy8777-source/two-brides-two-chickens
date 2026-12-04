// =============================================================================
// UI COMPONENTS — dialogue bubbles, narration text, title cards
// =============================================================================
import React from "react";
import { PALETTE, FONT_SERIF, FONT_SANS, LINE } from "../design/palette";

// ---------------------------------------------------------------------------
// Dialogue bubble — auto-positioned, never covers a character's face
// position: 'top-left' | 'top-right' | 'top-center' | 'bottom'
// ---------------------------------------------------------------------------
export const DialogueBubble: React.FC<{
  text: string;
  position?: "top-left" | "top-right" | "top-center" | "bottom";
  visible?: boolean;
}> = ({ text, position = "top-center", visible = true }) => {
  if (!visible || !text) return null;

  const width = 560;
  const fontSize = 34;
  const lines = wrapText(text, 22);
  const height = 60 + lines.length * (fontSize + 12);

  let x = (1920 - width) / 2;
  let y = 70;
  if (position === "top-left") { x = 60; }
  if (position === "top-right") { x = 1920 - width - 60; }
  if (position === "bottom") { y = 1080 - height - 40; }

  return (
    <g>
      {/* tail */}
      {position === "top-center" && (
        <path d={`M ${x + width / 2 - 12} ${y + height} L ${x + width / 2} ${y + height + 24} L ${x + width / 2 + 12} ${y + height} Z`} fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth={LINE} />
      )}
      {position === "top-left" && (
        <path d={`M ${x + 30} ${y + height} L ${x + 50} ${y + height + 22} L ${x + 70} ${y + height} Z`} fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth={LINE} />
      )}
      {position === "top-right" && (
        <path d={`M ${x + width - 70} ${y + height} L ${x + width - 50} ${y + height + 22} L ${x + width - 30} ${y + height} Z`} fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth={LINE} />
      )}
      {/* bubble */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={18}
        ry={18}
        fill={PALETTE.cream}
        stroke={PALETTE.ink}
        strokeWidth={LINE}
        opacity={0.97}
      />
      <text
        x={x + 30}
        y={y + 42}
        fontFamily={FONT_SERIF}
        fontSize={fontSize}
        fill={PALETTE.ink}
      >
        {lines.map((l, i) => (
          <tspan key={i} x={x + 30} dy={i === 0 ? 0 : fontSize + 12}>{l}</tspan>
        ))}
      </text>
    </g>
  );
};

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 4);
}

// ---------------------------------------------------------------------------
// Narration text (bottom, for non-dialogue narration / title)
// ---------------------------------------------------------------------------
export const NarrationText: React.FC<{
  text: string;
  visible?: boolean;
}> = ({ text, visible = true }) => {
  if (!visible || !text) return null;
  const lines = wrapText(text, 40);
  const y = 1080 - 40 - lines.length * 44;
  return (
    <g>
      <rect
        x={(1920 - 900) / 2}
        y={y - 20}
        width={900}
        height={lines.length * 44 + 30}
        rx={14}
        ry={14}
        fill={PALETTE.ink}
        opacity={0.78}
      />
      <text
        x={960}
        y={y + 12}
        textAnchor="middle"
        fontFamily={FONT_SERIF}
        fontSize={40}
        fill={PALETTE.cream}
      >
        {lines.map((l, i) => (
          <tspan key={i} x={960} dy={i === 0 ? 0 : 44}>{l}</tspan>
        ))}
      </text>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Title card
// ---------------------------------------------------------------------------
export const TitleCard: React.FC<{
  title: string;
  subtitle?: string;
  visible?: boolean;
}> = ({ title, subtitle, visible = true }) => {
  if (!visible) return null;
  return (
    <g>
      <rect x="0" y="0" width="1920" height="1080" fill={PALETTE.creamDeep} />
      {/* decorative border */}
      <rect x="60" y="60" width="1800" height="960" fill="none" stroke={PALETTE.ink} strokeWidth={LINE} />
      <rect x="76" y="76" width="1768" height="928" fill="none" stroke={PALETTE.teal} strokeWidth={2} />
      <text x="960" y="470" textAnchor="middle" fontFamily={FONT_SERIF} fontSize={82} fill={PALETTE.ink}>
        {title}
      </text>
      {subtitle && (
        <text x="960" y="560" textAnchor="middle" fontFamily={FONT_SERIF} fontSize={40} fill={PALETTE.tealDeep}>
          {subtitle}
        </text>
      )}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Scene wrapper — consistent full-frame container
// ---------------------------------------------------------------------------
export const SceneWrap: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => (
  <div style={{ width: "100%", height: "100%", position: "relative" }}>
    {children}
  </div>
);
