import { isToday, isPast } from "date-fns";

export const selectDueToday = (assignments) =>
  assignments.ids.map((id) => assignments.entities[id])
    .filter((a) => a.dueDate && isToday(new Date(a.dueDate)));

export const selectOverdue = (assignments) =>
  assignments.ids.map((id) => assignments.entities[id])
    .filter((a) => a.status !== "DONE" && a.dueDate && isPast(new Date(a.dueDate)) && !isToday(new Date(a.dueDate)));

export const selectGlobalProgress = (assignments) => {
  const total = assignments.ids.length;
  if (!total) return 0;
  const done = assignments.ids.filter((id) => assignments.entities[id].status === "DONE").length;
  return Math.round((done / total) * 100);
};

export const selectProgressByCourse = (assignments) => {
  const map = {};
  assignments.ids.forEach((id) => {
    const a = assignments.entities[id];
    if (!a.courseId) return;
    if (!map[a.courseId]) map[a.courseId] = { total: 0, done: 0 };
    map[a.courseId].total++;
    if (a.status === "DONE") map[a.courseId].done++;
  });
  return Object.fromEntries(
    Object.entries(map).map(([cid, { total, done }]) => [cid, Math.round((done / total) * 100)])
  );
};

export const selectFiltered = (assignments, { query = "", priority, courseId, status } = {}) => {
  const q = query.toLowerCase();
  return assignments.ids.map((id) => assignments.entities[id])
    .filter((a) => {
      if (q && !a.title.toLowerCase().includes(q) && !a.description.toLowerCase().includes(q)) return false;
      if (priority && a.priority !== priority) return false;
      if (courseId && a.courseId !== courseId) return false;
      if (status && a.status !== status) return false;
      return true;
    })
    .sort((a, b) => a.order - b.order);
};

export const selectByStatus = (assignments, status) =>
  assignments.ids.map((id) => assignments.entities[id])
    .filter((a) => a.status === status)
    .sort((a, b) => a.order - b.order);
