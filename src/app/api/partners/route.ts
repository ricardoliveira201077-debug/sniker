import { NextResponse } from "next/server";
import { getActivePartners } from "@/lib/partners";

export const dynamic = "force-dynamic";

export async function GET() {
  const partners = await getActivePartners();
  return NextResponse.json(
    {
      data: partners.map((p) => ({
        name: p.name,
        slug: p.slug,
        tagline: p.tagline,
        bonus: p.bonus,
        code: p.code,
        featured: p.featured,
        clicks: p.clicks,
        redirect: `/go/${p.slug}`,
      })),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
