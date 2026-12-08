'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import CollegeModule from '@/components/college/CollegeModule';
import Footer from '@/components/Footer';
import { FlaskConical, BookOpen, GraduationCap, Atom, Code, ChevronRight, Zap, Clock, Star, ArrowRight, TestTubes } from 'lucide-react';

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

// Données des niveaux du lycée
const LYCEE_LEVELS = [
  {
    id: 'seconde',
    label: 'Seconde S',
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
  const [lyceeLevel, setLyceeLevel] = useState('seconde');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);
  useEffect(() => {
    const handleGoHome = () => {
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
          onClassChange={setCollegeClass}
          onBack={() => setActiveSection('home')}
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

        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
          {/* En-tête */}
          <div className="space-y-1">
            <p className="eyebrow">Programme scolaire sénégalais</p>
            <h1 className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)', color: 'var(--ink)' }}>
              Lycée Scientifique (Seconde → Terminale)
            </h1>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Cours interactifs, simulations 3D et exercices corrigés pour la préparation au BAC.
            </p>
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

          {/* Description du niveau */}
          <p className="text-sm" style={{ color: 'var(--muted)' }}>{currentLevel?.desc}</p>

          {/* Matières du niveau */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--display)' }}>
              Matières de {currentLevel?.label}
            </h2>

            <div className="list-sym">
              {currentLevel?.subjects.map((subj, idx) => (
                <Link
                  key={idx}
                  href={`/courses?course=${subj.id}`}
                  className="row-sym hover:bg-[var(--surface-2)] transition-colors"
                >
                  <span className={`row-ico ${subj.color}`}>
                    <span className="text-lg">{subj.icon}</span>
                  </span>
                  <div>
                    <div className="row-title">{subj.name}</div>
                    <div className="row-meta">
                      <span>Cours interactif complet · Chapitres et exercices</span>
                    </div>
                  </div>
                  <ChevronRight size={18} style={{ color: 'var(--muted)' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Labo d'investigation */}
          <div className="p-4 rounded-xl border" style={{ background: 'var(--sun-soft)', borderColor: 'var(--line)' }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="pill new">Nouveau</span>
                <h3 className="font-bold mt-2" style={{ fontFamily: 'var(--display)' }}>Labo d&apos;investigation</h3>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>
                  Pendule, loi d&apos;Ohm, ressort, réflexes : formule ton hypothèse, fais tes mesures, trace la droite modèle et rédige ton compte rendu.
                </p>
              </div>
              <Link href="/labo?cycle=lycee" className="btn-sym btn-sym-primary">
                <TestTubes size={16} /> Expérimenter
              </Link>
            </div>
          </div>

          {/* Lien vers les simulations */}
          <div className="p-4 rounded-xl border" style={{ background: 'var(--lab-soft)', borderColor: 'var(--line)' }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold" style={{ fontFamily: 'var(--display)' }}>Simulations 3D interactives</h3>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>
                  Laboratoires virtuels de physique, chimie et SVT pour le lycée.
                </p>
              </div>
              <Link
                href="/simulations?level=lycee"
                className="btn-sym btn-sym-primary"
              >
                <FlaskConical size={16} /> Ouvrir le labo 3D
              </Link>
            </div>
          </div>

          {/* Section Programmation Python (intégrée au lycée) */}
          <div className="p-4 rounded-xl border" style={{ background: 'var(--prog-soft)', borderColor: 'var(--line)' }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="tag prog">Nouveau</span>
                <h3 className="font-bold mt-2" style={{ fontFamily: 'var(--display)' }}>
                  Programmation Python & Algorithmique
                </h3>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>
                  50+ leçons interactives · Python scientifique · SymPy · Projets guidés
                </p>
              </div>
              <Link
                href="/programming"
                className="btn-sym btn-sym-primary"
                style={{ background: 'var(--prog)', color: 'white' }}
              >
                <Code size={16} /> Python Lab
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =================== VUE ACCUEIL PRINCIPALE ===================
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--line)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[100px]" style={{ background: 'var(--lab)' }} />
          <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full opacity-15 blur-[80px]" style={{ background: 'var(--sun)' }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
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
              Ici, on ne fait pas qu&apos;apprendre les sciences : on les pratique. Investigations où tu fais tes propres mesures, TP virtuels sur paillasse, cours interactifs, simulations 3D et quiz — conformes au programme officiel sénégalais, du BFEM au BAC.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => setActiveSection('college')}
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
              <Link href="/labo" className="btn-sym btn-sym-sun text-lg px-8 py-3">
                <TestTubes size={20} /> Faire une expérience
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LABO D'INVESTIGATION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12">
        <div className="mission">
          <div className="mission-art">
            <TestTubes />
          </div>
          <p className="eyebrow">Nouveau · Labo d&apos;investigation</p>
          <h2>Ne te contente pas d&apos;apprendre les sciences : fais-en.</h2>
          <p className="mission-text">
            Choisis une énigme, écris ton hypothèse, mesure sur une paillasse virtuelle réaliste ou avec le matériel de la maison
            (une ficelle, un ressort, des fleurs de bissap, ton propre cœur), trace ton graphique et conclus à partir de tes propres résultats.
          </p>
          <div className="mission-meta">
            <span>Collège et lycée</span>
            <span>Virtuel ou pour de vrai</span>
            <span>Sans compte, même hors connexion</span>
          </div>
          <div className="mission-actions">
            <Link href="/labo" className="btn-sym btn-sym-sun">
              Commencer une investigation
            </Link>
            <Link href="/labo/libre" className="btn-sym btn-sym-onink">
              Inventer mon expérience
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION COLLÈGE */}
      <motion.section
        className="max-w-5xl mx-auto px-4 sm:px-6 py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div variants={itemVariants} className="space-y-2 mb-8">
          <p className="eyebrow">Focus principal</p>
          <h2 className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)' }}>
            Collège · De la 6ème à la 3ème
          </h2>
          <p style={{ color: 'var(--muted)' }}>
            6 TP virtuels complets avec paillasse interactive, 60+ simulations 3D, quiz et progression par XP.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: '6ème', desc: 'Nombres décimaux, géométrie, cellule, germination', cls: '6e' },
            { label: '5ème', desc: 'Fractions, circulation, volcans', cls: '5e' },
            { label: '4ème', desc: 'Pythagore, densité, atomes', cls: '4e' },
            { label: '3ème (BFEM)', desc: 'Lentilles, pH, Thalès', cls: '3e' },
          ].map(item => (
            <button
              key={item.cls}
              type="button"
              onClick={() => { setCollegeClass(item.cls); setActiveSection('college'); }}
              className="card-sym text-left group"
            >
              <h3 className="font-bold text-lg" style={{ fontFamily: 'var(--display)' }}>{item.label}</h3>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>{item.desc}</p>
              <span className="text-xs font-bold mt-auto pt-2 flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: 'var(--lab)' }}>
                Explorer <ArrowRight size={12} />
              </span>
            </button>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-6 text-sm font-bold" style={{ color: 'var(--muted)' }}>
          <span className="flex items-center gap-2"><FlaskConical size={16} style={{ color: 'var(--lab)' }} /> 6 TP virtuels guidés</span>
          <span className="flex items-center gap-2"><Star size={16} style={{ color: 'var(--sun)' }} /> Badges & système XP</span>
          <span className="flex items-center gap-2"><Clock size={16} /> Fonctionne hors-ligne</span>
        </motion.div>
      </motion.section>

      {/* SECTION LYCÉE */}
      <motion.section
        className="border-t py-16"
        style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div variants={itemVariants} className="space-y-2 mb-8">
            <p className="eyebrow">Préparation au BAC</p>
            <h2 className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)' }}>
              Lycée · De la Seconde à la Terminale
            </h2>
            <p style={{ color: 'var(--muted)' }}>
              Cours complets interactifs, simulations 3D avancées, programmation Python scientifique.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {LYCEE_LEVELS.map(level => (
              <button
                key={level.id}
                type="button"
                onClick={() => { setLyceeLevel(level.id); setActiveSection('lycee'); }}
                className="card-sym text-left group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg" style={{ fontFamily: 'var(--display)' }}>{level.label}</h3>
                  <Atom size={20} style={{ color: 'var(--lab)' }} />
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{level.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="tag ma">Mathématiques</span>
                  <span className="tag pc">Physique</span>
                  <span className="tag pc">Chimie</span>
                  <span className="tag svt">SVT</span>
                </div>
                <span className="text-xs font-bold mt-auto pt-2 flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: 'var(--lab)' }}>
                  Accéder <ArrowRight size={12} />
                </span>
              </button>
            ))}
          </motion.div>

          {/* Programmation au lycée */}
          <motion.div
            variants={itemVariants}
            className="p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
            style={{ background: 'var(--prog-soft)', borderColor: 'var(--line)' }}
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'var(--prog)', color: 'white' }}>💻</span>
              <div>
                <h3 className="font-bold" style={{ fontFamily: 'var(--display)' }}>Programmation Python & IA</h3>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>50+ leçons · Python scientifique · SymPy · Machine Learning · Projets data</p>
              </div>
            </div>
            <Link href="/programming" className="btn-sym btn-sym-primary" style={{ background: 'var(--prog)', color: 'white' }}>
              <Code size={16} /> Ouvrir Python Lab
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION SIMULATIONS */}
      <motion.section
        className="max-w-5xl mx-auto px-4 sm:px-6 py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div variants={itemVariants} className="space-y-2 mb-8">
          <p className="eyebrow">Laboratoire 3D</p>
          <h2 className="text-2xl sm:text-3xl font-black" style={{ fontFamily: 'var(--display)' }}>
            100+ Simulations Interactives
          </h2>
          <p style={{ color: 'var(--muted)' }}>
            Physique, Chimie, SVT et Mathématiques — de la 6ème à la Terminale.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/simulations?level=college"
            className="card-sym group p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--svt-soft)', color: 'var(--svt)' }}>
                <FlaskConical size={20} />
              </span>
              <div>
                <h3 className="font-bold" style={{ fontFamily: 'var(--display)' }}>Simulations Collège</h3>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>6ème → 3ème · SVT, PC, Maths</p>
              </div>
            </div>
            <span className="text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: 'var(--lab)' }}>
              Explorer les simulations <ArrowRight size={14} />
            </span>
          </Link>

          <Link
            href="/simulations?level=lycee"
            className="card-sym group p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--pc-soft)', color: 'var(--pc)' }}>
                <Atom size={20} />
              </span>
              <div>
                <h3 className="font-bold" style={{ fontFamily: 'var(--display)' }}>Simulations Lycée</h3>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>2nde → Terminale · Physique, Chimie, SVT</p>
              </div>
            </div>
            <span className="text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: 'var(--lab)' }}>
              Explorer les simulations <ArrowRight size={14} />
            </span>
          </Link>
        </motion.div>
      </motion.section>

      {/* Pied de page uniquement sur l'accueil principal */}
      <Footer />
    </div>
  );
}
