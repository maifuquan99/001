import Image from "next/image";
import { ActionButton } from "@/components/ActionButton";
import { GuideLevelCard } from "@/components/GuideLevelCard";
import { PageHero } from "@/components/PageHero";
import { guideLevels } from "@/data/mockData";
import { sitePath } from "@/lib/sitePath";

export default function GuidePage() {
  return (
    <>
      <PageHero
        eyebrow="행동 가이드"
        title="고온 단계별로 지금 해야 할 일을 크게 보여줍니다"
        description="주의, 위험, 긴급 단계에 따라 물 마시기, 외출 중지, 쉼터 이동, 가족 연락, 119 연결까지 명확히 안내합니다."
        image="/images/05_action_guide_reference.png"
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-3">
          {guideLevels.map((level) => (
            <GuideLevelCard key={level.level} {...level} />
          ))}
        </div>
      </section>
      <section className="section-pad pt-0">
        <div className="container grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="page-panel panel-pad contrast-surface">
            <p className="section-kicker">오늘 핵심 행동</p>
            <h2 className="content-title mt-2 text-3xl">물, 그늘, 연락</h2>
            <p className="body-copy mt-4">몸이 뜨겁거나 어지러우면 실외 활동을 멈추고 즉시 시원한 장소로 이동하세요.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ActionButton label="조치 완료" message="행동 가이드 조치 완료가 기록되었습니다." />
              <ActionButton label="가족에게 알림" message="가족에게 현재 상태 알림을 보냅니다." tone="mint" />
            </div>
          </div>
          <Image
            alt="고온 행동 카드 참고 이미지"
            className="h-full min-h-[320px] rounded-lg object-cover shadow-soft"
            height={820}
            src={sitePath("/images/09_heat_action_card_reference.png")}
            width={1100}
          />
        </div>
      </section>
    </>
  );
}
