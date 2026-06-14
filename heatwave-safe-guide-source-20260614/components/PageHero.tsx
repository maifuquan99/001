import Image from "next/image";
import { sitePath } from "@/lib/sitePath";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative min-h-[420px] overflow-hidden border-b border-orange-100 bg-black text-white md:min-h-[480px]">
      <Image
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
        fill
        priority={false}
        sizes="100vw"
        src={sitePath("/images/climate-heat-cover.png")}
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/78 via-black/44 to-black/10" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/46 via-transparent to-black/18" />
      <div
        aria-hidden
        className="absolute inset-0 z-[3] bg-[linear-gradient(rgba(255,255,255,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.13)_1px,transparent_1px)] bg-[size:54px_54px] opacity-35"
      />
      <div className="container relative z-10 flex min-h-[420px] items-end py-14 md:min-h-[480px] md:py-20">
        <div className="max-w-4xl drop-shadow-[0_3px_20px_rgba(0,0,0,0.45)]">
          <p className="text-base font-extrabold leading-6 text-orange-200 md:text-lg">{eyebrow}</p>
          <h1 className="mt-3 text-[clamp(2.8rem,6vw,5.6rem)] font-extrabold leading-[1.02] text-white">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-orange-50 md:text-2xl md:leading-10">{description}</p>
        </div>
      </div>
    </section>
  );
}
