/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  output: 'standalone',
  distDir: '.next',
  typescript: {
    ignoreBuildErrors: false,
  },
};
module.exports = nextConfig;
