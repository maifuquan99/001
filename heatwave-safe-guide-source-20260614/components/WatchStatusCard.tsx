import { Battery, HeartPulse, MapPin, ThermometerSun } from "lucide-react";
import { currentStatus } from "@/data/mockData";

export function WatchStatusCard() {
  return (
    <article className="contrast-surface rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-black text-ember">손목시계 동기화</p>
          <h2 className="mt-2 text-3xl font-black">{currentStatus.lastSync}</h2>
        </div>
        <span className="rounded-lg bg-mint px-3 py-2 font-black text-emerald-800">연결됨</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <p className="flex items-center gap-2 rounded-lg bg-cream p-4 font-bold">
          <ThermometerSun className="text-ember" /> 체온 {currentStatus.bodyTemp}
        </p>
        <p className="flex items-center gap-2 rounded-lg bg-cream p-4 font-bold">
          <HeartPulse className="text-ember" /> 심박 {currentStatus.heartRate}
        </p>
        <p className="flex items-center gap-2 rounded-lg bg-cream p-4 font-bold">
          <MapPin className="text-ember" /> 위치 확인
        </p>
        <p className="flex items-center gap-2 rounded-lg bg-cream p-4 font-bold">
          <Battery className="text-ember" /> 배터리 {currentStatus.battery}
        </p>
      </div>
    </article>
  );
}
