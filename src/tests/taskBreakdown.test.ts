import { describe, expect, it } from "vitest";
import { generateSubtasks } from "../domain/taskBreakdown";

describe("generateSubtasks", () => {
  it("generates 5 steps for 论文", () => {
    expect(
      generateSubtasks({ title: "x", type: "论文", difficulty: "中等" }),
    ).toHaveLength(5);
  });

  it("generates 4 steps for 困难作业", () => {
    expect(
      generateSubtasks({ title: "x", type: "作业", difficulty: "困难" }),
    ).toHaveLength(4);
  });

  it("generates 3 steps for normal", () => {
    expect(
      generateSubtasks({ title: "x", type: "其他", difficulty: "简单" }),
    ).toHaveLength(3);
  });
});
