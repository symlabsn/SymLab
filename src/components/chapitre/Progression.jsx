'use client';
// Progression de l'élève dans le chapitre (partie 14) : gardée sur cet appareil.
import { useEffect } from 'react';
import { useProgressionChapitre } from './useProgressionChapitre';

export default function Progression({ refChapitre, nbExercices, nbQuiz }) {
  const [p, maj] = useProgressionChapitre(refChapitre);
  useEffect(() => {
    maj((avant) => (avant.ouvert ? {} : { ouvert: Date.now() }));
  }, [maj]);
  const reussis = Object.values(p.exercices || {}).filter(Boolean).length;
  const date = (t) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <div className="grid gap-2">
      <ul className="chap-liste">
        <li>{p.ouvert ? `Chapitre ouvert pour la première fois le ${date(p.ouvert)}.` : 'Lecture de ta progression…'}</li>
        <li>
          Exercices réussis : {reussis} sur {nbExercices}.
        </li>
        <li>{p.quiz != null ? `Meilleur score au quiz : ${p.quiz} sur ${p.quizSur || nbQuiz}.` : 'Quiz pas encore terminé.'}</li>
        <li>{p.termine ? `Chapitre marqué comme terminé le ${date(p.termine)}.` : 'Chapitre pas encore marqué comme terminé.'}</li>
      </ul>
      <div className="flex flex-wrap gap-2">
        {!p.termine ? (
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => maj(() => ({ termine: Date.now() }))}>
            J’ai terminé ce chapitre
          </button>
        ) : (
          <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => maj(() => ({ termine: null }))}>
            Le reprendre plus tard
          </button>
        )}
      </div>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        Ta progression reste sur cet appareil ; tu peux l’effacer depuis la page Confidentialité.
      </p>
    </div>
  );
}
