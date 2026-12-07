import dayjs from "dayjs";
export const STATUS_ORDER = ["PENDING", "IN_PROGRESS", "COMPLETED"];

export const STATUS_CONFIG = {
  PENDING: { label: "Pending", classes: "bg-gray-100 text-gray-600" },
  IN_PROGRESS: { label: "In progress", classes: "bg-blue-100 text-blue-700" },
  COMPLETED: { label: "Completed", classes: "bg-green-100 text-green-700" }
}

export function isOverdue(task) {
  if (task.status === "COMPLETED" || !task.dueDate) return false;
  return dayjs(task.dueDate).isBefore(dayjs(), "day");
}

export function isDueToday(task) {
  if (task.status === "COMPLETED" || !task.dueDate) return false;
  return dayjs(task.dueDate).isSame(dayjs(), "day");
}

export const FILTERS = [
  { key: "ALL", label: "All Tasks", test: () => true },
  { key: "IN_PROGRESS", label: "In Progress", test: (t) => t.status === "IN_PROGRESS" },
  { key: "PENDING", label: "Pending", test: (t) => t.status === "PENDING" },
  { key: "DONE", label: "Done", test: (t) => t.status === "COMPLETED" },
];

export const VIEWS = [
  { key: "ALL", label: "All Tasks", test: () => true },
  { key: "OVERDUE", label: "Overdue", test: isOverdue },
  {
    key: "TODAY",
    label: "Today",
    test: (t) => Boolean(t.dueDate) && dayjs(t.dueDate).isSame(dayjs(), "day"),
  },
  { key: "IMPORTANT", label: "Important", test: (t) => t.priority === "HIGH" },
  {
    key: "UPCOMING",
    label: "Upcoming",
    test: (t) => Boolean(t.dueDate) && dayjs(t.dueDate).isAfter(dayjs(), "day"),
  },
];