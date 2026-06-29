import React from "react";
import { cn } from "@/lib/utils";
import { PRIORITY_COLORS, PRIORITY_LABELS } from "@/constants/priorities";
import { STATUS_LABELS } from "@/constants/statuses";

export function PriorityBadge({ priority }) {
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded-chip text-2xs font-semibold border",
      PRIORITY_COLORS[priority]
    )}>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    TODO: "bg-ink-muted/10 text-ink-muted border-ink-muted/20",
    IN_PROGRESS: "bg-neon/10 text-neon-soft border-neon/20",
    DONE: "bg-status-done/10 text-status-done border-status-done/20",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded-chip text-2xs font-semibold border",
      styles[status]
    )}>
      {STATUS_LABELS[status]}
    </span>
  );
}
