// =============================================================================
// BACKGROUNDS — original code-authored SVG environments
// Layered for parallax: far sky/architecture, midground, foreground props.
// =============================================================================
import React from "react";
import { PALETTE, LINE } from "../design/palette";

// ---------------------------------------------------------------------------
// Village House Courtyard (উঠান) — the main setting
// Layout: kitchen (left), courtyard center, Jahanara's room door (right)
// ---------------------------------------------------------------------------
export const VillageCourtyard: React.FC<{
  timeOfDay?: "morning" | "afternoon" | "evening";
  flashback?: boolean;
  opacity?: number;
}> = ({ timeOfDay = "morning", flashback = false, opacity = 1 }) => {
  const sky = timeOfDay === "evening" ? PALETTE.skyDusk : timeOfDay === "afternoon" ? PALETTE.skyWarm : PALETTE.skyDay;
  const ground = flashback ? "#C8B896" : "#C9B68F";
  const wall = flashback ? "#B8A888" : "#D4C098";
  const wallShadow = "#A89878";

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {/* SKY */}
      <rect x="0" y="0" width="1920" height="560" fill={sky} />
      {/* soft sun glow */}
      <circle cx={timeOfDay === "evening" ? 1600 : 420} cy={200} r={160} fill={PALETTE.amber} opacity={0.25} />
      <circle cx={timeOfDay === "evening" ? 1600 : 420} cy={200} r={90} fill={PALETTE.amber} opacity={0.35} />

      {/* DISTANT village trees / hedges */}
      <g opacity={0.5}>
        {[100, 350, 600, 850, 1100, 1350, 1600, 1800].map((tx, i) => (
          <g key={i} transform={`translate(${tx} 420)`}>
            <ellipse cx="0" cy="0" rx="60" ry="50" fill={PALETTE.teal} />
            <ellipse cx="-25" cy="10" rx="40" ry="35" fill={PALETTE.tealDeep} />
            <ellipse cx="25" cy="10" rx="40" ry="35" fill={PALETTE.tealSoft} />
            <rect x="-6" y="30" width="12" height="40" fill="#6B5A42" />
          </g>
        ))}
      </g>

      {/* FAR WALL — back wall of compound */}
      <rect x="0" y="430" width="1920" height="240" fill={wall} />
      {/* wall texture: plaster patches, cracks */}
      <g opacity={0.4}>
        <rect x="120" y="460" width="80" height="100" fill={wallShadow} opacity={0.5} />
        <rect x="500" y="500" width="60" height="80" fill={wallShadow} opacity={0.4} />
        <rect x="900" y="470" width="70" height="90" fill={wallShadow} opacity={0.45} />
        <rect x="1400" y="490" width="90" height="110" fill={wallShadow} opacity={0.4} />
        <path d="M 300 430 L 310 670" stroke={wallShadow} strokeWidth="3" fill="none" opacity={0.5} />
        <path d="M 1100 430 L 1095 670" stroke={wallShadow} strokeWidth="2" fill="none" opacity={0.4} />
      </g>

      {/* ROOF LINE — terracotta tiles over back wall */}
      <path d="M 0 430 L 1920 430 L 1920 415 L 0 415 Z" fill="#8A5A3A" />
      <g stroke="#6A4A2A" strokeWidth="2" opacity={0.6}>
        {Array.from({ length: 48 }).map((_, i) => (
          <line key={i} x1={i * 40} y1={415} x2={i * 40} y2={430} />
        ))}
      </g>

      {/* KITCHEN (left side) — semi-enclosed cooking area with chulha */}
      <g>
        {/* kitchen wall */}
        <rect x="0" y="500" width="420" height="200" fill={flashback ? "#A89878" : "#C4A888"} />
        <path d="M 0 500 L 420 500 L 420 485 L 0 485 Z" fill="#7A5A3A" />
        {/* chulha (clay stove) */}
        <g transform="translate(180 620)">
          <path d="M -50 0 L 50 0 L 40 -50 L -40 -50 Z" fill="#9A7A5A" stroke={PALETTE.ink} strokeWidth={LINE} />
          <ellipse cx="0" cy="-50" rx="20" ry="8" fill="#6A4A2A" />
          <path d="M -15 -50 Q 0 -70 15 -50" fill="none" stroke={PALETTE.amberDeep} strokeWidth="4" />
          <path d="M -8 -58 Q 0 -75 8 -58" fill={PALETTE.amber} opacity={0.6} />
        </g>
        {/* hanging utensils */}
        <g transform="translate(60 510)">
          {[0, 1, 2].map(i => (
            <g key={i} transform={`translate(${i * 50} 0)`}>
              <line x1="0" y1="0" x2="0" y2="30" stroke={PALETTE.ink} strokeWidth="2" />
              <ellipse cx="0" cy="40" rx="16" ry="12" fill="#8A8A8A" stroke={PALETTE.ink} strokeWidth={LINE} />
            </g>
          ))}
        </g>
      </g>

      {/* RIGHT — Jahanara & Jamal's room door */}
      <g transform="translate(1380 430)">
        {/* door frame */}
        <rect x="-90" y="0" width="180" height="260" fill={flashback ? "#A89878" : "#B89878"} stroke={PALETTE.ink} strokeWidth={LINE} />
        {/* door */}
        <rect x="-80" y="10" width="160" height="240" fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
        <rect x="-70" y="20" width="140" height="220" fill="#7A5A3A" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        {/* door panels */}
        <rect x="-65" y="28" width="60" height="90" fill="none" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        <rect x="5" y="28" width="60" height="90" fill="none" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        <rect x="-65" y="128" width="60" height="100" fill="none" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        <rect x="5" y="128" width="60" height="100" fill="none" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        {/* door handle */}
        <circle cx="55" cy="140" r="6" fill={PALETTE.amber} stroke={PALETTE.ink} strokeWidth={2} />
        {/* threshold */}
        <rect x="-90" y="255" width="180" height="8" fill="#6A5A42" />
      </g>

      {/* FLOOR / courtyard ground */}
      <rect x="0" y="690" width="1920" height="390" fill={ground} />
      {/* ground texture: packed earth, cracks, scattered grains */}
      <g opacity={0.3}>
        <ellipse cx="300" cy="850" rx="120" ry="40" fill={ground === "#C9B68F" ? "#B8A580" : "#A89878"} />
        <ellipse cx="1100" cy="900" rx="160" ry="50" fill={ground === "#C9B68F" ? "#B8A580" : "#A89878"} />
        <ellipse cx="1600" cy="870" rx="100" ry="35" fill={ground === "#C9B68F" ? "#B8A580" : "#A89878"} />
        <path d="M 500 700 L 540 1080" stroke="#A89878" strokeWidth="3" fill="none" opacity={0.4} />
        <path d="M 900 700 L 880 1080" stroke="#A89878" strokeWidth="2" fill="none" opacity={0.3} />
      </g>
      {/* central walkway — lighter path */}
      <path d="M 820 690 L 1080 1080" stroke={flashback ? "#B8A888" : "#D4C098"} strokeWidth="80" fill="none" opacity={0.4} />

      {/* COURTYARD PROPS: water pot, drying grain tray, bamboo pole */}
      <g transform="translate(700 820)">
        {/* water pot (lotuk) */}
        <ellipse cx="0" cy="0" rx="35" ry="28" fill="#8A6A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
        <ellipse cx="0" cy="-28" rx="28" ry="8" fill="#6A4A2A" stroke={PALETTE.ink} strokeWidth={LINE} />
        <ellipse cx="0" cy="-30" rx="14" ry="5" fill={PALETTE.skyDay} opacity={0.7} />
      </g>

      {/* grain drying tray (chal dhala) — near center */}
      <g transform="translate(960 760)">
        <ellipse cx="0" cy="0" rx="80" ry="22" fill="#C4A06A" stroke={PALETTE.ink} strokeWidth={LINE} />
        <ellipse cx="0" cy="-2" rx="72" ry="16" fill="#D4B07A" />
        {/* grains */}
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={(i - 15) * 4 + Math.random() * 2} cy={-4 + (i % 3) * 3} r="2.5" fill={PALETTE.amberDeep} opacity={0.7} />
        ))}
      </g>

      {/* bamboo pole with drying cloth */}
      <g transform="translate(1200 500)">
        <rect x="-4" y="0" width="8" height="300" fill="#8A6A3A" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        <line x1="-4" y1="120" x2="4" y2="120" stroke={PALETTE.ink} strokeWidth="2" />
        <line x1="-4" y1="220" x2="4" y2="220" stroke={PALETTE.ink} strokeWidth="2" />
        {/* hanging cloth */}
        <path d="M 4 130 L 70 130 L 65 210 L 9 210 Z" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE_HAIR} opacity={0.8} />
      </g>

      {/* FRONT — low fence / banana plant / foreground leaves */}
      <g>
        {/* banana plant foreground left */}
        <g transform="translate(-20 700)">
          {[0, 1, 2, 3].map(i => (
            <path key={i} d={`M ${20 + i * 4} ${200} Q ${-20 + i * 6} ${100 - i * 20} ${60 + i * 10} ${20 - i * 30} Q ${40 + i * 8} ${60} ${20 + i * 4} ${200}`} fill={i % 2 ? PALETTE.tealDeep : PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.9} />
          ))}
        </g>
        {/* foreground grass */}
        <g opacity={0.7}>
          {Array.from({ length: 40 }).map((_, i) => (
            <path key={i} d={`M ${i * 50} 1060 Q ${i * 50 + 5} 1020 ${i * 50 + 10} 1060`} stroke={PALETTE.tealDeep} strokeWidth="3" fill="none" />
          ))}
        </g>
      </g>

      {/* Atmospheric light overlay */}
      {timeOfDay === "evening" && <rect x="0" y="0" width="1920" height="1080" fill="#5A3A2A" opacity={0.15} />}
      {flashback && <rect x="0" y="0" width="1920" height="1080" fill={PALETTE.amber} opacity={0.06} />}
    </svg>
  );
};

// ---------------------------------------------------------------------------
// Hospital Corridor — cold, desaturated, deep
// ---------------------------------------------------------------------------
export const HospitalCorridor: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
    {/* ceiling */}
    <rect x="0" y="0" width="1920" height="200" fill="#C8D0D4" />
    <rect x="0" y="190" width="1920" height="10" fill="#A8B0B4" />
    {/* fluorescent tubes */}
    {[300, 760, 1220, 1680].map((lx, i) => (
      <g key={i} transform={`translate(${lx} 80)`}>
        <rect x="-60" y="0" width="120" height="14" rx="7" fill="#E8F0F4" stroke="#A8B0B4" strokeWidth="2" />
        <rect x="-60" y="0" width="120" height="14" rx="7" fill="#FFF" opacity={0.5} />
      </g>
    ))}
    {/* walls */}
    <rect x="0" y="200" width="1920" height="440" fill="#D0D8DC" />
    <rect x="0" y="640" width="1920" height="60" fill="#B8C0C4" />
    {/* wall paint patches, cracks */}
    <g opacity={0.3}>
      <rect x="100" y="280" width="120" height="180" fill="#B8C0C4" opacity={0.5} />
      <rect x="800" y="320" width="100" height="160" fill="#B8C0C4" opacity={0.4} />
      <rect x="1500" y="280" width="140" height="200" fill="#B8C0C4" opacity={0.45} />
    </g>
    {/* floor — linoleum, receding perspective */}
    <polygon points="0,700 1920,700 1920,1080 0,1080" fill="#A8B0B4" />
    <polygon points="0,700 1920,700 1280,1080 640,1080" fill="#98A0A4" />
    {/* floor tiles lines */}
    <g stroke="#889094" strokeWidth="2" opacity={0.5}>
      <line x1="0" y1="800" x2="1920" y2="800" />
      <line x1="0" y1="900" x2="1920" y2="900" />
      <line x1="320" y1="700" x2="280" y2="1080" />
      <line x1="640" y1="700" x2="620" y2="1080" />
      <line x1="960" y1="700" x2="980" y2="1080" />
      <line x1="1280" y1="700" x2="1340" y2="1080" />
      <line x1="1600" y1="700" x2="1680" y2="1080" />
    </g>

    {/* Doors along the corridor */}
    {[250, 750, 1250, 1700].map((dx, i) => (
      <g key={i} transform={`translate(${dx} 380)`}>
        <rect x="-70" y="0" width="140" height="260" fill="#C0C8CC" stroke={PALETTE.ink} strokeWidth={LINE} />
        <rect x="-60" y="10" width="120" height="240" fill="#A0A8AC" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        <circle cx="45" cy="140" r="5" fill={PALETTE.ink} />
        {/* sign */}
        <rect x="-30" y="-30" width="60" height="22" fill="#E8F0F4" stroke={PALETTE.ink} strokeWidth="2" />
      </g>
    ))}

    {/* end door with red/green indicator */}
    <g transform="translate(1920 440)">
      <rect x="-60" y="0" width="60" height="240" fill="#A0A8AC" stroke={PALETTE.ink} strokeWidth={LINE} />
      <circle cx="-10" cy="40" r="8" fill={PALETTE.blood} opacity={0.7} />
    </g>

    {/* Cold light overlay */}
    <rect x="0" y="0" width="1920" height="1080" fill="#6A8090" opacity={0.08} />
  </svg>
);

// ---------------------------------------------------------------------------
// Village Market (বাজার) — Eid eve, chicken shop
// ---------------------------------------------------------------------------
export const VillageMarket: React.FC<{ timeOfDay?: "morning" | "evening"; opacity?: number }> = ({ timeOfDay = "morning", opacity = 1 }) => {
  const sky = timeOfDay === "evening" ? PALETTE.skyDusk : PALETTE.skyWarm;
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {/* sky */}
      <rect x="0" y="0" width="1920" height="480" fill={sky} />
      <circle cx="400" cy="180" r="120" fill={PALETTE.amber} opacity={0.2} />

      {/* market stalls / tarpaulin roofs */}
      <g>
        {/* back stalls */}
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i} transform={`translate(${120 + i * 380} 380)`}>
            {/* tarpaulin roof */}
            <path d="M -150 0 L 150 0 L 130 -60 L -130 -60 Z" fill={i % 2 ? PALETTE.fabricRed : PALETTE.teal} stroke={PALETTE.ink} strokeWidth={LINE} opacity={0.85} />
            {/* stall frame */}
            <rect x="-140" y="0" width="280" height="200" fill={PALETTE.creamDeep} stroke={PALETTE.ink} strokeWidth={LINE} />
            {/* goods on counter */}
            <rect x="-120" y="80" width="240" height="60" fill={PALETTE.sand} stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
          </g>
        ))}
      </g>

      {/* ground / street */}
      <rect x="0" y="580" width="1920" height="500" fill="#B8A888" />
      <g opacity={0.3}>
        <ellipse cx="400" cy="850" rx="150" ry="40" fill="#A89878" />
        <ellipse cx="1200" cy="880" rx="180" ry="50" fill="#A89878" />
        <ellipse cx="1700" cy="820" rx="120" ry="35" fill="#A89878" />
      </g>

      {/* foreground: bamboo chicken coop / hanging scale */}
      <g transform="translate(300 620)">
        {/* chicken coop cage */}
        <rect x="0" y="0" width="200" height="160" fill="#9A7A4A" stroke={PALETTE.ink} strokeWidth={LINE} />
        {/* cage bars */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1={i * 34} y1="0" x2={i * 34} y2="160" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        ))}
        <line x1="0" y1="60" x2="200" y2="60" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
        <line x1="100" y1="0" x2="100" y2="160" stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
      </g>

      {/* hanging scale / weights */}
      <g transform="translate(1500 540)">
        <line x1="0" y1="0" x2="0" y2="80" stroke={PALETTE.ink} strokeWidth="3" />
        <rect x="-30" y="80" width="60" height="50" fill={PALETTE.ink} />
        <circle cx="0" cy="150" r="15" fill={PALETTE.amberDeep} stroke={PALETTE.ink} strokeWidth="2" />
      </g>

      {/* crowd silhouettes (midground) */}
      <g opacity={0.6}>
        {[200, 500, 800, 1100, 1400, 1650].map((cx, i) => (
          <g key={i} transform={`translate(${cx} 600)`}>
            <ellipse cx="0" cy="0" rx="22" ry="26" fill={i % 2 ? PALETTE.fabricBlue : PALETTE.tealDeep} stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
            <path d="M -20 26 Q 0 70 20 26 Z" fill={i % 2 ? PALETTE.fabricBlue : PALETTE.tealDeep} stroke={PALETTE.ink} strokeWidth={LINE_HAIR} />
          </g>
        ))}
      </g>

      {/* foreground grass / debris */}
      <g opacity={0.6}>
        {Array.from({ length: 30 }).map((_, i) => (
          <path key={i} d={`M ${i * 64} 1060 Q ${i * 64 + 4} 1020 ${i * 64 + 8} 1060`} stroke={PALETTE.tealDeep} strokeWidth="3" fill="none" />
        ))}
      </g>
    </svg>
  );
};

const LINE_HAIR = 2;

// ---------------------------------------------------------------------------
// Interior Room — warm interior for dialogue scenes (Jahanara's room, etc.)
// ---------------------------------------------------------------------------
export const InteriorRoom: React.FC<{
  warm?: boolean;
  opacity?: number;
  showWindow?: boolean;
}> = ({ warm = true, opacity = 1, showWindow = true }) => {
  const wall = warm ? "#D4B896" : "#C0B098";
  const wallDeep = warm ? "#B89868" : "#A09078";
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
      {/* back wall */}
      <rect x="0" y="0" width="1920" height="720" fill={wall} />
      {/* wall texture */}
      <g opacity={0.3}>
        <rect x="100" y="80" width="140" height="200" fill={wallDeep} opacity={0.4} />
        <rect x="700" y="120" width="120" height="180" fill={wallDeep} opacity={0.35} />
        <rect x="1400" y="90" width="160" height="220" fill={wallDeep} opacity={0.4} />
      </g>
      {/* ceiling line */}
      <rect x="0" y="0" width="1920" height="40" fill={wallDeep} />

      {/* window (if shown) */}
      {showWindow && (
        <g transform="translate(1400 120)">
          <rect x="0" y="0" width="280" height="240" fill={PALETTE.skyWarm} stroke={PALETTE.ink} strokeWidth={LINE} />
          <rect x="0" y="0" width="280" height="240" fill={PALETTE.skyDay} opacity={0.5} />
          {/* window bars */}
          <line x1="140" y1="0" x2="140" y2="240" stroke={PALETTE.ink} strokeWidth={LINE} />
          <line x1="0" y1="120" x2="280" y2="120" stroke={PALETTE.ink} strokeWidth={LINE} />
          {/* light beam */}
          <polygon points="140,240 140,500 280,500 280,240" fill={PALETTE.amber} opacity={0.08} />
        </g>
      )}

      {/* floor */}
      <rect x="0" y="720" width="1920" height="360" fill={warm ? "#B89868" : "#9A8868"} />
      <g opacity={0.25}>
        <line x1="0" y1="820" x2="1920" y2="820" stroke={wallDeep} strokeWidth="2" />
        <line x1="0" y1="920" x2="1920" y2="920" stroke={wallDeep} strokeWidth="2" />
        <line x1="300" y1="720" x2="340" y2="1080" stroke={wallDeep} strokeWidth="2" />
        <line x1="900" y1="720" x2="920" y2="1080" stroke={wallDeep} strokeWidth="2" />
        <line x1="1500" y1="720" x2="1480" y2="1080" stroke={wallDeep} strokeWidth="2" />
      </g>

      {/* warm light overlay */}
      {warm && <rect x="0" y="0" width="1920" height="1080" fill={PALETTE.amber} opacity={0.05} />}
    </svg>
  );
};
