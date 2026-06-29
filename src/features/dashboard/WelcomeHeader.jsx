import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { useLocalTime } from "@/hooks/useLocalTime";
import { useAssignments } from "@/store";
import { selectDueToday, selectOverdue } from "@/store/selectors/assignmentSelectors";

export default function WelcomeHeader() {
  const { greeting } = useLocalTime();
  const assignments = useAssignments();
  const dueToday = useMemo(() => selectDueToday(assignments), [assignments]);
  const overdue = useMemo(() => selectOverdue(assignments), [assignments]);

  const alert = useMemo(() => {
    if (overdue.length > 0)
      return { type: "urgent", text: `${overdue.length} overdue task${overdue.length > 1 ? "s" : ""}`, Icon: AlertTriangle };
    if (dueToday.length > 0)
      return { type: "warning", text: `${dueToday.length} task${dueToday.length > 1 ? "s" : ""} due today`, Icon: Clock };
    return { type: "clear", text: "You're all caught up. Great work!", Icon: CheckCircle2 };
  }, [dueToday, overdue]);

  const alertStyles = {
    urgent: "bg-priority-urgent/10 border-priority-urgent/30 text-priority-urgent",
    warning: "bg-priority-high/10 border-priority-high/30 text-priority-high",
    clear: "bg-status-done/10 border-status-done/30 text-status-done",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="card-glass p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="label-eyebrow mb-1">Dashboard</p>
        <h1 className="font-display text-2xl font-semibold text-ink-bright leading-tight">
          {greeting}
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          Here's where your semester stands today.
        </p>
      </div>

      <motion.div
        key={alert.type}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className={`
          flex items-center gap-2 px-4 py-2.5 rounded-card
          border text-sm font-medium shrink-0
          ${alertStyles[alert.type]}
        `}
      >
        <alert.Icon size={15} strokeWidth={2} aria-hidden="true" />
        <span>{alert.text}</span>
      </motion.div>
    </motion.div>
  );
}
