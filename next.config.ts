import type { NextConfig } from "next";

const apiUrl = (process.env.API_URL || "http://127.0.0.1:3333").replace(/\/$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/confirmacoes",
        destination: `${apiUrl}/api/confirmacoes`,
      },
      {
        source: "/api/confirmacoes/:id",
        destination: `${apiUrl}/api/confirmacoes/:id`,
      },
    ];
  },
};

export default nextConfig;
