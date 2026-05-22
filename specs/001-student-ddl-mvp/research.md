# Research: 001-student-ddl-mvp

## Decision: Vite + React + TypeScript

**Rationale**: 轻量、无后端、与 AGENTS.md / 技术架构一致；比 Next.js 更适合纯前端 MVP。

**Alternatives considered**: Next.js（过重）；CRA（已过时）

## Decision: Tailwind CSS v4 或 v3

**Rationale**: 架构要求 Tailwind；使用 Vite 官方 React-TS 模板 + tailwindcss postcss。

**Alternatives considered**: 纯 CSS（开发慢）

## Decision: React Router 或简单 state 路由

**Rationale**: 四页用 `useState` 导航即可，减少依赖；若需 URL 可用 react-router-dom。

**Alternatives**: 选用 **底部 Tab + useState** 满足 MVP。

## Decision: localStorage 持久化

**Rationale**: product-decisions C；key `student-ddl-assistant/tasks`。

## Decision: Vitest 领域单测

**Rationale**: Constitution 要求 domain 层测试。

## Decision: 首页「本周」= 滚动 7 日 dueDate

**Rationale**: product-decisions A；与快捷筛选「本周」一致（不含逾期）。
