// Navigation principale du site, dans l'ordre du plan du site (décembre 2026).
// Une seule liste pour l'en-tête, le menu du téléphone, la barre du bas et le pied de page.
import { House, Library, FlaskConical, Shapes, CodeXml, Presentation, School, Tag, LifeBuoy } from 'lucide-react';

export const NAV_PRINCIPALE = [
  { href: '/', label: 'Accueil', icon: House },
  { href: '/bibliotheque', label: 'Bibliothèque', icon: Library },
  { href: '/laboratoire', label: 'Laboratoire', icon: FlaskConical, aussi: ['/labo', '/simulations'] },
  { href: '/maths', label: 'Maths 2D/3D', court: 'Maths', icon: Shapes },
  { href: '/programming', label: 'Python & SymPy', court: 'Python', icon: CodeXml },
  { href: '/enseignant', label: 'Espace enseignant', icon: Presentation },
  { href: '/etablissements', label: 'Établissements', icon: School },
  { href: '/tarifs', label: 'Tarifs', icon: Tag },
  { href: '/aide', label: 'Aide', icon: LifeBuoy },
];

// Barre du bas sur téléphone : les cinq premières rubriques du plan du site.
export const NAV_TELEPHONE = NAV_PRINCIPALE.slice(0, 5);

/** La rubrique est-elle celle de la page ouverte ? */
export function estActif(item, pathname) {
  if (!pathname) return false;
  if (item.href === '/') return pathname === '/';
  const prefixes = [item.href, ...(item.aussi || [])];
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
