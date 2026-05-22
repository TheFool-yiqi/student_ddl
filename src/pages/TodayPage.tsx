import { getTodayTopTasks } from "../domain/recommendation";
import { getRiskLevel } from "../domain/risk";
import { getWeekOverviewStats } from "../domain/statistics";
import { StatsSummary } from "../components/stats/StatsSummary";
import { SubtaskList } from "../components/task/SubtaskList";
import { TaskCard } from "../components/task/TaskCard";
import { useTaskStore } from "../store/taskStore";

export function TodayPage() {
  const {
    tasks,
    selectedTaskId,
    setSelectedTaskId,
    completeTask,
    updateTask,
  } = useTaskStore();

  const weekStats = getWeekOverviewStats(tasks);
  const topTasks = getTodayTopTasks(tasks);
  const selected =
    topTasks.find((t) => t.id === selectedTaskId) ?? topTasks[0] ?? null;

  const fiveMinText = (() => {
    if (tasks.filter((t) => t.status !== "已完成").length === 0) {
      return "还没有待办，去添加一个 DDL 吧";
    }
    const top = topTasks[0];
    if (!top) {
      return "今日推荐已清空，试试标记其他任务或添加新 DDL";
    }
    if (top.subtasks.length === 0) {
      return "暂无拆解步骤，可在 DDL 页查看任务详情";
    }
    return top.subtasks[0];
  })();

  if (tasks.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        还没有 DDL，添加一个任务开始管理。
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <StatsSummary
        weekMode
        completionRate={weekStats.completionRate}
        ddlCount={weekStats.ddlCount}
        riskCount={weekStats.riskCount}
      />

      <section>
        <h2 className="mb-3 text-base font-semibold">今日最重要 3 件事</h2>
        {topTasks.length === 0 ? (
          <p className="text-sm text-slate-500">暂无待办推荐</p>
        ) : (
          <ul className="space-y-3">
            {topTasks.map((task) => (
              <li key={task.id}>
                <TaskCard
                  task={task}
                  risk={getRiskLevel(task)}
                  selected={selected?.id === task.id}
                  onSelect={setSelectedTaskId}
                  onComplete={completeTask}
                  onStatusChange={(id, status) => updateTask(id, { status })}
                  onProgressChange={(id, progress) => updateTask(id, { progress })}
                  showControls={false}
                />
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTaskId(task.id)}
                    className="text-xs text-slate-600 underline"
                  >
                    查看拆解
                  </button>
                  <button
                    type="button"
                    onClick={() => completeTask(task.id)}
                    className="text-xs font-medium text-slate-900"
                  >
                    标记完成
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-amber-50 p-4">
        <h2 className="text-sm font-semibold text-amber-900">5 分钟启动</h2>
        <p className="mt-2 text-sm text-amber-950">{fiveMinText}</p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-2 text-sm font-semibold">任务拆解预览</h2>
        {selected ? (
          <>
            <p className="text-sm font-medium text-slate-800">{selected.title}</p>
            <div className="mt-3">
              <SubtaskList subtasks={selected.subtasks} />
            </div>
          </>
        ) : (
          <p className="text-sm text-slate-500">选择上方任务查看拆解步骤</p>
        )}
      </section>
    </div>
  );
}
