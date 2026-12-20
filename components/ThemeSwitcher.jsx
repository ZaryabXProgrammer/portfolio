"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  ACTIVE_MODE,
  ACTIVE_THEME,
  THEMES,
  getThemeTokens,
} from "../config/theme";

const THEME_KEY = "portfolio-theme";
const MODE_KEY = "portfolio-mode";

const themeEntries = Object.entries(THEMES).map(([id, family]) => ({
  id,
  darkAccent: family.dark.accent,
  lightAccent: family.light.accent,
  label: id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" "),
}));

function applyThemeToDocument(themeId, mode) {
  const theme = getThemeTokens(themeId, mode);
  const root = document.documentElement;
  root.dataset.mode = mode;
  root.style.setProperty("--bg-base", theme.bgBase);
  root.style.setProperty("--bg-surface", theme.bgSurface);
  root.style.setProperty("--bg-surface-rgb", theme.bgSurfaceRgb);
  root.style.setProperty("--bg-surface-elevated", theme.bgSurfaceElevated);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-soft", theme.accentSoft);
  root.style.setProperty("--accent-rgb", theme.accentRgb);
  root.style.setProperty("--btn-text", theme.btnText);
  root.style.setProperty("--text-primary", theme.textPrimary);
  root.style.setProperty("--text-muted", theme.textMuted);
  root.style.setProperty("--border-subtle", theme.borderSubtle);
  window.dispatchEvent(new CustomEvent("portfolio-theme-change"));
}

function subscribeTheme(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("portfolio-theme-select", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("portfolio-theme-select", callback);
  };
}

function getClientTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved && THEMES[saved]) return saved;
  } catch {
    // Ignore storage restrictions
  }
  return ACTIVE_THEME;
}

function getClientMode() {
  try {
    const saved = window.localStorage.getItem(MODE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage restrictions
  }
  return ACTIVE_MODE;
}

export default function ThemeSwitcher() {
  const currentTheme = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    () => ACTIVE_THEME
  );
  const currentMode = useSyncExternalStore(
    subscribeTheme,
    getClientMode,
    () => ACTIVE_MODE
  );

  useEffect(() => {
    applyThemeToDocument(currentTheme, currentMode);
  }, [currentTheme, currentMode]);

  const handleSelectTheme = (themeId) => {
    try {
      window.localStorage.setItem(THEME_KEY, themeId);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new CustomEvent("portfolio-theme-select"));
  };

  const handleToggleMode = () => {
    const nextMode = currentMode === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(MODE_KEY, nextMode);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new CustomEvent("portfolio-theme-select"));
  };

  const isLight = currentMode === "light";

  return (
    <div className="flex items-center gap-2 rounded-full border border-line bg-charcoal/80 px-2.5 py-1.5">
      <div
        role="group"
        aria-label="Switch color theme"
        className="flex items-center gap-1.5"
      >
        {themeEntries.map((item) => {
          const isActive = currentTheme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              title={item.label}
              aria-label={`Switch theme to ${item.label}`}
              aria-pressed={isActive}
              onClick={() => handleSelectTheme(item.id)}
              className={`h-3.5 w-3.5 cursor-pointer rounded-full transition-transform ${
                isActive
                  ? "scale-115 ring-2 ring-ink ring-offset-1 ring-offset-graphite"
                  : "opacity-70 hover:scale-110 hover:opacity-100"
              }`}
              style={{
                backgroundColor: isLight ? item.lightAccent : item.darkAccent,
              }}
            />
          );
        })}
      </div>

      <span aria-hidden="true" className="h-3.5 w-px bg-line" />

      <button
        type="button"
        onClick={handleToggleMode}
        aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
        title={isLight ? "Dark mode" : "Light mode"}
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-lime-accent"
      >
        {isLight ? (
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )}
      </button>
    </div>
  );
}
