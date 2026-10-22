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
} from './collegeData';

import DensiteSim from './sims/DensiteSim';
import LentilleSim from './sims/LentilleSim';
import PhSim from './sims/PhSim';
import PythagoreSim from './sims/PythagoreSim';
import FractionsSim from './sims/FractionsSim';
import GerminationSim from './sims/GerminationSim';

import {
  Home,
  Map,
  FlaskConical,
  Award,
  Users,
  Clock,
  Zap,
  Check,
  X,
  Star,
  ExternalLink,
  ChevronLeft,
  Copy,
  RotateCcw,
  Wifi,
  Sparkles,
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

  const [activeClass, setActiveClass] = useState(initialClass);
  const [activeTab, setActiveTab] = useState(initialTab);
  const [activeChap, setActiveChap] = useState(initialChap);
  const [chapStep, setChapStep] = useState('cours'); // 'cours' | 'tp' | 'quiz'
  const [fromTab, setFromTab] = useState('home');
  const [selectedSubj, setSelectedSubj] = useState('all');

  // État élève
  const [userData, setUserData] = useState(() => {
    if (typeof window === 'undefined') return { name: '', xp: 0, ch: {}, badges: [], explored: [] };
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : { name: '', xp: 0, ch: {}, badges: [], explored: [] };
    } catch {
      return { name: '', xp: 0, ch: {}, badges: [], explored: [] };
    }
  });

  const [toastMsg, setToastMsg] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // État quiz
  const [quizState, setQuizState] = useState(null);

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
    setActiveChap(id);
    setChapStep(step);
    setActiveTab('chap');
    setQuizState(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClassSelect = (clsId) => {
    setActiveClass(clsId);
    setSelectedSubj('all');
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

  // Gestion du Quiz
  const startQuiz = (id) => {
    const c = CHAPTERS_DATA[id];
    const order = c.quiz.map((q, qi) => ({
      qi,
      options: [...q.o].sort(() => Math.random() - 0.5),
    }));
    setQuizState({
      id,
      index: 0,
      score: 0,
      answered: null,
      finished: false,
      gain: 0,
      order,
    });
  };

  const handleAnswerQuiz = (optIndex) => {
    if (quizState.answered !== null) return;
    const c = CHAPTERS_DATA[quizState.id];
    const currentQ = c.quiz[quizState.order[quizState.index].qi];
    const selectedOpt = quizState.order[quizState.index].options[optIndex];
    const isCorrect = selectedOpt === currentQ.o[0];

    setQuizState(prev => ({
      ...prev,
      answered: optIndex,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));
  };

  const handleNextQuiz = () => {
    const c = CHAPTERS_DATA[quizState.id];
    if (quizState.index + 1 < c.quiz.length) {
      setQuizState(prev => ({
        ...prev,
        index: prev.index + 1,
        answered: null,
      }));
    } else {
      // Fin du quiz
      const finalScore = quizState.score;
      const id = quizState.id;
      const prevCh = userData.ch[id] || { quiz: 0, tries: 0, perfect: false };
      const gainXP = Math.max(0, finalScore - prevCh.quiz) * 10 + (finalScore === 5 && !prevCh.perfect ? 20 : 0);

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

      setQuizState(prev => ({
        ...prev,
        finished: true,
        gain: gainXP,
      }));
    }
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
              onClick={() => { setActiveTab('prof'); setActiveChap(null); }}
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
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-24">
        {/* ============================================================== */}
        {/* 1. VUE CHAPITRE (COURS + TP GUIDÉ + QUIZ)                      */}
        {/* ============================================================== */}
        {activeTab === 'chap' && activeChap && (() => {
          const c = CHAPTERS_DATA[activeChap];
          const chData = userData.ch[activeChap] || {};

          return (
            <div className="space-y-6">
              {/* En-tête du chapitre */}
              <div className="space-y-2">
                <button
                  type="button"
                  className="btn-sym btn-sym-ghost btn-sym-sm"
                  onClick={() => { setActiveTab(fromTab); setActiveChap(null); }}
                >
                  <ChevronLeft size={16} /> Retour au {fromTab === 'labo' ? 'Labo' : 'Parcours'}
                </button>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className={`tag ${c.subj}`}>{SUBJ_INFO[c.subj].label}</span>
                  <span className="tag neutral">{CLASSES_COLLEGE.find(cl => cl.id === c.classe)?.label}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold">{c.title}</h1>
                <div>
                  <Link
                    href={`/simulations/${c.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleExplore3D(c.slug)}
                    className="inline-flex items-center gap-1 font-bold text-[var(--lab)] hover:underline text-sm"
                  >
                    Ouvrir la version 3D sur SymLab <ExternalLink size={14} />
                  </Link>
                </div>
              </div>

              {/* Stepper : 1. Cours -> 2. TP virtuel -> 3. Quiz */}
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
                  className={`step-sym ${chData.tp ? 'done' : ''}`}
                  aria-current={chapStep === 'tp' ? 'step' : undefined}
                  onClick={() => setChapStep('tp')}
                >
                  <span className="n">{chData.tp ? <Check size={14} /> : '2'}</span>
                  <span>TP virtuel</span>
                </button>
                <button
                  type="button"
                  className={`step-sym ${chData.quiz >= 4 ? 'done' : ''}`}
                  aria-current={chapStep === 'quiz' ? 'step' : undefined}
                  onClick={() => setChapStep('quiz')}
                >
                  <span className="n">{chData.quiz >= 4 ? <Check size={14} /> : '3'}</span>
                  <span>Quiz ({chData.quiz ? `${chData.quiz}/5` : '0/5'})</span>
                </button>
              </nav>

              {/* Contenu selon l'étape */}
              {chapStep === 'cours' && (
                <article className="space-y-6">
                  <p className="text-lg text-[var(--ink)] leading-relaxed">{c.lead}</p>
                  
                  {/* Formule clé */}
                  <div className="p-4 rounded-xl bg-[var(--surface)] border-2 border-dashed border-[var(--lab)] space-y-1">
                    <span className="eyebrow">L'essentiel à retenir</span>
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
                    {chData.cours ? 'Passer au TP virtuel' : "J'ai compris · passer au TP (+10 XP)"}
                  </button>
                </article>
              )}

              {chapStep === 'tp' && (
                <div className="space-y-6">
                  <div className={`flex items-start gap-3 p-4 rounded-xl ${chData.tp ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : 'bg-[var(--lab-soft)] text-[var(--ink)]'}`}>
                    {chData.tp ? <Check size={20} className="shrink-0 mt-0.5" /> : <FlaskConical size={20} className="text-[var(--lab)] shrink-0 mt-0.5" />}
                    <div>
                      <p className="font-bold">{chData.tp ? 'Mission accomplie !' : 'Mission du TP :'}</p>
                      <p className="text-sm">{c.mission}</p>
                    </div>
                  </div>

                  {/* Lancement du TP spécifique */}
                  {activeChap === 'densite' && (
                    <DensiteSim onMissionComplete={() => handleTPMissionComplete('densite')} isDone={chData.tp} />
                  )}
                  {activeChap === 'lentille' && (
                    <LentilleSim onMissionComplete={() => handleTPMissionComplete('lentille')} isDone={chData.tp} />
                  )}
                  {activeChap === 'ph' && (
                    <PhSim onMissionComplete={() => handleTPMissionComplete('ph')} isDone={chData.tp} />
                  )}
                  {activeChap === 'pythagore' && (
                    <PythagoreSim onMissionComplete={() => handleTPMissionComplete('pythagore')} isDone={chData.tp} />
                  )}
                  {activeChap === 'fractions' && (
                    <FractionsSim onMissionComplete={() => handleTPMissionComplete('fractions')} isDone={chData.tp} />
                  )}
                  {activeChap === 'germination' && (
                    <GerminationSim onMissionComplete={() => handleTPMissionComplete('germination')} isDone={chData.tp} />
                  )}

                  <div className="pt-4 border-t border-[var(--line)]">
                    <button type="button" className="btn-sym btn-sym-primary" onClick={() => setChapStep('quiz')}>
                      Passer au quiz ({c.quiz.length} questions)
                    </button>
                  </div>
                </div>
              )}

              {chapStep === 'quiz' && (
                <div className="space-y-4">
                  {!quizState ? (
                    <div className="q-card text-center p-6 space-y-4">
                      <p className="text-xl font-bold">Quiz d'évaluation : {c.title}</p>
                      <p className="text-sm text-[var(--muted)]">5 questions à choix multiples pour tester ta compréhension. Vise 4/5 ou 5/5 pour maîtriser le chapitre !</p>
                      <button type="button" className="btn-sym btn-sym-primary mx-auto" onClick={() => startQuiz(activeChap)}>
                        Démarrer le quiz
                      </button>
                    </div>
                  ) : quizState.finished ? (
                    <div className="q-card p-6 space-y-4 text-center">
                      <p className="eyebrow">Résultat final</p>
                      <p className="text-5xl font-black font-display">
                        {quizState.score}<span className="text-[var(--muted)] text-3xl font-normal">/{c.quiz.length}</span>
                      </p>
                      <p className="font-bold text-lg">
                        {quizState.score === 5
                          ? '🎉 Sans faute parfait ! Chapitre maîtrisé avec brio.'
                          : quizState.score >= 4
                          ? '👏 Très bon score ! Chapitre validé.'
                          : quizState.score >= 3
                          ? '👍 Pas mal, mais relis l\'essentiel et retente pour viser 4/5.'
                          : '💡 Reprends le cours et le TP guidé, puis réessaie.'}
                      </p>
                      {quizState.gain > 0 && (
                        <p className="text-sm font-bold text-[var(--ok)]">+{quizState.gain} XP remportés !</p>
                      )}
                      <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <button type="button" className="btn-sym btn-sym-primary" onClick={() => startQuiz(activeChap)}>
                          Recommencer le quiz
                        </button>
                        <button type="button" className="btn-sym btn-sym-ghost" onClick={() => setChapStep('cours')}>
                          Relire le cours
                        </button>
                        <button type="button" className="btn-sym btn-sym-ghost" onClick={() => { setActiveTab('parcours'); setActiveChap(null); }}>
                          Retour au parcours
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="q-card space-y-4">
                      <div className="flex justify-between items-center text-sm font-bold">
                        <span className="eyebrow">Question {quizState.index + 1} / {c.quiz.length}</span>
                        <span className="text-[var(--muted)]">{quizState.score} point{quizState.score > 1 ? 's' : ''}</span>
                      </div>
                      
                      <div className="bar thin">
                        <span style={{ '--p': Math.round((100 * quizState.index) / c.quiz.length) }} />
                      </div>

                      <p className="q-text">{c.quiz[quizState.order[quizState.index].qi].q}</p>

                      <div className="space-y-2">
                        {quizState.order[quizState.index].options.map((opt, optIdx) => {
                          const isAnswered = quizState.answered !== null;
                          const currentQ = c.quiz[quizState.order[quizState.index].qi];
                          const isCorrect = opt === currentQ.o[0];
                          const isChosen = quizState.answered === optIdx;

                          let stateClass = '';
                          if (isAnswered) {
                            if (isCorrect) stateClass = 'right';
                            else if (isChosen) stateClass = 'wrong';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isAnswered}
                              className={`opt-sym w-full ${stateClass}`}
                              onClick={() => handleAnswerQuiz(optIdx)}
                            >
                              <span className="w-7 h-7 rounded-lg bg-[var(--surface-2)] flex items-center justify-center font-mono font-bold text-xs shrink-0">
                                {'ABCD'[optIdx]}
                              </span>
                              <span className="flex-1 text-left">{opt}</span>
                              {isAnswered && (
                                isCorrect ? <Check size={18} className="text-[var(--ok)]" /> : isChosen ? <X size={18} className="text-[var(--bad)]" /> : null
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizState.answered !== null && (
                        <div className="p-4 rounded-xl bg-[var(--surface-2)] space-y-3">
                          <p className="text-sm">
                            <b>Explication : </b>
                            {c.quiz[quizState.order[quizState.index].qi].e}
                          </p>
                          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleNextQuiz}>
                            {quizState.index + 1 < c.quiz.length ? 'Question suivante' : 'Voir mon score final'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {/* ============================================================== */}
        {/* 2. VUE ACCUEIL DU COLLÈGE                                     */}
        {/* ============================================================== */}
        {activeTab === 'home' && !activeChap && (
          <div className="space-y-6">
            {/* Bannière de bienvenue */}
            <div className="space-y-1.5 pt-2">
              <p className="eyebrow">Collège pilote · République du Sénégal</p>
              <h1 className="text-2xl sm:text-3xl font-black">
                {userData.name ? `Bonjour ${userData.name} !` : 'Bienvenue sur SymLab Collège !'}
              </h1>
              <p className="text-[var(--muted)] text-sm sm:text-base">
                Expériences interactives, cours conformes au programme et préparation active au BFEM.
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

            {/* Mission du jour */}
            {nextChapId ? (() => {
              const ch = CHAPTERS_DATA[nextChapId];
              const p = userData.ch[nextChapId] || {};
              return (
                <section className="mission">
                  <div className="mission-art">
                    <FlaskConical />
                  </div>
                  <p className="eyebrow">Mission du jour · {SUBJ_INFO[ch.subj].short} {CLASSES_COLLEGE.find(cl => cl.id === ch.classe)?.label}</p>
                  <h2>{ch.title}</h2>
                  <p className="mission-text">{ch.mission}</p>
                  <div className="mission-meta">
                    <span><Clock size={16} /> {ch.min} minutes</span>
                    <span><Zap size={16} /> Jusqu'à 130 XP</span>
                  </div>
                  <div className="mission-actions">
                    <button
                      type="button"
                      className="btn-sym btn-sym-sun"
                      onClick={() => handleOpenChap(nextChapId, p.cours ? 'tp' : 'cours')}
                    >
                      {p.cours || p.tp ? 'Continuer le TP' : 'Démarrer le TP virtuel'}
                    </button>
                    <Link
                      href={`/simulations/${ch.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleExplore3D(ch.slug)}
                      className="btn-sym btn-sym-onink"
                    >
                      Version 3D <ExternalLink size={14} />
                    </Link>
                  </div>
                </section>
              );
            })() : (
              <section className="mission">
                <p className="eyebrow">Mission accomplie</p>
                <h2>Tous les TP de ta classe sont validés !</h2>
                <p className="mission-text">Félicitations ! Tu as complété avec succès les expériences et quiz de ce niveau.</p>
                <div className="mission-actions">
                  <button type="button" className="btn-sym btn-sym-sun" onClick={() => setActiveTab('parcours')}>
                    Explorer toutes les simulations
                  </button>
                </div>
              </section>
            )}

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

            {/* Synthèse par matière de la classe */}
            <section className="space-y-3">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">Simulations de {CLASSES_COLLEGE.find(c => c.id === activeClass)?.name}</h2>
                <button type="button" className="text-xs font-bold text-[var(--lab)] hover:underline" onClick={() => setActiveTab('parcours')}>
                  Tout voir
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['pc', 'svt', 'ma'].map(subjKey => {
                  const items = CATALOG_COLLEGE.filter(x => x.classe === activeClass && x.subj === subjKey);
                  if (!items.length) return null;
                  const doneCount = items.filter(x => userData.explored.includes(x.slug) || (x.full && userData.ch[x.full]?.tp)).length;
                  const pct = Math.round((100 * doneCount) / items.length);

                  return (
                    <button
                      key={subjKey}
                      type="button"
                      className="subj flex items-center gap-3 p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-left hover:border-[var(--lab)] transition-all"
                      onClick={() => { setSelectedSubj(subjKey); setActiveTab('parcours'); }}
                    >
                      <span className="ring" style={{ '--p': pct, '--c': `var(--${subjKey})` }} data-label={`${doneCount}/${items.length}`} />
                      <div>
                        <b>{SUBJ_INFO[subjKey].label}</b>
                        <span className="muted small block">{doneCount} sur {items.length} explorée{items.length > 1 ? 's' : ''}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Information hors ligne */}
            <p className="flex items-center gap-2 text-xs text-[var(--muted)] pt-2">
              <Wifi size={14} className="text-[var(--lab)] shrink-0" />
              <span>Les TP virtuels et quiz fonctionnent entièrement hors-ligne sur cet appareil.</span>
            </p>
          </div>
        )}

        {/* ============================================================== */}
        {/* 3. VUE PARCOURS & PROGRAMME SÉNÉGALAIS                       */}
        {/* ============================================================== */}
        {activeTab === 'parcours' && !activeChap && (
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="eyebrow">Programme scolaire sénégalais</p>
              <h1 className="text-2xl sm:text-3xl font-black">
                {CLASSES_COLLEGE.find(c => c.id === activeClass)?.name} ({activeClass.toUpperCase()})
              </h1>
              <p className="text-[var(--muted)] text-sm">
                Toutes les simulations interactives et fiches de cours du collège, organisées par matière.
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
                  {c.label}
                </button>
              ))}
            </div>

            {/* Filtre matière */}
            <div className="chips" role="group" aria-label="Matière">
              {[['all', 'Toutes'], ['pc', 'Physique-Chimie'], ['svt', 'SVT'], ['ma', 'Mathématiques']].map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  className="chip"
                  aria-pressed={selectedSubj === k}
                  onClick={() => setSelectedSubj(k)}
                >
                  {k !== 'all' && <span className={`dot ${k}`} />}
                  {label}
                </button>
              ))}
            </div>

            {/* Liste par matière */}
            {['pc', 'svt', 'ma'].filter(k => selectedSubj === 'all' || selectedSubj === k).map(k => {
              const items = CATALOG_COLLEGE.filter(x => x.classe === activeClass && x.subj === k);
              if (!items.length) return null;

              return (
                <section key={k} className="space-y-3">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <span className={`dot ${k}`} /> {SUBJ_INFO[k].label}
                  </h2>
                  <div className="list-sym">
                    {items.map((item, idx) => {
                      const isFull = !!item.full;
                      const st = isFull ? STATUS_TEXT[getChapStatus(item.full)] : null;
                      const isSeen = userData.explored.includes(item.slug);

                      return (
                        <div key={idx} className={`row-sym ${isFull ? 'full' : ''}`}>
                          <span className={`row-ico ${item.subj}`}>
                            <FlaskConical size={16} />
                          </span>
                          <div>
                            <div className="row-title">
                              {item.prog ? `Chapitre ${item.prog} · ` : ''}{item.title}
                            </div>
                            <div className="row-meta">
                              {isFull ? (
                                <>
                                  <span className={`pill ${st[0]}`}>{st[1]}</span>
                                  <span>Cours, TP guidé & Quiz · {item.min} min</span>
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
                              className="btn-sym btn-sym-primary btn-sym-sm"
                              onClick={() => handleOpenChap(item.full)}
                            >
                              Ouvrir le cours & TP
                            </button>
                          ) : (
                            <Link
                              href={`/simulations/${item.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => handleExplore3D(item.slug)}
                              className="btn-sym btn-sym-ghost btn-sym-sm"
                            >
                              3D <ExternalLink size={14} />
                            </Link>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* ============================================================== */}
        {/* 4. VUE LABO VIRTUEL (LES 6 TP GUIDÉS)                           */}
        {/* ============================================================== */}
        {activeTab === 'labo' && !activeChap && (
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="eyebrow">Laboratoire Virtuel Collège</p>
              <h1 className="text-2xl sm:text-3xl font-black">Les 6 TP Interactifs</h1>
              <p className="text-[var(--muted)] text-sm">
                Manipulations scientifiques complètes avec paillasse virtuelle, mesures, calculs et défis guidés.
              </p>
            </div>

            <div className="cards-sym">
              {FULL_ORDER_COLLEGE.map(id => {
                const c = CHAPTERS_DATA[id];
                const st = STATUS_TEXT[getChapStatus(id)];

                return (
                  <article key={id} className="card-sym">
                    <div className="flex justify-between items-center">
                      <span className={`row-ico ${c.subj}`}>
                        <FlaskConical size={18} />
                      </span>
                      <span className={`tag ${c.subj}`}>{CLASSES_COLLEGE.find(cl => cl.id === c.classe)?.label} · {SUBJ_INFO[c.subj].short}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{c.title}</h3>
                      <p className="text-xs text-[var(--muted)] line-clamp-2 mt-1">{c.mission}</p>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-[var(--line)] mt-auto">
                      <span className={`pill ${st[0]}`}>{st[1]}</span>
                      <button
                        type="button"
                        className="btn-sym btn-sym-primary btn-sym-sm"
                        onClick={() => handleOpenChap(id, 'tp')}
                      >
                        Lancer le TP
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 5. VUE MON CARNET & PROGRESSION                               */}
        {/* ============================================================== */}
        {activeTab === 'progres' && !activeChap && (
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

            {/* Tableau récapitulatif des 6 TP */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold">Bilan des chapitres maîtrisés</h2>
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
                              onClick={() => handleOpenChap(id)}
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
                        setUserData({ name: '', xp: 0, ch: {}, badges: [], explored: [] });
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
        {activeTab === 'prof' && !activeChap && (() => {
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
      {/* BARRE DE NAVIGATION FIXE EN BAS (POUR ÉLÈVES)                */}
      {/* ============================================================== */}
      {activeTab !== 'prof' && (
        <nav className="college-bottom-nav" aria-label="Navigation élève">
          <button
            type="button"
            onClick={() => { setActiveTab('home'); setActiveChap(null); }}
            className={`college-bnav-item ${activeTab === 'home' && !activeChap ? 'active' : ''}`}
          >
            <Home size={20} />
            <span>Accueil</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('parcours'); setActiveChap(null); }}
            className={`college-bnav-item ${activeTab === 'parcours' && !activeChap ? 'active' : ''}`}
          >
            <Map size={20} />
            <span>Parcours</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('labo'); setActiveChap(null); }}
            className={`college-bnav-item ${activeTab === 'labo' && !activeChap ? 'active' : ''}`}
          >
            <FlaskConical size={20} />
            <span>Labo</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('progres'); setActiveChap(null); }}
            className={`college-bnav-item ${activeTab === 'progres' && !activeChap ? 'active' : ''}`}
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
