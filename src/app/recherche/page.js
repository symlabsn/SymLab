import Footer from '@/components/Footer';
import { publishedInvestigations } from '@/modules/lab';
import { STATUTS_CHAPITRE } from '@/modules/content';
import { CLASSES_BIBLIO, MATIERES_V2, chapitresDe, coursesOfProgramme, programmeDe } from '@/modules/courses';
import Recherche from './Recherche';

export const metadata = {
  title: 'Recherche · SymLab',
  description: 'Chercher un chapitre du programme, un cours, une simulation, une enquête du labo ou un TP sur SymLab.',
};

const texte = (v, max = 80) => (typeof v === 'string' ? v.slice(0, max) : '');

// Index des chapitres et rattachement des cours aux classes : calculés une fois, côté serveur.
const CHAPITRES = CLASSES_BIBLIO.flatMap((c) =>
  MATIERES_V2.flatMap((m) =>
    chapitresDe(c.id, m.id).flatMap((p) =>
      p.chapitres.map((ch) => ({
        type: 'Chapitre',
        classes: [c.id],
        matieres: [m.id],
        statut: ch.fiche.statut,
        href: ch.fiche.contenu ? `/bibliotheque/${c.id}/${m.id}/${ch.slug}` : `/bibliotheque/${c.id}/${m.id}#${ch.slug}`,
        titre: `${ch.code} · ${ch.title}`,
        detail: `${m.label} · ${c.label}${ch.fiche.contenu ? ' · nouvelle page interactive' : ''}`,
      })),
    ),
  ),
);

const COURS_CLASSES = {};
for (const c of CLASSES_BIBLIO) {
  for (const m of MATIERES_V2) {
    const p = programmeDe(c.id, m.id);
    if (!p) continue;
    for (const id of coursesOfProgramme(p.id)) {
      COURS_CLASSES[id] ||= { classes: [], matieres: [] };
      if (!COURS_CLASSES[id].classes.includes(c.id)) COURS_CLASSES[id].classes.push(c.id);
      if (!COURS_CLASSES[id].matieres.includes(m.id)) COURS_CLASSES[id].matieres.push(m.id);
    }
  }
}

const FILTRES = {
  classes: CLASSES_BIBLIO.map(({ id, label }) => ({ id, label })),
  matieres: MATIERES_V2.map(({ id, label, teinte }) => ({ id, label, teinte })),
  // Pas de filtre « brouillon » : décision du porteur du projet (2026-12-10).
  statuts: STATUTS_CHAPITRE.filter(({ id }) => !['content_draft', 'interactive_draft'].includes(id)).map(({ id, court }) => ({ id, label: court })),
};

export default async function RecherchePage({ searchParams }) {
  const sp = (await searchParams) || {};
  // Seules les métadonnées des enquêtes passent au navigateur, pas leurs modèles de calcul.
  const enquetes = publishedInvestigations().map(({ id, title, levels }) => ({ id, title, levels }));
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Recherche</p>
          <h1>Rechercher sur SymLab</h1>
          <p>Chapitres du programme, cours, simulations, enquêtes du labo et TP guidés.</p>
        </header>
        <Recherche
          q={texte(sp.q)}
          initial={{ classe: texte(sp.classe, 12), matiere: texte(sp.matiere, 20), type: texte(sp.type, 20), statut: texte(sp.statut, 24) }}
          enquetes={enquetes}
          chapitres={CHAPITRES}
          coursClasses={COURS_CLASSES}
          filtres={FILTRES}
        />
      </div>
      <Footer />
    </>
  );
}
