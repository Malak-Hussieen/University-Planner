import React, { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Pin, PinOff, Trash2 } from "lucide-react";
import { useStore } from "@/store";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";

export default function NoteCard({ note, delay = 0 }) {
  const updateNote = useStore((s) => s.updateNote);
  const deleteNote = useStore((s) => s.deleteNote);
  const toggleNotePin = useStore((s) => s.toggleNotePin);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const debouncedTitle = useDebounce(title, 500);
  const debouncedContent = useDebounce(content, 500);

  useEffect(() => {
    if (debouncedTitle !== note.title || debouncedContent !== note.content) {
      updateNote(note.id, { title: debouncedTitle, content: debouncedContent });
    }
  }, [debouncedTitle, debouncedContent]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDelete = useCallback(() => deleteNote(note.id), [note.id, deleteNote]);
  const handlePin = useCallback(() => toggleNotePin(note.id), [note.id, toggleNotePin]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1], delay }}
      className="card-glass p-4 flex flex-col gap-3 group break-inside-avoid mb-4"
      style={{
        borderColor: note.isPinned
          ? "rgb(var(--color-neon) / 0.4)"
          : undefined,
        boxShadow: note.isPinned
          ? "0 0 16px rgb(var(--color-neon) / 0.1)"
          : undefined,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={handlePin}
          aria-label={note.isPinned ? "Unpin note" : "Pin note"}
          aria-pressed={note.isPinned}
          className={cn(
            "p-1 rounded-sm transition-colors duration-[100ms]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60",
            note.isPinned
              ? "text-neon-soft"
              : "text-ink-ghost hover:text-ink-muted opacity-0 group-hover:opacity-100"
          )}
        >
          {note.isPinned
            ? <Pin size={13} aria-hidden="true" />
            : <PinOff size={13} aria-hidden="true" />}
        </button>

        <button
          onClick={handleDelete}
          aria-label="Delete note"
          className="opacity-0 group-hover:opacity-100 p-1 rounded-sm
            text-ink-ghost hover:text-priority-urgent
            transition-all duration-[100ms]
            focus-visible:opacity-100 focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-neon/60"
        >
          <Trash2 size={13} aria-hidden="true" />
        </button>
      </div>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title"
        aria-label="Note title"
        className="w-full bg-transparent text-sm font-semibold text-ink-bright
          placeholder:text-ink-ghost border-none outline-none
          focus:text-ink-bright font-display"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start writing…"
        aria-label="Note content"
        rows={4}
        className="w-full bg-transparent text-xs text-ink-base leading-relaxed
          placeholder:text-ink-ghost border-none outline-none resize-none
          focus:text-ink-base"
      />

      <p className="text-2xs text-ink-ghost">
        {new Date(note.updatedAt).toLocaleDateString("en-US", {
          month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
        })}
      </p>
    </motion.div>
  );
}
