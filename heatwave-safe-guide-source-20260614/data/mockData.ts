import {
  Activity,
  Bell,
  CheckSquare,
  ClipboardList,
  HeartPulse,
  Home,
  Info,
  MapPinned,
  MessageSquareHeart,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  UserRoundCog,
  Watch
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceCardData = {
  title: string;
  desc: string;
  href: string;
  Icon: LucideIcon;
  tone: string;
};

export type WatchScreenData = {
  id: string;
  label: string;
  title: string;
  status: string;
  body: string[];
  primaryAction: string;
  tone: "normal" | "warning" | "danger" | "success";
};

export const navItems: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "손목시계", href: "/watch" },
  { label: "행동 가이드", href: "/guide" },
  { label: "열 안전 카드", href: "/heat-card" },
  { label: "무더위쉼터", href: "/shelter" },
  { label: "긴급 연락", href: "/emergency" },
  { label: "도움 카드", href: "/help-card" },
  { label: "가족 확인", href: "/family" },
  { label: "공지", href: "/notice" },
  { label: "내 정보", href: "/profile" },
  { label: "건강 기록", href: "/health" },
  { label: "체크리스트", href: "/checklist" },
  { label: "시스템", href: "/system" }
];

export const currentStatus = {
  name: "김영자",
  age: 78,
  level: "위험",
  location: "서울시 성북구 정릉동",
  bodyTemp: "섭씨 37.4도",
  heartRate: "분당 102회",
  outdoorTemp: "섭씨 36.2도",
  humidity: "58%",
  steps: "1,248",
  battery: "82%",
  lastSync: "오늘 14:20",
  recommendation: "물 1컵을 마시고 10분 안에 그늘이나 쉼터로 이동하세요."
};

export const serviceCards: ServiceCardData[] = [
  { title: "손목시계 모니터링", desc: "체온, 심박, 위치, 활동 상태를 실시간 확인", href: "/watch", Icon: Watch, tone: "bg-skysoft" },
  { title: "행동 가이드", desc: "주의, 위험, 긴급 단계별 실행 안내", href: "/guide", Icon: ClipboardList, tone: "bg-orange-50" },
  { title: "열 안전 카드", desc: "20개의 고온 안전 표지를 눌러 의미와 행동을 확인", href: "/heat-card", Icon: ShieldCheck, tone: "bg-red-50" },
  { title: "무더위쉼터 지도", desc: "가까운 쉼터와 이동 경로를 한눈에", href: "/shelter", Icon: MapPinned, tone: "bg-mint" },
  { title: "긴급 연락", desc: "가족, 복지관, 119를 큰 버튼으로 연결", href: "/emergency", Icon: PhoneCall, tone: "bg-red-50" },
  { title: "도움 카드", desc: "말하기 어려울 때 보여주는 큰 글자 카드", href: "/help-card", Icon: MessageSquareHeart, tone: "bg-lilac" },
  { title: "가족 안부 확인", desc: "안전 확인, 위치 공유, 조치 완료 확인", href: "/family", Icon: ShieldCheck, tone: "bg-emerald-50" },
  { title: "고온 알림", desc: "오늘 예보와 공공 안내를 모아보기", href: "/notice", Icon: Bell, tone: "bg-yellow-50" },
  { title: "내 정보", desc: "보호자 연락처와 건강 주의사항 관리", href: "/profile", Icon: UserRoundCog, tone: "bg-blue-50" },
  { title: "건강 기록", desc: "매일 증상과 수분 섭취를 간단히 저장", href: "/health", Icon: HeartPulse, tone: "bg-rose-50" },
  { title: "오늘 체크리스트", desc: "고온 대비 행동 완료율 확인", href: "/checklist", Icon: CheckSquare, tone: "bg-violet-50" }
];

export const guideLevels = [
  {
    level: "주의",
    badge: "노란 단계",
    color: "border-yellow-300 bg-yellow-50",
    items: ["목이 마르기 전에도 물을 조금씩 마십니다.", "외출 전 모자와 양산을 준비합니다.", "무리한 운동과 장시간 야외 활동을 줄입니다."]
  },
  {
    level: "위험",
    badge: "주황 단계",
    color: "border-orange-300 bg-orange-50",
    items: ["낮 12시부터 오후 5시까지 외출을 피합니다.", "가까운 무더위쉼터나 냉방 공간으로 이동합니다.", "가족에게 현재 위치와 몸 상태를 알립니다."]
  },
  {
    level: "긴급",
    badge: "빨간 단계",
    color: "border-red-300 bg-red-50",
    items: ["어지러움, 구토, 의식 저하가 있으면 즉시 멈춥니다.", "주변 사람에게 도움 카드나 긴급 도움 화면을 보여줍니다.", "상태가 나빠지면 119에 바로 연락합니다."]
  }
];

export const shelterPlaces = [
  { name: "정릉1동 주민센터 쉼터", address: "성북구 정릉로 123", distance: "350미터", kind: "냉방 쉼터", open: "09:00-18:00" },
  { name: "성북 노인복지관", address: "성북구 솔샘로 45", distance: "620미터", kind: "복지관", open: "08:30-19:00" },
  { name: "북서울 공공도서관", address: "정릉천로 200", distance: "1.1킬로미터", kind: "공공시설", open: "10:00-20:00" },
  { name: "마을 건강센터", address: "아리랑로 88", distance: "1.4킬로미터", kind: "상담 가능", open: "09:00-17:30" }
];

export const emergencyContacts = [
  { name: "딸 이민정", detail: "010-1234-5678", action: "전화하기" },
  { name: "보호자 박준호", detail: "010-9876-5432", action: "전화하기" },
  { name: "성북 노인복지관", detail: "02-123-4567", action: "상담 연결" },
  { name: "119", detail: "응급 구조", action: "119 연결" }
];

export const helpMessages = [
  "너무 더워서 어지럽습니다.",
  "가까운 무더위쉼터로 안내해 주세요.",
  "물을 조금 마실 수 있게 도와주세요.",
  "가족이나 119에 연락해 주세요."
];

export const notices = [
  { title: "서울 전역 폭염 위험 단계", body: "오늘 12시부터 17시까지 야외 활동을 줄이고 냉방 공간에 머무르세요.", date: "2026.06.01" },
  { title: "무더위쉼터 연장 운영", body: "주요 주민센터와 복지관 쉼터가 저녁 7시까지 연장 운영됩니다.", date: "2026.06.01" },
  { title: "고령자 건강 확인 집중 기간", body: "독거 어르신은 하루 1회 이상 가족 또는 이웃과 안부를 확인해 주세요.", date: "2026.05.31" },
  { title: "열 관련 질환 예방 수칙", body: "두통, 어지러움, 메스꺼움이 있으면 즉시 시원한 곳으로 이동하세요.", date: "2026.05.31" }
];

export const checklistItems = [
  "물 한 컵 마시기",
  "낮 시간 외출 피하기",
  "시원한 장소에서 20분 쉬기",
  "가족에게 안부 확인 보내기",
  "손목시계 배터리 확인하기",
  "가까운 무더위쉼터 위치 확인하기"
];

export const healthRecords = [
  "6월 1일 / 주의 필요 / 물 섭취 보통 / 외출 15분",
  "5월 31일 / 양호 / 외출 없음 / 수면 양호",
  "5월 30일 / 양호 / 물 섭취 충분 / 심박 안정"
];

export const watchScreens: WatchScreenData[] = [
  {
    id: "summary",
    label: "현재",
    title: "상태",
    status: "위험",
    body: ["체온 섭씨 37.4도", "심박 분당 102회", "실외 섭씨 36.2도"],
    primaryAction: "조치",
    tone: "warning"
  },
  {
    id: "metrics",
    label: "수치",
    title: "높음",
    status: "주의",
    body: ["심박 102", "체온 높음", "물 필요"],
    primaryAction: "물",
    tone: "warning"
  },
  {
    id: "alert",
    label: "경보",
    title: "즉시",
    status: "위험",
    body: ["쉼터 이동", "그늘로 이동"],
    primaryAction: "이동",
    tone: "danger"
  },
  {
    id: "guide",
    label: "할 일",
    title: "4단계",
    status: "지금",
    body: ["1 물", "2 그늘", "3 휴식", "4 가족"],
    primaryAction: "완료",
    tone: "normal"
  },
  {
    id: "help",
    label: "도움",
    title: "도움",
    status: "요청",
    body: ["너무 더움", "도와주세요"],
    primaryAction: "요청",
    tone: "danger"
  },
  {
    id: "shelter",
    label: "쉼터",
    title: "쉼터",
    status: "350미터",
    body: ["도보 5분", "운영 중"],
    primaryAction: "길안내",
    tone: "success"
  },
  {
    id: "location",
    label: "위치",
    title: "위치",
    status: "전송",
    body: ["가족에게 보냄", "82%"],
    primaryAction: "전송",
    tone: "normal"
  },
  {
    id: "sos",
    label: "긴급",
    title: "긴급 도움",
    status: "119와 가족",
    body: ["길게 누름", "119와 가족"],
    primaryAction: "요청",
    tone: "danger"
  }
];

export const systemFlow = [
  { title: "측정", desc: "손목시계가 체온, 심박, 외부 온도, 활동량, 위치를 수집합니다.", Icon: Activity },
  { title: "판단", desc: "고온 위험과 신체 이상 신호를 함께 분석합니다.", Icon: Info },
  { title: "안내", desc: "시계 화면에 물 마시기, 이동, 연락 같은 행동을 크게 표시합니다.", Icon: Smartphone },
  { title: "확인", desc: "가족 웹 화면에서 상태와 조치 완료 여부를 확인합니다.", Icon: Home },
  { title: "연계", desc: "필요하면 보호자, 복지관, 119로 빠르게 이어집니다.", Icon: PhoneCall }
];
