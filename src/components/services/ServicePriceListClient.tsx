"use client";

import { CalendarPlus } from "@phosphor-icons/react";
import type { ProcedureItem } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

interface ServicePriceListClientProps {
  procedures: ProcedureItem[];
  categoryTitle: string;
}

export function ServicePriceListClient({
  procedures,
  categoryTitle,
}: ServicePriceListClientProps) {
  const openBooking = useClinicStore((s) => s.openBooking);

  const grouped = procedures.reduce<Record<string, ProcedureItem[]>>((acc, item) => {
    const key = item.group || categoryTitle;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-10">
      {Object.entries(grouped).map(([groupName, items]) => (
        <div key={groupName}>
          {Object.keys(grouped).length > 1 && (
            <h2 className="font-serif text-2xl text-ink mb-4">{groupName}</h2>
          )}
          <div className="border-t border-line divide-y divide-line">
            {items.map((proc) => (
              <div
                key={proc.id}
                className="py-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface/70 transition-colors"
              >
                <div className="min-w-0 pr-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[15px] font-medium text-ink">{proc.name}</h3>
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
                        source: "service-detail",
                      })
                    }
                    className="inline-flex items-center gap-1.5 border border-brand px-4 py-2 text-[11px] uppercase tracking-[0.13em] text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CalendarPlus size={14} weight="light" />
                    Записаться
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
