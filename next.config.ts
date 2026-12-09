import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve complete studio documents so the page-transition runtime owns navigation.
  async rewrites() {
    return {
      beforeFiles: ["index", "about", "work", "contact"].map((page) => ({
        source: page === "index" ? "/" : `/${page}`,
        destination: `/studio-pages/${page}.html`,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  cacheComponents: true,
  partialPrefetching: true,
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
