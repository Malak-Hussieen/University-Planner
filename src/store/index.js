import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createCoursesSlice } from "./slices/coursesSlice";
import { createAssignmentsSlice } from "./slices/assignmentsSlice";
import { createExamsSlice } from "./slices/examsSlice";
import { createNotesSlice } from "./slices/notesSlice";

const createUISlice = (set) => ({
  ui: { assignmentView: "board", isHydrated: false },
  setAssignmentView: (v) => set((s) => ({ ui: { ...s.ui, assignmentView: v } })),
  setHydrated: () => set((s) => ({ ui: { ...s.ui, isHydrated: true } })),
});

const safeStorage = {
  getItem: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  setItem: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { console.error("[Store] Persist failed:", e); } },
  removeItem: (k) => { try { localStorage.removeItem(k); } catch { /* silent */ } },
};

export const useStore = create(
  persist(
    (...args) => ({
      ...createCoursesSlice(...args),
      ...createAssignmentsSlice(...args),
      ...createExamsSlice(...args),
      ...createNotesSlice(...args),
      ...createUISlice(...args),
    }),
    {
      name: "university-planner-v1",
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({
        courses: s.courses,
        assignments: s.assignments,
        exams: s.exams,
        notes: s.notes,
        ui: { assignmentView: s.ui.assignmentView },
      }),
      onRehydrateStorage: () => (state, err) => {
        if (err) console.error("[Store] Rehydration failed:", err);
        if (state) state.setHydrated();
      },
      version: 1,
    }
  )
);

// Scoped hooks — always prefer these over raw useStore() to limit re-renders
export const useCourses = () => useStore((s) => s.courses);
export const useAssignments = () => useStore((s) => s.assignments);
export const useExams = () => useStore((s) => s.exams);
export const useNotes = () => useStore((s) => s.notes);
export const useUI = () => useStore((s) => s.ui);
