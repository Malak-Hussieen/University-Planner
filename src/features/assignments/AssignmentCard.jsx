import React, { useCallback } from "react";
import { motion } from "framer-motion";
import { Trash2, GripVertical, Circle, CheckCircle2 } from "lucide-react";
import { PriorityBadge } from "@/components/ui/Badge";
import { formatDueLabel, isOverdue } from "@/lib/dateUtils";
import { useStore, useCourses } from "@/store";
import { cn } from "@/lib/utils";

const DRAG_MIME = "application/x-assignment-id";

export default function AssignmentCard({
  assignment,
  index,
  columnStatus,
  isDragging,
  isDropTarget,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}) {
  const updateAssignment = useStore((s) => s.updateAssignment);
  const deleteAssignment = useStore((s) => s.deleteAssignment);
  const courses = useCourses();
  const course = assignment.courseId ? courses.entities[assignment.courseId] : null;
  const isDone = assignment.status === "DONE";
  const overdue = !isDone && assignment.dueDate && isOverdue(assignment.dueDate);
  const dueLabel = assignment.dueDate ? formatDueLabel(assignment.dueDate) : null;

  const toggleDone = useCallback(() => {
    updateAssignment(assignment.id, {
      status: isDone ? "TODO" : "DONE",
    });
  }, [assignment.id, isDone, updateAssignment]);

  const handleDelete = useCallback(() => {
    deleteAssignment(assignment.id);
  }, [assignment.id, deleteAssignment]);

  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData(DRAG_MIME, assignment.id);
    e.dataTransfer.setData("text/plain", assignment.id);
    onDragStart(assignment.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    onDragOver(columnStatus, index);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDrop(columnStatus, index);
  };

  return (
    <motion.div
      layout
      layoutId={assignment.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{
        opacity: isDragging ? 0.45 : 1,
        y: 0,
        scale: isDragging ? 0.98 : 1,
      }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1], layout: { type: "spring", stiffness: 400, damping: 30 } }}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={cn(
        "card-glass p-3.5 flex flex-col gap-2.5 group cursor-default select-none relative",
        isDragging && "shadow-neon-md border-neon/50 rotate-[1deg] z-10",
        isDropTarget && "ring-2 ring-neon/50 ring-offset-2 ring-offset-void",
        isDone && "opacity-60"
      )}
    >
      {isDropTarget && (
        <motion.div
          layoutId="drop-indicator"
          className="absolute -top-1.5 left-2 right-2 h-0.5 rounded-pill bg-neon shadow-neon-sm"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.15 }}
        />
      )}

      <div className="flex items-start gap-2">
        <div
          aria-label="Drag to reorder"
          className="mt-0.5 text-ink-ghost hover:text-neon-soft transition-colors shrink-0 cursor-grab active:cursor-grabbing"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <GripVertical size={14} aria-hidden="true" />
        </div>

        <button
          onClick={toggleDone}
          aria-label={isDone ? "Mark as incomplete" : "Mark as done"}
          className="mt-0.5 shrink-0 text-ink-ghost hover:text-status-done transition-colors duration-[100ms]"
        >
          {isDone
            ? <CheckCircle2 size={15} className="text-status-done" aria-hidden="true" />
            : <Circle size={15} aria-hidden="true" />}
        </button>

        <p className={cn(
          "flex-1 text-sm font-medium text-ink-bright leading-snug",
          isDone && "line-through text-ink-muted"
        )}>
          {assignment.title}
        </p>

        <button
          onClick={handleDelete}
          aria-label="Delete assignment"
          className="
            opacity-0 group-hover:opacity-100
            text-ink-ghost hover:text-priority-urgent
            transition-all duration-[100ms]
            focus-visible:opacity-100 focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-neon/60 rounded-sm
            shrink-0
          "
        >
          <Trash2 size={13} aria-hidden="true" />
        </button>
      </div>

      {assignment.description && (
        <p className="text-xs text-ink-muted leading-relaxed truncate-2 pl-[42px]">
          {assignment.description}
        </p>
      )}

      <div className="flex items-center gap-2 flex-wrap pl-[42px]">
        {course && (
          <div className="flex items-center gap-1">
            <div
              className="w-1.5 h-1.5 rounded-pill shrink-0"
              style={{ backgroundColor: course.color }}
              aria-hidden="true"
            />
            <span className="text-2xs text-ink-muted font-medium">{course.code}</span>
          </div>
        )}
        {dueLabel && (
          <span className={cn(
            "text-2xs font-medium",
            overdue ? "text-priority-urgent" : "text-ink-muted"
          )}>
            {dueLabel}
          </span>
        )}
        <div className="ml-auto">
          <PriorityBadge priority={assignment.priority} />
        </div>
      </div>
    </motion.div>
  );
}
