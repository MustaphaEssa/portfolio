/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
  },
  // Pages statiques des apps (public/<app>/index.html, privacy.html).
  async rewrites() {
    return [
      { source: '/veggie-siege', destination: '/veggie-siege/index.html' },
      { source: '/veggie-siege/privacy', destination: '/veggie-siege/privacy.html' },
    ]
  },
}

module.exports = nextConfig
