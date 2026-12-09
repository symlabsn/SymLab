'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV_TELEPHONE, estActif } from './navigation';

// Barre du bas sur téléphone : les cinq premières rubriques du plan du site.
export default function MobileBottomNav() {
  const pathname = usePathname();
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

  // Pas sur une simulation ouverte (scène 3D en plein écran).
  if (pathname.startsWith('/simulations/')) return null;

  return (
    <nav className={`mobile-bottom-nav barre-bas ${visible ? '' : 'barre-bas-cachee'}`} aria-label="Navigation mobile">
      {NAV_TELEPHONE.map((item) => {
        const Icon = item.icon;
        const actif = estActif(item, pathname);
        return (
          <Link key={item.href} href={item.href} className="barre-bas-lien" aria-current={actif ? 'page' : undefined}>
            <Icon size={22} strokeWidth={actif ? 2.4 : 1.8} aria-hidden="true" />
            <span>{item.court || item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
