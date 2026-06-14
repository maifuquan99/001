"use client";

import { Siren } from "lucide-react";
import { EmergencyContactCard } from "@/components/EmergencyContactCard";
import { PageHero } from "@/components/PageHero";
import { useToast } from "@/components/Providers";
import { emergencyContacts } from "@/data/mockData";

export default function EmergencyPage() {
  const { showToast } = useToast();

  return (
    <>
      <PageHero
        eyebrow="긴급 연락"
        title="가족, 복지관, 119를 한 화면에서 크게 연결합니다"
        description="위험 상태에서는 판단 시간을 줄이는 것이 중요합니다. 큰 버튼과 짧은 문장으로 긴급 연락을 지원합니다."
        image="/images/07_emergency_contact_reference.png"
      />
      <section className="section-pad">
        <div className="container">
          <button
            className="focus-ring mb-6 flex min-h-20 w-full items-center justify-center gap-3 rounded-lg bg-safety px-6 py-5 text-2xl font-extrabold leading-8 text-white shadow-soft"
            onClick={() => showToast("긴급 도움 요청 페이지로 이동합니다. 가족과 119 연결을 준비합니다.")}
            type="button"
          >
            <Siren size={32} />
            긴급 도움
          </button>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {emergencyContacts.map((contact) => (
              <EmergencyContactCard key={contact.name} {...contact} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
