import { NextResponse, type NextRequest } from "next/server";
import { PARTNERS } from "@/data/partners";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const partner = PARTNERS.find((p) => p.slug === slug);

  if (partner) {
    return NextResponse.redirect(partner.affiliateUrl, 307);
  }
  return NextResponse.redirect(new URL("/#parcerias", request.url), 302);
}
