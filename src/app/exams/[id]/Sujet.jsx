'use client';

// Un sujet d'examen : l'élève cherche sur sa feuille, vérifie ses résultats, puis lit le corrigé
// et se note. Le sujet et le corrigé s'impriment.
import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft, Printer } from 'lucide-react';
import Texte from '@/components/chapitre/Texte';
import { checkAnswer, gradeAttempt, isAuto, pointsOfExercise } from '@/modules/assessments/correction';
import Figure from '../Figure';
import { MATIERES, examLabel, minutes, note, pts } from '../outils';

const RETOURS = {
  juste: { texte: 'Juste !', className: 'text-[var(--ok)]' },
  faux: { texte: 'Pas encore : vérifie ton calcul, puis réessaie.', className: 'text-[var(--bad)]' },
  illisible: { texte: 'Écris un nombre, par exemple 4,8 ou 37/80 ou 5,76×10^6.', className: 'text-[var(--bad)]' },
};
const RETOUR_CHOIX = { faux: 'Pas encore : relis la question, puis réessaie.', illisible: 'Choisis d’abord une réponse.' };
const LETTRES = 'ABCDEF';
const PARTS = [[0, '0'], [0.5, 'la moitié'], [1, 'tout']];

function ReponseNombre({ q, cle, saisie, retour, repondre }) {
  const [valeur, setValeur] = useState(saisie ?? '');
  const id = `rep-${cle}`;
  return (
    <form className="no-print mt-3 flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); repondre(valeur); }}>
      <label htmlFor={id} className="text-sm text-[var(--muted)]">{q.answer.label ? `${q.answer.label} =` : 'Ta réponse :'}</label>
      <input id={id} inputMode="decimal" autoComplete="off" value={valeur} onChange={(e) => setValeur(e.target.value)}
        className="w-32 px-3 py-2 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] focus:border-[var(--lab)] outline-none" />
      {q.answer.unit && <span className="text-sm text-[var(--muted)]">{q.answer.unit}</span>}
      <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--lab)] text-[var(--on-lab)] text-sm font-bold">Vérifier</button>
      <span role="status" className={`text-sm font-medium ${RETOURS[retour]?.className || ''}`}>{RETOURS[retour]?.texte || ''}</span>
    </form>
  );
}

function ReponseChoix({ q, cle, saisie, retour, repondre }) {
  const [choisi, setChoisi] = useState(Number.isInteger(saisie) ? saisie : null);
  return (
    <form className="mt-3" onSubmit={(e) => { e.preventDefault(); repondre(choisi); }}>
      <fieldset className={`grid gap-2 border-0 p-0 m-0 ${q.choix.options.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
        <legend className="sr-only">Une seule réponse est juste</legend>
        {q.choix.options.map((o, i) => (
          <label key={o} className={`flex gap-2 items-baseline px-3 py-2 rounded-lg border cursor-pointer ${choisi === i ? 'border-[var(--lab)] bg-[var(--lab-soft)]' : 'border-[var(--line)]'}`}>
            <input type="radio" className="no-print" name={`rep-${cle}`} checked={choisi === i} onChange={() => setChoisi(i)} />
            <span className="font-bold">{LETTRES[i]}.</span>
            <Texte inline>{o}</Texte>
          </label>
        ))}
      </fieldset>
      <div className="no-print mt-2 flex flex-wrap items-center gap-2">
        <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--lab)] text-[var(--on-lab)] text-sm font-bold">Vérifier</button>
        <span role="status" className={`text-sm font-medium ${RETOURS[retour]?.className || ''}`}>{RETOUR_CHOIX[retour] || RETOURS[retour]?.texte || ''}</span>
      </div>
    </form>
  );
}

function AutoNote({ q, cle, part, noter }) {
  return (
    <fieldset className="no-print mt-3 flex flex-wrap items-center gap-2 border-0 p-0 m-0">
      <legend className="sr-only">Points obtenus à la question {q.id}</legend>
      <span className="text-sm text-[var(--muted)]" aria-hidden="true">J’ai réussi :</span>
      {PARTS.map(([v, label]) => (
        <label key={v} className={`px-3 py-1.5 rounded-lg border text-sm font-bold cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--lab)] ${part === v ? 'bg-[var(--lab)] text-[var(--on-lab)] border-[var(--lab)]' : 'border-[var(--line)] text-[var(--ink)]'}`}>
          <input type="radio" className="sr-only" name={`note-${cle}`} checked={part === v} onChange={() => noter(v)} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

function Question({ exId, q, corrige, reponse = {}, changer }) {
  const cle = `${exId}-${q.id}`;
  const Reponse = q.choix ? ReponseChoix : ReponseNombre;
  return (
    <li className="py-4 border-t border-[var(--line)]">
      <div className="flex gap-3 items-baseline">
        <span className="font-bold text-[var(--lab)] shrink-0">{q.id}.</span>
        <div className="flex-1 min-w-0">
          <Texte>{q.text}</Texte>
          <Figure figure={q.figure} />
          <span className="text-xs text-[var(--muted)]">({pts(q.points)})</span>
          {isAuto(q) && !corrige && (
            <Reponse q={q} cle={cle} saisie={reponse.input} retour={reponse.retour}
              repondre={(input) => changer({ input, retour: checkAnswer(q, input).status })} />
          )}
          {corrige && (
            <div className="mt-3 p-4 rounded-xl bg-[var(--lab-soft)] border border-[var(--lab-soft)]">
              {q.choix && <p className="font-bold mb-2">Réponse {LETTRES[q.choix.correct]} : <Texte inline>{q.choix.options[q.choix.correct]}</Texte></p>}
              <Texte>{q.solution}</Texte>
              <Figure figure={q.figureCorrige} />
              {reponse.retour
                ? <p className={`no-print mt-2 text-sm font-bold ${reponse.retour === 'juste' ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>{reponse.retour === 'juste' ? 'Ta réponse était juste.' : 'Ta réponse n’était pas juste.'}</p>
                : <AutoNote q={q} cle={cle} part={reponse.self} noter={(self) => changer({ ...reponse, self })} />}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

/** Énoncé et sa figure, placée à la ligne « [figure] » du texte, ou à la fin. */
function Enonce({ texte, figure }) {
  const [avant, apres] = texte.split('\n\n[figure]\n');
  return (
    <>
      <Texte>{avant}</Texte>
      <Figure figure={figure} />
      <Texte>{apres}</Texte>
    </>
  );
}

export default function Sujet({ entete, exercices, sujetsLies }) {
  const [corrige, setCorrige] = useState(false);
  const [reponses, setReponses] = useState({});
  const total = exercices.reduce((t, e) => t + pointsOfExercise(e), 0);
  const notes = exercices.map((e) => gradeAttempt(e, reponses[e.id]));
  const obtenu = notes.reduce((t, r) => t + r.score, 0);
  const autos = exercices.flatMap((e) => e.questions.filter(isAuto).map((q) => reponses[e.id]?.[q.id]?.retour));
  const justes = autos.filter((r) => r === 'juste').length;
  const restantes = notes.flatMap((r) => r.details).filter((d) => d.mode === 'auto-evaluation' && d.status === 'sans-reponse').length;
  const changer = (exId, qId, r) => setReponses((tout) => ({ ...tout, [exId]: { ...tout[exId], [qId]: r } }));

  const onglet = (valeur, label) => (
    <button type="button" aria-pressed={corrige === valeur} onClick={() => setCorrige(valeur)}
      className={`flex-1 md:flex-none px-5 py-2 rounded-lg text-sm font-bold ${corrige === valeur ? 'bg-[var(--lab)] text-[var(--on-lab)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}>
      {label}
    </button>
  );
  const filtre = entete.exam === 'bfem' ? 'bfem' : entete.series[0];

  return (
    <div className="exam-page max-w-4xl mx-auto px-4 pt-28 pb-16">
      <Link href={`/exams?examen=${filtre}&matiere=${entete.subject}`} className="no-print inline-flex items-center gap-1 text-sm font-bold text-[var(--lab)] mb-4">
        <ChevronLeft size={16} aria-hidden="true" /> Tous les sujets
      </Link>
      <header className="mb-6">
        <h1 className="text-2xl md:text-4xl font-black !text-[var(--ink)] mb-2">{entete.titre}</h1>
        <p className="text-[var(--muted)]">
          {examLabel(entete)} · {MATIERES[entete.subject]} · {pts(total + entete.communication)}
          {entete.duree ? ` · durée de l’épreuve : ${entete.duree}` : ` · environ ${minutes(entete.minutes)}`}
          {entete.coefficient ? ` · coefficient ${entete.coefficient}` : ''}
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">Sujet d’entraînement écrit par SymLab. Ce n’est pas un sujet officiel.</p>
      </header>

      <div className="no-print flex flex-wrap gap-3 items-center mb-6">
        <div className="flex gap-1 p-1.5 bg-[var(--surface-2)] rounded-xl border border-[var(--line)] flex-1 md:flex-none">
          {onglet(false, 'Sujet')}
          {onglet(true, 'Corrigé')}
        </div>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm font-bold text-[var(--ink)] hover:border-[var(--lab)]">
          <Printer size={16} aria-hidden="true" /> Imprimer
        </button>
      </div>

      <div className="exam-carte bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-[var(--shadow)] px-5 md:px-8 py-6">
        <p className="no-print mb-6 text-sm text-[var(--muted)]">
          {corrige
            ? 'Compare avec ta feuille et note-toi à chaque question : ta note se calcule en bas de la page.'
            : <>Cherche d’abord sur ta feuille.{autos.length > 0 && ` Tu peux vérifier tes réponses ici : ${justes} / ${autos.length} juste${justes > 1 ? 's' : ''}.`}</>}
        </p>
        {exercices.map((ex, i) => (
          <section key={ex.id} className="mb-10" aria-labelledby={`ex-${ex.id}`}>
            <h2 id={`ex-${ex.id}`} className="text-xl font-bold !text-[var(--ink)] mb-1">
              {entete.estSujet ? `Exercice ${i + 1} — ` : ''}{ex.title} <span className="text-sm font-medium text-[var(--muted)]">({pts(pointsOfExercise(ex))})</span>
            </h2>
            <p className="no-print text-xs text-[var(--muted)] mb-3">
              Pour réviser :{' '}
              {ex.chapitres.map((c, j) => (
                <span key={c.titre}>{j > 0 && ' ; '}{c.href ? <Link href={c.href} className="text-[var(--lab)] underline underline-offset-2">{c.titre}</Link> : c.titre}</span>
              ))}
            </p>
            <Enonce texte={ex.statement} figure={ex.figure} />
            <ol className="mt-2 list-none p-0">
              {ex.questions.map((q) => (
                <Question key={q.id} exId={ex.id} q={q} corrige={corrige} reponse={reponses[ex.id]?.[q.id]} changer={(r) => changer(ex.id, q.id, r)} />
              ))}
            </ol>
          </section>
        ))}
        {entete.communication > 0 && (
          <p className="text-sm text-[var(--muted)] border-t border-[var(--line)] pt-4 mb-4">
            {pts(entete.communication)} : plan, qualité de l’expression et présentation de la copie (à faire noter par ton professeur).
          </p>
        )}
        {corrige && (
          <p role="status" className="no-print rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] p-4 font-bold">
            Ma note : {note(obtenu)} / {note(total)}
            {restantes > 0 && <span className="font-medium"> · {restantes} question{restantes > 1 ? 's' : ''} à noter</span>}
          </p>
        )}
        <p className="text-xs text-[var(--muted)] mt-4">Une erreur dans un corrigé ? Signale-la à ton professeur ou à l’équipe SymLab.</p>
      </div>

      {sujetsLies.length > 0 && (
        <p className="no-print mt-6 text-sm text-[var(--muted)]">
          Cet exercice fait partie de :{' '}
          {sujetsLies.map((s, i) => <span key={s.id}>{i > 0 && ' ; '}<Link href={`/exams/${s.id}`} className="text-[var(--lab)] underline underline-offset-2">{s.titre}</Link></span>)}
        </p>
      )}
    </div>
  );
}
