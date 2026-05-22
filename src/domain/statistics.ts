import { addDays, format } from "date-fns";
import { TASK_TYPES } from "../data/constants";
import type {
  Task,
  TaskStats,
  WeekOverviewStats,
} from "../types/task";
import { formatDateKey, isDueInRollingWeek, startOfToday } from "./date";
import { getRiskLevel } from "./risk";

function isRiskTask(task: Task, today: Date): boolean {
  if (task.status === "已完成") return false;
  const risk = getRiskLevel(task, today);
  return risk === "高风险" || risk === "已逾期";
}

export function getWeekTasks(tasks: Task[], today: Date = new Date()): Task[] {
  return tasks.filter((t) => isDueInRollingWeek(t.dueDate, today));
}

export function getWeekOverviewStats(
  tasks: Task[],
  today: Date = new Date(),
): WeekOverviewStats {
  const weekTasks = getWeekTasks(tasks, today);
  const total = weekTasks.length;
  const completed = weekTasks.filter((t) => t.status === "已完成").length;
  const riskCount = weekTasks.filter((t) => isRiskTask(t, today)).length;

  return {
    completionRate: total === 0 ? 0 : Math.round((completed / total) * 100),
    ddlCount: total,
    riskCount,
  };
}

export function getTaskStats(tasks: Task[], today: Date = new Date()): TaskStats {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "已完成").length;
  const uncompleted = total - completed;
  const riskCount = tasks.filter((t) => isRiskTask(t, today)).length;
  const dueThisWeek = getWeekTasks(tasks, today).filter(
    (t) => t.status !== "已完成",
  ).length;

  const byCourseMap = new Map<string, { uncompleted: number; risk: number }>();
  for (const task of tasks) {
    if (task.status === "已完成") continue;
    const entry = byCourseMap.get(task.course) ?? { uncompleted: 0, risk: 0 };
    entry.uncompleted += 1;
    if (isRiskTask(task, today)) entry.risk += 1;
    byCourseMap.set(task.course, entry);
  }

  const byCourse = [...byCourseMap.entries()]
    .map(([course, v]) => ({
      course,
      uncompletedCount: v.uncompleted,
      riskCount: v.risk,
    }))
    .sort((a, b) => {
      if (b.riskCount !== a.riskCount) return b.riskCount - a.riskCount;
      return b.uncompletedCount - a.uncompletedCount;
    });

  const byType = TASK_TYPES.map((type) => ({
    type,
    count: tasks.filter((t) => t.type === type).length,
  })).filter((x) => x.count > 0);

  const pressureCalendar = buildPressureCalendar(tasks, today);

  return {
    total,
    completed,
    uncompleted,
    completionRate: total === 0 ? 0 : Math.round((completed / total) * 100),
    riskCount,
    dueThisWeek,
    byCourse,
    byType,
    pressureCalendar,
  };
}

function buildPressureCalendar(tasks: Task[], today: Date) {
  const base = startOfToday(today);
  const days: TaskStats["pressureCalendar"] = [];

  for (let i = 0; i < 7; i++) {
    const date = addDays(base, i);
    const key = formatDateKey(date);
    const count = tasks.filter(
      (t) =>
        t.status !== "已完成" &&
        t.dueDate === key,
    ).length;
    days.push({
      date: key,
      label: format(date, "M/d"),
      count,
    });
  }

  return days;
}
