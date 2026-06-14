"use client";

import { PhoneCall } from "lucide-react";
import { useToast } from "@/components/Providers";

type EmergencyContactCardProps = {
  name: string;
  detail: string;
  action: string;
};

export function EmergencyContactCard({ name, detail, action }: EmergencyContactCardProps) {
  const { showToast } = useToast();

  return (
    <article className="page-panel panel-pad contrast-surface flex h-full flex-col">
      <h3 className="content-title text-2xl">{name}</h3>
      <p className="mt-2 text-lg font-semibold leading-7 text-stone-700">{detail}</p>
      <button
        className="focus-ring mt-auto inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-ember to-safety px-5 py-4 text-lg font-extrabold text-white"
        onClick={() => showToast(`${name} ${action}을 준비합니다.`)}
        type="button"
      >
        <PhoneCall size={22} />
        {action}
      </button>
    </article>
  );
}
