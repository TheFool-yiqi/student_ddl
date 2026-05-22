import { STORAGE_KEY } from "../data/constants";
import type { Task } from "../types/task";

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as Task[];
  } catch {
    console.warn("无法读取本地任务数据，已使用空列表");
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.warn("无法保存任务到本地存储");
  }
}
