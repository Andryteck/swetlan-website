"use client";

import { useState } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { CaretDown } from "@phosphor-icons/react";
import { CLINIC_INFO } from "@/data/clinic";
import { cn } from "@/lib/utils";

export function SeoExpandableSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-line/70">
      <div className="max-w-[920px]">
        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Центр эстетической косметологии Swetlan Aesthetics в Минске
        </h2>
        <p className="text-sm text-muted mt-3 leading-relaxed">
          Swetlan Aesthetics ({CLINIC_INFO.address}, {CLINIC_INFO.addressDetails}) — это современное пространство эстетики лица и тела рядом со станцией метро Грушевка. Мы объединяем внимательный персональный сервис, проверенные аппаратные методики и сертифицированную космецевтику.
        </p>

        <Collapsible.Root open={open} onOpenChange={setOpen}>
          <Collapsible.Panel className="collapsible-panel">
            <div className="pt-3 space-y-3 text-sm text-muted leading-relaxed">
              <p>
                В направлении коррекции фигуры представлен оригинальный аппарат Sfera Tube. На нём мы проводим два вида процедур: аппаратный массаж (45 и 60 минут — действуют абонементы с градацией скидки от 10% за 5 сеансов до 20% за 10 сеансов) и прицельную липокоррекцию зон живота, бёдер, ягодиц, боков, коленей, голени и холки (курс 2–3 сеанса с интервалом 3 недели).
              </p>
              <p>
                В косметологическом кабинете выполняются ультразвуковая, механическая, комбинированная и 10-этапная чистки лица, классический массаж лица, карбокситерапия, альгинатные маски и пилинги ведущих брендов: BioRePeelCl3, PEACH PEEL, PRX-T33, Smichae Peel, pHformula и Yellow Peel. Также доступны ручной массаж, SPA-программы и обёртывания, лазерное омоложение и эпиляция, кинезио-тейпирование и современный солярий MegaSun с коллагеновыми лампами.
              </p>
              <p>
                Центр работает ежедневно ({CLINIC_INFO.hoursWeekdays}, {CLINIC_INFO.hoursWeekends}). Доступна оплата банковскими картами и NFC, рядом предусмотрена платная парковка. Онлайн-запись через YClients открыта круглосуточно.
              </p>
            </div>
          </Collapsible.Panel>

          <Collapsible.Trigger className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-brand hover:text-brand-hover transition-colors cursor-pointer">
            <span>{open ? "Свернуть" : "Развернуть"}</span>
            <CaretDown
              size={14}
              weight="light"
              className={cn("transition-transform duration-300", open && "rotate-180")}
            />
          </Collapsible.Trigger>
        </Collapsible.Root>
      </div>
    </section>
  );
}
