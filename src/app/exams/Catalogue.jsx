'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DIFFICULTIES } from '@/modules/assessments/correction';
import { MATIERES, examLabel, minutes, pts } from './outils';

const EXAMENS = [
  { id: 'tout', label: 'Tout' },
  { id: 'bfem', label: 'BFEM (3e)' },
  { id: 'S1', label: 'BAC S1' },
  { id: 'S2', label: 'BAC S2' },
];
const FILTRES_MATIERE = [{ id: 'tout', label: 'Toutes les matières' }, ...Object.entries(MATIERES).map(([id, label]) => ({ id, label }))];
const PAR_LOT = 12;

function convient(item, examen, matiere) {
  if (matiere !== 'tout' && item.subject !== matiere) return false;
  if (examen === 'tout') return true;
  if (examen === 'bfem') return item.exam === 'bfem';
  return item.exam === 'bac' && (item.series || []).includes(examen);
}

function Pastille({ children, ton = 'neutre' }) {
  const tons = {
    neutre: 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]',
    bac: 'bg-[var(--sun-soft)] text-[var(--sun-ink)] border-[var(--sun-soft)]',
    bfem: 'bg-[var(--pc-soft)] text-[var(--pc)] border-[var(--pc-soft)]',
  };
  return <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${tons[ton]}`}>{children}</span>;
}

function Carte({ item }) {
  return (
    <Link
      href={`/exams/${item.id}`}
      className="block group bg-[var(--surface)] shadow-[var(--shadow)] rounded-3xl border border-[var(--line)] p-6 hover:border-[var(--lab)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--lab)] transition-colors"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <Pastille ton={item.exam}>{examLabel(item)}</Pastille>
        <Pastille>{MATIERES[item.subject]}</Pastille>
      </div>
      <h3 className="text-xl font-bold !text-[var(--ink)] mb-2 group-hover:!text-[var(--lab)]">{item.titre}</h3>
      <p className="text-sm text-[var(--muted)]">
        {item.nombre ? `${item.nombre} exercices · ` : `${DIFFICULTIES[item.niveau]} · `}
        {pts(item.points)} · environ {minutes(item.minutes)}
      </p>
      <div className="flex flex-wrap gap-2 mt-4">{item.chapitres.slice(0, 3).map((c) => <Pastille key={c}>{c}</Pastille>)}</div>
    </Link>
  );
}

const GRILLE = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5';

export default function Catalogue({ sujets, exercices, officiels }) {
  const [examen, setExamen] = useState('tout');
  const [matiere, setMatiere] = useState('tout');
  const [chapitre, setChapitre] = useState('');
  const [visibles, setVisibles] = useState(PAR_LOT);

  // Les filtres sont dans l'adresse : le bouton Retour d'un sujet les retrouve, et on peut partager un choix.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (EXAMENS.some((e) => e.id === p.get('examen'))) setExamen(p.get('examen'));
    if (MATIERES[p.get('matiere')]) setMatiere(p.get('matiere'));
    if (p.get('chapitre')) setChapitre(p.get('chapitre'));
  }, []);
  const filtrer = (valeurs) => {
    const v = { examen, matiere, chapitre: '', ...valeurs };
    setExamen(v.examen); setMatiere(v.matiere); setChapitre(v.chapitre); setVisibles(PAR_LOT);
    const p = new URLSearchParams(Object.entries(v).filter(([, x]) => x && x !== 'tout'));
    window.history.replaceState(window.history.state, '', `/exams${p.size ? `?${p}` : ''}`);
  };

  const choisis = useMemo(() => sujets.filter((m) => convient(m, examen, matiere)), [sujets, examen, matiere]);
  const banque = useMemo(() => exercices.filter((e) => convient(e, examen, matiere)), [exercices, examen, matiere]);
  const chapitres = useMemo(() => [...new Set(banque.flatMap((e) => e.chapitres))].sort((a, b) => a.localeCompare(b, 'fr')), [banque]);
  const liste = chapitre ? banque.filter((e) => e.chapitres.includes(chapitre)) : banque;
  const liens = officiels.filter((p) => convient(p, examen, matiere));

  const rangee = (options, valeur, cle, label) => (
    <div role="group" aria-label={label} className="flex flex-wrap bg-[var(--surface-2)] p-1.5 rounded-2xl gap-1">
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={valeur === o.id} onClick={() => filtrer({ [cle]: o.id })}
          className={`px-3 md:px-4 py-2 rounded-xl text-sm font-bold ${valeur === o.id ? 'bg-[var(--lab)] text-[var(--on-lab)]' : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'}`}>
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
          Des sujets blancs écrits par SymLab sur le modèle des épreuves, et des exercices rangés par chapitre du programme
          (3e, Terminales S1 et S2). Chaque résultat numérique des corrigés est vérifié par le calcul.
        </p>
      </section>

      <section className="md:sticky md:top-16 z-30 bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur border-y border-[var(--line)] py-3 mb-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-3 justify-between">
          {rangee(EXAMENS, examen, 'examen', 'Examen')}
          {rangee(FILTRES_MATIERE, matiere, 'matiere', 'Matière')}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pb-20 space-y-14">
        <section aria-labelledby="titre-blancs">
          <h2 id="titre-blancs" className="text-2xl font-bold mb-2 !text-[var(--ink)]">Sujets blancs</h2>
          <p className="text-[var(--muted)] mb-6 text-sm">{choisis.length} sujet{choisis.length > 1 ? 's' : ''} sur 20 points, à faire dans le temps de l’épreuve, puis à corriger.</p>
          <div className={GRILLE}>{choisis.map((m) => <Carte key={m.id} item={m} />)}</div>
        </section>

        <section aria-labelledby="titre-exercices">
          <h2 id="titre-exercices" className="text-2xl font-bold mb-2 !text-[var(--ink)]">Exercices par chapitre</h2>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <label htmlFor="choix-chapitre" className="text-sm font-bold text-[var(--ink)]">Chapitre</label>
            <select id="choix-chapitre" value={chapitre} onChange={(e) => filtrer({ chapitre: e.target.value })}
              className="max-w-full px-3 py-2 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)]">
              <option value="">Tous les chapitres</option>
              {chapitres.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="text-sm text-[var(--muted)]" role="status">{liste.length} exercice{liste.length > 1 ? 's' : ''}</span>
          </div>
          <div className={GRILLE}>{liste.slice(0, visibles).map((e) => <Carte key={e.id} item={e} />)}</div>
          {liste.length > visibles && (
            <button type="button" onClick={() => setVisibles((v) => v + PAR_LOT)}
              className="mt-6 px-5 py-3 rounded-xl border border-[var(--lab)] text-[var(--lab)] font-bold hover:bg-[var(--lab-soft)]">
              Voir la suite ({liste.length - visibles} exercice{liste.length - visibles > 1 ? 's' : ''})
            </button>
          )}
        </section>

        {liens.length > 0 && (
          <section aria-labelledby="titre-officiels" className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 id="titre-officiels" className="text-xl font-bold mb-2 !text-[var(--ink)]">Sujets officiels</h2>
            <p className="text-[var(--muted)] text-sm mb-4">Les sujets des examens appartiennent à leurs éditeurs : ils se consultent sur leur site.</p>
            <ul className="space-y-2 text-sm">
              {liens.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-[var(--lab)] underline underline-offset-4">
                    {examLabel(p)} · {MATIERES[p.subject]} · {p.session}
                  </a>{' '}
                  <span className="text-[var(--muted)]">({p.publisher})</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
