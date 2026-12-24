import { NextResponse } from "next/server";
import { SPECIALISTS } from "@/data/clinic";

export async function GET() {
  return NextResponse.json({
    specialists: SPECIALISTS,
    total: SPECIALISTS.length,
  });
}
