import { NextResponse, type NextRequest } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { partners } from "@/db/schema";

const FALLBACK_URLS: Record<string, string> = {
  sportaza: "https://sportaza-5178.com/pt/#registration",
  betclic: "https://www.betclic.pt/register?af_sub5=SNIK2F8N",
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const rows = await db
      .update(partners)
      .set({ clicks: sql`${partners.clicks} + 1` })
      .where(and(eq(partners.slug, slug), eq(partners.active, true)))
      .returning({ url: partners.affiliateUrl });

    const destination = rows[0]?.url ?? FALLBACK_URLS[slug];

    if (destination) {
      return NextResponse.redirect(destination, 307);
    }
  } catch {
    const destination = FALLBACK_URLS[slug];
    if (destination) {
      return NextResponse.redirect(destination, 307);
    }
  }

  return NextResponse.redirect(new URL("/#parcerias", request.url), 302);
}
