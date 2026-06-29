import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useNotes, useUI, useStore } from "@/store";
import NoteCard from "./NoteCard";
import { CardSkeleton } from "@/components/skeleton/Skeleton";

export default function NotesPage() {
  const notes = useNotes();
  const { isHydrated } = useUI();
  const addNote = useStore((s) => s.addNote);

  const sorted = useMemo(() => {
    return notes.ids
      .map((id) => notes.entities[id])
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });
  }, [notes]);

  const pinned = sorted.filter((n) => n.isPinned);
  const unpinned = sorted.filter((n) => !n.isPinned);

  if (!isHydrated) {
    return (
      <div className="page-container py-8 columns-1 sm:columns-2 lg:columns-3 gap-4">
        {[0, 1, 2, 3].map((i) => <CardSkeleton key={i} lines={4} />)}
      </div>
    );
  }

  return (
    <div className="page-container py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-eyebrow mb-0.5">Scratchpad</p>
          <h1 className="font-display text-xl font-semibold text-ink-bright">
            Notes
          </h1>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => addNote()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-chip
            bg-neon text-void text-xs font-semibold shadow-neon-sm
            hover:bg-neon-soft transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
        >
          <Plus size={13} aria-hidden="true" />
          New note
        </motion.button>
      </div>

      {notes.ids.length === 0 && (
        <div className="text-center py-20 flex flex-col items-center gap-3">
          <p className="text-ink-muted text-sm">No notes yet.</p>
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => addNote()}
            className="text-xs text-neon-soft underline underline-offset-2
              focus-visible:outline-none"
          >
            Create your first note
          </motion.button>
        </div>
      )}

      {pinned.length > 0 && (
        <section aria-label="Pinned notes">
          <h2 className="label-eyebrow mb-3">Pinned</h2>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            <AnimatePresence mode="popLayout">
              {pinned.map((note, i) => (
                <NoteCard key={note.id} note={note} delay={i * 0.04} />
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

      {unpinned.length > 0 && (
        <section aria-label="All notes">
          {pinned.length > 0 && <h2 className="label-eyebrow mb-3">All notes</h2>}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            <AnimatePresence mode="popLayout">
              {unpinned.map((note, i) => (
                <NoteCard key={note.id} note={note} delay={i * 0.04} />
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}
    </div>
  );
}
