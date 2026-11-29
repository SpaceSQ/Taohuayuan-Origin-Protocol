"use client";

import { useEffect, useRef, useState } from "react";
import { TAOCROSS_ORIGIN, type FederationLang } from "@/lib/federated-routes";

export function TaocrossEmbedBridge({ targetPath, lang }: { targetPath: string; lang: FederationLang }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(960);
  const [immersive, setImmersive] = useState(false);
  const src = `${TAOCROSS_ORIGIN}${targetPath}?embed=true&lang=${encodeURIComponent(lang)}`;
  const openHref = `${TAOCROSS_ORIGIN}${targetPath}?lang=${encodeURIComponent(lang)}`;

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== TAOCROSS_ORIGIN && event.origin !== "https://taocross.world") return;
      const data = event.data as { type?: string; height?: unknown } | null;
      if (!data || data.type !== "TAOCROSS_EMBED_RESIZE" || typeof data.height !== "number") return;
      if (!Number.isFinite(data.height)) return;
      setHeight(Math.min(Math.max(Math.ceil(data.height), 640), 24000));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage({ type: "TAOCROSS_SET_LANG", lang }, TAOCROSS_ORIGIN);
  }, [lang, src]);

  return (
    <div className={immersive ? "fixed inset-0 z-[80] flex flex-col bg-[#050508]" : "overflow-hidden rounded-3xl border border-cyan-400/30 bg-black/40"}>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-xs text-slate-300">
        <span className="truncate font-mono">{targetPath}</span>
        <span className="flex shrink-0 gap-2">
          <button type="button" className="rounded-full border border-white/20 px-3 py-1 hover:border-cyan-300" onClick={() => setImmersive((open) => !open)}>
            {immersive ? "退出全屏" : "全屏沉浸"}
          </button>
          <a className="rounded-full border border-white/20 px-3 py-1 hover:border-cyan-300" href={openHref} target="_blank" rel="noreferrer">
            新窗口打开
          </a>
        </span>
      </div>
      <iframe
        ref={frameRef}
        title={targetPath}
        src={src}
        style={{ height: immersive ? "100%" : `${height}px` }}
        className={immersive ? "min-h-0 w-full flex-1 border-0" : "w-full border-0"}
      />
    </div>
  );
}
