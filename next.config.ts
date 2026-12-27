import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() { return [{ source: "/sketches", destination: "/playground", permanent: true }]; },
};

export default nextConfig;
