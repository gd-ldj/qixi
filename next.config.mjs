/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Enable static export for Cloudflare Pages deployment
  trailingSlash: true,  // Add trailing slash for better static hosting compatibility
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig
