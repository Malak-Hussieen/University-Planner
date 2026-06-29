import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export const THEMES = [
  { id: "default", label: "Obsidian", accent: "#6366F1" },
  { id: "ocean", label: "Ocean", accent: "#0EA5E9" },
  { id: "rose", label: "Rose", accent: "#F43F5E" },
];

const ThemeContext = createContext(null);
const STORAGE_KEY = "up-theme-v1";

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY))?.themeId ?? "default"; }
    catch { return "default"; }
  });

  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved?.isDark ?? window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch { return true; }
  });

  // Apply theme attributes to <html> — no React re-render cost
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", themeId);
    isDark ? root.classList.remove("light") : root.classList.add("light");
    root.style.transition = "background-color 300ms ease, color 300ms ease";
    const t = setTimeout(() => root.style.removeProperty("transition"), 350);
    return () => clearTimeout(t);
  }, [themeId, isDark]);

  // Persist preferences
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ themeId, isDark })); }
    catch { /* QuotaExceededError — silent fail */ }
  }, [themeId, isDark]);

  const setTheme = useCallback((id) => { if (THEMES.find((t) => t.id === id)) setThemeId(id); }, []);
  const toggleDark = useCallback(() => setIsDark((p) => !p), []);

  return (
    <ThemeContext.Provider value={{
      themeId, isDark, setTheme, toggleDark,
      themes: THEMES,
      currentTheme: THEMES.find((t) => t.id === themeId) ?? THEMES[0],
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}
