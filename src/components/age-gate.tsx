"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "sniker2k16-age-verified";

export function AgeGate() {
  const [state, setState] = useState<"loading" | "ask" | "denied" | "ok">("loading");

  useEffect(() => {
    try {
      const verified = window.localStorage.getItem(STORAGE_KEY) === "1";
      setState(verified ? "ok" : "ask");
    } catch {
      setState("ask");
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = state === "ask" || state === "denied" ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [state]);

  const confirm = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable */
    }
    setState("ok");
  };

  return (
    <AnimatePresence>
      {(state === "ask" || state === "denied") && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-void/90 p-5 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass noise relative w-full max-w-md overflow-hidden rounded-3xl p-8 text-center sm:p-10"
          >
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-twitch/30 blur-[80px]"
              aria-hidden="true"
            />
            <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-2xl border border-twitch/50 glow-purple">
              <Image
                src="/images/emblem.png"
                alt="Emblema sniker2k16"
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>

            {state === "ask" ? (
              <>
                <h2 className="mt-6 font-display text-2xl font-black uppercase tracking-tight text-white">
                  Verificação <span className="grad-text">+18</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  Este site divulga parcerias de apostas desportivas e casino,
                  destinadas exclusivamente a{" "}
                  <span className="font-semibold text-white">maiores de 18 anos</span>.
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <button
                    onClick={confirm}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-twitch via-neon to-magenta px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:scale-[1.03] glow-purple"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Sim, tenho +18 anos
                  </button>
                  <button
                    onClick={() => setState("denied")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-black/30 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-mist transition-colors hover:text-white"
                  >
                    <X className="h-4 w-4" />
                    Não / Prefiro não continuar
                  </button>
                </div>
                <p className="mt-5 text-[11px] text-mist/70">
                  Joga com responsabilidade. Apoio: 1414 · jogoresponsavel.pt
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-6 font-display text-xl font-black uppercase tracking-tight text-white">
                  Conteúdo limitado a maiores de 18
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  Este conteúdo não é adequado para menores. Continua a seguir a
                  stream na Twitch — lá és sempre bem-vindo.
                </p>
                <a
                  href="https://twitch.tv/sniker2k16"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-twitch px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white glow-purple"
                >
                  Ir para a Twitch
                </a>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
