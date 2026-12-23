import { CLASSES_BIBLIO, MATIERES_V2, couvertureDe } from '@/modules/courses';
import { redirect } from 'next/navigation';
import Bibliotheque from './Bibliotheque';
import { nouvellePage } from './classes';

export const metadata = {
  title: 'Bibliothèque scientifique · SymLab',
  description:
    'Cours, exercices, TP et ressources de mathématiques, physique-chimie et SVT, du collège (6e – 3e) au lycée (2nde S – Tle S1 et S2), selon le programme sénégalais.',
};

const texte = (v) => (typeof v === 'string' ? v : undefined);

// Pour chaque classe et chaque matière : nombre de chapitres du programme et de pages V2.
const INTERACTIFS = ['interactive_draft', 'scientific_review', 'pedagogical_review', 'ready_for_testing', 'tested', 'published'];
const RESUME = Object.fromEntries(
  CLASSES_BIBLIO.map((c) => [
    c.id,
    Object.fromEntries(
      MATIERES_V2.map((m) => {
        const { total, parStatut } = couvertureDe(c.id, m.id);
        return [m.teinte, { matiere: m.id, total, pages: INTERACTIFS.reduce((n, s) => n + parStatut[s], 0) }];
      }),
    ),
  ]),
);

export default async function BibliothequePage({ searchParams }) {
  const sp = (await searchParams) || {};
  const choix = { cycle: texte(sp.cycle) === 'lycee' ? 'lycee' : 'college', classe: texte(sp.classe), matiere: texte(sp.matiere), vue: texte(sp.vue), tp: texte(sp.tp) };
  // Niveau complet : l'ancien module ne s'ouvre plus, on va directement aux nouvelles pages.
  const vers = nouvellePage(choix);
  if (vers) redirect(vers);
  return <Bibliotheque {...choix} resume={RESUME} />;
}
