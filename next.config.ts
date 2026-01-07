import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n.ts");

const nextConfig: NextConfig = {
  output: "standalone",

  allowedDevOrigins: [
    "http://localhost:3001",
    "http://10.102.168.127:3001"
  ],

  typescript: {
    ignoreBuildErrors: true,
  },
};

export default withNextIntl(nextConfig);