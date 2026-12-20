/**
 * MASTER THEME CONFIG
 * Change ACTIVE_THEME to any key from THEMES below and save—
 * the entire website (colors, glass panels, glows, and live canvas) updates automatically.
 *
 * Available options:
 *   "navy-teal"        — Deep Navy + Teal (your custom palette)
 *   "graphite-lime"    — Deep Graphite + Acid Lime
 *   "obsidian-cyan"    — Obsidian Slate + Cyber Cyan
 *   "midnight-emerald" — Dark Pine + Security Emerald
 *   "charcoal-amber"   — Warm Charcoal + Editorial Amber
 *   "slate-violet"     — Deep Ink + Electric Violet
 *   "custom"           — Uses :root variables directly from app/globals.css
 */
export const ACTIVE_THEME = "obsidian-cyan";

export const THEMES = {
  "navy-teal": {
    bgBase: "#101820",
    bgSurface: "#1b2836",
    bgSurfaceRgb: "27, 40, 54",
    bgSurfaceElevated: "#263b4a",
    accent: "#42d6c5",
    accentSoft: "#a5f3e8",
    accentRgb: "66, 214, 197",
    textPrimary: "#f0f4f7",
    textMuted: "#9baab5",
    borderSubtle: "#354653",
  },
  "graphite-lime": {
    bgBase: "#121412",
    bgSurface: "#1c201d",
    bgSurfaceRgb: "28, 32, 29",
    bgSurfaceElevated: "#232824",
    accent: "#b7f34a",
    accentSoft: "#d5f7a1",
    accentRgb: "183, 243, 74",
    textPrimary: "#f1f2eb",
    textMuted: "#92998f",
    borderSubtle: "#343a33",
  },
  "obsidian-cyan": {
    bgBase: "#0b1016",
    bgSurface: "#131b24",
    bgSurfaceRgb: "19, 27, 36",
    bgSurfaceElevated: "#1a2531",
    accent: "#38bdf8",
    accentSoft: "#bae6fd",
    accentRgb: "56, 189, 248",
    textPrimary: "#f0f6fc",
    textMuted: "#8b9bb0",
    borderSubtle: "#243242",
  },
  "midnight-emerald": {
    bgBase: "#0b1210",
    bgSurface: "#121e1a",
    bgSurfaceRgb: "18, 30, 26",
    bgSurfaceElevated: "#182822",
    accent: "#34d399",
    accentSoft: "#a7f3d0",
    accentRgb: "52, 211, 153",
    textPrimary: "#eef7f3",
    textMuted: "#88a096",
    borderSubtle: "#22362e",
  },
  "charcoal-amber": {
    bgBase: "#141210",
    bgSurface: "#1f1c18",
    bgSurfaceRgb: "31, 28, 24",
    bgSurfaceElevated: "#29251f",
    accent: "#f59e0b",
    accentSoft: "#fde68a",
    accentRgb: "245, 158, 11",
    textPrimary: "#f5f2ec",
    textMuted: "#9e9689",
    borderSubtle: "#38322a",
  },
  "slate-violet": {
    bgBase: "#0e0e16",
    bgSurface: "#171724",
    bgSurfaceRgb: "23, 23, 36",
    bgSurfaceElevated: "#202032",
    accent: "#a78bfa",
    accentSoft: "#ddd6fe",
    accentRgb: "167, 139, 250",
    textPrimary: "#f3f2fa",
    textMuted: "#9492ad",
    borderSubtle: "#2d2c42",
  },
};

export function getActiveThemeStyle() {
  if (ACTIVE_THEME === "custom") return undefined;
  const theme = THEMES[ACTIVE_THEME] || THEMES["graphite-lime"];
  return {
    "--bg-base": theme.bgBase,
    "--bg-surface": theme.bgSurface,
    "--bg-surface-rgb": theme.bgSurfaceRgb,
    "--bg-surface-elevated": theme.bgSurfaceElevated,
    "--accent": theme.accent,
    "--accent-soft": theme.accentSoft,
    "--accent-rgb": theme.accentRgb,
    "--text-primary": theme.textPrimary,
    "--text-muted": theme.textMuted,
    "--border-subtle": theme.borderSubtle,
  };
}
