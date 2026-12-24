import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { SERVICE_CATEGORIES } from "@/data/clinic";
import { ServicePriceListClient } from "@/components/services/ServicePriceListClient";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Услуга не найдена — Swetlan Aesthetics" };
  return {
    title: `${category.title} — цены в Минске | Swetlan Aesthetics`,
    description: category.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <div>
      {/* Editorial Hero Strip */}
      <div className="bg-surface border-b border-line">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-muted hover:text-brand transition-colors mb-5"
            >
              <ArrowLeft size={14} weight="light" />
              Все направления
            </Link>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
              {category.startingPrice} • {category.subtitle}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
              {category.title}
            </h1>
            <p className="text-base text-ink-soft mt-4 leading-relaxed max-w-2xl">
              {category.description}
            </p>
            <ul className="mt-6 space-y-2">
              {category.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle size={17} weight="light" className="text-brand shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-canvas border border-line">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Price List */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-1">
              Актуальный прайс (BYN)
            </p>
            <h2 className="font-serif text-3xl text-ink font-normal">
              Процедуры и стоимость
            </h2>
          </div>
          <Link
            href="/prices"
            className="text-xs uppercase tracking-[0.14em] text-ink underline underline-offset-4 hover:text-brand"
          >
            Открыть общий прайс-лист
          </Link>
        </div>

        <ServicePriceListClient
          procedures={category.procedures}
          categoryTitle={category.title}
        />
      </div>
    </div>
  );
}
