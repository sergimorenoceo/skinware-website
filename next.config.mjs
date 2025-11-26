/** @type {import('next').NextConfig} */
const nextConfig = {
  // Habilitar optimización de imágenes
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Optimizaciones de compilación
  compress: true,
  // Headers para caché
  async headers() {
    return [
      {
        source: '/public/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  // Rewrites para optimizaciones
  async rewrites() {
    return []
  },
}

export default nextConfig
