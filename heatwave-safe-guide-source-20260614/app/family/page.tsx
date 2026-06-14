"use client";

import { MapPin, Send, ShieldCheck } from "lucide-react";
import { ActionButton } from "@/components/ActionButton";
import { PageHero } from "@/components/PageHero";
import { useToast } from "@/components/Providers";
import { currentStatus } from "@/data/mockData";

export default function FamilyPage() {
  const { showToast } = useToast();

  return (
    <>
      <PageHero
        eyebrow="가족 안부 확인"
        title="가족이 몸 상태, 위치, 행동 완료 여부를 실시간으로 확인합니다"
        description="고온 위험 단계에서는 어르신이 혼자 조치하지 않도록 가족 확인과 위치 공유를 함께 제공합니다."
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">오늘 안부 상태</p>
            <h2 className="content-title mt-2 text-4xl">{currentStatus.name} 님 {currentStatus.level}</h2>
            <p className="body-copy mt-4">
              고온 위험 단계입니다. 가족에게 하루 1회 이상 안부 확인과 쉼터 이동 여부 확인을 권장합니다.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-cream p-4">
                <p className="font-extrabold text-stone-500">마지막 동기화</p>
                <p className="mt-1 text-2xl font-extrabold">{currentStatus.lastSync}</p>
              </div>
              <div className="rounded-lg bg-cream p-4">
                <p className="font-extrabold text-stone-500">위치</p>
                <p className="mt-1 text-xl font-extrabold leading-7">{currentStatus.location}</p>
              </div>
            </div>
          </article>

          <article className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">빠른 확인</p>
            <div className="mt-5 grid gap-3">
              <button
                className="focus-ring flex min-h-16 items-center justify-between gap-4 rounded-lg bg-orange-50 px-5 py-4 text-left text-lg font-extrabold leading-7 text-ink"
                onClick={() => showToast("안부 확인 메시지가 가족에게 전송되었습니다.")}
                type="button"
              >
                <span className="inline-flex items-center gap-3">
                  <ShieldCheck className="text-ember" />
                  안부 확인 메시지 보내기
                </span>
                <Send />
              </button>
              <button
                className="focus-ring flex min-h-16 items-center justify-between gap-4 rounded-lg bg-mint px-5 py-4 text-left text-lg font-extrabold leading-7 text-ink"
                onClick={() => showToast("현재 위치 공유를 준비합니다.")}
                type="button"
              >
                <span className="inline-flex items-center gap-3">
                  <MapPin className="text-emerald-700" />
                  현재 위치 공유
                </span>
                <Send />
              </button>
              <ActionButton label="복지관 상담 연결" message="복지관 상담 연결을 준비합니다." tone="mint" />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
