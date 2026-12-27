"use client";

import { PhoneCall } from "@phosphor-icons/react";
import { useClinicStore } from "@/store/useClinicStore";

export function FloatingCallbackButton() {
  const openBooking = useClinicStore((s) => s.openBooking);

  return (
    <button
      type="button"
      onClick={() => openBooking({ source: "floating-button" })}
      aria-label="Заказать обратный звонок или записаться"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-brand text-white flex items-center justify-center shadow-[0_8px_24px_rgba(47,62,52,0.28)] border border-white/20 transition-transform duration-300 hover:scale-105 hover:bg-brand-hover cursor-pointer"
    >
      <PhoneCall size={22} weight="light" />
    </button>
  );
}
