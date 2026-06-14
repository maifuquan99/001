type ProgressBarProps = {
  value: number;
};

export function ProgressBar({ value }: ProgressBarProps) {
  return (
    <div className="h-4 overflow-hidden rounded-lg bg-orange-100" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-lg bg-gradient-to-r from-ember to-safety transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}
