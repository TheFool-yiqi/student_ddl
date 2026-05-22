import { filterTasks, getUniqueCourses } from "../domain/filtering";
import { FilterPanel } from "../components/filter/FilterPanel";
import { TaskList } from "../components/task/TaskList";
import { useTaskStore } from "../store/taskStore";

export function DDLPage() {
  const {
    tasks,
    filter,
    setFilter,
    selectedTaskId,
    setSelectedTaskId,
    completeTask,
    updateTask,
  } = useTaskStore();

  const courses = getUniqueCourses(tasks);
  const filtered = filterTasks(tasks, filter);

  const emptyMessage =
    tasks.length === 0
      ? "还没有 DDL，添加一个任务开始管理。"
      : "没有符合条件的任务。";

  return (
    <div className="space-y-4 md:grid md:grid-cols-[280px_1fr] md:gap-6">
      <FilterPanel value={filter} courses={courses} onChange={setFilter} />
      <TaskList
        tasks={filtered}
        selectedTaskId={selectedTaskId}
        onSelect={setSelectedTaskId}
        onComplete={completeTask}
        onStatusChange={(id, status) => updateTask(id, { status })}
        onProgressChange={(id, progress) => updateTask(id, { progress })}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
