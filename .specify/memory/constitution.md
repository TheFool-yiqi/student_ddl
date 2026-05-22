# 学生 DDL 助手 Constitution

## Core Principles

### I. 单一产品目标
只做大学生 DDL 管理：录入任务 → 风险判断 → 拆解步骤 → 今日 Top 3。禁止擅自扩展登录、云同步、社交、课程表、番茄钟、笔记、GPA、AI 聊天等（除非用户明确要求）。

### II. 领域逻辑与 UI 分离
风险、推荐、筛选、统计、拆解、日期计算必须位于 `src/domain/`，禁止在页面组件中复制业务规则。遵循 `AGENTS.md` 中的函数签名与规则。

### III. 测试优先（领域层）
`getRiskLevel`、`getTodayTopTasks`、`generateSubtasks`、`filterTasks`、`getTaskStats` 必须有 Vitest 单元测试；修改规则时同步改测试。

### IV. MVP 技术栈
Vite + React + TypeScript + Tailwind CSS + date-fns + lucide-react。不引入 Redux、重型 UI 库、后端、复杂图表库。

### V. 简单与可维护
优先 localStorage 持久化；中文枚举字段不得改为英文或任意字符串；风险等级实时计算，不持久化 `risk` 字段。

## MVP 产品决策（已确认）

| 编号 | 决策 |
|------|------|
| A | 首页统计口径为「本周」；数据页统计口径为「全部任务」 |
| B | 快捷筛选「本周」：`dueDate` 在今日起未来 7 天内，**不含已逾期** |
| C | MVP 启用 localStorage（key: `student-ddl-assistant/tasks`） |
| D | 「进行中」通过 UI **手动切换**（任务卡片/详情提供状态选择） |
| E | 课程为**自由文本输入**（非固定下拉） |
| F | MVP 支持**进度更新**（滑块或数字输入，0–100，影响风险）；编辑/删除仍属 P1 |
| G | 「5 分钟启动」：无 Top1、无 subtasks 或 Top1 已完成时，显示空状态并引导添加任务 |
| H | 仓库 `TheFool-yiqi/student_ddl`（公开）；Spec Kit 功能分支 `001-xxx` 顺序编号；`main` 保持稳定可部署 |

### 统计口径细则（A）

- **首页「本周」**：滚动 7 日窗口（今日 00:00 至今日+6 日 23:59），统计 `dueDate` 落在该窗口内的任务；完成率 = 该集合内已完成数 / 该集合总数（总数为 0 时显示 0%）。
- **数据页「全部」**：全部任务的全局完成率、类型分布、课程压力、压力日历（日历仍仅未来 7 天未完成任务）。

## 技术约束

- 目录结构遵循 `student_ddl_technical_architecture.md` 与 `AGENTS.md` §4。
- 四页：首页、DDL、添加、数据；移动端可用。
- 标记完成：`status = 已完成`，`progress = 100`，更新 `updatedAt`。
- 表单校验错误文案必须明确（中文）。

## 开发工作流

1. 功能开发使用 Spec Kit 分支：`001-mvp-scaffold`、`002-domain-logic` 等（sequential 编号）。
2. 每个 feature：spec → plan → tasks → implement → 合并 `main`。
3. 所有 PR/自检对照 `AGENTS.md` §21 MVP 验收清单。

## Governance

- 本 Constitution 与 `AGENTS.md` 冲突时，以**更严格**者为准。
- 变更 MVP 决策须更新本文件并注明版本。
- 日常开发指引：`AGENTS.md`、`student_ddl_requirements.md`、`student_ddl_technical_architecture.md`。

**Version**: 1.0.0 | **Ratified**: 2026-05-22 | **Last Amended**: 2026-05-22
