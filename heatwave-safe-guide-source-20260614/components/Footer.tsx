import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-paper py-10">
      <div className="container grid gap-6 text-stone-700 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xl font-black text-ink">고온안심 스마트워치 보호 시스템</p>
          <p className="mt-3 max-w-2xl leading-relaxed">
            스마트워치의 생체 신호와 웹 플랫폼의 가족 확인 기능을 연결해 고령자가 바로 행동할 수 있도록 돕는 공공 안전 서비스 시안입니다.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <Link className="rounded-lg bg-white px-4 py-3 font-bold" href="/system">
            시스템 설명
          </Link>
          <Link className="rounded-lg bg-white px-4 py-3 font-bold" href="/emergency">
            긴급 연락
          </Link>
        </div>
      </div>
    </footer>
  );
}
