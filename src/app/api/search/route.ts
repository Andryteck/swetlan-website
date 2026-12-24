import { NextRequest, NextResponse } from "next/server";
import { getAllProceduresFlat, SERVICE_CATEGORIES, SPECIALISTS } from "@/data/clinic";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";

  if (!q) {
    return NextResponse.json({
      query: "",
      procedures: getAllProceduresFlat().slice(0, 8),
      categories: SERVICE_CATEGORIES.slice(0, 4),
      specialists: SPECIALISTS.slice(0, 3),
    });
  }

  const procedures = getAllProceduresFlat().filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryTitle.toLowerCase().includes(q) ||
      (p.group?.toLowerCase().includes(q) ?? false) ||
      (p.note?.toLowerCase().includes(q) ?? false)
  );

  const categories = SERVICE_CATEGORIES.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
  );

  const specialists = SPECIALISTS.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.role.toLowerCase().includes(q) ||
      s.specialties.some((sp) => sp.toLowerCase().includes(q))
  );

  return NextResponse.json({
    query: q,
    procedures: procedures.slice(0, 12),
    categories,
    specialists,
  });
}
