import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Flame,
  Link2,
  Lock,
  MousePointerClick,
} from "lucide-react";
import type { Partner } from "@/lib/partners";
import { CopyCode } from "./copy-code";
import { Reveal } from "./reveal";

function FeaturedCard({ partner }: { partner: Partner }) {
  const accent = partner.accent ?? "#ffb545";
  return (
    <article
      style={{ ["--accent" as string]: accent }}
      className="card-sheen group relative overflow-hidden rounded-3xl border border-[color:var(--accent)]/30 bg-panel"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-[110px]"
        style={{ background: accent }}
        aria-hidden="true"
      />
      <div className="grid lg:grid-cols-[1.05fr_1fr]">
        {/* art */}
        <div className="relative min-h-[260px] overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(255,181,69,0.16),transparent_62%)] lg:min-h-[460px]">
          {partner.image &&
            (partner.image.endsWith(".svg") ? (
              <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12">
                <div className="relative w-full max-w-[340px] rounded-3xl bg-white px-8 py-7 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/50 transition-transform duration-700 group-hover:scale-[1.04]">
                  <Image
                    src={partner.image}
                    alt={`Logotipo do parceiro ${partner.name}`}
                    width={500}
                    height={164}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            ) : (
              <Image
                src={partner.image}
                alt={`Parceiro oficial ${partner.name}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
            ))}
          <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-panel/30 lg:to-panel" />
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-4 py-2 backdrop-blur">
            <BadgeCheck className="h-4 w-4 text-ice" />
            <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-white">
              Parceiro Oficial
            </span>
          </div>
          <div className="absolute bottom-5 left-5 right-5 lg:hidden">
            <h3 className="font-display text-4xl font-black uppercase text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)]">
              {partner.name}
            </h3>
          </div>
        </div>

        {/* content */}
        <div className="relative flex flex-col gap-5 p-6 sm:p-10">
          <div className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[color:var(--accent)]">
              {partner.tagline}
            </p>
            <h3 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white">
              {partner.name}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <Flame className="h-6 w-6 shrink-0 text-[color:var(--accent)]" />
            <p className="font-display text-2xl font-black uppercase leading-tight grad-gold sm:text-3xl">
              {partner.bonus}
            </p>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-mist sm:text-[15px]">
            {partner.description}
          </p>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {(partner.perks ?? []).map((perk) => (
              <li key={perk} className="flex items-start gap-2 text-[13px] text-white/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--accent)]" />
                {perk}
              </li>
            ))}
          </ul>

          {partner.code ? (
            <CopyCode code={partner.code} accent={accent} />
          ) : (
            <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-[color:var(--accent)]/60 bg-black/40 px-4 py-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[color:var(--accent)]/50 bg-[color:var(--accent)]/10 text-[color:var(--accent)]">
                <Link2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-mist">
                  Parceria por link exclusivo
                </p>
                <p className="mt-0.5 text-sm font-bold leading-snug text-white">
                  O bónus é ativado automaticamente — sem código
                </p>
              </div>
            </div>
          )}

          <div className="mt-auto flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <a
              href={`/go/${partner.slug}`}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-black transition-transform duration-300 hover:scale-[1.03] glow-gold"
              style={{
                background: `linear-gradient(95deg, #ffe3ae, ${accent} 55%, #ff7847)`,
              }}
            >
              Resgatar Bónus
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-mist">
              <MousePointerClick className="h-3.5 w-3.5" />
              {partner.clicks > 0 ? `${partner.clicks} resgates` : "Novo"}
            </span>
          </div>

          <p className="text-[11px] leading-relaxed text-mist/70">
            +18 · Aplicam-se Termos & Condições no site do parceiro. Joga com
            responsabilidade.
          </p>
        </div>
      </div>
    </article>
  );
}

function CompactCard({ partner, index }: { partner: Partner; index: number }) {
  const accent = partner.accent ?? "#9146ff";
  return (
    <Reveal delay={index * 0.08}>
      <article
        style={{ ["--accent" as string]: accent }}
        className="card-sheen group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-line bg-panel/80 p-6 transition-colors duration-300 hover:border-[color:var(--accent)]/50"
      >
        <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_35%,rgba(255,181,69,0.18),transparent_65%)]">
          {partner.image &&
            (partner.image.endsWith(".svg") ? (
              <div className="relative z-10 rounded-2xl bg-white px-5 py-3.5 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.9)] ring-1 ring-white/50 transition-transform duration-700 group-hover:scale-[1.05]">
                <Image
                  src={partner.image}
                  alt={`Logotipo do parceiro ${partner.name}`}
                  width={300}
                  height={98}
                  className="h-8 w-auto"
                />
              </div>
            ) : (
              <Image
                src={partner.image}
                alt={`Parceiro oficial ${partner.name}`}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.07]"
              />
            ))}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-panel/80 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-white backdrop-blur">
            Parceiro Oficial
          </span>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--accent)]">
          {partner.tagline}
        </p>
        <h3 className="font-display text-2xl font-black uppercase text-white">
          {partner.name}
        </h3>
        <p className="font-display text-lg font-bold uppercase grad-gold">
          {partner.bonus}
        </p>
        {partner.code && <CopyCode code={partner.code} accent={accent} />}
        <a
          href={`/go/${partner.slug}`}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[color:var(--accent)]/50 bg-[color:var(--accent)]/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[color:var(--accent)]/25"
        >
          Visitar Site
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </article>
    </Reveal>
  );
}

function LockedCard({ index }: { index: number }) {
  return (
    <Reveal delay={0.1 + index * 0.08}>
      <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border border-dashed border-twitch/30 bg-panel/40 p-8 text-center">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, #9146ff 0%, transparent 55%)",
          }}
          aria-hidden="true"
        />
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-twitch/30 bg-twitch/10">
          <Lock className="h-6 w-6 text-neon" />
        </span>
        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white/90">
          Nova Parceria
        </h3>
        <p className="max-w-[240px] text-sm leading-relaxed text-mist">
          Em negociação — anunciada em breve durante a stream. Fica atento.
        </p>
        <span className="rounded-full border border-twitch/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-neon">
          Em Breve
        </span>
      </div>
    </Reveal>
  );
}

export function PartnersSection({ partners }: { partners: Partner[] }) {
  const [featured, ...rest] = partners;
  const lockedCount = Math.max(0, 3 - partners.length);

  return (
    <section id="parcerias" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-twitch/10 blur-[140px]"
        aria-hidden="true"
      />

      <Reveal className="relative mb-14 flex flex-col items-end justify-between gap-6 sm:mb-16 md:flex-row">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.34em] text-neon">
            <span className="h-px w-10 bg-gradient-to-r from-twitch to-transparent" />
            Apenas parceiros verificados
          </p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[1.02] tracking-tight text-white sm:text-6xl">
            Parcerias
            <span className="grad-text block">da Stream</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-mist md:text-right">
          Cada parceiro é usado e aprovado por mim. Entra através do link
          oficial para desbloquear o bónus e apoiar o canal ao mesmo tempo.
        </p>
      </Reveal>

      <div className="relative flex flex-col gap-6" id="codigos">
        {featured && (
          <Reveal>
            <FeaturedCard partner={featured} />
          </Reveal>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          {rest.map((partner, i) => (
            <CompactCard key={partner.slug} partner={partner} index={i} />
          ))}
          {Array.from({ length: lockedCount }).map((_, i) => (
            <LockedCard key={`locked-${i}`} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
