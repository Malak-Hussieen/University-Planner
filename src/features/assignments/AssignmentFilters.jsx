import React from "react";
import { Search, X } from "lucide-react";
import { PRIORITY_LABELS, PRIORITY_ORDER } from "@/constants/priorities";
import { STATUS_LABELS, STATUS_ORDER } from "@/constants/statuses";
import { useCourses } from "@/store";

function FilterSelect({ value, onChange, children, label }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className="
        bg-surface border border-edge text-ink-base
        text-xs font-medium rounded-chip
        px-3 py-1.5 pr-7
        appearance-none cursor-pointer
        hover:border-neon/40 focus:outline-none focus:border-neon/60
        transition-colors duration-[100ms]
      "
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 8px center",
      }}
    >
      {children}
    </select>
  );
}

export default function AssignmentFilters({ filters, onChange, onClear }) {
  const courses = useCourses();
  const hasActiveFilters =
    filters.query || filters.priority || filters.courseId || filters.status;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative">
        <Search
          size={13}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
          placeholder="Search assignments…"
          aria-label="Search assignments"
          className="
            bg-surface border border-edge text-ink-base
            text-xs rounded-chip pl-8 pr-3 py-1.5 w-48
            placeholder:text-ink-ghost
            hover:border-neon/40 focus:outline-none focus:border-neon/60
            transition-colors duration-[100ms]
          "
        />
      </div>

      <FilterSelect
        label="Filter by priority"
        value={filters.priority}
        onChange={(v) => onChange({ priority: v })}
      >
        <option value="">All priorities</option>
        {PRIORITY_ORDER.map((p) => (
          <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
        ))}
      </FilterSelect>

      <FilterSelect
        label="Filter by course"
        value={filters.courseId}
        onChange={(v) => onChange({ courseId: v })}
      >
        <option value="">All courses</option>
        {courses.ids.map((id) => (
          <option key={id} value={id}>{courses.entities[id].code}</option>
        ))}
      </FilterSelect>

      <FilterSelect
        label="Filter by status"
        value={filters.status}
        onChange={(v) => onChange({ status: v })}
      >
        <option value="">All statuses</option>
        {STATUS_ORDER.map((s) => (
          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
        ))}
      </FilterSelect>

      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="
            flex items-center gap-1 px-2.5 py-1.5 rounded-chip
            text-xs text-ink-muted hover:text-priority-urgent
            border border-edge hover:border-priority-urgent/30
            transition-colors duration-[100ms]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60
          "
        >
          <X size={11} aria-hidden="true" />
          Clear
        </button>
      )}
    </div>
  );
}
