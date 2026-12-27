import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() { return [{ source: "/sketches", destination: "/playground", permanent: true }, { source: "/works", destination: "/product", permanent: true }]; },
};

export default nextConfig;
