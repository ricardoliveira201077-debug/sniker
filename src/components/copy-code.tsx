"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCode({
  code,
  accent = "#ffb545",
}: {
  code: string;
  accent?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const el = document.createElement("textarea");
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      onClick={copy}
      style={{ ["--accent" as string]: accent }}
      className="group/code relative flex w-full items-center justify-between gap-3 rounded-xl border border-dashed border-[color:var(--accent)]/60 bg-black/40 px-4 py-3 transition-colors hover:bg-black/60"
      aria-live="polite"
    >
      <span className="flex flex-col items-start">
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-mist">
          Código promocional
        </span>
        <span className="font-code text-lg font-bold tracking-[0.14em] text-white sm:text-xl">
          {code}
        </span>
      </span>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
          copied
            ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-300"
            : "border-[color:var(--accent)]/50 bg-[color:var(--accent)]/10 text-[color:var(--accent)] group-hover/code:scale-110"
        }`}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </span>
      <span
        className={`pointer-events-none absolute -top-9 right-0 rounded-lg px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
          copied
            ? "translate-y-0 bg-emerald-400 text-black opacity-100"
            : "translate-y-1 opacity-0"
        }`}
      >
        Copiado!
      </span>
    </button>
  );
}
