import type { CoursePressure } from "../../types/task";

export function CoursePressureRank({ items }: { items: CoursePressure[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-500">暂无课程压力数据</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item.course}
          className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"
        >
          <span className="font-medium">{item.course}</span>
          <span className="text-slate-500">
            未完成 {item.uncompletedCount} · 风险 {item.riskCount}
          </span>
        </li>
      ))}
    </ul>
  );
}
