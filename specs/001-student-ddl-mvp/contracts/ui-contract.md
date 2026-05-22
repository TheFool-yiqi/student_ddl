# UI Contract: 学生 DDL 助手

## Routes / Views

| View | Path (logical) | Purpose |
|------|----------------|---------|
| today | home | 本周概览、Top3、5分钟启动、拆解预览 |
| ddl | ddl | 筛选 + 任务列表 |
| add | add | 添加表单 |
| stats | stats | 数据统计 |

## TaskStore Actions

- `addTask(input)` → Task
- `completeTask(id)`
- `updateTask(id, partial)`
- `setFilter(filter)`
- `setSelectedTaskId(id | null)`

## Empty States

- 无任务: `还没有 DDL，添加一个任务开始管理。`
- 筛选无结果: `没有符合条件的任务。`
