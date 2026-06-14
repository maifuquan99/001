"use client";

import { useMemo, useState } from "react";
import { ChecklistItem } from "@/components/ChecklistItem";
import { PageHero } from "@/components/PageHero";
import { ProgressBar } from "@/components/ProgressBar";
import { useToast } from "@/components/Providers";
import { checklistItems } from "@/data/mockData";

export default function ChecklistPage() {
  const [checked, setChecked] = useState<string[]>([]);
  const { showToast } = useToast();
  const progress = useMemo(() => Math.round((checked.length / checklistItems.length) * 100), [checked]);

  return (
    <>
      <PageHero
        eyebrow="오늘 체크리스트"
        title="고온 위험 정보를 하루 행동 목록으로 바꿉니다"
        description="완료한 항목을 체크하면 진행률이 자동으로 업데이트되어 가족과 본인이 같은 상태를 이해할 수 있습니다."
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">실천 진행률</p>
            <p className="content-title mt-3 text-5xl">{progress}%</p>
            <div className="mt-5">
              <ProgressBar value={progress} />
            </div>
            <button
              className="focus-ring mt-6 min-h-14 w-full rounded-lg bg-gradient-to-r from-ember to-safety px-5 py-3 text-lg font-extrabold leading-7 text-white"
              onClick={() => showToast("오늘 체크리스트가 가족 확인 화면에 공유되었습니다.")}
              type="button"
            >
              가족에게 공유
            </button>
          </aside>
          <div className="grid gap-3">
            {checklistItems.map((item) => (
              <ChecklistItem
                checked={checked.includes(item)}
                key={item}
                label={item}
                onChange={() =>
                  setChecked((value) => (value.includes(item) ? value.filter((entry) => entry !== item) : [...value, item]))
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
