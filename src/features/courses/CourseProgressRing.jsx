import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useAssignments } from "@/store";
import { selectProgressByCourse } from "@/store/selectors/assignmentSelectors";

function MiniRing({ percent, color, size = 56 }) {
  const r = (size / 2) - 5;
  const cx = size / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={cx} cy={cx} r={r} fill="none"
        stroke="rgb(var(--color-edge))" strokeWidth="5" />
      <motion.circle
        cx={cx} cy={cx} r={r} fill="none"
        stroke={color} strokeWidth="5" strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{
          transformOrigin: `${cx}px ${cx}px`,
          rotate: "-90deg",
          filter: `drop-shadow(0 0 4px ${color}90)`,
        }}
      />
      <text
        x={cx} y={cx + 4}
        textAnchor="middle"
        fill="rgb(var(--color-ink-bright))"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="500"
      >
        {percent}%
      </text>
    </svg>
  );
}

function ProgressBar({ percent, color }) {
  return (
    <div className="w-full h-1.5 rounded-pill bg-edge overflow-hidden">
      <motion.div
        className="h-full rounded-pill"
        style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}80` }}
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}

function CourseCard({ course, percent, totalTasks, doneTasks, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay }}
      className="card-glass p-4 flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <div
              className="w-2 h-2 rounded-pill shrink-0"
              style={{ backgroundColor: course.color, boxShadow: `0 0 6px ${course.color}80` }}
              aria-hidden="true"
            />
            <span className="label-eyebrow">{course.code}</span>
          </div>
          <h3 className="font-display text-sm font-semibold text-ink-bright leading-snug truncate">
            {course.name}
          </h3>
          <p className="text-xs text-ink-muted mt-0.5 truncate">{course.instructor}</p>
        </div>
        <div className="shrink-0">
          <MiniRing percent={percent} color={course.color} size={52} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <ProgressBar percent={percent} color={course.color} />
        <div className="flex justify-between items-center">
          <span className="text-xs text-ink-muted">
            {doneTasks} / {totalTasks} tasks done
          </span>
          <span className="text-xs font-medium" style={{ color: course.color }}>
            {course.credits} cr
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function CourseProgressRing({ courses }) {
  const assignments = useAssignments();
  const progressMap = useMemo(() => selectProgressByCourse(assignments), [assignments]);

  const courseStats = useMemo(() => {
    return courses.ids.map((id) => {
      const course = courses.entities[id];
      const allTasks = assignments.ids
        .map((aid) => assignments.entities[aid])
        .filter((a) => a.courseId === id);
      const doneTasks = allTasks.filter((a) => a.status === "DONE").length;
      const percent = progressMap[id] ?? 0;
      return { course, percent, totalTasks: allTasks.length, doneTasks };
    });
  }, [courses, assignments, progressMap]);

  if (courseStats.length === 0) {
    return (
      <p className="text-sm text-ink-muted col-span-full">
        No courses yet — add one to see progress here.
      </p>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {courseStats.map(({ course, percent, totalTasks, doneTasks }, i) => (
        <CourseCard
          key={course.id}
          course={course}
          percent={percent}
          totalTasks={totalTasks}
          doneTasks={doneTasks}
          delay={i * 0.06}
        />
      ))}
    </div>
  );
}
