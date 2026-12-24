"use client";

import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import {
  Star,
  CaretLeft,
  CaretRight,
  Phone,
  InstagramLogo,
  ArrowUpRight,
  Certificate,
  CalendarCheck,
} from "@phosphor-icons/react";
import { CERTIFICATES, CLINIC_INFO, REVIEWS } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export function ReviewsAndContactsSection() {
  const openBooking = useClinicStore((s) => s.openBooking);
  const [certIndex, setCertIndex] = useState(-1);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  return (
    <section
      id="reviews"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Google 5.0 Reviews + Carousel + Map */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
                Отзывы гостей
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal leading-tight">
                Нас рекомендуют
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-sage border border-sage-border px-4 py-2 flex items-center gap-2.5">
                <span className="font-serif text-2xl text-ink leading-none">
                  {CLINIC_INFO.googleRating.toFixed(1)}
                </span>
                <div className="leading-tight">
                  <div className="flex items-center gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} weight="fill" />
                    ))}
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.08em] text-muted mt-0.5">
                    {CLINIC_INFO.googleReviewsCount} отзывов Google
                  </p>
                </div>
              </div>

              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label="Предыдущий отзыв"
                  className="w-10 h-10 border border-line text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer"
                >
                  <CaretLeft size={16} weight="light" />
                </button>
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollNext()}
                  aria-label="Следующий отзыв"
                  className="w-10 h-10 border border-line text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer"
                >
                  <CaretRight size={16} weight="light" />
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="pl-4 flex-[0_0_92%] sm:flex-[0_0_52%] min-w-0"
                >
                  <article className="bg-canvas border border-line p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="bg-sage px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-brand">
                          {rev.tag}
                        </span>
                        <span className="text-[11px] text-muted">{rev.source}</span>
                      </div>
                      <div className="flex items-center gap-0.5 text-accent mb-3">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} size={13} weight="fill" />
                        ))}
                      </div>
                      <p className="text-sm text-ink-soft leading-relaxed">«{rev.text}»</p>
                    </div>
                    <p className="mt-5 pt-3 border-t border-line/70 font-serif text-base text-ink">
                      {rev.author}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Map for Dzerzhinskogo 3B */}
          <div className="border border-line overflow-hidden bg-surface flex-1 min-h-[240px]">
            <iframe
              title="Swetlan Aesthetics на карте Минска — пр-т Дзержинского, 3Б"
              src="https://www.openstreetmap.org/export/embed.html?bbox=27.5190%2C53.8875%2C27.5360%2C53.8955&layer=mapnik&marker=53.8914935%2C27.527533"
              className="w-full h-full min-h-[240px] border-0 grayscale-[20%] contrast-[0.98]"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Soft-Sage Contact Hub + Certificates Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-sage border border-sage-border p-7 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
                Связаться с нами
              </p>
              <h3 className="font-serif text-3xl text-ink leading-tight">
                Запись и консультация
              </h3>
              <p className="text-sm text-ink-soft mt-2.5 leading-relaxed">
                Выберите удобный канал — ответим на вопросы по процедурам, абонементам Sfera Tube и поможем подобрать время визита.
              </p>

              <div className="mt-6 space-y-2.5">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-between bg-canvas border border-sage-border px-4 py-3.5 text-sm text-ink hover:border-brand transition-colors"
                >
                  <span className="inline-flex items-center gap-3 font-medium">
                    <Phone size={18} weight="light" className="text-brand" />
                    {CLINIC_INFO.phone}
                  </span>
                  <ArrowUpRight size={15} weight="light" className="text-muted" />
                </a>

                <a
                  href={CLINIC_INFO.yclientsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-canvas border border-sage-border px-4 py-3.5 text-sm text-ink hover:border-brand transition-colors"
                >
                  <span className="inline-flex items-center gap-3 font-medium">
                    <CalendarCheck size={18} weight="light" className="text-brand" />
                    Онлайн-запись YClients (24/7)
                  </span>
                  <ArrowUpRight size={15} weight="light" className="text-muted" />
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-canvas border border-sage-border px-4 py-3.5 text-sm text-ink hover:border-brand transition-colors"
                >
                  <span className="inline-flex items-center gap-3 font-medium">
                    <InstagramLogo size={18} weight="light" className="text-brand" />
                    Instagram {CLINIC_INFO.instagramHandle}
                  </span>
                  <ArrowUpRight size={15} weight="light" className="text-muted" />
                </a>

                <a
                  href={CLINIC_INFO.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-canvas border border-sage-border px-4 py-3.5 text-sm text-ink hover:border-brand transition-colors"
                >
                  <span className="inline-flex items-center gap-3 font-medium">
                    <span className="w-[18px] text-center font-serif text-base text-brand">@</span>
                    Threads {CLINIC_INFO.instagramHandle}
                  </span>
                  <ArrowUpRight size={15} weight="light" className="text-muted" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openBooking({ source: "contact-hub" })}
              className="mt-6 w-full bg-brand py-3.5 text-xs uppercase tracking-[0.16em] text-white hover:bg-brand-hover transition-colors cursor-pointer"
            >
              Заказать обратный звонок
            </button>
          </div>

          {/* Certificates Card (opens Yet Another React Lightbox) */}
          <div className="bg-canvas border border-line p-6 flex items-center gap-5">
            <button
              type="button"
              onClick={() => setCertIndex(0)}
              className="w-22 h-28 shrink-0 overflow-hidden border border-line bg-surface hover:border-brand transition-colors cursor-pointer"
              aria-label="Открыть сертификаты и лицензии"
            >
              <img
                src={CERTIFICATES[0].image}
                alt={CERTIFICATES[0].title}
                className="w-full h-full object-cover"
              />
            </button>
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-brand mb-1">
                <Certificate size={15} weight="light" />
                Документы и качество
              </div>
              <h3 className="font-serif text-xl text-ink leading-snug">
                Лицензии и сертификаты
              </h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Только оригинальная аппаратура и сертифицированные препараты с контролем стандартов безопасности.
              </p>
              <button
                type="button"
                onClick={() => setCertIndex(0)}
                className="editorial-link text-[11px] uppercase tracking-[0.14em] text-ink mt-3 cursor-pointer"
              >
                Смотреть документы
                <ArrowUpRight size={13} weight="light" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        open={certIndex >= 0}
        index={certIndex}
        close={() => setCertIndex(-1)}
        slides={CERTIFICATES.map((c) => ({
          src: c.image,
          alt: `${c.title} — ${c.issuer}`,
        }))}
      />
    </section>
  );
}
