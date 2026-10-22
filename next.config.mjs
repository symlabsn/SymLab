/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    // Compression pour réduire la taille des fichiers transférés
    compress: true,
    // Optimisations pour le chargement rapide
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 60 * 60 * 24 * 30, // 30 jours de cache
        deviceSizes: [320, 420, 768, 1024, 1200],
        imageSizes: [16, 32, 48, 64, 96, 128],
    },
    // Optimisations expérimentales
    experimental: {
        // Optimise les imports de packages volumineux
        optimizePackageImports: ['lucide-react', 'react-markdown', 'recharts'],
    },
    async redirects() {
        return [
            { source: '/engineering', destination: '/', permanent: false },
            { source: '/challenges', destination: '/', permanent: false },
            { source: '/challenges/:path*', destination: '/', permanent: false },
            { source: '/code', destination: '/programming', permanent: false },
        ];
    },
};

export default nextConfig;
