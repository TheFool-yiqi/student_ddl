# Implementation Plan: 学生 DDL 助手 MVP

**Branch**: `001-student-ddl-mvp` | **Date**: 2026-05-22 | **Spec**: [spec.md](./spec.md)

## Summary

构建 Vite + React + TypeScript 四页 Web App：领域逻辑独立、localStorage 持久化、今日推荐、筛选统计。遵循 AGENTS.md 与 product-decisions。

## Technical Context

**Language/Version**: TypeScript 5.x, React 19  
**Primary Dependencies**: Vite, Tailwind CSS, date-fns, lucide-react  
**Storage**: localStorage (`student-ddl-assistant/tasks`)  
**Testing**: Vitest (domain unit tests)  
**Target Platform**: Modern browsers, responsive  
**Project Type**: Single-page web app  
**Performance Goals**: <2s 首屏, 500 条流畅  
**Constraints**: 无后端、中文枚举、domain 与 UI 分离  
**Scale/Scope**: 4 pages, ~25 source files

## Constitution Check

- [x] 单一产品目标，无越权功能
- [x] domain/* 承载业务规则
- [x] Vitest 覆盖 5 个 domain 函数
- [x] Vite + TS + Tailwind
- [x] localStorage + product-decisions A–G

## Project Structure

```text
src/
├── app/App.tsx
├── pages/TodayPage.tsx, DDLPage.tsx, AddTaskPage.tsx, StatsPage.tsx
├── components/layout/, task/, filter/, stats/
├── domain/risk.ts, recommendation.ts, filtering.ts, statistics.ts, taskBreakdown.ts, date.ts
├── store/taskStore.tsx, persistence.ts
├── types/task.ts
├── data/constants.ts, seedTasks.ts
└── tests/*.test.ts
```

## Complexity Tracking

无 Constitution 违规。
