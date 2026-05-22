# 产品决策记录（2026-05-22）

用户确认项，供 `/speckit-specify` 与 `/speckit-plan` 引用。

## A. 统计口径

- **首页**：本周（滚动 7 日，按 `dueDate` 落入窗口的任务）
- **数据页**：全部任务

## B. 快捷筛选「本周」

```text
dueDate >= today AND dueDate <= today + 6 days
AND getRiskLevel(task) != "已逾期"
```

## C. 持久化

- MVP 使用 `localStorage`，key: `student-ddl-assistant/tasks`
- 读取失败 → `[]`；写入失败 → console warning + 可见提示（可选 toast）

## D. 状态「进行中」

- 任务卡片或详情提供状态选择：`未开始` | `进行中` | `已完成`
- 选「已完成」时同步 `progress = 100`
- 从「已完成」改回其他状态时 `progress` 由用户通过进度控件调整（默认保持 100 直至用户修改）

## E. 课程

- `TaskForm` 使用文本输入 + 历史课程 datalist（从已有任务 `course` 去重，可选增强）

## F. 进度（MVP）

- 提供进度滑块或 0–100 数字输入
- 校验：0–100；`status === 已完成` 时强制 `progress === 100`
- **不做**：编辑标题/删除任务（P1）

## G. 5 分钟启动空状态

| 条件 | 文案建议 |
|------|----------|
| 无未完成任务 | 还没有待办，去添加一个 DDL 吧 |
| Top1 无 subtasks | 暂无拆解步骤，可在 DDL 页查看任务详情 |
| Top1 已完成 | 今日推荐已清空，试试标记其他任务或添加新 DDL |

## H. Git / 协作（推荐已采纳）

| 项 | 值 |
|----|-----|
| 远程 | `https://github.com/TheFool-yiqi/student_ddl` |
| 可见性 | public |
| 默认分支 | `main` |
| 功能分支 | `001-<short-name>`（Spec Kit sequential） |
| 首个 feature 建议 | `001-mvp-foundation` |
