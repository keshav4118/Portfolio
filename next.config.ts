import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/demos/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  async rewrites() {
    return [
      { source: "/demos/apex-finish", destination: "/demos/apex-finish/index.html" },
      { source: "/demos/apex-finish/estimate", destination: "/demos/apex-finish/detail.html" },
      { source: "/demos/dar-and-dune", destination: "/demos/dar-and-dune/index.html" },
      { source: "/demos/dar-and-dune/services", destination: "/demos/dar-and-dune/services.html" },
      { source: "/demos/dar-and-dune/about", destination: "/demos/dar-and-dune/about.html" },
      { source: "/demos/dar-and-dune/contact", destination: "/demos/dar-and-dune/contact.html" },
      { source: "/demos/dar-and-dune/consultation", destination: "/demos/dar-and-dune/book.html" },
    ];
  },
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
