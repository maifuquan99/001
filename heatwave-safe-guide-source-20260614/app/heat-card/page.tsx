import { HeatSafetyCardSystem } from "@/components/HeatSafetyCardSystem";
import { PageHero } from "@/components/PageHero";

export default function HeatCardPage() {
  return (
    <>
      <PageHero
        eyebrow="열 안전 카드"
        title="스무 개 안전 표지로 고온 행동 시각 시스템을 만듭니다"
        description="고온 예보, 몸 상태, 물 마시기와 냉각, 쉼터 위치, 가족 확인, 긴급 도움 요청을 누를 수 있고 설명할 수 있는 안전 표지로 정리합니다."
        image="/images/09_heat_action_card_reference.png"
      />
      <HeatSafetyCardSystem />
    </>
  );
}
