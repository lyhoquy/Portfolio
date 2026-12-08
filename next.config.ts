import { existsSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";
import legacyLinks from "./lib/legacy-links.json";

const nextConfig: NextConfig = {
  trailingSlash: true,
  ...(process.env.STATIC_EXPORT === "1"
    ? { output: "export", images: { unoptimized: true } }
    : {
        async redirects() {
          return Object.entries(legacyLinks).map(([source, destination]) => ({
            source,
            destination:
              source.endsWith(".pdf") &&
              !existsSync(join(process.cwd(), "public", destination))
                ? "/#experience"
                : destination,
            permanent: true,
          }));
        },
      }),
};

export default nextConfig;
