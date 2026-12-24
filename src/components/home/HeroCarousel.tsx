"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { HERO_SLIDES } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";
import { cn } from "@/lib/utils";

export function HeroCarousel() {
  const openBooking = useClinicStore((s) => s.openBooking);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6500, stopOnInteraction: true, stopOnMouseEnter: true }),
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative w-full bg-surface overflow-hidden" aria-label="Главные предложения">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.id} className="relative flex-[0_0_100%] min-w-0">
              <div className="relative h-[480px] sm:h-[540px] lg:h-[600px] w-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                {/* Crisp subtle left-side scrim for effortless readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#171d18]/72 via-[#171d18]/42 to-transparent" />

                <div className="relative h-full max-w-[1360px] mx-auto px-4 sm:px-18 lg:px-22 flex items-center">
                  <div className="max-w-[600px] text-white">
                    <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-sage mb-3">
                      {slide.eyebrow}
                    </p>
                    {idx === 0 ? (
                      <h1 className="font-serif text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.08] font-normal tracking-[-0.01em]">
                        {slide.title}
                      </h1>
                    ) : (
                      <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.08] font-normal tracking-[-0.01em]">
                        {slide.title}
                      </h2>
                    )}
                    <p className="mt-4 text-[15px] sm:text-base text-white/90 leading-relaxed max-w-[520px]">
                      {slide.subtitle}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {slide.ctaAction === "booking" ? (
                        <button
                          type="button"
                          onClick={() =>
                            openBooking({ serviceName: slide.title, source: "hero-slide" })
                          }
                          className="border border-white bg-white px-7 py-3 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-ink font-medium transition-colors hover:bg-sage hover:border-sage cursor-pointer"
                        >
                          {slide.ctaLabel}
                        </button>
                      ) : (
                        <Link
                          href={slide.href}
                          className="border border-white bg-white px-7 py-3 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-ink font-medium transition-colors hover:bg-sage hover:border-sage"
                        >
                          {slide.ctaLabel}
                        </Link>
                      )}

                      {slide.secondaryLabel && slide.secondaryHref && (
                        <Link
                          href={slide.secondaryHref}
                          className="border border-white/80 bg-transparent px-7 py-3 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-white font-medium transition-colors hover:bg-white hover:text-ink"
                        >
                          {slide.secondaryLabel}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        aria-label="Предыдущий слайд"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-canvas/85 text-ink border border-line/60 items-center justify-center transition-colors hover:bg-canvas cursor-pointer"
      >
        <CaretLeft size={18} weight="light" />
      </button>
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Следующий слайд"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-canvas/85 text-ink border border-line/60 items-center justify-center transition-colors hover:bg-canvas cursor-pointer"
      >
        <CaretRight size={18} weight="light" />
      </button>

      {/* Pill-backed pagination dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-canvas/85 backdrop-blur-sm rounded-full px-3.5 py-2 flex items-center gap-2 border border-white/50">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => emblaApi?.scrollTo(idx)}
            aria-label={`Перейти к слайду ${idx + 1}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300 cursor-pointer",
              selectedIndex === idx ? "w-6 bg-brand" : "w-2 bg-brand/30 hover:bg-brand/60"
            )}
          />
        ))}
      </div>
    </section>
  );
}
