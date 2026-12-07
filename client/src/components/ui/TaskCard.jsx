import dayjs from "dayjs";
import StatusBadge from "./StatusBadge";
import { isOverdue } from "../../utils/taskStatus";

const PRIORITY_STYLES = {
  LOW: { dot: "bg-gray-400", text: "text-gray-600" },
  MEDIUM: { dot: "bg-amber-500", text: "text-amber-700" },
  HIGH: { dot: "bg-red-600", text: "text-red-700" },
};

export default function TaskCard({ task, onStatusChange }) {
  const done = task.status === "COMPLETED";
  const overdue = isOverdue(task);
  const priority = PRIORITY_STYLES[task.priority] ?? PRIORITY_STYLES.LOW;

  function toggleDone() {
    onStatusChange(task.id, done ? "PENDING" : "COMPLETED");
  }

  return (
    <section
      className={`bg-white rounded-lg p-4 flex gap-4 transition-opacity ${
        done ? "opacity-60" : ""
      }`}
    >
      <div>
        <label className="cursor-pointer select-none">
          <input
            type="checkbox"
            onChange={toggleDone}
            checked={done}
            className="peer sr-only"
          />
          <span className="w-5 h-5 border border-gray-300 rounded-full flex items-center justify-center peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-colors duration-200 [&>svg]:hidden peer-checked:[&>svg]:block peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
        </label>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2 text-[0.6rem] font-bold">
          {/* <div className="bg-orange-200 px-2 rounded-lg py-1">
            Engineering Sprint
          </div> */}
          <StatusBadge
            status={task.status}
            onChange={(s) => onStatusChange(task.id, s)}
          />
          {overdue && (
            <div className="bg-red-200 text-red-800 px-2 rounded-lg py-1">
              Overdue
            </div>
          )}
          <span className={`flex items-center gap-1 ${priority.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${priority.dot}`} />
            {task.priority}
          </span>
        </div>

        <p
          className={`text-[0.9rem] font-bold text-gray-900 ${
            done ? "line-through" : ""
          }`}
        >
          {task.title}
        </p>
        <p
          className={`text-[0.8rem] text-gray-600 ${
            done ? "line-through" : ""
          }`}
        >
          {task.description}
        </p>
      </div>

      <div className="flex shrink-0 items-center">
        {task.dueDate && (
          <p
            className={`text-[0.7rem] font-bold whitespace-nowrap ${
              overdue ? "text-red-700" : "text-gray-500"
            }`}
          >
            {dayjs(task.dueDate).format("MMM D, YYYY")}
          </p>
        )}
      </div>
    </section>
  );
}