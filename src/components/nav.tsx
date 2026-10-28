"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, BadgeCheck } from "lucide-react";
import { TwitchIcon } from "./brand-icons";

const LINKS = [
  { href: "#parcerias", label: "Parcerias" },
  { href: "#codigos", label: "Bónus" },
  { href: "#twitch", label: "Twitch" },
  { href: "#sobre", label: "Sobre" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-twitch/20 bg-void/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#topo" className="group flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-xl border border-twitch/40 glow-purple">
            <Image
              src="/images/emblem.png"
              alt="Emblema sniker2k16"
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.18em] text-white sm:text-base">
            SNIKER<span className="grad-text">2K16</span>
          </span>
          <BadgeCheck className="h-4 w-4 text-ice" aria-label="Canal verificado" />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.22em] text-mist transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://twitch.tv/sniker2k16"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-twitch px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-[1.04] glow-purple"
          >
            <TwitchIcon className="h-4 w-4" />
            Seguir
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-twitch/30 text-white md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-twitch/20 bg-void/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-mist transition-colors hover:bg-twitch/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://twitch.tv/sniker2k16"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-twitch px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
              >
                <TwitchIcon className="h-4 w-4" />
                twitch.tv/sniker2k16
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
