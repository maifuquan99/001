import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  title: string;
  desc: string;
  href: string;
  Icon: LucideIcon;
  tone: string;
};

export function ServiceCard({ title, desc, href, Icon, tone }: ServiceCardProps) {
  return (
    <Link className={`focus-ring block min-h-[190px] rounded-lg border border-orange-100 p-5 shadow-soft transition hover:-translate-y-0.5 ${tone}`} href={href}>
      <div className="grid h-11 w-11 place-items-center rounded-lg bg-white text-ember shadow-sm">
        <Icon size={22} />
      </div>
      <h3 className="content-title mt-5 text-[1.32rem]">{title}</h3>
      <p className="mt-2 text-[0.98rem] font-semibold leading-7 text-stone-700">{desc}</p>
    </Link>
  );
}
