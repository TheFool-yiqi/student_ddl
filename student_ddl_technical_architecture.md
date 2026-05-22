# 学生 DDL 助手技术架构文档

版本：v0.1  
状态：MVP 技术设计稿  
目标：支持学生 DDL 助手从 Demo 发展为可维护的 Web App

---

## 1. 技术目标

### 1.1 MVP 技术目标

构建一个轻量、可维护、可扩展的前端 Web App，支持：

- 任务添加；
- 任务列表；
- 筛选；
- 风险判断；
- 自动拆解；
- 今日推荐；
- 数据统计；
- 响应式页面。

### 1.2 技术原则

1. 先保证核心闭环，不做过度工程；
2. 业务规则必须独立封装，不能散落在 UI 中；
3. 数据模型要稳定，便于后续接入后端；
4. MVP 可先本地存储，后续平滑迁移到云端；
5. 所有 AI 生成代码必须遵守 `AGENTS.md`。

---

## 2. 推荐技术栈

### 2.1 前端

| 类型 | 技术 |
|---|---|
| 框架 | React + TypeScript |
| 构建工具 | Vite 或 Next.js |
| 样式 | Tailwind CSS |
| 图标 | lucide-react |
| 状态管理 | React useState/useReducer，后续可用 Zustand |
| 表单 | React Hook Form，MVP 可先原生受控表单 |
| 日期处理 | date-fns |
| 本地存储 | localStorage 或 IndexedDB |
| 测试 | Vitest + React Testing Library |
| E2E | Playwright |

### 2.2 后端：P1 之后

MVP 可以不做后端。  
如需后端，推荐：

| 类型 | 技术 |
|---|---|
| BaaS | Supabase |
| 数据库 | PostgreSQL |
| 鉴权 | Supabase Auth |
| API | Supabase client 或 REST API |
| 部署 | Vercel + Supabase |

### 2.3 为什么 MVP 可以先不做后端

当前产品最重要的是验证：

- 学生是否愿意添加 DDL；
- 今日推荐是否有价值；
- 筛选和统计是否有用；
- 自动拆解是否降低启动压力。

这些不依赖复杂后端，前端本地版本即可验证。

---

## 3. 总体架构

### 3.1 MVP 架构

```text
React App
├── Pages / Views
│   ├── Today
│   ├── DDL List
│   ├── Add Task
│   └── Stats
│
├── Components
│   ├── TaskCard
│   ├── FilterPanel
│   ├── StatsCard
│   ├── SubtaskList
│   └── PressureCalendar
│
├── Domain Logic
│   ├── risk.ts
│   ├── recommendation.ts
│   ├── taskBreakdown.ts
│   ├── filtering.ts
│   └── statistics.ts
│
├── Store
│   ├── taskStore.ts
│   └── persistence.ts
│
└── Types
    └── task.ts
```

### 3.2 P1 云同步架构

```text
Client
  ↓
React / Next.js
  ↓
Supabase Client
  ↓
Supabase Auth
  ↓
PostgreSQL
```

### 3.3 P2 AI 能力架构

```text
Client
  ↓
AI Input Module
  ├── natural language input
  ├── image OCR
  └── document extraction
  ↓
AI Parsing API
  ↓
Task Normalization Layer
  ↓
Task Store
```

---

## 4. 目录结构建议

```text
src/
├── app/
│   ├── App.tsx
│   └── routes.tsx
│
├── pages/
│   ├── TodayPage.tsx
│   ├── DDLPage.tsx
│   ├── AddTaskPage.tsx
│   └── StatsPage.tsx
│
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx
│   │   └── Navigation.tsx
│   │
│   ├── task/
│   │   ├── TaskCard.tsx
│   │   ├── TaskList.tsx
│   │   ├── TaskForm.tsx
│   │   └── SubtaskList.tsx
│   │
│   ├── filter/
│   │   └── FilterPanel.tsx
│   │
│   └── stats/
│       ├── StatsSummary.tsx
│       ├── CoursePressureRank.tsx
│       ├── TypeDistribution.tsx
│       └── PressureCalendar.tsx
│
├── domain/
│   ├── risk.ts
│   ├── recommendation.ts
│   ├── taskBreakdown.ts
│   ├── filtering.ts
│   ├── statistics.ts
│   └── date.ts
│
├── store/
│   ├── taskStore.ts
│   └── persistence.ts
│
├── types/
│   └── task.ts
│
├── data/
│   └── seedTasks.ts
│
└── tests/
    ├── risk.test.ts
    ├── recommendation.test.ts
    ├── filtering.test.ts
    └── statistics.test.ts
```

---

## 5. 核心数据模型

### 5.1 Task

```ts
export type TaskStatus = "未开始" | "进行中" | "已完成";
export type TaskType = "作业" | "论文" | "考试" | "小组任务" | "其他";
export type Difficulty = "简单" | "中等" | "困难";
export type RiskLevel = "低风险" | "中风险" | "高风险" | "已逾期";

export interface Task {
  id: string;
  title: string;
  course: string;
  type: TaskType;
  dueDate: string; // YYYY-MM-DD
  difficulty: Difficulty;
  estimateHours: number;
  status: TaskStatus;
  progress: number; // 0-100
  subtasks: string[];
  createdAt: string;
  updatedAt: string;
}
```

### 5.2 TaskFilter

```ts
export type QuickFilter = "全部" | "今天" | "本周" | "已逾期" | "高风险";

export interface TaskFilter {
  quick: QuickFilter;
  course: string; // "全部" or course name
  type: "全部" | TaskType;
  status: "全部" | TaskStatus;
}
```

### 5.3 TaskStats

```ts
export interface TaskStats {
  total: number;
  completed: number;
  uncompleted: number;
  completionRate: number;
  riskCount: number;
  dueThisWeek: number;
  byCourse: CoursePressure[];
  byType: TypeDistribution[];
  pressureCalendar: PressureDay[];
}

export interface CoursePressure {
  course: string;
  uncompletedCount: number;
  riskCount: number;
}

export interface TypeDistribution {
  type: TaskType;
  count: number;
}

export interface PressureDay {
  date: string;
  label: string;
  count: number;
}
```

---

## 6. 业务逻辑模块设计

## 6.1 risk.ts

### 职责

根据任务信息计算风险等级。

### 函数定义

```ts
export function getRiskLevel(task: Task, today = new Date()): RiskLevel;
export function getDaysUntilDue(dueDate: string, today = new Date()): number;
```

### 规则

```text
已完成 → 低风险
逾期 → 已逾期
1 天内截止且进度 < 80% → 高风险
3 天内截止且困难且进度 < 50% → 高风险
4 天内截止且进度 < 40% → 中风险
其他 → 低风险
```

### 单元测试要求

必须覆盖：

- 已完成任务；
- 已逾期任务；
- 今天截止任务；
- 明天截止且低进度任务；
- 困难任务临近截止；
- 普通低风险任务。

---

## 6.2 recommendation.ts

### 职责

生成首页“今日最重要 3 件事”。

### 函数定义

```ts
export function getTodayTopTasks(tasks: Task[], limit = 3, today = new Date()): Task[];
```

### 排序规则

1. 排除已完成任务；
2. 按风险等级排序；
3. 按截止日期排序；
4. 按预计耗时排序；
5. 返回前 3 个。

风险权重：

```ts
const RISK_WEIGHT: Record<RiskLevel, number> = {
  "已逾期": 4,
  "高风险": 3,
  "中风险": 2,
  "低风险": 1,
};
```

---

## 6.3 taskBreakdown.ts

### 职责

根据任务类型和难度生成拆解步骤。

### 函数定义

```ts
export function generateSubtasks(task: Pick<Task, "title" | "type" | "difficulty">): string[];
```

### 拆解规则

| 类型 | 步骤 |
|---|---|
| 论文 | 选题、文献、大纲、初稿、修改 |
| 考试 | 范围、知识点、练习、错题、回顾 |
| 小组任务 | 分工、资料、制作、合并、演练 |
| 困难作业 | 要求、30% 内容、难点、检查 |
| 普通任务 | 要求、主要内容、检查 |

---

## 6.4 filtering.ts

### 职责

根据筛选条件返回任务列表。

### 函数定义

```ts
export function filterTasks(tasks: Task[], filter: TaskFilter, today = new Date()): Task[];
```

### 筛选规则

- quick = 今天：dueDate 等于今天；
- quick = 本周：dueDate 在今天到未来 7 天内；
- quick = 已逾期：risk = 已逾期；
- quick = 高风险：risk = 高风险；
- course/type/status 不为全部时进行完全匹配。

---

## 6.5 statistics.ts

### 职责

计算数据页所需指标。

### 函数定义

```ts
export function getTaskStats(tasks: Task[], today = new Date()): TaskStats;
```

### 统计规则

- 完成率 = 已完成 / 总数；
- 风险任务 = 高风险 + 已逾期；
- 课程压力只统计未完成任务；
- DDL 压力日历统计未来 7 天未完成任务。

---

## 7. 状态管理设计

### 7.1 MVP 简单状态

MVP 可使用 React state：

```ts
const [tasks, setTasks] = useState<Task[]>(initialTasks);
const [filter, setFilter] = useState<TaskFilter>(defaultFilter);
const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
```

### 7.2 推荐升级：useReducer

当操作变多时，改用 reducer：

```ts
type TaskAction =
  | { type: "ADD_TASK"; payload: TaskInput }
  | { type: "COMPLETE_TASK"; payload: { id: string } }
  | { type: "UPDATE_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: { id: string } }
  | { type: "SET_PROGRESS"; payload: { id: string; progress: number } };
```

### 7.3 P1 推荐：Zustand

任务数据、筛选条件、选中任务可用 Zustand 管理。

---

## 8. 持久化方案

### 8.1 MVP：localStorage

```text
key: student-ddl-assistant/tasks
value: JSON.stringify(Task[])
```

### 8.2 持久化要求

- 初始化时读取本地任务；
- 新增、编辑、完成任务后自动保存；
- localStorage 读取失败时降级为空数组；
- 本地数据结构变化时需要迁移函数。

### 8.3 P1：Supabase

任务表结构：

```sql
create table tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  title text not null,
  course text not null,
  type text not null,
  due_date date not null,
  difficulty text not null,
  estimate_hours numeric not null,
  status text not null,
  progress int not null default 0,
  subtasks jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### 8.4 Row Level Security

```sql
alter table tasks enable row level security;

create policy "Users can read own tasks"
on tasks for select
using (auth.uid() = user_id);

create policy "Users can insert own tasks"
on tasks for insert
with check (auth.uid() = user_id);

create policy "Users can update own tasks"
on tasks for update
using (auth.uid() = user_id);

create policy "Users can delete own tasks"
on tasks for delete
using (auth.uid() = user_id);
```

---

## 9. 组件设计

### 9.1 TaskCard

职责：

- 展示任务摘要；
- 展示状态、风险、进度；
- 支持点击选择任务；
- 支持标记完成。

Props：

```ts
interface TaskCardProps {
  task: Task;
  risk: RiskLevel;
  onSelect: (taskId: string) => void;
  onComplete: (taskId: string) => void;
}
```

### 9.2 FilterPanel

职责：

- 展示快捷筛选；
- 展示课程、类型、状态筛选；
- 输出筛选条件。

Props：

```ts
interface FilterPanelProps {
  value: TaskFilter;
  courses: string[];
  onChange: (filter: TaskFilter) => void;
}
```

### 9.3 TaskForm

职责：

- 添加任务；
- 校验字段；
- 调用 generateSubtasks；
- 提交 TaskInput。

Props：

```ts
interface TaskFormProps {
  courses: string[];
  onSubmit: (input: TaskInput) => void;
}
```

### 9.4 StatsSummary

职责：

- 显示完成率；
- 显示已完成、未完成、风险任务数量。

### 9.5 PressureCalendar

职责：

- 显示未来 7 天 DDL 数量；
- 根据数量展示不同视觉状态。

---

## 10. API 设计：P1 后端版本

MVP 不需要 API。  
P1 可采用以下 REST API。

### 10.1 获取任务

```http
GET /api/tasks
```

响应：

```json
{
  "tasks": []
}
```

### 10.2 创建任务

```http
POST /api/tasks
```

请求：

```json
{
  "title": "完成数据库课程论文",
  "course": "数据库",
  "type": "论文",
  "dueDate": "2026-06-01",
  "difficulty": "困难",
  "estimateHours": 8
}
```

### 10.3 更新任务

```http
PATCH /api/tasks/:id
```

### 10.4 删除任务

```http
DELETE /api/tasks/:id
```

### 10.5 标记完成

```http
POST /api/tasks/:id/complete
```

---

## 11. 响应式设计

### 11.1 桌面端

- 顶部 Header；
- 左右两栏布局；
- DDL 页左侧筛选，右侧列表；
- 数据页可使用双栏卡片。

### 11.2 移动端

- 单列布局；
- 导航变为顶部 tab 或底部 tab；
- 筛选面板可折叠；
- 任务卡片宽度 100%。

### 11.3 断点建议

```text
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
```

---

## 12. 测试策略

### 12.1 单元测试

必须覆盖：

- 风险判断；
- 今日推荐排序；
- 筛选组合；
- 统计计算；
- 自动拆解。

### 12.2 组件测试

覆盖：

- TaskCard；
- FilterPanel；
- TaskForm；
- StatsSummary；
- PressureCalendar。

### 12.3 E2E 测试

核心路径：

1. 用户添加一个任务；
2. 任务出现在 DDL 列表；
3. 用户筛选“本周”；
4. 用户标记任务完成；
5. 首页推荐和数据页同步变化。

---

## 13. 错误处理

### 13.1 表单错误

- 任务名称为空：提示“请输入任务名称”；
- 截止日期为空：提示“请选择截止日期”；
- 预计耗时小于等于 0：提示“预计耗时必须大于 0”。

### 13.2 数据错误

- localStorage 解析失败：清空本地缓存并显示默认数据；
- 任务字段缺失：使用数据迁移函数补默认值；
- 日期格式错误：任务不参与排序，并提示异常。

---

## 14. 可访问性要求

- 所有按钮必须有可识别文本；
- 表单字段必须有 label；
- 颜色不能作为唯一信息来源；
- 风险状态必须用文字展示；
- 键盘可以操作主要表单和按钮。

---

## 15. 部署方案

### 15.1 MVP

推荐部署：

- Vercel；
- Netlify；
- Cloudflare Pages。

### 15.2 环境变量

MVP 本地版不需要环境变量。

P1 Supabase 版本需要：

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

---

## 16. 版本演进

### v0.1 Demo

- 静态初始数据；
- 内存状态；
- 首页 / DDL / 添加 / 数据页；
- 基础交互。

### v0.2 MVP

- TypeScript；
- 业务逻辑模块拆分；
- 本地存储；
- 编辑 / 删除任务；
- 单元测试。

### v0.3 Beta

- 用户登录；
- 云同步；
- 自定义课程；
- 任务提醒；
- 移动端优化。

### v1.0

- 自然语言添加；
- 截图识别 DDL；
- AI 复盘；
- 多端同步；
- 数据导出。

---

## 17. 技术验收清单

- [ ] 项目使用 TypeScript；
- [ ] Task 类型集中定义；
- [ ] 风险判断逻辑独立在 `domain/risk.ts`；
- [ ] 今日推荐逻辑独立在 `domain/recommendation.ts`；
- [ ] 筛选逻辑独立在 `domain/filtering.ts`；
- [ ] 统计逻辑独立在 `domain/statistics.ts`；
- [ ] 自动拆解逻辑独立在 `domain/taskBreakdown.ts`；
- [ ] 页面组件不包含复杂业务规则；
- [ ] 添加任务后列表、首页、数据页同步更新；
- [ ] 标记完成后统计数据同步更新；
- [ ] 移动端布局可用；
- [ ] 无 TypeScript 错误；
- [ ] 无控制台明显错误；
- [ ] 核心业务逻辑有单元测试。
