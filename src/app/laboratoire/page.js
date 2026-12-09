import Link from 'next/link';
import { Atom, Box, ChevronRight, CircleCheck, FlaskConical, Leaf, NotebookPen, Shapes, TestTubes } from 'lucide-react';
import Footer from '@/components/Footer';
import { SUBJECTS, publishedInvestigations } from '@/modules/lab';
import { TP_COLLEGE } from '@/app/bibliotheque/classes';

export const metadata = {
  title: 'Laboratoire · SymLab',
  description:
    'Le laboratoire virtuel de SymLab : enquêtes à mener, TP guidés du collège, simulations 3D de physique-chimie et de SVT, visualisations de maths.',
};

// Les trois moteurs pédagogiques du plan du site : ce qui existe aujourd'hui, puis ce qui est prévu.
const MOTEURS = [
  {
    titre: 'Physique-Chimie Labo',
    Icon: Atom,
    teinte: 'pc',
    existe: [
      'Enquêtes : loi d’Ohm, pendule, ressort, bissap',
      'Simulations 3D du collège et du lycée',
      'TP guidés : masse volumique, lentille, pH',
    ],
    prevu:
      'Matériel à manipuler (piles, fils, résistances, interrupteurs, multimètres), verrerie, instruments (balance, thermomètre, pH-mètre, chronomètre) et montages interactifs, chapitre par chapitre, en commençant par le collège.',
    liens: [
      { href: '/labo', label: 'Labo d’investigation' },
      { href: '/simulations?level=college', label: 'Simulations' },
    ],
  },
  {
    titre: 'SVT Laboratoire',
    Icon: Leaf,
    teinte: 'svt',
    existe: [
      'Enquêtes : le cœur pendant l’effort, le temps de réaction',
      'Modèles 3D du vivant (cellule, ADN, organes)',
      'TP guidé : la germination',
    ],
    prevu:
      'Microscope virtuel, cellules, tissus et organes en 3D, germination, écosystèmes et expériences guidées, en commençant par le collège.',
    liens: [
      { href: '/labo', label: 'Labo d’investigation' },
      { href: '/simulations?level=college', label: 'Simulations' },
    ],
  },
  {
    titre: 'Mathématiques 2D/3D',
    Icon: Shapes,
    teinte: 'ma',
    existe: ['Visualisations du collège : angles, triangles, Pythagore, Thalès…', 'TP guidés : fractions, Pythagore'],
    prevu:
      'Géométrie dynamique, fonctions, espace 3D, algèbre, statistiques et probabilités, avec curseurs, zoom, rotation et export, à tous les niveaux.',
    liens: [{ href: '/maths', label: 'Maths 2D/3D' }],
  },
];

export default function LaboratoirePage() {
  const enquetes = publishedInvestigations();
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Laboratoire virtuel</p>
          <h1>Laboratoire</h1>
          <p>
            Manipuler, observer, mesurer et expérimenter en physique-chimie et en SVT ; voir les mathématiques bouger en
            2D et en 3D.
          </p>
        </header>

        <section className="rub-section" aria-labelledby="labo-moteurs">
          <h2 id="labo-moteurs">Trois laboratoires</h2>
          <div className="rub-grille">
            {MOTEURS.map(({ titre, Icon, teinte, existe, prevu, liens }) => (
              <article key={titre} className="rub-carte">
                <div className="rub-carte-tete">
                  <span
                    className={`rub-ico ${teinte}`}
                    style={{ background: `var(--${teinte}-soft)`, color: `var(--${teinte})` }}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                </div>
                <h3>{titre}</h3>
                <ul className="rub-liste">
                  {existe.map((e) => (
                    <li key={e}>
                      <CircleCheck size={16} aria-hidden="true" /> {e}
                    </li>
                  ))}
                </ul>
                <p>
                  <span className="pill warn">En préparation</span> {prevu}
                </p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {liens.map((l) => (
                    <Link key={l.href + l.label} href={l.href} className="btn-sym btn-sym-primary btn-sym-sm">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rub-section" aria-labelledby="labo-enquetes">
          <h2 id="labo-enquetes">Les enquêtes du labo</h2>
          <p>
            Une question, une hypothèse, des mesures, un graphique et une conclusion tirée de tes propres résultats.
            Elles marchent aussi sans connexion.
          </p>
          <div className="rub-grille">
            {enquetes.map((inv) => (
              <Link key={inv.id} href={`/labo/${inv.id}`} className="rub-lien">
                <span>
                  {inv.title}
                  <small>
                    {SUBJECTS[inv.subj]?.label} · {inv.levels.join(', ')}
                  </small>
                </span>
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/labo/cahier" className="btn-sym btn-sym-ghost btn-sym-sm">
              <NotebookPen size={16} aria-hidden="true" /> Mon cahier de labo
            </Link>
            <Link href="/labo/libre" className="btn-sym btn-sym-ghost btn-sym-sm">
              <TestTubes size={16} aria-hidden="true" /> Labo libre
            </Link>
          </div>
        </section>

        <section className="rub-section" id="tp" aria-labelledby="labo-tp">
          <h2 id="labo-tp">TP guidés du collège</h2>
          <p>Chaque TP se fait dans son chapitre de cours : consignes, manipulation, mesures et conclusion.</p>
          <div className="rub-grille">
            {TP_COLLEGE.map((t) => (
              <Link
                key={t.id}
                href={`/bibliotheque?cycle=college&classe=${t.classe}&matiere=${t.matiere}&tp=${t.id}`}
                className="rub-lien"
              >
                <span>
                  <FlaskConical
                    size={16}
                    aria-hidden="true"
                    style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }}
                  />
                  {t.titre}
                  <small>
                    {t.classe} · {t.matiere === 'ma' ? 'Mathématiques' : t.matiere === 'pc' ? 'Physique-Chimie' : 'SVT'}
                  </small>
                </span>
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section className="rub-section" aria-labelledby="labo-sims">
          <h2 id="labo-sims">Simulations 3D</h2>
          <div className="rub-grille">
            <Link href="/simulations?level=college" className="rub-lien">
              <span>
                <Box size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                Collège
                <small>6e – 3e : maths, physique-chimie, SVT</small>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/simulations?level=lycee" className="rub-lien">
              <span>
                <Box size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                Lycée
                <small>2nde S – Tle S : physique, chimie, SVT</small>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="rub-section" aria-labelledby="labo-regle">
          <h2 id="labo-regle">Ce que doit permettre chaque simulation</h2>
          <p className="rub-carte">
            Une simulation n’est pas une animation passive : l’élève sélectionne, déplace, connecte, règle, mesure,
            recommence et explique. Les résultats doivent être cohérents avec un modèle scientifique validé.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
