import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TriangleAlert } from 'lucide-react';
import Footer from '@/components/Footer';
import FicheEleve from '@/components/chapitre/FicheEleve';
import { TYPES_FICHE_LABEL } from '@/components/chapitre/FicheResume';
import { contenuDe } from '@/contenus';
import { SOURCES } from '@/modules/academic';
import { CLASSES_BIBLIO, MATIERES_V2, chapitresDe, classeBiblio, matiereV2, trouverChapitre } from '@/modules/courses';
import '../../../../chapitre.css';
import '../../../../fiche.css';

// Fiche d'activité (TP, observation, investigation, analyse) de chaque chapitre qui en a une.
export function generateStaticParams() {
  return CLASSES_BIBLIO.flatMap((c) =>
    MATIERES_V2.flatMap((m) =>
      chapitresDe(c.id, m.id)
        .flatMap((p) => p.chapitres)
        .filter((ch) => ch.fiche.contenu && contenuDe(ch.ref)?.fiche)
        .map((ch) => ({ classe: c.id, matiere: m.id, chapitre: ch.slug })),
    ),
  );
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { classe, matiere, chapitre } = await params;
  const t = trouverChapitre(classe, matiere, chapitre);
  const f = t ? contenuDe(t.chapitre.ref)?.fiche : null;
  if (!f) return {};
  return {
    title: `${TYPES_FICHE_LABEL[f.type]} : ${f.titre} · ${matiereV2(matiere).label} ${classeBiblio(classe).label} · SymLab`,
    description: `${TYPES_FICHE_LABEL[f.type]} à remplir et à imprimer : ${t.chapitre.title} (${classeBiblio(classe).nom}).`,
  };
}

export default async function FichePage({ params }) {
  const { classe, matiere, chapitre } = await params;
  const c = classeBiblio(classe);
  const m = matiereV2(matiere);
  const t = trouverChapitre(classe, matiere, chapitre);
  const contenu = t ? contenuDe(t.chapitre.ref) : null;
  if (!c || !m || !t || !contenu?.fiche || !t.chapitre.fiche.contenu) notFound();
  const { programme, partie, chapitre: ch } = t;
  const f = contenu.fiche;
  const source = SOURCES[programme.source];
  const chemin = `/bibliotheque/${c.id}/${m.id}/${ch.slug}`;
  const infos = [
    ['Classe', c.nom],
    ['Série', c.series || 'sans série (collège)'],
    ['Discipline', m.nomLong || m.label],
    ['Chapitre', `${ch.code} · ${ch.title}`],
    ['Durée', f.duree],
    ['Programme', `${partie.titre} ; ${source?.title || programme.source}${source?.date ? `, ${source.date}` : ''}`],
  ];

  return (
    <>
      <div className="rub fiche-page">
        <header className="rub-tete">
          <ol className="fil no-print" aria-label="Fil d’Ariane">
            <li>
              <Link href="/bibliotheque">Bibliothèque</Link>
            </li>
            <li>
              <Link href={`/bibliotheque/${c.id}/${m.id}`}>
                {m.label} {c.label}
              </Link>
            </li>
            <li>
              <Link href={chemin}>{ch.code}</Link>
            </li>
            <li aria-current="page">Fiche</li>
          </ol>
          <p className="eyebrow">{TYPES_FICHE_LABEL[f.type]}</p>
          <h1>{f.titre}</h1>
        </header>

        <dl className="fiche-infos">
          {infos.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <p className="rub-note chap-avertissement no-print" style={{ marginTop: 12 }}>
          <TriangleAlert size={18} aria-hidden="true" />
          <span>
            Fiche originale de SymLab, version {contenu.version} : un enseignant de la matière doit encore la relire. Les
            résultats du laboratoire virtuel viennent d’un modèle simplifié ; en classe, les résultats réels peuvent varier.
          </span>
        </p>

        <FicheEleve refChapitre={ch.ref} fiche={f} />

        <p className="no-print" style={{ marginTop: 16 }}>
          <Link href={`${chemin}#activite`} className="btn-sym btn-sym-ghost btn-sym-sm">
            Retour au chapitre
          </Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
