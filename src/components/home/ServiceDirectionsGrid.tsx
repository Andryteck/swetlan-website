import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SERVICE_CATEGORIES } from "@/data/clinic";

export function ServiceDirectionsGrid() {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
            Направления центра
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
            Услуги Swetlan Aesthetics
          </h2>
        </div>
        <Link
          href="/prices"
          className="inline-flex items-center gap-2 border border-ink px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white self-start sm:self-auto"
        >
          Весь прайс-лист (BYN)
          <ArrowUpRight size={14} weight="light" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICE_CATEGORIES.map((category, idx) => (
          <Link
            key={category.slug}
            href={`/services/${category.slug}`}
            className={`group relative overflow-hidden bg-surface border border-line/70 ${
              idx === 0 ? "sm:col-span-2 lg:col-span-2 aspect-[16/9] lg:aspect-[16/8]" : "aspect-[4/3]"
            }`}
          >
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/18 transition-colors duration-300" />

            {/* Signature bottom-left white overlay label like cosmo-pro.ru */}
            <div className="absolute bottom-0 left-0 bg-canvas px-5 py-3.5 max-w-[88%] flex items-end justify-between gap-4 transition-colors group-hover:bg-sage">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-brand">
                  {category.startingPrice}
                </p>
                <h3 className="text-base sm:text-lg font-medium text-ink leading-snug mt-0.5">
                  {category.title}
                </h3>
                <p className="text-xs text-muted mt-0.5 line-clamp-1">{category.subtitle}</p>
              </div>
              <ArrowUpRight
                size={18}
                weight="light"
                className="text-ink shrink-0 mb-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </Link>
        ))}

        {/* Quick Booking / Consultation Tile */}
        <Link
          href="/contacts"
          className="group bg-sage border border-sage-border p-7 flex flex-col justify-between aspect-[4/3] transition-colors hover:bg-sage-strong"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand">
              Индивидуальный подбор
            </p>
            <h3 className="font-serif text-2xl sm:text-[28px] leading-tight text-ink mt-2">
              Не знаете, с какой процедуры начать?
            </h3>
            <p className="text-sm text-ink-soft mt-3 leading-relaxed">
              Консультация косметолога — 50 BYN, и бесплатно при проведении процедуры или покупке уходовой косметики.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-brand font-medium">
            Записаться на консультацию
            <ArrowUpRight size={15} weight="light" />
          </span>
        </Link>
      </div>
    </section>
  );
}
