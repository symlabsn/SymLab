'use client';

import { useState } from 'react';
import { Check, X, FlaskConical, Award } from 'lucide-react';
import { CHAPTERS_DATA } from './collegeData';
import DensiteSim from './sims/DensiteSim';
import LentilleSim from './sims/LentilleSim';
import PhSim from './sims/PhSim';
import PythagoreSim from './sims/PythagoreSim';
import FractionsSim from './sims/FractionsSim';
import GerminationSim from './sims/GerminationSim';

const TP_SIM_COMPONENTS = {
  densite: DensiteSim,
  lentille: LentilleSim,
  ph: PhSim,
  pythagore: PythagoreSim,
  fractions: FractionsSim,
  germination: GerminationSim,
};

/**
 * TP virtuel guidé sur paillasse + quiz de validation (5 questions)
 * directement intégré dans la vue du chapitre ou de l'atelier TP.
 */
export default function CollegeGuidedTP({
  tpId,
  chData = {},
  onMissionComplete,
  onQuizFinish,
}) {
  const tpInfo = CHAPTERS_DATA[tpId];
  const SimComponent = TP_SIM_COMPONENTS[tpId];
  const [quizState, setQuizState] = useState(null);

  if (!tpInfo || !SimComponent) return null;

  const startQuiz = () => {
    const order = tpInfo.quiz.map((q, qi) => ({
      qi,
      options: [...q.o].sort(() => Math.random() - 0.5),
    }));
    setQuizState({
      index: 0,
      score: 0,
      answered: null,
      finished: false,
      gain: 0,
      order,
    });
  };

  const handleAnswerQuiz = (optIndex) => {
    if (!quizState || quizState.answered !== null) return;
    const currentQ = tpInfo.quiz[quizState.order[quizState.index].qi];
    const selectedOpt = quizState.order[quizState.index].options[optIndex];
    const isCorrect = selectedOpt === currentQ.o[0];

    setQuizState((prev) => ({
      ...prev,
      answered: optIndex,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));
  };

  const handleNextQuiz = () => {
    if (!quizState) return;
    if (quizState.index + 1 < tpInfo.quiz.length) {
      setQuizState((prev) => ({
        ...prev,
        index: prev.index + 1,
        answered: null,
      }));
    } else {
      const finalScore = quizState.score;
      const gainXP = onQuizFinish ? onQuizFinish(tpId, finalScore) : 0;
      setQuizState((prev) => ({
        ...prev,
        finished: true,
        gain: gainXP || 0,
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Bannière mission du TP */}
      <div
        className={`flex items-start gap-3 p-4 rounded-xl border ${
          chData.tp
            ? 'bg-[var(--ok-soft)]/70 border-[var(--ok)]/40 text-[var(--ok)]'
            : 'bg-[var(--lab-soft)]/70 border-[var(--lab)]/30 text-[var(--ink)]'
        }`}
      >
        {chData.tp ? (
          <Check size={20} className="shrink-0 mt-0.5" />
        ) : (
          <FlaskConical size={20} className="text-[var(--lab)] shrink-0 mt-0.5" />
        )}
        <div className="space-y-1 text-sm">
          <p className="font-bold">
            {chData.tp ? 'TP guidé réussi (+50 XP obtenus) !' : `TP guidé : ${tpInfo.title}`}
          </p>
          <p className="opacity-90 text-[var(--ink)]">{tpInfo.mission}</p>
        </div>
      </div>

      {/* Paillasse interactive */}
      <SimComponent
        onMissionComplete={() => onMissionComplete && onMissionComplete(tpId)}
        isDone={!!chData.tp}
      />

      {/* Quiz de maîtrise intégré au TP */}
      <div className="pt-4 border-t border-[var(--line)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award size={18} className="text-[var(--sun-ink)]" />
            <h3 className="text-base sm:text-lg font-bold">
              Quiz de maîtrise du TP ({tpInfo.quiz.length} questions)
            </h3>
          </div>
          {chData.quiz > 0 && (
            <span className={`pill ${chData.quiz >= 4 ? 'ok' : 'warn'}`}>
              Meilleur score : {chData.quiz}/{tpInfo.quiz.length}
            </span>
          )}
        </div>

        {!quizState ? (
          <div className="q-card text-center p-5 space-y-3">
            <p className="text-sm text-[var(--muted)]">
              Vise 4/5 ou 5/5 pour valider complètement ce TP virtuel et débloquer les bonus XP.
            </p>
            <button type="button" className="btn-sym btn-sym-primary btn-sym-sm mx-auto" onClick={startQuiz}>
              {chData.quiz > 0 ? 'Refaire le quiz du TP' : 'Démarrer le quiz du TP'}
            </button>
          </div>
        ) : quizState.finished ? (
          <div className="q-card p-5 space-y-3 text-center">
            <p className="eyebrow">Résultat du quiz</p>
            <p className="text-4xl font-black font-display">
              {quizState.score}
              <span className="text-[var(--muted)] text-2xl font-normal">/{tpInfo.quiz.length}</span>
            </p>
            <p className="font-bold text-base">
              {quizState.score === 5
                ? '🎉 Sans faute parfait ! TP maîtrisé avec brio.'
                : quizState.score >= 4
                ? '👏 Très bon score ! TP validé.'
                : quizState.score >= 3
                ? "👍 Pas mal ! Retente pour viser 4/5."
                : '💡 Reprends la manipulation ci-dessus puis réessaie.'}
            </p>
            {quizState.gain > 0 && (
              <p className="text-sm font-bold text-[var(--ok)]">+{quizState.gain} XP remportés !</p>
            )}
            <div className="flex justify-center pt-1">
              <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={startQuiz}>
                Recommencer le quiz
              </button>
            </div>
          </div>
        ) : (
          <div className="q-card space-y-4">
            <div className="flex justify-between items-center text-sm font-bold">
              <span className="eyebrow">
                Question {quizState.index + 1} / {tpInfo.quiz.length}
              </span>
              <span className="text-[var(--muted)]">
                {quizState.score} point{quizState.score > 1 ? 's' : ''}
              </span>
            </div>

            <div className="bar thin">
              <span style={{ '--p': Math.round((100 * quizState.index) / tpInfo.quiz.length) }} />
            </div>

            <p className="q-text">{tpInfo.quiz[quizState.order[quizState.index].qi].q}</p>

            <div className="space-y-2">
              {quizState.order[quizState.index].options.map((opt, optIdx) => {
                const isAnswered = quizState.answered !== null;
                const currentQ = tpInfo.quiz[quizState.order[quizState.index].qi];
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
                    {isAnswered &&
                      (isCorrect ? (
                        <Check size={18} className="text-[var(--ok)]" />
                      ) : isChosen ? (
                        <X size={18} className="text-[var(--bad)]" />
                      ) : null)}
                  </button>
                );
              })}
            </div>

            {quizState.answered !== null && (
              <div className="p-4 rounded-xl bg-[var(--surface-2)] space-y-3">
                <p className="text-sm">
                  <b>Explication : </b>
                  {tpInfo.quiz[quizState.order[quizState.index].qi].e}
                </p>
                <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleNextQuiz}>
                  {quizState.index + 1 < tpInfo.quiz.length ? 'Question suivante' : 'Voir mon score final'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
