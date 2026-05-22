import type { Difficulty, QuickFilter, TaskStatus, TaskType } from "../types/task";

export const TASK_TYPES: TaskType[] = [
  "作业",
  "论文",
  "考试",
  "小组任务",
  "其他",
];

export const TASK_STATUSES: TaskStatus[] = ["未开始", "进行中", "已完成"];

export const DIFFICULTIES: Difficulty[] = ["简单", "中等", "困难"];

export const QUICK_FILTERS: QuickFilter[] = [
  "全部",
  "今天",
  "本周",
  "已逾期",
  "高风险",
];

export const STORAGE_KEY = "student-ddl-assistant/tasks";

export const RISK_WEIGHT = {
  已逾期: 4,
  高风险: 3,
  中风险: 2,
  低风险: 1,
} as const;
