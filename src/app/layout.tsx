import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Unbounded, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "sniker2k16 · Parcerias & Bónus Oficiais",
  description:
    "Hub oficial do streamer sniker2k16: parcerias verificadas, links exclusivos e bónus de boas-vindas. Parceiro principal: Sportaza. +18 · Joga com responsabilidade.",
  keywords: [
    "sniker2k16",
    "twitch",
    "streamer",
    "parcerias",
    "bónus",
    "link de afiliado",
    "sportaza",
  ],
  openGraph: {
    title: "sniker2k16 · Parcerias & Bónus Oficiais",
    description:
      "Parcerias verificadas e links exclusivos da stream. Parceiro principal: Sportaza.",
    images: ["/images/emblem.png"],
    locale: "pt_PT",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body
        className={`${unbounded.variable} ${grotesk.variable} ${jetbrains.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
