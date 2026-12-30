import type { NextConfig } from "next";

// PAGES_BASE is set when the example is published as static files on GitHub Pages.
// A static export does not support cacheComponents or partialPrefetching yet.
const base = process.env.PAGES_BASE;

const nextConfig: NextConfig = {
  ...(base ? { output: "export" as const, basePath: base, images: { unoptimized: true } } : {}),
  cacheComponents: !base,
  partialPrefetching: !base,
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
