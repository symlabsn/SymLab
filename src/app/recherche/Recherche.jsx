'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Search } from 'lucide-react';
import { NAV_PRINCIPALE } from '@/components/navigation';
import { courses } from '@/app/courses/courseData';
import { simulationsCurriculum } from '@/app/simulations/curriculum';
import { SANS_FICHE } from '@/app/simulations/sansFiche';
import { TP_COLLEGE } from '@/app/bibliotheque/classes';

const sansAccents = (t) =>
  String(t || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

// Index construit une fois : rubriques, chapitres du programme, cours, simulations du
// catalogue (celles qui ont une fiche), enquêtes du labo et TP guidés du collège. Les
// chapitres, les cours et les TP portent leurs classes et leurs matières (filtres).
function construireIndex({ enquetes, chapitres, coursClasses, filtres }) {
  const index = [];
  const pages = [
    ...NAV_PRINCIPALE.map(({ href, label }) => ({ href, titre: label })),
    { href: '/espace', titre: 'Mon espace', detail: 'Progrès, activités et badges' },
    { href: '/labo', titre: 'Labo d’investigation', detail: 'Enquêtes, mesures et graphiques' },
    { href: '/labo/cahier', titre: 'Mon cahier de labo' },
    { href: '/simulations', titre: 'Simulations 3D', detail: 'Catalogue du collège et du lycée' },
    { href: '/exams', titre: 'Sujets blancs', detail: 'BFEM et BAC' },
  ];
  pages.forEach((p) => index.push({ type: 'Rubrique', ...p }));

  chapitres.forEach((ch) => index.push(ch));

  courses.forEach((c) =>
    index.push({
      type: 'Cours',
      href: c.link || `/courses?course=${c.id}`,
      titre: c.title,
      detail: [c.level, c.description].filter(Boolean).join(' · '),
      classes: coursClasses[c.id]?.classes,
      matieres: coursClasses[c.id]?.matieres,
    }),
  );

  Object.values(simulationsCurriculum).forEach((cycle) => {
    if (!cycle?.levels) return;
    Object.values(cycle.levels).forEach((niveau) =>
      Object.values(niveau.subjects || {}).forEach((matiere) =>
        (matiere.simulations || []).forEach((s) => {
          if (SANS_FICHE.has(s.id)) return;
          index.push({
            type: 'Simulation',
            href: `/simulations/${s.id}`,
            titre: s.title,
            detail: `${niveau.title} · ${s.description || ''}`,
            mots: (s.tags || []).join(' '),
          });
        }),
      ),
    );
  });

  enquetes.forEach((e) =>
    index.push({ type: 'Labo', href: `/labo/${e.id}`, titre: e.title, detail: `Enquête · ${e.levels.join(', ')}` }),
  );

  const matiereDeTeinte = Object.fromEntries(filtres.matieres.map((m) => [m.teinte, m.id]));
  TP_COLLEGE.forEach((t) =>
    index.push({
      type: 'TP guidé',
      href: `/bibliotheque?cycle=college&classe=${t.classe}&matiere=${t.matiere}&tp=${t.id}`,
      titre: t.titre,
      detail: `Collège · ${t.classe}`,
      classes: [t.classe],
      matieres: [matiereDeTeinte[t.matiere]],
    }),
  );

  // Une même simulation peut figurer dans deux listes du catalogue : on garde la première.
  const vus = new Set();
  return index
    .filter((e) => (vus.has(e.href) ? false : vus.add(e.href)))
    .map((e) => ({ ...e, texte: sansAccents(`${e.titre} ${e.detail || ''} ${e.mots || ''} ${e.type}`) }));
}

const TYPES = [
  { id: '', label: 'Tout' },
  { id: 'Chapitre', label: 'Chapitres' },
  { id: 'Cours', label: 'Cours' },
  { id: 'Simulation', label: 'Simulations' },
  { id: 'Labo', label: 'Labo' },
  { id: 'TP guidé', label: 'TP guidés' },
  { id: 'Rubrique', label: 'Rubriques' },
];
const MAX = 60;

export default function Recherche({ q, initial = {}, enquetes, chapitres = [], coursClasses = {}, filtres }) {
  const [saisie, setSaisie] = useState(q || '');
  const [classe, setClasse] = useState(filtres.classes.some((c) => c.id === initial.classe) ? initial.classe : '');
  const [matiere, setMatiere] = useState(filtres.matieres.some((m) => m.id === initial.matiere) ? initial.matiere : '');
  const [type, setType] = useState(TYPES.some((t) => t.id === initial.type) ? initial.type : '');
  const [statut, setStatut] = useState(filtres.statuts.some((x) => x.id === initial.statut) ? initial.statut : '');
  const index = useMemo(
    () => construireIndex({ enquetes, chapitres, coursClasses, filtres }),
    [enquetes, chapitres, coursClasses, filtres],
  );
  const libelleStatut = useMemo(() => Object.fromEntries(filtres.statuts.map((x) => [x.id, x.label])), [filtres]);
  const mots = sansAccents(saisie)
    .split(/\s+/)
    .filter((m) => m.length > 1);
  const filtre = !!(classe || matiere || type || statut);
  const tous = mots.length || filtre
    ? index.filter(
        (e) =>
          mots.every((m) => e.texte.includes(m)) &&
          (!type || e.type === type) &&
          (!classe || (e.classes || []).includes(classe)) &&
          (!matiere || (e.matieres || []).includes(matiere)) &&
          (!statut || e.statut === statut),
      )
    : [];
  const resultats = tous.slice(0, MAX);

  // L'adresse garde la recherche et les filtres : on peut la partager ou y revenir.
  useEffect(() => {
    const p = new URLSearchParams(Object.entries({ q: saisie.trim(), classe, matiere, type, statut }).filter(([, v]) => v));
    const url = p.toString() ? `/recherche?${p}` : '/recherche';
    if (window.location.pathname + window.location.search !== url) window.history.replaceState(null, '', url);
  }, [saisie, classe, matiere, type, statut]);

  return (
    <>
      <form role="search" className="rech-form" onSubmit={(e) => e.preventDefault()}>
        <Search size={20} aria-hidden="true" />
        <input
          type="search"
          name="q"
          value={saisie}
          onChange={(e) => setSaisie(e.target.value)}
          placeholder="Un chapitre, une simulation, une enquête…"
          aria-label="Rechercher sur SymLab"
          autoFocus={!q && !filtre}
        />
      </form>

      <div className="rech-filtres" role="group" aria-label="Filtres">
        <label>
          <span>Classe</span>
          <select className="input-sym" value={classe} onChange={(e) => setClasse(e.target.value)}>
            <option value="">Toutes les classes</option>
            {filtres.classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Matière</span>
          <select className="input-sym" value={matiere} onChange={(e) => setMatiere(e.target.value)}>
            <option value="">Toutes les matières</option>
            {filtres.matieres.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Statut des chapitres</span>
          <select className="input-sym" value={statut} onChange={(e) => setStatut(e.target.value)}>
            <option value="">Tous les statuts</option>
            {filtres.statuts.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="chips rech-types" role="group" aria-label="Type de résultat">
        {TYPES.map((t) => (
          <button key={t.id || 'tout'} type="button" className="chip" aria-pressed={type === t.id} onClick={() => setType(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {(classe || matiere || statut) && (
        <p className="rech-aide">
          Les filtres de classe, de matière et de statut ne gardent que les chapitres, les cours et les TP guidés qui les portent.{' '}
          <button
            type="button"
            className="rech-effacer"
            onClick={() => {
              setClasse('');
              setMatiere('');
              setStatut('');
              setType('');
            }}
          >
            Effacer les filtres
          </button>
        </p>
      )}

      <section className="rub-section" aria-live="polite" aria-label="Résultats">
        {!mots.length && !filtre ? (
          <p>Tape au moins un mot, par exemple « Pythagore », « cellule », « Ohm » ou « décimaux », ou choisis une classe et une matière.</p>
        ) : resultats.length === 0 ? (
          <p>Aucun résultat{saisie.trim() ? ` pour « ${saisie.trim()} »` : ''} avec ces filtres.</p>
        ) : (
          <>
            <p>
              {tous.length} résultat{tous.length > 1 ? 's' : ''}
              {tous.length > MAX ? ` (les ${MAX} premiers)` : ''}
            </p>
            <div className="grid gap-2">
              {resultats.map((r) => (
                <Link key={r.href} href={r.href} className="rub-lien">
                  <span>
                    <span className="tag neutral rech-type">{r.type}</span> {r.titre}
                    {r.statut ? <span className={`rech-statut${r.statut === 'not_started' ? '' : ' rech-statut-actif'}`}>{libelleStatut[r.statut]}</span> : null}
                    {r.detail && <small>{r.detail}</small>}
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
