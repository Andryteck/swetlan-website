"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { CaretLeft, CaretRight, Star, ArrowUpRight } from "@phosphor-icons/react";
import { SPECIALISTS } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export function SpecialistsCarousel() {
  const openBooking = useClinicStore((s) => s.openBooking);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
            Команда Swetlan Aesthetics
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
            Наши специалисты
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/specialists"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-ink hover:text-brand transition-colors mr-2"
          >
            Вся команда
            <ArrowUpRight size={14} weight="light" />
          </Link>
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Предыдущий специалист"
            className="w-10 h-10 border border-line bg-canvas text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer"
          >
            <CaretLeft size={16} weight="light" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Следующий специалист"
            className="w-10 h-10 border border-line bg-canvas text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer"
          >
            <CaretRight size={16} weight="light" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-6">
          {SPECIALISTS.map((spec) => (
            <div
              key={spec.id}
              className="pl-6 flex-[0_0_88%] sm:flex-[0_0_52%] lg:flex-[0_0_33.333%] min-w-0"
            >
              <article className="bg-canvas border border-line/80 flex flex-col h-full group">
                <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                  <img
                    src={spec.image}
                    alt={`${spec.name} — ${spec.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 bg-canvas/92 px-2.5 py-1 inline-flex items-center gap-1 text-xs text-ink">
                    <Star size={12} weight="fill" className="text-accent" />
                    <span className="font-medium">{spec.rating.toFixed(1)}</span>
                    <span className="text-muted">({spec.reviewsCount})</span>
                  </div>
                </div>

                <div className="p-6 text-center flex flex-col flex-1">
                  <h3 className="font-serif text-2xl text-ink">{spec.name}</h3>
                  <p className="text-sm text-ink-soft mt-1">{spec.role}</p>
                  <p className="font-serif italic text-[13px] text-muted mt-1.5 flex-1">
                    {spec.experienceNote}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {spec.specialties.map((tag) => (
                      <span
                        key={tag}
                        className="bg-sage/75 px-2.5 py-0.5 text-[11px] text-brand"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        specialistName: spec.name,
                        source: "specialists-carousel",
                      })
                    }
                    className="mt-5 w-full border border-ink bg-canvas py-2.5 text-[11px] uppercase tracking-[0.15em] text-ink transition-colors hover:bg-brand hover:border-brand hover:text-white cursor-pointer"
                  >
                    Записаться к специалисту
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
