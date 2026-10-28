import { Zap } from "lucide-react";

const ITEMS = [
  "Parceiros Oficiais",
  "Bónus Exclusivos",
  "Link Oficial Sportaza",
  "Links Verificados",
  "Drops na Stream",
  "+18 Jogo Responsável",
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-twitch/25 bg-panel/80 py-4">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center" aria-hidden={half === 1}>
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
              >
                <span className="whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.3em] text-white/85 sm:text-sm">
                  {item}
                </span>
                <Zap
                  className="h-3.5 w-3.5 shrink-0 text-twitch"
                  fill="currentColor"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
