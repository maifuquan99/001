import Image from "next/image";
import Link from "next/link";
import { StatusCard } from "@/components/StatusCard";
import { sitePath } from "@/lib/sitePath";

export function Hero() {
  return (
    <section className="relative min-h-[720px] overflow-hidden">
      <Image
        alt="햇빛이 강한 공원에서 어르신을 보호하는 고온 안전 서비스 장면"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        priority
        src={sitePath("/images/02_hero_background_realistic.png")}
        fill
        sizes="100vw"
      />
      <div className="hero-mask absolute inset-0 z-10" />
      <div className="container relative z-20 grid min-h-[720px] items-center gap-8 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-3xl text-white">
          <p className="mb-4 text-xl font-black text-orange-100">고령자 고온 위험을 행동으로 바꾸는 공공 안전 플랫폼</p>
          <h1 className="text-5xl font-black leading-tight md:text-6xl">고온안심 스마트워치 보호 시스템</h1>
          <p className="mt-6 text-xl leading-relaxed text-orange-50">
            스마트워치가 체온, 심박, 외부 온도, 활동량과 위치를 감지하고 웹 플랫폼이 가족 확인, 쉼터 안내, 건강 기록, 긴급 연락을 이어줍니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="focus-ring rounded-lg bg-gradient-to-r from-ember to-safety px-6 py-4 text-lg font-black text-white shadow-soft" href="/watch">
              손목시계 화면 보기
            </Link>
            <Link className="focus-ring rounded-lg bg-white px-6 py-4 text-lg font-black text-ink shadow-soft" href="/guide">
              행동 가이드 확인
            </Link>
          </div>
        </div>
        <StatusCard />
      </div>
    </section>
  );
}
