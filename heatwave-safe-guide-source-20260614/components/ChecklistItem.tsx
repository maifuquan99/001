"use client";

import { Check } from "lucide-react";

type ChecklistItemProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

export function ChecklistItem({ label, checked, onChange }: ChecklistItemProps) {
  return (
    <label className="contrast-surface flex min-h-20 cursor-pointer items-center gap-4 rounded-lg border border-orange-100 bg-white p-5 text-lg font-semibold leading-8 shadow-soft transition hover:border-orange-200 hover:bg-orange-50/45">
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 ${checked ? "border-ember bg-ember text-white" : "border-orange-200 bg-cream"}`}>
        {checked ? <Check size={22} /> : null}
      </span>
      <input checked={checked} className="sr-only" onChange={onChange} type="checkbox" />
      <span>{label}</span>
    </label>
  );
}
