'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CollegeModule from '@/components/college/CollegeModule';
import Footer from '@/components/Footer';
import { FlaskConical, BookOpen, GraduationCap, Atom, Code, ChevronRight, ArrowRight, ClipboardCheck, Users } from 'lucide-react';
import './accueil.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 90, damping: 16 }
  }
};

// Niveaux du collège (la physique-chimie commence en 4e)
const COLLEGE_LEVELS = [
  { id: '6e', label: '6e', matieres: 'Maths · SVT' },
  { id: '5e', label: '5e', matieres: 'Maths · SVT' },
  { id: '4e', label: '4e', matieres: 'Maths · Physique-Chimie · SVT' },
  { id: '3e', label: '3e', exam: 'BFEM', matieres: 'Maths · Physique-Chimie · SVT' },
];

// Données des niveaux du lycée
const LYCEE_LEVELS = [
  {
    id: 'seconde',
    label: 'Seconde S',
    matieres: 'Maths · Physique · Chimie · SVT',
    desc: 'Programme scientifique officiel : Mathématiques, Physique, Chimie, SVT.',
    subjects: [
      { name: 'Mathématiques', id: 'math-2s', icon: '📐', color: 'ma' },
      { name: 'Physique', id: 'phys-2s', icon: '⚛️', color: 'pc' },
      { name: 'Chimie', id: 'chimie-2s', icon: '🧪', color: 'pc' },
      { name: 'SVT', id: 'svt-2s', icon: '🌿', color: 'svt' },
    ]
  },
  {
    id: 'premiere',
    label: 'Première S',
    matieres: 'Maths · Physique · Chimie · SVT',
    desc: 'Programme scientifique officiel : Mathématiques, Physique, Chimie, SVT.',
    subjects: [
      { name: 'Mathématiques', id: 'math-1s', icon: '📐', color: 'ma' },
      { name: 'Physique', id: 'phys-1s', icon: '⚛️', color: 'pc' },
      { name: 'Chimie', id: 'chimie-1s', icon: '🧪', color: 'pc' },
      { name: 'SVT', id: 'svt-1s', icon: '🌿', color: 'svt' },
    ]
  },
  {
    id: 'terminale',
    label: 'Terminale S',
    exam: 'BAC',
    matieres: 'Maths · Physique · Chimie · SVT',
    desc: 'Préparation intensive au BAC : Mathématiques, Physique, Chimie, SVT.',
    subjects: [
      { name: 'Mathématiques', id: 'math-ts', icon: '📐', color: 'ma' },
      { name: 'Physique', id: 'phys-ts', icon: '⚛️', color: 'pc' },
      { name: 'Chimie', id: 'chimie-ts', icon: '🧪', color: 'pc' },
      { name: 'SVT', id: 'svt-ts', icon: '🌿', color: 'svt' },
    ]
  }
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('home'); // 'home' | 'college' | 'lycee'
  const [collegeClass, setCollegeClass] = useState('6e');
  const [collegeTab, setCollegeTab] = useState('home');
  const [lyceeLevel, setLyceeLevel] = useState('seconde');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);
  useEffect(() => {
    const handleGoHome = () => {
      setCollegeTab('home');
      setActiveSection('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('symlab-go-home', handleGoHome);
    return () => window.removeEventListener('symlab-go-home', handleGoHome);
  }, []);


  // =================== VUE COLLÈGE (DÉLÉGATION AU MODULE) ===================
  if (activeSection === 'college') {
    return (
      <div className="min-h-screen pt-16 sm:pt-18" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
        <CollegeModule
          initialClass={collegeClass}
          initialTab={collegeTab}
          onClassChange={setCollegeClass}
          onBack={() => { setCollegeTab('home'); setActiveSection('home'); }}
        />
      </div>
    );
  }

  // =================== VUE LYCÉE ===================
  if (activeSection === 'lycee') {
    const currentLevel = LYCEE_LEVELS.find(l => l.id === lyceeLevel);

    return (
      <div className="min-h-screen pt-16 sm:pt-18" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
        {/* Barre de navigation interne du lycée */}
        <div className="border-b bg-[var(--surface)] sticky top-16 sm:top-18 z-30" style={{ borderColor: 'var(--line)' }}>
          <div className="max-w-5xl mx-auto px-4 flex items-center gap-4 py-2">
            <button
              type="button"
              onClick={() => setActiveSection('home')}
              className="flex items-center gap-1 text-sm font-bold hover:underline"
              style={{ color: 'var(--lab)' }}
            >
              ← Accueil
            </button>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Lycée</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
          {/* En-tête */}
          <div className="space-y-3">
            <div className="space-y-1">
              <p className="eyebrow">Programme officiel du Sénégal</p>
              <h1 className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)', color: 'var(--ink)' }}>
                Lycée scientifique
              </h1>
            </div>

            {/* Sélecteur de niveau */}
            <div className="seg" role="group" aria-label="Niveau">
              {LYCEE_LEVELS.map(l => (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={l.id === lyceeLevel}
                  onClick={() => setLyceeLevel(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Partie 1 : cours, exercices et évaluations */}
          <section className="space-y-3" aria-labelledby="lycee-partie-1">
            <div className="flex items-center gap-3">
              <span className="etape-num" aria-hidden="true">1</span>
              <div>
                <h2 id="lycee-partie-1" className="text-lg sm:text-xl font-bold" style={{ fontFamily: 'var(--display)' }}>
                  Cours, exercices et évaluations
                </h2>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>{currentLevel?.label} · {currentLevel?.desc}</p>
              </div>
            </div>

            <div className="list-sym">
              {currentLevel?.subjects.map((subj) => (
                <Link
                  key={subj.id}
                  href={`/courses?course=${subj.id}`}
                  className="row-sym hover:bg-[var(--surface-2)] transition-colors"
                >
                  <span className={`row-ico ${subj.color}`}>
                    <span className="text-lg">{subj.icon}</span>
                  </span>
                  <div>
                    <div className="row-title">{subj.name}</div>
                    <div className="row-meta">
                      <span>Chapitres du programme · Exercices corrigés</span>
                    </div>
                  </div>
                  <ChevronRight size={18} style={{ color: 'var(--muted)' }} />
                </Link>
              ))}
              <Link href="/exams" className="row-sym hover:bg-[var(--surface-2)] transition-colors">
                <span className="row-ico ma">
                  <ClipboardCheck size={18} />
                </span>
                <div>
                  <div className="row-title">Évaluations</div>
                  <div className="row-meta">
                    <span>Sujets blancs pour préparer le BAC</span>
                  </div>
                </div>
                <ChevronRight size={18} style={{ color: 'var(--muted)' }} />
              </Link>
            </div>
          </section>

          {/* Partie 2 : simulations 3D */}
          <section className="space-y-3" aria-labelledby="lycee-partie-2">
            <div className="flex items-center gap-3">
              <span className="etape-num" aria-hidden="true">2</span>
              <div>
                <h2 id="lycee-partie-2" className="text-lg sm:text-xl font-bold" style={{ fontFamily: 'var(--display)' }}>
                  Simulations 3D
                </h2>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>Pour voir et manipuler ce que dit le cours.</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <EspaceEleve href="/simulations?level=lycee" />
              <EspaceEnseignant />
            </div>
          </section>

          {/* Aussi au lycée */}
          <div className="p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
            <div className="min-w-0">
              <h3 className="font-bold" style={{ fontFamily: 'var(--display)' }}>Programmation Python</h3>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>Algorithmique et Python scientifique, en complément des maths et de la physique.</p>
            </div>
            <Link href="/programming" className="btn-sym btn-sym-ghost">
              <Code size={16} /> Ouvrir
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =================== VUE ACCUEIL PRINCIPALE ===================
  const ouvrirCollege = (cls, tab = 'home') => {
    setCollegeClass(cls);
    setCollegeTab(tab);
    setActiveSection('college');
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
      {/* EN-TÊTE */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--line)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[100px]" style={{ background: 'var(--lab)' }} />
          <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full opacity-15 blur-[80px]" style={{ background: 'var(--sun)' }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="eyebrow">Plateforme STEM · Sénégal</p>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight"
              style={{ fontFamily: 'var(--display)', color: 'var(--ink)' }}
            >
              Le Labo Scientifique
              <br />
              <span style={{ color: 'var(--lab)' }}>du Collège au Lycée</span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg" style={{ color: 'var(--muted)' }}>
              Dans chaque niveau et chaque matière : des cours, des exercices et des évaluations conformes au programme du Sénégal, puis des simulations 3D pour manipuler, observer et mesurer.
            </p>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => ouvrirCollege(collegeClass)}
                className="btn-sym btn-sym-primary text-lg px-8 py-3"
              >
                <GraduationCap size={20} /> Collège (6e – 3e)
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('lycee')}
                className="btn-sym btn-sym-ghost text-lg px-8 py-3"
              >
                <Atom size={20} /> Lycée (2nde – Tle)
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DANS CHAQUE NIVEAU : 1. APPRENDRE, 2. EXPÉRIMENTER */}
      <motion.section
        className="max-w-5xl mx-auto px-4 sm:px-6 py-14"
        aria-labelledby="titre-parcours"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div variants={itemVariants} className="space-y-2 mb-8">
          <p className="eyebrow">Dans chaque niveau, quelle que soit la matière</p>
          <h2 id="titre-parcours" className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)' }}>
            Apprendre, puis expérimenter
          </h2>
        </motion.div>

        <ol className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          {/* Partie 1 */}
          <motion.li variants={itemVariants} className="partie">
            <div className="flex items-center gap-3">
              <span className="etape-num" aria-hidden="true">1</span>
              <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--display)' }}>Cours, exercices et évaluations</h3>
            </div>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Les chapitres du programme officiel, des exercices corrigés et des évaluations pour vérifier ce que tu as compris.
            </p>
            <ul className="flex flex-wrap gap-1.5" aria-label="Matières">
              <li className="tag ma">Mathématiques</li>
              <li className="tag pc">Physique-Chimie</li>
              <li className="tag svt">SVT</li>
            </ul>
            <div className="flex flex-wrap gap-2 mt-auto pt-1">
              <Link href="/courses" className="btn-sym btn-sym-ghost btn-sym-sm">
                <BookOpen size={14} /> Les cours
              </Link>
              <Link href="/exams" className="btn-sym btn-sym-ghost btn-sym-sm">
                <ClipboardCheck size={14} /> Sujets blancs BFEM et BAC
              </Link>
            </div>
          </motion.li>

          {/* Partie 2 */}
          <motion.li variants={itemVariants} className="partie">
            <div className="flex items-center gap-3">
              <span className="etape-num" aria-hidden="true">2</span>
              <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--display)' }}>Simulations 3D</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <EspaceEleve href="/simulations" />
              <EspaceEnseignant onVoirMaquette={() => ouvrirCollege('6e', 'prof')} />
            </div>
          </motion.li>
        </ol>
      </motion.section>

      {/* CHOISIR SON NIVEAU */}
      <motion.section
        className="border-t py-14"
        style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
        aria-labelledby="titre-niveaux"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="eyebrow">Choisis ton niveau</p>
            <h2 id="titre-niveaux" className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)' }}>
              De la 6e à la Terminale
            </h2>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Collège</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {COLLEGE_LEVELS.map(niveau => (
                <CarteNiveau
                  key={niveau.id}
                  niveau={niveau}
                  onCours={() => ouvrirCollege(niveau.id)}
                  simulationsHref="/simulations?level=college"
                />
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Lycée</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {LYCEE_LEVELS.map(niveau => (
                <CarteNiveau
                  key={niveau.id}
                  niveau={niveau}
                  onCours={() => { setLyceeLevel(niveau.id); setActiveSection('lycee'); }}
                  simulationsHref="/simulations?level=lycee"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* AUSSI SUR SYMLAB */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
          <div className="min-w-0">
            <p className="eyebrow">Aussi sur SymLab</p>
            <h2 className="font-bold text-lg" style={{ fontFamily: 'var(--display)' }}>Programmation Python</h2>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Algorithmique et Python scientifique, en complément des maths et de la physique.</p>
          </div>
          <Link href="/programming" className="btn-sym btn-sym-ghost">
            <Code size={16} /> Ouvrir
          </Link>
        </div>
      </section>

      {/* Pied de page uniquement sur l'accueil principal */}
      <Footer />
    </div>
  );
}

// =================== BLOCS RÉUTILISÉS ===================

// Le laboratoire de l'élève : manipuler en SVT et physique-chimie, visualiser en maths.
function EspaceEleve({ href }) {
  return (
    <div className="espace">
      <span className="espace-ico" style={{ background: 'var(--lab-soft)', color: 'var(--lab)' }}>
        <FlaskConical size={20} />
      </span>
      <h4 className="font-bold" style={{ fontFamily: 'var(--display)' }}>Le laboratoire de l&apos;élève</h4>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        Manipuler, observer, mesurer et expérimenter en SVT et en physique-chimie. En maths, des visualisations qui accompagnent le cours.
      </p>
      <Link href={href} className="btn-sym btn-sym-primary btn-sym-sm mt-auto justify-self-start">
        Ouvrir le labo <ArrowRight size={14} />
      </Link>
    </div>
  );
}

// L'espace enseignant : pas encore de comptes ; on montre la maquette du collège si elle est proposée.
function EspaceEnseignant({ onVoirMaquette }) {
  return (
    <div className="espace">
      <div className="flex items-start justify-between gap-2">
        <span className="espace-ico" style={{ background: 'var(--sun-soft)', color: 'var(--sun-ink)' }}>
          <Users size={20} />
        </span>
        <span className="pill warn">En préparation</span>
      </div>
      <h4 className="font-bold" style={{ fontFamily: 'var(--display)' }}>L&apos;espace enseignant</h4>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        Gestion des classes, préparation des TP, distribution des travaux et suivi des élèves.
      </p>
      {onVoirMaquette && (
        <button type="button" onClick={onVoirMaquette} className="btn-sym btn-sym-ghost btn-sym-sm mt-auto justify-self-start">
          Voir la maquette
        </button>
      )}
    </div>
  );
}

// Carte d'un niveau : la même structure pour chaque classe (1. cours, 2. simulations 3D).
function CarteNiveau({ niveau, onCours, simulationsHref }) {
  return (
    <div className="card-sym niveau">
      <div className="niveau-tete">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-black text-xl" style={{ fontFamily: 'var(--display)' }}>{niveau.label}</h4>
          {niveau.exam && <span className="tag neutral">{niveau.exam}</span>}
        </div>
        <p className="text-xs" style={{ color: 'var(--muted)' }}>{niveau.matieres}</p>
      </div>
      <div className="niveau-liens">
        <button type="button" onClick={onCours} className="niveau-lien">
          <span><span className="niveau-n" aria-hidden="true">1</span> Cours et exercices</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
        <Link href={simulationsHref} className="niveau-lien">
          <span><span className="niveau-n" aria-hidden="true">2</span> Simulations 3D</span>
          <ChevronRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
