import { Activity, Battery, HeartPulse, MapPin, ThermometerSun } from "lucide-react";
import { currentStatus } from "@/data/mockData";

export function StatusCard() {
  const metrics = [
    { label: "체온", value: currentStatus.bodyTemp, Icon: ThermometerSun },
    { label: "심박", value: currentStatus.heartRate, Icon: HeartPulse },
    { label: "실외", value: currentStatus.outdoorTemp, Icon: Activity },
    { label: "배터리", value: currentStatus.battery, Icon: Battery }
  ];

  return (
    <aside className="contrast-surface rounded-lg border border-white/50 bg-white/92 p-6 text-ink shadow-soft backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker text-sm">실시간 보호 상태</p>
          <h2 className="content-title mt-2 text-3xl">{currentStatus.name} 님</h2>
        </div>
        <span className="rounded-lg bg-red-100 px-4 py-2 text-lg font-extrabold text-safety">{currentStatus.level}</span>
      </div>
      <div className="mt-5 flex items-center gap-2 rounded-lg bg-cream p-4 font-semibold leading-7 text-stone-700">
        <MapPin className="text-ember" size={20} />
        {currentStatus.location}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {metrics.map(({ label, value, Icon }) => (
          <div className="rounded-lg bg-white p-4 shadow-sm" key={label}>
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-500">
              <Icon size={18} />
              {label}
            </div>
            <p className="mt-2 text-[1.35rem] font-extrabold leading-tight">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 rounded-lg bg-orange-50 p-4 text-lg font-semibold leading-8 text-ink">{currentStatus.recommendation}</p>
    </aside>
  );
}
