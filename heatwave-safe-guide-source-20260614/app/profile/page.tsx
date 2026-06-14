"use client";

import { FormField } from "@/components/FormField";
import { PageHero } from "@/components/PageHero";
import { useAccessibility, useToast } from "@/components/Providers";
import { currentStatus } from "@/data/mockData";

export default function ProfilePage() {
  const { showToast } = useToast();
  const { largeText, toggleLargeText } = useAccessibility();

  return (
    <>
      <PageHero
        eyebrow="내 정보"
        title="긴급 상황에 필요한 기본 정보와 보호자 연락처를 관리합니다"
        description="실제 저장 서버 없이 프론트엔드 상태와 입력 화면으로 구성한 프로필 관리 페이지입니다."
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-2">
          <article className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">기본 정보</p>
            <div className="mt-5 grid gap-4">
              <FormField label="이름" value={currentStatus.name} />
              <FormField label="나이" value={`${currentStatus.age}`} type="number" />
              <FormField label="거주 지역" value={currentStatus.location} />
              <FormField label="주의 질환" value="고혈압, 더위 취약" />
            </div>
          </article>
          <article className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">보호자와 화면 설정</p>
            <div className="mt-5 grid gap-4">
              <FormField label="가족 연락처" value="010-1234-5678" />
              <FormField label="복지관 연락처" value="02-123-4567" />
              <button
                className={`focus-ring min-h-14 rounded-lg border px-5 py-3 text-left text-lg font-extrabold leading-7 ${largeText ? "border-ember bg-orange-50 text-ember" : "border-orange-100 bg-cream text-ink"}`}
                onClick={toggleLargeText}
                type="button"
              >
                큰 글자 모드 {largeText ? "켜짐" : "꺼짐"}
              </button>
              <button
                className="focus-ring min-h-14 rounded-lg bg-gradient-to-r from-ember to-safety px-5 py-3 text-lg font-extrabold leading-7 text-white"
                onClick={() => showToast("내 정보가 저장되었습니다.")}
                type="button"
              >
                저장
              </button>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
