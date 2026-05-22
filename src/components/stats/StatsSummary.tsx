interface StatsSummaryProps {
  completionRate: number;
  ddlCount?: number;
  completed?: number;
  uncompleted?: number;
  riskCount: number;
  weekMode?: boolean;
}

export function StatsSummary({
  completionRate,
  ddlCount,
  completed,
  uncompleted,
  riskCount,
  weekMode,
}: StatsSummaryProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs text-slate-500">
          {weekMode ? "本周完成率" : "完成率"}
        </p>
        <p className="mt-1 text-2xl font-semibold">{completionRate}%</p>
      </div>
      {weekMode ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">本周 DDL 数</p>
          <p className="mt-1 text-2xl font-semibold">{ddlCount ?? 0}</p>
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">已完成</p>
            <p className="mt-1 text-2xl font-semibold">{completed ?? 0}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">未完成</p>
            <p className="mt-1 text-2xl font-semibold">{uncompleted ?? 0}</p>
          </div>
        </>
      )}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs text-slate-500">高风险 / 逾期</p>
        <p className="mt-1 text-2xl font-semibold text-red-600">{riskCount}</p>
      </div>
    </div>
  );
}
