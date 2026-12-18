import type { NextConfig } from "next";

const week = "public, max-age=604800, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: { formats: ["image/webp"], minimumCacheTTL: 2678400, qualities: [72, 82] },
  headers: async () =>
    ["/pendant/:path*", "/jhumka/:path*", "/hero/:path*", "/brand/:path*", "/photos/:path*", "/pieces/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: week }],
    })),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
