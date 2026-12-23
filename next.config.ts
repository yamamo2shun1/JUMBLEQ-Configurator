import type { NextConfig } from "next";
import { basePath } from "./site.mjs";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  distDir: `out${basePath}`,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
