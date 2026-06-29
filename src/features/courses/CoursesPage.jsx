import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useCourses, useUI } from "@/store";
import CourseCard from "./CourseCard";
import CourseModal from "./CourseModal";
import { CardSkeleton } from "@/components/skeleton/Skeleton";

export default function CoursesPage() {
  const courses = useCourses();
  const { isHydrated } = useUI();
  const [modalOpen, setModalOpen] = useState(false);

  if (!isHydrated) {
    return (
      <div className="page-container py-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => <CardSkeleton key={i} lines={3} />)}
      </div>
    );
  }

  return (
    <div className="page-container py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-eyebrow mb-0.5">This Semester</p>
          <h1 className="font-display text-xl font-semibold text-ink-bright">
            {courses.ids.length} Course{courses.ids.length !== 1 ? "s" : ""}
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
          Add course
        </motion.button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {courses.ids.map((id, i) => (
            <CourseCard
              key={id}
              course={courses.entities[id]}
              delay={i * 0.05}
            />
          ))}
        </AnimatePresence>
      </div>

      {courses.ids.length === 0 && (
        <p className="text-sm text-ink-muted text-center py-16">
          No courses yet — add your first one.
        </p>
      )}

      <CourseModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
