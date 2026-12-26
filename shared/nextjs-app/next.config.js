/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // The repo root also has a package-lock.json. Without a pinned root Next.js infers
  // the repo root and nests server.js under .next/standalone/shared/nextjs-app.
  outputFileTracingRoot: __dirname,
  turbopack: { root: __dirname },
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

module.exports = nextConfig;
