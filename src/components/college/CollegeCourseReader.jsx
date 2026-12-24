'use client';

import { useState, useMemo, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  BookOpen,
  Sparkles,
  Lightbulb,
  HelpCircle,
  ZoomIn,
  FlaskConical,
  Play,
} from 'lucide-react';
import { groupChaptersByPart, stripMarkdownIndentation, getTpIdForChapter } from './collegeCourses';
import CollegeSimViewer from './CollegeSimViewer';
import CollegeGuidedTP from './CollegeGuidedTP';

const markdownComponents = {
  h2: ({ ...props }) => (
    <h2 className="text-xl font-bold mt-6 mb-3 text-[var(--ink)]" {...props} />
  ),
  h3: ({ ...props }) => (
    <h3 className="text-lg font-bold mt-5 mb-2 pb-1.5 border-b border-[var(--line)] text-[var(--ink)]" {...props} />
  ),
  h4: ({ ...props }) => (
    <h4 className="text-base font-bold mt-4 mb-2 text-[var(--lab)]" {...props} />
  ),
  p: ({ ...props }) => (
    <p className="text-[var(--ink)] leading-relaxed my-3" {...props} />
  ),
  ul: ({ ...props }) => (
    <ul className="list-disc pl-5 space-y-1.5 my-3 text-[var(--ink)]" {...props} />
  ),
  ol: ({ ...props }) => (
    <ol className="list-decimal pl-5 space-y-1.5 my-3 text-[var(--ink)]" {...props} />
  ),
  li: ({ ...props }) => <li className="leading-relaxed" {...props} />,
  strong: ({ ...props }) => <strong className="font-bold text-[var(--ink)]" {...props} />,
  blockquote: ({ ...props }) => (
    <blockquote
      className="my-4 p-4 rounded-xl border-l-4 border-[var(--lab)] bg-[var(--lab-soft)]/50 text-[var(--ink)] text-sm leading-relaxed"
      {...props}
    />
  ),
  code: ({ className, children, ...props }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code
          className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--lab-strong)] font-mono text-xs"
          {...props}
        >
          {children}
        </code>
      );
    }
    return (
      <code className="block p-3 rounded-xl bg-[var(--surface-2)] font-mono text-xs overflow-x-auto" {...props}>
        {children}
      </code>
    );
  },
};

function MarkdownBlock({ content }) {
  if (!content) return null;
  return (
    <ReactMarkdown
      remarkPlugins={[remarkMath]}
      rehypePlugins={[rehypeRaw, rehypeKatex]}
      components={markdownComponents}
    >
      {stripMarkdownIndentation(content)}
    </ReactMarkdown>
  );
}

/**
 * Lecteur unifié d'un chapitre de cours du collège :
 * histoire, leçon, analogie, illustration, simulation 3D, résumé et exercices en un seul flux continu.
 */
export default function CollegeCourseReader({
  course,
  classLabel,
  classe,
  subjKey,
  subjLabel,
  chapterId,
  completedMap = {},
  tpProgress = {},
  initialSection = null,
  onSelectChapter,
  onMarkComplete,
  onExplore3D,
  onTPMissionComplete,
  onTPQuizFinish,
  onBack,
}) {
  const chapters = course?.chapters || [];
  const activeIndex = Math.max(
    0,
    chapters.findIndex((ch) => ch.id === chapterId)
  );
  const activeChapter = chapters[activeIndex] || chapters[0];
  const partGroups = useMemo(() => groupChaptersByPart(chapters), [chapters]);

  const [answers, setAnswers] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showSim3D, setShowSim3D] = useState(initialSection === 'sim-3d');

  const tpId = activeChapter ? getTpIdForChapter(activeChapter.id) : null;

  useEffect(() => {
    setShowSim3D(initialSection === 'sim-3d');
    setLightboxOpen(false);
    if (initialSection === 'tp-guide' && tpId) {
      const timer = setTimeout(() => {
        const el = document.getElementById('tp-guide');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [activeChapter?.id, initialSection, tpId]);

  if (!activeChapter) return null;

  const exercises = activeChapter.exercises || activeChapter.defis || [];
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter = activeIndex + 1 < chapters.length ? chapters[activeIndex + 1] : null;
  const isChapterDone = !!completedMap[activeChapter.id];

  const handleToggleSim3D = () => {
    if (!showSim3D && activeChapter.simulation?.id) {
      onExplore3D?.(activeChapter.simulation.id);
    }
    setShowSim3D((prev) => !prev);
  };

  const handleSelectOption = (exId, optIndex) => {
    const key = `${activeChapter.id}-${exId}`;
    if (answers[key] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [key]: optIndex }));
  };

  const resetChapterExercises = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      exercises.forEach((ex) => {
        delete next[`${activeChapter.id}-${ex.id}`];
      });
      return next;
    });
  };

  const allExercisesAnswered =
    exercises.length > 0 &&
    exercises.every((ex) => answers[`${activeChapter.id}-${ex.id}`] !== undefined);

  return (
    <div className="space-y-5">
      {/* Barre supérieure du lecteur */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="btn-sym btn-sym-ghost btn-sym-sm"
          onClick={onBack}
        >
          <ChevronLeft size={16} /> Retour à {subjLabel} {classLabel}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`tag ${subjKey}`}>{subjLabel}</span>
          <span className="tag neutral">{classLabel}</span>
          <span className="text-xs font-bold text-[var(--muted)]">
            Chapitre {activeIndex + 1} / {chapters.length}
          </span>
        </div>
      </div>

      {/* Sélecteur rapide de chapitre sur mobile / tablette */}
      <div className="lg:hidden p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
        <label htmlFor="college-chap-select" className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-1.5">
          Changer de chapitre
        </label>
        <select
          id="college-chap-select"
          value={activeChapter.id}
          onChange={(e) => onSelectChapter(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[var(--bg)] border border-[var(--line)] text-sm font-bold text-[var(--ink)]"
        >
          {partGroups.map((group) => (
            <optgroup key={group.part} label={group.part}>
              {group.items.map(({ chapter, index }) => (
                <option key={chapter.id} value={chapter.id}>
                  {completedMap[chapter.id] ? '✓ ' : ''}
                  {index + 1}. {chapter.title.replace(/^\d+\.\s*/, '')}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* Grille Sommaire (desktop) + Contenu continu */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-5 items-start">
        {/* Sommaire latéral compact (desktop) */}
        <aside className="hidden lg:flex lg:flex-col sticky top-28 rounded-2xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden max-h-[calc(100vh-8.5rem)]">
          <div className="px-4 py-3 border-b border-[var(--line)] bg-[var(--surface-2)]/60 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              Programme {classLabel}
            </span>
            <span className="text-xs font-mono font-bold text-[var(--lab)]">
              {chapters.filter((ch) => completedMap[ch.id]).length}/{chapters.length}
            </span>
          </div>
          <div className="overflow-y-auto p-2 space-y-3 max-h-[calc(100vh-12rem)]">
            {partGroups.map((group) => (
              <div key={group.part} className="space-y-1">
                <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--lab)] bg-[var(--lab-soft)]/50 rounded-lg">
                  {group.part}
                </div>
                {group.items.map(({ chapter, index }) => {
                  const isActive = chapter.id === activeChapter.id;
                  const done = !!completedMap[chapter.id];
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => onSelectChapter(chapter.id)}
                      className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all flex items-center gap-2 border ${
                        isActive
                          ? 'bg-[var(--lab-soft)] text-[var(--lab-strong)] font-bold border-[var(--lab)]/40'
                          : 'text-[var(--ink)] border-transparent hover:bg-[var(--surface-2)]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                          done
                            ? 'bg-[var(--ok)] text-white'
                            : isActive
                            ? 'bg-[var(--lab)] text-white'
                            : 'bg-[var(--surface-2)] text-[var(--muted)]'
                        }`}
                      >
                        {done ? <Check size={12} /> : index + 1}
                      </span>
                      <span className="flex-1 leading-snug">
                        {chapter.title.replace(/^\d+\.\s*/, '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        {/* Contenu principal du chapitre */}
        <article className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-5 sm:p-7 space-y-6">
          {/* En-tête du chapitre */}
          <header className="space-y-2 border-b border-[var(--line)] pb-4">
            {activeChapter.part && (
              <p className="eyebrow">{activeChapter.part}</p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-black leading-tight">
                {activeChapter.title}
              </h1>
              {isChapterDone && (
                <span className="pill ok">
                  <Check size={13} /> Maîtrisé
                </span>
              )}
            </div>
          </header>

          {/* Simulation 3D intégrée dans le même navigateur */}
          {activeChapter.simulation && (
            <section className="space-y-3">
              {!showSim3D ? (
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[var(--lab-soft)]/70 border border-[var(--lab)]/30">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[var(--lab)] text-[var(--on-lab)] flex items-center justify-center shrink-0">
                      <Sparkles size={18} />
                    </span>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--lab-strong)] block">
                        Manipulation 3D associée
                      </span>
                      <span className="font-bold text-[var(--ink)] block truncate">
                        {activeChapter.simulation.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {tpId && (
                      <a href="#tp-guide" className="btn-sym btn-sym-ghost btn-sym-sm">
                        <FlaskConical size={14} /> TP guidé ↓
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleToggleSim3D}
                      className="btn-sym btn-sym-primary btn-sym-sm"
                    >
                      <Play size={14} /> Lancer en 3D
                    </button>
                  </div>
                </div>
              ) : (
                <CollegeSimViewer
                  simId={activeChapter.simulation.id}
                  classe={classe}
                  title={activeChapter.simulation.title}
                  showDetails={false}
                  backLabel="Fermer la vue 3D"
                  onClose={() => setShowSim3D(false)}
                />
              )}
            </section>
          )}

          {/* Accès direct TP guidé si le chapitre n'a pas de simulation 3D dédiée */}
          {!activeChapter.simulation && tpId && (
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--lab-soft)]/50 border border-[var(--lab)]/25">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--ink)]">
                <FlaskConical size={18} className="text-[var(--lab)] shrink-0" />
                <span>Ce chapitre inclut un TP virtuel guidé sur paillasse</span>
              </div>
              <a href="#tp-guide" className="btn-sym btn-sym-primary btn-sym-sm shrink-0">
                Aller au TP ↓
              </a>
            </div>
          )}

          {/* Petite Histoire */}
          {activeChapter.story && (
            <section className="p-4 rounded-xl bg-[var(--surface-2)]/70 border border-[var(--line)] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--lab)]">
                <BookOpen size={14} /> Pour commencer · La petite histoire
              </div>
              <p className="text-sm sm:text-base italic text-[var(--ink)] leading-relaxed">
                « {activeChapter.story} »
              </p>
            </section>
          )}

          {/* Contenu du cours */}
          <section className="space-y-1">
            <MarkdownBlock content={activeChapter.content} />
          </section>

          {/* Analogie pédagogique (si présente) */}
          {activeChapter.analogy && (
            <section className="p-4 rounded-xl bg-[var(--sun-soft)]/60 border border-[var(--sun)]/40 space-y-2">
              <h2 className="text-base font-bold text-[var(--sun-ink)]">
                {activeChapter.analogy.title}
              </h2>
              <div className="text-sm text-[var(--ink)] leading-relaxed">
                <MarkdownBlock content={activeChapter.analogy.content} />
              </div>
            </section>
          )}

          {/* Illustration du chapitre */}
          {activeChapter.image && (
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Schéma explicatif</span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="text-xs font-bold text-[var(--lab)] hover:underline inline-flex items-center gap-1"
                >
                  <ZoomIn size={14} /> Agrandir
                </button>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="block w-full rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--bg)] cursor-zoom-in"
              >
                <img
                  src={activeChapter.image}
                  alt={activeChapter.title}
                  className="w-full max-h-80 object-contain mx-auto"
                />
              </button>
            </section>
          )}

          {/* Ce qu'il faut retenir */}
          {activeChapter.summary && activeChapter.summary.length > 0 && (
            <section className="p-4 rounded-xl bg-[var(--ok-soft)]/60 border border-[var(--ok)]/30 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ok)]">
                <Lightbulb size={18} /> Ce qu&apos;il faut retenir
              </div>
              <ul className="space-y-2">
                {activeChapter.summary.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                    <Check size={15} className="text-[var(--ok)] shrink-0 mt-1" />
                    <div className="flex-1 [&>p]:my-0">
                      <MarkdownBlock content={point} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Exercices d'application intégrés */}
          {exercises.length > 0 && (
            <section className="pt-4 border-t border-[var(--line)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HelpCircle size={18} className="text-[var(--ma)]" />
                  <h2 className="text-lg font-bold">Exercices d&apos;application ({exercises.length})</h2>
                </div>
                {allExercisesAnswered && (
                  <button
                    type="button"
                    onClick={resetChapterExercises}
                    className="text-xs font-bold text-[var(--lab)] hover:underline"
                  >
                    Refaire les exercices
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {exercises.map((ex, idx) => {
                  const key = `${activeChapter.id}-${ex.id}`;
                  const selectedOpt = answers[key];
                  const isAnswered = selectedOpt !== undefined;
                  const isCorrect = selectedOpt === ex.correctAnswer;

                  return (
                    <div
                      key={ex.id}
                      className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] space-y-3"
                    >
                      <div className="flex items-start gap-2.5 font-bold text-sm sm:text-base">
                        <span className="w-6 h-6 rounded-full bg-[var(--ma-soft)] text-[var(--ma)] flex items-center justify-center text-xs font-mono shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="flex-1 [&>p]:my-0">
                          <MarkdownBlock content={ex.question} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ex.options.map((opt, optIdx) => {
                          const isChosen = selectedOpt === optIdx;
                          const isRightOpt = optIdx === ex.correctAnswer;
                          let cls = 'opt-sym';
                          if (isAnswered) {
                            if (isRightOpt) cls += ' right';
                            else if (isChosen) cls += ' wrong';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleSelectOption(ex.id, optIdx)}
                              className={cls}
                            >
                              <span className="w-6 h-6 rounded-md bg-[var(--surface-2)] flex items-center justify-center font-mono font-bold text-xs shrink-0">
                                {'ABCD'[optIdx]}
                              </span>
                              <span className="flex-1 text-sm text-left [&>p]:my-0">
                                <MarkdownBlock content={opt} />
                              </span>
                              {isAnswered && (
                                isRightOpt ? (
                                  <Check size={16} className="text-[var(--ok)] shrink-0" />
                                ) : isChosen ? (
                                  <X size={16} className="text-[var(--bad)] shrink-0" />
                                ) : null
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && ex.explanation && (
                        <div
                          className={`p-3 rounded-lg text-xs sm:text-sm ${
                            isCorrect
                              ? 'bg-[var(--ok-soft)] text-[var(--ok)]'
                              : 'bg-[var(--surface-2)] text-[var(--ink)]'
                          }`}
                        >
                          <b>Explication : </b>
                          <span className="inline [&>p]:inline">
                            <MarkdownBlock content={ex.explanation} />
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* TP virtuel guidé sur paillasse (si associé au chapitre) */}
          {tpId && (
            <section id="tp-guide" className="pt-4 border-t border-[var(--line)] space-y-4">
              <div className="flex items-center gap-2">
                <FlaskConical size={18} className="text-[var(--lab)]" />
                <h2 className="text-lg font-bold">TP virtuel guidé sur paillasse</h2>
              </div>
              <CollegeGuidedTP
                tpId={tpId}
                chData={tpProgress[tpId] || {}}
                onMissionComplete={onTPMissionComplete}
                onQuizFinish={onTPQuizFinish}
              />
            </section>
          )}

          {/* Pied de navigation entre chapitres */}
          <footer className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {prevChapter && (
                <button
                  type="button"
                  className="btn-sym btn-sym-ghost btn-sym-sm"
                  onClick={() => onSelectChapter(prevChapter.id)}
                >
                  <ChevronLeft size={16} /> Précédent
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className={`btn-sym btn-sym-sm ${isChapterDone ? 'btn-sym-ghost' : 'btn-sym-sun'}`}
                onClick={() => onMarkComplete(activeChapter.id)}
              >
                <Check size={16} />
                {isChapterDone ? 'Chapitre validé' : 'Valider le chapitre (+10 XP)'}
              </button>

              {nextChapter && (
                <button
                  type="button"
                  className="btn-sym btn-sym-primary btn-sym-sm"
                  onClick={() => onSelectChapter(nextChapter.id)}
                >
                  Chapitre suivant <ChevronRight size={16} />
                </button>
              )}
            </div>
          </footer>
        </article>
      </div>

      {/* Modale d'agrandissement d'image */}
      {lightboxOpen && activeChapter.image && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
            aria-label="Fermer l'image"
          >
            <X size={20} />
          </button>
          <img
            src={activeChapter.image}
            alt={activeChapter.title}
            className="max-w-full max-h-[90vh] object-contain rounded-xl bg-white p-2"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
