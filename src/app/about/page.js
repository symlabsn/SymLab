import Link from 'next/link';
import { BookOpenCheck, CircleCheck, FlaskConical, Mail, ShieldCheck } from 'lucide-react';
import Footer from '@/components/Footer';
import { courses } from '@/app/courses/courseData';
import { simulationsCurriculum } from '@/app/simulations/curriculum';
import { INVESTIGATIONS } from '@/modules/lab';
import { EXERCISES, MOCK_EXAMS } from '@/modules/assessments';

export const metadata = {
  title: 'À propos · SymLab',
  description: 'SymLab aide les élèves du collège et du lycée à comprendre les sciences en les expérimentant.',
};

// Tous les chiffres de cette page sont comptés dans le code du site au moment de la
// compilation : aucun chiffre d'audience, d'impact ou de résultat scolaire n'est affiché
// tant qu'il n'a pas été mesuré (prompt maître, section 5.3).
function compter() {
  let simulations = 0;
  for (const cycle of Object.values(simulationsCurriculum)) {
    for (const niveau of Object.values(cycle.levels || {})) {
      for (const matiere of Object.values(niveau.subjects || {})) simulations += (matiere.simulations || []).length;
    }
  }
  return {
    cours: courses.length,
    simulations,
    enquetes: INVESTIGATIONS.length,
    exercices: EXERCISES.length,
    sujets: MOCK_EXAMS.length,
  };
}

const EN_PREPARATION = [
  'Comptes élèves, avec l’accord des parents quand la loi le demande',
  'Espaces enseignant, établissement et parent',
  'Atelier Python et SymPy qui s’exécute dans le navigateur',
  'Relecture de chaque chapitre par des enseignants de la matière',
];

export default function AboutPage() {
  const n = compter();
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">À propos</p>
          <h1>Comprendre les sciences en les expérimentant</h1>
          <p>
            SymLab accompagne les élèves de la 6e à la Terminale S en mathématiques, physique-chimie et SVT : des cours
            rangés selon le programme officiel, des expériences à manipuler et des exercices corrigés.
          </p>
        </header>

        <section className="rub-section" aria-labelledby="apr-aujourdhui">
          <h2 id="apr-aujourdhui">Ce que le site propose aujourd’hui</h2>
          <ul className="apr-chiffres">
            <li>
              <b>{n.cours}</b> cours, du collège au lycée
            </li>
            <li>
              <b>{n.simulations}</b> simulations interactives
            </li>
            <li>
              <b>{n.enquetes}</b> enquêtes guidées au laboratoire
            </li>
            <li>
              <b>{n.exercices}</b> exercices corrigés et <b>{n.sujets}</b> sujets blancs
            </li>
          </ul>
          <p>Tout s’ouvre sans compte, sur ordinateur, tablette ou téléphone.</p>
        </section>

        <section className="rub-section" aria-labelledby="apr-methode">
          <h2 id="apr-methode">Comment nous travaillons</h2>
          <div className="rub-grille">
            <article className="rub-carte">
              <span className="rub-ico">
                <BookOpenCheck size={22} aria-hidden="true" />
              </span>
              <h3>Le programme officiel d’abord</h3>
              <p>
                Chaque chapitre est rattaché au programme de sa classe, avec la source consultée. Quand un texte officiel
                manque, le chapitre est marqué « à confirmer par un enseignant ».
              </p>
            </article>
            <article className="rub-carte">
              <span className="rub-ico" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>
                <ShieldCheck size={22} aria-hidden="true" />
              </span>
              <h3>Des statuts honnêtes</h3>
              <p>
                Un contenu reste un brouillon tant qu’un enseignant de la matière ne l’a pas relu. Le statut de chaque
                chapitre est affiché dans la bibliothèque.
              </p>
            </article>
            <article className="rub-carte">
              <span className="rub-ico" style={{ background: 'var(--pc-soft)', color: 'var(--pc)' }}>
                <FlaskConical size={22} aria-hidden="true" />
              </span>
              <h3>Des expériences qui calculent</h3>
              <p>
                Dans les enquêtes du laboratoire, chaque mesure est calculée par un modèle scientifique écrit et testé,
                pas tirée d’une animation toute faite.
              </p>
            </article>
          </div>
        </section>

        <section className="rub-section" aria-labelledby="apr-prepa">
          <h2 id="apr-prepa">
            En préparation <span className="pill warn">En préparation</span>
          </h2>
          <ul className="rub-liste rub-carte">
            {EN_PREPARATION.map((p) => (
              <li key={p}>
                <CircleCheck size={16} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="rub-section" aria-labelledby="apr-contact">
          <h2 id="apr-contact">Nous écrire</h2>
          <p>
            Une erreur dans un cours, une idée, un établissement intéressé ? Écrivez-nous. Vos données restent
            limitées au nécessaire : voir la page <Link href="/confidentialite" className="underline">Confidentialité</Link>.
          </p>
          <a href="mailto:contact@symlab.sn" className="btn-sym btn-sym-primary justify-self-start">
            <Mail size={16} aria-hidden="true" /> contact@symlab.sn
          </a>
        </section>
      </div>
      <Footer />
    </>
  );
}
