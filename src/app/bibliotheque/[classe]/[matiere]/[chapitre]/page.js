import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  BookOpen,
  Box,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  ListChecks,
  MessageCircleQuestion,
  PencilRuler,
  Presentation,
  Shapes,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import Footer from '@/components/Footer';
import Exercices from '@/components/chapitre/Exercices';
import Figure from '@/components/chapitre/Figure';
import TexteFigures from '@/components/chapitre/TexteFigures';
import FicheResume from '@/components/chapitre/FicheResume';
import Progression from '@/components/chapitre/Progression';
import Quiz from '@/components/chapitre/Quiz';
import StatutChapitre from '@/components/chapitre/StatutChapitre';
import Texte from '@/components/chapitre/Texte';
import Visualisation from '@/components/chapitre/Visualisation';
import { lienTP, tpDuChapitre } from '@/app/bibliotheque/classes';
import { contenuDe } from '@/contenus';
import { experiencesDuChapitre } from '@/lab-engine/experiences';
import { PARTIES_CHAPITRE, estLycee, partiesDe } from '@/modules/content';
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
    description: `Cours, exemples résolus, exercices corrigés${estLycee(t.chapitre.ref) ? '' : ', visualisation interactive'} et quiz : ${t.chapitre.title} (${classeBiblio(classe).nom}).`,
  };
}

const ESSENTIEL = { definition: 'Définition', propriete: 'Propriété', regle: 'Règle', methode: 'Méthode', formule: 'Formule', vocabulaire: 'Vocabulaire' };
const ACTIVITE = { visualisation: 'Activité de visualisation', investigation: 'Investigation', tp: 'Travaux pratiques', observation: 'Observation', analyse: 'Analyse de documents' };

// Habillage des parties (demande du 10 décembre 2026 : sous-parties plus vivantes, comme la fiche
// labo de référence docs/design/reference/labo-circuit-electrique-3d.png) : un bandeau coloré avec
// une icône et un numéro par partie.
const HABILLAGE = {
  objectifs: { Icon: Target, ton: 'bleu' },
  prerequis: { Icon: ListChecks, ton: 'ardoise' },
  cours: { Icon: BookOpen, ton: 'bleu' },
  essentiel: { Icon: GraduationCap, ton: 'soleil' },
  visualisations: { Icon: Shapes, ton: 'violet' },
  exemples: { Icon: Presentation, ton: 'turquoise' },
  exercices: { Icon: PencilRuler, ton: 'vert' },
  questions: { Icon: MessageCircleQuestion, ton: 'indigo' },
  activite: { Icon: ClipboardList, ton: 'orange' },
  simulation: { Icon: Box, ton: 'labo' },
  quiz: { Icon: Trophy, ton: 'rose' },
  progression: { Icon: TrendingUp, ton: 'vert' },
};

function Bloc({ id, parties = PARTIES_CHAPITRE, children }) {
  const i = parties.findIndex((p) => p.id === id);
  if (i < 0) return null;
  const { Icon, ton } = HABILLAGE[id] || { Icon: Sparkles, ton: 'bleu' };
  return (
    <section id={id} className={`chap-bloc chap-ton-${ton}`} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`} className="chap-bloc-tete">
        <span className="chap-num" aria-hidden="true">
          {i + 1}
        </span>
        <Icon size={20} aria-hidden="true" className="chap-bloc-icone" />
        {parties[i].label}
      </h2>
      <div className="chap-bloc-corps">{children}</div>
    </section>
  );
}

/** Aperçu de la paillasse d'un atelier (public/images/labo/apercus/<id>.webp), s'il existe. */
function apercu(id) {
  const fichier = `/images/labo/apercus/${id}.webp`;
  return existsSync(join(process.cwd(), 'public', fichier)) ? fichier : null;
}

/** « À retenir » : encadré jaune avec la toque, comme sur la fiche labo de référence. */
function ARetenir({ children }) {
  return (
    <div className="chap-retenir">
      <GraduationCap size={22} aria-hidden="true" />
      <div>
        <b>À retenir : </b>
        {children}
      </div>
    </div>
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
  const lien = (x) => `/bibliotheque/${c.id}/${m.id}/${x.slug}`;
  const parties = partiesDe(contenu);
  // Les calculs de contrôle et les figures restent sur le serveur : seul le texte part vers le navigateur.
  const exercices = contenu.exercices.map(({ calc, fig, ...ex }) => ex);
  const figures = contenu.exercices.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null));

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



        <div className="chap">
          <nav className="chap-sommaire" aria-label="Parties du chapitre">
            <ol>
              {parties.map((p) => {
                const { Icon, ton } = HABILLAGE[p.id] || { Icon: Sparkles, ton: 'bleu' };
                return (
                  <li key={p.id} className={`chap-ton-${ton}`}>
                    <a href={`#${p.id}`}>
                      <Icon size={16} aria-hidden="true" />
                      {p.label}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="chap-corps">
            <Bloc id="objectifs" parties={parties}>
              <ul className="chap-liste">
                {contenu.objectifs.map((o) => (
                  <li key={o}>
                    <Texte inline>{o}</Texte>
                  </li>
                ))}
              </ul>
            </Bloc>

            <Bloc id="prerequis" parties={parties}>
              <ul className="chap-liste">
                {contenu.prerequis.map((p) => (
                  <li key={typeof p === 'string' ? p : p.texte}>
                    <Texte inline>{typeof p === 'string' ? p : p.texte}</Texte>
                  </li>
                ))}
              </ul>
            </Bloc>

            <Bloc id="cours" parties={parties}>
              {contenu.cours.map((sec) => {
                const methode = /Méthode/.test(sec.titre);
                return (
                  <div key={sec.titre} className={`chap-section${methode ? ' chap-section-methode' : ''}`}>
                    <h3>
                      {methode ? <Lightbulb size={18} aria-hidden="true" /> : null}
                      {sec.titre}
                    </h3>
                    <TexteFigures figures={contenu.figures}>{sec.texte}</TexteFigures>
                  </div>
                );
              })}
            </Bloc>

            <Bloc id="essentiel" parties={parties}>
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

            <Bloc id="visualisations" parties={parties}>
              {(contenu.visualisations || []).map((v, i) => (
                <Visualisation key={i} {...v} />
              ))}
            </Bloc>

            <Bloc id="exemples" parties={parties}>
              {contenu.exemples.map((ex, i) => (
                <div key={i} className="chap-exo">
                  <div className="chap-exo-tete">Exemple {i + 1}{ex.titre ? ` · ${ex.titre}` : ''}</div>
                  <Texte>{ex.enonce}</Texte>
                  {ex.fig ? <Figure fig={ex.fig} /> : null}
                  <ol className="chap-etapes">
                    {ex.etapes.map((e, j) => (
                      <li key={j}>
                        <Texte>{e}</Texte>
                      </li>
                    ))}
                  </ol>
                  {ex.conclusion ? (
                    <ARetenir>
                      <Texte inline>{ex.conclusion}</Texte>
                    </ARetenir>
                  ) : null}
                </div>
              ))}
            </Bloc>

            <Bloc id="exercices" parties={parties}>
              <Exercices exercices={exercices} figures={figures} refChapitre={ch.ref} />
            </Bloc>

            <Bloc id="questions" parties={parties}>
              {contenu.questions.map((q, i) => (
                <details key={i} className="chap-question">
                  <summary>
                    <Texte inline>{q.question}</Texte>
                  </summary>
                  <Texte>{q.reponse}</Texte>
                </details>
              ))}
            </Bloc>

            {contenu.activite ? (
            <Bloc id="activite" parties={parties}>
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
            ) : null}

            <Bloc id="simulation" parties={parties}>
              {tpDuChapitre(ch.ref).map((t) => (
                <Link key={t.id} href={lienTP(t)} className="rub-lien chap-experience" prefetch={false}>
                  <span>
                    <FlaskConical size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                    TP guidé · {t.titre}
                    <small>Consignes, manipulation, mesures et conclusion, pas à pas</small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
              {experiencesDuChapitre(ch.ref).map((e) => (
                <div key={e.id} className="chap-labo">
                  {apercu(e.id) ? (
                    <Link href={`/laboratoire/experiences/${e.id}`} className="chap-labo-apercu" prefetch={false}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={apercu(e.id)} alt={`Paillasse de l’atelier « ${e.titre} »`} loading="lazy" width={720} height={589} />
                      <span className="chap-labo-lancer">
                        <Box size={18} aria-hidden="true" /> Lancer la simulation
                      </span>
                    </Link>
                  ) : null}
                  <Link href={`/laboratoire/experiences/${e.id}`} className="rub-lien chap-experience" prefetch={false}>
                    <span>
                      <FlaskConical size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }} />
                      {e.titre}
                      <small>Laboratoire virtuel : modes guidé, libre et défi, mesures calculées par le modèle, fiche de TP remplie au fil de l’expérience</small>
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </Link>
                  <div className="chap-labo-actions">
                    <Link href={`/laboratoire/experiences/${e.id}/fiche`} className="btn-sym btn-sym-primary btn-sym-sm" prefetch={false}>
                      <Download size={16} aria-hidden="true" /> Fiche TP
                    </Link>
                    <a href="#quiz" className="btn-sym btn-sym-ghost btn-sym-sm">
                      Continuer vers le quiz <ChevronRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
              {experiencesDuChapitre(ch.ref).length === 0 ? (
                <p className="chap-en-preparation">
                  <span className="pill warn">En préparation</span> Le TP de ce chapitre sur le laboratoire virtuel (paillasse 3D, modes guidé, libre et défi) est en cours de construction.
                </p>
              ) : null}
            </Bloc>

            <Bloc id="quiz" parties={parties}>
              <Quiz questions={contenu.quiz} refChapitre={ch.ref} />
            </Bloc>


            <Bloc id="progression" parties={parties}>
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
