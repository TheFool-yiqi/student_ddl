import { useState, type FormEvent } from "react";
import { DIFFICULTIES, TASK_TYPES } from "../../data/constants";
import type { TaskInput, TaskType } from "../../types/task";
import { formatDateKey, startOfToday } from "../../domain/date";

interface TaskFormProps {
  courseSuggestions: string[];
  onSubmit: (input: TaskInput) => void;
  onSuccess?: () => void;
}

export function TaskForm({ courseSuggestions, onSubmit, onSuccess }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [type, setType] = useState<TaskType>("作业");
  const [dueDate, setDueDate] = useState(formatDateKey(startOfToday()));
  const [difficulty, setDifficulty] = useState<TaskInput["difficulty"]>("中等");
  const [estimateHours, setEstimateHours] = useState(2);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!title.trim()) next.title = "请输入任务名称";
    if (!course.trim()) next.course = "请输入课程名称";
    if (!dueDate) next.dueDate = "请选择截止日期";
    if (estimateHours <= 0) next.estimateHours = "预计耗时必须大于 0";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: title.trim(),
      course: course.trim(),
      type,
      dueDate,
      difficulty,
      estimateHours,
    });
    setTitle("");
    setCourse("");
    setType("作业");
    setDueDate(formatDateKey(startOfToday()));
    setDifficulty("中等");
    setEstimateHours(2);
    setErrors({});
    onSuccess?.();
  }

  const fieldClass =
    "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label className="text-sm font-medium text-slate-700">任务名称</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={fieldClass}
          placeholder="例如：完成数据库课程论文"
        />
        {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">课程</label>
        <input
          list="courses"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className={fieldClass}
          placeholder="例如：数据结构"
        />
        <datalist id="courses">
          {courseSuggestions.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        {errors.course && <p className="mt-1 text-xs text-red-600">{errors.course}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-700">类型</label>
          <select value={type} onChange={(e) => setType(e.target.value as TaskType)} className={fieldClass}>
            {TASK_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">截止日期</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={fieldClass}
          />
          {errors.dueDate && <p className="mt-1 text-xs text-red-600">{errors.dueDate}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">难度</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as TaskInput["difficulty"])}
            className={fieldClass}
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">预计耗时（小时）</label>
          <input
            type="number"
            min={0.5}
            step={0.5}
            value={estimateHours}
            onChange={(e) => setEstimateHours(Number(e.target.value))}
            className={fieldClass}
          />
          {errors.estimateHours && (
            <p className="mt-1 text-xs text-red-600">{errors.estimateHours}</p>
          )}
        </div>
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
      >
        添加任务
      </button>
    </form>
  );
}
