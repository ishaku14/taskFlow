import { ListChecks, Sun, CalendarDays, AlertTriangle, Star  } from "lucide-react";
import { logout } from "../../api/logout";
import { VIEWS } from "../../utils/taskStatus"; 

const VIEW_ICONS = {
  ALL: ListChecks,
  OVERDUE: AlertTriangle,
  TODAY: Sun,
  UPCOMING: CalendarDays,
  IMPORTANT: Star,
};
 
 
export default function Sidebar({ isOpen, onClose, onViewChange, activeView, tasks }) {

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside className={`w-56 shrink-0 border-r border-slate-100 bg-white flex flex-col justify-between fixed top-16 bottom-0 left-0 z-40 -translate-x-full transition-transform lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="px-4 py-6 overflow-y-auto">
          {/* Tasks section */}
          <p className="text-xs font-semibold text-slate-400 tracking-wide px-2 mb-2">
            TASKS
          </p>
          <nav className="space-y-1">
            {VIEWS.map(({ key, label, test }) => {
              const Icon = VIEW_ICONS[key];
              const active = key === activeView;
              const count = tasks.filter(test).length;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onViewChange(key);
                    onClose();
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`w-full flex cursor-pointer items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {label}
                  </span>
                  <span
                    className={`text-xs font-semibold px-1.5 rounded ${
                      active ? "bg-white/20" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Projects section */}
          {/* <div className="flex items-center justify-between px-2 mt-8 mb-2">
            <p className="text-xs font-semibold text-slate-400 tracking-wide">
              PROJECTS
            </p>
            <button
              type="button"
              className="text-slate-400 hover:text-slate-600"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <nav className="space-y-1">
            {projects.map(({ label, color }) => (
              <button
                key={label}
                type="button"
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <span className={`w-2 h-2 rounded-full ${color}`} />
                {label}
              </button>
            ))}
          </nav> */}
        </div>

        {/* Workspace footer */}
        <div className="border-t border-slate-100 px-4 py-4 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-800 text-white text-xs font-semibold flex items-center justify-center">
            LO
          </div>
          <button type="button" className="leading-tight cursor-pointer text-[0.8rem] text-slate-600 font-medium hover:text-red-700 transition-colors" onClick={logout}>
           Logout
          </button>
        </div>
      </aside>
    </>
  );
}
