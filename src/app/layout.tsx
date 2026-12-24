import type { Metadata } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const jost = Jost({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Swetlan Aesthetics — Центр эстетической косметологии и коррекции фигуры в Минске",
  description:
    "Swetlan Aesthetics (by Dr. Swetlan aesthetic centre): косметология лица, чистки, пилинги BioRePeelCl3 / PRX-T33, коррекция фигуры Sfera Tube, ручной массаж, лазерная эпиляция, SPA и солярий MegaSun. Минск, пр-т Дзержинского, 3Б (ТЦ Ocean, ст. м. Грушевка). Рейтинг 5.0 в Google.",
  keywords: [
    "Swetlan Aesthetics",
    "косметология Минск",
    "Sfera Tube Минск",
    "чистка лица Грушевка",
    "лазерная эпиляция Минск",
    "массаж Дзержинского 3Б",
    "солярий MegaSun Минск",
  ],
  openGraph: {
    title: "Swetlan Aesthetics — Центр эстетической косметологии в Минске",
    description:
      "Услуги и сервис премиум-класса. Пр-т Дзержинского, 3Б (ТЦ Ocean, 3 этаж). Онлайн-запись 24/7.",
    type: "website",
    locale: "ru_BY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${jost.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
