// En-têtes de sécurité envoyés avec chaque page (vérifiés par tests/e2e/securite.spec.js).
// Caméra, micro et capteurs restent permis à SymLab lui-même (expériences sur téléphone),
// mais refusés aux contenus d'autres sites qui seraient intégrés dans une page.
const SECURITY_HEADERS = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: 'camera=(self), microphone=(self), geolocation=(self), accelerometer=(self), gyroscope=(self), magnetometer=(self)',
    },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Ne pas annoncer la technologie du serveur.
    poweredByHeader: false,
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
    async headers() {
        return [{ source: '/:path*', headers: SECURITY_HEADERS }];
    },
    async redirects() {
        return [
            { source: '/engineering', destination: '/', permanent: false },
            { source: '/challenges', destination: '/', permanent: false },
            { source: '/challenges/:path*', destination: '/', permanent: false },
            { source: '/code', destination: '/programming', permanent: false },
            // Ancien moteur de simulation retiré (décision de Momar, 2026-12-10) : chaque chapitre
            // reçoit son expérience sur le nouveau moteur du laboratoire.
            { source: '/simulations', destination: '/laboratoire', permanent: false },
            { source: '/simulations/:id([^./]+)', destination: '/laboratoire', permanent: false },
            // Adresses courtes, faciles à taper ou déjà partagées.
            { source: '/bibliotheque/:classe/maths', destination: '/bibliotheque/:classe/mathematiques', permanent: false },
            { source: '/bibliotheque/:classe/pc', destination: '/bibliotheque/:classe/physique-chimie', permanent: false },
            // Anciennes activités de SVT (6e, 5e) et de physique-chimie (4e, 3e) : chaque chapitre a son atelier sur le nouveau laboratoire.
            ...Object.entries({
                // Même liste que ACTIVITES_REMPLACEES (src/components/college/remplacants.js).
                'tri-categories': 'inventaire-milieu-6e',
                'cle-determination': 'boite-choix-6e',
                'experience-amidon': 'amidon-feuille-6e',
                microscope: 'cellules-microscope-6e',
                germination: 'germination-6e',
                'ordre-etapes': 'paludisme-quartier-6e',
                'aliments-labo': 'besoins-organisme-5e',
                'test-co2': 'respiration-animaux-5e',
                'sol-labo': 'sols-5e',
                'roches-labo': 'roches-sedimentaires-5e',
                'masse-volumique': 'masse-volumique-4e',
                dynamometre: 'poids-dynamometre-4e',
                'circuit-labo': 'circuit-courant-4e',
                'optique-labo': 'reflexion-refraction-4e',
                'separation-labo': 'separation-melanges-4e',
                'chimie-labo': 'reaction-chimique-4e',
                'caracteristique-dipole': 'loi-ohm-3e',
                'labo-3e': 'banc-lentilles-3e',
            }).map(([id, exp]) => ({
                source: `/laboratoire/activites/${id}`,
                destination: `/laboratoire/experiences/${exp}`,
                permanent: false,
            })),
        ];
    },
};

export default nextConfig;
