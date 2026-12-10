'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navTelephonePour, estActif } from './navigation';
import { useLabStore } from './labo/useLabStore';

// Barre du bas sur téléphone : quatre rubriques du plan du site, puis Python (lycée) ou Mon espace (collège).
// Pas de préchargement des pages liées (prefetch={false}) : sur données mobiles, la barre ferait
// télécharger à chaque page le code de toutes ses rubriques (plus de 150 Ko avec Python).
export default function MobileBottomNav() {
  const pathname = usePathname();
  const [{ profile }] = useLabStore();
  const liens = navTelephonePour(profile);
  const [visible, setVisible] = useState(true);
  const dernierY = useRef(0);

  // Se cache quand on descend dans la page, revient quand on remonte.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(!(y > dernierY.current && y > 100));
      dernierY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pas sur une simulation ouverte (scène 3D en plein écran), ni sur la paillasse d'une
  // expérience du laboratoire : elle a ses propres onglets et a besoin de toute la hauteur.
  if (pathname.startsWith('/simulations/') || /^\/laboratoire\/experiences\/[^/]+\/?$/.test(pathname)) return null;

  return (
    <nav className={`mobile-bottom-nav barre-bas ${visible ? '' : 'barre-bas-cachee'}`} aria-label="Navigation mobile">
      {liens.map((item) => {
        const Icon = item.icon;
        const actif = estActif(item, pathname);
        return (
          <Link prefetch={false} key={item.href} href={item.href} className="barre-bas-lien" aria-current={actif ? 'page' : undefined}>
            <Icon size={22} strokeWidth={actif ? 2.4 : 1.8} aria-hidden="true" />
            <span>{item.court || item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
