import type { Metadata } from "next";
import { PricesTabsClient } from "@/components/prices/PricesTabsClient";

export const metadata: Metadata = {
  title: "Цены на услуги (BYN) — Swetlan Aesthetics Минск",
  description:
    "Полный актуальный прайс-лист Swetlan Aesthetics: Sfera Tube, чистки лица, пилинги BioRePeelCl3, PRX-T33, PEACH PEEL, ручной массаж, SPA, солярий MegaSun и тейпирование.",
};

export default function PricesPage() {
  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-2xl mb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
          Прайс-лист Swetlan Aesthetics Ocean
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
          Цены на процедуры
        </h1>
        <p className="text-base text-muted mt-3 leading-relaxed">
          Переключайтесь между направлениями или воспользуйтесь быстрым поиском. На аппаратный массаж Sfera Tube действуют абонементы со скидкой от 10% (5 сеансов) до 20% (10 сеансов).
        </p>
      </div>

      <PricesTabsClient />
    </div>
  );
}
