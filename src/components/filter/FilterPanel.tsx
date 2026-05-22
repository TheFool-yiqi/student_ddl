import { QUICK_FILTERS, TASK_STATUSES, TASK_TYPES } from "../../data/constants";
import type { TaskFilter } from "../../types/task";

interface FilterPanelProps {
  value: TaskFilter;
  courses: string[];
  onChange: (filter: TaskFilter) => void;
}

export function FilterPanel({ value, courses, onChange }: FilterPanelProps) {
  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          快捷筛选
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_FILTERS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onChange({ ...value, quick: q })}
              className={`rounded-full px-3 py-1 text-sm ${
                value.quick === q
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs text-slate-600">
          课程
          <select
            value={value.course}
            onChange={(e) => onChange({ ...value, course: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          >
            <option value="全部">全部</option>
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs text-slate-600">
          类型
          <select
            value={value.type}
            onChange={(e) =>
              onChange({
                ...value,
                type: e.target.value as TaskFilter["type"],
              })
            }
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          >
            <option value="全部">全部</option>
            {TASK_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs text-slate-600">
          状态
          <select
            value={value.status}
            onChange={(e) =>
              onChange({
                ...value,
                status: e.target.value as TaskFilter["status"],
              })
            }
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          >
            <option value="全部">全部</option>
            {TASK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
