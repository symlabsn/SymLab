import Link from 'next/link';
import { ChevronRight, CircleCheck } from 'lucide-react';
import Footer from '@/components/Footer';
import { simulationsCurriculum } from '@/app/simulations/curriculum';
import { SANS_FICHE } from '@/app/simulations/sansFiche';
import { DEMOS, WIDGETS } from '@/components/maths/registre';

export const metadata = {
  title: 'Maths 2D/3D · SymLab',
  description: 'Visualisations de mathématiques en 2D et en 3D pour accompagner les cours du collège et du lycée.',
};

const CLASSES_COLLEGE = [
  ['sixieme', '6e'],
  ['cinquieme', '5e'],
  ['quatrieme', '4e'],
  ['troisieme', '3e'],
];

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
  const niveaux = CLASSES_COLLEGE.map(([cle, label]) => ({
    label,
    sims: (simulationsCurriculum.college.levels[cle]?.subjects?.math?.simulations || []).filter(
      (s) => !SANS_FICHE.has(s.id),
    ),
  }));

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
          <h2 id="maths-college">Collège : disponibles aujourd’hui</h2>
          <div className="rub-grille">
            {niveaux.map(({ label, sims }) => (
              <article key={label} className="rub-carte">
                <h3>{label}</h3>
                <div className="grid gap-2">
                  {sims.map((s) => (
                    <Link key={s.id} href={`/simulations/${s.id}`} className="rub-lien">
                      <span>
                        {s.title}
                        <small>{s.description}</small>
                      </span>
                      <ChevronRight size={18} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </article>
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
