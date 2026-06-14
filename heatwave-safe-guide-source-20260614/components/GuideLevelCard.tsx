import { CheckCircle2 } from "lucide-react";

type GuideLevelCardProps = {
  level: string;
  badge: string;
  color: string;
  items: string[];
};

export function GuideLevelCard({ level, badge, color, items }: GuideLevelCardProps) {
  return (
    <article className={`contrast-surface rounded-lg border p-6 shadow-soft ${color}`}>
      <p className="text-sm font-extrabold leading-6 text-stone-600">{badge}</p>
      <h2 className="content-title mt-2 text-3xl">{level}</h2>
      <ul className="mt-5 grid gap-3">
        {items.map((item) => (
          <li className="flex gap-3 rounded-lg bg-white/[0.82] p-4 text-[1.05rem] font-semibold leading-8" key={item}>
            <CheckCircle2 className="mt-1 shrink-0 text-ember" size={22} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
