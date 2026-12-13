import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/",
      has: [{ type: "query", key: "view", value: "engineer|deep" }],
      destination: "/engineering",
      permanent: false,
    }];
  },
};

export default nextConfig;
