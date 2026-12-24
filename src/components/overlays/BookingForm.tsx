"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react";
import { bookingFormSchema, type BookingFormValues } from "@/lib/schemas";
import { CLINIC_INFO, SERVICE_CATEGORIES, SPECIALISTS } from "@/data/clinic";
import { useCreateBookingMutation } from "@/hooks/useClinicQueries";
import { cn } from "@/lib/utils";

interface BookingFormProps {
  defaultService?: string;
  defaultSpecialist?: string;
  priceHint?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export function BookingForm({
  defaultService = "",
  defaultSpecialist = "",
  priceHint,
  onSuccess,
  compact = false,
}: BookingFormProps) {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const mutation = useCreateBookingMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      serviceName: defaultService,
      specialistName: defaultSpecialist,
      preferredDate: "",
      comment: "",
      consent: true,
    },
  });

  useEffect(() => {
    reset((prev) => ({
      ...prev,
      serviceName: defaultService || prev.serviceName,
      specialistName: defaultSpecialist || prev.specialistName,
    }));
  }, [defaultService, defaultSpecialist, reset]);

  const onSubmit = async (values: BookingFormValues) => {
    try {
      const response = await mutation.mutateAsync(values);
      setSubmittedId(response.requestId);
      toast.success("Заявка принята", {
        description: `Номер обращения ${response.requestId}. Администратор скоро свяжется с вами.`,
      });
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
          setSubmittedId(null);
        }, 1200);
      }
    } catch (err) {
      toast.error("Не удалось отправить заявку", {
        description: err instanceof Error ? err.message : "Попробуйте снова",
      });
    }
  };

  if (submittedId) {
    return (
      <div className="py-8 text-center flex flex-col items-center gap-3">
        <CheckCircle size={44} weight="light" className="text-brand" />
        <h3 className="font-serif text-2xl text-ink">Спасибо за обращение</h3>
        <p className="text-sm text-muted max-w-sm">
          Заявка <span className="text-ink font-medium">{submittedId}</span> зарегистрирована.
          Администратор Swetlan Aesthetics перезвонит вам в рабочее время для подтверждения визита.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <a
            href={CLINIC_INFO.yclientsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-brand bg-brand px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-hover"
          >
            Выбрать время в YClients
            <ArrowUpRight size={14} weight="light" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedId(null);
              reset({
                name: "",
                phone: "",
                serviceName: "",
                specialistName: "",
                preferredDate: "",
                comment: "",
                consent: true,
              });
            }}
            className="border border-line px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink"
          >
            Новая заявка
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-4", compact && "space-y-3.5")} noValidate>
      {(defaultService || priceHint) && (
        <div className="bg-sage border border-sage-border px-4 py-2.5 flex items-center justify-between gap-3">
          <span className="text-xs uppercase tracking-[0.08em] text-brand font-medium truncate">
            {defaultService || "Выбранная услуга"}
          </span>
          {priceHint && (
            <span className="text-xs text-ink whitespace-nowrap font-medium">{priceHint}</span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-name" className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5">
            Ваше имя *
          </label>
          <input
            id="booking-name"
            type="text"
            placeholder="Например, Анна"
            {...register("name")}
            className="w-full border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="booking-phone" className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5">
            Телефон *
          </label>
          <input
            id="booking-phone"
            type="tel"
            placeholder="+375 (33) 000-00-00"
            {...register("phone")}
            className="w-full border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-service" className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5">
            Услуга или направление
          </label>
          <input
            id="booking-service"
            list="swetlan-services-list"
            placeholder="Чистка лица, Sfera Tube, массаж..."
            {...register("serviceName")}
            className="w-full border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none"
          />
          <datalist id="swetlan-services-list">
            {SERVICE_CATEGORIES.flatMap((c) =>
              c.procedures.map((p) => <option key={p.id} value={p.name} />)
            )}
          </datalist>
        </div>

        <div>
          <label htmlFor="booking-specialist" className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5">
            Специалист
          </label>
          <select
            id="booking-specialist"
            {...register("specialistName")}
            className="w-full border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-brand focus:outline-none"
          >
            <option value="">Любой свободный специалист</option>
            {SPECIALISTS.map((spec) => (
              <option key={spec.id} value={spec.name}>
                {spec.name} — {spec.role}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor="booking-date" className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5">
            Желаемая дата и время
          </label>
          <input
            id="booking-date"
            type="text"
            placeholder="Например, в пятницу после 18:00"
            {...register("preferredDate")}
            className="w-full border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none"
          />
        </div>
      )}

      <div>
        <label htmlFor="booking-comment" className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5">
          Комментарий
        </label>
        <textarea
          id="booking-comment"
          rows={compact ? 2 : 3}
          placeholder="Пожелания или вопрос к специалисту"
          {...register("comment")}
          className="w-full border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none resize-none"
        />
      </div>

      <label className="flex items-start gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          {...register("consent")}
          className="mt-1 h-4 w-4 accent-[#2F3E34] shrink-0"
        />
        <span className="text-xs text-muted leading-relaxed">
          Я согласен(на) на обработку персональных данных и связь со мной администратором центра Swetlan Aesthetics.
        </span>
      </label>
      {errors.consent && <p className="text-xs text-red-700">{errors.consent.message}</p>}

      <div className="pt-1 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={isSubmitting || mutation.isPending}
          className="flex-1 bg-brand border border-brand px-6 py-3 text-xs uppercase tracking-[0.16em] text-white font-medium transition-colors hover:bg-brand-hover disabled:opacity-60 cursor-pointer"
        >
          {mutation.isPending ? "Отправка..." : "Оставить заявку"}
        </button>
        <a
          href={CLINIC_INFO.yclientsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 border border-ink px-5 py-3 text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-white whitespace-nowrap"
        >
          Онлайн в YClients
          <ArrowUpRight size={14} weight="light" />
        </a>
      </div>
    </form>
  );
}
