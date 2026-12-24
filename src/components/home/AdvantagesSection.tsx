"use client";

import { useState } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { CaretDown } from "@phosphor-icons/react";
import { ADVANTAGES } from "@/data/clinic";
import { cn } from "@/lib/utils";

export function AdvantagesSection() {
  const [open, setOpen] = useState(false);

  const primary = ADVANTAGES.slice(0, 3);
  const secondary = ADVANTAGES.slice(3);

  return (
    <section className="bg-surface border-t border-b border-line/70 py-16 lg:py-22">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-brand mb-2">
            Подход и стандарты
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-ink font-normal">
            Почему выбирают Swetlan Aesthetics?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {primary.map((item) => (
            <article key={item.number} className="bg-canvas border border-line/80 flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-sage/30">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-0 left-0 bg-canvas px-3.5 py-2 font-serif text-xl text-brand">
                  {item.number}.
                </span>
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-lg font-medium text-ink leading-snug">{item.title}</h3>
                <p className="text-sm text-muted mt-2.5 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <Collapsible.Root open={open} onOpenChange={setOpen}>
          <Collapsible.Panel className="collapsible-panel">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {secondary.map((item) => (
                <article key={item.number} className="bg-canvas border border-line/80 flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sage/30">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-0 left-0 bg-canvas px-3.5 py-2 font-serif text-xl text-brand">
                      {item.number}.
                    </span>
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-lg font-medium text-ink leading-snug">{item.title}</h3>
                    <p className="text-sm text-muted mt-2.5 leading-relaxed">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Collapsible.Panel>

          <div className="mt-8 flex justify-center">
            <Collapsible.Trigger className="inline-flex items-center gap-2 border border-ink bg-canvas px-7 py-3 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white cursor-pointer">
              <span>{open ? "Скрыть преимущества" : "Показать ещё преимущества"}</span>
              <CaretDown
                size={14}
                weight="light"
                className={cn("transition-transform duration-300", open && "rotate-180")}
              />
            </Collapsible.Trigger>
          </div>
        </Collapsible.Root>
      </div>
    </section>
  );
}
