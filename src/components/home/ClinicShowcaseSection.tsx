"use client";

import Link from "next/link";
import { MapPin, Clock, Phone, Car, CreditCard, ArrowUpRight } from "@phosphor-icons/react";
import { CLINIC_INFO } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";

export function ClinicShowcaseSection() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="bg-sage border border-sage-border grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
              Наш центр в Минске
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal leading-tight">
              {CLINIC_INFO.fullName}
            </h2>
            <p className="text-sm text-ink-soft mt-3 max-w-lg leading-relaxed">
              Светлые кабинеты, спокойная эстетика без суеты и удобное расположение в нескольких шагах от станции метро Грушевка.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-ink-soft">
              <div className="flex items-start gap-2.5">
                <MapPin size={18} weight="light" className="text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-ink font-medium">{CLINIC_INFO.address}</p>
                  <p className="text-xs text-muted">{CLINIC_INFO.addressDetails}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock size={18} weight="light" className="text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-ink font-medium">{CLINIC_INFO.hoursWeekdays}</p>
                  <p className="text-xs text-muted">{CLINIC_INFO.hoursWeekends}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={18} weight="light" className="text-brand shrink-0 mt-0.5" />
                <div>
                  <a href={CLINIC_INFO.phoneHref} className="text-ink font-medium hover:text-brand">
                    {CLINIC_INFO.phone}
                  </a>
                  <p className="text-xs text-muted">Предварительная запись</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CreditCard size={18} weight="light" className="text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-ink font-medium">Карты и NFC</p>
                  <p className="text-xs text-muted flex items-center gap-1">
                    <Car size={13} weight="light" /> Платная парковка у БЦ
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openBooking({ source: "clinic-showcase" })}
              className="bg-brand border border-brand px-7 py-3 text-[11px] uppercase tracking-[0.16em] text-white hover:bg-brand-hover transition-colors cursor-pointer"
            >
              Записаться на визит
            </button>
            <Link
              href="/contacts"
              className="inline-flex items-center gap-1.5 border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:bg-ink hover:text-white transition-colors"
            >
              Маршрут и карта
              <ArrowUpRight size={14} weight="light" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px]">
          <img
            src="/images/hero-interior.jpg"
            alt="Интерьер Swetlan Aesthetics Ocean"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
