import { getUniqueCourses } from "../domain/filtering";
import { TaskForm } from "../components/task/TaskForm";
import { useTaskStore } from "../store/taskStore";

interface AddTaskPageProps {
  onAdded?: () => void;
}

export function AddTaskPage({ onAdded }: AddTaskPageProps) {
  const { tasks, addTask } = useTaskStore();
  const courses = getUniqueCourses(tasks);

  return (
    <div className="max-w-lg">
      <TaskForm
        courseSuggestions={courses}
        onSubmit={addTask}
        onSuccess={onAdded}
      />
    </div>
  );
}
