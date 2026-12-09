'use client';
// Quiz d'évaluation formative : une réponse par question, l'explication s'affiche après
// la réponse, le meilleur score est gardé sur l'appareil.
import { useState } from 'react';
import Texte from './Texte';
import { useProgressionChapitre } from './useProgressionChapitre';
import useMonte from '@/components/useMonte';

export default function Quiz({ questions, refChapitre }) {
  const [choix, setChoix] = useState({});
  const [progression, maj] = useProgressionChapitre(refChapitre);
  const monte = useMonte();
  const repondues = Object.keys(choix).length;
  const score = questions.reduce((s, q, i) => s + (choix[i] === q.correct ? 1 : 0), 0);
  const fini = repondues === questions.length;

  const repondre = (i, j) => {
    if (choix[i] != null) return;
    const suivant = { ...choix, [i]: j };
    setChoix(suivant);
    if (Object.keys(suivant).length === questions.length) {
      const total = questions.reduce((s, q, k) => s + (suivant[k] === q.correct ? 1 : 0), 0);
      maj((p) => ({ quiz: Math.max(p.quiz || 0, total), quizSur: questions.length }));
    }
  };

  return (
    <div className="grid gap-3" data-pret={monte ? '' : undefined}>
      {questions.map((q, i) => (
        <fieldset key={i} className="chap-exo">
          <legend className="chap-exo-tete">Question {i + 1}</legend>
          <Texte>{q.question}</Texte>
          <div className="chap-options">
            {q.options.map((o, j) => (
              <button
                key={j}
                type="button"
                className="chap-option"
                aria-pressed={choix[i] === j}
                data-etat={choix[i] != null && (j === q.correct ? 'juste' : choix[i] === j ? 'faux' : undefined) || undefined}
                onClick={() => repondre(i, j)}
                disabled={choix[i] != null && choix[i] !== j && j !== q.correct}
              >
                <Texte inline>{o}</Texte>
              </button>
            ))}
          </div>
          {choix[i] != null ? (
            <p role="status" className={`chap-retour ${choix[i] === q.correct ? 'chap-retour-ok' : 'chap-retour-ko'}`}>
              {choix[i] === q.correct ? 'Juste. ' : 'Ce n’est pas la bonne réponse. '}
              <Texte inline>{q.explication}</Texte>
            </p>
          ) : null}
        </fieldset>
      ))}
      <p className="chap-retour" role="status">
        {fini
          ? `Score : ${score} sur ${questions.length}.`
          : `${repondues} question${repondues > 1 ? 's' : ''} sur ${questions.length}.`}
        {progression.quiz != null ? ` Meilleur score sur cet appareil : ${progression.quiz} sur ${progression.quizSur || questions.length}.` : ''}
      </p>
      {fini ? (
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm justify-self-start" onClick={() => setChoix({})}>
          Recommencer le quiz
        </button>
      ) : null}
    </div>
  );
}
