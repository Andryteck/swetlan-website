import { z } from "zod";

export const bookingFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите ваше имя (минимум 2 символа)")
    .max(80, "Слишком длинное имя"),
  phone: z
    .string()
    .trim()
    .min(7, "Укажите корректный номер телефона")
    .regex(/^[+\d\s()-]{7,24}$/, "Формат: +375 (33) 333-56-78"),
  serviceName: z.string().trim().max(160).optional(),
  specialistName: z.string().trim().max(100).optional(),
  preferredDate: z.string().trim().max(40).optional(),
  comment: z.string().trim().max(500).optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Необходимо согласие на обработку персональных данных",
  }),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
