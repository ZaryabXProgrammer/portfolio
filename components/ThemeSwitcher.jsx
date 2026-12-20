"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ACTIVE_THEME, THEMES } from "../config/theme";

const STORAGE_KEY = "portfolio-theme";

const themeEntries = Object.entries(THEMES).map(([id, theme]) => ({
  id,
  accent: theme.accent,
  label: id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" "),
}));

function applyThemeToDocument(themeId) {
  const theme = THEMES[themeId];
  if (!theme) return;
  const root = document.documentElement;
  root.style.setProperty("--bg-base", theme.bgBase);
  root.style.setProperty("--bg-surface", theme.bgSurface);
  root.style.setProperty("--bg-surface-rgb", theme.bgSurfaceRgb);
  root.style.setProperty("--bg-surface-elevated", theme.bgSurfaceElevated);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-soft", theme.accentSoft);
  root.style.setProperty("--accent-rgb", theme.accentRgb);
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
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && THEMES[saved]) return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return ACTIVE_THEME;
}

function getServerTheme() {
  return ACTIVE_THEME;
}

export default function ThemeSwitcher() {
  const current = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    getServerTheme
  );

  useEffect(() => {
    applyThemeToDocument(current);
  }, [current]);

  const handleSelect = (themeId) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(new CustomEvent("portfolio-theme-select"));
  };

  return (
    <div
      role="group"
      aria-label="Switch color theme"
      className="flex items-center gap-1.5 rounded-full border border-line bg-charcoal/80 px-2.5 py-1.5"
    >
      {themeEntries.map((item) => {
        const isActive = current === item.id;
        return (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={`Switch theme to ${item.label}`}
            aria-pressed={isActive}
            onClick={() => handleSelect(item.id)}
            className={`h-3.5 w-3.5 cursor-pointer rounded-full transition-transform ${
              isActive
                ? "scale-115 ring-2 ring-ink ring-offset-1 ring-offset-graphite"
                : "opacity-70 hover:scale-110 hover:opacity-100"
            }`}
            style={{ backgroundColor: item.accent }}
          />
        );
      })}
    </div>
  );
}
