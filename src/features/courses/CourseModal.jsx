import React, { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "@/store";

const ACCENT_COLORS = [
  "#6366f1", "#8b5cf6", "#ec4899", "#f43f5e",
  "#f59e0b", "#10b981", "#0ea5e9", "#64748b",
];

const EMPTY = { name: "", code: "", instructor: "", credits: 3, color: "#6366f1" };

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

export default function CourseModal({ open, onClose }) {
  const addCourse = useStore((s) => s.addCourse);
  const [form, setForm] = useState(EMPTY);

  useEffect(() => { if (open) setForm(EMPTY); }, [open]);

  const set = (field) => (e) =>
    setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    addCourse({ ...form, credits: Number(form.credits) });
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
                    New Course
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
                  <Field label="Course name *" htmlFor="c-name">
                    <input id="c-name" className={inputCls} autoFocus
                      placeholder="e.g. Data Structures & Algorithms"
                      value={form.name} onChange={set("name")} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Course code" htmlFor="c-code">
                      <input id="c-code" className={inputCls} placeholder="CS-301"
                        value={form.code} onChange={set("code")} />
                    </Field>
                    <Field label="Credits" htmlFor="c-credits">
                      <input id="c-credits" type="number" min={1} max={6}
                        className={inputCls} value={form.credits} onChange={set("credits")} />
                    </Field>
                  </div>
                  <Field label="Instructor" htmlFor="c-instructor">
                    <input id="c-instructor" className={inputCls} placeholder="Dr. Jane Smith"
                      value={form.instructor} onChange={set("instructor")} />
                  </Field>
                  <div className="flex flex-col gap-1.5">
                    <span className="label-eyebrow">Accent color</span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {ACCENT_COLORS.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, color }))}
                          aria-label={`Select color ${color}`}
                          aria-pressed={form.color === color}
                          className="w-7 h-7 rounded-pill transition-all duration-[100ms]
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
                          style={{
                            backgroundColor: color,
                            transform: form.color === color ? "scale(1.25)" : "scale(1)",
                            boxShadow: form.color === color ? `0 0 10px ${color}90` : "none",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <Dialog.Close asChild>
                    <button className="px-4 py-2 rounded-chip text-sm text-ink-muted
                      hover:text-ink-bright hover:bg-hover border border-edge
                      transition-colors focus-visible:outline-none
                      focus-visible:ring-2 focus-visible:ring-neon/60">
                      Cancel
                    </button>
                  </Dialog.Close>
                  <button onClick={handleSubmit} disabled={!form.name.trim()}
                    className="px-4 py-2 rounded-chip text-sm font-semibold bg-neon text-void
                      hover:bg-neon-soft shadow-neon-sm disabled:opacity-40
                      disabled:cursor-not-allowed transition-colors
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60">
                    Add course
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
