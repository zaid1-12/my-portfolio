/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,

  eslint: {
    ignoreDuringBuilds: true
  },

  output: 'export',

  basePath: '/my-portfolio',

  images: {
    unoptimized: true
  },

  trailingSlash: true
};

export default nextConfig;

