"use client";

import { useEffect, useState } from "react";
import { useClinicStore } from "@/store/useClinicStore";

export function CookieBanner() {
  const cookieAccepted = useClinicStore((s) => s.cookieAccepted);
  const acceptCookies = useClinicStore((s) => s.acceptCookies);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || cookieAccepted) return null;

  return (
    <div className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-[440px] z-30 bg-canvas border border-line shadow-[0_8px_28px_rgba(0,0,0,0.08)] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3.5">
      <p className="text-xs text-muted leading-relaxed">
        Мы используем файлы cookie для корректной работы сайта, сохранения выбранного филиала и улучшения сервиса.
      </p>
      <button
        type="button"
        onClick={acceptCookies}
        className="shrink-0 border border-brand bg-brand px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-hover cursor-pointer"
      >
        Хорошо
      </button>
    </div>
  );
}
