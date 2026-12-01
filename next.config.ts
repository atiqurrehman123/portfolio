import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Project screenshots go through components/site/CloudImage (Cloudinary
    // loader); this allows the default optimiser too.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
