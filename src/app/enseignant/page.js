import Link from 'next/link';
import { CircleCheck, Eye, Presentation } from 'lucide-react';
import Footer from '@/components/Footer';
import MaquetteCollege from '@/components/MaquetteCollege';

export const metadata = {
  title: 'Espace enseignant · SymLab',
  description: 'L’espace enseignant de SymLab est en préparation : classes, TP, travaux et suivi des élèves.',
};

// Ce que l'espace enseignant devra permettre (plan du site).
const PREVU = [
  'Tableau de bord de la classe',
  'Création et gestion des classes',
  'Attribution de cours, de TP et de quiz',
  'Séances projetées en classe',
  'Correction des comptes rendus',
  'Suivi des compétences et rapports',
];

export default async function EnseignantPage({ searchParams }) {
  const sp = (await searchParams) || {};
  if (sp.vue === 'maquette') {
    return <MaquetteCollege onglet="prof" retour="/enseignant" retourLabel="Espace enseignant" />;
  }

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Espaces</p>
          <h1>Espace enseignant</h1>
          <p>Gestion des classes, préparation des TP, distribution des travaux et suivi des élèves.</p>
        </header>

        <section className="rub-section" aria-labelledby="ens-prevu">
          <h2 id="ens-prevu">
            Ce qui est prévu <span className="pill warn">En préparation</span>
          </h2>
          <p>Les comptes enseignants n’existent pas encore. Voici ce que l’espace permettra :</p>
          <ul className="rub-liste rub-carte">
            {PREVU.map((p) => (
              <li key={p}>
                <CircleCheck size={16} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <Link href="/enseignant?vue=maquette" className="btn-sym btn-sym-ghost">
              <Eye size={16} aria-hidden="true" /> Voir la maquette (élèves fictifs)
            </Link>
          </div>
        </section>

        <section className="rub-section" aria-labelledby="ens-maintenant">
          <h2 id="ens-maintenant">Dès aujourd’hui en classe</h2>
          <p>Toutes les pages publiques s’ouvrent sans compte et peuvent être projetées :</p>
          <div className="rub-grille">
            <Link href="/bibliotheque" className="rub-lien">
              <span>
                Bibliothèque<small>Cours et exercices par classe</small>
              </span>
              <Presentation size={18} aria-hidden="true" />
            </Link>
            <Link href="/laboratoire" className="rub-lien">
              <span>
                Laboratoire<small>Enquêtes, TP guidés et simulations 3D</small>
              </span>
              <Presentation size={18} aria-hidden="true" />
            </Link>
            <Link href="/exams" className="rub-lien">
              <span>
                Sujets blancs<small>BFEM et BAC</small>
              </span>
              <Presentation size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
