import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // a static export has no image optimizer; the screenshots in public/projects are already small webp files
  images: { unoptimized: true },
};

export default nextConfig;
