import { useState } from "react";
import { AppShell } from "../components/layout/AppShell";
import type { AppView } from "../components/layout/Navigation";
import { SEED_TASKS } from "../data/seedTasks";
import { loadTasks } from "../store/persistence";
import { TaskStoreProvider } from "../store/taskStore";
import { AddTaskPage } from "../pages/AddTaskPage";
import { DDLPage } from "../pages/DDLPage";
import { StatsPage } from "../pages/StatsPage";
import { TodayPage } from "../pages/TodayPage";

function AppContent() {
  const [view, setView] = useState<AppView>("today");

  return (
    <AppShell current={view} onNavigate={setView}>
      {view === "today" && <TodayPage />}
      {view === "ddl" && <DDLPage />}
      {view === "add" && (
        <AddTaskPage onAdded={() => setView("ddl")} />
      )}
      {view === "stats" && <StatsPage />}
    </AppShell>
  );
}

export default function App() {
  const stored = loadTasks();
  const initialTasks = stored.length > 0 ? stored : SEED_TASKS;

  return (
    <TaskStoreProvider initialTasks={initialTasks}>
      <AppContent />
    </TaskStoreProvider>
  );
}
