// Navigation principale du site, dans l'ordre du plan du site (décembre 2026).
// Une seule liste pour l'en-tête, le menu du téléphone, la barre du bas et le pied de page.
import { House, Library, FlaskConical, Shapes, CodeXml, Presentation, School, Tag, LifeBuoy, CircleUserRound } from 'lucide-react';
import { LEVEL_CYCLE, levelFromClasse } from '@/modules/academic';

export const NAV_PRINCIPALE = [
  { href: '/', label: 'Accueil', icon: House },
  { href: '/bibliotheque', label: 'Bibliothèque', icon: Library },
  { href: '/laboratoire', label: 'Laboratoire', icon: FlaskConical, aussi: ['/labo', '/simulations'] },
  { href: '/maths', label: 'Maths 2D/3D', court: 'Maths', icon: Shapes },
  // Atelier Python : programme du lycée (Seconde S à Terminale S1/S2).
  { href: '/programming', label: 'Python & SymPy', court: 'Python', icon: CodeXml, lycee: true },
  { href: '/enseignant', label: 'Espace enseignant', icon: Presentation },
  { href: '/etablissements', label: 'Établissements', icon: School },
  { href: '/tarifs', label: 'Tarifs', icon: Tag },
  { href: '/aide', label: 'Aide', icon: LifeBuoy },
];

// Barre du bas sur téléphone : les cinq premières rubriques du plan du site.
export const NAV_TELEPHONE = NAV_PRINCIPALE.slice(0, 5);

export const MON_ESPACE = { href: '/espace', label: 'Mon espace', court: 'Espace', icon: CircleUserRound };

/**
 * Rubriques visibles selon le profil gardé sur l'appareil ({ classe }, saisie dans
 * Mon espace ou le cahier de labo). Sans classe, tout est visible. Un élève du
 * collège ne voit pas l'atelier Python, réservé au lycée : la page reste ouverte à
 * tous, elle sort seulement de son menu.
 */
export function navigationPour(profil = {}) {
  const niveau = levelFromClasse(profil?.classe);
  const college = !!niveau && LEVEL_CYCLE[niveau] === 'college';
  return NAV_PRINCIPALE.filter((item) => !(college && item.lycee));
}

/** Barre du bas du téléphone : quatre rubriques, puis Python au lycée ou Mon espace au collège. */
export function navTelephonePour(profil = {}) {
  const nav = navigationPour(profil);
  const cinquieme = nav[4]?.lycee ? nav[4] : MON_ESPACE;
  return [...nav.slice(0, 4), cinquieme];
}

/** La rubrique est-elle celle de la page ouverte ? */
export function estActif(item, pathname) {
  if (!pathname) return false;
  if (item.href === '/') return pathname === '/';
  const prefixes = [item.href, ...(item.aussi || [])];
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
