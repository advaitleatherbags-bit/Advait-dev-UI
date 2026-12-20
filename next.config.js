/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'],
    // Keep optimized images cached for at least one hour (in seconds).
    minimumCacheTTL: 60 * 60,
  },
}

module.exports = nextConfig
