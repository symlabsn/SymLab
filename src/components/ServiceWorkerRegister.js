'use client';

import { useEffect } from 'react';

/**
 * Installe le service worker (public/sw.js) qui garde SymLab sur l'appareil :
 * l'élève retrouve le site et le Labo d'investigation même sans connexion.
 * Uniquement en production : en développement, le cache gênerait les rechargements.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return undefined;
    const register = () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Navigation privée ou navigateur trop ancien : le site fonctionne, mais en ligne seulement.
      });
    };
    if (document.readyState === 'complete') {
      register();
      return undefined;
    }
    window.addEventListener('load', register, { once: true });
    return () => window.removeEventListener('load', register);
  }, []);
  return null;
}
