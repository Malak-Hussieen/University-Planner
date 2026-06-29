import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, CalendarDays,
  CheckSquare, GraduationCap,
} from "lucide-react";
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isSameDay,
  isToday, addMonths, subMonths,
} from "date-fns";
import { useAssignments, useExams, useCourses, useUI } from "@/store";
import { cn } from "@/lib/utils";
import { CardSkeleton } from "@/components/skeleton/Skeleton";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function DayCell({ day, currentMonth, events, isSelected, onSelect }) {
  const inMonth = isSameMonth(day, currentMonth);
  const today = isToday(day);
  const hasEvents = events.length > 0;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(day)}
      whileHover={{ scale: inMonth ? 1.03 : 1 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "relative flex flex-col items-stretch gap-1 p-2 min-h-[88px] rounded-card text-left transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60",
        inMonth ? "bg-surface/60 hover:bg-elevated" : "bg-transparent opacity-40",
        isSelected && inMonth && "ring-2 ring-neon/50 bg-elevated shadow-neon-sm",
        today && !isSelected && "border border-neon/30"
      )}
    >
      <span
        className={cn(
          "text-xs font-mono font-medium self-end w-6 h-6 flex items-center justify-center rounded-pill",
          today && "bg-neon text-void",
          !today && inMonth && "text-ink-bright",
          !inMonth && "text-ink-muted"
        )}
      >
        {format(day, "d")}
      </span>

      <div className="flex flex-col gap-0.5 flex-1">
        {events.slice(0, 2).map((ev) => (
          <span
            key={ev.id}
            className="text-2xs truncate px-1.5 py-0.5 rounded-sm font-medium"
            style={{
              backgroundColor: `${ev.color}20`,
              color: ev.color,
              borderLeft: `2px solid ${ev.color}`,
            }}
          >
            {ev.label}
          </span>
        ))}
        {events.length > 2 && (
          <span className="text-2xs text-ink-muted px-1">+{events.length - 2} more</span>
        )}
        {hasEvents && events.length <= 2 && (
          <div className="flex gap-0.5 mt-auto px-0.5">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="w-1.5 h-1.5 rounded-pill"
                style={{ backgroundColor: ev.color, boxShadow: `0 0 4px ${ev.color}80` }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.button>
  );
}

export default function CalendarPage() {
  const assignments = useAssignments();
  const exams = useExams();
  const courses = useCourses();
  const { isHydrated } = useUI();

  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDay, setSelectedDay] = useState(() => new Date());

  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const eventsByDay = useMemo(() => {
    const map = new Map();

    const addEvent = (date, event) => {
      const key = format(date, "yyyy-MM-dd");
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(event);
    };

    assignments.ids.forEach((id) => {
      const a = assignments.entities[id];
      if (!a.dueDate) return;
      const course = a.courseId ? courses.entities[a.courseId] : null;
      addEvent(new Date(a.dueDate), {
        id: `a-${id}`,
        type: "assignment",
        label: a.title,
        color: course?.color ?? "#818cf8",
        raw: a,
      });
    });

    exams.ids.forEach((id) => {
      const e = exams.entities[id];
      const course = e.courseId ? courses.entities[e.courseId] : null;
      addEvent(new Date(e.startsAt), {
        id: `e-${id}`,
        type: "exam",
        label: e.title,
        color: course?.color ?? "#f97316",
        raw: e,
      });
    });

    return map;
  }, [assignments, exams, courses]);

  const selectedKey = format(selectedDay, "yyyy-MM-dd");
  const selectedEvents = eventsByDay.get(selectedKey) ?? [];

  if (!isHydrated) {
    return (
      <div className="page-container py-8 grid gap-4 sm:grid-cols-2">
        <CardSkeleton lines={4} />
        <CardSkeleton lines={4} />
      </div>
    );
  }

  return (
    <div className="page-container py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="label-eyebrow mb-0.5">Schedule</p>
          <h1 className="font-display text-xl font-semibold text-ink-bright flex items-center gap-2">
            <CalendarDays size={20} className="text-neon-soft" />
            Calendar
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
            aria-label="Previous month"
            className="p-2 rounded-chip text-ink-muted hover:text-ink-bright hover:bg-hover
              transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
          >
            <ChevronLeft size={16} />
          </motion.button>

          <AnimatePresence mode="wait">
            <motion.span
              key={format(currentMonth, "yyyy-MM")}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="font-display text-sm font-semibold text-ink-bright min-w-[140px] text-center"
            >
              {format(currentMonth, "MMMM yyyy")}
            </motion.span>
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
            aria-label="Next month"
            className="p-2 rounded-chip text-ink-muted hover:text-ink-bright hover:bg-hover
              transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
          >
            <ChevronRight size={16} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const today = new Date();
              setCurrentMonth(startOfMonth(today));
              setSelectedDay(today);
            }}
            className="ml-2 px-3 py-1.5 rounded-chip text-xs font-medium text-neon-soft
              border border-neon/30 hover:bg-neon/10 transition-colors
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
          >
            Today
          </motion.button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-2xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-pill bg-neon-soft shadow-neon-sm" />
          Assignment deadline
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-pill bg-priority-high" />
          Exam / quiz
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <motion.div
          layout
          className="card-glass p-4 sm:p-5"
        >
          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEKDAYS.map((d) => (
              <div key={d} className="text-center text-2xs font-semibold text-ink-muted py-1 label-eyebrow">
                {d}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={format(currentMonth, "yyyy-MM")}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-7 gap-1"
            >
              {calendarDays.map((day) => {
                const key = format(day, "yyyy-MM-dd");
                return (
                  <DayCell
                    key={key}
                    day={day}
                    currentMonth={currentMonth}
                    events={eventsByDay.get(key) ?? []}
                    isSelected={isSameDay(day, selectedDay)}
                    onSelect={setSelectedDay}
                  />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          layout
          className="card-glass p-5 flex flex-col gap-4"
        >
          <div>
            <p className="label-eyebrow mb-1">Selected day</p>
            <h2 className="font-display text-lg font-semibold text-ink-bright">
              {format(selectedDay, "EEEE, MMM d")}
            </h2>
          </div>

          <AnimatePresence mode="popLayout">
            {selectedEvents.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-ink-muted py-8 text-center"
              >
                Nothing scheduled — enjoy the free day.
              </motion.p>
            ) : (
              selectedEvents.map((ev, i) => (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-3 p-3 rounded-card border border-edge/60
                    hover:border-neon/30 transition-colors"
                  style={{ borderLeftColor: ev.color, borderLeftWidth: 3 }}
                >
                  <div
                    className="w-8 h-8 rounded-chip flex items-center justify-center shrink-0"
                    style={{ background: `${ev.color}18` }}
                  >
                    {ev.type === "exam"
                      ? <GraduationCap size={14} style={{ color: ev.color }} />
                      : <CheckSquare size={14} style={{ color: ev.color }} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink-bright truncate">{ev.label}</p>
                    <p className="text-2xs text-ink-muted mt-0.5">
                      {ev.type === "exam" ? "Exam" : "Assignment due"}
                      {ev.type === "exam" && ev.raw.location ? ` · ${ev.raw.location}` : ""}
                    </p>
                    <p className="text-2xs font-mono text-ink-ghost mt-1">
                      {format(
                        new Date(ev.type === "exam" ? ev.raw.startsAt : ev.raw.dueDate),
                        "h:mm a"
                      )}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
