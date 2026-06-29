import React, { useMemo, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AssignmentCard from "./AssignmentCard";
import { selectByStatus } from "@/store/selectors/assignmentSelectors";
import { STATUS_ORDER } from "@/constants/statuses";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

const COLUMN_STYLES = {
  TODO: { accent: "rgb(var(--color-ink-muted))", label: "To Do" },
  IN_PROGRESS: { accent: "rgb(var(--color-neon))", label: "In Progress" },
  DONE: { accent: "rgb(var(--color-status-done))", label: "Done" },
};

function Column({
  status,
  assignments,
  dragId,
  dropTarget,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}) {
  const items = useMemo(() => selectByStatus(assignments, status), [assignments, status]);
  const style = COLUMN_STYLES[status];
  const isColumnOver = dropTarget?.status === status && dropTarget?.index === items.length;

  const handleColumnDragOver = (e) => {
    e.preventDefault();
    onDragOver(status, items.length);
  };

  const handleColumnDrop = (e) => {
    e.preventDefault();
    onDrop(status, items.length);
  };

  return (
    <div className="flex flex-col gap-3 min-w-[280px] flex-1">
      <div className="flex items-center gap-2 px-1">
        <div
          className="w-2 h-2 rounded-pill"
          style={{ backgroundColor: style.accent, boxShadow: `0 0 6px ${style.accent}80` }}
          aria-hidden="true"
        />
        <h3 className="font-display text-xs font-semibold text-ink-muted tracking-wide uppercase">
          {style.label}
        </h3>
        <span className="ml-auto text-xs text-ink-ghost font-mono">{items.length}</span>
      </div>

      <div
        onDragOver={handleColumnDragOver}
        onDrop={handleColumnDrop}
        className={cn(
          "flex flex-col gap-2.5 min-h-[120px] rounded-card p-2 transition-all duration-200",
          isColumnOver && "bg-neon/5 border border-dashed border-neon/30",
          !isColumnOver && "border border-dashed border-transparent"
        )}
      >
        <AnimatePresence mode="popLayout">
          {items.map((assignment, index) => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              index={index}
              columnStatus={status}
              isDragging={dragId === assignment.id}
              isDropTarget={dropTarget?.status === status && dropTarget?.index === index}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onDragOver={onDragOver}
              onDrop={onDrop}
            />
          ))}
        </AnimatePresence>

        {items.length === 0 && !dragId && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-ink-ghost text-center py-6"
          >
            Drop tasks here
          </motion.p>
        )}

        {dragId && isColumnOver && items.length > 0 && (
          <motion.div
            className="h-0.5 rounded-pill bg-neon shadow-neon-sm mx-2"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.15 }}
          />
        )}
      </div>
    </div>
  );
}

export default function AssignmentBoard({ assignments }) {
  const reorderAssignment = useStore((s) => s.reorderAssignment);
  const [dragId, setDragId] = useState(null);
  const [dropTarget, setDropTarget] = useState(null);

  const handleDragStart = useCallback((id) => {
    setDragId(id);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragId(null);
    setDropTarget(null);
  }, []);

  const handleDragOver = useCallback((status, index) => {
    setDropTarget({ status, index });
  }, []);

  const handleDrop = useCallback((status, index) => {
    if (dragId) {
      reorderAssignment(dragId, status, index);
    }
    setDragId(null);
    setDropTarget(null);
  }, [dragId, reorderAssignment]);

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {STATUS_ORDER.map((status) => (
        <Column
          key={status}
          status={status}
          assignments={assignments}
          dragId={dragId}
          dropTarget={dropTarget}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
}
