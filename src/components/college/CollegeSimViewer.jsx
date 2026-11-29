'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Maximize2, Minimize2, X, ChevronLeft, BookOpen, Lightbulb, Sparkles } from 'lucide-react';
import { collegeSimulationsData } from '@/app/simulations/collegeData';

const Simulation3D = dynamic(() => import('@/components/Simulation3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-white gap-3 p-6">
      <div className="w-10 h-10 rounded-full border-4 border-[var(--lab)] border-t-transparent animate-spin" />
      <p className="text-sm font-bold text-slate-300">Chargement de la simulation 3D...</p>
    </div>
  ),
});

/**
 * Lecteur de simulation 3D intégré directement dans SymLab Collège,
 * afin que toute la manipulation reste dans la même page et le même navigateur.
 */
export default function CollegeSimViewer({
  simId,
  title,
  onClose,
  showDetails = true,
  backLabel = 'Fermer la vue 3D',
}) {
  const containerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [detailTab, setDetailTab] = useState('none'); // 'none' | 'analogy' | 'theory'

  const simData = collegeSimulationsData[simId];
  const displayTitle = title || simData?.title || 'Simulation 3D interactive';

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  if (!simData) {
    return (
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className="font-bold text-[var(--ink)]">Simulation indisponible : {displayTitle}</p>
          {onClose && (
            <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={onClose}>
              <X size={15} /> Fermer
            </button>
          )}
        </div>
        <p className="text-sm text-[var(--muted)]">
          Cette manipulation 3D n&apos;est pas encore configurée pour ce chapitre.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden shadow-sm space-y-0">
      {/* En-tête du laboratoire 3D intégré */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--line)] bg-[var(--surface-2)]/60">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-[var(--lab)] text-[var(--on-lab)] flex items-center justify-center shrink-0">
            <Sparkles size={16} />
          </span>
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base text-[var(--ink)] truncate">
              {displayTitle}
            </h3>
            {simData.description && (
              <p className="text-xs text-[var(--muted)] truncate">{simData.description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="btn-sym btn-sym-ghost btn-sym-sm"
            title={isFullscreen ? 'Quitter le plein écran' : 'Agrandir en plein écran'}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="hidden sm:inline">{isFullscreen ? 'Réduire' : 'Plein écran'}</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="btn-sym btn-sym-primary btn-sym-sm"
            >
              {showDetails ? <ChevronLeft size={15} /> : <X size={15} />}
              <span>{backLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* Scène 3D interactive dans le même navigateur */}
      <div
        ref={containerRef}
        className={`relative w-full bg-slate-950 ${
          isFullscreen ? 'h-screen' : 'h-[430px] sm:h-[520px]'
        } [&>div]:!h-full [&>div]:!rounded-none [&>div]:!border-0`}
      >
        <Simulation3D key={simId} type={simData.type} config={simData.config || {}} />
      </div>

      {/* Barre d'aide et fiches optionnelles (Analogie / Théorie) */}
      <div className="px-4 py-2.5 bg-[var(--surface-2)]/40 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>Glisser pour pivoter · Molette pour zoomer · Panneau flottant pour manipuler</span>

        {showDetails && (simData.analogy || simData.theory) && (
          <div className="flex items-center gap-2">
            {simData.analogy && (
              <button
                type="button"
                onClick={() => setDetailTab(detailTab === 'analogy' ? 'none' : 'analogy')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors inline-flex items-center gap-1 ${
                  detailTab === 'analogy'
                    ? 'bg-[var(--sun-soft)] text-[var(--sun-ink)]'
                    : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--lab)]'
                }`}
              >
                <Lightbulb size={13} /> Analogie
              </button>
            )}
            {simData.theory && (
              <button
                type="button"
                onClick={() => setDetailTab(detailTab === 'theory' ? 'none' : 'theory')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors inline-flex items-center gap-1 ${
                  detailTab === 'theory'
                    ? 'bg-[var(--lab-soft)] text-[var(--lab-strong)]'
                    : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--lab)]'
                }`}
              >
                <BookOpen size={13} /> Théorie
              </button>
            )}
          </div>
        )}
      </div>

      {showDetails && detailTab === 'analogy' && simData.analogy && (
        <div className="p-4 border-t border-[var(--line)] bg-[var(--sun-soft)]/50 space-y-1.5 text-sm">
          <p className="font-bold text-[var(--sun-ink)]">{simData.analogy.title}</p>
          <p className="whitespace-pre-line text-[var(--ink)] leading-relaxed">{simData.analogy.content}</p>
        </div>
      )}

      {showDetails && detailTab === 'theory' && simData.theory && (
        <div className="p-4 border-t border-[var(--line)] bg-[var(--lab-soft)]/30 space-y-1.5 text-sm">
          <p className="font-bold text-[var(--lab-strong)]">Notions clés</p>
          <p className="whitespace-pre-line text-[var(--ink)] leading-relaxed">{simData.theory}</p>
        </div>
      )}
    </div>
  );
}
