# Data Model: 001-student-ddl-mvp

## Task

| Field | Type | Rules |
|-------|------|-------|
| id | string | UUID |
| title | string | 非空 |
| course | string | 非空，自由文本 |
| type | TaskType | 作业/论文/考试/小组任务/其他 |
| dueDate | string | YYYY-MM-DD |
| difficulty | Difficulty | 简单/中等/困难 |
| estimateHours | number | > 0 |
| status | TaskStatus | 未开始/进行中/已完成 |
| progress | number | 0-100；已完成必须为 100 |
| subtasks | string[] | generateSubtasks 生成 |
| createdAt | string | ISO |
| updatedAt | string | ISO |

## TaskFilter

| Field | Values |
|-------|--------|
| quick | 全部/今天/本周/已逾期/高风险 |
| course | 全部 或课程名 |
| type | 全部 或 TaskType |
| status | 全部 或 TaskStatus |

## TaskStats

见 `student_ddl_technical_architecture.md` §5.3。

## State Transitions

- 添加 → 未开始, progress=0
- 标记完成 → 已完成, progress=100
- 手动状态 → 用户选择；选已完成则 progress=100
- 进度更新 → 0-100；若 100 可提示切已完成（可选）
