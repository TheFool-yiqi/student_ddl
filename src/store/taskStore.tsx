import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { generateSubtasks } from "../domain/taskBreakdown";
import type { Task, TaskFilter, TaskInput } from "../types/task";
import { loadTasks, saveTasks } from "./persistence";

const defaultFilter: TaskFilter = {
  quick: "全部",
  course: "全部",
  type: "全部",
  status: "全部",
};

interface TaskStoreValue {
  tasks: Task[];
  filter: TaskFilter;
  selectedTaskId: string | null;
  setFilter: (filter: TaskFilter) => void;
  setSelectedTaskId: (id: string | null) => void;
  addTask: (input: TaskInput) => void;
  completeTask: (id: string) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
}

const TaskStoreContext = createContext<TaskStoreValue | null>(null);

function createId(): string {
  return crypto.randomUUID();
}

export function TaskStoreProvider({
  children,
  initialTasks,
}: {
  children: ReactNode;
  initialTasks?: Task[];
}) {
  const [tasks, setTasks] = useState<Task[]>(
    () => initialTasks ?? loadTasks(),
  );
  const [filter, setFilter] = useState<TaskFilter>(defaultFilter);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((input: TaskInput) => {
    const now = new Date().toISOString();
    const subtasks = generateSubtasks({
      title: input.title,
      type: input.type,
      difficulty: input.difficulty,
    });
    const task: Task = {
      id: createId(),
      ...input,
      status: "未开始",
      progress: 0,
      subtasks,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [...prev, task]);
    setSelectedTaskId(task.id);
  }, []);

  const completeTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: "已完成", progress: 100, updatedAt: new Date().toISOString() }
          : t,
      ),
    );
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        let next = { ...t, ...patch, updatedAt: new Date().toISOString() };
        if (next.status === "已完成") {
          next = { ...next, progress: 100 };
        }
        if (next.progress > 100) next.progress = 100;
        if (next.progress < 0) next.progress = 0;
        return next;
      }),
    );
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      filter,
      selectedTaskId,
      setFilter,
      setSelectedTaskId,
      addTask,
      completeTask,
      updateTask,
    }),
    [tasks, filter, selectedTaskId, addTask, completeTask, updateTask],
  );

  return (
    <TaskStoreContext.Provider value={value}>{children}</TaskStoreContext.Provider>
  );
}

export function useTaskStore(): TaskStoreValue {
  const ctx = useContext(TaskStoreContext);
  if (!ctx) throw new Error("useTaskStore must be used within TaskStoreProvider");
  return ctx;
}
