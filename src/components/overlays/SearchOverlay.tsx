"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { MagnifyingGlass, X, ArrowRight, CalendarPlus } from "@phosphor-icons/react";
import { useClinicStore } from "@/store/useClinicStore";
import { useSearchServicesQuery } from "@/hooks/useClinicQueries";

export function SearchOverlay() {
  const isSearchOpen = useClinicStore((s) => s.isSearchOpen);
  const closeSearch = useClinicStore((s) => s.closeSearch);
  const openBooking = useClinicStore((s) => s.openBooking);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const { data, isFetching } = useSearchServicesQuery(query);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const quickTags = ["Sfera Tube", "Чистка", "BioRePeel", "PRX-T33", "Массаж", "MegaSun", "Тейпирование"];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeSearch}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-50 bg-canvas border-b border-line shadow-[0_18px_48px_rgba(0,0,0,0.08)]"
          >
            <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-6">
              <div className="flex items-center gap-3 border-b border-ink pb-3">
                <MagnifyingGlass size={22} weight="light" className="text-muted shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Поиск услуг, процедур, пилингов или специалистов..."
                  className="w-full bg-transparent text-lg sm:text-xl text-ink placeholder:text-muted/60 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs uppercase tracking-[0.12em] text-muted hover:text-ink cursor-pointer"
                  >
                    Сбросить
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Закрыть поиск"
                  className="p-1 text-ink hover:text-brand transition-colors cursor-pointer"
                >
                  <X size={24} weight="light" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted mr-1">
                  Популярные запросы:
                </span>
                {quickTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="border border-line px-3 py-1 text-xs text-ink-soft transition-colors hover:border-brand hover:bg-sage cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="mt-6 max-h-[55vh] overflow-y-auto pr-1">
                {isFetching && !data ? (
                  <p className="text-sm text-muted py-6">Загрузка результатов...</p>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-muted mb-3">
                        {query ? `Процедуры (${data?.procedures.length ?? 0})` : "Рекомендуемые процедуры"}
                      </p>
                      {data?.procedures.length ? (
                        <div className="divide-y divide-line border-t border-b border-line">
                          {data.procedures.map((proc) => (
                            <div
                              key={proc.id}
                              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface/60 px-2 transition-colors"
                            >
                              <Link
                                href={`/services/${proc.categorySlug}`}
                                onClick={closeSearch}
                                className="flex items-center gap-3 min-w-0"
                              >
                                <img
                                  src={proc.categoryImage}
                                  alt={proc.name}
                                  className="w-12 h-12 object-cover shrink-0 bg-surface"
                                />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-sm font-medium text-ink">
                                      {proc.name}
                                    </span>
                                    {proc.badge && (
                                      <span className="bg-sage px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-brand">
                                        {proc.badge}
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-xs text-muted">
                                    {proc.categoryTitle}
                                    {proc.duration ? ` • ${proc.duration}` : ""}
                                  </span>
                                </div>
                              </Link>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-sm font-medium text-ink whitespace-nowrap">
                                  {proc.priceLabel}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openBooking({
                                      serviceName: proc.name,
                                      price: proc.priceLabel,
                                      source: "search",
                                    })
                                  }
                                  className="inline-flex items-center gap-1 border border-brand px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer"
                                >
                                  <CalendarPlus size={14} weight="light" />
                                  Запись
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted py-6 border-t border-line">
                          По запросу «{query}» ничего не найдено. Попробуйте «чистка», «пилинг» или «массаж».
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-muted mb-3">
                          Направления
                        </p>
                        <div className="space-y-2">
                          {(data?.categories ?? []).map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/services/${cat.slug}`}
                              onClick={closeSearch}
                              className="flex items-center justify-between border border-line px-3.5 py-2.5 text-sm text-ink hover:border-brand hover:bg-sage/40 transition-colors"
                            >
                              <span>{cat.shortTitle}</span>
                              <ArrowRight size={14} weight="light" className="text-muted" />
                            </Link>
                          ))}
                        </div>
                      </div>

                      {!!data?.specialists.length && (
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.16em] text-muted mb-3">
                            Специалисты
                          </p>
                          <div className="space-y-2">
                            {data.specialists.map((spec) => (
                              <button
                                key={spec.id}
                                type="button"
                                onClick={() =>
                                  openBooking({
                                    specialistName: spec.name,
                                    source: "search-specialist",
                                  })
                                }
                                className="w-full flex items-center gap-3 border border-line px-3 py-2 text-left hover:border-brand transition-colors cursor-pointer"
                              >
                                <img
                                  src={spec.image}
                                  alt={spec.name}
                                  className="w-10 h-10 object-cover shrink-0"
                                />
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-ink truncate">
                                    {spec.name}
                                  </p>
                                  <p className="text-xs text-muted truncate">{spec.role}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
