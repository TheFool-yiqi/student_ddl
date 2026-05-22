import type { Task } from "../types/task";

export function generateSubtasks(
  task: Pick<Task, "title" | "type" | "difficulty">,
): string[] {
  switch (task.type) {
    case "论文":
      return [
        "确定选题",
        "查找 5 篇参考文献",
        "写出大纲",
        "完成初稿",
        "修改排版并提交",
      ];
    case "考试":
      return [
        "列出考试范围",
        "复习核心知识点",
        "完成一套练习",
        "整理错题",
        "考前快速回顾",
      ];
    case "小组任务":
      return [
        "确认小组分工",
        "收集资料",
        "完成自己负责部分",
        "合并检查",
        "提交 / 展示前演练",
      ];
    default:
      if (task.type === "作业" && task.difficulty === "困难") {
        return [
          "明确任务要求",
          "先完成 30% 内容",
          "处理最难部分",
          "检查并提交",
        ];
      }
      return ["查看任务要求", "完成主要内容", "检查后提交"];
  }
}
