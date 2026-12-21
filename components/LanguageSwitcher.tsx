"use client";
import React, { useEffect } from "react";
import Link from "next/link";

type Lang = "es" | "en";

const options: { lang: Lang; label: string; title: string }[] = [
  { lang: "es", label: "ES", title: "Ver en español" },
  { lang: "en", label: "EN", title: "View in English" },
];

/**
 * Language selector. Same look as the social icons: animated conic border,
 * dark glass inside. The active language is filled, the other one is a link.
 */
export const LanguageSwitcher = ({ current }: { current: Lang }) => {
  // Keep <html lang> in sync with the page language (the root layout is shared).
  useEffect(() => {
    document.documentElement.lang = current;
  }, [current]);

  return (
    <nav aria-label={current === "es" ? "Idioma" : "Language"} className="relative inline-flex h-10 overflow-hidden rounded-full p-[1px]">
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#CBACF9_0%,#393BB2_50%,#CBACF9_100%)]" />
      <span className="relative inline-flex h-full items-center gap-1 rounded-full bg-black-100 px-1 backdrop-blur-3xl">
        {options.map((o) =>
          o.lang === current ? (
            <span
              key={o.lang}
              aria-current="true"
              className="inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-full bg-gradient-to-r from-cyan-500/30 via-violet-500/30 to-emerald-500/30 px-3 text-xs font-bold tracking-widest text-white shadow-[inset_0_0_12px_rgba(57,59,178,0.6)]"
            >
              {o.label}
            </span>
          ) : (
            <Link
              key={o.lang}
              href={`/${o.lang}`}
              hrefLang={o.lang}
              title={o.title}
              className="inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-full px-3 text-xs font-bold tracking-widest text-white/60 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              {o.label}
            </Link>
          )
        )}
      </span>
    </nav>
  );
};
