import { getTaskStats } from "../domain/statistics";
import { CoursePressureRank } from "../components/stats/CoursePressureRank";
import { PressureCalendar } from "../components/stats/PressureCalendar";
import { StatsSummary } from "../components/stats/StatsSummary";
import { TypeDistribution } from "../components/stats/TypeDistribution";
import { useTaskStore } from "../store/taskStore";

export function StatsPage() {
  const { tasks } = useTaskStore();
  const stats = getTaskStats(tasks);

  return (
    <div className="space-y-6">
      <StatsSummary
        completionRate={stats.completionRate}
        completed={stats.completed}
        uncompleted={stats.uncompleted}
        riskCount={stats.riskCount}
      />

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold">任务类型分布</h2>
        {stats.byType.length === 0 ? (
          <p className="text-sm text-slate-500">暂无数据</p>
        ) : (
          <TypeDistribution items={stats.byType} />
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold">课程压力排行</h2>
        <CoursePressureRank items={stats.byCourse} />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold">未来 7 天 DDL 压力</h2>
        <PressureCalendar days={stats.pressureCalendar} />
      </section>
    </div>
  );
}
