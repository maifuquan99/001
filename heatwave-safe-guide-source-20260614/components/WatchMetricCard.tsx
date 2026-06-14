type WatchMetricCardProps = {
  label: string;
  value: string;
  note: string;
};

export function WatchMetricCard({ label, value, note }: WatchMetricCardProps) {
  return (
    <article className="contrast-surface rounded-lg border border-orange-100 bg-white p-5 shadow-soft">
      <p className="font-black text-stone-500">{label}</p>
      <p className="mt-2 text-3xl font-black text-ink">{value}</p>
      <p className="mt-2 font-bold text-stone-700">{note}</p>
    </article>
  );
}
