import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Clock,
  InstagramLogo,
  ArrowUpRight,
  CreditCard,
  Car,
} from "@phosphor-icons/react/dist/ssr";
import { CLINIC_INFO } from "@/data/clinic";
import { BookingForm } from "@/components/overlays/BookingForm";

export const metadata: Metadata = {
  title: "Контакты и запись — Swetlan Aesthetics Минск",
  description:
    "Адрес Swetlan Aesthetics в Минске: пр-т Дзержинского, 3Б (ТЦ Ocean, 3 этаж, ст. м. Грушевка). Телефон +375 (33) 333-56-78, режим работы, схема проезда и онлайн-запись.",
};

export default function ContactsPage() {
  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
          Контакты в Минске
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
          Swetlan Aesthetics Ocean
        </h1>
        <p className="text-base text-muted mt-3 leading-relaxed">
          {CLINIC_INFO.address}, {CLINIC_INFO.addressDetails}. Удобный доступ от станции метро Грушевка, оплата картами и NFC, платная парковка у бизнес-центра.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contacts Card & Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-sage border border-sage-border p-7 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin size={20} weight="light" className="text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-brand">Адрес</p>
                <p className="text-base font-medium text-ink mt-0.5">{CLINIC_INFO.address}</p>
                <p className="text-sm text-muted">{CLINIC_INFO.addressDetails}</p>
                <p className="text-xs text-muted mt-1">Plus Code: {CLINIC_INFO.plusCode}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={20} weight="light" className="text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-brand">Телефон</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-lg font-medium text-ink hover:text-brand mt-0.5 block"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={20} weight="light" className="text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-brand">Режим работы</p>
                <p className="text-sm text-ink mt-0.5">{CLINIC_INFO.hoursWeekdays}</p>
                <p className="text-sm text-ink">{CLINIC_INFO.hoursWeekends}</p>
                <p className="text-xs text-brand mt-0.5">{CLINIC_INFO.onlineBookingNote}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-sage-border space-y-2 text-xs text-ink-soft">
              <p className="flex items-center gap-2">
                <CreditCard size={15} weight="light" className="text-brand" />
                Бесконтактная оплата (NFC), дебетовые и кредитные карты
              </p>
              <p className="flex items-center gap-2">
                <Car size={15} weight="light" className="text-brand" />
                Платная парковка рядом с БЦ «Дзержинского 3Б»
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={CLINIC_INFO.yclientsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-brand px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-white hover:bg-brand-hover"
              >
                YClients
                <ArrowUpRight size={13} weight="light" />
              </a>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-ink px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-white"
              >
                <InstagramLogo size={15} weight="light" />
                Instagram
              </a>
            </div>
          </div>

          <div className="border border-line h-[320px] overflow-hidden bg-surface">
            <iframe
              title="Карта проезда Swetlan Aesthetics"
              src="https://www.openstreetmap.org/export/embed.html?bbox=27.5190%2C53.8875%2C27.5360%2C53.8955&layer=mapnik&marker=53.8914935%2C27.527533"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Inline Booking Form */}
        <div className="lg:col-span-7 bg-canvas border border-line p-7 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-1">
            Обратная связь
          </p>
          <h2 className="font-serif text-3xl text-ink mb-2">
            Оставить заявку на запись
          </h2>
          <p className="text-sm text-muted mb-7">
            Заполните форму — администратор свяжется с вами для подтверждения удобного времени и ответит на все вопросы.
          </p>
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
