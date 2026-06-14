"use client";

type HelpCardButtonProps = {
  message: string;
  selected: boolean;
  onClick: () => void;
};

export function HelpCardButton({ message, selected, onClick }: HelpCardButtonProps) {
  return (
    <button
      className={`focus-ring min-h-20 rounded-lg border p-5 text-left text-lg font-extrabold leading-8 shadow-soft transition hover:border-orange-200 ${
        selected ? "border-ember bg-orange-50 text-ink" : "border-orange-100 bg-white text-stone-700"
      }`}
      onClick={onClick}
      type="button"
    >
      {message}
    </button>
  );
}
