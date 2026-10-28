import Image from "next/image";
import { ExternalLink, HeartHandshake, ShieldAlert } from "lucide-react";
import {
  TwitchIcon,
  YouTubeIcon,
  InstagramIcon,
  XIcon,
  DiscordIcon,
} from "./brand-icons";

const SOCIALS = [
  { icon: TwitchIcon, label: "Twitch", href: "https://twitch.tv/sniker2k16" },
  { icon: YouTubeIcon, label: "YouTube", href: "https://youtube.com/@sniker2k16" },
  { icon: DiscordIcon, label: "Discord", href: "https://discord.gg/sniker2k16" },
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/sniker2k16" },
  { icon: XIcon, label: "X / Twitter", href: "https://x.com/sniker2k16" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-panel/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <span className="relative h-14 w-14 overflow-hidden rounded-2xl border border-twitch/40 glow-purple">
              <Image
                src="/images/emblem.png"
                alt="Emblema sniker2k16"
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="font-display text-lg font-bold tracking-[0.14em] text-white">
                SNIKER<span className="grad-text">2K16</span>
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-mist">
                Hub oficial de parcerias
              </p>
            </div>
          </div>

          <div id="sociais" className="flex flex-wrap items-center gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-void/60 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-twitch hover:text-white hover:glow-purple"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 rounded-3xl border border-gold/25 bg-gold/[0.04] p-6 sm:grid-cols-2 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <p className="text-[13px] leading-relaxed text-mist">
              <span className="font-bold text-gold">+18 · Joga com responsabilidade.</span>{" "}
              O jogo pode causar dependência. Joga apenas por diversão e com
              dinheiro que podes perder. Procura ajuda em{" "}
              <a
                href="https://jogoresponsavel.pt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white underline decoration-gold/60 underline-offset-2 hover:text-gold"
              >
                jogaresponsavel.pt
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              ou na linha de apoio 1414.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-ice" />
            <p className="text-[13px] leading-relaxed text-mist">
              <span className="font-bold text-ice">Divulgação de afiliado.</span>{" "}
              Alguns links nesta página são links de afiliado — posso receber
              uma comissão por registos feitos através deles, sem qualquer
              custo adicional para ti. Este site não é um casino nem casa de
              apostas.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-mist">
            © {new Date().getFullYear()} sniker2k16 · Todos os direitos reservados
          </p>
          <p className="text-[11px] uppercase tracking-[0.24em] text-mist/70">
            Feito com orgulho em Portugal
          </p>
        </div>
      </div>
    </footer>
  );
}
