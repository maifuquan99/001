"use client";

import { FormField } from "@/components/FormField";
import { PageHero } from "@/components/PageHero";
import { useToast } from "@/components/Providers";
import { healthRecords } from "@/data/mockData";

export default function HealthPage() {
  const { showToast } = useToast();

  return (
    <>
      <PageHero
        eyebrow="건강 기록"
        title="오늘의 몸 상태와 고온 위험 신호를 간단히 기록합니다"
        description="체온, 수분 섭취, 어지러움 여부를 기록해 가족 확인 화면과 연결되는 흐름을 보여줍니다."
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">오늘 상태 입력</p>
            <div className="mt-5 grid gap-4">
              <FormField label="체온" value="37.4" type="number" />
              <FormField label="오늘 마신 물" value="4컵" />
              <label className="flex min-h-14 items-center gap-3 rounded-lg bg-cream p-4 text-lg font-semibold leading-7">
                <input className="h-6 w-6" type="checkbox" />
                어지러움이 있습니다
              </label>
              <label className="flex min-h-14 items-center gap-3 rounded-lg bg-cream p-4 text-lg font-semibold leading-7">
                <input className="h-6 w-6" type="checkbox" />
                오늘 외출했습니다
              </label>
              <button
                className="focus-ring min-h-14 rounded-lg bg-gradient-to-r from-ember to-safety px-5 py-3 text-lg font-extrabold leading-7 text-white"
                onClick={() => showToast("오늘 건강 상태가 저장되었습니다.")}
                type="button"
              >
                기록 저장
              </button>
            </div>
          </article>
          <article className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">기록 목록</p>
            <div className="mt-5 grid gap-3">
              {healthRecords.map((record) => (
                <p className="rounded-lg bg-cream p-4 text-lg font-semibold leading-8 text-stone-700" key={record}>
                  {record}
                </p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
