'use client';

// Accueil (maquette de Momar, décembre 2026) : en-tête bleu, Bibliothèque scientifique
// par matière, programmation, raccourcis vers le labo, les TP, les évaluations et le parcours.
// Tout ce qui n'existe pas encore est marqué « En préparation ».

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Atom, BookOpen, ChevronRight, CircleCheck } from 'lucide-react';
import Footer from '@/components/Footer';
import { CLASSES } from '@/app/bibliotheque/classes';
import { Molecule } from '@/components/accueil/Illustrations';
import './accueil.css';

// Images recadrées dans la maquette de Momar (décembre 2026), en public/images/accueil/maquette.
const IMG = (nom) => `/images/accueil/maquette/${nom}.webp`;

// La physique-chimie commence en 4e au collège.
const MATIERES = [
  {
    id: 'ma',
    nom: 'Mathématiques',
    devise: 'Comprendre • Calculer • Résoudre',
    ico: IMG('ico-maths'),
    illus: IMG('illus-maths'),
    taille: [616, 276],
    college: '6e – 3e',
    points: ['Cours interactifs', 'Visualisations 2D et 3D', 'Exercices corrigés'],
  },
  {
    id: 'pc',
    nom: 'Physique-Chimie',
    devise: 'Observer • Expérimenter • Comprendre',
    ico: IMG('ico-pc'),
    illus: IMG('illus-pc'),
    taille: [586, 276],
    college: '4e – 3e',
    points: ['Simulations interactives', 'Manipulations virtuelles', 'TP guidés'],
  },
  {
    id: 'svt',
    nom: 'SVT',
    devise: 'Explorer • Découvrir • Comprendre',
    ico: IMG('ico-svt'),
    illus: IMG('illus-svt'),
    taille: [596, 292],
    college: '6e – 3e',
    points: ['Simulations immersives', 'Modèles 3D du vivant', 'TP guidés'],
  },
];

const RACCOURCIS = [
  {
    titre: 'Laboratoire Virtuel 3D',
    texte: 'Expériences en 3D, manipulations et mesures',
    action: 'Accéder au labo',
    href: '/laboratoire',
    ico: IMG('rac-labo'),
  },
  {
    titre: 'Guides & Manuels',
    texte: 'En attendant les guides, les cours sont dans la Bibliothèque',
    action: 'Voir les cours',
    href: '/bibliotheque',
    ico: IMG('rac-guides'),
    bientot: true,
  },
  {
    titre: 'Fiches de TP',
    texte: 'TP guidés et enquêtes du labo, liés aux chapitres',
    action: 'Voir les TP',
    href: '/laboratoire#tp',
    ico: IMG('rac-tp'),
  },
  {
    titre: 'Évaluations & Examens',
    texte: 'Quiz et sujets blancs pour préparer le BFEM et le BAC',
    action: 'S’entraîner',
    href: '/exams',
    ico: IMG('rac-eval'),
  },
  {
    titre: 'Mon Parcours',
    texte: 'Suivre ma progression et obtenir des badges',
    action: 'Voir mon parcours',
    href: '/espace',
    ico: IMG('rac-parcours'),
  },
];

const ETAPES = [
  { texte: 'Apprendre à son rythme', ico: IMG('ban-apprendre') },
  { texte: 'Expérimenter virtuellement', ico: IMG('ban-experimenter') },
  { texte: 'Comprendre profondément', ico: IMG('ban-comprendre') },
  { texte: 'Réussir ses examens et ses projets', ico: IMG('ban-reussir') },
];

// Petite image décorative de la maquette, affichée à la taille fixée par la feuille de style.
function Ico({ src, className }) {
  return <Image src={src} alt="" width={96} height={96} className={className} />;
}

const MON_ESPACE = [
  { label: 'Tableau de bord', href: '/espace', ico: IMG('esp-tableau') },
  { label: 'Mes activités', href: '/espace#activites', ico: IMG('esp-activites') },
  { label: 'Mes badges', href: '/espace#badges', ico: IMG('esp-badges') },
  { label: 'Mes certificats', href: '/espace#certificats', ico: IMG('esp-certificats') },
  { label: 'Paramètres', href: '/espace#parametres', ico: IMG('esp-parametres') },
  { label: 'Aide & Support', href: '/aide', ico: IMG('esp-aide') },
];

export default function Accueil() {
  const [cycle, setCycle] = useState('college');

  return (
    <div className="acc">
      {/* ===== EN-TÊTE ===== */}
      <section className="acc-hero" aria-labelledby="acc-titre">
        <div className="acc-hero-in">
          <div className="acc-hero-texte">
            <h1 id="acc-titre">Comprendre les sciences en les expérimentant</h1>
            <p className="acc-hero-sous">Simulations • Expériences • Apprentissage interactif</p>
            <Link href="/bibliotheque" className="acc-cta">
              Commencer maintenant <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="acc-hero-visuel">
            <Image
              src="/images/accueil/eleves-maquette.webp"
              alt="Trois élèves en chemise blanche découvrent les sciences : l’un porte un casque de réalité virtuelle, les deux autres regardent une tablette, à côté d’un globe terrestre lumineux."
              width={1584}
              height={420}
              priority
              sizes="(min-width: 1180px) 780px, 100vw"
            />
          </div>

          <div className="acc-hero-droite">
            <Molecule className="acc-molecule" />
            <p className="acc-devise" aria-label="Apprendre autrement, construire demain">
              <span>Apprendre autrement,</span>
              <span>Construire demain</span>
            </p>
          </div>
        </div>
      </section>

      <div className="acc-corps">
        {/* ===== MON ESPACE (colonne de gauche sur ordinateur) ===== */}
        <aside className="acc-espace" aria-label="Mon espace">
          <ul>
            {MON_ESPACE.map(({ label, href, ico }, i) => (
              <li key={href}>
                <Link href={href} className={`acc-espace-lien ${i === 0 ? 'acc-espace-lien-1' : ''}`}>
                  <Ico src={ico} className="acc-espace-ico" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/aide#hors-ligne" className="acc-horsligne">
            <Ico src={IMG('esp-horsligne')} className="acc-horsligne-ico" />
            <span>
              Mode hors ligne
              <small>Disponible pour le labo</small>
            </span>
          </Link>
        </aside>

        <div className="acc-principal">
          {/* ===== BIBLIOTHÈQUE SCIENTIFIQUE ===== */}
          <section className="acc-biblio" aria-labelledby="acc-biblio-titre">
            <div className="acc-biblio-tete">
              <span className="acc-biblio-ico" aria-hidden="true">
                <BookOpen size={30} />
              </span>
              <div className="acc-biblio-titres">
                <h2 id="acc-biblio-titre">Bibliothèque Scientifique</h2>
                <p>Cours, exercices, TP et ressources pédagogiques selon le programme officiel</p>
              </div>
              <div className="acc-cycle" role="group" aria-label="Cycle">
                <button type="button" aria-pressed={cycle === 'college'} onClick={() => setCycle('college')}>
                  <b>Collège</b> (6e – 3e)
                </button>
                <button type="button" aria-pressed={cycle === 'lycee'} onClick={() => setCycle('lycee')}>
                  <b>Lycée</b> (Seconde S → Terminale S2)
                </button>
              </div>
            </div>

            <div className="acc-matieres">
              {MATIERES.map((m) => (
                <CarteMatiere key={m.id} matiere={m} cycle={cycle} />
              ))}

              <div className="acc-colonne">
                {/* Programmation Python */}
                <article className="acc-carte acc-carte-prog">
                  <div className="acc-carte-tete">
                    <Ico src={IMG('ico-python')} className="acc-carte-ico" />
                    <div>
                      <h3>
                        <Link href="/programming" className="acc-lien-carte">
                          Programmation Python
                        </Link>
                      </h3>
                      <p>Coder • Analyser • Innover</p>
                    </div>
                  </div>
                  <div className="acc-carte-corps acc-prog-corps">
                    <pre className="acc-code" aria-label="Exemple de code SymPy">
                      <code>
                        <span className="k">from</span> sympy <span className="k">import</span> *{'\n'}x = symbols(
                        <span className="s">&apos;x&apos;</span>){'\n'}
                        solve(x**2 - 1, x)
                      </code>
                    </pre>
                    <Image
                      src={IMG('prog-portable')}
                      alt=""
                      width={230}
                      height={224}
                      className="acc-portable"
                    />
                    <ul className="acc-points">
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Module SymPy
                      </li>
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Exemples commentés
                      </li>
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Projets pratiques
                      </li>
                    </ul>
                  </div>
                </article>

                {/* IA & Sciences : rien n'existe encore */}
                <article className="acc-carte acc-carte-ia">
                  <div className="acc-carte-tete">
                    <Ico src={IMG('ico-ia')} className="acc-carte-ico" />
                    <div>
                      <h3>IA & Sciences</h3>
                      <p>Explorer l’IA pour la science</p>
                      <span className="pill warn acc-carte-bientot">En préparation</span>
                    </div>
                  </div>
                  <div className="acc-carte-corps acc-ia-corps">
                    <ul className="acc-points">
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Assistants intelligents
                      </li>
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Analyse de données
                      </li>
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Projets innovants
                      </li>
                    </ul>
                    <Image src={IMG('ia-robot')} alt="" width={190} height={228} className="acc-robot" />
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>

        {/* ===== RACCOURCIS ===== */}
        <section className="acc-raccourcis" aria-label="Raccourcis">
          {RACCOURCIS.map(({ titre, texte, action, href, ico, bientot }) => (
            <article key={titre} className="acc-raccourci">
              <Ico src={ico} className="acc-raccourci-ico" />
              <div className="acc-raccourci-txt">
                <h3>
                  {titre}
                  {bientot && <span className="pill warn">En préparation</span>}
                </h3>
                <p>{texte}</p>
                <Link href={href} className="acc-bouton acc-bouton-plein acc-bouton-sm">
                  {action} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* ===== BANDEAU ===== */}
        <section className="acc-bandeau" aria-label="SymLab en bref">
          <div className="acc-bandeau-etapes">
            <p className="acc-bandeau-titre">
              <Ico src={IMG('ban-etoile')} className="acc-bandeau-etoile" />
              <span>Une plateforme complète pour réussir en sciences !</span>
            </p>
            <ol>
              {ETAPES.map(({ texte, ico }) => (
                <li key={texte}>
                  <Ico src={ico} className="acc-bandeau-ico-etape" /> {texte}
                </li>
              ))}
            </ol>
          </div>
          <div className="acc-bandeau-carte">
            <p>
              <b>SymLab</b>
              <span>L’avenir des sciences commence ici</span>
            </p>
            <span className="acc-bandeau-ico" aria-hidden="true">
              <Atom size={30} />
            </span>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

// Carte d'une matière : l'accès collège et l'accès lycée, comme sur la maquette ;
// le cycle choisi en haut de la Bibliothèque met son bouton en avant.
function CarteMatiere({ matiere, cycle }) {
  const { id, nom, devise, ico, illus, taille, college, points } = matiere;
  const classes = CLASSES[cycle].filter((k) => !k.matieres || k.matieres.includes(id));
  return (
    <article className={`acc-carte acc-carte-${id}`}>
      <div className="acc-carte-tete">
        <Ico src={ico} className="acc-carte-ico" />
        <div>
          <h3>{nom}</h3>
          <p>{devise}</p>
        </div>
      </div>
      <div className="acc-carte-corps">
        <div className="acc-niveaux">
          <Link
            href={`/bibliotheque?cycle=college&matiere=${id}`}
            className={`acc-niveau ${cycle === 'college' ? 'acc-niveau-choisi' : ''}`}
          >
            <span>
              {college}
              <small>(Collège)</small>
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href={`/bibliotheque?cycle=lycee&matiere=${id}`}
            className={`acc-niveau ${cycle === 'lycee' ? 'acc-niveau-choisi' : ''}`}
          >
            <span>
              Seconde S → Terminale S2<small>(Lycée)</small>
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="acc-classes" aria-label={`${nom} : choisir une classe`}>
          {classes.map((k) => (
            <li key={k.id}>
              <Link href={`/bibliotheque?cycle=${cycle}&classe=${k.id}&matiere=${id}`} className="acc-classe">
                {k.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="acc-illus-cadre">
          <Image
            src={illus}
            alt=""
            width={taille[0]}
            height={taille[1]}
            className="acc-illus"
            sizes="(min-width: 1180px) 290px, (min-width: 700px) 45vw, 92vw"
          />
        </div>
        <ul className="acc-points">
          {points.map((p) => (
            <li key={p}>
              <CircleCheck size={16} aria-hidden="true" /> {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
