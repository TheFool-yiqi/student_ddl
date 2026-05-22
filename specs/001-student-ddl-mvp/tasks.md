# Tasks: 学生 DDL 助手 MVP

**Input**: specs/001-student-ddl-mvp/

## Phase 1: Setup

- [x] T001 Create Vite React TS project files (package.json, vite.config.ts, tsconfig, index.html) at repo root
- [x] T002 [P] Configure Tailwind in src/index.css and postcss.config.js
- [x] T003 [P] Create src/main.tsx and src/app/App.tsx with tab navigation

## Phase 2: Foundational

- [x] T004 Create src/types/task.ts and src/data/constants.ts
- [x] T005 [P] Implement src/domain/date.ts, risk.ts, taskBreakdown.ts
- [x] T006 [P] Implement src/domain/recommendation.ts, filtering.ts, statistics.ts
- [x] T007 Create src/store/persistence.ts and src/store/taskStore.tsx
- [x] T008 [P] Add domain tests in src/tests/risk.test.ts, recommendation.test.ts, filtering.test.ts, statistics.test.ts, taskBreakdown.test.ts

## Phase 3: User Story 1 - 添加任务 (P1)

- [x] T009 [US1] Implement src/components/task/TaskForm.tsx with validation
- [x] T010 [US1] Implement src/pages/AddTaskPage.tsx

## Phase 4: User Story 2 - 首页 (P1)

- [x] T011 [P] [US2] Implement src/components/stats/StatsSummary.tsx (week scope helper)
- [x] T012 [US2] Implement src/pages/TodayPage.tsx with Top3, 5min start, SubtaskList

## Phase 5: User Story 3 - DDL 列表 (P2)

- [x] T013 [P] [US3] Implement src/components/filter/FilterPanel.tsx
- [x] T014 [P] [US3] Implement src/components/task/TaskCard.tsx with status/progress/complete
- [x] T015 [US3] Implement src/components/task/TaskList.tsx and src/pages/DDLPage.tsx

## Phase 6: User Story 4 - 数据页 (P2)

- [x] T016 [P] [US4] Implement src/components/stats/CoursePressureRank.tsx, TypeDistribution.tsx, PressureCalendar.tsx
- [x] T017 [US4] Implement src/pages/StatsPage.tsx

## Phase 7: Polish

- [x] T018 [P] Add src/components/layout/AppShell.tsx, Navigation.tsx, seedTasks optional
- [x] T019 Run npm run test && npm run build and fix errors
