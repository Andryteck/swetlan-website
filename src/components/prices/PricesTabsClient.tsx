"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { MagnifyingGlass, CalendarPlus } from "@phosphor-icons/react";
import { getAllProceduresFlat, SERVICE_CATEGORIES } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export function PricesTabsClient() {
  const openBooking = useClinicStore((s) => s.openBooking);
  const [filter, setFilter] = useState("");
  const normalized = filter.trim().toLowerCase();

  const globalMatches = normalized
    ? getAllProceduresFlat().filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.categoryTitle.toLowerCase().includes(normalized) ||
          (p.group?.toLowerCase().includes(normalized) ?? false) ||
          (p.note?.toLowerCase().includes(normalized) ?? false)
      )
    : [];

  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlass
            size={18}
            weight="light"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Поиск по всему прайс-листу (BioRePeel, Sfera...)"
            className="w-full border border-line bg-canvas pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
          />
        </div>
        <p className="text-xs text-muted">
          Все цены указаны в белорусских рублях (BYN)
        </p>
      </div>

      {normalized ? (
        <div>
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">
              Результаты поиска «{filter.trim()}»
            </h2>
            <span className="text-xs uppercase tracking-[0.12em] text-brand font-medium">
              {globalMatches.length} поз.
            </span>
          </div>

          {globalMatches.length ? (
            <div className="divide-y divide-line border-b border-line">
              {globalMatches.map((proc) => (
                <div
                  key={proc.id}
                  className="py-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface/70 transition-colors"
                >
                  <div className="min-w-0 pr-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[15px] font-medium text-ink">
                        {proc.name}
                      </span>
                      <span className="bg-sage/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-brand">
                        {proc.categoryTitle}
                      </span>
                      {proc.badge && (
                        <span className="bg-brand px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-white">
                          {proc.badge}
                        </span>
                      )}
                    </div>
                    {(proc.duration || proc.note) && (
                      <p className="text-xs text-muted mt-1">
                        {proc.duration}
                        {proc.duration && proc.note ? " • " : ""}
                        {proc.note}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <span className="text-[15px] font-medium text-ink whitespace-nowrap">
                      {proc.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          serviceName: proc.name,
                          price: proc.priceLabel,
                          source: "prices-global-search",
                        })
                      }
                      className="inline-flex items-center gap-1.5 border border-brand px-4 py-2 text-[11px] uppercase tracking-[0.13em] text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer"
                    >
                      <CalendarPlus size={14} weight="light" />
                      Запись
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted py-10">
              По запросу «{filter.trim()}» ничего не найдено. Попробуйте «чистка», «пилинг», «массаж» или «Sfera».
            </p>
          )}
        </div>
      ) : (
        <Tabs.Root defaultValue={SERVICE_CATEGORIES[0].slug}>
          <Tabs.List className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 border-b border-line">
            {SERVICE_CATEGORIES.map((cat) => (
              <Tabs.Tab
                key={cat.slug}
                value={cat.slug}
                className="shrink-0 px-4 py-2 text-[12px] uppercase tracking-[0.1em] border border-line text-ink-soft transition-colors cursor-pointer whitespace-nowrap hover:border-brand data-[active]:bg-brand data-[active]:text-white data-[active]:border-brand"
              >
                {cat.shortTitle}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          {SERVICE_CATEGORIES.map((cat) => (
            <Tabs.Panel key={cat.slug} value={cat.slug} className="focus:outline-none">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="font-serif text-3xl text-ink">{cat.title}</h2>
                  <p className="text-sm text-muted mt-1">{cat.subtitle}</p>
                </div>
                <span className="text-xs uppercase tracking-[0.12em] text-brand font-medium">
                  {cat.procedures.length} поз.
                </span>
              </div>

              <div className="border-t border-line divide-y divide-line">
                {cat.procedures.map((proc) => (
                  <div
                    key={proc.id}
                    className="py-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface/70 transition-colors"
                  >
                    <div className="min-w-0 pr-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[15px] font-medium text-ink">
                          {proc.name}
                        </span>
                        {proc.badge && (
                          <span className="bg-sage px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-brand">
                            {proc.badge}
                          </span>
                        )}
                      </div>
                      {(proc.duration || proc.note) && (
                        <p className="text-xs text-muted mt-1">
                          {proc.duration}
                          {proc.duration && proc.note ? " • " : ""}
                          {proc.note}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <span className="text-[15px] font-medium text-ink whitespace-nowrap">
                        {proc.priceLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            serviceName: proc.name,
                            price: proc.priceLabel,
                            source: "prices-tabs",
                          })
                        }
                        className="inline-flex items-center gap-1.5 border border-brand px-4 py-2 text-[11px] uppercase tracking-[0.13em] text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer"
                      >
                        <CalendarPlus size={14} weight="light" />
                        Запись
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      )}
    </div>
  );
}
