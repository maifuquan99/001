"use client";

import {
  Activity,
  Ambulance,
  Battery,
  BellRing,
  CircleHelp,
  Clock,
  Droplets,
  Fan,
  Footprints,
  GlassWater,
  HeartPulse,
  House,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Siren,
  Snowflake,
  Sun,
  ThermometerSun,
  Umbrella,
  UserCheck,
  Wind,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";

type SafetySign = {
  id: string;
  code: string;
  title: string;
  category: string;
  meaning: string;
  action: string;
  Icon: LucideIcon;
  tone: string;
};

const safetySigns: SafetySign[] = [
  {
    id: "heat-warning",
    code: "01",
    title: "고온 예보",
    category: "예보",
    meaning: "오늘 기온이 어르신 고위험 구간에 들어가 외출을 줄이고 확인 주기를 높여야 합니다.",
    action: "손목시계 온도를 확인하고 알림을 켠 뒤 가족에게 상태 확인을 요청합니다.",
    Icon: ThermometerSun,
    tone: "border-red-200 bg-red-50 text-red-700"
  },
  {
    id: "danger-time",
    code: "02",
    title: "위험 시간",
    category: "예보",
    meaning: "낮 열두 시부터 오후 다섯 시까지는 열 노출 위험이 가장 높은 시간입니다.",
    action: "야외 활동은 아침이나 저녁으로 옮기고 꼭 나가야 하면 머무는 시간을 줄입니다.",
    Icon: Clock,
    tone: "border-orange-200 bg-orange-50 text-orange-700"
  },
  {
    id: "strong-sun",
    code: "03",
    title: "강한 햇빛",
    category: "예보",
    meaning: "직사광선은 체감 온도와 피부 온도를 빠르게 높입니다.",
    action: "그늘진 길을 고르고 모자를 쓰며 열린 공간에 오래 서 있지 않습니다.",
    Icon: Sun,
    tone: "border-yellow-200 bg-yellow-50 text-yellow-700"
  },
  {
    id: "drink-water",
    code: "04",
    title: "물 마시기",
    category: "행동",
    meaning: "어르신은 갈증을 늦게 느낄 수 있어 탈수와 어지러움 위험이 커집니다.",
    action: "이십 분에서 삼십 분마다 조금씩 물을 마시고 갈증을 기다리지 않습니다.",
    Icon: GlassWater,
    tone: "border-sky-200 bg-sky-50 text-sky-700"
  },
  {
    id: "cool-air",
    code: "05",
    title: "환기 유지",
    category: "행동",
    meaning: "공기가 움직이면 답답한 열감과 몸의 열 부담을 줄일 수 있습니다.",
    action: "선풍기나 냉방기를 켜고 실내 공기가 순환되도록 합니다.",
    Icon: Fan,
    tone: "border-cyan-200 bg-cyan-50 text-cyan-700"
  },
  {
    id: "cool-down",
    code: "06",
    title: "빠른 냉각",
    category: "행동",
    meaning: "열감이나 가벼운 불편함이 생기면 먼저 몸을 식혀야 합니다.",
    action: "젖은 수건으로 목, 겨드랑이, 손목을 닦고 필요하면 샤워로 식힙니다.",
    Icon: Snowflake,
    tone: "border-blue-200 bg-blue-50 text-blue-700"
  },
  {
    id: "shade",
    code: "07",
    title: "그늘 찾기",
    category: "행동",
    meaning: "직사광선을 벗어나면 열 부담을 눈에 띄게 낮출 수 있습니다.",
    action: "나무 그늘, 정자, 상가, 주민센터 같은 시원한 공간으로 이동합니다.",
    Icon: Umbrella,
    tone: "border-emerald-200 bg-emerald-50 text-emerald-700"
  },
  {
    id: "less-walk",
    code: "08",
    title: "걷기 줄이기",
    category: "행동",
    meaning: "고온에서 오래 걷는 것은 심박을 올리고 탈수를 빠르게 만듭니다.",
    action: "이동을 짧게 나누고 십 분마다 멈춰 쉬는 시간을 둡니다.",
    Icon: Footprints,
    tone: "border-lime-200 bg-lime-50 text-lime-700"
  },
  {
    id: "heart-rate",
    code: "09",
    title: "심박 이상",
    category: "몸 상태",
    meaning: "심박이 계속 높으면 몸이 열 부담을 받고 있다는 신호일 수 있습니다.",
    action: "바로 앉아 쉬고 물을 마신 뒤 가족이 손목시계 수치를 확인합니다.",
    Icon: HeartPulse,
    tone: "border-rose-200 bg-rose-50 text-rose-700"
  },
  {
    id: "body-signal",
    code: "10",
    title: "몸 불편",
    category: "몸 상태",
    meaning: "어지러움, 메스꺼움, 무기력, 땀 이상은 열 손상 신호일 수 있습니다.",
    action: "활동을 멈추고 그늘로 이동하며 증상이 심해지면 즉시 도움을 요청합니다.",
    Icon: Activity,
    tone: "border-pink-200 bg-pink-50 text-pink-700"
  },
  {
    id: "dehydration",
    code: "11",
    title: "탈수 위험",
    category: "몸 상태",
    meaning: "입 마름, 진한 소변, 피부 건조는 몸에 물이 부족하다는 신호입니다.",
    action: "물을 보충하고 술이나 단 음료를 많이 마시지 않습니다.",
    Icon: Droplets,
    tone: "border-teal-200 bg-teal-50 text-teal-700"
  },
  {
    id: "fatigue",
    code: "12",
    title: "체력 저하",
    category: "몸 상태",
    meaning: "고온 속 피로는 판단력과 움직임을 함께 떨어뜨립니다.",
    action: "집안일이나 밭일을 멈추고 앉아서 몸 상태가 회복될 때까지 쉽니다.",
    Icon: Zap,
    tone: "border-amber-200 bg-amber-50 text-amber-700"
  },
  {
    id: "call-family",
    code: "13",
    title: "가족 연락",
    category: "도움",
    meaning: "가족 확인은 어르신이 위험을 혼자 견디지 않도록 막아 줍니다.",
    action: "현재 위치, 체온, 심박, 알림 단계를 가족에게 보냅니다.",
    Icon: PhoneCall,
    tone: "border-violet-200 bg-violet-50 text-violet-700"
  },
  {
    id: "neighbor-check",
    code: "14",
    title: "이웃 확인",
    category: "도움",
    meaning: "혼자 사는 어르신은 이웃이나 지역 담당자의 현장 확인이 필요합니다.",
    action: "가까운 연락처에 방문 확인을 요청하고 물과 실내 온도를 함께 확인합니다.",
    Icon: UserCheck,
    tone: "border-indigo-200 bg-indigo-50 text-indigo-700"
  },
  {
    id: "emergency",
    code: "15",
    title: "긴급 구조",
    category: "도움",
    meaning: "의식 저하, 쓰러짐, 경련은 즉시 구조가 필요한 상황입니다.",
    action: "바로 일일구에 전화하고 구조대가 올 때까지 통화를 유지합니다.",
    Icon: Siren,
    tone: "border-red-300 bg-red-100 text-red-800"
  },
  {
    id: "medical-help",
    code: "16",
    title: "의료 지원",
    category: "도움",
    meaning: "만성질환이 있는 어르신은 고온에서 심한 합병증이 생길 수 있습니다.",
    action: "의료기관이나 보건소에 증상과 복용 중인 약을 설명합니다.",
    Icon: Ambulance,
    tone: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700"
  },
  {
    id: "shelter",
    code: "17",
    title: "쉼터 이동",
    category: "위치",
    meaning: "무더위쉼터는 고온 상황에서 우선 이동해야 하는 안전 공간입니다.",
    action: "지도에서 가장 가까운 주민센터, 복지관, 실내 공공 공간을 선택합니다.",
    Icon: House,
    tone: "border-green-200 bg-green-50 text-green-700"
  },
  {
    id: "location",
    code: "18",
    title: "현재 위치",
    category: "위치",
    meaning: "정확한 위치는 가족, 지역 담당자, 구조 인력이 어르신을 빨리 찾게 합니다.",
    action: "현재 위치를 공유하고 직사광선이나 도로에서 멀리 떨어져 있는지 확인합니다.",
    Icon: MapPin,
    tone: "border-stone-200 bg-stone-50 text-stone-700"
  },
  {
    id: "battery",
    code: "19",
    title: "기기 전원",
    category: "기기",
    meaning: "전원이 부족하면 확인, 알림, 도움 요청 기능이 끊길 수 있습니다.",
    action: "삼십 퍼센트 아래에서는 충전을 알리고 외출 전 손목시계 전원을 확인합니다.",
    Icon: Battery,
    tone: "border-slate-200 bg-slate-50 text-slate-700"
  },
  {
    id: "alert-ready",
    code: "20",
    title: "알림 켜기",
    category: "기기",
    meaning: "알림이 켜져 있어야 위험 변화가 어르신과 가족에게 제때 전달됩니다.",
    action: "고온 알림, 심박 알림, 위치 공유, 긴급 도움 요청이 켜져 있는지 확인합니다.",
    Icon: BellRing,
    tone: "border-purple-200 bg-purple-50 text-purple-700"
  }
];

const categorySummary = ["예보", "행동", "몸 상태", "도움", "위치", "기기"];

export function HeatSafetyCardSystem() {
  const [selected, setSelected] = useState<SafetySign>(safetySigns[0]);
  const SelectedIcon = selected.Icon;

  return (
    <section className="section-pad">
      <div className="container grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">스무 개 안전 표지</p>
              <h2 className="content-title mt-2 text-[clamp(2rem,4vw,3.3rem)]">열 안전 카드 시각 시스템</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categorySummary.map((category) => (
                <span className="rounded-md border border-orange-100 bg-white px-3 py-2 text-sm font-extrabold text-stone-700" key={category}>
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {safetySigns.map((sign) => {
              const Icon = sign.Icon;
              const active = selected.id === sign.id;

              return (
                <button
                  aria-pressed={active}
                  className={`focus-ring min-h-[164px] rounded-lg border p-4 text-left shadow-soft transition hover:-translate-y-0.5 ${
                    sign.tone
                  } ${active ? "ring-4 ring-orange-300" : ""}`}
                  key={sign.id}
                  onClick={() => setSelected(sign)}
                  type="button"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-md bg-white/80 px-2 py-1 text-xs font-extrabold">{sign.code}</span>
                    <span className="rounded-md bg-white/70 px-2 py-1 text-xs font-bold">{sign.category}</span>
                  </div>
                  <div className="mt-4 grid h-14 w-14 place-items-center rounded-lg bg-white/90">
                    <Icon size={30} strokeWidth={2.4} />
                  </div>
                  <h3 className="content-title mt-4 text-xl">{sign.title}</h3>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="page-panel panel-pad contrast-surface sticky top-28 h-fit">
          <div className={`inline-flex items-center gap-3 rounded-lg border px-4 py-3 ${selected.tone}`}>
            <SelectedIcon size={32} strokeWidth={2.4} />
            <div>
              <p className="text-sm font-extrabold leading-6">
                {selected.code} / {selected.category}
              </p>
              <h3 className="content-title text-2xl">{selected.title}</h3>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <div className="rounded-lg bg-cream p-5">
              <p className="flex items-center gap-2 text-sm font-extrabold text-ember">
                <CircleHelp size={18} />
                표지 의미
              </p>
              <p className="body-copy mt-3">{selected.meaning}</p>
            </div>
            <div className="rounded-lg bg-mint p-5">
              <p className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
                <ShieldCheck size={18} />
                권장 행동
              </p>
              <p className="body-copy mt-3">{selected.action}</p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-dashed border-orange-200 p-5">
            <p className="font-extrabold text-ink">설계 규칙</p>
            <p className="mt-2 leading-8 text-stone-700">
              각 표지는 숫자, 범주 색, 핵심 그림, 짧은 제목으로 구성되며 웹, 손목시계 알림, 안내 스티커, 포스터, 어르신 행동 카드에 함께 사용할 수 있습니다.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
