import { isToday, isTomorrow, isPast, format, differenceInCalendarDays } from "date-fns";

/** "2d 4h 12m" or "45m 3s" countdown from a future ISO string */
export const formatCountdown = (isoString, nowMs) => {
  const totalSecs = Math.max(0, Math.floor((new Date(isoString).getTime() - nowMs) / 1000));
  if (totalSecs === 0) return "Now";
  const d = Math.floor(totalSecs / 86400);
  const h = Math.floor((totalSecs % 86400) / 3600);
  const m = Math.floor((totalSecs % 3600) / 60);
  const s = totalSecs % 60;
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
};

/** "Today" | "Tomorrow" | "In 3 days" | "2d overdue" | "Jan 15" */
export const formatDueLabel = (isoString) => {
  const date = new Date(isoString);
  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";
  const diff = differenceInCalendarDays(date, new Date());
  if (diff > 0 && diff <= 7) return `In ${diff} days`;
  if (diff < 0) return `${Math.abs(diff)}d overdue`;
  return format(date, "MMM d");
};

/** "Mon, Jan 15 · 2:30 PM" */
export const formatExamDate = (isoString) =>
  format(new Date(isoString), "EEE, MMM d · h:mm a");

export const isOverdue = (isoString) => {
  const date = new Date(isoString);
  return isPast(date) && !isToday(date);
};

export { isToday, isPast };
