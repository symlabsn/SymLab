'use client';
// Laboratory Report Generator (vue) : la fiche de TP remplie par l'élève, en 20 rubriques,
// imprimable (« Enregistrer en PDF » du navigateur), enregistrée dans « Mes rapports » sur
// l'appareil. L'envoi à l'enseignant attend le serveur de SymLab (en préparation).
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Printer, Save, Send } from 'lucide-react';
import { creerSession } from '@/lab-engine/core/session';
import { cleSession, enregistrerRapport, stockageNavigateur } from '@/lab-engine/core/stockage';
import { construireRapport } from '@/lab-engine/core/rapport';
import { experienceDe } from '@/lab-engine/experiences';
import { moteurCircuit } from '@/lab-engine/models/circuit/moteur';
import useMonte from '@/components/useMonte';
import './labo.css';
import './fiche-tp.css';

const MOTEURS = { 'circuit-electrique': moteurCircuit };
const ETATS = { juste: 'Juste', fausse: 'À revoir', 'en-attente': 'Mesures insuffisantes', 'sans-reponse': 'Sans réponse' };

function Rubrique({ n, titre, children }) {
  return (
    <section className="ft-rubrique">
      <h2>
        <span className="ft-n">{n}</span> {titre}
      </h2>
      {children}
    </section>
  );
}

const Liste = ({ items }) => (
  <ul>
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

export default function Fiche({ id }) {
  const exp = experienceDe(id);
  const monte = useMonte();
  const [commencee, setCommencee] = useState(null);
  const [enregistre, setEnregistre] = useState(false);
  const rapport = useMemo(() => {
    if (!monte) return null;
    const store = creerSession(exp, MOTEURS[exp.moteur], stockageNavigateur);
    return construireRapport(exp, store.getState(), new Date());
  }, [exp, monte]);
  useEffect(() => {
    if (monte) setCommencee(Boolean(stockageNavigateur.lire(cleSession(exp.id))));
  }, [monte, exp.id]);

  if (!rapport) return <div className="ft" data-pret={monte ? 'oui' : undefined} />;
  const r = rapport;
  return (
    <article className="ft" data-pret="oui">
      <div className="ft-actions no-print">
        <Link href={`/laboratoire/experiences/${exp.id}`} className="lb-btn lb-btn--clair" prefetch={false}>
          <ArrowLeft size={16} aria-hidden="true" /> Revenir à l’expérience
        </Link>
        <button type="button" className="lb-btn lb-btn--plein" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" /> Imprimer ou enregistrer en PDF
        </button>
        <button
          type="button"
          className="lb-btn"
          onClick={() => {
            enregistrerRapport(stockageNavigateur, {
              id: `${exp.id}-${Date.now()}`,
              experienceId: exp.id,
              versionExperience: exp.version,
              titre: exp.titre,
              classe: exp.classe,
              chapitre: exp.chapitreTitre,
              mode: r.identification.mode,
              enregistreLe: Date.now(),
              aSynchroniser: true,
              contenu: r,
            });
            setEnregistre(true);
          }}
        >
          {enregistre ? <Check size={16} aria-hidden="true" /> : <Save size={16} aria-hidden="true" />} {enregistre ? 'Enregistrée dans Mes rapports' : 'Enregistrer dans Mes rapports'}
        </button>
        <button type="button" className="lb-btn lb-btn--clair" disabled title="Il faut le serveur de SymLab et les comptes élève et enseignant : en préparation.">
          <Send size={16} aria-hidden="true" /> Transmettre à l’enseignant (en préparation)
        </button>
      </div>
      {commencee === false && (
        <p className="ft-alerte no-print">
          Tu n’as pas encore commencé cette expérience sur cet appareil : la fiche ci-dessous est vierge.{' '}
          <Link href={`/laboratoire/experiences/${exp.id}`} prefetch={false}>
            Commencer l’expérience
          </Link>
        </p>
      )}

      <FicheRapport r={r} />
    </article>
  );
}

/** Contenu de la fiche (20 rubriques), à partir d'un rapport construit ou enregistré. */
export function FicheRapport({ r }) {
  const m = r.mesures;
  return (
    <>
      <header className="ft-tete">
        <p className="ft-sur">Fiche de TP · SymLab</p>
        <h1>{r.titre}</h1>
        <p className="ft-brouillon">
          Brouillon SymLab ({r.identification.statut.toLowerCase()}) : contenu original, à relire par un professeur de physique-chimie avant usage en classe.
        </p>
      </header>

      <Rubrique n={1} titre="Identification">
        <dl className="ft-ident">
          <dt>Élève</dt>
          <dd className="ft-ligne">&nbsp;</dd>
          <dt>Classe</dt>
          <dd>{r.identification.classe}</dd>
          <dt>Discipline</dt>
          <dd>{r.identification.discipline}</dd>
          <dt>Chapitre</dt>
          <dd>{r.identification.chapitre}</dd>
          <dt>Mode</dt>
          <dd>{r.identification.mode}</dd>
          <dt>Date</dt>
          <dd>{r.identification.date}</dd>
          <dt>Version</dt>
          <dd>{r.identification.version}</dd>
        </dl>
      </Rubrique>
      <Rubrique n={2} titre="Problématique">
        <p>{r.problematique}</p>
      </Rubrique>
      <Rubrique n={3} titre="Objectifs">
        <Liste items={r.objectifs} />
      </Rubrique>
      <Rubrique n={4} titre="Compétences travaillées">
        <Liste items={r.competences} />
      </Rubrique>
      <Rubrique n={5} titre="Prérequis">
        <Liste items={r.prerequis} />
      </Rubrique>
      <Rubrique n={6} titre="Matériel">
        <table className="ft-table">
          <thead>
            <tr>
              <th scope="col">Matériel</th>
              <th scope="col">Qté</th>
              <th scope="col">Rôle</th>
            </tr>
          </thead>
          <tbody>
            {r.materiel.map((x) => (
              <tr key={x.nom}>
                <td>{x.nom}</td>
                <td>{x.quantite}</td>
                <td>{x.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Rubrique>
      <Rubrique n={7} titre="Présentation des instruments">
        {r.materiel.map((x) => (
          <div key={x.nom} className="ft-instrument">
            <h3>{x.nom}</h3>
            <p>{x.presentation}</p>
            {x.utilisation.length > 0 && <Liste items={x.utilisation} />}
          </div>
        ))}
      </Rubrique>
      <Rubrique n={8} titre="Consignes de sécurité">
        <Liste items={r.securite} />
      </Rubrique>
      <Rubrique n={9} titre="Hypothèse">
        <p>{r.hypothese.question}</p>
        <p className="ft-reponse">{r.hypothese.reponse || '…'}</p>
      </Rubrique>
      <Rubrique n={10} titre="Protocole expérimental">
        <ol>
          {r.protocole.map((e) => (
            <li key={e.titre}>
              <strong>{e.titre}.</strong> {e.consigne}
            </li>
          ))}
        </ol>
      </Rubrique>
      <Rubrique n={11} titre="Étapes réalisées">
        <ul className="ft-coches">
          {r.protocole.map((e) => (
            <li key={e.titre} className={e.fait ? 'is-fait' : ''}>
              {e.fait ? '☑' : '☐'} {e.titre}
            </li>
          ))}
        </ul>
      </Rubrique>
      <Rubrique n={12} titre="Observations">
        {r.observations.length ? <Liste items={r.observations} /> : <p className="ft-vide">Aucune observation notée.</p>}
      </Rubrique>
      <Rubrique n={13} titre="Tableau de mesures">
        {m.lignes.length ? (
          <table className="ft-table">
            <thead>
              <tr>
                {m.colonnes.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.lignes.map((l, i) => (
                <tr key={i}>
                  {l.map((v, k) => (
                    <td key={k}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="ft-vide">Aucune mesure enregistrée.</p>
        )}
      </Rubrique>
      <Rubrique n={14} titre="Graphique">
        <Courbe mesures={m} />
      </Rubrique>
      <Rubrique n={15} titre="Interprétation des mesures">
        {m.interpretation.length ? <Liste items={m.interpretation} /> : <p className="ft-vide">Pas encore assez de mesures.</p>}
      </Rubrique>
      <Rubrique n={16} titre="Questions d’analyse">
        <ol>
          {r.questions.map((q) => (
            <li key={q.question}>
              <p className="ft-q">{q.question}</p>
              <p className="ft-reponse">
                {q.reponse || '…'} <span className={`ft-etat ft-etat--${q.etat}`}>{ETATS[q.etat]}</span>
              </p>
            </li>
          ))}
        </ol>
      </Rubrique>
      <Rubrique n={17} titre="Conclusion">
        <p className="ft-reponse">{r.conclusion.eleve || '…'}</p>
      </Rubrique>
      <Rubrique n={18} titre={r.defi ? `Défi : ${r.defi.titre}` : 'Défi'}>
        {r.defi ? (
          <>
            <p>{r.defi.enonce}</p>
            {r.defi.reponse && <p className="ft-reponse">Réponse : {r.defi.reponse}</p>}
            <p>{r.defi.message}</p>
          </>
        ) : (
          <p className="ft-vide">Pas de défi dans ce mode.</p>
        )}
      </Rubrique>
      <Rubrique n={19} titre="Exercices complémentaires">
        <ol>
          {r.exercices.map((e) => (
            <li key={e.titre}>
              <strong>{e.titre}.</strong> {e.enonce}
            </li>
          ))}
        </ol>
      </Rubrique>
      <Rubrique n={20} titre="Auto-évaluation">
        <p>
          Étapes réalisées : {r.evaluation.etapesFaites} sur {r.evaluation.etapesTotal}. Questions justes : {r.evaluation.questionsJustes} sur {r.evaluation.questionsTotal}.
        </p>
        <p className="ft-vide">Appréciation de l’enseignant :</p>
        <div className="ft-cadre" />
      </Rubrique>
      <footer className="ft-pied">
        <p>
          <strong>Limites du modèle : </strong>
          {r.limites.join(' ')}
        </p>
      </footer>
    </>
  );
}

/** Graphique de la fiche, en SVG simple (lisible à l'impression, sans bibliothèque). */
function Courbe({ mesures }) {
  const pts = mesures.series.flatMap((s) => s.points);
  if (pts.length === 0) return <p className="ft-vide">Aucun point à tracer.</p>;
  const xmax = Math.max(...pts.map((p) => p.x)) * 1.1 || 1;
  const ymax = Math.max(...pts.map((p) => p.y)) * 1.1 || 1;
  const W = 480;
  const H = 260;
  const g = { l: 48, b: 34, t: 10, r: 12 };
  const X = (x) => g.l + ((W - g.l - g.r) * x) / xmax;
  const Y = (y) => H - g.b - ((H - g.b - g.t) * y) / ymax;
  const couleurs = ['#1553c1', '#e8740c', '#0a716d', '#7d3fb5'];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="ft-courbe" role="img" aria-label={`${mesures.axes.y.nom} en fonction de ${mesures.axes.x.nom}`}>
      <line x1={g.l} y1={H - g.b} x2={W - g.r} y2={H - g.b} stroke="#333" />
      <line x1={g.l} y1={g.t} x2={g.l} y2={H - g.b} stroke="#333" />
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <g key={k}>
          <line x1={X(k * xmax)} y1={g.t} x2={X(k * xmax)} y2={H - g.b} stroke="#ddd" />
          <text x={X(k * xmax)} y={H - g.b + 14} textAnchor="middle" fontSize="10">
            {(k * xmax).toFixed(0)}
          </text>
          <line x1={g.l} y1={Y(k * ymax)} x2={W - g.r} y2={Y(k * ymax)} stroke="#ddd" />
          <text x={g.l - 6} y={Y(k * ymax) + 3} textAnchor="end" fontSize="10">
            {(k * ymax).toFixed(1).replace('.', ',')}
          </text>
        </g>
      ))}
      <text x={W - g.r} y={H - 4} textAnchor="end" fontSize="11" fontWeight="700">
        {mesures.axes.x.nom} ({mesures.axes.x.unite})
      </text>
      <text x={g.l + 4} y={g.t + 10} fontSize="11" fontWeight="700">
        {mesures.axes.y.nom} ({mesures.axes.y.unite})
      </text>
      {mesures.series.map((s, i) => (
        <g key={s.nom}>
          {s.modele && <line x1={X(0)} y1={Y(0)} x2={X(xmax)} y2={Y(s.modele.pente * xmax)} stroke={couleurs[i % 4]} strokeDasharray="5 4" />}
          {s.points.map((p, k) => (
            <circle key={k} cx={X(p.x)} cy={Y(p.y)} r={3.5} fill={couleurs[i % 4]} />
          ))}
        </g>
      ))}
    </svg>
  );
}
