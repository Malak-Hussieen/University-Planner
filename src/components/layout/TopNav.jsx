import React from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, CheckSquare, CalendarDays, CalendarClock,
  BookOpen, StickyNote, Sun, Moon,
} from "lucide-react";
import { useTheme } from "@/app/providers/ThemeProvider";

const NAV_ITEMS = [
  { id: "dashboard", label: "Overview", Icon: LayoutDashboard },
  { id: "assignments", label: "Assignments", Icon: CheckSquare },
  { id: "calendar", label: "Calendar", Icon: CalendarDays },
  { id: "exams", label: "Exams", Icon: CalendarClock },
  { id: "courses", label: "Courses", Icon: BookOpen },
  { id: "notes", label: "Notes", Icon: StickyNote },
];

export default function TopNav({ activePage, onNavigate }) {
  const { themeId, isDark, setTheme, toggleDark, themes } = useTheme();

  return (
    <>
      {/* Skip-to-content for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100]
          bg-neon text-void text-xs font-semibold px-3 py-1.5 rounded-chip
          focus:outline-none focus:ring-2 focus:ring-neon-soft"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main navigation"
        className="fixed top-0 inset-x-0 z-50 h-[48px]
          bg-void/80 backdrop-blur-[20px]
          border-b border-edge/60
          flex items-center px-6 no-select"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 mr-8 shrink-0">
          <div className="relative w-5 h-5">
            <div className="absolute inset-0 rounded-[3px] border border-neon/60" />
            <div
              className="absolute inset-[3px] rounded-[1px] bg-neon/80"
              style={{ transform: "rotate(15deg)" }}
            />
          </div>
          <span className="font-display text-sm font-semibold tracking-tight text-ink-bright">
            UniPlanner
          </span>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label="App sections" className="flex items-center gap-0.5 flex-1">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onNavigate(id)}
                className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-chip
                  text-xs font-display font-medium tracking-wide whitespace-nowrap
                  transition-colors duration-[100ms]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50"
                style={{ color: isActive ? "rgb(var(--color-ink-bright))" : "rgb(var(--color-ink-muted))" }}
              >
                {/* Sliding pill — ONE shared element animated by Framer Motion layoutId */}
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-chip bg-neon/10 border border-neon/20"
                    style={{ boxShadow: "0 0 12px rgba(99,102,241,0.15)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
                <Icon
                  size={13}
                  strokeWidth={isActive ? 2 : 1.75}
                  aria-hidden="true"
                  className="relative z-10 shrink-0"
                  style={{ color: isActive ? "rgb(var(--color-neon-soft))" : "currentColor" }}
                />
                <span className="relative z-10 hidden sm:block">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3 ml-4 shrink-0">
          {/* Theme dots */}
          <div className="hidden md:flex items-center gap-1.5" role="group" aria-label="Color theme">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                aria-label={`${t.label} theme`}
                aria-pressed={themeId === t.id}
                className="w-3 h-3 rounded-pill transition-all duration-150
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50"
                style={{
                  backgroundColor: t.accent,
                  opacity: themeId === t.id ? 1 : 0.35,
                  transform: themeId === t.id ? "scale(1.3)" : "scale(1)",
                  boxShadow: themeId === t.id ? `0 0 8px ${t.accent}90` : "none",
                }}
              />
            ))}
          </div>

          <div className="hidden md:block w-px h-4 bg-edge" aria-hidden="true" />

          {/* Dark / light toggle */}
          <button
            onClick={toggleDark}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-1.5 rounded-chip text-ink-muted hover:text-ink-bright
              hover:bg-hover transition-colors duration-[100ms]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50"
          >
            {isDark
              ? <Sun size={14} strokeWidth={1.75} aria-hidden="true" />
              : <Moon size={14} strokeWidth={1.75} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </>
  );
}
