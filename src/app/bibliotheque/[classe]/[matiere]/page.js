import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, ChevronRight, Info } from 'lucide-react';
import Footer from '@/components/Footer';
import AncreChapitre from '@/components/chapitre/AncreChapitre';
import StatutChapitre from '@/components/chapitre/StatutChapitre';
import { EtatVide } from '@/components/etats/Etats';
import { courses } from '@/app/courses/courseData';
import { simulationsCurriculum } from '@/app/simulations/curriculum';
import { SOURCES } from '@/modules/academic';
import { STATUTS_CHAPITRE } from '@/modules/content';
import {
  CLASSES_BIBLIO, MATIERES_V2, chapitresDe, classeBiblio, coursesOfProgramme, couvertureDe, matiereV2, programmeDe,
} from '@/modules/courses';
import '../../chapitre.css';

// Titre de chaque simulation du catalogue, pour les simulations rattachées aux chapitres.
const TITRES_SIMULATIONS = {};
(function lire(n) {
  if (Array.isArray(n)) n.forEach(lire);
  else if (n && typeof n === 'object') {
    if (Array.isArray(n.simulations)) n.simulations.forEach((x) => { TITRES_SIMULATIONS[x.id] = x.title; });
    Object.values(n).forEach(lire);
  }
})(simulationsCurriculum);

// Toutes les combinaisons classe × matière sont générées à la compilation ; une matière
// non enseignée dans une classe affiche pourquoi, sans chapitres inventés.
export function generateStaticParams() {
  return CLASSES_BIBLIO.flatMap((c) => MATIERES_V2.map((m) => ({ classe: c.id, matiere: m.id })));
}

export async function generateMetadata({ params }) {
  const { classe, matiere } = await params;
  const c = classeBiblio(classe);
  const m = matiereV2(matiere);
  if (!c || !m) return {};
  return {
    title: `${m.label} ${c.label} · Bibliothèque SymLab`,
    description: `Les chapitres de ${m.nomLong || m.label} en ${c.nom}, selon le programme officiel, avec leur état d’avancement.`,
  };
}

const TITRES = Object.fromEntries(courses.map((x) => [x.id, x.title]));

function lienAncienCours(c, m, coursId) {
  return c.cycle === 'college'
    ? `/bibliotheque?cycle=college&classe=${c.id}&matiere=${m.teinte}&vue=cours`
    : `/courses?course=${coursId}`;
}

export default async function ChapitresPage({ params }) {
  const { classe, matiere } = await params;
  const c = classeBiblio(classe);
  const m = matiereV2(matiere);
  if (!c || !m) notFound();
  const programme = programmeDe(c.id, m.id);
  const parties = chapitresDe(c.id, m.id);
  const couverture = couvertureDe(c.id, m.id);
  const anciens = programme ? coursesOfProgramme(programme.id) : [];
  const source = programme ? SOURCES[programme.source] : null;
  const avecPage = parties.flatMap((p) => p.chapitres).filter((ch) => ch.fiche.contenu).length;

  return (
    <>
      <div className="rub">
        <AncreChapitre />
        <header className="rub-tete">
          <ol className="fil" aria-label="Fil d’Ariane">
            <li>
              <Link href="/bibliotheque">Bibliothèque</Link>
            </li>
            <li>
              <Link href={`/bibliotheque?cycle=${c.cycle}&classe=${c.id}`}>{c.nom}</Link>
            </li>
            <li aria-current="page">{m.label}</li>
          </ol>
          <h1>
            {m.label} · {c.label}
          </h1>
          {programme ? (
            <p>
              {couverture.total} chapitres au programme. Source : {source?.title || programme.source}
              {programme.confidence === 'a-verifier' ? ' (à confronter au texte officiel)' : ''}.
            </p>
          ) : (
            <p>Matière non enseignée dans cette classe.</p>
          )}
        </header>

        <nav className="bib-classes" aria-label="Matière" style={{ marginTop: 16 }}>
          {MATIERES_V2.map((x) => (
            <Link key={x.id} href={`/bibliotheque/${c.id}/${x.id}`} aria-current={x.id === m.id ? 'page' : undefined}>
              {x.label}
            </Link>
          ))}
        </nav>

        {!programme ? (
          <section className="rub-section">
            <EtatVide
              titre={`Pas de ${m.label.toLowerCase()} en ${c.label}`}
              texte={`Selon le programme de sciences physiques d’août 2008, la physique-chimie commence en 4e. À confirmer par un enseignant : SymLab ne crée pas de chapitres hors programme.${
                c.id === '6e'
                  ? ' Les simulations autrefois classées ici sont rattachées aux chapitres qui les traitent : purification de l’eau en SVT 6e (le choléra) ; mélanges, états de la matière, masse et volume, circuits électriques en physique-chimie 4e ; levier en Seconde S.'
                  : ''
              }`}
              action={{ href: '/bibliotheque/4e/physique-chimie', label: 'Physique-chimie 4e' }}
            />
          </section>
        ) : (
          <>
            {programme.confidence === 'a-verifier' || (c.series && programme.series?.length > 1) ? (
              <p className="rub-note chap-avertissement" style={{ marginTop: 16 }}>
                <Info size={18} aria-hidden="true" />
                <span>
                  {programme.confidence === 'a-verifier'
                    ? 'Cette liste reprend les cours SymLab existants : elle n’a pas encore été comparée au texte officiel du programme. '
                    : ''}
                  {c.series && programme.series?.length > 1
                    ? `Le référentiel ne sépare pas encore les séries ${programme.series.join(' et ')} pour cette matière.`
                    : ''}
                </span>
              </p>
            ) : null}

            <section className="rub-section" aria-labelledby="chx-avancement">
              <h2 id="chx-avancement">Avancement</h2>
              <p className="chx-resume">
                <span>
                  {avecPage} chapitre{avecPage > 1 ? 's' : ''} sur {couverture.total} {avecPage > 1 ? 'ont leur' : 'a sa'} nouvelle page.
                </span>
                {STATUTS_CHAPITRE.filter((s) => couverture.parStatut[s.id]).map((s) => (
                  <span key={s.id}>
                    <StatutChapitre id={s.id} /> × {couverture.parStatut[s.id]}
                  </span>
                ))}
              </p>
              <p style={{ color: 'var(--muted)', fontSize: 'var(--fs-sm)', margin: 0 }}>
                Aucun chapitre n’a encore été relu par un enseignant de la matière : tout est au stade de brouillon.
              </p>
              {anciens.length ? (
                <div className="rub-grille">
                  {anciens.map((id) => (
                    <Link key={id} href={lienAncienCours(c, m, id)} className="rub-lien">
                      <span>
                        <BookOpen size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                        {TITRES[id] || id}
                        <small>Cours de la version précédente, non relu</small>
                      </span>
                      <ChevronRight size={18} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : null}
            </section>

            {parties.map((partie) => (
              <section key={partie.titre} className="rub-section chx-partie" aria-label={partie.titre}>
                <h3>
                  {partie.titre}
                  {partie.groupe ? <small>{partie.groupe}</small> : null}
                </h3>
                <ul className="chx-liste">
                  {partie.chapitres.map((ch) => {
                    const corps = (
                      <>
                        <span className="chx-code">{ch.code}</span>
                        <span className="chx-titre">
                          {ch.title}
                          <small>
                            {ch.fiche.contenu
                              ? 'Cours, exercices corrigés, visualisation et quiz'
                              : ch.fiche.ancienCours
                                ? 'Nouvelle page en préparation ; l’ancien cours reste lisible'
                                : 'Pas encore de contenu'}
                          </small>
                        </span>
                        <span className="chx-droite">
                          <StatutChapitre id={ch.fiche.statut} />
                          {ch.fiche.contenu ? <ChevronRight size={18} aria-hidden="true" /> : null}
                        </span>
                      </>
                    );
                    return (
                      <li key={ch.ref} id={ch.slug} className="chx-ancre">
                        {ch.fiche.contenu ? (
                          <Link href={`/bibliotheque/${c.id}/${m.id}/${ch.slug}`} className="chx-ligne">
                            {corps}
                          </Link>
                        ) : (
                          <div className="chx-ligne">{corps}</div>
                        )}
                        {ch.fiche.simulations.length ? (
                          <p className="chx-sims">
                            {ch.fiche.simulations.length > 1 ? 'Simulations liées' : 'Simulation liée'} :{' '}
                            {ch.fiche.simulations.map((id, i) => (
                              <Fragment key={id}>
                                {i ? ', ' : ''}
                                <Link href={`/simulations/${id}`}>{TITRES_SIMULATIONS[id] || id}</Link>
                              </Fragment>
                            ))}{' '}
                            <span>(version précédente, non relue)</span>
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </>
        )}
      </div>
      <Footer />
    </>
  );
}
