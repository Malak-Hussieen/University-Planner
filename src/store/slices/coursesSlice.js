import { generateId } from "@/lib/idUtils";

const t = new Date().toISOString();

const SEED = {
  "course-1": { id: "course-1", name: "Data Structures & Algorithms", code: "CS-301", color: "#6366f1", instructor: "Dr. Chen", credits: 4, createdAt: t, updatedAt: t },
  "course-2": { id: "course-2", name: "Linear Algebra", code: "MATH-201", color: "#0ea5e9", instructor: "Prof. Rivera", credits: 3, createdAt: t, updatedAt: t },
  "course-3": { id: "course-3", name: "Technical Writing", code: "ENG-102", color: "#f43f5e", instructor: "Dr. Brooks", credits: 3, createdAt: t, updatedAt: t },
};

export const createCoursesSlice = (set) => ({
  courses: { ids: Object.keys(SEED), entities: SEED },

  addCourse: (data) => {
    const id = generateId();
    const now = new Date().toISOString();
    const course = { id, name: "", code: "", color: "#6366f1", instructor: "", credits: 3, createdAt: now, updatedAt: now, ...data };
    set((s) => ({ courses: { ids: [...s.courses.ids, id], entities: { ...s.courses.entities, [id]: course } } }));
    return id;
  },

  updateCourse: (id, updates) => set((s) => {
    if (!s.courses.entities[id]) return s;
    return { courses: { ...s.courses, entities: { ...s.courses.entities, [id]: { ...s.courses.entities[id], ...updates, updatedAt: new Date().toISOString() } } } };
  }),

  deleteCourse: (id) => set((s) => {
    const { [id]: _, ...rest } = s.courses.entities;
    return {
      courses: { ids: s.courses.ids.filter((c) => c !== id), entities: rest },
      // Cascade: orphan assignments that belonged to this course
      assignments: {
        ...s.assignments,
        entities: Object.fromEntries(
          Object.entries(s.assignments.entities).map(([aid, a]) =>
            [aid, a.courseId === id ? { ...a, courseId: null } : a]
          )
        ),
      },
    };
  }),
});
