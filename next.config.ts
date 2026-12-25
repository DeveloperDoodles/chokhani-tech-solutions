import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a plain static site into out/, so it can be hosted anywhere.
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages serves the site under /chokhani-tech-solutions; the publish workflow sets this.
  basePath: process.env.BASE_PATH || undefined,
};

export default nextConfig;
