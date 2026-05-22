import type { Task } from "../types/task";

export const SEED_TASKS: Task[] = [
  {
    id: "seed-1",
    title: "完成数据结构作业 3",
    course: "数据结构",
    type: "作业",
    dueDate: "2026-05-23",
    difficulty: "中等",
    estimateHours: 3,
    status: "未开始",
    progress: 10,
    subtasks: ["查看任务要求", "完成主要内容", "检查后提交"],
    createdAt: "2026-05-20T08:00:00.000Z",
    updatedAt: "2026-05-20T08:00:00.000Z",
  },
  {
    id: "seed-2",
    title: "数据库课程论文初稿",
    course: "数据库",
    type: "论文",
    dueDate: "2026-05-28",
    difficulty: "困难",
    estimateHours: 12,
    status: "进行中",
    progress: 25,
    subtasks: [
      "确定选题",
      "查找 5 篇参考文献",
      "写出大纲",
      "完成初稿",
      "修改排版并提交",
    ],
    createdAt: "2026-05-18T08:00:00.000Z",
    updatedAt: "2026-05-21T08:00:00.000Z",
  },
];
