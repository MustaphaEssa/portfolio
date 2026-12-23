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
      { source: '/knotty-wool', destination: '/knotty-wool/index.html' },
      { source: '/knotty-wool/privacy', destination: '/knotty-wool/privacy.html' },
      { source: '/thock-shop/privacy', destination: '/thock-shop/privacy.html' },
      { source: '/wobbly-movers/privacy', destination: '/wobbly-movers/privacy.html' },
      { source: '/vialora/privacy', destination: '/vialora/privacy.html' },
      { source: '/block-haven/privacy', destination: '/block-haven/privacy.html' },
      { source: '/sensory-pop/privacy', destination: '/sensory-pop/privacy.html' },
      { source: '/auto-entrepreneur-algerie/privacy', destination: '/auto-entrepreneur-algerie/privacy.html' },
    ]
  },
}

module.exports = nextConfig
