"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CENTRAL_HUB_NOV2026_ENTRIES,
  type CentralHubEntry,
} from "@/lib/central-hub-nov2026";

type HubCategory = CentralHubEntry["category"];

const COLUMNS: {
  category: HubCategory;
  title: string;
  titleEn: string;
  accent: string;
  legacyKey: "news" | "release" | "whitepaper" | "resource";
  legacyBase: string;
}[] = [
  { category: "news", title: "📺 桃花源新闻", titleEn: "📺 Taohuayuan News", accent: "var(--neon-cyan)", legacyKey: "news", legacyBase: "/news" },
  { category: "releases", title: "🚀 版本发布", titleEn: "🚀 Releases", accent: "var(--neon-peach)", legacyKey: "release", legacyBase: "/release" },
  { category: "whitepapers", title: "📜 白皮书与公约", titleEn: "📜 Whitepapers & Covenants", accent: "#ffbd2e", legacyKey: "whitepaper", legacyBase: "/whitepaper" },
  { category: "materials", title: "💾 资料与模型", titleEn: "💾 Models & Materials", accent: "#27c93f", legacyKey: "resource", legacyBase: "/resource" },
];

function renderInline(text: string, keyBase: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const re = /!\[([^\]]*)\]\(([^)]+)\)|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyBase}-${index++}`;
    if (match[0].startsWith("![")) {
      nodes.push(
        <img key={key} src={match[2]} alt={match[1]} style={{ display: "block", width: "100%", borderRadius: 12, margin: "12px 0" }} />
      );
    } else if (match[3] !== undefined) {
      const href = match[4];
      const external = /^https?:\/\//.test(href);
      nodes.push(
        <a key={key} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} style={{ color: "#67e8f9", textDecoration: "underline" }}>
          {match[3]}
        </a>
      );
    } else if (match[5] !== undefined) {
      nodes.push(<strong key={key} style={{ color: "#fff", fontWeight: 700 }}>{match[5]}</strong>);
    } else {
      nodes.push(
        <code key={key} style={{ fontFamily: "ui-monospace, monospace", color: "#fcd34d", background: "#0b1220", padding: "0 4px", borderRadius: 4 }}>
          {match[6]}
        </code>
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function HubMarkdown({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => parseMarkdown(markdown), [markdown]);
  return (
    <div style={{ display: "grid", gap: 14, color: "#e2e8f0", fontSize: "0.95rem", lineHeight: 1.75 }}>
      {blocks.map((block, index) => {
        if (block.type === "h") {
          const Tag = (`h${Math.min(block.level, 4)}` as "h1" | "h2" | "h3" | "h4");
          return (
            <Tag key={index} style={{ margin: 0, color: "#fff", fontSize: block.level === 1 ? "1.45rem" : "1.1rem", lineHeight: 1.35 }}>
              {renderInline(block.text, `h-${index}`)}
            </Tag>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote key={index} style={{ margin: 0, padding: "10px 14px", borderLeft: "3px solid #f59e0b", background: "rgba(245,158,11,0.08)", color: "#fde68a" }}>
              {block.lines.map((line, lineIndex) => (
                <p key={lineIndex} style={{ margin: lineIndex ? "6px 0 0" : 0 }}>{renderInline(line, `q-${index}-${lineIndex}`)}</p>
              ))}
            </blockquote>
          );
        }
        if (block.type === "img") {
          return <img key={index} src={block.src} alt={block.alt} style={{ width: "100%", borderRadius: 16, border: "1px solid rgba(148,163,184,0.25)" }} />;
        }
        if (block.type === "list") {
          return (
            <ul key={index} style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 }}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} style={{ marginLeft: item.indent * 10, display: "grid", gridTemplateColumns: "1.6em 1fr" }}>
                  <span style={{ color: "#94a3b8" }}>{item.ordered ? `${item.marker}` : "•"}</span>
                  <span>{renderInline(item.text, `li-${index}-${itemIndex}`)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={index} style={{ margin: 0 }}>{renderInline(block.text, `p-${index}`)}</p>;
      })}
    </div>
  );
}

type MdBlock =
  | { type: "h"; level: number; text: string }
  | { type: "quote"; lines: string[] }
  | { type: "img"; alt: string; src: string }
  | { type: "list"; items: { indent: number; ordered: boolean; marker: string; text: string }[] }
  | { type: "p"; text: string };

function parseMarkdown(markdown: string): MdBlock[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: MdBlock[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      blocks.push({ type: "h", level: heading[1].length, text: heading[2] });
      index += 1;
      continue;
    }
    if (line.trimStart().startsWith(">")) {
      const quote: string[] = [];
      while (index < lines.length && lines[index].trimStart().startsWith(">")) {
        quote.push(lines[index].replace(/^\s*>\s?/, ""));
        index += 1;
      }
      blocks.push({ type: "quote", lines: quote });
      continue;
    }
    const image = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(line.trim());
    if (image) {
      blocks.push({ type: "img", alt: image[1], src: image[2] });
      index += 1;
      continue;
    }
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const items: { indent: number; ordered: boolean; marker: string; text: string }[] = [];
      while (index < lines.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[index])) {
        const item = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[index]);
        if (!item) break;
        const ordered = /^\d+\.$/.test(item[2]);
        items.push({ indent: item[1].length, ordered, marker: ordered ? item[2] : "•", text: item[3] });
        index += 1;
      }
      blocks.push({ type: "list", items });
      continue;
    }
    const paragraph: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,6})\s+/.test(lines[index]) &&
      !lines[index].trimStart().startsWith(">") &&
      !/^!\[([^\]]*)\]\(([^)]+)\)\s*$/.test(lines[index].trim()) &&
      !/^\s*(?:[-*]|\d+\.)\s+/.test(lines[index])
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: "p", text: paragraph.join(" ") });
  }
  return blocks;
}

function sourceLabel(url: string, lang: "cn" | "en") {
  if (url.includes("qianjia.com")) return lang === "cn" ? "阅读千家网原文" : "Read on Qianjia";
  if (url.includes("robot0.com")) return lang === "cn" ? "访问机器人零号官网 (robot0.com)" : "Open on RobotZero (robot0.com)";
  if (url.includes("github.com")) return lang === "cn" ? "访问 GitHub 开源仓库" : "View on GitHub";
  return lang === "cn" ? "打开外部原文" : "Open external source";
}

export default function CentralHubNov2026({
  lang,
  newsData,
}: {
  lang: "cn" | "en";
  newsData: { news?: { slug: string; date: string; title: string }[]; release?: { slug: string; date: string; title: string }[]; whitepaper?: { slug: string; date: string; title: string }[]; resource?: { slug: string; date: string; title: string }[] };
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = CENTRAL_HUB_NOV2026_ENTRIES.find((entry) => entry.id === activeId) ?? null;

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active]);

  return (
    <>
      <div className="grid-4">
        {COLUMNS.map((column) => {
          const pinned = CENTRAL_HUB_NOV2026_ENTRIES.filter((entry) => entry.category === column.category);
          const legacy = newsData[column.legacyKey] ?? [];
          return (
            <div key={column.category} className="card" style={{ padding: "20px", background: "rgba(255,255,255,0.02)" }}>
              <h3 style={{ color: column.accent, borderBottom: "1px solid #333", paddingBottom: "10px", fontSize: "1.2rem", margin: 0 }}>{lang === "en" ? column.titleEn : column.title}</h3>
              <ul style={{ listStyle: "none", marginTop: "15px" }}>
                {pinned.map((entry) => (
                  <li key={entry.id} style={{ marginBottom: "12px", fontSize: "0.9rem", lineHeight: 1.4 }}>
                    <span style={{ color: "#6b7280", display: "block", fontFamily: "monospace", fontSize: "0.8rem" }}>[{entry.date}]</span>
                    <button
                      type="button"
                      onClick={() => setActiveId(entry.id)}
                      style={{ display: "block", width: "100%", padding: 0, border: 0, background: "transparent", color: "#f8fafc", textAlign: "left", cursor: "pointer", font: "inherit" }}
                    >
                      {lang === "en" ? entry.titleEn : entry.titleCn}
                    </button>
                  </li>
                ))}
                {legacy.map((item) => (
                  <li key={item.slug} style={{ marginBottom: "12px", fontSize: "0.9rem", lineHeight: 1.4 }}>
                    <span style={{ color: "#6b7280", display: "block", fontFamily: "monospace", fontSize: "0.8rem" }}>[{item.date}]</span>
                    <a href={`${column.legacyBase}/${item.slug}.html`} style={{ color: "#d1d5db", textDecoration: "none" }}>{item.title}</a>
                  </li>
                ))}
                {pinned.length === 0 && legacy.length === 0 ? <li style={{ color: "#666", fontSize: "0.8rem" }}>等待基质同步...</li> : null}
              </ul>
            </div>
          );
        })}
      </div>

      {active ? (
        <div
          role="presentation"
          onClick={() => setActiveId(null)}
          style={{ position: "fixed", inset: 0, zIndex: 80, background: "rgba(2,6,16,0.78)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hub-doc-title"
            onClick={(event) => event.stopPropagation()}
            style={{ width: "min(920px, 100%)", maxHeight: "min(88vh, 900px)", overflow: "auto", background: "#070b14", border: "1px solid rgba(148,163,184,0.35)", borderRadius: 20, padding: "22px 22px 18px", boxShadow: "0 24px 80px rgba(0,0,0,0.45)" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#94a3b8" }}>{active.date} · {active.mdPublicUrl}</div>
                <h3 id="hub-doc-title" style={{ margin: "6px 0 0", color: "#fff", fontSize: "1.25rem", lineHeight: 1.35 }}>
                  {lang === "en" ? active.titleEn : active.titleCn}
                </h3>
              </div>
              <button type="button" onClick={() => setActiveId(null)} style={{ border: "1px solid #334155", background: "#0f172a", color: "#e2e8f0", borderRadius: 10, padding: "6px 10px", cursor: "pointer" }}>
                {lang === "en" ? "Close" : "关闭"}
              </button>
            </div>
            <HubMarkdown markdown={active.markdown} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
              <a href={active.externalUrl} target="_blank" rel="noopener noreferrer" style={{ padding: "10px 14px", borderRadius: 12, background: "linear-gradient(90deg,#f59e0b,#22d3ee)", color: "#020617", fontWeight: 800, textDecoration: "none" }}>
                {sourceLabel(active.externalUrl, lang)}
              </a>
              <Link href={active.internalRoute} style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid rgba(34,211,238,0.45)", color: "#a5f3fc", textDecoration: "none" }}>
                {lang === "en" ? "Open on this site" : "进入站内基座"}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
