import type { Task, TaskFilter } from "../types/task";
import { isDueInRollingWeek, isDueToday } from "./date";
import { getRiskLevel } from "./risk";

export function filterTasks(
  tasks: Task[],
  filter: TaskFilter,
  today: Date = new Date(),
): Task[] {
  return tasks
    .filter((task) => matchQuickFilter(task, filter.quick, today))
    .filter((task) => filter.course === "全部" || task.course === filter.course)
    .filter((task) => filter.type === "全部" || task.type === filter.type)
    .filter((task) => filter.status === "全部" || task.status === filter.status)
    .sort((a, b) => {
      const dueDiff = a.dueDate.localeCompare(b.dueDate);
      if (dueDiff !== 0) return dueDiff;
      return b.estimateHours - a.estimateHours;
    });
}

function matchQuickFilter(
  task: Task,
  quick: TaskFilter["quick"],
  today: Date,
): boolean {
  const risk = getRiskLevel(task, today);

  switch (quick) {
    case "全部":
      return true;
    case "今天":
      return isDueToday(task.dueDate, today);
    case "本周":
      return isDueInRollingWeek(task.dueDate, today) && risk !== "已逾期";
    case "已逾期":
      return risk === "已逾期";
    case "高风险":
      return risk === "高风险";
    default:
      return true;
  }
}

export function getUniqueCourses(tasks: Task[]): string[] {
  return [...new Set(tasks.map((t) => t.course).filter(Boolean))].sort();
}
