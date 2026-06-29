import React, { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useStore, useCourses } from "@/store";

const EMPTY = {
  title: "", courseId: "", location: "",
  startsAt: new Date().toISOString().slice(0, 16),
  durationMinutes: 90, notes: "",
};

const inputCls = `
  w-full bg-void border border-edge text-ink-base text-sm
  rounded-chip px-3 py-2 placeholder:text-ink-ghost
  hover:border-neon/40 focus:outline-none focus:border-neon/60
  transition-colors duration-[100ms]
`;

function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="label-eyebrow">{label}</label>
      {children}
    </div>
  );
}

export default function ExamModal({ open, onClose }) {
  const addExam = useStore((s) => s.addExam);
  const courses = useCourses();
  const [form, setForm] = useState(EMPTY);

  useEffect(() => { if (open) setForm(EMPTY); }, [open]);

  const set = (field) => (e) =>
    setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    addExam({
      ...form,
      courseId: form.courseId || null,
      startsAt: new Date(form.startsAt).toISOString(),
      durationMinutes: Number(form.durationMinutes),
    });
    onClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[4px]"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="fixed z-[70] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                  w-full max-w-md card-elevated p-6 flex flex-col gap-5 focus:outline-none"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-base font-semibold text-ink-bright">
                    New Exam
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button aria-label="Close"
                      className="p-1.5 rounded-chip text-ink-muted hover:text-ink-bright
                        hover:bg-hover transition-colors focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-neon/60">
                      <X size={15} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="flex flex-col gap-4">
                  <Field label="Exam title *" htmlFor="e-title">
                    <input id="e-title" className={inputCls} placeholder="e.g. Midterm Examination"
                      value={form.title} onChange={set("title")} autoFocus />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Course" htmlFor="e-course">
                      <select id="e-course" className={inputCls} value={form.courseId} onChange={set("courseId")}>
                        <option value="">No course</option>
                        {courses.ids.map((id) => (
                          <option key={id} value={id}>{courses.entities[id].code}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Duration (min)" htmlFor="e-dur">
                      <input id="e-dur" type="number" min={15} max={360} step={15}
                        className={inputCls} value={form.durationMinutes} onChange={set("durationMinutes")} />
                    </Field>
                  </div>
                  <Field label="Date & Time *" htmlFor="e-date">
                    <input id="e-date" type="datetime-local" className={inputCls}
                      value={form.startsAt} onChange={set("startsAt")} />
                  </Field>
                  <Field label="Location" htmlFor="e-loc">
                    <input id="e-loc" className={inputCls} placeholder="Room, building, or Zoom link"
                      value={form.location} onChange={set("location")} />
                  </Field>
                  <Field label="Notes" htmlFor="e-notes">
                    <textarea id="e-notes" className={`${inputCls} resize-none`} rows={2}
                      placeholder="Topics covered, materials allowed…"
                      value={form.notes} onChange={set("notes")} />
                  </Field>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <Dialog.Close asChild>
                    <button className="px-4 py-2 rounded-chip text-sm text-ink-muted hover:text-ink-bright
                      hover:bg-hover border border-edge transition-colors
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60">
                      Cancel
                    </button>
                  </Dialog.Close>
                  <button onClick={handleSubmit} disabled={!form.title.trim()}
                    className="px-4 py-2 rounded-chip text-sm font-semibold bg-neon text-void
                      hover:bg-neon-soft shadow-neon-sm disabled:opacity-40
                      disabled:cursor-not-allowed transition-colors
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60">
                    Add exam
                  </button>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
