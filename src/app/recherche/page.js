import Footer from '@/components/Footer';
import { publishedInvestigations } from '@/modules/lab';
import Recherche from './Recherche';

export const metadata = {
  title: 'Recherche · SymLab',
  description: 'Chercher un cours, une simulation, une enquête du labo ou un TP sur SymLab.',
};

export default async function RecherchePage({ searchParams }) {
  const sp = (await searchParams) || {};
  const q = typeof sp.q === 'string' ? sp.q.slice(0, 80) : '';
  // Seules les métadonnées des enquêtes passent au navigateur, pas leurs modèles de calcul.
  const enquetes = publishedInvestigations().map(({ id, title, levels }) => ({ id, title, levels }));
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Recherche</p>
          <h1>Rechercher sur SymLab</h1>
          <p>Cours, simulations, enquêtes du labo et TP guidés.</p>
        </header>
        <Recherche q={q} enquetes={enquetes} />
      </div>
      <Footer />
    </>
  );
}
