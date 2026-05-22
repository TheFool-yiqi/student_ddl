import { describe, expect, it } from "vitest";
import { getTaskStats, getWeekOverviewStats } from "../domain/statistics";
import type { Task } from "../types/task";

const today = new Date("2026-05-22T12:00:00");

describe("getTaskStats", () => {
  it("returns 0 completion rate when empty", () => {
    expect(getTaskStats([], today).completionRate).toBe(0);
  });

  it("calculates completion rate", () => {
    const tasks: Task[] = [
      {
        id: "1",
        title: "a",
        course: "c",
        type: "作业",
        dueDate: "2026-05-30",
        difficulty: "简单",
        estimateHours: 1,
        status: "已完成",
        progress: 100,
        subtasks: [],
        createdAt: "",
        updatedAt: "",
      },
      {
        id: "2",
        title: "b",
        course: "c",
        type: "作业",
        dueDate: "2026-05-30",
        difficulty: "简单",
        estimateHours: 1,
        status: "未开始",
        progress: 0,
        subtasks: [],
        createdAt: "",
        updatedAt: "",
      },
    ];
    expect(getTaskStats(tasks, today).completionRate).toBe(50);
  });
});

describe("getWeekOverviewStats", () => {
  it("counts week tasks by dueDate window", () => {
    const tasks: Task[] = [
      {
        id: "1",
        title: "a",
        course: "c",
        type: "作业",
        dueDate: "2026-05-23",
        difficulty: "简单",
        estimateHours: 1,
        status: "未开始",
        progress: 0,
        subtasks: [],
        createdAt: "",
        updatedAt: "",
      },
    ];
    expect(getWeekOverviewStats(tasks, today).ddlCount).toBe(1);
  });
});
