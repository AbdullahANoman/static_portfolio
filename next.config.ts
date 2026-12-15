import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
  // which any static host (Vercel, Netlify, GitHub Pages, S3…) can serve.
  output: "export",
  images: {
    // The image optimizer needs a server; serve images as-is instead.
    unoptimized: true,
  },
};

export default nextConfig;
