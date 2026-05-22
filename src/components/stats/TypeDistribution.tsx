import type { TypeDistribution } from "../../types/task";

export function TypeDistribution({ items }: { items: TypeDistribution[] }) {
  const max = Math.max(...items.map((i) => i.count), 1);

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.type}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{item.type}</span>
            <span className="text-slate-500">{item.count}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-slate-700"
              style={{ width: `${(item.count / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
