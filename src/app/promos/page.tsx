"use client";

import Link from "next/link";
import { ArrowUpRight, Gift } from "@phosphor-icons/react";
import { PROMOS } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export default function PromosPage() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
          Выгодные предложения
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
          Акции и абонементы
        </h1>
        <p className="text-base text-muted mt-3 leading-relaxed">
          Сезонные скидки на косметологические процедуры и выгодные абонементы на аппаратную коррекцию фигуры Sfera Tube.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROMOS.map((promo) => (
          <article key={promo.id} className="bg-canvas border border-line flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface">
              <img src={promo.image} alt={promo.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 bg-brand px-3 py-1 text-xs font-medium text-white">
                {promo.badge}
              </span>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{promo.dateLabel}</p>
              <h2 className="font-serif text-2xl text-ink mt-1.5 leading-snug">{promo.title}</h2>
              <p className="text-sm text-muted mt-2.5 leading-relaxed flex-1">
                {promo.description}
              </p>
              <p className="text-xs uppercase tracking-[0.1em] text-brand font-medium mt-4">
                {promo.priceNote}
              </p>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      serviceName: promo.title,
                      price: promo.priceNote,
                      source: "promos-page",
                    })
                  }
                  className="flex-1 bg-brand py-2.5 text-[11px] uppercase tracking-[0.14em] text-white hover:bg-brand-hover transition-colors cursor-pointer"
                >
                  Записаться
                </button>
                <Link
                  href={`/services/${promo.serviceSlug}`}
                  className="inline-flex items-center justify-center border border-line px-3.5 text-ink hover:border-ink"
                  aria-label="Перейти к направлению"
                >
                  <ArrowUpRight size={16} weight="light" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Gift Certificate Banner */}
      <div className="mt-14 bg-sage border border-sage-border p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-brand mb-2">
            <Gift size={16} weight="light" />
            Подарок со вкусом
          </div>
          <h2 className="font-serif text-3xl text-ink">
            Подарочные сертификаты и уходовая косметика
          </h2>
          <p className="text-sm text-ink-soft mt-2 leading-relaxed">
            Оформите сертификат на любую сумму или конкретную процедуру в центре Swetlan Aesthetics (пр-т Дзержинского, 3Б). Консультация по подбору домашней косметики — бесплатно при покупке.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            openBooking({
              serviceName: "Оформление подарочного сертификата",
              source: "gift-card-banner",
            })
          }
          className="shrink-0 bg-brand px-7 py-3.5 text-xs uppercase tracking-[0.15em] text-white hover:bg-brand-hover transition-colors cursor-pointer"
        >
          Оформить сертификат
        </button>
      </div>
    </div>
  );
}
