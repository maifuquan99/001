"use client";

import { useState } from "react";
import { ActionButton } from "@/components/ActionButton";
import { HelpCardButton } from "@/components/HelpCardButton";
import { PageHero } from "@/components/PageHero";
import { helpMessages } from "@/data/mockData";

export default function HelpCardPage() {
  const [message, setMessage] = useState(helpMessages[0]);

  return (
    <>
      <PageHero
        eyebrow="도움 카드"
        title="말하기 어렵거나 당황했을 때 보여주는 큰 글자 카드"
        description="어르신이 주변 사람에게 바로 보여줄 수 있도록 핵심 요청 문장을 크게 표시합니다."
        image="/images/08_help_card_reference.png"
      />
      <section className="section-pad">
        <div className="container grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-3">
            {helpMessages.map((item) => (
              <HelpCardButton key={item} message={item} selected={item === message} onClick={() => setMessage(item)} />
            ))}
          </div>
          <div className="page-panel panel-pad contrast-surface flex min-h-[420px] flex-col justify-between text-center">
            <p className="section-kicker">큰 글자 미리보기</p>
            <p className="content-title mx-auto max-w-3xl text-[clamp(2.35rem,6vw,4.5rem)]">{message}</p>
            <div>
              <ActionButton label="이 문장 보여주기" message="도움 카드 문장이 화면에 표시되었습니다." />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
