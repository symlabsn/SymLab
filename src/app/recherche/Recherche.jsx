'use client';

import { useMemo, useState } from 'react';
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

// Index construit une fois : rubriques, cours, simulations du catalogue (celles qui ont une
// fiche), enquêtes du labo et TP guidés du collège.
function construireIndex(enquetes) {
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

  courses.forEach((c) =>
    index.push({
      type: 'Cours',
      href: c.link || `/courses?course=${c.id}`,
      titre: c.title,
      detail: [c.level, c.description].filter(Boolean).join(' · '),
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

  TP_COLLEGE.forEach((t) =>
    index.push({
      type: 'TP guidé',
      href: `/bibliotheque?cycle=college&classe=${t.classe}&matiere=${t.matiere}&tp=${t.id}`,
      titre: t.titre,
      detail: `Collège · ${t.classe}`,
    }),
  );

  // Une même simulation peut figurer dans deux listes du catalogue : on garde la première.
  const vus = new Set();
  return index
    .filter((e) => (vus.has(e.href) ? false : vus.add(e.href)))
    .map((e) => ({ ...e, texte: sansAccents(`${e.titre} ${e.detail || ''} ${e.mots || ''} ${e.type}`) }));
}

export default function Recherche({ q, enquetes }) {
  const [saisie, setSaisie] = useState(q || '');
  const index = useMemo(() => construireIndex(enquetes), [enquetes]);
  const mots = sansAccents(saisie)
    .split(/\s+/)
    .filter((m) => m.length > 1);
  const resultats = mots.length ? index.filter((e) => mots.every((m) => e.texte.includes(m))).slice(0, 60) : [];

  return (
    <>
      <form
        role="search"
        className="rech-form"
        onSubmit={(e) => {
          e.preventDefault();
          const url = saisie.trim() ? `/recherche?q=${encodeURIComponent(saisie.trim())}` : '/recherche';
          window.history.replaceState(null, '', url);
        }}
      >
        <Search size={20} aria-hidden="true" />
        <input
          type="search"
          name="q"
          value={saisie}
          onChange={(e) => setSaisie(e.target.value)}
          placeholder="Un chapitre, une simulation, une enquête…"
          aria-label="Rechercher sur SymLab"
          autoFocus={!q}
        />
      </form>

      <section className="rub-section" aria-live="polite" aria-label="Résultats">
        {mots.length === 0 ? (
          <p>Tape au moins un mot : par exemple « Pythagore », « cellule », « Ohm » ou « 3e ».</p>
        ) : resultats.length === 0 ? (
          <p>Aucun résultat pour « {saisie} ».</p>
        ) : (
          <>
            <p>
              {resultats.length} résultat{resultats.length > 1 ? 's' : ''}
              {resultats.length === 60 ? ' (les 60 premiers)' : ''}
            </p>
            <div className="grid gap-2">
              {resultats.map((r) => (
                <Link key={r.href} href={r.href} className="rub-lien">
                  <span>
                    <span className="tag neutral rech-type">{r.type}</span> {r.titre}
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
