"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Link2, ShieldCheck, Sparkles } from "lucide-react";
import { TwitchIcon } from "./brand-icons";
import { Starfield } from "./starfield";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE },
});

export function Hero({ partnerCount }: { partnerCount: number }) {
  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-twitch/25 blur-[140px]" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-magenta/15 blur-[120px]" />
        <div className="absolute bottom-[-200px] left-[-160px] h-[420px] w-[520px] rounded-full bg-ice/10 blur-[130px]" />
      </div>
      <div className="grid-floor pointer-events-none absolute inset-x-0 bottom-0 h-[45%]" />
      <Starfield />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-10 px-5 pb-28 pt-36 sm:px-8 lg:flex-row lg:items-center lg:gap-6 lg:pt-24">
        {/* copy */}
        <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-twitch/40 bg-twitch/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-neon">
              <span className="h-2 w-2 rounded-full bg-twitch animate-pulse-dot" />
              twitch.tv/sniker2k16
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.15)}
            className="mt-7 font-display font-black leading-[0.95]"
          >
            <span className="block text-[13vw] tracking-tight text-white sm:text-7xl lg:text-[86px]">
              SNIKER
            </span>
            <span className="block text-[16vw] tracking-tight sm:text-8xl lg:text-[104px]">
              <span className="text-stroke">2K</span>
              <span className="grad-text drop-shadow-[0_0_28px_rgba(176,77,255,0.45)]">
                16
              </span>
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="mt-6 max-w-lg text-base leading-relaxed text-mist sm:text-lg"
          >
            O hub oficial de parcerias da stream —{" "}
            <span className="text-white">bónus exclusivos</span> e ofertas
            verificadas, reunidos num só lugar. Sem códigos complicados:
            entras pelo link oficial e o bónus é ativado automaticamente.
          </motion.p>

          <motion.div
            {...fadeUp(0.35)}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
          >
            <a
              href="#parcerias"
              className="card-sheen inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-twitch via-neon to-magenta px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:scale-[1.05] glow-purple"
            >
              Ver Parcerias
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="https://twitch.tv/sniker2k16"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-twitch/40 bg-white/[0.03] px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition-all duration-300 hover:border-twitch hover:bg-twitch/15"
            >
              <TwitchIcon className="h-4 w-4" />
              Ver na Twitch
            </a>
          </motion.div>

          {/* stats */}
          <motion.div
            {...fadeUp(0.45)}
            className="mt-12 grid w-full max-w-lg grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-panel/60 backdrop-blur"
          >
            {[
              { value: `${partnerCount}+`, label: "Parceiros" },
              { value: "2016", label: "Na Twitch" },
              { value: "PT / EN", label: "Streams" },
            ].map((s) => (
              <div key={s.label} className="px-3 py-4 text-center">
                <p className="font-display text-lg font-bold text-white sm:text-xl">
                  {s.value}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="relative hidden aspect-square w-full max-w-[420px] items-center justify-center lg:flex"
        >
          <div
            className="ring-dash absolute inset-0 animate-spin-slow opacity-70"
            aria-hidden="true"
          />
          <div
            className="absolute inset-8 rounded-full bg-twitch/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative aspect-square w-[74%] animate-float-y overflow-hidden rounded-full border-2 border-twitch/50 glow-purple">
            <Image
              src="/images/emblem.png"
              alt="Emblema oficial sniker2k16"
              fill
              priority
              sizes="(min-width: 1024px) 320px, 0px"
              className="object-cover"
            />
          </div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="glass absolute -left-6 top-10 flex items-center gap-2.5 rounded-2xl px-4 py-3"
          >
            <Sparkles className="h-4 w-4 text-gold" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-mist">
                Bónus
              </p>
              <p className="text-sm font-bold text-white">Exclusivos</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
            className="glass absolute -right-4 bottom-16 flex items-center gap-2.5 rounded-2xl px-4 py-3"
          >
            <Link2 className="h-4 w-4 text-ice" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-mist">
                Oferta via
              </p>
              <p className="text-sm font-bold text-white">Link Exclusivo</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
            className="glass absolute -bottom-2 left-10 flex items-center gap-2.5 rounded-2xl px-4 py-3"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-mist">
                Links
              </p>
              <p className="text-sm font-bold text-white">100% Verificados</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#parcerias"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.34em] text-mist transition-colors group-hover:text-white">
          Scroll
        </span>
        <span className="h-9 w-px bg-gradient-to-b from-twitch to-transparent" />
      </motion.a>
    </section>
  );
}
