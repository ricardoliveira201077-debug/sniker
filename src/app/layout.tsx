import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Unbounded, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060808",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: "snikerhd · Parcerias & Bónus Oficiais na Kick",
  description:
    "Hub oficial do streamer snikerhd na Kick: parcerias verificadas, links exclusivos e bónus de boas-vindas. +18 · Joga com responsabilidade.",
  keywords: ["snikerhd", "kick", "streamer", "parcerias", "bónus", "sportaza", "betclic"],
  openGraph: {
    title: "snikerhd · Parcerias & Bónus Oficiais na Kick",
    description:
      "Parcerias verificadas e links exclusivos da stream do snikerhd na Kick.",
    images: ["/images/emblem.png"],
    locale: "pt_PT",
    type: "website",
  },
  icons: { icon: "/images/emblem.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt"
      className={`${unbounded.variable} ${grotesk.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
