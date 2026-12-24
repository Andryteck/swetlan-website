import { NextRequest, NextResponse } from "next/server";
import { bookingFormSchema } from "@/lib/schemas";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = bookingFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Проверьте корректность заполнения полей формы",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const requestId = `SA-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        requestId,
        message:
          "Заявка принята! Администратор Swetlan Aesthetics свяжется с вами в ближайшее время.",
        booking: {
          name: parsed.data.name,
          phone: parsed.data.phone,
          serviceName: parsed.data.serviceName || "Консультация",
          specialistName: parsed.data.specialistName || "Любой свободный мастер",
          preferredDate: parsed.data.preferredDate || "",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Не удалось обработать запрос. Попробуйте снова." },
      { status: 500 }
    );
  }
}
