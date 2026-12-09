import Bibliotheque from './Bibliotheque';

export const metadata = {
  title: 'Bibliothèque scientifique · SymLab',
  description:
    'Cours, exercices, TP et ressources de mathématiques, physique-chimie et SVT, du collège (6e – 3e) au lycée (2nde S – Tle S1 et S2), selon le programme sénégalais.',
};

const texte = (v) => (typeof v === 'string' ? v : undefined);

export default async function BibliothequePage({ searchParams }) {
  const sp = (await searchParams) || {};
  return (
    <Bibliotheque
      cycle={texte(sp.cycle) === 'lycee' ? 'lycee' : 'college'}
      classe={texte(sp.classe)}
      matiere={texte(sp.matiere)}
      vue={texte(sp.vue)}
      tp={texte(sp.tp)}
    />
  );
}
