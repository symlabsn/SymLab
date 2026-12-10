'use client';
// Experiment Evaluation Engine (vue) : questions d'analyse corrigées à partir des mesures de
// l'élève, conclusion rédigée, puis « À retenir » une fois la conclusion écrite.
import { useStore } from 'zustand';
import { CircleCheck, CircleX, GraduationCap, Hourglass } from 'lucide-react';
import { corriger } from '@/lab-engine/core/evaluation';

function Retour({ etat, attendu, explication }) {
  if (etat === 'sans-reponse') return null;
  if (etat === 'en-attente') {
    return (
      <p className="an-retour an-retour--attente">
        <Hourglass size={15} aria-hidden="true" /> Enregistre d’abord assez de mesures : la réponse est vérifiée avec tes propres valeurs.
      </p>
    );
  }
  return (
    <p className={`an-retour an-retour--${etat}`} role="status">
      {etat === 'juste' ? <CircleCheck size={15} aria-hidden="true" /> : <CircleX size={15} aria-hidden="true" />}
      <span>
        <strong>{etat === 'juste' ? 'Juste. ' : 'Pas tout à fait. '}</strong>
        {etat === 'fausse' && attendu ? `Valeur attendue d’après tes mesures : ${attendu}. ` : ''}
        {explication}
      </span>
    </p>
  );
}

export default function Analyse({ exp, store }) {
  const reponses = useStore(store, (s) => s.reponses);
  const conclusion = useStore(store, (s) => s.conclusion);
  useStore(store, (s) => s.mesures);
  const s = store.getState();
  return (
    <div className="an">
      <ol className="an-questions">
        {exp.questions.map((q) => {
          const c = corriger(q, reponses[q.id], s);
          return (
            <li key={q.id} className="an-question" data-question={q.id}>
              <p className="an-enonce">{q.question}</p>
              {q.type === 'choix' ? (
                <div className="an-options">
                  {q.options.map((o, i) => (
                    <label key={o} className="gd-choix">
                      <input type="radio" name={`q-${q.id}`} checked={reponses[q.id] === String(i)} onChange={() => store.getState().repondre(q.id, String(i))} />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <label className="gd-reponse">
                  <span className="sr-only">Ta réponse</span>
                  <input inputMode="decimal" value={reponses[q.id] ?? ''} onChange={(e) => store.getState().repondre(q.id, e.target.value)} placeholder="ta valeur" />
                  <span>{q.unite}</span>
                </label>
              )}
              <Retour etat={c.etat} attendu={c.attendu} explication={q.explication} />
            </li>
          );
        })}
      </ol>
      <label className="an-conclusion">
        <span>Ta conclusion (réponds à la problématique)</span>
        <textarea rows={4} value={conclusion} maxLength={1200} onChange={(e) => store.getState().ecrire('conclusion', e.target.value)} placeholder="D’après mes mesures, …" />
      </label>
      {conclusion.trim().length >= 30 ? (
        <div className="an-retenir">
          <GraduationCap size={22} aria-hidden="true" />
          <p>
            <strong>À retenir : </strong>
            {exp.conclusionAttendue}
          </p>
        </div>
      ) : (
        <p className="gd-note">« À retenir » s’affiche quand ta conclusion est écrite, pour que tu la compares.</p>
      )}
    </div>
  );
}
