import type { ReactNode } from "react";
import type { AppView } from "./Navigation";
import { Navigation } from "./Navigation";

interface AppShellProps {
  current: AppView;
  onNavigate: (view: AppView) => void;
  children: ReactNode;
}

export function AppShell({ current, onNavigate, children }: AppShellProps) {
  return (
    <div className="min-h-screen pb-20 md:pb-6">
      <header className="border-b border-slate-200 bg-white px-4 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              学生 DDL 助手
            </h1>
            <p className="text-sm text-slate-500">
              今天该先做什么，一目了然
            </p>
          </div>
          <a
            href={import.meta.env.VITE_PORTFOLIO_URL ?? "/"}
            className="shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition hover:border-slate-400 hover:text-slate-900"
          >
            返回作品集
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <div className="flex flex-col gap-6 md:flex-row md:gap-8">
          <Navigation current={current} onChange={onNavigate} />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
