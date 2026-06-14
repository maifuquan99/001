"use client";

import { Eye, Mic, SlidersHorizontal, Type } from "lucide-react";
import { useAccessibility } from "@/components/Providers";

export function AccessibilityPanel() {
  const controls = useAccessibility();
  const items = [
    { label: "큰 글자", active: controls.largeText, onClick: controls.toggleLargeText, Icon: Type },
    { label: "고대비", active: controls.highContrast, onClick: controls.toggleHighContrast, Icon: Eye },
    { label: "간단 모드", active: controls.simpleMode, onClick: controls.toggleSimpleMode, Icon: SlidersHorizontal },
    { label: "음성 안내", active: controls.voiceGuide, onClick: controls.toggleVoiceGuide, Icon: Mic }
  ];

  return (
    <section className="contrast-surface rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
      <p className="text-lg font-black text-ember">접근성 설정</p>
      <h2 className="mt-2 text-3xl font-black">어르신이 읽기 쉬운 화면</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map(({ label, active, onClick, Icon }) => (
          <button
            className={`focus-ring flex items-center justify-between rounded-lg border px-4 py-4 text-lg font-black ${
              active ? "border-ember bg-orange-50 text-ember" : "border-orange-100 bg-cream text-ink"
            }`}
            key={label}
            onClick={onClick}
            type="button"
          >
            <span className="inline-flex items-center gap-2">
              <Icon size={22} />
              {label}
            </span>
            <span>{active ? "켜짐" : "꺼짐"}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
