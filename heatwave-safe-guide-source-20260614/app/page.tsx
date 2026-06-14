import Image from "next/image";
import { AccessibilityPanel } from "@/components/AccessibilityPanel";
import { DataFlowDiagram } from "@/components/DataFlowDiagram";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { SiteOpeningGate } from "@/components/SiteOpeningGate";
import { WatchDeviceMockup } from "@/components/WatchDeviceMockup";
import { serviceCards } from "@/data/mockData";
import { sitePath } from "@/lib/sitePath";

export default function HomePage() {
  return (
    <SiteOpeningGate>
      <Hero />

      <section className="section-pad">
        <div className="container">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-lg font-black text-ember">핵심 서비스</p>
              <h2 className="text-4xl font-black">위험 판단을 바로 실행 가능한 행동으로</h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-stone-700">
              단순 날씨 정보가 아니라 손목시계 경보, 가족 확인, 쉼터 이동, 긴급 연락까지 이어지는 안전 흐름을 제공합니다.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {serviceCards.map((card) => (
              <ServiceCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/60 py-14">
        <div className="container">
          <DataFlowDiagram />
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <WatchDeviceMockup />
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <AccessibilityPanel />
          <div className="contrast-surface overflow-hidden rounded-lg border border-orange-100 bg-white shadow-soft">
            <Image
              alt="고온안심 서비스 개념 보드"
              className="h-72 w-full object-cover"
              height={720}
              src={sitePath("/images/10_a3_concept_board_reference.png")}
              width={1000}
            />
            <div className="p-6">
              <p className="text-lg font-black text-ember">공공 서비스 컨셉</p>
              <h2 className="mt-2 text-3xl font-black">어르신, 가족, 지역 돌봄기관이 함께 확인</h2>
              <p className="mt-4 text-lg leading-relaxed text-stone-700">
                손목시계는 어르신에게 짧고 큰 행동 안내를 보여주고, 웹 플랫폼은 가족과 지역 관리자가 상태와 조치 완료 여부를 확인할 수 있게 합니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteOpeningGate>
  );
}
