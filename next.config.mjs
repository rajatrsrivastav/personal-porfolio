/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: '/contributions', destination: '/open-source', permanent: true }];
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
