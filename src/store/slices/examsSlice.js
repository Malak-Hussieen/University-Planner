import { generateId } from "@/lib/idUtils";

const d = (days) => new Date(Date.now() + 86_400_000 * days).toISOString();
const t = new Date().toISOString();

const SEED = {
  "exam-1": { id: "exam-1", title: "Midterm Examination", courseId: "course-1", location: "Hall B-204", startsAt: d(14), durationMinutes: 120, notes: "", createdAt: t, updatedAt: t },
  "exam-2": { id: "exam-2", title: "Quiz 3", courseId: "course-2", location: "Online", startsAt: d(7), durationMinutes: 45, notes: "", createdAt: t, updatedAt: t },
};

export const createExamsSlice = (set) => ({
  exams: { ids: Object.keys(SEED), entities: SEED },

  addExam: (data) => {
    const id = generateId();
    const now = new Date().toISOString();
    const exam = { id, title: "", courseId: null, location: "", startsAt: new Date().toISOString(), durationMinutes: 60, notes: "", createdAt: now, updatedAt: now, ...data };
    set((s) => ({ exams: { ids: [...s.exams.ids, id], entities: { ...s.exams.entities, [id]: exam } } }));
    return id;
  },

  updateExam: (id, updates) => set((s) => {
    if (!s.exams.entities[id]) return s;
    return { exams: { ...s.exams, entities: { ...s.exams.entities, [id]: { ...s.exams.entities[id], ...updates, updatedAt: new Date().toISOString() } } } };
  }),

  deleteExam: (id) => set((s) => {
    const { [id]: _, ...rest } = s.exams.entities;
    return { exams: { ids: s.exams.ids.filter((e) => e !== id), entities: rest } };
  }),
});
