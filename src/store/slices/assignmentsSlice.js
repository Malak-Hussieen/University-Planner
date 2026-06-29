import { generateId } from "@/lib/idUtils";

const d = (days) => new Date(Date.now() + 86_400_000 * days).toISOString();
const t = new Date().toISOString();

const SEED = {
  "assign-1": { id: "assign-1", title: "Implement Binary Search Tree", description: "BST with insert, delete, and traverse operations", courseId: "course-1", status: "IN_PROGRESS", priority: "HIGH", dueDate: d(5), order: 0, completedAt: null, createdAt: t, updatedAt: t },
  "assign-2": { id: "assign-2", title: "Problem Set 4 — Eigenvalues", description: "Problem set covering eigenvalues and eigenvectors", courseId: "course-2", status: "TODO", priority: "MEDIUM", dueDate: d(10), order: 1, completedAt: null, createdAt: t, updatedAt: t },
  "assign-3": { id: "assign-3", title: "Quiz 2 Review Notes", description: "Summarize chapters 4–6 for quiz prep", courseId: "course-1", status: "TODO", priority: "LOW", dueDate: d(2), order: 2, completedAt: null, createdAt: t, updatedAt: t },
  "assign-4": { id: "assign-4", title: "Research Paper Outline", description: "1-page outline with thesis and sources", courseId: "course-3", status: "DONE", priority: "URGENT", dueDate: d(-1), order: 0, completedAt: t, createdAt: t, updatedAt: t },
};

export const createAssignmentsSlice = (set, get) => ({
  assignments: { ids: Object.keys(SEED), entities: SEED },

  addAssignment: (data) => {
    const id = generateId();
    const now = new Date().toISOString();
    const a = { id, title: "", description: "", courseId: null, status: "TODO", priority: "MEDIUM", dueDate: null, order: 0, completedAt: null, createdAt: now, updatedAt: now, ...data };
    set((s) => ({ assignments: { ids: [...s.assignments.ids, id], entities: { ...s.assignments.entities, [id]: a } } }));
    return id;
  },

  updateAssignment: (id, updates) => set((s) => {
    if (!s.assignments.entities[id]) return s;
    const prev = s.assignments.entities[id];
    const completing = updates.status === "DONE" && prev.status !== "DONE";
    const uncompleting = updates.status && updates.status !== "DONE" && prev.status === "DONE";
    return {
      assignments: {
        ...s.assignments,
        entities: {
          ...s.assignments.entities,
          [id]: {
            ...prev,
            ...updates,
            completedAt: completing ? new Date().toISOString() : uncompleting ? null : prev.completedAt,
            updatedAt: new Date().toISOString(),
          },
        },
      },
    };
  }),

  deleteAssignment: (id) => set((s) => {
    const { [id]: _, ...rest } = s.assignments.entities;
    return { assignments: { ids: s.assignments.ids.filter((a) => a !== id), entities: rest } };
  }),

  moveAssignment: (id, newStatus, newOrder) => set((s) => {
    if (!s.assignments.entities[id]) return s;
    return {
      assignments: {
        ...s.assignments,
        entities: { ...s.assignments.entities, [id]: { ...s.assignments.entities[id], status: newStatus, order: newOrder, updatedAt: new Date().toISOString() } },
      },
    };
  }),

  /** HTML5 DnD — reorder within or across columns, reindexing all affected tasks */
  reorderAssignment: (dragId, destStatus, destIndex) => set((s) => {
    const dragged = s.assignments.entities[dragId];
    if (!dragged) return s;

    const statuses = ["TODO", "IN_PROGRESS", "DONE"];
    const columns = {};
    for (const status of statuses) {
      columns[status] = s.assignments.ids
        .map((id) => s.assignments.entities[id])
        .filter((a) => a.status === status && a.id !== dragId)
        .sort((a, b) => a.order - b.order);
    }

    const moving = { ...dragged, status: destStatus };
    const dest = columns[destStatus];
    dest.splice(Math.min(destIndex, dest.length), 0, moving);

    const newEntities = { ...s.assignments.entities };
    const now = new Date().toISOString();

    for (const status of statuses) {
      columns[status].forEach((a, i) => {
        const prev = newEntities[a.id];
        const completing = status === "DONE" && prev.status !== "DONE";
        const uncompleting = status !== "DONE" && prev.status === "DONE";
        newEntities[a.id] = {
          ...prev,
          status,
          order: i,
          updatedAt: now,
          completedAt: completing ? now : uncompleting ? null : prev.completedAt,
        };
      });
    }

    return { assignments: { ...s.assignments, entities: newEntities } };
  }),
});
