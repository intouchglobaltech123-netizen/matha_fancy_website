import type { NextConfig } from "next";

const week = "public, max-age=604800, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  // Changes on every deploy, so pictures replaced under the same name are fetched again.
  env: { NEXT_PUBLIC_PHOTO_VERSION: (process.env.VERCEL_GIT_COMMIT_SHA ?? "local").slice(0, 7) },
  cacheComponents: true,
  partialPrefetching: true,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", imageSizes: [240], deviceSizes: [480, 800, 1200] },
  headers: async () =>
    ["/pendant/:path*", "/jhumka/:path*", "/hero/:path*", "/brand/:path*", "/photos/:path*", "/pieces/:path*", "/img/:path*"].map((source) => ({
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
