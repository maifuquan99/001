"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BellRing, Languages, Menu, Type, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/data/mockData";
import { useAccessibility, useLanguage, useToast } from "@/components/Providers";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { toggleLargeText, largeText } = useAccessibility();
  const { showToast } = useToast();
  const { toggleLanguage, t } = useLanguage();

  const languageLabel = t("언어 전환");
  const textSizeLabel = largeText ? t("기본 글자") : t("큰 글자");
  const alertLabel = t("고온 알림");
  const desktopControlClass =
    "focus-ring inline-flex min-h-14 min-w-[8.25rem] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-base font-extrabold leading-none";
  const mobileControlClass =
    "inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-base font-extrabold leading-none";

  return (
    <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-paper/95 backdrop-blur" data-no-translate>
      <div className="container flex min-h-20 items-center gap-4 py-3">
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-3 text-lg font-extrabold leading-tight text-ink">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-orange-100 text-ember">
            <BellRing size={24} />
          </span>
          <span className="truncate">{t("고온안심 스마트워치 보호 시스템")}</span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link
              className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-extrabold leading-5 transition ${
                pathname === item.href ? "bg-orange-100 text-ember" : "text-stone-700 hover:bg-orange-50"
              }`}
              href={item.href}
              key={item.href}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 2xl:flex">
          <button
            className={`${desktopControlClass} border border-orange-200 bg-white text-ink`}
            onClick={toggleLanguage}
            type="button"
          >
            <Languages className="shrink-0" size={20} />
            <span>{languageLabel}</span>
          </button>
          <button
            className={`${desktopControlClass} border border-orange-200 bg-white text-ink`}
            onClick={toggleLargeText}
            type="button"
          >
            <Type className="shrink-0" size={20} />
            <span>{textSizeLabel}</span>
          </button>
          <button
            className={`${desktopControlClass} bg-gradient-to-r from-ember to-safety text-white`}
            onClick={() => showToast("고온 알림 구독이 신청되었습니다.")}
            type="button"
          >
            <BellRing className="shrink-0" size={20} />
            <span>{alertLabel}</span>
          </button>
        </div>

        <button
          aria-label={t("메뉴 열기")}
          className="focus-ring grid h-12 w-12 place-items-center rounded-lg bg-orange-100 xl:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-orange-100 bg-paper xl:hidden">
          <nav className="container grid gap-2 py-4">
            {navItems.map((item) => (
              <Link
                className={`rounded-lg px-4 py-3 text-lg font-extrabold ${
                  pathname === item.href ? "bg-orange-100 text-ember" : "bg-white text-stone-700"
                }`}
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {t(item.label)}
              </Link>
            ))}
            <div className="grid gap-2 sm:grid-cols-3">
              <button className={`${mobileControlClass} bg-white text-ink`} onClick={toggleLanguage} type="button">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Languages className="shrink-0" size={18} />
                  {languageLabel}
                </span>
              </button>
              <button className={`${mobileControlClass} bg-white text-ink`} onClick={toggleLargeText} type="button">
                <Type className="shrink-0" size={18} />
                <span>{textSizeLabel}</span>
              </button>
              <button
                className={`${mobileControlClass} bg-gradient-to-r from-ember to-safety text-white`}
                onClick={() => showToast("고온 알림 구독이 신청되었습니다.")}
                type="button"
              >
                <BellRing className="shrink-0" size={18} />
                <span>{alertLabel}</span>
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
