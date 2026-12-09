'use client';

// Préparer le BFEM et le BAC : sujets blancs et exercices de la banque SymLab
// (module assessments), corrigés et vérifiés. Les sujets officiels sont cités par un lien.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import RichText from '@/components/RichText';
import { findItem, SUBJECTS } from '@/modules/academic';
import {
  DIFFICULTIES, EXERCISES, MOCK_EXAMS, OFFICIAL_PAPERS, checkAnswer, durationOf, exercisesOf, pointsOfExercise,
} from '@/modules/assessments';
import { isPublished } from '@/modules/content';

const EXAM_FILTERS = [
  { id: 'tout', label: 'Tout' },
  { id: 'bfem', label: 'BFEM (3e)' },
  { id: 'S1', label: 'BAC S1' },
  { id: 'S2', label: 'BAC S2' },
];
const SUBJECT_FILTERS = [{ id: 'tout', label: 'Toutes les matières' }, ...Object.entries(SUBJECTS).map(([id, s]) => ({ id, label: s.label }))];

const fmt = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const pts = (n) => `${fmt(n)} pt${n > 1 ? 's' : ''}`;
const minutes = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}` : `${m} min`);

function examLabel(item) {
  if (item.exam === 'bfem') return 'BFEM';
  return `BAC ${(item.series || []).join('-')}`;
}

function matches(item, exam, subject) {
  if (subject !== 'tout' && item.subject !== subject) return false;
  if (exam === 'tout') return true;
  if (exam === 'bfem') return item.exam === 'bfem';
  return item.exam === 'bac' && (item.series || []).includes(exam);
}

function chapterTitles(refs) {
  return [...new Set(refs.map((r) => findItem(r)?.item.title).filter(Boolean))];
}

function Pills({ children }) {
  return <div className="flex flex-wrap gap-2 mt-4">{children}</div>;
}

function Pill({ children, tone = 'neutral' }) {
  const tones = {
    neutral: 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]',
    bac: 'bg-[var(--sun-soft)] text-[var(--sun-ink)] border-[var(--sun-soft)]',
    bfem: 'bg-[var(--pc-soft)] text-[var(--pc)] border-[var(--pc-soft)]',
  };
  return <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${tones[tone]}`}>{children}</span>;
}

function Card({ item, kind, onOpen }) {
  const exs = kind === 'mock' ? exercisesOf(item) : [item];
  const total = exs.reduce((t, e) => t + pointsOfExercise(e), 0);
  const duration = kind === 'mock' ? durationOf(item) : item.duration;
  const chapters = chapterTitles(exs.flatMap((e) => e.refs));
  return (
    <button
      type="button"
      onClick={() => onOpen({ kind, item })}
      className="text-left group bg-[var(--surface)] shadow-[var(--shadow)] rounded-3xl border border-[var(--line)] p-6 hover:border-[var(--lab)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--lab)] transition-colors"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <Pill tone={item.exam === 'bac' ? 'bac' : 'bfem'}>{examLabel(item)}</Pill>
        <Pill>{SUBJECTS[item.subject].label}</Pill>
      </div>
      <h3 className="text-xl font-bold !text-[var(--ink)] mb-2 group-hover:!text-[var(--lab)]">{item.title}</h3>
      <p className="text-sm text-[var(--muted)]">
        {kind === 'mock' ? `${exs.length} exercices · ` : `${DIFFICULTIES[item.difficulty]} · `}
        {pts(total)} · environ {minutes(duration)}
      </p>
      <Pills>{chapters.slice(0, 3).map((c) => <Pill key={c}>{c}</Pill>)}</Pills>
    </button>
  );
}

const FEEDBACK = {
  juste: { text: 'Juste !', className: 'text-[var(--ok)]' },
  faux: { text: 'Pas encore : vérifie ton calcul, puis réessaie.', className: 'text-[var(--bad)]' },
  illisible: { text: 'Écris un nombre, par exemple 4,8 ou 37/80 ou 5,76×10^6.', className: 'text-[var(--bad)]' },
};

function Question({ exId, q, index, showCorrection, results, setResult }) {
  const [input, setInput] = useState('');
  const key = `${exId}:${q.id}`;
  const result = results[key];
  const inputId = `rep-${exId}-${q.id}`;
  return (
    <li className="py-4 border-t border-[var(--line)]">
      <div className="flex gap-3 items-baseline">
        <span className="font-bold text-[var(--lab)] shrink-0">{q.id.length <= 3 ? q.id : index + 1}.</span>
        <div className="flex-1 min-w-0">
          <RichText className="text-[var(--ink)] leading-relaxed">{q.text}</RichText>
          <span className="text-xs text-[var(--muted)]">({pts(q.points)})</span>
          {q.answer && !showCorrection && (
            <form
              className="mt-3 flex flex-wrap items-center gap-2"
              onSubmit={(e) => { e.preventDefault(); setResult(key, checkAnswer(q, input).status); }}
            >
              <label htmlFor={inputId} className="text-sm text-[var(--muted)]">
                {q.answer.label ? `${q.answer.label} =` : 'Ta réponse :'}
              </label>
              <input
                id={inputId}
                inputMode="decimal"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-32 px-3 py-2 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] focus:border-[var(--lab)] outline-none"
              />
              {q.answer.unit && <span className="text-sm text-[var(--muted)]">{q.answer.unit}</span>}
              <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--lab)] text-[var(--on-lab)] text-sm font-bold">Vérifier</button>
              <span role="status" className={`text-sm font-medium ${FEEDBACK[result]?.className || ''}`}>{FEEDBACK[result]?.text || ''}</span>
            </form>
          )}
          {showCorrection && (
            <div className="mt-3 p-4 rounded-xl bg-[var(--lab-soft)] border border-[var(--lab-soft)]">
              <RichText className="text-[var(--ink)] leading-relaxed">{q.solution}</RichText>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

function Exercise({ ex, number, showCorrection, results, setResult }) {
  return (
    <section className="mb-10" aria-labelledby={`ex-${ex.id}`}>
      <h3 id={`ex-${ex.id}`} className="text-xl font-bold !text-[var(--ink)] mb-1">
        {number ? `Exercice ${number} — ` : ''}{ex.title} <span className="text-sm font-medium text-[var(--muted)]">({pts(pointsOfExercise(ex))})</span>
      </h3>
      <p className="text-xs text-[var(--muted)] mb-3">Programme : {chapterTitles(ex.refs).join(' ; ')}</p>
      {ex.statement && <RichText className="text-[var(--ink)] leading-relaxed">{ex.statement}</RichText>}
      <ol className="mt-2 list-none p-0">
        {ex.questions.map((q, i) => (
          <Question key={q.id} exId={ex.id} q={q} index={i} showCorrection={showCorrection} results={results} setResult={setResult} />
        ))}
      </ol>
    </section>
  );
}

function Viewer({ open, onClose }) {
  const [showCorrection, setShowCorrection] = useState(false);
  const [results, setResults] = useState({});
  const closeRef = useRef(null);
  const { kind, item } = open;
  const exs = kind === 'mock' ? exercisesOf(item) : [item];
  const auto = exs.flatMap((e) => e.questions.filter((q) => q.answer).map((q) => `${e.id}:${q.id}`));
  const right = auto.filter((k) => results[k] === 'juste').length;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const tab = (value, label) => (
    <button
      type="button"
      aria-pressed={showCorrection === value}
      onClick={() => setShowCorrection(value)}
      className={`flex-1 md:flex-none px-5 py-2 rounded-lg text-sm font-bold ${showCorrection === value ? 'bg-[var(--lab)] text-[var(--on-lab)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-stretch md:items-center justify-center md:p-8">
      <div className="absolute inset-0 bg-[rgb(13_27_51_/_0.6)]" onClick={onClose} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="sujet-titre" className="relative w-full max-w-4xl md:h-[88vh] bg-[var(--surface)] md:rounded-3xl border border-[var(--line)] flex flex-col overflow-hidden">
        <header className="flex items-start justify-between gap-4 px-5 md:px-8 py-4 border-b border-[var(--line)]">
          <div>
            <h2 id="sujet-titre" className="text-lg md:text-xl font-bold !text-[var(--ink)]">{item.title}</h2>
            <p className="text-sm text-[var(--muted)]">
              {examLabel(item)} · {SUBJECTS[item.subject].label} · {pts(exs.reduce((t, e) => t + pointsOfExercise(e), 0))} · environ {minutes(kind === 'mock' ? durationOf(item) : item.duration)}
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer" className="w-10 h-10 shrink-0 rounded-full bg-[var(--surface-2)] text-[var(--ink)] hover:bg-[var(--line)]">✕</button>
        </header>
        <div className="flex gap-1 p-1.5 mx-5 md:mx-8 mt-4 bg-[var(--surface-2)] rounded-xl border border-[var(--line)] self-stretch md:self-start">
          {tab(false, 'Sujet')}
          {tab(true, 'Corrigé')}
        </div>
        <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6">
          {!showCorrection && auto.length > 0 && (
            <p className="mb-6 text-sm text-[var(--muted)]">
              Cherche d’abord sur ta feuille. Les résultats numériques peuvent être vérifiés ici : {right} / {auto.length} juste{right > 1 ? 's' : ''}.
            </p>
          )}
          {exs.map((ex, i) => (
            <Exercise key={ex.id} ex={ex} number={kind === 'mock' ? i + 1 : null} showCorrection={showCorrection}
              results={results} setResult={(k, v) => setResults((r) => ({ ...r, [k]: v }))} />
          ))}
          <p className="text-xs text-[var(--muted)] border-t border-[var(--line)] pt-4">
            Sujet d’entraînement original SymLab, conforme au programme officiel ; ce n’est pas un sujet officiel. Une erreur ? Signale-la à ton professeur ou à l’équipe SymLab.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ExamsPage() {
  const [exam, setExam] = useState('tout');
  const [subject, setSubject] = useState('tout');
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  const mocks = useMemo(() => MOCK_EXAMS.filter((m) => isPublished(m) && matches(m, exam, subject)), [exam, subject]);
  const exercises = useMemo(() => EXERCISES.filter((e) => isPublished(e) && matches(e, exam, subject)), [exam, subject]);
  const official = OFFICIAL_PAPERS.filter((p) => matches(p, exam, subject));

  const filterRow = (options, value, set, label) => (
    <div role="group" aria-label={label} className="flex flex-wrap bg-[var(--surface-2)] p-1.5 rounded-2xl gap-1">
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => set(o.id)}
          className={`px-4 py-2 rounded-xl text-sm font-bold ${value === o.id ? 'bg-[var(--lab)] text-[var(--on-lab)]' : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-12 px-4 max-w-5xl mx-auto text-center">
        <p className="inline-block px-4 py-2 rounded-full bg-[var(--lab-soft)] border border-[var(--line)] text-sm text-[var(--lab-strong)] mb-6">Sujets d’entraînement corrigés</p>
        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight !text-[var(--ink)]">Préparer le BFEM et le BAC</h1>
        <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto leading-relaxed">
          Des sujets blancs au format des épreuves officielles et des exercices rattachés au programme du Sénégal
          (3e, Terminales S1 et S2). Chaque résultat numérique des corrigés est vérifié par le calcul.
        </p>
      </section>

      <section className="sticky top-16 z-30 bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur border-y border-[var(--line)] py-3 mb-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-3 justify-between">
          {filterRow(EXAM_FILTERS, exam, setExam, 'Examen')}
          {filterRow(SUBJECT_FILTERS, subject, setSubject, 'Matière')}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pb-20 space-y-14">
        <section aria-labelledby="titre-blancs">
          <h2 id="titre-blancs" className="text-2xl font-bold mb-2 !text-[var(--ink)]">Sujets blancs</h2>
          <p className="text-[var(--muted)] mb-6 text-sm">Un sujet complet, sur 20 points, à faire dans le temps de l’épreuve.</p>
          {mocks.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {mocks.map((m) => <Card key={m.id} item={m} kind="mock" onOpen={setOpen} />)}
            </div>
          ) : <p className="text-[var(--muted)]">Pas encore de sujet blanc pour ce choix : entraîne-toi avec les exercices ci-dessous.</p>}
        </section>

        <section aria-labelledby="titre-exercices">
          <h2 id="titre-exercices" className="text-2xl font-bold mb-2 !text-[var(--ink)]">Exercices par chapitre</h2>
          <p className="text-[var(--muted)] mb-6 text-sm">{exercises.length} exercice{exercises.length > 1 ? 's' : ''}, du plus simple au type examen.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {exercises.map((e) => <Card key={e.id} item={e} kind="exercise" onOpen={setOpen} />)}
          </div>
        </section>

        {official.length > 0 && (
          <section aria-labelledby="titre-officiels" className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 id="titre-officiels" className="text-xl font-bold mb-2 !text-[var(--ink)]">Sujets officiels</h2>
            <p className="text-[var(--muted)] text-sm mb-4">Les sujets des examens appartiennent à leurs éditeurs : ils se consultent sur leur site.</p>
            <ul className="space-y-2 text-sm">
              {official.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-[var(--lab)] underline underline-offset-4">
                    {examLabel(p)} · {SUBJECTS[p.subject].label} · {p.session}
                  </a>{' '}
                  <span className="text-[var(--muted)]">({p.publisher})</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {open && <Viewer key={`${open.kind}-${open.item.id}`} open={open} onClose={close} />}
    </div>
  );
}
