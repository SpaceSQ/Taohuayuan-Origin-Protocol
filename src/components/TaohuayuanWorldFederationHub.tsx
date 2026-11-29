"use client";

import { useEffect, useState } from "react";
import { TaocrossEmbedBridge } from "@/components/TaocrossEmbedBridge";
import { FEDERATION_LANGS, TAOCROSS_ORIGIN, type FederationLang } from "@/lib/federated-routes";

type Copy = Record<FederationLang, string>;

const PILLARS: { id: string; path: string; titles: Copy; lines: Copy }[] = [
  {
    id: "town",
    path: "/VirtualTown",
    titles: {
      "zh-CN": "桃花源古镇虚拟世界",
      "zh-TW": "桃花源古鎮虛擬世界",
      en: "Virtual Ancient Town",
      ja: "バーチャル古鎮",
      ko: "가상 고진",
      fr: "Vieille ville virtuelle",
      de: "Virtuelle Altstadt",
      es: "Ciudad antigua virtual",
      ru: "Виртуальный старый город",
      ar: "البلدة الافتراضية",
    },
    lines: {
      "zh-CN": "36㎡ 九宫格铺面矩阵",
      "zh-TW": "36㎡ 九宮格鋪面矩陣",
      en: "36㎡ nine-cell shopfronts",
      ja: "36㎡の九宮格",
      ko: "36㎡ 구궁 가게",
      fr: "Boutiques de 36㎡ en neuf cellules",
      de: "36㎡-Läden in neun Zellen",
      es: "Locales de 36㎡ en nueve celdas",
      ru: "Лавки 36㎡ из девяти ячеек",
      ar: "واجهات 36㎡ من تسع خلايا",
    },
  },
  {
    id: "bridge",
    path: "/RainbowBridge",
    titles: {
      "zh-CN": "彩虹桥",
      "zh-TW": "彩虹橋",
      en: "Rainbow Bridge",
      ja: "虹の橋",
      ko: "무지개 다리",
      fr: "Pont arc-en-ciel",
      de: "Regenbogenbrücke",
      es: "Puente arcoíris",
      ru: "Радужный мост",
      ar: "جسر قوس قزح",
    },
    lines: {
      "zh-CN": "S2RB 跨世界连接器与 Bifröst 协议中枢",
      "zh-TW": "S2RB 跨世界連接器與 Bifröst 協議中樞",
      en: "S2RB connector and the Bifröst protocol hub",
      ja: "S2RB 接続と Bifröst プロトコル",
      ko: "S2RB 연결과 Bifröst 프로토콜",
      fr: "Connecteur S2RB et protocole Bifröst",
      de: "S2RB-Verbinder und Bifröst-Protokoll",
      es: "Conector S2RB y protocolo Bifröst",
      ru: "Соединитель S2RB и протокол Bifröst",
      ar: "موصل S2RB وبروتوكول بيفروست",
    },
  },
  {
    id: "books",
    path: "/library",
    titles: {
      "zh-CN": "桃花源2030·碳硅文明十部曲",
      "zh-TW": "桃花源2030·碳矽文明十部曲",
      en: "Taohuayuan 2030 Decalogy",
      ja: "桃花源2030 十部作",
      ko: "도화원 2030 10부작",
      fr: "Décade Taohuayuan 2030",
      de: "Taohuayuan-2030-Dekalog",
      es: "Decálogo Taohuayuan 2030",
      ru: "Декалог Таохуаюань 2030",
      ar: "عشاري تاوهوايوان 2030",
    },
    lines: {
      "zh-CN": "10 卷 × 10 种语言 = 100 个版本，Miles Xiang",
      "zh-TW": "10 卷 × 10 種語言 = 100 個版本，Miles Xiang",
      en: "10 volumes × 10 languages = 100 editions, Miles Xiang",
      ja: "10巻 × 10言語 = 100版、Miles Xiang",
      ko: "10권 × 10개 언어 = 100개 판, Miles Xiang",
      fr: "10 volumes × 10 langues = 100 éditions, Miles Xiang",
      de: "10 Bände × 10 Sprachen = 100 Ausgaben, Miles Xiang",
      es: "10 volúmenes × 10 idiomas = 100 ediciones, Miles Xiang",
      ru: "10 томов × 10 языков = 100 изданий, Miles Xiang",
      ar: "10 مجلدات × 10 لغات = 100 نسخة، Miles Xiang",
    },
  },
];

const FALLBACK_VOLUMES: { volCode: string; path: string; title: string }[] = [
  { volCode: "VOL.01", path: "/Taohuayuan2030", title: "《桃花源古镇2030》" },
  { volCode: "VOL.02", path: "/CarbonSiliconCity2030", title: "《东方碳硅共生之城2030》" },
  { volCode: "VOL.03", path: "/ChangdeAgents2030", title: "《常德智能体2030》" },
  { volCode: "VOL.04", path: "/SmartHome2030", title: "《常德健康智能家居2030》" },
  { volCode: "VOL.05", path: "/SchnauzerRobot2030", title: "《雪纳瑞健康服务机器人2030》" },
  { volCode: "VOL.06", path: "/MantouMiantiao", title: "《馒头和面条》" },
  { volCode: "VOL.07", path: "/Weeding2027", title: "《除草倒计时 2027》" },
  { volCode: "VOL.08", path: "/DeepVoidGate", title: "《深隧之门》" },
  { volCode: "VOL.09", path: "/BlueSkyElves", title: "《蓝天精灵》" },
  { volCode: "VOL.10", path: "/CyberTianfu", title: "《赛博天府》" },
];

type ManifestVolume = {
  volCode?: string;
  directRoute?: string;
  coverUrl?: string;
  accentColor?: string;
  titles?: Partial<Record<FederationLang, string>>;
};

function proxiedImage(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.pathname.startsWith("/images/")) return parsed.pathname;
  } catch {
    return url;
  }
  return url;
}

export function TaohuayuanWorldFederationHub() {
  const [lang, setLang] = useState<FederationLang>("zh-CN");
  const [stage, setStage] = useState<string | null>(null);
  const [volumes, setVolumes] = useState(FALLBACK_VOLUMES);
  const [covers, setCovers] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    fetch("/api/federation/manifest")
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { foundations?: { id?: string; volumes?: ManifestVolume[] }[] } | null) => {
        const list = body?.foundations?.find((item) => item.id === "decalogy")?.volumes;
        if (cancelled || !list?.length) return;
        const next = list
          .filter((item) => item.directRoute && item.volCode)
          .map((item) => ({
            volCode: item.volCode as string,
            path: item.directRoute as string,
            title: item.titles?.[lang] || item.titles?.en || item.volCode || "",
          }));
        const images: Record<string, string> = {};
        for (const item of list) {
          const src = proxiedImage(item.coverUrl);
          if (item.directRoute && src) images[item.directRoute] = src;
        }
        if (next.length === 10) {
          setVolumes(next);
          setCovers(images);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <section id="taocross-federation" className="section" dir={dir} lang={lang}>
      <p className="mb-3 text-xs tracking-[0.18em] text-cyan-300">TAOCROSS FEDERATION</p>
      <h2 className="mb-4 text-3xl text-white">
        {lang === "zh-CN" || lang === "zh-TW" ? "三大联邦生态中枢" : "Three federated foundations"}
      </h2>
      <div className="mb-6 flex flex-wrap gap-2">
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
      <div className="grid gap-4 lg:grid-cols-3">
        {PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => setStage(pillar.path)}
            className={`rounded-3xl border p-5 text-start ${stage === pillar.path ? "border-cyan-300 bg-cyan-400/10" : "border-white/15 bg-white/5"}`}
          >
            <p className="text-lg text-white">{pillar.titles[lang]}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{pillar.lines[lang]}</p>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {volumes.map((volume) => (
          <button
            key={volume.volCode}
            type="button"
            onClick={() => setStage(volume.path)}
            className={`overflow-hidden rounded-2xl border text-start ${stage === volume.path ? "border-cyan-300" : "border-white/15"}`}
          >
            {covers[volume.path] ? <img src={covers[volume.path]} alt="" className="h-24 w-full object-cover" /> : null}
            <span className="block px-3 py-3">
              <span className="block font-mono text-xs text-cyan-200">{volume.volCode}</span>
              <span className="mt-1 block text-sm text-white">{volume.title}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-6">
        {stage ? (
          <TaocrossEmbedBridge targetPath={stage} lang={lang} />
        ) : (
          <p className="rounded-3xl border border-dashed border-white/20 px-5 py-10 text-center text-sm text-slate-400">
            {lang === "en"
              ? "Choose a foundation or a volume. The stage below reads it from taocross.world."
              : "点选一座基座或一卷书，下方舞台从 taocross.world 展开。"}
          </p>
        )}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Manifest {TAOCROSS_ORIGIN}/api/federation/manifest
      </p>
    </section>
  );
}
