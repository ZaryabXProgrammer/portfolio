/**
 * MASTER THEME CONFIG
 * Change ACTIVE_THEME to any key from THEMES below and save—
 * the entire website (colors, glass panels, glows, and live canvas) updates automatically.
 *
 * Available options:
 *   "graphite-lime"  — Deep Graphite + Acid Lime (default)
 *   "charcoal-amber" — Warm Charcoal + Editorial Amber
 *   "onyx-coral"     — Deep Onyx + Signal Coral
 *   "nordic-ice"     — Deep Nordic Slate + Frost Blue
 *   "custom"         — Uses :root variables directly from app/globals.css
 */
export const ACTIVE_THEME = "graphite-lime";

export const THEMES = {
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
  "onyx-coral": {
    bgBase: "#121012",
    bgSurface: "#1d181b",
    bgSurfaceRgb: "29, 24, 27",
    bgSurfaceElevated: "#282024",
    accent: "#ff6b57",
    accentSoft: "#ffb8ad",
    accentRgb: "255, 107, 87",
    textPrimary: "#f6f2f3",
    textMuted: "#a4969b",
    borderSubtle: "#3a2f34",
  },
  "nordic-ice": {
    bgBase: "#0e1318",
    bgSurface: "#161f28",
    bgSurfaceRgb: "22, 31, 40",
    bgSurfaceElevated: "#1e2b38",
    accent: "#7dd3fc",
    accentSoft: "#cfeefe",
    accentRgb: "125, 211, 252",
    textPrimary: "#f0f5fa",
    textMuted: "#8ea0b2",
    borderSubtle: "#293847",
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
