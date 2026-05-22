interface SubtaskListProps {
  subtasks: string[];
}

export function SubtaskList({ subtasks }: SubtaskListProps) {
  if (subtasks.length === 0) {
    return <p className="text-sm text-slate-500">暂无拆解步骤</p>;
  }

  return (
    <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
      {subtasks.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}
