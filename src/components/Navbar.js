'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Search, CircleUserRound } from 'lucide-react';
import { navigationPour, estActif } from './navigation';
import { useLabStore } from './labo/useLabStore';

// Logo : une fiole avec un atome, au trait blanc (maquette d'accueil).
export function LogoSymLab({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M18 6h12M20 6v12.5L9.2 37.6A4 4 0 0 0 12.7 43.5h22.6a4 4 0 0 0 3.5-5.9L28 18.5V6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="#7FD3FF" strokeWidth="1.8">
        <ellipse cx="24" cy="33" rx="9" ry="3.6" />
        <ellipse cx="24" cy="33" rx="9" ry="3.6" transform="rotate(60 24 33)" />
        <ellipse cx="24" cy="33" rx="9" ry="3.6" transform="rotate(-60 24 33)" />
      </g>
      <circle cx="24" cy="33" r="2.2" fill="#F5B000" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOuvert, setMenuOuvert] = useState(false);
  // Classe gardée sur l'appareil (Mon espace, cahier de labo) : le menu s'y adapte.
  const [{ profile }] = useLabStore();
  const rubriques = navigationPour(profile);

  // Le menu du téléphone se referme quand on change de page.
  useEffect(() => {
    setMenuOuvert(false);
  }, [pathname]);

  // Échap referme le menu.
  useEffect(() => {
    if (!menuOuvert) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOuvert(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOuvert]);

  const espaceActif = pathname === '/espace';

  return (
    <nav className="site-nav" aria-label="Navigation principale">
      <div className="site-nav-in">
        <Link
          prefetch={false}
          href="/"
          className="site-logo"
          onClick={() => window.dispatchEvent(new CustomEvent('symlab-go-home'))}
        >
          <LogoSymLab className="site-logo-ico" />
          <span className="site-logo-txt">
            <span className="site-logo-nom">SymLab</span>
            <span className="site-logo-devise">Explorer • Expérimenter • Réussir</span>
          </span>
          <span className="sr-only">(accueil)</span>
        </Link>

        <ul className="site-liens">
          {rubriques.map((item) => {
            const Icon = item.icon;
            const actif = estActif(item, pathname);
            return (
              <li key={item.href}>
                <Link prefetch={false} href={item.href} className="site-lien" aria-current={actif ? 'page' : undefined}>
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="site-outils">
          <form action="/recherche" role="search" className="site-recherche">
            <input type="search" name="q" placeholder="Rechercher…" aria-label="Rechercher sur SymLab" />
            <button type="submit" aria-label="Lancer la recherche">
              <Search size={18} aria-hidden="true" />
            </button>
          </form>
          <Link prefetch={false} href="/recherche" className="site-outil site-outil-recherche" aria-label="Rechercher">
            <Search size={20} aria-hidden="true" />
          </Link>
          <Link
            prefetch={false}
            href="/espace"
            className="site-lien site-espace"
            aria-current={espaceActif ? 'page' : undefined}
            aria-label="Mon espace"
          >
            <CircleUserRound size={22} strokeWidth={2} aria-hidden="true" />
            <span>Mon espace</span>
          </Link>
          <button
            type="button"
            className="site-outil site-menu-btn"
            aria-expanded={menuOuvert}
            aria-controls="menu-site"
            aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOuvert((o) => !o)}
          >
            {menuOuvert ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOuvert && (
        <div id="menu-site" className="site-menu">
          <ul>
            {rubriques.map((item) => {
              const Icon = item.icon;
              const actif = estActif(item, pathname);
              return (
                <li key={item.href}>
                  <Link prefetch={false} href={item.href} className="site-menu-lien" aria-current={actif ? 'page' : undefined}>
                    <Icon size={22} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link prefetch={false} href="/espace" className="site-menu-lien" aria-current={espaceActif ? 'page' : undefined}>
                <CircleUserRound size={22} aria-hidden="true" />
                <span>Mon espace</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
