import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Old URLs from the previous design: keep them alive by sending them to the matching home section.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/skills", destination: "/#skills", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/projects/:slug", destination: "/#projects", permanent: true },
      { source: "/browser-extension", destination: "/#projects", permanent: true },
    ];
  },
};

export default nextConfig;
