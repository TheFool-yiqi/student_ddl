# Feature Specification: 学生 DDL 助手 MVP

**Feature Branch**: `001-student-ddl-mvp`

**Created**: 2026-05-22

**Status**: Ready for Plan

**Input**: 学生 DDL 助手 MVP — 录入 DDL、风险判断、任务拆解、今日 Top 3、筛选与统计。遵循 `.specify/memory/product-decisions.md`。

## User Scenarios & Testing

### User Story 1 - 添加 DDL 任务 (Priority: P1)

学生填写任务名称、课程（自由文本）、类型、截止日期、难度、预计耗时后保存，系统自动生成拆解步骤，任务进入列表且刷新后仍存在。

**Why this priority**: 无任务则无法验证核心价值。

**Independent Test**: 在添加页提交合法表单 → DDL 列表可见新任务且含 subtasks。

**Acceptance Scenarios**:

1. **Given** 空任务列表，**When** 提交完整表单，**Then** 新任务状态为未开始、进度 0、含拆解步骤
2. **Given** 名称为空，**When** 提交，**Then** 显示明确错误且不保存
3. **Given** 预计耗时 ≤ 0，**When** 提交，**Then** 显示明确错误且不保存

---

### User Story 2 - 首页今日推荐 (Priority: P1)

学生打开首页看到本周概览（完成率、DDL 数、高风险数）、今日最重要 3 件事、5 分钟启动建议、选中任务的拆解预览；可标记完成。

**Why this priority**: 产品核心差异化。

**Independent Test**: 存在多个不同风险任务时，首页最多 3 条且高风险优先；已完成不出现。

**Acceptance Scenarios**:

1. **Given** 5 个未完成任务含高风险，**When** 打开首页，**Then** 最多展示 3 个且已逾期/高风险优先
2. **Given** 选中推荐任务，**When** 查看拆解区，**Then** 显示该任务 subtasks
3. **Given** 无可用 Top1，**When** 查看 5 分钟启动，**Then** 显示约定空状态文案

---

### User Story 3 - DDL 列表与筛选 (Priority: P2)

学生在 DDL 页用快捷筛选（全部/今天/本周/已逾期/高风险）及课程、类型、状态组合筛选；可改状态、调进度、标记完成；列表按截止日升序。

**Why this priority**: 管理全部 DDL 的主界面。

**Independent Test**: 组合筛选「本周 + 课程」结果正确；本周不含已逾期。

**Acceptance Scenarios**:

1. **Given** 多任务，**When** 选本周，**Then** 仅 dueDate 在今日起 7 日内且非已逾期
2. **Given** 筛选无结果，**When** 查看列表，**Then** 显示「没有符合条件的任务。」
3. **Given** 任务卡片，**When** 手动改状态为进行中，**Then** 状态更新并持久化

---

### User Story 4 - 学习数据统计 (Priority: P2)

学生在数据页查看全部任务的完成率、类型分布、课程压力排行、未来 7 天 DDL 压力日历。

**Why this priority**: 帮助识别课程压力。

**Independent Test**: 标记完成后完成率与风险数同步变化。

**Acceptance Scenarios**:

1. **Given** 10 任务 3 已完成，**When** 打开数据页，**Then** 完成率为 30%
2. **Given** 未完成任务，**When** 查看课程压力，**Then** 仅统计未完成；按风险数、未完成数排序

---

### Edge Cases

- 无任务：首页/DDL 显示「还没有 DDL，添加一个任务开始管理。」
- localStorage 损坏：回退空数组，不白屏
- 总任务数为 0：完成率显示 0%
- 从已完成改回未开始：进度保持直至用户调整

## Requirements

### Functional Requirements

- **FR-001**: 系统 MUST 支持添加任务（字段见 AGENTS.md Task 模型）
- **FR-002**: 系统 MUST 按规则计算风险等级（不持久化 risk）
- **FR-003**: 系统 MUST 生成今日 Top 3（排除已完成，按风险/截止日/耗时）
- **FR-004**: 系统 MUST 支持快捷与条件组合筛选
- **FR-005**: 系统 MUST 使用 localStorage 持久化任务
- **FR-006**: 用户 MUST 能手动切换任务状态（未开始/进行中/已完成）
- **FR-007**: 用户 MUST 能更新进度 0–100；已完成时进度为 100
- **FR-008**: 首页统计 MUST 使用本周（滚动 7 日 dueDate 窗口）；数据页 MUST 使用全部任务
- **FR-009**: 系统 MUST 按类型/难度规则自动生成 subtasks
- **FR-010**: 系统 MUST 在移动端与桌面端可用（响应式四页导航）

### Key Entities

- **Task**: DDL 任务（id, title, course, type, dueDate, difficulty, estimateHours, status, progress, subtasks, timestamps）
- **TaskFilter**: 快捷筛选 + 课程/类型/状态
- **TaskStats**: 统计聚合（完成率、风险数、按课程/类型/日历）

## Success Criteria

- **SC-001**: 用户可在 3 次点击内完成添加任务
- **SC-002**: 首页打开后 2 秒内看到今日推荐（本地 500 条内）
- **SC-003**: 筛选变更后列表即时更新
- **SC-004**: 刷新浏览器后任务数据不丢失
- **SC-005**: 90% 验收清单项（AGENTS §21）可通过手动测试

## Assumptions

- 单用户、无登录、数据仅存浏览器
- 课程为自由文本，datalist 来自历史任务
- 编辑/删除任务不在 MVP 范围
