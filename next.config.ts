import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/taoyuan", destination: "/taoyuan/index.html" },
        { source: "/taoyuan/", destination: "/taoyuan/index.html" },
        { source: "/S2RB", destination: "/S2RB/index.html" },
        { source: "/S2RB/", destination: "/S2RB/index.html" },
        { source: "/s2RB", destination: "/S2RB/index.html" },
        { source: "/s2RB/", destination: "/S2RB/index.html" },
      ],
    };
  },
};

export default nextConfig;
