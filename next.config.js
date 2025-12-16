/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'chlopaki'
const basePath = isProd ? `/${repoName}` : ''
const assetPrefix = isProd ? `/${repoName}` : ''

const nextConfig = {
  output: 'export', // Wymagane dla GitHub Pages
  basePath: basePath,
  assetPrefix: assetPrefix,
  images: {
    unoptimized: true, // Wymagane dla static export
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Usuwamy headers() - nie działają w static export
  trailingSlash: true, // Pomaga z routingiem na GitHub Pages
}

module.exports = nextConfig
