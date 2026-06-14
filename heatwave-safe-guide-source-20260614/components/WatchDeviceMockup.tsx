"use client";

import { Bell, Check, Droplets, HelpCircle, Home, LocateFixed, MapPin, Siren } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { WatchScreen } from "@/components/WatchScreen";
import { useToast } from "@/components/Providers";
import { watchScreens } from "@/data/mockData";

type WatchActionCard = {
  id: string;
  label: string;
  sub: string;
  Icon: LucideIcon;
  color: string;
  surface: string;
};

const actionCards: WatchActionCard[] = [
  { id: "summary", label: "현재", sub: "상태 확인", Icon: MapPin, color: "text-sky-500", surface: "bg-sky-50" },
  { id: "metrics", label: "수치", sub: "수치 정보", Icon: Droplets, color: "text-sky-500", surface: "bg-sky-50" },
  { id: "alert", label: "경보", sub: "경보 알림", Icon: Bell, color: "text-orange-400", surface: "bg-orange-50" },
  { id: "guide", label: "할 일", sub: "할 일 관리", Icon: Check, color: "text-green-600", surface: "bg-green-50" },
  { id: "help", label: "도움", sub: "도움 요청", Icon: HelpCircle, color: "text-violet-500", surface: "bg-violet-50" },
  { id: "shelter", label: "쉼터", sub: "쉼터 안내", Icon: Home, color: "text-green-600", surface: "bg-green-50" },
  { id: "location", label: "위치", sub: "내 위치 확인", Icon: LocateFixed, color: "text-blue-600", surface: "bg-blue-50" },
  { id: "sos", label: "긴급", sub: "긴급 연락", Icon: Siren, color: "text-red-600", surface: "bg-red-50" }
];

export function WatchDeviceMockup() {
  const [activeId, setActiveId] = useState(watchScreens[0].id);
  const { showToast } = useToast();
  const activeScreen = watchScreens.find((screen) => screen.id === activeId) ?? watchScreens[0];

  return (
    <section className="grid items-center gap-14 lg:grid-cols-[0.72fr_1.28fr] xl:gap-18">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="relative mx-auto h-[700px] w-[360px] max-w-full">
          <div className="absolute left-1/2 top-0 h-[160px] w-[190px] -translate-x-1/2 rounded-t-[3rem] bg-gradient-to-r from-zinc-950 via-zinc-800 to-black shadow-inner">
            <div className="absolute inset-4 rounded-t-[2.4rem] bg-[radial-gradient(circle_at_45%_20%,rgba(255,255,255,0.14),transparent_32%),repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_2px,transparent_2px,transparent_5px)]" />
          </div>

          <div className="absolute bottom-0 left-1/2 h-[170px] w-[190px] -translate-x-1/2 rounded-b-[3rem] bg-gradient-to-r from-zinc-950 via-zinc-800 to-black shadow-inner">
            <div className="absolute inset-4 rounded-b-[2.4rem] bg-[radial-gradient(circle_at_45%_80%,rgba(255,255,255,0.12),transparent_32%),repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_2px,transparent_2px,transparent_5px)]" />
          </div>

          <div className="absolute left-1/2 top-1/2 z-10 h-[500px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-[3.2rem] bg-gradient-to-br from-zinc-500 via-zinc-900 to-black p-[0.72rem] shadow-[0_30px_80px_rgba(15,23,42,0.38)]">
            <div className="absolute -right-7 top-[150px] h-[68px] w-7 rounded-r-2xl bg-gradient-to-r from-zinc-700 via-zinc-300 to-zinc-100 shadow-lg" />
            <div
              aria-hidden="true"
              className="absolute -right-10 top-[165px] z-30 h-14 w-8 rounded-r-full border border-zinc-500 bg-zinc-200 shadow-lg"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, #52525b 0px, #52525b 2px, #f4f4f5 2px, #f4f4f5 5px)"
              }}
            />
            <div className="absolute -right-5 top-[270px] h-[88px] w-5 rounded-r-xl bg-gradient-to-r from-zinc-800 to-zinc-500 shadow-lg" />

            <div className="h-full rounded-[2.7rem] bg-gradient-to-br from-zinc-800 via-black to-zinc-900 p-[0.55rem]">
              <div className="relative h-full overflow-hidden rounded-[2.25rem] border border-white/10 bg-black p-3 shadow-inner">
                <div className="pointer-events-none absolute inset-x-8 top-3 z-20 h-20 rounded-full bg-white/14 blur-2xl" />
                <div className="pointer-events-none absolute -right-10 top-4 z-20 h-64 w-28 rotate-12 rounded-full bg-white/10 blur-xl" />
                <WatchScreen screen={activeScreen} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="section-kicker text-2xl">8개 손목시계 화면</p>
        <h2 className="content-title mt-3 text-[clamp(2.4rem,5vw,4rem)]">큰 버튼으로 바로 조작</h2>
        <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:gap-x-10 xl:gap-y-9">
          {actionCards.map(({ id, label, sub, Icon, color, surface }) => {
            const isActive = id === activeId;

            return (
              <button
                className={`focus-ring flex min-h-36 items-center gap-7 rounded-lg border bg-white p-8 text-left shadow-soft transition hover:-translate-y-0.5 ${
                  isActive ? "border-ember bg-orange-50/70 ring-2 ring-ember/40" : "border-orange-100"
                }`}
                key={id}
                onClick={() => {
                  setActiveId(id);
                  showToast(`${label} 화면으로 전환되었습니다.`);
                }}
                type="button"
              >
                <span className={`grid h-20 w-20 shrink-0 place-items-center rounded-full ${surface} ${color}`}>
                  <Icon fill="currentColor" size={64} strokeWidth={id === "sos" ? 0 : 2.25} />
                </span>
                <span className="min-w-0">
                  <span className={`block text-3xl font-extrabold leading-tight ${isActive ? "text-ember" : "text-ink"}`}>{label}</span>
                  <span className="mt-3 block text-xl font-extrabold leading-7 text-stone-500">{sub}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
