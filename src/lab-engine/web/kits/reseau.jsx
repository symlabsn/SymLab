'use client';
// Kit « réseau alimentaire » (SVT 6e, L3) : relier les êtres vivants de la savane (flèches « est
// mangé par », restes vers les décomposeurs, sels minéraux vers les végétaux), puis faire
// disparaître, diminuer ou augmenter une population et suivre la cascade d'effets saison après
// saison (tableau et courbes des populations).
import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import { useStore } from 'zustand';
import { Eraser, GitFork, LocateFixed, Network, Pause, Play, Recycle, RotateCcw, Skull, StepForward, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurReseau } from '@/lab-engine/models/reseau/moteur';
import {
  EFFECTIF,
  ETRES,
  NOM_ROLE,
  PERTURBATIONS,
  RELATIONS_RECYCLAGE,
  RELATIONS_TOTALES,
  SAISONS_MAX,
  effectif,
  effetsAction,
  nom,
  texteChaine,
  trajectoire,
  variation,
} from '@/lab-engine/models/reseau/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../reseau/Vue2D';
import { creerInteractions } from '../reseau/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../reseau/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la savane en 3D…</div> });
const MATERIEL = ['cartes-savane', 'fleches', 'compteur-populations'];
export const COULEUR_ESPECE = { herbe: '#5a9e3a', mil: '#c9a227', criquet: '#93a83a', souris: '#8a6a58', poule: '#d9772b', margouillat: '#2f4c97', serpent: '#7b4f2a', epervier: '#c0392b', decomposeurs: '#5b3d22' };
const fr = (v) => (v >= 1000 ? Math.round(v).toLocaleString('fr-FR') : String(v).replace('.', ','));
const unite = (id) => (EFFECTIF[id].unite === 't' ? 't' : 'ind.');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone rs-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Êtres vivants : touche le mangé, puis le mangeur">
      {ETRES.map((x) => (
        <button key={x.id} type="button" className={`lb-outil${r.selection === x.id ? ' is-on' : ''}`} data-etre={x.id} aria-pressed={r.selection === x.id} onClick={() => actions.toucher(x.id)}>
          <span className={`rs-pastille rs-pastille--${x.role}`} aria-hidden="true" />
          <span>{x.nom}</span>
        </button>
      ))}
      <span className="am-separateur" aria-hidden="true" />
      <button type="button" className="lb-outil" data-geste="effacer" onClick={() => actions.effacer()}>
        <Eraser size={17} aria-hidden="true" />
        <span>Effacer les flèches</span>
      </button>
      <button type="button" className="lb-outil" data-geste="zoom+" onClick={() => api.current?.zoom(0.8)}>
        <ZoomIn size={17} aria-hidden="true" />
        <span>Zoomer</span>
      </button>
      <button type="button" className="lb-outil" data-geste="zoom-" onClick={() => api.current?.zoom(1.25)}>
        <ZoomOut size={17} aria-hidden="true" />
        <span>Dézoomer</span>
      </button>
      <button type="button" className="lb-outil" data-geste="recentrer" onClick={() => api.current?.recentrer()}>
        <LocateFixed size={17} aria-hidden="true" />
        <span>Recentrer</span>
      </button>
    </div>
  );
}

/** Courbes des populations (en % du départ) saison après saison. */
function Courbes({ t, cible }) {
  const W = 300;
  const H = 150;
  const g = 30;
  const max = Math.max(160, ...t.flatMap((p) => Object.values(p).map((v) => v * 100)));
  const X = (s) => g + (s / SAISONS_MAX) * (W - g - 8);
  const Y = (v) => H - 18 - (v / max) * (H - 30);
  const fortes = ETRES.filter((e) => e.id === cible || t.some((p) => Math.abs(p[e.id] - 1) >= 0.1));
  return (
    <figure className="rs-courbes">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Évolution des populations, en pourcentage du départ, saison après saison">
        {[0, 50, 100, 150, 200, 250, 300].filter((v) => v <= max).map((v) => (
          <g key={v}>
            <line x1={g} x2={W - 8} y1={Y(v)} y2={Y(v)} stroke={v === 100 ? '#9fb3d6' : '#e3e9f4'} strokeDasharray={v === 100 ? '4 3' : undefined} />
            <text x={g - 4} y={Y(v) + 3} textAnchor="end" fontSize="8" fill="#51607a">
              {v}
            </text>
          </g>
        ))}
        {Array.from({ length: SAISONS_MAX + 1 }, (_, s) => (
          <text key={s} x={X(s)} y={H - 5} textAnchor="middle" fontSize="7.5" fill="#51607a">
            {s % 2 === 0 ? s : ''}
          </text>
        ))}
        <text x={W - 8} y={H - 13} textAnchor="end" fontSize="7.5" fill="#51607a">
          saisons
        </text>
        <text x={4} y={9} fontSize="7.5" fill="#51607a">
          % du départ
        </text>
        {ETRES.map((e) => {
          const fort = fortes.includes(e);
          return (
            <polyline
              key={e.id}
              data-courbe={e.id}
              points={t.map((p, s) => `${X(s).toFixed(1)},${Y(p[e.id] * 100).toFixed(1)}`).join(' ')}
              fill="none"
              stroke={fort ? COULEUR_ESPECE[e.id] : '#c5cedd'}
              strokeWidth={e.id === cible ? 3 : fort ? 2 : 1}
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
      <figcaption className="rs-courbes-legende">
        {fortes.map((e) => (
          <span key={e.id}>
            <i style={{ background: COULEUR_ESPECE[e.id] }} aria-hidden="true" />
            {e.nom}
          </span>
        ))}
        {fortes.length === 0 && <span>Les populations restent stables.</span>}
      </figcaption>
    </figure>
  );
}

/** Tableau des populations : départ, maintenant, variation, petite courbe. */
function TableauPopulations({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const t = useMemo(() => trajectoire(r.action, r.saison), [r.action, r.saison]);
  const x = t[t.length - 1];
  const prives = effetsAction(r.action).prives;
  return (
    <div className="rs-populations" data-saison={r.saison}>
      <table className="rs-table">
        <caption>
          Populations sur 1 km² de savane · saison {r.saison}
          {r.action ? '' : ' (aucune action)'}
        </caption>
        <thead>
          <tr>
            <th scope="col">Être vivant</th>
            <th scope="col">Départ</th>
            <th scope="col">Maintenant</th>
            <th scope="col">Variation</th>
          </tr>
        </thead>
        <tbody>
          {ETRES.map((e) => {
            const v = variation(x[e.id]);
            const etat = x[e.id] <= 0 ? 'disparu' : v <= -10 ? 'baisse' : v >= 10 ? 'hausse' : 'stable';
            return (
              <tr key={e.id} data-population={e.id} data-variation={x[e.id] <= 0 ? -100 : v} className={`is-${etat}${r.action?.cible === e.id ? ' is-cible' : ''}`}>
                <th scope="row">
                  <button type="button" className="rs-observer" data-observer={e.id} onClick={() => actions.observer(e.id)} title={`Observer ${e.nom.toLowerCase()} de près`}>
                    <span className={`rs-pastille rs-pastille--${e.role}`} aria-hidden="true" /> {e.nom} <span aria-hidden="true">🔍</span>
                  </button>
                  {prives.includes(e.id) && x[e.id] > 0 && <small className="rs-prive"> privé de nourriture</small>}
                </th>
                <td>
                  {fr(effectif(e.id, 1))} <small>{unite(e.id)}</small>
                </td>
                <td>{x[e.id] <= 0 ? '0' : fr(effectif(e.id, x[e.id]))}</td>
                <td className="rs-variation">{x[e.id] <= 0 ? 'disparu' : `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)} %`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {r.action && <Courbes t={trajectoire(r.action, SAISONS_MAX).slice(0, r.saison + 1)} cible={r.action.cible} />}
    </div>
  );
}

function MesuresDirectes({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className="md-texte">
        <span className="md-titre">{titre}</span>
        <span className="md-source">{source}</span>
      </div>
      <output className="md-valeur" aria-live="polite">
        {valeur}
      </output>
    </div>
  );
  return (
    <>
      {carte('fleches', Network, 'Relations alimentaires', `sur ${RELATIONS_TOTALES} dans cette savane`, String(res.fleches))}
      {carte('recyclage', Recycle, 'Recyclage de la matière', `sur ${RELATIONS_RECYCLAGE} : restes → décomposeurs → végétaux`, String(res.recyclage ?? 0))}
      {carte('chaine', GitFork, 'Plus longue chaîne', res.chaine.length ? texteChaine(res.chaine) : 'commence par un végétal', `${res.chaine.length} maillons`)}
      {carte('prives', Skull, 'Privés de nourriture', r.perturbation ? PERTURBATIONS[r.perturbation].titre : r.action ? `${nom(r.action.cible)} : ${r.action.type}` : 'aucune perturbation', r.action ? res.prives.map(nom).join(', ') || 'aucun' : '—')}
      <TableauPopulations store={store} actions={actions} />
    </>
  );
}

const LIBELLE_ACTION = { disparition: 'Faire disparaître', diminution: 'Diminuer', augmentation: 'Augmenter' };

/** Boutons des saisons (réglages et bandeau sur la vue). */
function Saisons({ store, actions, compact = false }) {
  const r = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => s.extra?.lecture ?? false);
  return (
    <div className={`rs-saisons${compact ? ' rs-saisons--compact' : ''}`} role="group" aria-label="Faire passer les saisons">
      <button type="button" className="mi-bouton" data-geste="lancer" onClick={() => actions.lancer()} disabled={!r.action}>
        {lecture ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        {lecture ? 'Pause' : `${r.saison >= SAISONS_MAX ? 'Rejouer' : 'Lancer'} ${compact ? '' : `${SAISONS_MAX} saisons`}`}
      </button>
      <button type="button" className="mi-bouton" data-geste="saison+1" onClick={() => actions.saisons(1)} disabled={!r.action || r.saison >= SAISONS_MAX}>
        <StepForward size={15} aria-hidden="true" /> +1 saison
      </button>
      <button type="button" className="mi-bouton" data-geste="revenir" onClick={() => actions.revenir()} disabled={!r.action || r.saison === 0}>
        <RotateCcw size={15} aria-hidden="true" /> Départ
      </button>
      <output className="rs-saison" data-mesure="saison">
        Saison {r.saison} / {SAISONS_MAX}
      </output>
    </div>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const [cible, setCible] = useState(r.action?.cible ?? 'serpent');
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="gd-note">Situations de la savane (les flèches restent) :</p>
        <div className="mi-choix">
          <button type="button" className={`mi-bouton${!r.action ? ' is-on' : ''}`} data-geste="perturbation-aucune" onClick={() => actions.perturber(null)}>
            aucune
          </button>
          {Object.entries(PERTURBATIONS).map(([id, p]) => (
            <button key={id} type="button" className={`mi-bouton${r.perturbation === id ? ' is-on' : ''}`} data-geste={`perturbation-${id}`} onClick={() => actions.perturber(id)}>
              {p.titre}
            </button>
          ))}
        </div>
      </div>
      <div className="rg-bloc">
        <p className="gd-note">Ou agis toi-même sur une population :</p>
        <div className="mi-choix" role="radiogroup" aria-label="Population choisie">
          {ETRES.map((e) => (
            <button key={e.id} type="button" role="radio" aria-checked={cible === e.id} className={`mi-bouton${cible === e.id ? ' is-on' : ''}`} data-cible={e.id} onClick={() => setCible(e.id)}>
              {e.nom}
            </button>
          ))}
        </div>
        <div className="mi-choix">
          {Object.entries(LIBELLE_ACTION).map(([type, libelle]) => (
            <button key={type} type="button" className={`mi-bouton rs-action rs-action--${type}${!r.perturbation && r.action?.cible === cible && r.action?.type === type ? ' is-on' : ''}`} data-action={type} onClick={() => actions.agir(cible, type)}>
              {libelle} : {nom(cible).toLowerCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="rg-bloc">
        <p className="gd-note">Faire passer les saisons :</p>
        <Saisons store={store} actions={actions} />
        <ul className="rs-legende">
          {['producteur', 'herbivore', 'omnivore', 'carnivore', 'decomposeur'].map((x) => (
            <li key={x}>
              <span className={`rs-pastille rs-pastille--${x}`} aria-hidden="true" /> {NOM_ROLE[x]}
            </li>
          ))}
        </ul>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'cartes-savane'} />
    </div>
  );
}

/** Bandeau sur la vue : la saison en cours et les commandes, dès qu'une action est choisie. */
function SaisonEnCours({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  if (!r.action) return null;
  const titre = r.perturbation ? PERTURBATIONS[r.perturbation].titre : `${LIBELLE_ACTION[r.action.type]} : ${nom(r.action.cible).toLowerCase()}`;
  return (
    <div className="lb-fil rs-fil">
      <strong>{titre}</strong>
      <span className="rs-frise" aria-hidden="true">
        {Array.from({ length: SAISONS_MAX }, (_, i) => (
          <i key={i} className={i < r.saison ? 'is-fait' : ''} />
        ))}
      </span>
      <Saisons store={store} actions={actions} compact />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 240 120" className="gf-schema" role="img" aria-label="Chaîne alimentaire herbe, criquet, margouillat, serpent ; leurs restes vont aux décomposeurs qui rendent des sels minéraux à l’herbe">
        {['Herbe', 'Criquet', 'Margouillat', 'Serpent'].map((t, i) => (
          <g key={t}>
            <rect x={6 + i * 58} y="14" width="48" height="20" rx="10" fill={['#3f9a4a', '#e0a400', '#c0392b', '#c0392b'][i]} />
            <text x={30 + i * 58} y="28" textAnchor="middle" fontSize="7.5" fill="#fff">
              {t}
            </text>
            {i < 3 && (
              <text x={57 + i * 58} y="27" textAnchor="middle" fontSize="9" fill="#1d6ff2">
                →
              </text>
            )}
            <line x1={30 + i * 58} y1="35" x2={120} y2="72" stroke="#9a6532" strokeWidth="1.2" markerEnd="url(#rs-schema-brun)" />
          </g>
        ))}
        <defs>
          <marker id="rs-schema-brun" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#9a6532" />
          </marker>
          <marker id="rs-schema-vert" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#22a157" />
          </marker>
        </defs>
        <rect x="80" y="74" width="80" height="20" rx="10" fill="#8b5a2b" />
        <text x="120" y="88" textAnchor="middle" fontSize="7.5" fill="#fff">
          Décomposeurs
        </text>
        <path d="M80 84 C 30 84, 20 60, 26 37" fill="none" stroke="#22a157" strokeWidth="1.5" markerEnd="url(#rs-schema-vert)" />
        <text x="8" y="70" fontSize="6.5" fill="#22a157">
          sels minéraux
        </text>
        <text x="120" y="112" textAnchor="middle" fontSize="7.5">
          → se lit « est mangé par » ; les restes vont aux décomposeurs
        </text>
      </svg>
      <p className="gd-note">
        Une chaîne alimentaire commence toujours par un végétal chlorophyllien (producteur). Les chaînes d’un milieu se croisent en réseau. Les restes de tous les êtres vivants sont transformés par les décomposeurs (champignons, bactéries, termites) en sels minéraux, utilisés par les végétaux : la matière est recyclée. Quand une population change, celles qui la mangent et celles qu’elle mange changent aussi, de proche en proche.
      </p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitReseau = {
  moteur: moteurReseau,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: SaisonEnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Schéma de référence',
  apresEnregistrement,
  libre: 'Mode libre : construis tout le réseau, puis fais disparaître ou augmenter chaque population et suis la cascade.',
};

export default kitReseau;
