import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Shared types, schemas and API client live in packages/shared as TypeScript source.
  transpilePackages: ["@zimple/shared"],
  turbopack: {
    // Monorepo root, so Turbopack resolves hoisted node_modules.
    root: path.join(__dirname, "../.."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
