"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  InstagramLogo,
  ArrowUpRight,
  CreditCard,
} from "@phosphor-icons/react";
import { CLINIC_INFO, SERVICE_CATEGORIES } from "@/data/clinic";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useClinicStore } from "@/store/useClinicStore";

export function SiteFooter() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <footer className="bg-surface border-t border-line text-ink-soft">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Elevated White Contact & Details Card */}
          <div className="lg:col-span-4 bg-canvas border border-line p-6 sm:p-7 shadow-[0_8px_28px_rgba(0,0,0,0.04)] flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block">
                <BrandLogo />
              </Link>
              <p className="text-xs uppercase tracking-[0.16em] text-muted mt-3">
                {CLINIC_INFO.subBrand}
              </p>

              <div className="mt-5 space-y-2.5 text-sm text-ink-soft">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-base font-medium text-ink hover:text-brand transition-colors"
                >
                  <Phone size={16} weight="light" className="text-brand shrink-0" />
                  {CLINIC_INFO.phone}
                </a>
                <p className="flex items-start gap-2.5">
                  <MapPin size={16} weight="light" className="text-brand shrink-0 mt-0.5" />
                  <span>
                    {CLINIC_INFO.address}
                    <br />
                    <span className="text-xs text-muted">{CLINIC_INFO.addressDetails}</span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock size={16} weight="light" className="text-brand shrink-0 mt-0.5" />
                  <span className="text-xs leading-relaxed">
                    {CLINIC_INFO.hoursWeekdays}
                    <br />
                    {CLINIC_INFO.hoursWeekends}
                    <br />
                    <span className="text-brand">{CLINIC_INFO.onlineBookingNote}</span>
                  </span>
                </p>
                <p className="flex items-center gap-2.5 text-xs text-muted pt-1">
                  <CreditCard size={15} weight="light" className="text-brand shrink-0" />
                  Карты, бесконтактная оплата (NFC) • Парковка
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openBooking({ source: "footer-card" })}
                className="flex-1 bg-brand px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-white hover:bg-brand-hover transition-colors cursor-pointer whitespace-nowrap"
              >
                Записаться
              </button>
              <a
                href={CLINIC_INFO.yclientsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 border border-ink px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-white transition-colors whitespace-nowrap"
              >
                YClients
                <ArrowUpRight size={13} weight="light" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 lg:pl-4">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-ink font-medium mb-4">
              Направления услуг
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="hover:text-brand transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-ink font-medium mb-4">
              О центре
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-brand transition-colors">
                  Философия и аппараты
                </Link>
              </li>
              <li>
                <Link href="/specialists" className="hover:text-brand transition-colors">
                  Наши специалисты
                </Link>
              </li>
              <li>
                <Link href="/prices" className="hover:text-brand transition-colors">
                  Прайс-лист (BYN)
                </Link>
              </li>
              <li>
                <Link href="/promos" className="hover:text-brand transition-colors">
                  Акции и абонементы
                </Link>
              </li>
              <li>
                <Link href="/contacts" className="hover:text-brand transition-colors">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Rating Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-ink font-medium mb-4">
              Сообщество и отзывы
            </h3>
            <div className="bg-sage/80 border border-sage-border p-4 mb-4">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl text-ink">
                  {CLINIC_INFO.googleRating.toFixed(1)}
                </span>
                <span className="text-xs uppercase tracking-[0.1em] text-brand font-medium">
                  ★ ★ ★ ★ ★ в Google
                </span>
              </div>
              <p className="text-xs text-muted mt-1">
                На основе {CLINIC_INFO.googleReviewsCount} отзывов гостей центра
              </p>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs uppercase tracking-[0.12em] text-brand mt-3"
              >
                Открыть на карте
                <ArrowUpRight size={12} weight="light" />
              </a>
            </div>

            <div className="space-y-2 text-sm">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-brand transition-colors"
              >
                <InstagramLogo size={18} weight="light" className="text-brand" />
                <span>{CLINIC_INFO.instagramHandle}</span>
              </a>
              <p className="text-xs text-muted pl-7">{CLINIC_INFO.instagramStats}</p>
              <a
                href={CLINIC_INFO.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-ink-soft hover:text-brand transition-colors pl-7 pt-1"
              >
                Threads
                <ArrowUpRight size={12} weight="light" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-4 pr-0 sm:pr-18 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name} ({CLINIC_INFO.fullName}). Все права защищены.
          </p>
          <p>
            Информация на сайте не является публичной офертой. Уточняйте противопоказания на консультации специалиста.
          </p>
        </div>
      </div>
    </footer>
  );
}
