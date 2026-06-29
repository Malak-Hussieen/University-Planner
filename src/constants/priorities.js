export const PRIORITY = Object.freeze({
  LOW: "LOW", MEDIUM: "MEDIUM", HIGH: "HIGH", URGENT: "URGENT",
});

export const PRIORITY_LABELS = {
  LOW: "Low", MEDIUM: "Medium", HIGH: "High", URGENT: "Urgent",
};

export const PRIORITY_COLORS = {
  LOW: "bg-priority-low/10 text-priority-low border-priority-low/20",
  MEDIUM: "bg-priority-medium/10 text-priority-medium border-priority-medium/20",
  HIGH: "bg-priority-high/10 text-priority-high border-priority-high/20",
  URGENT: "bg-priority-urgent/10 text-priority-urgent border-priority-urgent/20",
};

export const PRIORITY_ORDER = ["LOW", "MEDIUM", "HIGH", "URGENT"];
