import { MapPin } from "lucide-react";

export function ShelterMap() {
  const points = [
    { label: "현재", top: "56%", left: "48%", color: "bg-ink" },
    { label: "350미터", top: "34%", left: "62%", color: "bg-ember" },
    { label: "620미터", top: "68%", left: "28%", color: "bg-emerald-600" },
    { label: "1.1킬로미터", top: "23%", left: "28%", color: "bg-sky-600" }
  ];

  return (
    <div className="contrast-surface relative min-h-[420px] overflow-hidden rounded-lg border border-orange-100 bg-[#e8f2e8] shadow-soft">
      <div className="absolute inset-0 map-grid" />
      <div className="absolute left-1/2 top-0 h-full w-8 -translate-x-1/2 bg-white/70" />
      <div className="absolute left-0 top-1/2 h-8 w-full -translate-y-1/2 bg-white/70" />
      <div className="absolute left-[18%] top-0 h-full w-6 rotate-12 bg-white/55" />
      <div className="absolute right-[18%] top-0 h-full w-6 -rotate-12 bg-white/55" />
      {points.map((point) => (
        <div
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
          key={point.label}
          style={{ left: point.left, top: point.top }}
        >
          <span className={`grid h-11 w-11 place-items-center rounded-full text-white shadow-soft ${point.color}`}>
            <MapPin size={24} />
          </span>
          <span className="rounded-lg bg-white px-3 py-1 text-sm font-black shadow-sm">{point.label}</span>
        </div>
      ))}
      <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/90 p-4">
        <p className="font-black text-ink">가장 가까운 쉼터까지 도보 약 5분</p>
        <p className="mt-1 text-stone-700">실제 지도 연동 없이 공공 서비스 화면용으로 구성한 모의 지도입니다.</p>
      </div>
    </div>
  );
}
