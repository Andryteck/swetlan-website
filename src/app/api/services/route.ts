import { NextResponse } from "next/server";
import { SERVICE_CATEGORIES } from "@/data/clinic";

export async function GET() {
  return NextResponse.json({
    categories: SERVICE_CATEGORIES,
    totalCategories: SERVICE_CATEGORIES.length,
    totalProcedures: SERVICE_CATEGORIES.reduce(
      (sum, c) => sum + c.procedures.length,
      0
    ),
  });
}
