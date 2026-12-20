/**
 * MASTER THEME CONFIG
 * Change ACTIVE_THEME or ACTIVE_MODE below and save—
 * the entire website (colors, glass panels, light/dark surfaces, and live canvas) updates automatically.
 *
 * Available themes:
 *   "graphite-lime"  — Deep Graphite + Acid Lime (default)
 *   "charcoal-amber" — Warm Charcoal + Editorial Amber
 *   "onyx-coral"     — Deep Onyx + Signal Coral
 *   "nordic-ice"     — Deep Nordic Slate + Frost Blue
 *   "custom"         — Uses :root variables directly from app/globals.css
 */
export const ACTIVE_THEME = "graphite-lime";
export const ACTIVE_MODE = "dark"; // "dark" | "light"

export const THEMES = {
  "graphite-lime": {
    dark: {
      bgBase: "#121412",
      bgSurface: "#1c201d",
      bgSurfaceRgb: "28, 32, 29",
      bgSurfaceElevated: "#232824",
      accent: "#b7f34a",
      accentSoft: "#d5f7a1",
      accentRgb: "183, 243, 74",
      btnText: "#121412",
      textPrimary: "#f1f2eb",
      textMuted: "#92998f",
      borderSubtle: "#343a33",
    },
    light: {
      bgBase: "#f5f6f2",
      bgSurface: "#ffffff",
      bgSurfaceRgb: "255, 255, 255",
      bgSurfaceElevated: "#edf0e8",
      accent: "#3f6e0c",
      accentSoft: "#2d5208",
      accentRgb: "63, 110, 12",
      btnText: "#ffffff",
      textPrimary: "#151814",
      textMuted: "#555d52",
      borderSubtle: "#d8ddd3",
    },
  },
  "charcoal-amber": {
    dark: {
      bgBase: "#141210",
      bgSurface: "#1f1c18",
      bgSurfaceRgb: "31, 28, 24",
      bgSurfaceElevated: "#29251f",
      accent: "#f59e0b",
      accentSoft: "#fde68a",
      accentRgb: "245, 158, 11",
      btnText: "#141210",
      textPrimary: "#f5f2ec",
      textMuted: "#9e9689",
      borderSubtle: "#38322a",
    },
    light: {
      bgBase: "#f8f6f2",
      bgSurface: "#ffffff",
      bgSurfaceRgb: "255, 255, 255",
      bgSurfaceElevated: "#f1ece4",
      accent: "#b45309",
      accentSoft: "#92400e",
      accentRgb: "180, 83, 9",
      btnText: "#ffffff",
      textPrimary: "#191613",
      textMuted: "#61594f",
      borderSubtle: "#dfd8ce",
    },
  },
  "onyx-coral": {
    dark: {
      bgBase: "#121012",
      bgSurface: "#1d181b",
      bgSurfaceRgb: "29, 24, 27",
      bgSurfaceElevated: "#282024",
      accent: "#ff6b57",
      accentSoft: "#ffb8ad",
      accentRgb: "255, 107, 87",
      btnText: "#121012",
      textPrimary: "#f6f2f3",
      textMuted: "#a4969b",
      borderSubtle: "#3a2f34",
    },
    light: {
      bgBase: "#f8f5f6",
      bgSurface: "#ffffff",
      bgSurfaceRgb: "255, 255, 255",
      bgSurfaceElevated: "#f2eaec",
      accent: "#c83e2b",
      accentSoft: "#9f2f20",
      accentRgb: "200, 62, 43",
      btnText: "#ffffff",
      textPrimary: "#1a1416",
      textMuted: "#63555a",
      borderSubtle: "#e2d6da",
    },
  },
  "nordic-ice": {
    dark: {
      bgBase: "#0e1318",
      bgSurface: "#161f28",
      bgSurfaceRgb: "22, 31, 40",
      bgSurfaceElevated: "#1e2b38",
      accent: "#7dd3fc",
      accentSoft: "#cfeefe",
      accentRgb: "125, 211, 252",
      btnText: "#0e1318",
      textPrimary: "#f0f5fa",
      textMuted: "#8ea0b2",
      borderSubtle: "#293847",
    },
    light: {
      bgBase: "#f3f7fa",
      bgSurface: "#ffffff",
      bgSurfaceRgb: "255, 255, 255",
      bgSurfaceElevated: "#e8f0f6",
      accent: "#0369a1",
      accentSoft: "#075985",
      accentRgb: "3, 105, 161",
      btnText: "#ffffff",
      textPrimary: "#101820",
      textMuted: "#4f6274",
      borderSubtle: "#d3dfe9",
    },
  },
};

export function getThemeTokens(themeId = ACTIVE_THEME, mode = ACTIVE_MODE) {
  const family = THEMES[themeId] || THEMES["graphite-lime"];
  return family[mode] || family.dark;
}

export function getActiveThemeStyle() {
  if (ACTIVE_THEME === "custom") return undefined;
  const theme = getThemeTokens(ACTIVE_THEME, ACTIVE_MODE);
  return {
    "--bg-base": theme.bgBase,
    "--bg-surface": theme.bgSurface,
    "--bg-surface-rgb": theme.bgSurfaceRgb,
    "--bg-surface-elevated": theme.bgSurfaceElevated,
    "--accent": theme.accent,
    "--accent-soft": theme.accentSoft,
    "--accent-rgb": theme.accentRgb,
    "--btn-text": theme.btnText,
    "--text-primary": theme.textPrimary,
    "--text-muted": theme.textMuted,
    "--border-subtle": theme.borderSubtle,
  };
}
