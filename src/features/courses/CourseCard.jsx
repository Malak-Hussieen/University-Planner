import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Trash2, User, BookOpen } from "lucide-react";
import { useStore, useAssignments } from "@/store";
import { selectProgressByCourse } from "@/store/selectors/assignmentSelectors";

function ProgressBar({ percent, color }) {
  return (
    <div className="w-full h-1.5 rounded-pill bg-edge overflow-hidden">
      <motion.div
        className="h-full rounded-pill"
        style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}60` }}
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}

export default function CourseCard({ course, delay = 0 }) {
  const deleteCourse = useStore((s) => s.deleteCourse);
  const assignments = useAssignments();
  const progressMap = useMemo(() => selectProgressByCourse(assignments), [assignments]);
  const percent = progressMap[course.id] ?? 0;
  const courseTasks = useMemo(() =>
    assignments.ids
      .map((id) => assignments.entities[id])
      .filter((a) => a.courseId === course.id),
    [assignments, course.id]
  );
  const doneTasks = courseTasks.filter((a) => a.status === "DONE").length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1], delay }}
      className="card-glass p-5 flex flex-col gap-4 group relative overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-card"
        style={{
          background: `linear-gradient(90deg, transparent, ${course.color}, transparent)`,
          opacity: 0.8,
        }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <div
              className="w-2 h-2 rounded-pill shrink-0"
              style={{ backgroundColor: course.color, boxShadow: `0 0 6px ${course.color}90` }}
              aria-hidden="true"
            />
            <span className="label-eyebrow">{course.code}</span>
          </div>
          <h3 className="font-display text-base font-semibold text-ink-bright leading-snug truncate">
            {course.name}
          </h3>
        </div>
        <button
          onClick={() => deleteCourse(course.id)}
          aria-label={`Delete ${course.name}`}
          className="opacity-0 group-hover:opacity-100 shrink-0 mt-1
            text-ink-ghost hover:text-priority-urgent
            transition-all duration-[100ms]
            focus-visible:opacity-100 focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-neon/60 rounded-sm"
        >
          <Trash2 size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <User size={12} aria-hidden="true" />
          <span className="truncate-1">{course.instructor}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <BookOpen size={12} aria-hidden="true" />
          <span>{course.credits} credit{course.credits !== 1 ? "s" : ""}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <ProgressBar percent={percent} color={course.color} />
        <div className="flex items-center justify-between">
          <span className="text-xs text-ink-muted">
            {doneTasks} / {courseTasks.length} tasks done
          </span>
          <span
            className="text-xs font-semibold font-mono"
            style={{ color: course.color }}
          >
            {percent}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
