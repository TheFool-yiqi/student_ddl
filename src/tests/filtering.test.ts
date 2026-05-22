import { describe, expect, it } from "vitest";
import { filterTasks } from "../domain/filtering";
import type { Task, TaskFilter } from "../types/task";

const today = new Date("2026-05-22T12:00:00");

const tasks: Task[] = [
  {
    id: "1",
    title: "a",
    course: "数据结构",
    type: "作业",
    dueDate: "2026-05-23",
    difficulty: "中等",
    estimateHours: 2,
    status: "未开始",
    progress: 0,
    subtasks: [],
    createdAt: "",
    updatedAt: "",
  },
  {
    id: "2",
    title: "b",
    course: "数据库",
    type: "论文",
    dueDate: "2026-05-20",
    difficulty: "困难",
    estimateHours: 8,
    status: "未开始",
    progress: 0,
    subtasks: [],
    createdAt: "",
    updatedAt: "",
  },
];

describe("filterTasks", () => {
  it("filters 本周 without overdue", () => {
    const filter: TaskFilter = {
      quick: "本周",
      course: "全部",
      type: "全部",
      status: "全部",
    };
    const result = filterTasks(tasks, filter, today);
    expect(result.map((t) => t.id)).toEqual(["1"]);
  });

  it("combines 本周 and course", () => {
    const filter: TaskFilter = {
      quick: "本周",
      course: "数据结构",
      type: "全部",
      status: "全部",
    };
    expect(filterTasks(tasks, filter, today)).toHaveLength(1);
  });
});
