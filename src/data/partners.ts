import sportazaLogo from "@/assets/partner-sportaza.svg";
import betclicLogo from "@/assets/partner-betclic.svg";

export type Partner = {
  name: string;
  slug: string;
  tagline: string;
  bonus: string;
  description: string;
  perks: string[];
  code: string | null;
  affiliateUrl: string;
  image: string;
  accent: string;
  featured: boolean;
};

export const KICK_URL = "https://kick.com/snikerhd";

export const PARTNERS: Partner[] = [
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
    image: sportazaLogo,
    accent: "#ffb545",
    featured: true,
  },
  {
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
    image: betclicLogo,
    accent: "#d2161e",
    featured: false,
  },
];
