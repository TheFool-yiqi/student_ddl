import { describe, expect, it } from "vitest";
import { getTodayTopTasks } from "../domain/recommendation";
import type { Task } from "../types/task";

const today = new Date("2026-05-22T12:00:00");

function task(
  id: string,
  dueDate: string,
  progress: number,
  status: Task["status"] = "未开始",
): Task {
  return {
    id,
    title: id,
    course: "c",
    type: "作业",
    dueDate,
    difficulty: "中等",
    estimateHours: 2,
    status,
    progress,
    subtasks: [],
    createdAt: "",
    updatedAt: "",
  };
}

describe("getTodayTopTasks", () => {
  it("excludes completed and limits to 3", () => {
    const tasks = [
      task("1", "2026-05-30", 0),
      task("2", "2026-05-25", 0),
      task("3", "2026-05-24", 0),
      task("4", "2026-05-23", 0),
      task("5", "2026-05-22", 100, "已完成"),
    ];
    const top = getTodayTopTasks(tasks, 3, today);
    expect(top).toHaveLength(3);
    expect(top.find((t) => t.id === "5")).toBeUndefined();
  });

  it("prioritizes overdue tasks", () => {
    const tasks = [
      task("low", "2026-06-01", 0),
      task("over", "2026-05-20", 0),
    ];
    const top = getTodayTopTasks(tasks, 3, today);
    expect(top[0]?.id).toBe("over");
  });
});
