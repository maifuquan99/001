"use client";

import { useToast } from "@/components/Providers";

export function ActionButton({ label, message, tone = "orange" }: { label: string; message: string; tone?: "orange" | "red" | "mint" }) {
  const { showToast } = useToast();
  const classes = {
    orange: "bg-gradient-to-r from-ember to-safety text-white",
    red: "bg-safety text-white",
    mint: "bg-mint text-emerald-950"
  };

  return (
    <button className={`focus-ring min-h-14 rounded-lg px-5 py-3 text-lg font-extrabold leading-7 shadow-sm ${classes[tone]}`} onClick={() => showToast(message)} type="button">
      {label}
    </button>
  );
}
