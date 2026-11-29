"use client";

import { useState } from "react";
import { TaocrossEmbedBridge } from "@/components/TaocrossEmbedBridge";
import { FEDERATION_LANGS, type FederationLang } from "@/lib/federated-routes";

export function TaocrossRouteStage({ targetPath, initialLang }: { targetPath: string; initialLang: FederationLang }) {
  const [lang, setLang] = useState<FederationLang>(initialLang);
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="mb-4 flex flex-wrap gap-2">
        {FEDERATION_LANGS.map((item) => (
          <button
            key={item.code}
            type="button"
            lang={item.code}
            aria-pressed={item.code === lang}
            className={`rounded-full border px-3 py-1 text-sm ${item.code === lang ? "border-cyan-300 text-cyan-200" : "border-white/15 text-slate-300"}`}
            onClick={() => setLang(item.code)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <TaocrossEmbedBridge targetPath={targetPath} lang={lang} />
    </section>
  );
}
