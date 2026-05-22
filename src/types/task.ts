export type TaskStatus = "未开始" | "进行中" | "已完成";
export type TaskType = "作业" | "论文" | "考试" | "小组任务" | "其他";
export type Difficulty = "简单" | "中等" | "困难";
export type RiskLevel = "低风险" | "中风险" | "高风险" | "已逾期";

export interface Task {
  id: string;
  title: string;
  course: string;
  type: TaskType;
  dueDate: string;
  difficulty: Difficulty;
  estimateHours: number;
  status: TaskStatus;
  progress: number;
  subtasks: string[];
  createdAt: string;
  updatedAt: string;
}

export type QuickFilter = "全部" | "今天" | "本周" | "已逾期" | "高风险";

export interface TaskFilter {
  quick: QuickFilter;
  course: string;
  type: "全部" | TaskType;
  status: "全部" | TaskStatus;
}

export interface TaskInput {
  title: string;
  course: string;
  type: TaskType;
  dueDate: string;
  difficulty: Difficulty;
  estimateHours: number;
}

export interface CoursePressure {
  course: string;
  uncompletedCount: number;
  riskCount: number;
}

export interface TypeDistribution {
  type: TaskType;
  count: number;
}

export interface PressureDay {
  date: string;
  label: string;
  count: number;
}

export interface TaskStats {
  total: number;
  completed: number;
  uncompleted: number;
  completionRate: number;
  riskCount: number;
  dueThisWeek: number;
  byCourse: CoursePressure[];
  byType: TypeDistribution[];
  pressureCalendar: PressureDay[];
}

export interface WeekOverviewStats {
  completionRate: number;
  ddlCount: number;
  riskCount: number;
}
