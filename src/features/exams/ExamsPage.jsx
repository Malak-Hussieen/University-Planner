import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useExams, useUI } from "@/store";
import ExamCard from "./ExamCard";
import ExamModal from "./ExamModal";
import { StatSkeleton } from "@/components/skeleton/Skeleton";

export default function ExamsPage() {
  const exams = useExams();
  const { isHydrated } = useUI();
  const [modalOpen, setModalOpen] = useState(false);

  const sorted = useMemo(() => {
    return exams.ids
      .map((id) => exams.entities[id])
      .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
  }, [exams]);

  const upcoming = sorted.filter((e) => new Date(e.startsAt).getTime() > Date.now());
  const past = sorted.filter((e) => new Date(e.startsAt).getTime() <= Date.now());

  if (!isHydrated) {
    return (
      <div className="page-container py-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => <StatSkeleton key={i} />)}
      </div>
    );
  }

  return (
    <div className="page-container py-8 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-eyebrow mb-0.5">Schedule</p>
          <h1 className="font-display text-xl font-semibold text-ink-bright">
            Exams &amp; Quizzes
          </h1>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-chip
            bg-neon text-void text-xs font-semibold shadow-neon-sm
            hover:bg-neon-soft transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
        >
          <Plus size={13} aria-hidden="true" />
          Add exam
        </motion.button>
      </div>

      {upcoming.length > 0 && (
        <section aria-label="Upcoming exams">
          <h2 className="label-eyebrow mb-3">Upcoming ({upcoming.length})</h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {upcoming.map((exam, i) => (
                <ExamCard key={exam.id} exam={exam} delay={i * 0.05} />
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section aria-label="Past exams">
          <h2 className="label-eyebrow mb-3">Past</h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {past.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

      {exams.ids.length === 0 && (
        <p className="text-sm text-ink-muted text-center py-16">
          No exams yet — add one to start tracking.
        </p>
      )}

      <ExamModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
