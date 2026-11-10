import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { partners } from "@/db/schema";

export type Partner = typeof partners.$inferSelect;

/**
 * Fallback shown if the database is not reachable yet (e.g. first boot
 * before migrations/seed run). Keeps the site fully functional.
 */
export const FALLBACK_PARTNERS: Partner[] = [
  {
    id: 0,
    name: "Sportaza",
    slug: "sportaza",
    tagline: "Apostas Desportivas & Casino",
    bonus: "BÓNUS 100% ATÉ 100€",
    description:
      "Apostas desportivas com odds competitivas, casino ao vivo e milhares de slots. Regista-te através do link oficial da stream e a oferta de boas-vindas é ativada automaticamente — sem precisares de código.",
    perks: [
      "Bónus de boas-vindas no 1.º depósito",
      "Apostas ao vivo em todos os desportos",
      "Casino ao vivo + slots premium",
      "Levantamentos rápidos e seguros",
    ],
    code: null,
    affiliateUrl: "https://sportaza-5178.com/pt/#registration",
    image: "/images/partner-sportaza.svg",
    accent: "#ffb545",
    featured: true,
    active: true,
    sortOrder: 1,
    clicks: 0,
    createdAt: new Date(),
  },
  {
    id: 1,
    name: "Betclic",
    slug: "betclic",
    tagline: "Apostas, Casino & Jogos ao Vivo",
    bonus: "OFERTA DE BOAS-VINDAS",
    description:
      "Um dos operadores de referência do mercado português: apostas desportivas, casino e casino ao vivo na mesma conta. Regista-te pelo link oficial da stream e a oferta de boas-vindas fica associada à tua conta.",
    perks: [
      "Apostas desportivas e mercados ao vivo",
      "Casino, slots e casino ao vivo",
      "Apps para iOS e Android",
      "Licenciado pelo SRIJ",
    ],
    code: null,
    affiliateUrl: "https://www.betclic.pt/register?af_sub5=SNIK2F8N",
    image: "/images/partner-betclic.svg",
    accent: "#d2161e",
    featured: false,
    active: true,
    sortOrder: 2,
    clicks: 0,
    createdAt: new Date(),
  },
];

export async function getActivePartners(): Promise<Partner[]> {
  try {
    const rows = await db
      .select()
      .from(partners)
      .where(eq(partners.active, true))
      .orderBy(desc(partners.featured), asc(partners.sortOrder), asc(partners.id));
    return rows.length > 0 ? rows : FALLBACK_PARTNERS;
  } catch {
    return FALLBACK_PARTNERS;
  }
}
