import type { RiskLevel, Task } from "../types/task";
import { getDaysUntilDue } from "./date";

export function getRiskLevel(task: Task, today: Date = new Date()): RiskLevel {
  if (task.status === "已完成") {
    return "低风险";
  }

  const daysLeft = getDaysUntilDue(task.dueDate, today);

  if (daysLeft < 0) {
    return "已逾期";
  }

  if (daysLeft <= 1 && task.progress < 80) {
    return "高风险";
  }

  if (daysLeft <= 3 && task.difficulty === "困难" && task.progress < 50) {
    return "高风险";
  }

  if (daysLeft <= 4 && task.progress < 40) {
    return "中风险";
  }

  return "低风险";
}

export { getDaysUntilDue } from "./date";
