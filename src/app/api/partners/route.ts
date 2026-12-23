import { NextResponse } from "next/server";
import { PARTNERS } from "@/data/partners";

export async function GET() {
  return NextResponse.json({
    data: PARTNERS.map((p) => ({
      name: p.name,
      slug: p.slug,
      tagline: p.tagline,
      bonus: p.bonus,
      code: p.code,
      featured: p.featured,
      redirect: `/go/${p.slug}`,
    })),
  });
}
