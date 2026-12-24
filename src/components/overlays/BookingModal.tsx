"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Drawer } from "vaul";
import { X } from "@phosphor-icons/react";
import { useClinicStore } from "@/store/useClinicStore";
import { CLINIC_INFO } from "@/data/clinic";
import { BookingForm } from "@/components/overlays/BookingForm";

export function BookingModal() {
  const isOpen = useClinicStore((s) => s.isBookingOpen);
  const context = useClinicStore((s) => s.bookingContext);
  const closeBooking = useClinicStore((s) => s.closeBooking);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) {
    return (
      <Drawer.Root
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) closeBooking();
        }}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
          <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 bg-canvas max-h-[92vh] flex flex-col border-t border-line focus:outline-none">
            <div className="mx-auto mt-3 mb-2 h-1 w-10 bg-line shrink-0" />
            <div className="px-5 pb-3 border-b border-line flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-brand">
                  {CLINIC_INFO.addressDetails}
                </p>
                <Drawer.Title className="font-serif text-xl text-ink mt-0.5">
                  Запись в Swetlan Aesthetics
                </Drawer.Title>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Закрыть окно записи"
                className="p-1.5 text-muted hover:text-ink transition-colors"
              >
                <X size={20} weight="light" />
              </button>
            </div>
            <div className="px-5 py-4 overflow-y-auto">
              <BookingForm
                defaultService={context.serviceName}
                defaultSpecialist={context.specialistName}
                priceHint={context.price}
                onSuccess={closeBooking}
                compact
              />
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeBooking();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 w-full max-w-[560px] -translate-x-1/2 -translate-y-1/2 bg-canvas border border-line p-8 shadow-[0_24px_64px_rgba(0,0,0,0.12)] transition-all duration-200 data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.98]">
          <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-line">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-brand mb-1">
                {CLINIC_INFO.fullName} • {CLINIC_INFO.phone}
              </p>
              <Dialog.Title className="font-serif text-2xl sm:text-[28px] leading-tight text-ink">
                Запись на консультацию или процедуру
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted mt-1.5">
                Оставьте контакты — администратор подберёт удобное время, или перейдите к мгновенной записи в YClients.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Закрыть окно записи"
              className="p-1.5 text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
            >
              <X size={22} weight="light" />
            </Dialog.Close>
          </div>

          <BookingForm
            defaultService={context.serviceName}
            defaultSpecialist={context.specialistName}
            priceHint={context.price}
            onSuccess={closeBooking}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
