"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PROMOS } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export function PromosSection() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <section className="bg-surface border-t border-line/70 py-16 lg:py-22">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
              Специальные предложения
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
              Акции и абонементы
            </h2>
          </div>
          <Link
            href="/promos"
            className="inline-flex items-center gap-2 border border-ink bg-canvas px-6 py-2.5 text-[11px] uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ink hover:text-white self-start sm:self-auto"
          >
            Все акции
            <ArrowUpRight size={14} weight="light" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROMOS.map((promo) => (
            <article
              key={promo.id}
              className="bg-canvas border border-line/80 flex flex-col group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 bg-brand px-3 py-1 text-xs font-medium tracking-[0.08em] text-white">
                  {promo.badge}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  {promo.dateLabel}
                </p>
                <h3 className="font-serif text-2xl text-ink mt-1.5 leading-snug">
                  {promo.title}
                </h3>
                <p className="text-sm text-muted mt-2.5 leading-relaxed flex-1">
                  {promo.description}
                </p>
                <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-brand uppercase tracking-[0.08em]">
                    {promo.priceNote}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        serviceName: promo.title,
                        price: promo.priceNote,
                        source: "promo-card",
                      })
                    }
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-ink hover:text-brand transition-colors cursor-pointer"
                  >
                    Записаться
                    <ArrowUpRight size={13} weight="light" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
