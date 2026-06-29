import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Clock, AlertTriangle, BookOpen } from "lucide-react";
import { useAssignments, useCourses, useExams } from "@/store";
import {
  selectGlobalProgress,
  selectDueToday,
  selectOverdue,
} from "@/store/selectors/assignmentSelectors";

function StatCard({ label, value, sub, Icon, accent, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay }}
      className="card-glass p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <span className="label-eyebrow">{label}</span>
        <div
          className="w-8 h-8 rounded-chip flex items-center justify-center"
          style={{ background: `${accent}18` }}
        >
          <Icon size={15} strokeWidth={2} style={{ color: accent }} aria-hidden="true" />
        </div>
      </div>
      <div>
        <p className="font-display text-3xl font-semibold text-ink-bright data-mono">
          {value}
        </p>
        {sub && <p className="text-xs text-ink-muted mt-0.5">{sub}</p>}
      </div>
    </motion.div>
  );
}

function GlobalProgressRing({ percent }) {
  const r = 40;
  const cx = 52;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="card-glass p-5 flex items-center gap-5"
    >
      <div className="relative shrink-0">
        <svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">
          <circle
            cx={cx} cy={cx} r={r}
            fill="none"
            stroke="rgb(var(--color-edge))"
            strokeWidth="8"
          />
          <motion.circle
            cx={cx} cy={cx} r={r}
            fill="none"
            stroke="rgb(var(--color-neon))"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            style={{
              transformOrigin: "52px 52px",
              rotate: "-90deg",
              filter: "drop-shadow(0 0 6px rgb(var(--color-neon) / 0.5))",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-xl font-semibold text-ink-bright data-mono">
            {percent}%
          </span>
        </div>
      </div>
      <div>
        <p className="label-eyebrow mb-1">Semester Progress</p>
        <p className="font-display text-lg font-semibold text-ink-bright leading-snug">
          Overall Completion
        </p>
        <p className="text-xs text-ink-muted mt-1">
          Across all courses &amp; assignments
        </p>
      </div>
    </motion.div>
  );
}

export default function AnalyticsSummary() {
  const assignments = useAssignments();
  const courses = useCourses();
  const exams = useExams();

  const progress = useMemo(() => selectGlobalProgress(assignments), [assignments]);
  const dueToday = useMemo(() => selectDueToday(assignments), [assignments]);
  const overdue = useMemo(() => selectOverdue(assignments), [assignments]);
  const totalDone = useMemo(
    () => assignments.ids.filter((id) => assignments.entities[id].status === "DONE").length,
    [assignments]
  );

  const examsThisWeek = useMemo(() => {
    const now = Date.now();
    const week = now + 7 * 86_400_000;
    return exams.ids
      .map((id) => exams.entities[id])
      .filter((e) => {
        const t = new Date(e.startsAt).getTime();
        return t > now && t <= week;
      }).length;
  }, [exams]);

  const STATS = [
    {
      label: "Completed",
      value: totalDone,
      sub: `of ${assignments.ids.length} total tasks`,
      Icon: CheckSquare,
      accent: "rgb(var(--color-status-done))",
      delay: 0,
    },
    {
      label: "Due Today",
      value: dueToday.length,
      sub: dueToday.length === 0 ? "Nothing today" : "Don't forget these",
      Icon: Clock,
      accent: "rgb(var(--color-priority-high))",
      delay: 0.05,
    },
    {
      label: "Overdue",
      value: overdue.length,
      sub: overdue.length === 0 ? "All clear!" : "Needs attention",
      Icon: AlertTriangle,
      accent: "rgb(var(--color-priority-urgent))",
      delay: 0.1,
    },
    {
      label: "Courses",
      value: courses.ids.length,
      sub: `${examsThisWeek} exam${examsThisWeek !== 1 ? "s" : ""} this week`,
      Icon: BookOpen,
      accent: "rgb(var(--color-neon-soft))",
      delay: 0.15,
    },
  ];

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <div className="xl:col-span-2">
        <GlobalProgressRing percent={progress} />
      </div>
      {STATS.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  );
}
