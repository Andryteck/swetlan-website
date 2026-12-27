"use client";

import { Star } from "@phosphor-icons/react";
import { SPECIALISTS } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export default function SpecialistsPage() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
          Команда центра
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
          Наши специалисты
        </h1>
        <p className="text-base text-muted mt-3 leading-relaxed">
          Сертифицированные мастера косметологии, аппаратной коррекции фигуры, лазерных методик и массажа. Запись ведётся напрямую к выбранному специалисту.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {SPECIALISTS.map((spec) => (
          <article key={spec.id} className="bg-canvas border border-line flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface">
              <img
                src={spec.image}
                alt={spec.name}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute top-3 left-3 bg-canvas/92 px-3 py-1 inline-flex items-center gap-1 text-xs text-ink">
                <Star size={12} weight="fill" className="text-accent" />
                {spec.rating.toFixed(1)} • {spec.reviewsCount} отзывов
              </span>
            </div>
            <div className="p-6 flex flex-col flex-1 text-center">
              <h2 className="font-serif text-2xl text-ink">{spec.name}</h2>
              <p className="text-sm text-ink-soft mt-1">{spec.role}</p>
              <p className="font-serif italic text-xs text-muted mt-1.5 flex-1">
                {spec.experienceNote}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {spec.specialties.map((tag) => (
                  <span key={tag} className="bg-sage px-2.5 py-0.5 text-[11px] text-brand">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  openBooking({ specialistName: spec.name, source: "specialists-page" })
                }
                className="mt-5 w-full border border-ink py-2.5 text-[11px] uppercase tracking-[0.15em] text-ink hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-pointer"
              >
                Записаться к {spec.nameDative}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
