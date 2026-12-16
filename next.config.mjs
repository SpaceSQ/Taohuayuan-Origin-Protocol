// Next 按 next.config.js → next.config.mjs → next.config.ts 取第一份。
// 联邦代理与原来的 /taoyuan、/S2RB 重写都写在这一份里。
const TAOCROSS_ORIGIN = process.env.NEXT_PUBLIC_TAOCROSS_ORIGIN || "https://www.taocross.world";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/taoyuan", destination: "/taoyuan/index.html" },
        { source: "/taoyuan/", destination: "/taoyuan/index.html" },
        { source: "/S2RB", destination: "/S2RB/index.html" },
        { source: "/S2RB/", destination: "/S2RB/index.html" },
        { source: "/s2RB", destination: "/S2RB/index.html" },
        { source: "/s2RB/", destination: "/S2RB/index.html" },
        { source: "/S2-JEPA", destination: "/S2-JEPA/index.html" },
        { source: "/S2-JEPA/", destination: "/S2-JEPA/index.html" },
        { source: "/s2-jepa", destination: "/S2-JEPA/index.html" },
        { source: "/s2-jepa/", destination: "/S2-JEPA/index.html" },
      ],
      afterFiles: [
        { source: "/api/federation/:path*", destination: `${TAOCROSS_ORIGIN}/api/federation/:path*` },
        { source: "/books/:path*", destination: `${TAOCROSS_ORIGIN}/books/:path*` },
        { source: "/images/:path*", destination: `${TAOCROSS_ORIGIN}/images/:path*` },
      ],
    };
  },
};

export default nextConfig;
