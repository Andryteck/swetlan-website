"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { CaretLeft, CaretRight, ArrowUpRight } from "@phosphor-icons/react";
import { EQUIPMENT_ITEMS } from "@/data/clinic";

export function EquipmentCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  return (
    <section
      id="equipment"
      className="bg-surface border-t border-line/70 py-16 lg:py-22 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
              Технологии и препараты
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
              Парк аппаратов и космецевтика
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Предыдущий аппарат"
              className="w-10 h-10 border border-line bg-canvas text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer"
            >
              <CaretLeft size={16} weight="light" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Следующий аппарат"
              className="w-10 h-10 border border-line bg-canvas text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer"
            >
              <CaretRight size={16} weight="light" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-5">
            {EQUIPMENT_ITEMS.map((item) => (
              <div
                key={item.id}
                className="pl-5 flex-[0_0_88%] sm:flex-[0_0_52%] lg:flex-[0_0_33.333%] min-w-0"
              >
                <Link
                  href={`/services/${item.serviceSlug}`}
                  className="group bg-canvas border border-line/80 flex flex-col h-full transition-colors hover:border-brand/50"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-brand">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-2xl text-ink mt-1.5 leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted mt-2.5 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-ink mt-5 group-hover:text-brand transition-colors">
                      Смотреть процедуры
                      <ArrowUpRight size={14} weight="light" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
