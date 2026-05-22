import type { PressureDay } from "../../types/task";

function intensity(count: number): string {
  if (count === 0) return "bg-slate-100 text-slate-400";
  if (count === 1) return "bg-amber-100 text-amber-900";
  return "bg-red-200 text-red-900";
}

export function PressureCalendar({ days }: { days: PressureDay[] }) {
  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((day) => (
        <div
          key={day.date}
          className={`flex flex-col items-center rounded-lg p-2 text-center text-xs ${intensity(day.count)}`}
        >
          <span className="font-medium">{day.label}</span>
          <span className="mt-1 text-lg font-semibold">{day.count}</span>
        </div>
      ))}
    </div>
  );
}
