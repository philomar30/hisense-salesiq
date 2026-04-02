interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label }: ProgressBarProps) {
  const percentage = Math.min((current / total) * 100, 100);
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-sm text-muted-foreground mb-1">
          <span>{label}</span>
          <span>{current}/{total}</span>
        </div>
      )}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-purple-400 rounded-full progress-bar"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
