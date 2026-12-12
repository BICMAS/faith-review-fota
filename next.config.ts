import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML, CSS and JS to ./out,
// which you can upload to any web host (no Node server needed).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
