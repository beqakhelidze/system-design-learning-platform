import os from "node:os";
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

function localNetworkHosts() {
  const hosts = new Set<string>();

  for (const addresses of Object.values(os.networkInterfaces())) {
    for (const address of addresses ?? []) {
      const isIpv4 = address.family === "IPv4";
      if (isIpv4 && !address.internal) {
        hosts.add(address.address);
      }
    }
  }

  return [...hosts];
}

const nextConfig: NextConfig = {
  allowedDevOrigins: localNetworkHosts(),
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
