'use client';

// Accueil (maquette de Momar, décembre 2026) : en-tête bleu, Bibliothèque scientifique
// par matière, programmation, raccourcis vers le labo, les TP, les évaluations et le parcours.
// Tout ce qui n'existe pas encore est marqué « En préparation ».

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Bot,
  Calculator,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  CodeXml,
  FlaskConical,
  GraduationCap,
  Activity,
  LayoutDashboard,
  Leaf,
  LifeBuoy,
  Medal,
  Settings,
  Star,
  TrendingUp,
  Trophy,
  WifiOff,
  Brain,
  Box,
} from 'lucide-react';
import Footer from '@/components/Footer';
import { CLASSES } from '@/app/bibliotheque/classes';
import {
  DrapeauSenegal,
  Globe,
  IllustrationMaths,
  IllustrationPC,
  IllustrationSVT,
  Molecule,
} from '@/components/accueil/Illustrations';
import './accueil.css';

// La physique-chimie commence en 4e au collège.
const MATIERES = [
  {
    id: 'ma',
    nom: 'Mathématiques',
    devise: 'Comprendre • Calculer • Résoudre',
    Icon: Calculator,
    Illustration: IllustrationMaths,
    college: '6e – 3e',
    points: ['Cours interactifs', 'Visualisations 2D et 3D', 'Exercices corrigés'],
  },
  {
    id: 'pc',
    nom: 'Physique-Chimie',
    devise: 'Observer • Expérimenter • Comprendre',
    Icon: Atom,
    Illustration: IllustrationPC,
    college: '4e – 3e',
    points: ['Simulations interactives', 'Manipulations virtuelles', 'TP guidés'],
  },
  {
    id: 'svt',
    nom: 'SVT',
    devise: 'Explorer • Découvrir • Comprendre',
    Icon: Leaf,
    Illustration: IllustrationSVT,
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
    Icon: Box,
    teinte: 'lab',
  },
  {
    titre: 'Guides & Manuels',
    texte: 'En attendant les guides, les cours sont dans la Bibliothèque',
    action: 'Voir les cours',
    href: '/bibliotheque',
    Icon: BookOpen,
    teinte: 'lab',
    bientot: true,
  },
  {
    titre: 'Fiches de TP',
    texte: 'TP guidés et enquêtes du labo, liés aux chapitres',
    action: 'Voir les TP',
    href: '/laboratoire#tp',
    Icon: ClipboardList,
    teinte: 'lab',
  },
  {
    titre: 'Évaluations & Examens',
    texte: 'Quiz et sujets blancs pour préparer le BFEM et le BAC',
    action: 'S’entraîner',
    href: '/exams',
    Icon: Trophy,
    teinte: 'sun',
  },
  {
    titre: 'Mon Parcours',
    texte: 'Suivre ma progression et obtenir des badges',
    action: 'Voir mon parcours',
    href: '/espace',
    Icon: TrendingUp,
    teinte: 'ok',
  },
];

const MON_ESPACE = [
  { label: 'Tableau de bord', href: '/espace', Icon: LayoutDashboard },
  { label: 'Mes activités', href: '/espace#activites', Icon: Activity },
  { label: 'Mes badges', href: '/espace#badges', Icon: Award },
  { label: 'Mes certificats', href: '/espace#certificats', Icon: Medal },
  { label: 'Paramètres', href: '/espace#parametres', Icon: Settings },
  { label: 'Aide & Support', href: '/aide', Icon: LifeBuoy },
];

export default function Accueil() {
  const [cycle, setCycle] = useState('college');

  return (
    <div className="acc">
      {/* ===== EN-TÊTE ===== */}
      <section className="acc-hero" aria-labelledby="acc-titre">
        <div className="acc-hero-in">
          <div className="acc-hero-texte">
            <h1 id="acc-titre">Le premier laboratoire virtuel de sciences au Sénégal</h1>
            <p className="acc-hero-sous">Simulations • Expériences • Apprentissage interactif</p>
            <Link href="/bibliotheque" className="acc-cta">
              Commencer maintenant <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="acc-hero-visuel">
            <DrapeauSenegal className="acc-drapeau" />
            <div className="acc-photo">
              <Image
                src="/images/accueil/eleves-labo.webp"
                alt="Des élèves en tenue traditionnelle manipulent des modèles d’atomes et de molécules en hologramme dans une salle de classe."
                width={720}
                height={720}
                priority
                sizes="(min-width: 1180px) 420px, (min-width: 640px) 60vw, 92vw"
              />
            </div>
            <Globe className="acc-globe" />
            <Molecule className="acc-molecule" />
          </div>

          <p className="acc-devise" aria-label="Apprendre autrement, construire demain">
            <span>Apprendre autrement,</span>
            <span>Construire demain</span>
          </p>
        </div>
      </section>

      <div className="acc-corps">
        {/* ===== MON ESPACE (colonne de gauche sur ordinateur) ===== */}
        <aside className="acc-espace" aria-label="Mon espace">
          <ul>
            {MON_ESPACE.map(({ label, href, Icon }, i) => (
              <li key={href}>
                <Link href={href} className={`acc-espace-lien ${i === 0 ? 'acc-espace-lien-1' : ''}`}>
                  <Icon size={20} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/aide#hors-ligne" className="acc-horsligne">
            <WifiOff size={20} aria-hidden="true" />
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
                <p>Cours, exercices, TP et ressources pédagogiques selon le programme sénégalais</p>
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
                    <span className="acc-carte-ico" aria-hidden="true">
                      <CodeXml size={26} />
                    </span>
                    <div>
                      <h3>Programmation Python</h3>
                      <p>Coder • Analyser • Innover</p>
                    </div>
                  </div>
                  <div className="acc-carte-corps">
                    <pre className="acc-code" aria-label="Exemple de code SymPy">
                      <code>
                        <span className="k">from</span> sympy <span className="k">import</span> *{'\n'}x = symbols(
                        <span className="s">&apos;x&apos;</span>){'\n'}
                        solve(x**2 - 1, x)
                      </code>
                    </pre>
                    <ul className="acc-points">
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Module SymPy
                      </li>
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Exemples de code commentés
                      </li>
                      <li>
                        <CircleCheck size={16} aria-hidden="true" /> Projets pratiques
                      </li>
                    </ul>
                    <Link href="/programming" className="acc-bouton acc-bouton-plein acc-bouton-sm">
                      Ouvrir Python & SymPy <ChevronRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>

                {/* IA & Sciences : rien n'existe encore */}
                <article className="acc-carte acc-carte-ia">
                  <div className="acc-carte-tete">
                    <span className="acc-carte-ico" aria-hidden="true">
                      <Brain size={26} />
                    </span>
                    <div>
                      <h3>IA & Sciences</h3>
                      <p>Explorer l’IA pour la science</p>
                    </div>
                  </div>
                  <div className="acc-carte-corps acc-ia-corps">
                    <span className="pill warn">En préparation</span>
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
                    <Bot size={64} className="acc-robot" aria-hidden="true" />
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>

        {/* ===== RACCOURCIS ===== */}
        <section className="acc-raccourcis" aria-label="Raccourcis">
          {RACCOURCIS.map(({ titre, texte, action, href, Icon, teinte, bientot }) => (
            <article key={titre} className="acc-raccourci">
              <span className={`acc-raccourci-ico ${teinte}`} aria-hidden="true">
                <Icon size={30} />
              </span>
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
              <Star size={30} fill="currentColor" aria-hidden="true" />
              <span>Une plateforme complète pour réussir en sciences !</span>
            </p>
            <ol>
              <li>
                <GraduationCap size={26} aria-hidden="true" /> Apprendre à son rythme
              </li>
              <li>
                <FlaskConical size={26} aria-hidden="true" /> Expérimenter virtuellement
              </li>
              <li>
                <Brain size={26} aria-hidden="true" /> Comprendre profondément
              </li>
              <li>
                <Medal size={26} aria-hidden="true" /> Réussir ses examens et ses projets
              </li>
            </ol>
          </div>
          <div className="acc-bandeau-carte">
            <p>
              <b>SymLab</b>
              <span>L’avenir des sciences au Sénégal</span>
            </p>
            <DrapeauSenegal className="acc-bandeau-drapeau" />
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
  const { id, nom, devise, Icon, Illustration, college, points } = matiere;
  const classes = CLASSES[cycle].filter((k) => !k.matieres || k.matieres.includes(id));
  return (
    <article className={`acc-carte acc-carte-${id}`}>
      <div className="acc-carte-tete">
        <span className="acc-carte-ico" aria-hidden="true">
          <Icon size={26} />
        </span>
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
          <Illustration className="acc-illus" />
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
