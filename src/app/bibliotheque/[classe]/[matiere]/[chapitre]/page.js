import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight, FlaskConical, TriangleAlert } from 'lucide-react';
import Footer from '@/components/Footer';
import Exercices from '@/components/chapitre/Exercices';
import FicheResume from '@/components/chapitre/FicheResume';
import Progression from '@/components/chapitre/Progression';
import Quiz from '@/components/chapitre/Quiz';
import StatutChapitre from '@/components/chapitre/StatutChapitre';
import Texte from '@/components/chapitre/Texte';
import Visualisation from '@/components/chapitre/Visualisation';
import { contenuDe } from '@/contenus';
import { experiencesDuChapitre } from '@/lab-engine/experiences';
import { SOURCES } from '@/modules/academic';
import { PARTIES_CHAPITRE, statut } from '@/modules/content';
import { CLASSES_BIBLIO, MATIERES_V2, chapitresDe, classeBiblio, matiereV2, trouverChapitre } from '@/modules/courses';
import '../../../chapitre.css';

// Seuls les chapitres qui ont une page V2 sont générés : pas de page vide.
export function generateStaticParams() {
  return CLASSES_BIBLIO.flatMap((c) =>
    MATIERES_V2.flatMap((m) =>
      chapitresDe(c.id, m.id)
        .flatMap((p) => p.chapitres)
        .filter((ch) => ch.fiche.contenu && contenuDe(ch.ref))
        .map((ch) => ({ classe: c.id, matiere: m.id, chapitre: ch.slug })),
    ),
  );
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { classe, matiere, chapitre } = await params;
  const t = trouverChapitre(classe, matiere, chapitre);
  if (!t) return {};
  return {
    title: `${t.chapitre.title} · ${matiereV2(matiere).label} ${classeBiblio(classe).label} · SymLab`,
    description: `Cours, exemples résolus, exercices corrigés, visualisation interactive et quiz : ${t.chapitre.title} (${classeBiblio(classe).nom}).`,
  };
}

const ESSENTIEL = { definition: 'Définition', propriete: 'Propriété', regle: 'Règle', methode: 'Méthode', formule: 'Formule', vocabulaire: 'Vocabulaire' };
const ACTIVITE = { visualisation: 'Activité de visualisation', investigation: 'Investigation', tp: 'Travaux pratiques', observation: 'Observation', analyse: 'Analyse de documents' };

function Bloc({ id, children }) {
  const i = PARTIES_CHAPITRE.findIndex((p) => p.id === id);
  return (
    <section id={id} className="chap-bloc" aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`}>
        <span className="chap-num" aria-hidden="true">
          {i + 1}
        </span>
        {PARTIES_CHAPITRE[i].label}
      </h2>
      {children}
    </section>
  );
}

export default async function ChapitrePage({ params }) {
  const { classe, matiere, chapitre } = await params;
  const c = classeBiblio(classe);
  const m = matiereV2(matiere);
  const t = trouverChapitre(classe, matiere, chapitre);
  const contenu = t ? contenuDe(t.chapitre.ref) : null;
  if (!c || !m || !t || !contenu || !t.chapitre.fiche.contenu) notFound();
  const { programme, partie, chapitre: ch, precedent, suivant } = t;
  const source = SOURCES[programme.source];
  const s = statut(ch.fiche.statut);
  const lien = (x) => `/bibliotheque/${c.id}/${m.id}/${x.slug}`;

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <ol className="fil" aria-label="Fil d’Ariane">
            <li>
              <Link href="/bibliotheque">Bibliothèque</Link>
            </li>
            <li>
              <Link href={`/bibliotheque?cycle=${c.cycle}&classe=${c.id}`}>{c.nom}</Link>
            </li>
            <li>
              <Link href={`/bibliotheque/${c.id}/${m.id}`}>{m.label}</Link>
            </li>
            <li aria-current="page">{ch.code}</li>
          </ol>
          <p className="eyebrow">
            {m.label} · {c.nom} · {partie.titre}
          </p>
          <h1>{ch.title}</h1>
          <p>
            <StatutChapitre id={ch.fiche.statut} long />
          </p>
        </header>

        <p className="rub-note chap-avertissement" style={{ marginTop: 16 }}>
          <TriangleAlert size={18} aria-hidden="true" />
          <span>
            {s.label}. Ce chapitre est un brouillon original de SymLab : un enseignant de la matière doit encore le relire.
            Si tu vois une erreur, écris à <a href="mailto:contact@symlab.sn" className="underline">contact@symlab.sn</a>.
          </span>
        </p>

        <div className="chap">
          <nav className="chap-sommaire" aria-label="Parties du chapitre">
            <ol>
              {PARTIES_CHAPITRE.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>{p.label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="chap-corps">
            <Bloc id="reference">
              <ul className="chap-liste">
                <li>
                  Programme : {m.nomLong || m.label}, {c.nom}, {partie.titre}, chapitre <b>{ch.code}</b> « {ch.title} ».
                </li>
                <li>
                  Source du programme : {source?.title || programme.source}
                  {source?.date ? `, ${source.date}` : ''}.
                </li>
                <li>
                  Version de la page : {contenu.version}, rédigée par {contenu.redaction.par} le{' '}
                  {new Date(contenu.redaction.le).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}.
                  {contenu.redaction.note ? ` ${contenu.redaction.note}` : ''}
                </li>
              </ul>
            </Bloc>

            <Bloc id="objectifs">
              <ul className="chap-liste">
                {contenu.objectifs.map((o) => (
                  <li key={o}>
                    <Texte inline>{o}</Texte>
                  </li>
                ))}
              </ul>
            </Bloc>

            <Bloc id="prerequis">
              <ul className="chap-liste">
                {contenu.prerequis.map((p) => (
                  <li key={typeof p === 'string' ? p : p.texte}>
                    <Texte inline>{typeof p === 'string' ? p : p.texte}</Texte>
                  </li>
                ))}
              </ul>
            </Bloc>

            <Bloc id="cours">
              {contenu.cours.map((sec) => (
                <div key={sec.titre} className="grid gap-2">
                  <h3>{sec.titre}</h3>
                  <Texte>{sec.texte}</Texte>
                </div>
              ))}
            </Bloc>

            <Bloc id="essentiel">
              <div className="chap-essentiel">
                {contenu.essentiel.map((e, i) => (
                  <div key={i} className={`chap-encadre chap-encadre-${e.type}`}>
                    <b>
                      {ESSENTIEL[e.type]}
                      {e.titre ? ` · ${e.titre}` : ''}
                    </b>
                    <Texte>{e.texte}</Texte>
                  </div>
                ))}
              </div>
            </Bloc>

            <Bloc id="visualisations">
              {contenu.visualisations.map((v, i) => (
                <Visualisation key={i} {...v} />
              ))}
            </Bloc>

            <Bloc id="exemples">
              {contenu.exemples.map((ex, i) => (
                <div key={i} className="chap-exo">
                  <div className="chap-exo-tete">Exemple {i + 1}{ex.titre ? ` · ${ex.titre}` : ''}</div>
                  <Texte>{ex.enonce}</Texte>
                  <ol className="chap-etapes">
                    {ex.etapes.map((e, j) => (
                      <li key={j}>
                        <Texte>{e}</Texte>
                      </li>
                    ))}
                  </ol>
                  {ex.conclusion ? (
                    <div className="chap-corrige">
                      <Texte>{ex.conclusion}</Texte>
                    </div>
                  ) : null}
                </div>
              ))}
            </Bloc>

            <Bloc id="exercices">
              <Exercices exercices={contenu.exercices} refChapitre={ch.ref} />
            </Bloc>

            <Bloc id="questions">
              {contenu.questions.map((q, i) => (
                <details key={i} className="chap-question">
                  <summary>
                    <Texte inline>{q.question}</Texte>
                  </summary>
                  <Texte>{q.reponse}</Texte>
                </details>
              ))}
            </Bloc>

            <Bloc id="activite">
              <p className="pill new" style={{ justifySelf: 'start', margin: 0 }}>
                {ACTIVITE[contenu.activite.type]}
              </p>
              <h3>{contenu.activite.titre}</h3>
              {contenu.activite.objectif ? <Texte>{contenu.activite.objectif}</Texte> : null}
              <ol className="chap-etapes">
                {contenu.activite.consignes.map((x, i) => (
                  <li key={i}>
                    <Texte>{x}</Texte>
                  </li>
                ))}
              </ol>
              {contenu.activite.visualisation ? <Visualisation {...contenu.activite.visualisation} /> : null}
              {(contenu.activite.questions || []).map((q, i) => (
                <details key={i} className="chap-question">
                  <summary>
                    <Texte inline>{q.question}</Texte>
                  </summary>
                  <Texte>{q.reponse}</Texte>
                </details>
              ))}
              {contenu.fiche ? <FicheResume fiche={contenu.fiche} href={`${lien(ch)}/fiche`} /> : null}
            </Bloc>

            <Bloc id="simulation">
              {experiencesDuChapitre(ch.ref).map((e) => (
                <Link key={e.id} href={`/laboratoire/experiences/${e.id}`} className="rub-lien chap-experience" prefetch={false}>
                  <span>
                    <FlaskConical size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                    {e.titre}
                    <small>Laboratoire virtuel en 3D ou en 2D : modes guidé, libre et défi, mesures réelles du modèle, fiche de TP remplie au fil de l’expérience (brouillon à vérifier scientifiquement)</small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
              {contenu.simulation ? (
                <Link href={`/simulations/${contenu.simulation.id}`} className="rub-lien">
                  <span>
                    <FlaskConical size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                    {contenu.simulation.titre}
                    <small>Simulation 3D du catalogue (pas encore relue)</small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ) : (
                <Texte>{contenu.sansSimulation}</Texte>
              )}
            </Bloc>

            <Bloc id="quiz">
              <Quiz questions={contenu.quiz} refChapitre={ch.ref} />
            </Bloc>

            <Bloc id="references">
              <ul className="chap-refs">
                {contenu.references.map((r) => (
                  <li key={r.titre}>
                    {r.url ? (
                      <a href={r.url} className="underline" target="_blank" rel="noopener noreferrer">
                        {r.titre}
                      </a>
                    ) : (
                      r.titre
                    )}
                    <small>
                      {[r.auteur, r.droits, r.note].filter(Boolean).join(' · ')}
                    </small>
                  </li>
                ))}
              </ul>
            </Bloc>

            <Bloc id="progression">
              <Progression refChapitre={ch.ref} nbExercices={contenu.exercices.length} nbQuiz={contenu.quiz.length} />
            </Bloc>

            <nav className="chap-navigation" aria-label="Chapitres voisins">
              {precedent?.fiche.contenu ? (
                <Link href={lien(precedent)} className="btn-sym btn-sym-ghost btn-sym-sm">
                  <ChevronLeft size={16} aria-hidden="true" /> {precedent.code} · {precedent.title}
                </Link>
              ) : (
                <span />
              )}
              {suivant?.fiche.contenu ? (
                <Link href={lien(suivant)} className="btn-sym btn-sym-primary btn-sym-sm">
                  {suivant.code} · {suivant.title} <ChevronRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <Link href={`/bibliotheque/${c.id}/${m.id}`} className="btn-sym btn-sym-ghost btn-sym-sm">
                  Tous les chapitres
                </Link>
              )}
            </nav>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
