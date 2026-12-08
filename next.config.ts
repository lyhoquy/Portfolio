import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Keep the default Node/Vercel build and support hosts that only serve files.
  ...(process.env.STATIC_EXPORT === "1" && {
    output: "export",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
