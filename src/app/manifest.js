// Manifeste de l'application : SymLab s'installe sur l'écran d'accueil du téléphone
// et s'ouvre comme une application, même sans connexion (voir public/sw.js).
export default function manifest() {
  return {
    name: 'SymLab · Le labo scientifique du collège au lycée',
    short_name: 'SymLab',
    description:
      'Cours, investigations scientifiques et TP virtuels pour les collégiens et lycéens du Sénégal. Fonctionne hors connexion.',
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#F1F6F6',
    theme_color: '#0E7C86',
    lang: 'fr',
    dir: 'ltr',
    categories: ['education'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      {
        name: 'Labo d’investigation',
        short_name: 'Labo',
        url: '/labo',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Mon cahier de labo',
        short_name: 'Cahier',
        url: '/labo/cahier',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
