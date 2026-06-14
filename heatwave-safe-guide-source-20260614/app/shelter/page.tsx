import { PageHero } from "@/components/PageHero";
import { PlaceCard } from "@/components/PlaceCard";
import { ShelterMap } from "@/components/ShelterMap";
import { shelterPlaces } from "@/data/mockData";

export default function ShelterPage() {
  return (
    <>
      <PageHero
        eyebrow="무더위쉼터"
        title="가까운 쉼터를 찾고 이동 결정을 빠르게 돕습니다"
        description="실제 지도 연동 없이도 위치, 거리, 운영시간을 한눈에 확인할 수 있는 공공 서비스형 모의 지도입니다."
        image="/images/06_shelter_map_reference.png"
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <ShelterMap />
          <div className="grid gap-4">
            {shelterPlaces.map((place) => (
              <PlaceCard key={place.name} {...place} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
