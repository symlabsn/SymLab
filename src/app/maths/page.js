import Link from 'next/link';
import { ChevronRight, CircleCheck } from 'lucide-react';
import Footer from '@/components/Footer';
import { EXPERIENCES } from '@/lab-engine/experiences';
import { DEMOS, WIDGETS } from '@/components/maths/registre';

export const metadata = {
  title: 'Maths 2D/3D · SymLab',
  description: 'Visualisations de mathématiques en 2D et en 3D pour accompagner les cours du collège et du lycée.',
};

// Ce que le moteur Maths 2D/3D devra couvrir (plan du site).
const PREVU = [
  'Géométrie dynamique',
  'Fonctions et courbes',
  'Géométrie dans l’espace (3D)',
  'Algèbre',
  'Statistiques et probabilités',
  'Curseurs, zoom, rotation et export',
];

export default function MathsPage() {

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Mathématiques</p>
          <h1>Maths 2D/3D</h1>
          <p>
            Des visualisations pour voir les mathématiques bouger : figures, angles, théorèmes et fonctions, en
            accompagnement du cours.
          </p>
        </header>

        <section className="rub-section" aria-labelledby="maths-visus">
          <h2 id="maths-visus">Visualisations interactives</h2>
          <p>
            Des figures à manipuler au doigt ou au clavier, reliées aux chapitres de la Bibliothèque. Leurs calculs sont
            testés automatiquement ; un enseignant ne les a pas encore relues.
          </p>
          <div className="rub-grille">
            {Object.keys(WIDGETS)
              .filter((id) => DEMOS[id])
              .map((id) => (
                <Link key={id} href={`/maths/visualisations/${id}`} className="rub-lien">
                  <span>
                    {DEMOS[id].titre}
                    <small>{DEMOS[id].description}</small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
          </div>
        </section>

        <section className="rub-section" aria-labelledby="maths-college">
          <h2 id="maths-college">Ateliers du laboratoire virtuel</h2>
          <p>Chaque atelier est relié à un chapitre : l’élève construit et mesure lui-même, avec les instruments.</p>
          <div className="rub-grille">
            {Object.values(EXPERIENCES)
              .filter((e) => e.discipline === 'maths')
              .map((e) => (
                <Link key={e.id} href={`/laboratoire/experiences/${e.id}`} className="rub-lien" prefetch={false}>
                  <span>
                    {e.titre}
                    <small>
                      {e.classe} · {e.chapitreTitre} (brouillon à vérifier)
                    </small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
          </div>
        </section>

        <section className="rub-section" aria-labelledby="maths-lycee">
          <h2 id="maths-lycee">Lycée</h2>
          <p className="rub-note">
            <span className="pill warn">En préparation</span> Les visualisations du lycée (2nde S, 1re S1 et S2, Tle S1
            et S2) ne sont pas encore en ligne. Les cours de maths du lycée sont dans la{' '}
            <Link href="/bibliotheque?cycle=lycee&matiere=ma" className="underline font-bold">
              Bibliothèque
            </Link>
            .
          </p>
        </section>

        <section className="rub-section" aria-labelledby="maths-moteur">
          <h2 id="maths-moteur">Le moteur Maths 2D/3D</h2>
          <p>
            <span className="pill warn">En préparation</span> Un outil commun à tous les niveaux pour manipuler les
            objets mathématiques :
          </p>
          <ul className="rub-liste rub-carte">
            {PREVU.map((p) => (
              <li key={p}>
                <CircleCheck size={16} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Footer />
    </>
  );
}
