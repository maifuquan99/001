"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useState } from "react";
import { sitePath } from "@/lib/sitePath";

export function SiteOpeningGate({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  return (
    <div className="opening-shell">
      <section className={`opening-page ${entered ? "opening-page--hidden" : ""}`} aria-label="웹사이트 시작 화면">
        <div
          className="opening-cover-image"
          style={{ "--opening-cover-image": `url("${sitePath("/images/climate-heat-cover.png")}")` } as CSSProperties}
        />
        <div className="opening-solar-flare" />
        <div className="opening-storm opening-storm--one" />
        <div className="opening-storm opening-storm--two" />
        <div className="opening-heat" />
        <div className="opening-grid" />
        <div className="opening-weather-strip" aria-hidden="true">
          <span>섭씨 42도 고온</span>
          <span>자외선 11 매우 강함</span>
          <span>건조한 바람 시속 28킬로미터</span>
          <span>열 위험 알림</span>
        </div>

        <div className="opening-content opening-content--cover-only">
          <div className="opening-copy">
            <p className="opening-kicker">고온안심 돌봄</p>
            <h1>고온 재난 안전 행동 시스템</h1>
            <p>어르신, 가족, 지역 돌봄 인력을 위한 고온 예보, 쉼터 이동, 건강 확인, 긴급 도움 요청 웹사이트입니다.</p>
            <div className="opening-actions">
              <button className="opening-primary focus-ring" onClick={() => setEntered(true)} type="button">
                <span>웹사이트 열기</span>
                <ArrowRight size={22} />
              </button>
              <Link className="opening-secondary focus-ring" href="/heat-card">
                열 안전 카드 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={`opening-site ${entered ? "opening-site--visible" : ""}`}>{children}</div>
    </div>
  );
}
