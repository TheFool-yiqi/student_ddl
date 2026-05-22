# Quickstart: 001-student-ddl-mvp

```bash
npm install
npm run dev
# 默认 http://127.0.0.1:3000 （若占用会自动尝试 3001、3002…）
npm run test
npm run build
npm run build:portfolio   # 与作品集同域，base=/student-ddl/
```

环境变量（可复制为 `.env.development` / `.env.portfolio`，文件默认被 gitignore）：

| 变量 | 开发 | 作品集同域部署 |
|------|------|----------------|
| `VITE_BASE` | `/` | `/student-ddl/` |
| `VITE_PORTFOLIO_URL` | `http://127.0.0.1:3000/developerprofiles/` | `/` |
```

## Manual smoke test

1. 添加论文任务，截止 2 天后 → 见高风险与拆解 5 步
2. 首页确认 Top3 ≤ 3
3. DDL 页筛选「本周」不含逾期任务
4. 调整进度 → 风险标签变化
5. 刷新页面 → 任务仍在
6. 数据页完成率与首页本周口径分别正确
