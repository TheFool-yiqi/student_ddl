import { describe, expect, it } from "vitest";
import { getRiskLevel } from "../domain/risk";
import type { Task } from "../types/task";

const base: Task = {
  id: "1",
  title: "t",
  course: "c",
  type: "作业",
  dueDate: "2026-06-01",
  difficulty: "中等",
  estimateHours: 2,
  status: "未开始",
  progress: 0,
  subtasks: [],
  createdAt: "",
  updatedAt: "",
};

const today = new Date("2026-05-22T12:00:00");

describe("getRiskLevel", () => {
  it("returns 低风险 for completed", () => {
    expect(getRiskLevel({ ...base, status: "已完成", progress: 100 }, today)).toBe(
      "低风险",
    );
  });

  it("returns 已逾期 when past due", () => {
    expect(getRiskLevel({ ...base, dueDate: "2026-05-20" }, today)).toBe("已逾期");
  });

  it("returns 高风险 when due tomorrow and low progress", () => {
    expect(
      getRiskLevel({ ...base, dueDate: "2026-05-23", progress: 10 }, today),
    ).toBe("高风险");
  });

  it("returns 中风险 when due in 4 days and progress < 40", () => {
    expect(
      getRiskLevel({ ...base, dueDate: "2026-05-26", progress: 20 }, today),
    ).toBe("中风险");
  });
});
