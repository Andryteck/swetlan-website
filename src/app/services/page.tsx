import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SERVICE_CATEGORIES } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Услуги — Swetlan Aesthetics Минск",
  description:
    "Все направления центра эстетической косметологии Swetlan Aesthetics: Sfera Tube, косметология лица, лазерная эпиляция, ручной массаж, SPA, солярий MegaSun и тейпирование.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
          Каталог направлений
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
          Услуги центра Swetlan Aesthetics
        </h1>
        <p className="text-base text-muted mt-4 leading-relaxed">
          Выберите направление, чтобы ознакомиться с подробным описанием, длительностью сеансов и актуальным прайсом в BYN.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICE_CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            href={`/services/${category.slug}`}
            className="group bg-canvas border border-line flex flex-col hover:border-brand transition-colors"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-surface">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-0 left-0 bg-canvas px-4 py-2 text-xs uppercase tracking-[0.12em] text-brand font-medium">
                {category.startingPrice}
              </span>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h2 className="font-serif text-2xl text-ink leading-snug group-hover:text-brand transition-colors">
                {category.title}
              </h2>
              <p className="text-sm text-muted mt-2 leading-relaxed flex-1">
                {category.description}
              </p>
              <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-ink">
                <span>{category.procedures.length} процедур</span>
                <span className="inline-flex items-center gap-1 group-hover:text-brand">
                  Подробнее <ArrowUpRight size={14} weight="light" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
