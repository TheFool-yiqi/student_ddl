import { getRiskLevel } from "../../domain/risk";
import type { Task } from "../../types/task";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onSelect: (id: string) => void;
  onComplete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
  onProgressChange: (id: string, progress: number) => void;
  emptyMessage: string;
}

export function TaskList({
  tasks,
  selectedTaskId,
  onSelect,
  onComplete,
  onStatusChange,
  onProgressChange,
  emptyMessage,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard
            task={task}
            risk={getRiskLevel(task)}
            selected={selectedTaskId === task.id}
            onSelect={onSelect}
            onComplete={onComplete}
            onStatusChange={onStatusChange}
            onProgressChange={onProgressChange}
          />
        </li>
      ))}
    </ul>
  );
}
