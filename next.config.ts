import type { NextConfig } from "next";

const apiUrl = "https://api-simples-production.up.railway.app";

const nextConfig: NextConfig = {
  images: {
    // AVIF gerado pelo optimizer às vezes falha no Safari/iPhone.
    formats: ["image/webp"],
  },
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
