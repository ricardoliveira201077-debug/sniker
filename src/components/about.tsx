import { Gamepad2, Handshake, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "./reveal";

const FACTS = [
  { icon: Handshake, title: "Parcerias sérias", text: "Só promovo o que uso e confio. Sem esquemas, sem links duvidosos." },
  { icon: ShieldCheck, title: "Transparência total", text: "Todos os links são marcados como afiliados e verificados antes de ir a público." },
  { icon: Gamepad2, title: "Conteúdo diário", text: "FPS, variedade e reacts — a comunidade decide grande parte do conteúdo." },
  { icon: MapPin, title: "De Portugal", text: "Orgulhosamente tuga, a streamar para o mundo, todos os dias, na Kick." },
];

export function About() {
  return (
    <section id="sobre" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.34em] text-neon">
            <span className="h-px w-10 bg-gradient-to-r from-kick to-transparent" />
            Quem está por trás
          </p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[1.02] tracking-tight text-white sm:text-6xl">
            Sobre
            <span className="text-stroke block">Mim</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mist">
            Sou o <span className="font-semibold text-white">snikerhd</span>,
            streamer na Kick. Este site é o ponto de encontro entre a
            comunidade e os parceiros oficiais do canal — aqui encontras todos
            os códigos, bónus e ofertas ativas, sempre atualizados.
          </p>
          <p className="mt-4 text-base leading-relaxed text-mist">
            Usar estes links é a melhor forma de apoiar a stream sem gastar um
            cêntimo extra: os parceiros recompensam o canal por cada registo
            feito através do meu link oficial.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {FACTS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="card-sheen group h-full rounded-3xl border border-line bg-panel/70 p-6 transition-colors duration-300 hover:border-kick/50">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-kick/30 bg-kick/10 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-neon" />
                </span>
                <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
