import { Calendar, ChartColumn, Home, Plus } from "lucide-react";

export type AppView = "today" | "ddl" | "add" | "stats";

const tabs: { id: AppView; label: string; icon: typeof Home }[] = [
  { id: "today", label: "今天", icon: Home },
  { id: "ddl", label: "DDL", icon: Calendar },
  { id: "add", label: "添加", icon: Plus },
  { id: "stats", label: "数据", icon: ChartColumn },
];

interface NavigationProps {
  current: AppView;
  onChange: (view: AppView) => void;
}

function NavButton({
  active,
  label,
  icon: Icon,
  onClick,
  layout,
}: {
  active: boolean;
  label: string;
  icon: typeof Home;
  onClick: () => void;
  layout: "horizontal" | "vertical";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center rounded-lg font-medium transition ${
        layout === "horizontal"
          ? "flex-col gap-0.5 px-3 py-2 text-xs"
          : "w-full gap-2 px-3 py-2.5 text-sm"
      } ${
        active
          ? "bg-slate-900 text-white"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span>{label}</span>
    </button>
  );
}

export function Navigation({ current, onChange }: NavigationProps) {
  return (
    <>
      {/* 桌面端：左侧纵向导航 */}
      <nav
        className="hidden w-36 shrink-0 md:block"
        aria-label="主导航"
      >
        <ul className="flex flex-col gap-1">
          {tabs.map(({ id, label, icon }) => (
            <li key={id}>
              <NavButton
                active={current === id}
                label={label}
                icon={icon}
                layout="vertical"
                onClick={() => onChange(id)}
              />
            </li>
          ))}
        </ul>
      </nav>

      {/* 移动端：底部 Tab */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden"
        aria-label="主导航"
      >
        <ul className="mx-auto flex max-w-lg justify-around px-2 py-2">
          {tabs.map(({ id, label, icon }) => (
            <li key={id}>
              <NavButton
                active={current === id}
                label={label}
                icon={icon}
                layout="horizontal"
                onClick={() => onChange(id)}
              />
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
