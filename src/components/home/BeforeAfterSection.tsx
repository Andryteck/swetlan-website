"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
  ReactCompareSliderHandle,
} from "react-compare-slider";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ArrowsOutSimple, ArrowRight } from "@phosphor-icons/react";
import { BEFORE_AFTER_CASES } from "@/data/clinic";

export function BeforeAfterSection() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <section className="bg-surface border-t border-b border-line/70 py-16 lg:py-22">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
              Эстетический результат
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
              Результаты до и после процедур
            </h2>
            <p className="text-sm text-muted mt-2 max-w-xl">
              Потяните разделитель влево или вправо, чтобы оценить динамику тона, текстуры и сияния кожи после курсовых протоколов.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="inline-flex items-center gap-2 border border-ink bg-canvas px-6 py-2.5 text-[11px] uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ink hover:text-white self-start sm:self-auto cursor-pointer"
          >
            <ArrowsOutSimple size={14} weight="light" />
            Открыть галерею
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <article key={item.id} className="bg-canvas border border-line/80 overflow-hidden">
              <div className="relative aspect-[4/3]">
                <ReactCompareSlider
                  itemOne={
                    <ReactCompareSliderImage
                      src={item.beforeImage}
                      alt={`${item.title} — до`}
                      style={{
                        filter:
                          idx === 0
                            ? "saturate(0.45) contrast(0.86) brightness(0.84) sepia(0.18)"
                            : "saturate(0.42) contrast(0.84) brightness(0.82) sepia(0.22)",
                      }}
                    />
                  }
                  itemTwo={
                    <ReactCompareSliderImage
                      src={item.afterImage}
                      alt={`${item.title} — после`}
                    />
                  }
                  handle={
                    <ReactCompareSliderHandle
                      buttonStyle={{
                        backgroundColor: "#FFFFFF",
                        color: "#2F3E34",
                        border: "1px solid #2F3E34",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.16)",
                        width: 40,
                        height: 40,
                      }}
                      linesStyle={{ width: 2, backgroundColor: "#FFFFFF" }}
                    />
                  }
                  className="w-full h-full"
                />
                <span className="pointer-events-none absolute top-3 left-3 bg-canvas/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink">
                  До
                </span>
                <span className="pointer-events-none absolute top-3 right-3 bg-brand/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-white">
                  После
                </span>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-brand">
                    {item.category} • {item.sessions}
                  </p>
                  <h3 className="font-serif text-xl text-ink mt-1">{item.title}</h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed max-w-md">
                    {item.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label="Увеличить пример результата"
                  className="shrink-0 w-10 h-10 border border-line flex items-center justify-center text-ink hover:border-brand hover:text-brand transition-colors cursor-pointer"
                >
                  <ArrowsOutSimple size={17} weight="light" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/services/cosmetology"
            className="inline-flex items-center gap-2 border border-ink bg-canvas px-8 py-3 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white"
          >
            Смотреть процедуры для лица
            <ArrowRight size={14} weight="light" />
          </Link>
        </div>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={BEFORE_AFTER_CASES.map((c) => ({
          src: c.afterImage,
          alt: c.title,
        }))}
      />
    </section>
  );
}
