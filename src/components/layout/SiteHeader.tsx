"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Popover } from "@base-ui/react/popover";
import { Menu } from "@base-ui/react/menu";
import { Drawer } from "vaul";
import { AnimatePresence, motion } from "motion/react";
import {
  MapPin,
  Phone,
  MagnifyingGlass,
  CaretDown,
  InstagramLogo,
  List,
  X,
  ArrowRight,
  Clock,
  CalendarCheck,
  Sparkle,
} from "@phosphor-icons/react";
import { CLINIC_INFO, SERVICE_CATEGORIES, SPECIALISTS } from "@/data/clinic";
import { useClinicStore } from "@/store/useClinicStore";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const openBooking = useClinicStore((s) => s.openBooking);
  const toggleSearch = useClinicStore((s) => s.toggleSearch);
  const isMobileMenuOpen = useClinicStore((s) => s.isMobileMenuOpen);
  const setMobileMenuOpen = useClinicStore((s) => s.setMobileMenuOpen);

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaSlug, setActiveMegaSlug] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 42);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMegaSlug(null);
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  const handleMegaEnter = (slug: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMegaSlug(slug);
  };

  const handleMegaLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setActiveMegaSlug(null), 160);
  };

  const activeCategory = SERVICE_CATEGORIES.find((c) => c.slug === activeMegaSlug) ?? null;

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full bg-canvas transition-shadow duration-300",
        isScrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.06)]" : "border-b border-line"
      )}
    >
      {/* TIER 1: Utility bar (hides smoothly on scroll) */}
      <div
        className={cn(
          "hidden lg:block bg-canvas border-b border-line/80 overflow-hidden transition-all duration-300",
          isScrolled ? "h-0 border-b-0 opacity-0" : "h-10 opacity-100"
        )}
      >
        <div className="max-w-[1360px] mx-auto px-6 h-10 flex items-center justify-between gap-4 text-[12px] text-ink-soft">
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-brand transition-colors font-medium whitespace-nowrap"
            >
              <Phone size={14} weight="light" className="text-brand" />
              {CLINIC_INFO.phone}
            </a>

            <span className="h-3 w-px bg-line" />

            {/* Branch Popover (Base UI) */}
            <Popover.Root>
              <Popover.Trigger className="inline-flex items-center gap-1 text-ink-soft hover:text-brand transition-colors cursor-pointer whitespace-nowrap">
                <MapPin size={14} weight="light" className="text-brand" />
                <span>{CLINIC_INFO.address}</span>
                <CaretDown size={11} weight="light" />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner sideOffset={8} align="start" className="z-50">
                  <Popover.Popup className="w-[320px] bg-canvas border border-line shadow-[0_14px_40px_rgba(0,0,0,0.09)] p-5 focus:outline-none">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-brand mb-1">
                      Основной филиал
                    </p>
                    <p className="font-serif text-lg text-ink">{CLINIC_INFO.fullName}</p>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      {CLINIC_INFO.address}, {CLINIC_INFO.addressDetails}
                    </p>
                    <div className="mt-3 pt-3 border-t border-line space-y-1 text-xs text-ink-soft">
                      <p className="flex items-center gap-1.5">
                        <Clock size={13} weight="light" className="text-brand" />
                        {CLINIC_INFO.hoursWeekdays} • {CLINIC_INFO.hoursWeekends}
                      </p>
                      <p className="text-muted">Оплата картой и NFC • Платная парковка</p>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Link
                        href="/contacts"
                        className="flex-1 text-center border border-line py-2 text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ink transition-colors"
                      >
                        Схема проезда
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking({ source: "header-popover" })}
                        className="flex-1 bg-brand py-2 text-[11px] uppercase tracking-[0.12em] text-white hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        Записаться
                      </button>
                    </div>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </div>

          {/* Marquee Promo Pill */}
          <Link
            href="/promos"
            className="flex-1 max-w-[410px] h-7 rounded-full bg-sage border border-sage-border overflow-hidden flex items-center text-[11px] text-brand font-medium px-3"
          >
            <div className="animate-marquee items-center gap-8">
              {[...CLINIC_INFO.marqueeItems, ...CLINIC_INFO.marqueeItems].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Sparkle size={11} weight="fill" className="text-accent shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </Link>

          <div className="flex items-center gap-4 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-muted whitespace-nowrap">
              <Clock size={13} weight="light" />
              {CLINIC_INFO.hoursShort}
            </span>
            <button
              type="button"
              onClick={() => openBooking({ source: "header-expert" })}
              className="inline-flex items-center gap-2 hover:text-brand transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="flex -space-x-1.5">
                {SPECIALISTS.slice(0, 3).map((spec) => (
                  <img
                    key={spec.id}
                    src={spec.image}
                    alt={spec.name}
                    className="w-5 h-5 rounded-full object-cover ring-1 ring-white"
                  />
                ))}
              </span>
              <span className="underline underline-offset-4 decoration-sage-border hover:decoration-brand">
                Свяжитесь с экспертом
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* TIER 2: Main sticky row */}
      <div className="bg-canvas">
        <div
          className={cn(
            "max-w-[1360px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300",
            isScrolled ? "h-15" : "h-16 lg:h-[68px]"
          )}
        >
          {/* Left Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] tracking-[0.04em] text-ink-soft min-w-0 flex-1">
            <Menu.Root>
              <Menu.Trigger className="inline-flex items-center gap-1 hover:text-brand transition-colors cursor-pointer whitespace-nowrap">
                <span>О нас</span>
                <CaretDown size={11} weight="light" />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner sideOffset={10} align="start" className="z-50">
                  <Menu.Popup className="w-56 bg-canvas border border-line shadow-[0_12px_32px_rgba(0,0,0,0.08)] py-2 focus:outline-none">
                    <Menu.Item
                      render={<Link href="/about" />}
                      className="block px-4 py-2 text-[13px] text-ink hover:bg-sage/60 transition-colors cursor-pointer"
                    >
                      Философия и центр
                    </Menu.Item>
                    <Menu.Item
                      render={<Link href="/specialists" />}
                      className="block px-4 py-2 text-[13px] text-ink hover:bg-sage/60 transition-colors cursor-pointer"
                    >
                      Наши специалисты
                    </Menu.Item>
                    <Menu.Item
                      render={<Link href="/#equipment" />}
                      className="block px-4 py-2 text-[13px] text-ink hover:bg-sage/60 transition-colors cursor-pointer"
                    >
                      Парк аппаратов
                    </Menu.Item>
                    <Menu.Item
                      render={<Link href="/#reviews" />}
                      className="block px-4 py-2 text-[13px] text-ink hover:bg-sage/60 transition-colors cursor-pointer"
                    >
                      Отзывы (5.0 в Google)
                    </Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>

            <Link
              href="/services"
              className={cn(
                "hover:text-brand transition-colors whitespace-nowrap",
                pathname.startsWith("/services") && "text-brand font-medium"
              )}
            >
              Услуги
            </Link>
            <Link
              href="/prices"
              className={cn(
                "hover:text-brand transition-colors whitespace-nowrap",
                pathname === "/prices" && "text-brand font-medium"
              )}
            >
              Цены
            </Link>
            <Link
              href="/specialists"
              className={cn(
                "hover:text-brand transition-colors whitespace-nowrap",
                pathname === "/specialists" && "text-brand font-medium"
              )}
            >
              Специалисты
            </Link>
            <Link
              href="/promos"
              className={cn(
                "hover:text-brand transition-colors whitespace-nowrap",
                pathname === "/promos" && "text-brand font-medium"
              )}
            >
              Акции
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Открыть меню"
            className="lg:hidden p-1.5 -ml-1.5 text-ink hover:text-brand transition-colors"
          >
            <List size={24} weight="light" />
          </button>

          {/* Centered Brand Logo */}
          <Link href="/" className="shrink-0" aria-label="Swetlan Aesthetics — на главную">
            <BrandLogo compact={isScrolled} />
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 flex-1">
            <button
              type="button"
              onClick={toggleSearch}
              aria-label="Поиск услуг"
              className="inline-flex items-center gap-1.5 text-[13px] text-ink-soft hover:text-brand transition-colors cursor-pointer"
            >
              <MagnifyingGlass size={19} weight="light" />
              <span className="hidden xl:inline">Поиск</span>
            </button>

            <Link
              href="/contacts"
              className={cn(
                "hidden lg:inline text-[13px] tracking-[0.04em] text-ink-soft hover:text-brand transition-colors whitespace-nowrap",
                pathname === "/contacts" && "text-brand font-medium"
              )}
            >
              Контакты
            </Link>

            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Swetlan Aesthetics"
              className="hidden sm:inline-flex items-center justify-center text-ink-soft hover:text-brand transition-colors"
            >
              <InstagramLogo size={20} weight="light" />
            </a>

            <button
              type="button"
              onClick={() => openBooking({ source: "header-cta" })}
              className="hidden sm:inline-flex items-center gap-1.5 border border-brand bg-canvas px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-brand font-medium transition-colors hover:bg-brand hover:text-white cursor-pointer whitespace-nowrap"
            >
              Записаться
            </button>
          </div>
        </div>
      </div>

      {/* TIER 3: Service category bar with full-width hover mega-menus */}
      <div
        className="hidden lg:block relative border-t border-line/80 bg-canvas"
        onMouseLeave={handleMegaLeave}
      >
        <div className="max-w-[1360px] mx-auto px-6 h-10 flex items-center justify-center gap-7">
          {SERVICE_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/services/${category.slug}`}
              onMouseEnter={() => handleMegaEnter(category.slug)}
              onFocus={() => handleMegaEnter(category.slug)}
              className={cn(
                "h-full inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.08em] border-b-2 transition-colors whitespace-nowrap",
                activeMegaSlug === category.slug ||
                  pathname === `/services/${category.slug}`
                  ? "border-brand text-brand"
                  : "border-transparent text-ink-soft hover:text-brand"
              )}
            >
              {category.shortTitle}
            </Link>
          ))}
        </div>

        {/* Full-width Mega Menu Panel */}
        <AnimatePresence>
          {activeCategory && (
            <motion.div
              key={activeCategory.slug}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleMegaEnter(activeCategory.slug)}
              onMouseLeave={handleMegaLeave}
              className="absolute left-0 right-0 top-full z-40 bg-canvas border-t border-b border-line shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
            >
              <div className="max-w-[1360px] mx-auto px-6 py-7 grid grid-cols-12 gap-8">
                {/* Left Summary */}
                <div className="col-span-4 flex flex-col justify-between pr-4 border-r border-line">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-brand">
                      {activeCategory.startingPrice}
                    </p>
                    <h3 className="font-serif text-2xl text-ink mt-1">
                      {activeCategory.title}
                    </h3>
                    <p className="text-sm text-muted mt-2.5 leading-relaxed">
                      {activeCategory.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <Link
                      href={`/services/${activeCategory.slug}`}
                      onClick={() => setActiveMegaSlug(null)}
                      className="inline-flex items-center gap-1.5 border border-ink px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-white transition-colors"
                    >
                      Все процедуры
                      <ArrowRight size={13} weight="light" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMegaSlug(null);
                        openBooking({
                          serviceName: activeCategory.title,
                          price: activeCategory.startingPrice,
                          source: "mega-menu",
                        });
                      }}
                      className="inline-flex items-center gap-1.5 bg-brand px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-white hover:bg-brand-hover transition-colors cursor-pointer"
                    >
                      Записаться
                    </button>
                  </div>
                </div>

                {/* Right 2-column Procedure Grid */}
                <div className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-3">
                  {activeCategory.procedures.slice(0, 8).map((proc) => (
                    <button
                      key={proc.id}
                      type="button"
                      onClick={() => {
                        setActiveMegaSlug(null);
                        openBooking({
                          serviceName: proc.name,
                          price: proc.priceLabel,
                          source: "mega-menu-item",
                        });
                      }}
                      className="group flex items-center gap-3.5 p-2 text-left hover:bg-sage/45 transition-colors cursor-pointer"
                    >
                      <img
                        src={activeCategory.image}
                        alt={proc.name}
                        className="w-13 h-13 object-cover rounded-[10px] shrink-0 bg-surface"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-[13.5px] text-ink font-medium truncate group-hover:text-brand transition-colors">
                            {proc.name}
                          </p>
                          {proc.badge && (
                            <span className="shrink-0 bg-sage px-1.5 py-0.5 text-[10px] uppercase tracking-[0.06em] text-brand">
                              {proc.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted mt-0.5">
                          {proc.priceLabel}
                          {proc.duration ? ` • ${proc.duration}` : ""}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Drawer (Vaul) */}
      <Drawer.Root
        direction="left"
        open={isMobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" />
          <Drawer.Content className="fixed top-0 left-0 bottom-0 z-50 w-[86vw] max-w-[360px] bg-canvas flex flex-col border-r border-line focus:outline-none">
            <div className="px-5 py-4 border-b border-line flex items-center justify-between">
              <Drawer.Title className="sr-only">Меню навигации</Drawer.Title>
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть меню"
                className="p-1.5 text-muted hover:text-ink"
              >
                <X size={22} weight="light" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted mb-2">
                  Навигация
                </p>
                {[
                  { href: "/", label: "Главная" },
                  { href: "/services", label: "Все услуги" },
                  { href: "/prices", label: "Цены (прайс-лист)" },
                  { href: "/specialists", label: "Специалисты" },
                  { href: "/promos", label: "Акции и абонементы" },
                  { href: "/about", label: "О центре" },
                  { href: "/contacts", label: "Контакты и схема проезда" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 border-b border-line/60 text-[15px] text-ink hover:text-brand"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted mb-2">
                  Направления
                </p>
                {SERVICE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/services/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-sm text-ink-soft hover:text-brand"
                  >
                    <span>{cat.shortTitle}</span>
                    <span className="text-xs text-muted">{cat.startingPrice}</span>
                  </Link>
                ))}
              </div>

              <div className="bg-sage p-4 space-y-2 text-xs text-ink-soft">
                <p className="font-medium text-ink">{CLINIC_INFO.address}</p>
                <p>{CLINIC_INFO.addressDetails}</p>
                <p>{CLINIC_INFO.hoursWeekdays}</p>
                <p>{CLINIC_INFO.hoursWeekends}</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="block pt-1 text-sm font-medium text-brand"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            <div className="p-4 border-t border-line flex flex-col gap-2">
              <button
                type="button"
                onClick={() => openBooking({ source: "mobile-menu" })}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand py-3 text-xs uppercase tracking-[0.15em] text-white"
              >
                <CalendarCheck size={16} weight="light" />
                Записаться на приём
              </button>
              <a
                href={CLINIC_INFO.yclientsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center border border-ink py-2.5 text-xs uppercase tracking-[0.14em] text-ink"
              >
                Онлайн-запись YClients
              </a>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </header>
  );
}
