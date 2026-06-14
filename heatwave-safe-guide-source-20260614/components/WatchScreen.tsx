import {
  BatteryFull,
  ChevronRight,
  Crosshair,
  Footprints,
  Heart,
  LocateFixed,
  MapPin,
  Navigation,
  Snowflake,
  Sun,
  Thermometer,
  TriangleAlert
} from "lucide-react";
import type { ReactNode } from "react";
import type { WatchScreenData } from "@/data/mockData";
import { sitePath } from "@/lib/sitePath";

type WatchScreenProps = {
  screen: WatchScreenData;
};

const toneClasses = {
  normal: "from-slate-950 via-black to-slate-950 text-white",
  warning: "from-slate-950 via-black to-slate-950 text-white",
  danger: "from-red-950 via-black to-slate-950 text-white",
  success: "from-emerald-950 via-black to-slate-950 text-white"
};

const shelterMarkers = [
  { top: "24%", left: "42%" },
  { top: "45%", left: "80%" },
  { top: "64%", left: "42%" }
];

function MetricTile({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 shrink-0 place-items-center text-red-400">{icon}</span>
        <span className="text-base font-extrabold leading-tight text-white/78">{label}</span>
      </div>
      <p className="mt-2 whitespace-nowrap text-[1.35rem] font-extrabold leading-tight">{value}</p>
    </div>
  );
}

function WatchTopBar({ title }: { title: string }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr_4.5rem] items-center gap-2 text-lg font-extrabold text-white">
      <span className="text-left">14:20</span>
      <span className="min-w-0 truncate text-center">{title}</span>
      <span className="inline-flex items-center justify-end gap-1">
        82%
        <BatteryFull className="text-green-400" size={24} />
      </span>
    </div>
  );
}

function ReferenceMapFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mt-5 h-[300px] overflow-hidden rounded-2xl border border-white/12 bg-white shadow-inner">
      <img
        alt="무더위쉼터 지도 참고 이미지"
        className="absolute h-auto max-w-none"
        src={sitePath("/images/shelter-map-reference.png")}
        style={{ left: "50%", top: "-10.7rem", transform: "translateX(-50%)", width: "150%" }}
      />
      <div className="absolute inset-0 bg-white/10" />
      {children}
    </div>
  );
}

function SmallShelterMarker({ top, left }: { top: string; left: string }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ top, left }}>
      <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-emerald-600 text-white shadow-lg">
        <Snowflake size={16} />
      </span>
      <span className="absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-1.5 py-0.5 text-[10px] font-black text-black shadow">
        쉼터
      </span>
    </div>
  );
}

function SmallCurrentLocation({ compact = false }: { compact?: boolean }) {
  return (
    <div className="absolute left-1/2 top-[52%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
      <span className="rounded-md bg-blue-600 px-2 py-1 text-xs font-black text-white shadow-lg">내 위치</span>
      <span className={`${compact ? "h-9 w-9 border-[6px]" : "h-11 w-11 border-8"} mt-1 grid place-items-center rounded-full border-white bg-blue-600 shadow-xl`}>
        <span className="h-2.5 w-2.5 rounded-full bg-white" />
      </span>
    </div>
  );
}

function ShelterMapScreen() {
  return (
    <div className="flex h-full flex-col rounded-[1.75rem] bg-black p-5 text-white">
      <WatchTopBar title="쉼터 지도" />
      <ReferenceMapFrame>
        {shelterMarkers.map((marker) => (
          <SmallShelterMarker key={`${marker.top}-${marker.left}`} {...marker} />
        ))}
        <SmallCurrentLocation compact />
        <button className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-white text-slate-900 shadow-lg" type="button">
          <Crosshair size={25} />
        </button>
      </ReferenceMapFrame>
      <button className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-white px-4 py-4 text-[1.65rem] font-extrabold leading-tight text-black" type="button">
        <Navigation className="text-blue-600" fill="currentColor" size={34} />
        길안내
      </button>
    </div>
  );
}

function LocationMapScreen() {
  return (
    <div className="flex h-full flex-col rounded-[1.75rem] bg-black p-5 text-white">
      <WatchTopBar title="내 위치" />
      <ReferenceMapFrame>
        <div className="absolute left-1/2 top-[52%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-500/20">
            <MapPin className="text-blue-600 drop-shadow-lg" fill="currentColor" size={50} />
          </span>
          <span className="-mt-1 rounded-md bg-blue-600 px-3 py-1 text-sm font-black text-white shadow-lg">내 위치</span>
        </div>
        <button className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/80 text-slate-900 shadow-lg backdrop-blur" type="button">
          <LocateFixed size={25} />
        </button>
      </ReferenceMapFrame>
      <button className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-white px-4 py-4 text-[1.65rem] font-extrabold leading-tight text-black" type="button">
        위치 공유
      </button>
    </div>
  );
}

export function WatchScreen({ screen }: WatchScreenProps) {
  if (screen.id === "shelter") {
    return <ShelterMapScreen />;
  }

  if (screen.id === "location") {
    return <LocationMapScreen />;
  }

  if (screen.id === "summary") {
    return (
      <div className="flex h-full flex-col rounded-[1.75rem] bg-black p-5 text-white">
        <WatchTopBar title="" />

        <div className="mt-5">
          <p className="text-2xl font-extrabold">현재 상태</p>
          <div className="mt-3 flex items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 px-4 py-4 shadow-lg">
            <TriangleAlert fill="white" className="text-white" size={52} />
            <span className="text-5xl font-extrabold">위험</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <MetricTile icon={<Heart fill="currentColor" size={28} />} label="심박" value="102" />
          <MetricTile icon={<Thermometer size={28} />} label="체온" value="섭씨 37.4도" />
          <MetricTile icon={<Sun size={28} />} label="외부온도" value="섭씨 36.2도" />
          <MetricTile icon={<Footprints size={28} />} label="활동상태" value="외출 중" />
        </div>

        <button className="mt-auto flex items-center justify-center gap-3 rounded-2xl bg-white px-4 py-4 text-[1.65rem] font-extrabold leading-tight text-black" type="button">
          행동 보기
          <ChevronRight size={34} />
        </button>
      </div>
    );
  }

  return (
    <div className={`flex h-full flex-col justify-between rounded-[1.75rem] bg-gradient-to-b p-5 ${toneClasses[screen.tone]}`}>
      <div>
        <div className="flex items-center justify-between text-xl font-extrabold opacity-90">
          <span>14:20</span>
          <span>82%</span>
        </div>
        <p className="mt-5 text-2xl font-extrabold opacity-90">{screen.label}</p>
        <h2 className="mt-2 text-[3.25rem] font-extrabold leading-tight tracking-normal">{screen.title}</h2>
        <p className="mt-4 inline-flex rounded-xl bg-white/14 px-4 py-2 text-2xl font-extrabold">{screen.status}</p>
      </div>
      <div className="grid gap-3">
        {screen.body.map((line) => (
          <p className="rounded-xl bg-white/12 px-4 py-3 text-[1.35rem] font-extrabold leading-8" key={line}>
            {line}
          </p>
        ))}
      </div>
      <button className="rounded-2xl bg-white px-4 py-4 text-[1.65rem] font-extrabold leading-tight text-slate-950" type="button">
        {screen.primaryAction}
      </button>
    </div>
  );
}
