"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { CLINIC_INFO } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export function AboutPhilosophySection() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <div className="aspect-[3/4] overflow-hidden bg-surface">
            <img
              src="/images/founder-portrait.jpg"
              alt="Философия Swetlan Aesthetics"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-5 -right-5 bg-sage border border-sage-border px-6 py-4 max-w-[240px]">
            <p className="font-serif italic text-sm text-brand leading-snug">
              «Каждая деталь продумана для максимального комфорта и эффективности процедур»
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2.5">
            {CLINIC_INFO.subBrand}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
            Мы выросли из одного кабинета в современный центр эстетики в РБ
          </h2>

          <div className="mt-6 space-y-4 text-[15px] text-ink-soft leading-[1.7] max-w-[620px]">
            <p>
              Качественные процедуры актуальны всегда и для всех: в молодом возрасте задачи одни, а во взрослом — другие. Наши клиенты могут быть уверены в высочайшем качестве услуг и персонализированном подходе вне зависимости от того, с каким запросом они приходят.
            </p>
            <p>
              Мы используем только лицензионное оборудование — аппарат коррекции фигуры{" "}
              <span className="text-ink font-medium">Sfera Tube</span>, солярий{" "}
              <span className="text-ink font-medium">MegaSun</span> с коллагеновыми лампами — и проверенные сертифицированные препараты BioRePeelCl3, PEACH PEEL, PRX-T33 и pHformula.
            </p>
            <p>
              В Swetlan Aesthetics вас ждут тёплая атмосфера, внимательные администраторы, безупречная чистота и команда специалистов, к которым хочется возвращаться снова.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-b border-line py-6 max-w-[540px]">
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-brand">5.0</p>
              <p className="text-xs text-muted mt-1">Рейтинг в Google ({CLINIC_INFO.googleReviewsCount} отзывов)</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-brand">7</p>
              <p className="text-xs text-muted mt-1">Направлений эстетики и ухода</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-brand">24/7</p>
              <p className="text-xs text-muted mt-1">Онлайн-запись через YClients</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-ink px-7 py-3 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Подробнее о центре
              <ArrowRight size={14} weight="light" />
            </Link>
            <button
              type="button"
              onClick={() => openBooking({ source: "about-section" })}
              className="border border-brand bg-brand px-7 py-3 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-brand-hover cursor-pointer"
            >
              Записаться на консультацию
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
