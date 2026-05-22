import type { RiskLevel, Task, TaskStatus } from "../../types/task";
import { TASK_STATUSES } from "../../data/constants";
import { RiskBadge } from "./RiskBadge";

interface TaskCardProps {
  task: Task;
  risk: RiskLevel;
  selected?: boolean;
  onSelect?: (taskId: string) => void;
  onComplete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onProgressChange: (taskId: string, progress: number) => void;
  showControls?: boolean;
}

export function TaskCard({
  task,
  risk,
  selected,
  onSelect,
  onComplete,
  onStatusChange,
  onProgressChange,
  showControls = true,
}: TaskCardProps) {
  return (
    <article
      className={`rounded-xl border bg-white p-4 shadow-sm transition ${
        selected ? "border-slate-900 ring-1 ring-slate-900" : "border-slate-200"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <button
          type="button"
          className="text-left font-medium text-slate-900 hover:underline"
          onClick={() => onSelect?.(task.id)}
        >
          {task.title}
        </button>
        <RiskBadge risk={risk} />
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {task.course} · {task.type} · 截止 {task.dueDate} · 约 {task.estimateHours}h
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-800 transition-all"
          style={{ width: `${task.progress}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        {task.status} · 进度 {task.progress}%
      </p>

      {showControls && (
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-3">
          <label className="flex flex-col gap-1 text-xs text-slate-600">
            状态
            <select
              value={task.status}
              onChange={(e) =>
                onStatusChange(task.id, e.target.value as TaskStatus)
              }
              className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
            >
              {TASK_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs text-slate-600">
            进度 {task.progress}%
            <input
              type="range"
              min={0}
              max={100}
              value={task.progress}
              disabled={task.status === "已完成"}
              onChange={(e) =>
                onProgressChange(task.id, Number(e.target.value))
              }
              className="w-full"
            />
          </label>
          {task.status !== "已完成" && (
            <button
              type="button"
              onClick={() => onComplete(task.id)}
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              标记完成
            </button>
          )}
        </div>
      )}
    </article>
  );
}
