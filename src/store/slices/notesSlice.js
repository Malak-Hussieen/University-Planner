import { generateId } from "@/lib/idUtils";

export const createNotesSlice = (set) => ({
  notes: { ids: [], entities: {} },

  addNote: (data = {}) => {
    const id = generateId();
    const now = new Date().toISOString();
    const note = { id, title: "Untitled Note", content: "", courseId: null, color: "#1A1D27", isPinned: false, createdAt: now, updatedAt: now, ...data };
    set((s) => ({ notes: { ids: [id, ...s.notes.ids], entities: { ...s.notes.entities, [id]: note } } }));
    return id;
  },

  updateNote: (id, updates) => set((s) => {
    if (!s.notes.entities[id]) return s;
    return { notes: { ...s.notes, entities: { ...s.notes.entities, [id]: { ...s.notes.entities[id], ...updates, updatedAt: new Date().toISOString() } } } };
  }),

  deleteNote: (id) => set((s) => {
    const { [id]: _, ...rest } = s.notes.entities;
    return { notes: { ids: s.notes.ids.filter((n) => n !== id), entities: rest } };
  }),

  toggleNotePin: (id) => set((s) => {
    if (!s.notes.entities[id]) return s;
    return { notes: { ...s.notes, entities: { ...s.notes.entities, [id]: { ...s.notes.entities[id], isPinned: !s.notes.entities[id].isPinned, updatedAt: new Date().toISOString() } } } };
  }),
});
