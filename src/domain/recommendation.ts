import { RISK_WEIGHT } from "../data/constants";
import type { Task } from "../types/task";
import { getRiskLevel } from "./risk";

export function getTodayTopTasks(
  tasks: Task[],
  limit = 3,
  today: Date = new Date(),
): Task[] {
  return tasks
    .filter((t) => t.status !== "已完成")
    .sort((a, b) => {
      const riskA = getRiskLevel(a, today);
      const riskB = getRiskLevel(b, today);
      const weightDiff = RISK_WEIGHT[riskB] - RISK_WEIGHT[riskA];
      if (weightDiff !== 0) return weightDiff;

      const dueDiff = a.dueDate.localeCompare(b.dueDate);
      if (dueDiff !== 0) return dueDiff;

      return b.estimateHours - a.estimateHours;
    })
    .slice(0, limit);
}
