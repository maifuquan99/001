import { BellRing } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { notices } from "@/data/mockData";

export default function NoticePage() {
  return (
    <>
      <PageHero
        eyebrow="공지와 고온 알림"
        title="오늘의 폭염 안내와 쉼터 운영 정보를 모아봅니다"
        description="어르신과 가족이 같은 정보를 보고 같은 행동을 선택할 수 있도록 공공 안내를 간단히 정리합니다."
      />
      <section className="section-pad">
        <div className="container grid gap-4">
          {notices.map((notice) => (
            <article className="page-panel panel-pad contrast-surface" key={notice.title}>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="section-kicker flex items-center gap-2">
                    <BellRing size={20} />
                    {notice.date}
                  </p>
                  <h2 className="content-title mt-2 text-2xl">{notice.title}</h2>
                </div>
                <span className="rounded-lg bg-orange-50 px-3 py-2 font-extrabold text-ember">확인 필요</span>
              </div>
              <p className="body-copy mt-4">{notice.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
