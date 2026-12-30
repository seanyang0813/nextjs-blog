/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/writing',
        destination: '/blog',
        permanent: false,
      },
      {
        source: '/thoughts',
        destination: '/blog',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
