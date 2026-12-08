'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CLASSES_COLLEGE,
  SUBJ_INFO,
  LEVELS_XP,
  BADGES_LIST,
  CATALOG_COLLEGE,
  FULL_ORDER_COLLEGE,
  FULL_BY_CLASS,
  CHAPTERS_DATA,
  getSubjectsForClass,
} from './collegeData';
import {
  COLLEGE_COURSES_BY_CLASS,
  TP_CHAPTER_MAP,
  getTpIdForChapter,
  groupChaptersByPart,
} from './collegeCourses';
import CollegeCourseReader from './CollegeCourseReader';
import CollegeSimViewer from './CollegeSimViewer';
import CollegeGuidedTP from './CollegeGuidedTP';

import {
  Home,
  BookOpen,
  FlaskConical,
  Award,
  Users,
  Clock,
  Zap,
  Check,
  Star,
  ChevronLeft,
  ChevronRight,
  Copy,
  RotateCcw,
  Wifi,
  Sparkles,
  Play,
  TestTubes,
} from 'lucide-react';

const STORAGE_KEY = 'symlab-college-v1';

export default function CollegeModule({ initialClass = '6e', initialTab = 'home', initialChap = null, onClassChange, onBack }) {
  // Masquer la navigation mobile globale quand la navigation collège est active
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.classList.add('has-college-nav');
      return () => {
        document.body.classList.remove('has-college-nav');
      };
    }
  }, []);

  const normalizedInitialTab = initialTab === 'parcours' || initialTab === 'labo' ? 'cours' : initialTab;
  const [activeClass, setActiveClass] = useState(initialClass);
  const [activeTab, setActiveTab] = useState(normalizedInitialTab);
  const [activeChap, setActiveChap] = useState(initialChap);
  const [activeCourseChap, setActiveCourseChap] = useState(null); // { subj, chapterId }
  const [courseInitialSection, setCourseInitialSection] = useState(null); // null | 'tp-guide' | 'sim-3d'
  const [activeSim, setActiveSim] = useState(null); // { slug, title }
  const [chapStep, setChapStep] = useState('cours'); // 'cours' | 'tp' | 'quiz'
  const [fromTab, setFromTab] = useState('home');
  const [selectedSubj, setSelectedSubj] = useState('ma');

  // État élève
  const [userData, setUserData] = useState(() => {
    if (typeof window === 'undefined') return { name: '', xp: 0, ch: {}, badges: [], explored: [], coursesDone: {} };
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      return { name: '', xp: 0, ch: {}, badges: [], explored: [], coursesDone: {}, ...parsed };
    } catch {
      return { name: '', xp: 0, ch: {}, badges: [], explored: [], coursesDone: {} };
    }
  });

  const [toastMsg, setToastMsg] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Espace enseignant
  const [profClass, setProfClass] = useState(initialClass);
  const [profSort, setProfSort] = useState('aide');

  // Synchronisation localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      } catch {}
    }
  }, [userData]);

  // Toast auto-hide
  useEffect(() => {
    if (toastMsg) {
      const timer = setTimeout(() => setToastMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMsg]);

  const showToast = (text, type = 'normal') => {
    setToastMsg({ text, type });
  };

  const addXP = (amount, reason) => {
    setUserData(prev => {
      const prevLv = getLevel(prev.xp).n;
      const newXP = prev.xp + amount;
      const nextLv = getLevel(newXP);
      if (nextLv.n > prevLv) {
        showToast(`🎉 Niveau ${nextLv.n} atteint : ${nextLv.name} !`, 'sun');
      } else {
        showToast(`+${amount} XP · ${reason}`);
      }
      return { ...prev, xp: newXP };
    });
  };

  const unlockBadge = (badgeId) => {
    setUserData(prev => {
      if (prev.badges.includes(badgeId)) return prev;
      const badge = BADGES_LIST.find(b => b.id === badgeId);
      if (badge) showToast(`🏅 Badge débloqué : ${badge.name} !`, 'sun');
      return { ...prev, badges: [...prev.badges, badgeId] };
    });
  };

  const getLevel = (xp) => {
    let i = 0;
    while (i + 1 < LEVELS_XP.length && xp >= LEVELS_XP[i + 1][0]) i++;
    const next = LEVELS_XP[i + 1];
    return {
      n: i + 1,
      name: LEVELS_XP[i][1],
      floor: LEVELS_XP[i][0],
      next: next ? next[0] : null,
      nextName: next ? next[1] : null,
    };
  };

  const getChapStatus = (id) => {
    const p = userData.ch[id];
    if (!p) return 'new';
    if (p.tp && p.quiz >= 4) return 'done';
    if (p.cours || p.tp || p.tries) return 'progress';
    return 'new';
  };

  const STATUS_TEXT = {
    new: ['new', 'À découvrir'],
    progress: ['warn', 'En cours'],
    done: ['ok', 'Maîtrisé'],
  };

  const handleOpenChap = (id, step = 'cours') => {
    if (activeTab !== 'chap') setFromTab(activeTab);
    setActiveSim(null);
    setActiveCourseChap(null);
    setCourseInitialSection(null);
    setActiveChap(id);
    setChapStep(step);
    setActiveTab('chap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCourseChap = (subj, chapterId, initialSection = null) => {
    setActiveSim(null);
    setActiveChap(null);
    setSelectedSubj(subj);
    setActiveCourseChap({ subj, chapterId });
    setCourseInitialSection(initialSection);
    setActiveTab('cours');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGuidedTP = (tpId) => {
    const target = TP_CHAPTER_MAP[tpId];
    if (target) {
      setActiveClass(target.classe);
      if (onClassChange) onClassChange(target.classe);
      handleOpenCourseChap(target.subj, target.chapterId, 'tp-guide');
      return;
    }
    handleOpenChap(tpId, 'tp');
  };

  const handleOpenSim = (slug, title) => {
    handleExplore3D(slug);
    setActiveSim({ slug, title });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkCourseChapDone = (chapterId) => {
    if (userData.coursesDone?.[chapterId]) return;
    const prevLv = getLevel(userData.xp).n;
    const newXP = userData.xp + 10;
    const nextLv = getLevel(newXP);
    if (nextLv.n > prevLv) {
      showToast(`🎉 Niveau ${nextLv.n} atteint : ${nextLv.name} !`, 'sun');
    } else {
      showToast('+10 XP · Chapitre validé');
    }
    setUserData(prev => {
      const prevDone = prev.coursesDone || {};
      if (prevDone[chapterId]) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        coursesDone: { ...prevDone, [chapterId]: true },
      };
    });
  };

  const handleClassSelect = (clsId) => {
    const allowed = getSubjectsForClass(clsId);
    setActiveClass(clsId);
    setActiveCourseChap(null);
    setCourseInitialSection(null);
    setActiveSim(null);
    if (!allowed.includes(selectedSubj)) {
      setSelectedSubj(allowed[0]);
    }
    if (onClassChange) onClassChange(clsId);
  };

  const handleExplore3D = (slug) => {
    setUserData(prev => {
      if (prev.explored.includes(slug)) return prev;
      const nextExp = [...prev.explored, slug];
      if (nextExp.length >= 3) unlockBadge('curieux');
      return { ...prev, explored: nextExp };
    });
  };

  // Stepper d'un chapitre
  const handleCoursDone = () => {
    const id = activeChap;
    setUserData(prev => {
      const curr = prev.ch[id] || {};
      if (!curr.cours) {
        addXP(10, 'Cours validé');
        return {
          ...prev,
          ch: { ...prev.ch, [id]: { ...curr, cours: true } },
        };
      }
      return prev;
    });
    setChapStep('tp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTPMissionComplete = (id) => {
    setUserData(prev => {
      const curr = prev.ch[id] || {};
      if (!curr.tp) {
        addXP(50, 'TP virtuel réussi');
        unlockBadge('premier');
        unlockBadge(id);
        return {
          ...prev,
          ch: { ...prev.ch, [id]: { ...curr, tp: true } },
        };
      }
      return prev;
    });
  };

  const handleTPQuizFinish = (id, finalScore) => {
    const prevCh = userData.ch[id] || { quiz: 0, tries: 0, perfect: false };
    const gainXP = Math.max(0, finalScore - (prevCh.quiz || 0)) * 10 + (finalScore === 5 && !prevCh.perfect ? 20 : 0);

    setUserData(prev => ({
      ...prev,
      ch: {
        ...prev.ch,
        [id]: {
          ...prevCh,
          tries: (prevCh.tries || 0) + 1,
          quiz: Math.max(prevCh.quiz || 0, finalScore),
          perfect: prevCh.perfect || finalScore === 5,
        },
      },
    }));

    if (gainXP > 0) addXP(gainXP, `Quiz ${finalScore}/5`);
    if (finalScore === 5) unlockBadge('parfait');
    return gainXP;
  };

  // Données de classe pour l'espace enseignant
  const DEMO_NAMES = [
    'Awa Ndiaye', 'Moussa Diop', 'Fatou Sow', 'Ibrahima Fall', 'Aminata Ba',
    'Cheikh Gueye', 'Mariama Diallo', 'Ousmane Sarr', 'Khady Niang', 'Mamadou Thiam',
    'Ndèye Faye', 'Babacar Mbaye', 'Coumba Kane', 'Pape Sy', 'Seynabou Cissé'
  ];

  const getDemoClassStats = (cid) => {
    const chaps = CATALOG_COLLEGE.filter(x => x.classe === cid);
    const students = DEMO_NAMES.map((name, i) => {
      const done = 2 + (i % 5);
      const quiz = 55 + (i * 7) % 45;
      const last = (i % 7);
      const xp = done * 35 + quiz * 2;
      return { name, done, quiz, last, xp };
    });
    return { chaps, students };
  };

  // Recommandation prochaine mission du collège
  const nextChapId = FULL_BY_CLASS[activeClass]?.find(id => getChapStatus(id) !== 'done') || null;
  const currentLevelInfo = getLevel(userData.xp);

  return (
    <div className="w-full text-[var(--ink)]">
      {/* Toast de notification flottant */}
      {toastMsg && (
        <div className={`toast-sym ${toastMsg.type === 'sun' ? 'sun' : ''}`}>
          <Zap size={18} className="fill-current" />
          <span>{toastMsg.text}</span>
        </div>
      )}

      {/* Barre de navigation supérieure - En-tête compact */}
      <div className="border-b border-[var(--line)] bg-[var(--surface)] sticky top-16 sm:top-18 z-30 shadow-xs backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between gap-2 py-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => { if (onBack) onBack(); else if (typeof window !== 'undefined') window.location.href = '/'; }}
              className="flex items-center gap-1 text-sm font-bold hover:underline"
              style={{ color: 'var(--lab)' }}
            >
              ← Accueil
            </button>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Collège</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Lien Enseignant (accès réservé) */}
            <button
              type="button"
              onClick={() => { setActiveTab('prof'); setActiveChap(null); setActiveCourseChap(null); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                activeTab === 'prof'
                  ? 'bg-[var(--lab-soft)] text-[var(--lab)] border-[var(--lab)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)] border-[var(--line)] hover:border-[var(--lab)]'
              }`}
            >
              <Users size={14} /> Espace Enseignant
            </button>

            {/* XP Badge compact */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold text-xs shrink-0">
              <Zap size={14} className="fill-[var(--sun)] text-[var(--sun)]" />
              <span className="num font-mono">{userData.xp} XP</span>
              <span className="border-l border-current/30 pl-2 opacity-80">Niv. {currentLevelInfo.n}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6 pb-24">
        {/* ============================================================== */}
        {/* 0. LECTEUR SIMULATION 3D INTÉGRÉ (MÊME NAVIGATEUR)             */}
        {/* ============================================================== */}
        {activeSim && (
          <CollegeSimViewer
            simId={activeSim.slug}
            title={activeSim.title}
            showDetails={true}
            backLabel="Retour"
            onClose={() => setActiveSim(null)}
          />
        )}

        {/* ============================================================== */}
        {/* 1. VUE CHAPITRE TP GUIDÉ (SI ACCÈS DIRECT PAR INITIALCHAP)     */}
        {/* ============================================================== */}
        {!activeSim && activeTab === 'chap' && activeChap && (() => {
          const c = CHAPTERS_DATA[activeChap];
          const chData = userData.ch[activeChap] || {};

          return (
            <div className="space-y-6">
              {/* En-tête du chapitre */}
              <div className="space-y-2">
                <button
                  type="button"
                  className="btn-sym btn-sym-ghost btn-sym-sm"
                  onClick={() => { setActiveTab(fromTab === 'parcours' || fromTab === 'labo' ? 'cours' : fromTab); setActiveChap(null); }}
                >
                  <ChevronLeft size={16} /> Retour {fromTab === 'home' ? 'à l’accueil' : 'aux cours'}
                </button>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className={`tag ${c.subj}`}>{SUBJ_INFO[c.subj].label}</span>
                  <span className="tag neutral">{CLASSES_COLLEGE.find(cl => cl.id === c.classe)?.label}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold">{c.title}</h1>
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenSim(c.slug, c.title)}
                    className="inline-flex items-center gap-1.5 font-bold text-[var(--lab)] hover:underline text-sm"
                  >
                    <Play size={14} /> Ouvrir la simulation 3D ici
                  </button>
                </div>
              </div>

              {/* Stepper : 1. Cours -> 2. TP guidé & Quiz */}
              <nav className="stepper-sym" aria-label="Étapes du chapitre">
                <button
                  type="button"
                  className={`step-sym ${chData.cours ? 'done' : ''}`}
                  aria-current={chapStep === 'cours' ? 'step' : undefined}
                  onClick={() => setChapStep('cours')}
                >
                  <span className="n">{chData.cours ? <Check size={14} /> : '1'}</span>
                  <span>Cours</span>
                </button>
                <button
                  type="button"
                  className={`step-sym ${chData.tp && chData.quiz >= 4 ? 'done' : ''}`}
                  aria-current={chapStep !== 'cours' ? 'step' : undefined}
                  onClick={() => setChapStep('tp')}
                >
                  <span className="n">{chData.tp ? <Check size={14} /> : '2'}</span>
                  <span>TP guidé &amp; Quiz ({chData.quiz ? `${chData.quiz}/5` : '0/5'})</span>
                </button>
              </nav>

              {/* Contenu selon l'étape */}
              {chapStep === 'cours' && (
                <article className="space-y-6">
                  <p className="text-lg text-[var(--ink)] leading-relaxed">{c.lead}</p>

                  {/* Formule clé */}
                  <div className="p-4 rounded-xl bg-[var(--surface)] border-2 border-dashed border-[var(--lab)] space-y-1">
                    <span className="eyebrow">L&apos;essentiel à retenir</span>
                    <p className="text-xl font-bold text-[var(--lab-strong)]">{c.formula}</p>
                  </div>

                  {/* Points du cours */}
                  <dl className="grid gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden">
                    {c.cours.map(([title, desc], idx) => (
                      <div key={idx} className="bg-[var(--surface)] p-4 space-y-1">
                        <dt className="font-bold text-[var(--ink)]">{title}</dt>
                        <dd className="text-[var(--muted)] text-sm">{desc}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* Conseil pratique */}
                  <div className="flex gap-3 p-4 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] text-sm leading-relaxed">
                    <Star size={20} className="fill-[var(--sun)] text-[var(--sun)] shrink-0 mt-0.5" />
                    <div><b>À retenir pour les devoirs et le BFEM :</b> {c.retenir}</div>
                  </div>

                  {/* Bouton d'avancement */}
                  <button type="button" className="btn-sym btn-sym-primary" onClick={handleCoursDone}>
                    {chData.cours ? 'Passer au TP guidé' : "J'ai compris · passer au TP (+10 XP)"}
                  </button>
                </article>
              )}

              {chapStep !== 'cours' && (
                <CollegeGuidedTP
                  tpId={activeChap}
                  chData={chData}
                  onMissionComplete={handleTPMissionComplete}
                  onQuizFinish={handleTPQuizFinish}
                />
              )}
            </div>
          );
        })()}

        {/* ============================================================== */}
        {/* 2. VUE ACCUEIL DU COLLÈGE (VUE SIMPLIFIÉE PAR CLASSE)          */}
        {/* ============================================================== */}
        {!activeSim && activeTab === 'home' && !activeChap && (() => {
          const classInfo = CLASSES_COLLEGE.find(c => c.id === activeClass);
          const classSubjects = getSubjectsForClass(activeClass);
          const coursesDoneMap = userData.coursesDone || {};

          return (
            <div className="space-y-6">
              {/* Bannière de bienvenue */}
              <div className="space-y-1.5 pt-2">
                <p className="eyebrow">Collège · Programme officiel du Sénégal</p>
                <h1 className="text-2xl sm:text-3xl font-black">
                  {userData.name ? `Bonjour ${userData.name} !` : 'Bienvenue sur SymLab Collège !'}
                </h1>
                <p className="text-[var(--muted)] text-sm sm:text-base">
                  Cours structurés par chapitres, exercices corrigés, TP virtuels et simulations 3D — à partir de la 6ème.
                </p>
              </div>

              {/* Sélecteur de classe : 6e, 5e, 4e, 3e */}
              <div className="seg" role="group" aria-label="Choisir la classe">
                {CLASSES_COLLEGE.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === activeClass}
                    onClick={() => handleClassSelect(c.id)}
                  >
                    {c.label} {c.exam ? `(${c.exam})` : ''}
                  </button>
                ))}
              </div>

              {/* Parcours 6e : labos 3D en temps réel */}
              {activeClass === '6e' && (
                <Link
                  href="/college/6e"
                  className="flex items-center gap-3 rounded-2xl border border-[var(--lab)] bg-[var(--lab-soft)] p-4 no-underline"
                  data-testid="lien-labos-6e"
                >
                  <span aria-hidden="true" className="grid place-items-center w-12 h-12 rounded-xl bg-[var(--lab)] text-[var(--on-lab)] font-black">3D</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold text-[var(--ink)]">Nouveau : les labos 3D de 6e</span>
                    <span className="block text-xs text-[var(--muted)]">Solides, globe, cellule, photosynthèse : tout change en direct quand tu règles.</span>
                  </span>
                  <span aria-hidden="true" className="font-bold text-[var(--lab)]">→</span>
                </Link>
              )}

              {/* Matières & Cours de la classe (Maths en premier) */}
              <section className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold">
                      Cours de {classInfo?.name} ({classInfo?.label})
                    </h2>
                    <p className="text-xs text-[var(--muted)]">{classInfo?.desc}</p>
                  </div>
                  <button
                    type="button"
                    className="text-xs font-bold text-[var(--lab)] hover:underline shrink-0"
                    onClick={() => {
                      setSelectedSubj(classSubjects[0]);
                      setActiveCourseChap(null);
                      setActiveTab('cours');
                    }}
                  >
                    Ouvrir tout le programme
                  </button>
                </div>

                <div className={`grid grid-cols-1 ${classSubjects.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3`}>
                  {classSubjects.map(subjKey => {
                    const courseData = COLLEGE_COURSES_BY_CLASS[activeClass]?.[subjKey];
                    const chapters = courseData?.chapters || [];
                    const partsCount = groupChaptersByPart(chapters).length;
                    const doneChapters = chapters.filter(ch => coursesDoneMap[ch.id]).length;
                    const simsCount = CATALOG_COLLEGE.filter(x => x.classe === activeClass && x.subj === subjKey).length;
                    const pct = chapters.length ? Math.round((100 * doneChapters) / chapters.length) : 0;

                    return (
                      <button
                        key={subjKey}
                        type="button"
                        className="card-sym text-left group"
                        onClick={() => {
                          setSelectedSubj(subjKey);
                          setActiveCourseChap(null);
                          setActiveTab('cours');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`tag ${subjKey}`}>{SUBJ_INFO[subjKey].label}</span>
                          <span className="text-xs font-mono font-bold text-[var(--muted)]">
                            {doneChapters}/{chapters.length}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-lg group-hover:text-[var(--lab)] transition-colors">
                            {courseData?.title || `${SUBJ_INFO[subjKey].label} ${classInfo?.label}`}
                          </h3>
                          <p className="text-xs text-[var(--muted)] mt-0.5">
                            {chapters.length} chapitres · {partsCount} partie{partsCount > 1 ? 's' : ''}
                            {simsCount > 0 ? ` · ${simsCount} labo 3D` : ''}
                          </p>
                        </div>
                        <div className="bar thin mt-1">
                          <span style={{ '--p': pct }} />
                        </div>
                        <span className="text-xs font-bold text-[var(--lab)] flex items-center gap-1 pt-1">
                          Accéder aux cours <ChevronRight size={14} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Mission / TP du jour */}
              {nextChapId ? (() => {
                const ch = CHAPTERS_DATA[nextChapId];
                const p = userData.ch[nextChapId] || {};
                return (
                  <section className="mission">
                    <div className="mission-art">
                      <FlaskConical />
                    </div>
                    <p className="eyebrow">TP guidé du niveau · {SUBJ_INFO[ch.subj].short} {CLASSES_COLLEGE.find(cl => cl.id === ch.classe)?.label}</p>
                    <h2>{ch.title}</h2>
                    <p className="mission-text">{ch.mission}</p>
                    <div className="mission-meta">
                      <span><Clock size={16} /> {ch.min} minutes</span>
                      <span><Zap size={16} /> Jusqu&apos;à 130 XP</span>
                    </div>
                    <div className="mission-actions">
                      <button
                        type="button"
                        className="btn-sym btn-sym-sun"
                        onClick={() => handleOpenGuidedTP(nextChapId)}
                      >
                        {p.cours || p.tp ? 'Continuer le TP' : 'Démarrer le TP virtuel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenSim(ch.slug, ch.title)}
                        className="btn-sym btn-sym-onink"
                      >
                        <Play size={14} /> Version 3D
                      </button>
                    </div>
                  </section>
                );
              })() : (
                <section className="mission">
                  <p className="eyebrow">Mission accomplie</p>
                  <h2>Tous les TP de ta classe sont validés !</h2>
                  <p className="mission-text">Félicitations ! Tu as complété avec succès les expériences et quiz de ce niveau.</p>
                  <div className="mission-actions">
                    <button type="button" className="btn-sym btn-sym-sun" onClick={() => setActiveTab('cours')}>
                      Continuer les cours
                    </button>
                  </div>
                </section>
              )}

              {/* Labo d'investigation : l'élève fait lui-même l'expérience */}
              <Link
                href={`/labo?niveau=${encodeURIComponent(activeClass)}`}
                className="card-sym"
                style={{ gridTemplateColumns: 'auto minmax(0, 1fr) auto', alignItems: 'center', gap: 14, color: 'var(--ink)', textDecoration: 'none' }}
              >
                <span className="row-ico" style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--sun-soft)', color: 'var(--sun-ink)' }}>
                  <TestTubes size={22} />
                </span>
                <span className="grid gap-0.5">
                  <b style={{ fontFamily: 'var(--display)' }}>Labo d&apos;investigation</b>
                  <span className="text-sm" style={{ color: 'var(--muted)' }}>
                    Pose une question, fais tes propres mesures, trace ton graphique et conclus : sur paillasse virtuelle ou avec le matériel de la maison.
                  </span>
                </span>
                <ChevronRight size={18} style={{ color: 'var(--lab)' }} />
              </Link>

              {/* Progression & Niveau */}
              <section className="level">
                <div className="level-top">
                  <div className="lvl-badge">
                    <FlaskConical />
                    <b className="num">{currentLevelInfo.n}</b>
                  </div>
                  <div>
                    <b className="text-base">Niveau {currentLevelInfo.n} · {currentLevelInfo.name}</b>
                    <p className="text-xs text-[var(--muted)]">
                      {userData.xp} XP {currentLevelInfo.next ? `· encore ${currentLevelInfo.next - userData.xp} XP pour « ${currentLevelInfo.nextName} »` : '· rang maximal !'}
                    </p>
                  </div>
                </div>
                <div className="bar" role="progressbar">
                  <span style={{ '--p': currentLevelInfo.next ? Math.round((100 * (userData.xp - currentLevelInfo.floor)) / (currentLevelInfo.next - currentLevelInfo.floor)) : 100 }} />
                </div>
              </section>

              {/* Information hors ligne */}
              <p className="flex items-center gap-2 text-xs text-[var(--muted)] pt-2">
                <Wifi size={14} className="text-[var(--lab)] shrink-0" />
                <span>Les cours, exercices, TP virtuels et quiz fonctionnent directement sur cet appareil.</span>
              </p>
            </div>
          );
        })()}

        {/* ============================================================== */}
        {/* 3. VUE COURS & LABO UNIFIÉE (CHAPITRES + TP & SIMULATIONS 3D)  */}
        {/* ============================================================== */}
        {!activeSim && activeTab === 'cours' && !activeChap && (() => {
          const classInfo = CLASSES_COLLEGE.find(c => c.id === activeClass);
          const classSubjects = getSubjectsForClass(activeClass);
          const currentSubj = classSubjects.includes(selectedSubj) ? selectedSubj : classSubjects[0];
          const courseData = COLLEGE_COURSES_BY_CLASS[activeClass]?.[currentSubj];
          const chapters = courseData?.chapters || [];
          const partGroups = groupChaptersByPart(chapters);
          const coursesDoneMap = userData.coursesDone || {};
          const labItems = CATALOG_COLLEGE.filter(x => x.classe === activeClass && x.subj === currentSubj);

          // Si un chapitre de cours est ouvert, afficher le lecteur intégré
          if (activeCourseChap && courseData) {
            return (
              <CollegeCourseReader
                course={courseData}
                classLabel={classInfo?.label || activeClass}
                subjKey={currentSubj}
                subjLabel={SUBJ_INFO[currentSubj].label}
                chapterId={activeCourseChap.chapterId}
                completedMap={coursesDoneMap}
                tpProgress={userData.ch}
                initialSection={courseInitialSection}
                onSelectChapter={(chapId) => handleOpenCourseChap(currentSubj, chapId, null)}
                onMarkComplete={handleMarkCourseChapDone}
                onExplore3D={handleExplore3D}
                onTPMissionComplete={handleTPMissionComplete}
                onTPQuizFinish={handleTPQuizFinish}
                onBack={() => {
                  setActiveCourseChap(null);
                  setCourseInitialSection(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            );
          }

          return (
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="eyebrow">Programme scolaire sénégalais</p>
                <h1 className="text-2xl sm:text-3xl font-black">
                  Cours & TP · {classInfo?.name} ({classInfo?.label})
                </h1>
                <p className="text-[var(--muted)] text-sm">
                  Tous tes chapitres, exercices corrigés et simulations 3D réunis par matière, sans changer d&apos;espace.
                </p>
              </div>

              {/* Sélecteur de classe */}
              <div className="seg" role="group" aria-label="Classe">
                {CLASSES_COLLEGE.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === activeClass}
                    onClick={() => handleClassSelect(c.id)}
                  >
                    {c.label} {c.exam ? `(${c.exam})` : ''}
                  </button>
                ))}
              </div>

              {/* Sélecteur de matière aligné sur le niveau */}
              <div className="chips" role="group" aria-label="Matière">
                {classSubjects.map(k => {
                  const subjCourse = COLLEGE_COURSES_BY_CLASS[activeClass]?.[k];
                  const count = subjCourse?.chapters?.length || 0;
                  return (
                    <button
                      key={k}
                      type="button"
                      className="chip"
                      aria-pressed={currentSubj === k}
                      onClick={() => {
                        setSelectedSubj(k);
                        setActiveCourseChap(null);
                      }}
                    >
                      <span className={`dot ${k}`} />
                      {SUBJ_INFO[k].label}
                      {count > 0 && <span className="muted text-xs">({count})</span>}
                    </button>
                  );
                })}
              </div>

              {/* Chapitres du cours organisés par partie */}
              {partGroups.length > 0 && (
                <div className="space-y-5">
                  {partGroups.map((group) => (
                    <section key={group.part} className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                          <span className={`dot ${currentSubj}`} />
                          {group.part}
                        </h2>
                        <span className="text-xs font-bold text-[var(--muted)]">
                          {group.items.filter(({ chapter }) => coursesDoneMap[chapter.id]).length}/{group.items.length}
                        </span>
                      </div>

                      <div className="list-sym">
                        {group.items.map(({ chapter, index }) => {
                          const isDone = !!coursesDoneMap[chapter.id];
                          const exCount = (chapter.exercises || chapter.defis || []).length;
                          const hasTp = !!getTpIdForChapter(chapter.id);

                          return (
                            <div
                              key={chapter.id}
                              onClick={() => handleOpenCourseChap(currentSubj, chapter.id)}
                              className={`row-sym cursor-pointer hover:bg-[var(--surface-2)]/60 transition-colors ${isDone ? 'full' : ''}`}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleOpenCourseChap(currentSubj, chapter.id);
                                }
                              }}
                            >
                              <span className={`row-ico ${currentSubj} font-mono font-bold text-xs`}>
                                {isDone ? <Check size={16} /> : index + 1}
                              </span>

                              <div className="min-w-0">
                                <div className="row-title truncate">
                                  {chapter.title.replace(/^\d+\.\s*/, '')}
                                </div>
                                <div className="row-meta">
                                  {isDone && <span className="pill ok">Maîtrisé</span>}
                                  <span>Leçon</span>
                                  {exCount > 0 && <span>· {exCount} exercice{exCount > 1 ? 's' : ''}</span>}
                                  {chapter.image && <span>· Schéma</span>}
                                  {hasTp && (
                                    <span className="text-[var(--sun-ink)] font-bold">· TP guidé</span>
                                  )}
                                  {chapter.simulation && (
                                    <span className="text-[var(--lab)] font-bold">· Sim 3D</span>
                                  )}
                                </div>
                              </div>

                              <span className="btn-sym btn-sym-ghost btn-sym-sm shrink-0">
                                Ouvrir <ChevronRight size={14} />
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}

              {/* TP virtuels & Simulations 3D de la matière et classe */}
              {labItems.length > 0 && (
                <section className="space-y-3 pt-2">
                  <div className="space-y-0.5">
                    <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                      <FlaskConical size={18} className="text-[var(--lab)]" />
                      TP virtuels & Simulations 3D · {SUBJ_INFO[currentSubj].short} {classInfo?.label}
                    </h2>
                    <p className="text-xs text-[var(--muted)]">
                      Manipulations interactives associées au programme de {SUBJ_INFO[currentSubj].label} en {classInfo?.label}.
                    </p>
                  </div>

                  <div className="list-sym">
                    {labItems.map((item, idx) => {
                      const isFull = !!item.full;
                      const st = isFull ? STATUS_TEXT[getChapStatus(item.full)] : null;
                      const isSeen = userData.explored.includes(item.slug);

                      return (
                        <div key={idx} className={`row-sym ${isFull ? 'full' : ''}`}>
                          <span className={`row-ico ${item.subj}`}>
                            <FlaskConical size={16} />
                          </span>
                          <div className="min-w-0">
                            <div className="row-title">
                              {item.prog ? `Chapitre ${item.prog} · ` : ''}{item.title}
                            </div>
                            <div className="row-meta">
                              {isFull ? (
                                <>
                                  <span className={`pill ${st[0]}`}>{st[1]}</span>
                                  <span>TP guidé sur paillasse & Quiz · {item.min} min</span>
                                </>
                              ) : (
                                <>
                                  <span>{item.desc} · {item.min} min</span>
                                  {isSeen && <span className="text-[var(--ok)] font-bold">· déjà ouverte</span>}
                                </>
                              )}
                            </div>
                          </div>

                          {isFull ? (
                            <button
                              type="button"
                              className="btn-sym btn-sym-primary btn-sym-sm shrink-0"
                              onClick={() => handleOpenGuidedTP(item.full)}
                            >
                              Ouvrir le TP
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenSim(item.slug, item.title)}
                              className="btn-sym btn-sym-ghost btn-sym-sm shrink-0"
                            >
                              <Play size={14} /> 3D
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          );
        })()}

        {/* ============================================================== */}
        {/* 5. VUE MON CARNET & PROGRESSION                               */}
        {/* ============================================================== */}
        {!activeSim && activeTab === 'progres' && !activeChap && (
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="eyebrow">Mon carnet d'apprentissage</p>
              <h1 className="text-2xl sm:text-3xl font-black">Mes progrès & Badges</h1>
            </div>

            {/* Profil prénom */}
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-2">
              <label htmlFor="p-name" className="font-bold text-sm">Mon prénom :</label>
              <input
                id="p-name"
                className="input-sym w-full max-w-sm"
                placeholder="Ex. Awa, Moussa, Fatou..."
                value={userData.name}
                onChange={e => setUserData(prev => ({ ...prev, name: e.target.value.slice(0, 24) }))}
              />
              <p className="text-xs text-[var(--muted)]">Ton nom et tes résultats sont conservés sur cet appareil.</p>
            </div>

            {/* Jauge de niveau */}
            <section className="level">
              <div className="level-top">
                <div className="lvl-badge">
                  <FlaskConical />
                  <b className="num">{currentLevelInfo.n}</b>
                </div>
                <div>
                  <b className="text-base">Niveau {currentLevelInfo.n} · {currentLevelInfo.name}</b>
                  <p className="text-xs text-[var(--muted)]">{userData.xp} points d'expérience accumulés</p>
                </div>
              </div>
              <div className="bar">
                <span style={{ '--p': currentLevelInfo.next ? Math.round((100 * (userData.xp - currentLevelInfo.floor)) / (currentLevelInfo.next - currentLevelInfo.floor)) : 100 }} />
              </div>
            </section>

            {/* Badges */}
            <section className="space-y-3">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">Badges débloqués</h2>
                <span className="text-xs font-bold text-[var(--muted)]">{userData.badges.length} sur {BADGES_LIST.length}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BADGES_LIST.map(b => {
                  const unlocked = userData.badges.includes(b.id);
                  return (
                    <div
                      key={b.id}
                      className={`p-3 rounded-xl border flex items-start gap-3 ${
                        unlocked ? 'bg-[var(--surface)] border-[var(--line)]' : 'bg-[var(--surface-2)]/50 border-transparent opacity-50'
                      }`}
                    >
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${unlocked ? 'bg-[var(--sun-soft)] text-[var(--sun-ink)]' : 'bg-[var(--surface-2)] text-[var(--muted)]'}`}>
                        <Sparkles size={18} />
                      </span>
                      <div>
                        <b className="text-sm block">{b.name}</b>
                        <span className="text-xs text-[var(--muted)] block leading-tight">{b.desc}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Progression des cours de la classe active */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold">
                Avancement des cours · {CLASSES_COLLEGE.find(c => c.id === activeClass)?.label}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {getSubjectsForClass(activeClass).map(subjKey => {
                  const courseData = COLLEGE_COURSES_BY_CLASS[activeClass]?.[subjKey];
                  const chapters = courseData?.chapters || [];
                  const doneCount = chapters.filter(ch => (userData.coursesDone || {})[ch.id]).length;
                  const pct = chapters.length ? Math.round((100 * doneCount) / chapters.length) : 0;

                  return (
                    <button
                      key={subjKey}
                      type="button"
                      className="subj flex items-center gap-3 p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-left hover:border-[var(--lab)] transition-all"
                      onClick={() => {
                        setSelectedSubj(subjKey);
                        setActiveCourseChap(null);
                        setActiveTab('cours');
                      }}
                    >
                      <span className="ring" style={{ '--p': pct, '--c': `var(--${subjKey})` }} data-label={`${doneCount}/${chapters.length}`} />
                      <div>
                        <b>{SUBJ_INFO[subjKey].label}</b>
                        <span className="muted small block">{doneCount} sur {chapters.length} validé{doneCount > 1 ? 's' : ''}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Tableau récapitulatif des 6 TP */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold">Bilan des TP virtuels</h2>
              <div className="table-wrap">
                <table className="sym-table">
                  <thead>
                    <tr>
                      <th>Chapitre</th>
                      <th>Classe</th>
                      <th>TP virtuel</th>
                      <th className="num">Meilleur Quiz</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FULL_ORDER_COLLEGE.map(id => {
                      const c = CHAPTERS_DATA[id];
                      const chData = userData.ch[id] || {};
                      const st = STATUS_TEXT[getChapStatus(id)];

                      return (
                        <tr key={id}>
                          <td>
                            <button
                              type="button"
                              className="font-bold text-[var(--lab)] hover:underline text-left"
                              onClick={() => handleOpenGuidedTP(id)}
                            >
                              {c.title}
                            </button>
                          </td>
                          <td>{CLASSES_COLLEGE.find(cl => cl.id === c.classe)?.label}</td>
                          <td>
                            {chData.tp ? (
                              <span className="text-[var(--ok)] font-bold flex items-center gap-1">
                                <Check size={14} /> Validé
                              </span>
                            ) : (
                              <span className="text-[var(--muted)]">—</span>
                            )}
                          </td>
                          <td className="num font-mono">{chData.tries ? `${chData.quiz}/5` : '—'}</td>
                          <td>
                            <span className={`pill ${st[0]}`}>{st[1]}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Réinitialisation */}
            <div className="pt-4 border-t border-[var(--line)]">
              {confirmReset ? (
                <div className="p-4 rounded-xl bg-[var(--bad-soft)] text-[var(--bad)] space-y-3">
                  <p className="font-bold text-sm">Es-tu certain de vouloir effacer ta progression ? Tout sera réinitialisé.</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn-sym btn-sym-danger btn-sym-sm"
                      onClick={() => {
                        setUserData({ name: '', xp: 0, ch: {}, badges: [], explored: [], coursesDone: {} });
                        setConfirmReset(false);
                        showToast('Progression réinitialisée');
                      }}
                    >
                      Oui, réinitialiser
                    </button>
                    <button
                      type="button"
                      className="btn-sym btn-sym-ghost btn-sym-sm"
                      onClick={() => setConfirmReset(false)}
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn-sym btn-sym-ghost btn-sym-sm text-[var(--muted)]"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={14} /> Réinitialiser mon carnet
                </button>
              )}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 6. VUE ESPACE ENSEIGNANT                                      */}
        {/* ============================================================== */}
        {!activeSim && activeTab === 'prof' && !activeChap && (() => {
          const stats = getDemoClassStats(profClass);
          const classCode = `SYMLAB-${profClass.toUpperCase()}-2026`;

          const sortedStudents = [...stats.students].sort((a, b) => {
            if (profSort === 'xp') return b.xp - a.xp;
            if (profSort === 'nom') return a.name.localeCompare(b.name);
            return a.quiz - b.quiz; // 'aide' : scores les plus faibles en premier
          });

          return (
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="eyebrow">Tableau de bord Enseignant</p>
                <h1 className="text-2xl sm:text-3xl font-black">Suivi Pédagogique Collège</h1>
                <p className="text-[var(--muted)] text-sm">
                  Supervisez les TP, les scores aux quiz et détectez les élèves nécessitant un accompagnement.
                </p>
              </div>

              {/* Pas encore de comptes enseignants : les élèves et les scores ci-dessous sont fictifs. */}
              <p role="note" className="p-3 rounded-xl text-sm font-semibold bg-[var(--sun-soft)] text-[var(--sun-ink)] border border-[var(--line)]">
                Maquette de l&apos;espace enseignant (en préparation) : les élèves, les scores et le code de classe affichés sont fictifs.
              </p>

              {/* Choix classe prof */}
              <div className="seg" role="group" aria-label="Classe suivie">
                {CLASSES_COLLEGE.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === profClass}
                    onClick={() => setProfClass(c.id)}
                  >
                    Classe de {c.label}
                  </button>
                ))}
              </div>

              {/* Code classe pour les élèves */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
                <div>
                  <span className="text-xs text-[var(--muted)] uppercase font-bold tracking-wider">Code d'accès classe</span>
                  <p className="text-xl font-mono font-bold text-[var(--lab)]">{classCode}</p>
                </div>
                <button
                  type="button"
                  className="btn-sym btn-sym-ghost btn-sym-sm"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(classCode);
                      showToast('Code classe copié !');
                    }
                  }}
                >
                  <Copy size={14} /> Copier le code
                </button>
              </div>

              {/* Métriques clés */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
                  <span className="text-xs text-[var(--muted)] font-bold">Élèves actifs</span>
                  <p className="text-2xl font-black font-display text-[var(--ink)]">14<span className="text-sm font-normal text-[var(--muted)]">/15</span></p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
                  <span className="text-xs text-[var(--muted)] font-bold">Score moyen quiz</span>
                  <p className="text-2xl font-black font-display text-[var(--ok)]">74%</p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
                  <span className="text-xs text-[var(--muted)] font-bold">TP réalisés</span>
                  <p className="text-2xl font-black font-display text-[var(--lab)]">48</p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
                  <span className="text-xs text-[var(--muted)] font-bold">Temps / élève</span>
                  <p className="text-2xl font-black font-display text-[var(--sun-ink)]">42 <span className="text-xs font-normal">min/sem</span></p>
                </div>
              </div>

              {/* Recommandation pédagogique */}
              <div className="p-4 rounded-xl bg-[var(--lab-soft)] text-[var(--ink)] flex items-start gap-3 text-sm">
                <FlaskConical size={20} className="text-[var(--lab)] shrink-0 mt-0.5" />
                <div>
                  <b>Conseil pour la prochaine séance en classe :</b> Projeter le TP virtuel{' '}
                  <i>« {CHAPTERS_DATA[FULL_BY_CLASS[profClass]?.[0] || 'densite']?.title} »</i> au tableau, animer l'expérience avec les élèves puis lancer le quiz en direct.
                </div>
              </div>

              {/* Tableau des élèves */}
              <section className="space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h2 className="text-lg font-bold">Liste des élèves</h2>
                  <div className="chips">
                    {[
                      ['aide', 'Besoin d\'aide'],
                      ['xp', 'XP décroissant'],
                      ['nom', 'Ordre alphabétique']
                    ].map(([k, l]) => (
                      <button
                        key={k}
                        type="button"
                        className="chip text-xs"
                        aria-pressed={profSort === k}
                        onClick={() => setProfSort(k)}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="table-wrap">
                  <table className="sym-table">
                    <thead>
                      <tr>
                        <th>Élève</th>
                        <th className="num">XP</th>
                        <th className="num">Simulations</th>
                        <th className="num">Moyenne Quiz</th>
                        <th>Dernière activité</th>
                        <th>Diagnostic</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="me">
                        <td><b>{userData.name ? userData.name : 'Vous'} (cet appareil)</b></td>
                        <td className="num">{userData.xp}</td>
                        <td className="num">{Object.values(userData.ch).filter(x => x.tp).length}</td>
                        <td className="num">
                          {Object.values(userData.ch).some(x => x.tries) ? '80%' : '—'}
                        </td>
                        <td>Aujourd'hui</td>
                        <td><span className="pill ok">En cours</span></td>
                      </tr>
                      {sortedStudents.map((s, idx) => {
                        const needsHelp = s.quiz < 60;
                        const isGreat = s.quiz >= 80;
                        return (
                          <tr key={idx}>
                            <td>{s.name}</td>
                            <td className="num">{s.xp}</td>
                            <td className="num">{s.done}</td>
                            <td className="num">{s.quiz}%</td>
                            <td>{s.last === 0 ? "Aujourd'hui" : s.last === 1 ? 'Hier' : `Il y a ${s.last} j`}</td>
                            <td>
                              <span className={`pill ${needsHelp ? 'bad' : isGreat ? 'ok' : 'warn'}`}>
                                {needsHelp ? 'À soutenir' : isGreat ? 'Autonome' : 'Régulier'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          );
        })()}

      {/* ============================================================== */}
      {/* BARRE DE NAVIGATION FIXE EN BAS (3 ONGLETS SIMPLES)            */}
      {/* ============================================================== */}
      {activeTab !== 'prof' && (
        <nav className="college-bottom-nav" aria-label="Navigation élève">
          <button
            type="button"
            onClick={() => { setActiveTab('home'); setActiveChap(null); setActiveCourseChap(null); setActiveSim(null); setCourseInitialSection(null); }}
            className={`college-bnav-item ${activeTab === 'home' && !activeChap && !activeSim ? 'active' : ''}`}
          >
            <Home size={20} />
            <span>Accueil</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('cours'); setActiveChap(null); setActiveCourseChap(null); setActiveSim(null); setCourseInitialSection(null); }}
            className={`college-bnav-item ${activeTab === 'cours' && !activeChap && !activeSim ? 'active' : ''}`}
          >
            <BookOpen size={20} />
            <span>Cours & TP</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('progres'); setActiveChap(null); setActiveCourseChap(null); setActiveSim(null); setCourseInitialSection(null); }}
            className={`college-bnav-item ${activeTab === 'progres' && !activeChap && !activeSim ? 'active' : ''}`}
          >
            <Award size={20} />
            <span>Carnet</span>
          </button>
        </nav>
      )}
      </div>
    </div>
  );
}
