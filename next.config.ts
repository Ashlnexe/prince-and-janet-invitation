import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async headers() {
    return [{
      source: "/wedding/Prince-and-Janet-Save-the-Date.png",
      headers: [{ key: "Content-Disposition", value: 'attachment; filename="Prince-and-Janet-Save-the-Date.png"' }],
    }];
  },
  // Serve complete studio documents so the page-transition runtime owns navigation.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/invitation" }, ...["index", "about", "work", "contact"].map((page) => ({
        source: page === "index" ? "/studio" : `/${page}`,
        destination: `/studio-pages/${page}.html`,
      }))],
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
