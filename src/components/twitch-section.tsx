import Image from "next/image";
import { CalendarClock, Gift, MessageCircle } from "lucide-react";
import { TwitchIcon } from "./brand-icons";
import { Reveal } from "./reveal";

const SCHEDULE = [
  { day: "SEG – SEX", time: "19H – 00H" },
  { day: "SÁB", time: "16H – 00H" },
  { day: "DOM", time: "Off / VODs" },
];

export function TwitchSection() {
  return (
    <section id="twitch" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-void via-[#150829] to-void" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-140px] top-[-140px] h-[420px] w-[420px] rounded-full bg-magenta/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-twitch/40 via-magenta/20 to-ice/20 blur-2xl" aria-hidden="true" />
            <div className="card-sheen relative h-full w-full overflow-hidden rounded-[2rem] border border-twitch/40">
              <Image
                src="/images/mascot.png"
                alt="Mascote do streamer sniker2k16"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/15 bg-black/55 px-5 py-3.5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#eb0400] animate-pulse-dot" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-white">
                    Ao vivo na Twitch
                  </span>
                </div>
                <TwitchIcon className="h-4 w-4 text-neon" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.34em] text-neon">
              <span className="h-px w-10 bg-gradient-to-r from-twitch to-transparent" />
              Junta-te à comunidade
            </p>
            <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[1.02] tracking-tight text-white sm:text-6xl">
              Segue a
              <span className="grad-text block">Stream</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-mist">
              FPS, variedade e muita conversa. Os códigos de parceria são
              anunciados primeiro na stream — e há giveaways exclusivos para
              subs e seguidores.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 grid gap-3 sm:grid-cols-3">
            {SCHEDULE.map((s) => (
              <div
                key={s.day}
                className="rounded-2xl border border-line bg-panel/70 px-4 py-4 text-center backdrop-blur"
              >
                <CalendarClock className="mx-auto h-4 w-4 text-neon" />
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  {s.day}
                </p>
                <p className="mt-0.5 text-xs text-mist">{s.time}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.18} className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://twitch.tv/sniker2k16"
              target="_blank"
              rel="noopener noreferrer"
              className="card-sheen inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-twitch to-neon px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:scale-[1.05] glow-purple"
            >
              <TwitchIcon className="h-4 w-4" />
              twitch.tv/sniker2k16
            </a>
          </Reveal>

          <Reveal delay={0.26} className="mt-8 flex flex-wrap gap-3">
            {[
              { icon: Gift, label: "Giveaways de subs" },
              { icon: MessageCircle, label: "Chat ativo PT/EN" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-2 text-xs font-semibold text-mist"
              >
                <Icon className="h-3.5 w-3.5 text-neon" />
                {label}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
