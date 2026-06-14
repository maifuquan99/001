import Image from "next/image";
import { DataFlowDiagram } from "@/components/DataFlowDiagram";
import { PageHero } from "@/components/PageHero";
import { sitePath } from "@/lib/sitePath";

export default function SystemPage() {
  return (
    <>
      <PageHero
        eyebrow="시스템 설명"
        title="스마트워치, 가족 웹, 지역 돌봄을 연결하는 고온 안전 구조"
        description="생체 데이터 모니터링을 행동 안내와 확인 체계로 전환해 고령자가 혼자 판단하지 않도록 돕습니다."
        image="/images/03_hero_background_illustration.png"
      />
      <section className="section-pad">
        <div className="container grid gap-6">
          <DataFlowDiagram />
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="contrast-surface rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-black">어르신 단말</h2>
              <p className="mt-3 leading-relaxed text-stone-700">손목시계가 체온, 심박, 외부 온도, 활동량, 위치를 감지하고 즉시 행동 화면을 띄웁니다.</p>
            </article>
            <article className="contrast-surface rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-black">가족 웹</h2>
              <p className="mt-3 leading-relaxed text-stone-700">현재 상태, 위치, 건강 기록, 행동 완료 여부를 확인하고 안부 메시지를 보냅니다.</p>
            </article>
            <article className="contrast-surface rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-black">지역 돌봄</h2>
              <p className="mt-3 leading-relaxed text-stone-700">쉼터 운영 정보와 긴급 연락을 연결해 공공 안전망으로 확장할 수 있습니다.</p>
            </article>
          </div>
          <Image
            alt="고온안심 서비스 컨셉 보드"
            className="max-h-[620px] w-full rounded-lg object-cover shadow-soft"
            height={1200}
            src={sitePath("/images/10_a3_concept_board_reference.png")}
            width={1600}
          />
        </div>
      </section>
    </>
  );
}
