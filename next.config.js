/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
  },
  images: {
    domains: ['cf.shopee.com.br', 'down-br.img.susercontent.com'],
  },
}

module.exports = nextConfig
