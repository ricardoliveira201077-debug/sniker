import "dotenv/config";
import { db } from "./index";
import { partners } from "./schema";

const seedData = [
  {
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
    image: "/images/partner-sportaza.jpg",
    accent: "#ffb545",
    featured: true,
    active: true,
    sortOrder: 1,
  },
] as const;

async function seed() {
  for (const partner of seedData) {
    await db
      .insert(partners)
      .values({
        name: partner.name,
        slug: partner.slug,
        tagline: partner.tagline,
        bonus: partner.bonus,
        description: partner.description,
        perks: [...partner.perks],
        code: partner.code,
        affiliateUrl: partner.affiliateUrl,
        image: partner.image,
        accent: partner.accent,
        featured: partner.featured,
        active: partner.active,
        sortOrder: partner.sortOrder,
      })
      .onConflictDoUpdate({
        target: partners.slug,
        set: {
          name: partner.name,
          tagline: partner.tagline,
          bonus: partner.bonus,
          description: partner.description,
          perks: [...partner.perks],
          code: partner.code,
          affiliateUrl: partner.affiliateUrl,
          image: partner.image,
          accent: partner.accent,
          featured: partner.featured,
          active: partner.active,
          sortOrder: partner.sortOrder,
        },
      });
    console.log(`✓ Parceiro "${partner.name}" sincronizado`);
  }
  console.log("Seed concluído.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Erro no seed:", err);
  process.exit(1);
});
