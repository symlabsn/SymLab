'use client';
// Fait défiler la liste jusqu'au chapitre de l'adresse (#slug) et le met en évidence,
// y compris après une navigation dans le site (où :target ne s'applique pas).
import { useEffect } from 'react';

export default function AncreChapitre() {
  useEffect(() => {
    const aller = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      document.querySelectorAll('[data-cible]').forEach((x) => x.removeAttribute('data-cible'));
      el.setAttribute('data-cible', '');
      el.scrollIntoView({ block: 'center' });
    };
    const t = setTimeout(aller, 50);
    window.addEventListener('hashchange', aller);
    return () => {
      clearTimeout(t);
      window.removeEventListener('hashchange', aller);
    };
  }, []);
  return null;
}
