import React, { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useStore, useCourses } from "@/store";
import { PRIORITY_LABELS, PRIORITY_ORDER } from "@/constants/priorities";
import { STATUS_LABELS, STATUS_ORDER } from "@/constants/statuses";

const EMPTY = {
  title: "", description: "", courseId: "",
  status: "TODO", priority: "MEDIUM",
  dueDate: new Date().toISOString().slice(0, 16),
};

function Field({ label, children, htmlFor }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="label-eyebrow">{label}</label>
      {children}
    </div>
  );
}

const inputCls = `
  w-full bg-void border border-edge text-ink-base text-sm
  rounded-chip px-3 py-2
  placeholder:text-ink-ghost
  hover:border-neon/40 focus:outline-none focus:border-neon/60
  transition-colors duration-[100ms]
`;

export default function AssignmentModal({ open, onClose, existing = null }) {
  const addAssignment = useStore((s) => s.addAssignment);
  const updateAssignment = useStore((s) => s.updateAssignment);
  const courses = useCourses();
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (existing) {
      setForm({
        title: existing.title,
        description: existing.description,
        courseId: existing.courseId ?? "",
        status: existing.status,
        priority: existing.priority,
        dueDate: existing.dueDate
          ? new Date(existing.dueDate).toISOString().slice(0, 16)
          : EMPTY.dueDate,
      });
    } else {
      setForm(EMPTY);
    }
  }, [existing, open]);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    const payload = {
      ...form,
      courseId: form.courseId || null,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
    };
    if (existing) {
      updateAssignment(existing.id, payload);
    } else {
      addAssignment(payload);
    }
    onClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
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
                className="
                  fixed z-[70] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                  w-full max-w-md card-elevated p-6 flex flex-col gap-5
                  focus:outline-none
                "
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-base font-semibold text-ink-bright">
                    {existing ? "Edit Assignment" : "New Assignment"}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      aria-label="Close modal"
                      className="p-1.5 rounded-chip text-ink-muted hover:text-ink-bright hover:bg-hover
                        transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="flex flex-col gap-4">
                  <Field label="Title *" htmlFor="a-title">
                    <input id="a-title" className={inputCls} placeholder="Assignment title"
                      value={form.title} onChange={set("title")} autoFocus />
                  </Field>
                  <Field label="Description" htmlFor="a-desc">
                    <textarea id="a-desc" className={`${inputCls} resize-none`} rows={3}
                      placeholder="Optional details…"
                      value={form.description} onChange={set("description")} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Course" htmlFor="a-course">
                      <select id="a-course" className={inputCls} value={form.courseId} onChange={set("courseId")}>
                        <option value="">No course</option>
                        {courses.ids.map((id) => (
                          <option key={id} value={id}>{courses.entities[id].code}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Due Date" htmlFor="a-due">
                      <input id="a-due" type="datetime-local" className={inputCls}
                        value={form.dueDate} onChange={set("dueDate")} />
                    </Field>
                    <Field label="Priority" htmlFor="a-priority">
                      <select id="a-priority" className={inputCls} value={form.priority} onChange={set("priority")}>
                        {PRIORITY_ORDER.map((p) => (
                          <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Status" htmlFor="a-status">
                      <select id="a-status" className={inputCls} value={form.status} onChange={set("status")}>
                        {STATUS_ORDER.map((s) => (
                          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <Dialog.Close asChild>
                    <button className="px-4 py-2 rounded-chip text-sm text-ink-muted hover:text-ink-bright
                      hover:bg-hover border border-edge transition-colors
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60">
                      Cancel
                    </button>
                  </Dialog.Close>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.title.trim()}
                    className="px-4 py-2 rounded-chip text-sm font-semibold
                      bg-neon text-void hover:bg-neon-soft
                      disabled:opacity-40 disabled:cursor-not-allowed
                      transition-colors shadow-neon-sm
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
                  >
                    {existing ? "Save changes" : "Add assignment"}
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
