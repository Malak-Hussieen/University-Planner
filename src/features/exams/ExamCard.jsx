import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Trash2, CalendarDays } from "lucide-react";
import { useGlobalTimer } from "@/app/providers/TimerProvider";
import { useCourses, useStore } from "@/store";
import { formatCountdown, formatExamDate } from "@/lib/dateUtils";
import { cn } from "@/lib/utils";

export default function ExamCard({ exam, delay = 0 }) {
  const now = useGlobalTimer();
  const courses = useCourses();
  const deleteExam = useStore((s) => s.deleteExam);
  const course = exam.courseId ? courses.entities[exam.courseId] : null;
  const startsMs = new Date(exam.startsAt).getTime();
  const isPast = startsMs <= now;
  const isUrgent = !isPast && startsMs - now <= 86_400_000;

  const countdown = useMemo(
    () => formatCountdown(exam.startsAt, now),
    [exam.startsAt, now]
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1], delay }}
      className={cn(
        "card-glass p-5 flex flex-col gap-4 group relative overflow-hidden",
        isPast && "opacity-50"
      )}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-card"
        style={{
          background: course
            ? `linear-gradient(90deg, transparent, ${course.color}, transparent)`
            : "linear-gradient(90deg, transparent, rgb(var(--color-neon)), transparent)",
          opacity: isPast ? 0.3 : 0.8,
        }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="flex-1 min-w-0">
          {course && (
            <div className="flex items-center gap-1.5 mb-1">
              <div
                className="w-1.5 h-1.5 rounded-pill shrink-0"
                style={{ backgroundColor: course.color }}
                aria-hidden="true"
              />
              <span className="label-eyebrow">{course.code}</span>
            </div>
          )}
          <h3 className="font-display text-base font-semibold text-ink-bright leading-snug">
            {exam.title}
          </h3>
        </div>

        <button
          onClick={() => deleteExam(exam.id)}
          aria-label="Delete exam"
          className="
            opacity-0 group-hover:opacity-100 shrink-0
            text-ink-ghost hover:text-priority-urgent
            transition-all duration-[100ms]
            focus-visible:opacity-100 focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-neon/60 rounded-sm
          "
        >
          <Trash2 size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <CalendarDays size={12} aria-hidden="true" />
          <span>{formatExamDate(exam.startsAt)}</span>
        </div>
        {exam.location && (
          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <MapPin size={12} aria-hidden="true" />
            <span className="truncate-1">{exam.location}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <Clock size={12} aria-hidden="true" />
          <span>{exam.durationMinutes} minutes</span>
        </div>
      </div>

      <div
        className={cn(
          "rounded-chip px-4 py-2.5 text-center",
          isPast
            ? "bg-ink-muted/10"
            : isUrgent
              ? "bg-priority-urgent/10 border border-priority-urgent/30"
              : "bg-neon/10 border border-neon/20"
        )}
      >
        {isPast ? (
          <p className="text-xs text-ink-muted font-medium">Exam has passed</p>
        ) : (
          <>
            <p className="label-eyebrow mb-0.5">
              {isUrgent ? "⚠ Starts in" : "Starts in"}
            </p>
            <p
              className={cn(
                "data-mono font-display text-xl font-semibold",
                isUrgent ? "text-priority-urgent animate-neon-pulse" : "text-neon-gradient"
              )}
              aria-live="polite"
              aria-label={`Exam starts in ${countdown}`}
            >
              {countdown}
            </p>
          </>
        )}
      </div>

      {exam.notes && (
        <p className="text-xs text-ink-muted truncate-2 border-t border-edge pt-3">
          {exam.notes}
        </p>
      )}
    </motion.div>
  );
}
