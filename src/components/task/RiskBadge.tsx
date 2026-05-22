import type { RiskLevel } from "../../types/task";

const styles: Record<RiskLevel, string> = {
  低风险: "bg-emerald-100 text-emerald-800",
  中风险: "bg-amber-100 text-amber-800",
  高风险: "bg-red-100 text-red-800",
  已逾期: "bg-slate-800 text-white",
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${styles[risk]}`}
    >
      {risk}
    </span>
  );
}
