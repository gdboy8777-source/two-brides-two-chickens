// =============================================================================
// DESIGN SYSTEM — "Dui Bou-er Jonno Dui Murgi"
// Original code-authored art direction. Warm Bengal "lived-in storybook" look.
// Deep teal-charcoal line work, cream grounds, muted teal-greens, amber accents.
// =============================================================================

export const PALETTE = {
  // Grounds & surfaces
  cream: "#EDE1CA",
  creamDeep: "#E4D6BC",
  paper: "#F4EADD",
  sand: "#D9C8A8",
  // Line work — dark maroon-brown outline (matches reference flat-illustration style)
  ink: "#2B1F22",
  inkSoft: "#4A3A3E",
  // Earth / warm neutrals
  clay: "#BF8B6C",
  clayDeep: "#A87459",
  skin: "#D8A878",
  skinDeep: "#C2925F",
  skinShadow: "#B8815A",
  // Teals / greens (Bangladeshi village foliage & fabrics)
  teal: "#678E88",
  tealDeep: "#4F7069",
  tealSoft: "#7FA39C",
  sage: "#8FA792",
  // Amber / accents
  amber: "#D5A94F",
  amberDeep: "#B8893A",
  terracotta: "#B95F49",
  terracottaDeep: "#9C4A36",
  // Fabrics
  fabricRed: "#A8443A",
  fabricBlue: "#3E5C7A",
  fabricPlum: "#7A4A6B",
  fabricOlive: "#6B7A4E",
  // Sky / atmosphere
  skyDay: "#BFD4D8",
  skyWarm: "#E8D5B8",
  skyDusk: "#D8B08C",
  // Shadows
  shadow: "rgba(40,59,66,0.18)",
  shadowDeep: "rgba(40,59,66,0.32)",
  // Special
  blood: "#9E2B25",
  white: "#FBF7EE",
} as const;

// Font stack: prefer a readable Bengali-capable serif/sans stack.
// Remotion renders with system fonts; Bangla glyphs render via fallback.
export const FONT_SERIF =
  '"Noto Serif Bengali", "Pokuttu", "Bangla", "Shonar Bangla", Georgia, serif';
export const FONT_SANS =
  '"Noto Sans Bengali", "Pokuttu", "Bangla", "Shonar Bangla", system-ui, sans-serif';

// Standard line weight for 1920x1080 canvas
export const LINE = 5;
export const LINE_THIN = 3;
export const LINE_HAIR = 2;
