import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The design system ships TypeScript source; Next compiles it.
  transpilePackages: ["@starter/design-system"],
};

export default nextConfig;
