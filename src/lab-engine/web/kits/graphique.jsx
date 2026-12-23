'use client';
// Kit « du tableau au graphique » (Maths 5e, A6) : mesurer une plaque ou un récipient qui se
// remplit, saisir son propre tableau, puis poser, faire glisser et annoter les points.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { ChartScatter, Clock, Droplet, Eraser, Minus, PenLine, Plus, RotateCcw, Ruler, Spline, Square, Table2 } from 'lucide-react';
import { moteurGraphique } from '@/lab-engine/models/graphique/moteur';
import * as G from '@/lab-engine/models/graphique/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../graphique/Vue2D';
import { creerInteractions } from '../graphique/interactions';
import { fr } from '../graphique/repere';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../graphique/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const OBJET = { carre: 'plaque-carree', bassin: 'robinet-recipients', libre: 'feuille-valeurs' };
const RECIPIENTS = [['fut', 'Fût vide'], ['entame', 'Fût entamé'], ['bassine', 'Bassine']];
const FORMES = { origine: 'ils sont alignés avec l’origine', droite: 'ils sont alignés, mais pas avec l’origine', courbe: 'ils ne sont pas alignés' };

function Outils({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const st = (id, label, Icon) => <Bouton id={`scene-${id}`} label={label} Icon={Icon} onClick={() => actions.scene(id)} on={g.scene === id} />;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la situation">
      {st('carre', 'Plaque carrée', Square)}
      {st('bassin', 'Robinet', Droplet)}
      {st('libre', 'Mon tableau', Table2)}
      <Separateur />
      {g.scene === 'carre' && (
        <>
          <Bouton id="cote-moins" label="Côté − 0,5" Icon={Minus} onClick={() => actions.pas(-1)} />
          <Bouton id="cote-plus" label="Côté + 0,5" Icon={Plus} onClick={() => actions.pas(1)} />
          <Separateur />
          <Bouton id="grandeur-aire" label="Graphique de l’aire" Icon={Square} onClick={() => actions.grandeur('aire')} on={g.grandeur === 'aire'} />
          <Bouton id="grandeur-perimetre" label="Graphique du périmètre" Icon={Ruler} onClick={() => actions.grandeur('perimetre')} on={g.grandeur === 'perimetre'} />
        </>
      )}
      {g.scene === 'bassin' && (
        <>
          <Bouton id="couler" label="Ouvrir 1 min" Icon={Droplet} onClick={() => actions.couler()} />
          <Bouton id="vider" label="Vider" Icon={RotateCcw} onClick={() => actions.vider()} />
          <Separateur />
          {RECIPIENTS.map(([id, nom]) => (
            <Bouton key={id} id={`recipient-${id}`} label={nom} onClick={() => actions.recipient(id)} on={g.recipient === id} />
          ))}
        </>
      )}
      {g.scene === 'libre' && <Bouton id="generer" label="Générer les points" Icon={ChartScatter} onClick={() => actions.generer()} />}
      <Separateur />
      <Bouton id="relier" label="Relier les points" Icon={Spline} onClick={() => actions.relier()} on={g.relie} />
      <Bouton id="effacer" label="Effacer ces points" Icon={Eraser} onClick={() => actions.effacer()} />
    </div>
  );
}

function EnCours({ store }) {
  const g = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const s = G.serieCourante(g);
  const n = r.justes[s];
  const f = G.forme(g.points[s].filter((p) => G.juste(s, p)));
  const titre = { carre: `Côté ${fr(g.cote)} cm : ${G.SERIES[g.grandeur].nom} ${fr(r[g.grandeur])} ${G.SERIES[g.grandeur].unite}`, bassin: `${g.minutes} min de robinet : ${fr(r.hauteur)} cm d’eau`, libre: `${g.libre.nomY} en fonction de ${g.libre.nomX}` }[g.scene];
  return <Frise titre={titre} note={f ? `${n} points placés : ${FORMES[f]}` : 'touche le quadrillage pour poser un point, fais-le glisser pour le corriger'} />;
}

function MesuresDirectes({ store }) {
  const g = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const s = G.serieCourante(g);
  return (
    <>
      {g.scene === 'carre' && (
        <>
          <Carte id="cote" Icon={Ruler} titre="Côté" source="règle" valeur={`${fr(g.cote)} cm`} />
          <Carte id="perimetre" Icon={Ruler} titre="Périmètre" source="longueur du fil rouge" valeur={`${fr(r.perimetre)} cm`} />
          <Carte id="aire" Icon={Square} titre="Aire" source="carreaux de 1 cm² comptés" valeur={`${fr(r.aire)} cm²`} />
        </>
      )}
      {g.scene === 'bassin' && (
        <>
          <Carte id="minutes" Icon={Clock} titre="Durée" source={`robinet : ${G.DEBIT} L par minute`} valeur={`${g.minutes} min`} />
          <Carte id="hauteur" Icon={Droplet} titre="Hauteur d’eau" source="règle plongée, au demi-centimètre" valeur={`${fr(r.hauteur)} cm`} />
        </>
      )}
      {g.scene === 'libre' && <Carte id="colonnes" Icon={Table2} titre="Colonnes remplies" source="dans ton tableau" valeur={String(G.colonnesPleines(g).length)} />}
      <Carte id="points" Icon={ChartScatter} titre={g.scene === 'libre' ? 'Points placés' : `Points justes (${G.SERIES[s].nom})`} source={r.faux[s] ? `${r.faux[s]} faux, en rouge` : 'vérifiés avec le tableau'} valeur={String(r.justes[s])} />
    </>
  );
}

/** Case du tableau : garde le texte tapé, transmet le nombre. */
function Case({ valeur, id, label, onChange }) {
  const [t, setT] = useState(null);
  return <input type="text" inputMode="decimal" aria-label={label} value={t ?? (valeur === null ? '' : fr(valeur))} data-reglage={id} onChange={(e) => (setT(e.target.value), onChange(e.target.value))} onBlur={() => setT(null)} />;
}

function Reglages({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const choisi = useStore(store, (s) => s.extra.point ?? null);
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const s = G.SERIES[G.serieCourante(g)];
  const point = g.points[G.serieCourante(g)].find((p) => p.x === choisi);
  const [nx, ny] = g.scene === 'libre' ? [g.libre.nomX, g.libre.nomY] : [s.nomX, s.nom];
  const pas = (k, label, unite) => (
    <label className="gf-angle-cible">
      <span>{label}</span>
      <select value={String(g[k])} data-reglage={k === 'pasX' ? 'pas-x' : 'pas-y'} onChange={(e) => actions[k](Number(e.target.value))}>
        {G.pasPossibles(g).map((p) => (
          <option key={p} value={String(p)}>
            {fr(p)}
          </option>
        ))}
      </select>
      <span>{unite}</span>
    </label>
  );
  return (
    <div className="rg">
      <div className="rg-bloc">
        {g.scene === 'carre' && <Curseur id="cote" nom="Côté de la plaque" valeur={g.cote} min={G.COTE.min} max={G.COTE.max} pas={G.COTE.pas} texte={`${fr(g.cote)} cm`} onChange={actions.cote} />}
        {g.scene === 'bassin' && (
          <>
            <p className="rg-label">Récipient</p>
            <Puces options={RECIPIENTS} valeur={g.recipient} attribut="recipient" onChange={actions.recipient} />
          </>
        )}
        {g.scene === 'libre' && (
          <>
            <p className="rg-label">Mon tableau de valeurs</p>
            <table className="gq-saisie">
              <thead>
                <tr>
                  {['nomX', 'nomY'].map((k) => (
                    <th key={k}>
                      <input type="text" aria-label={k === 'nomX' ? 'Première grandeur' : 'Seconde grandeur'} value={g.libre[k]} data-reglage={k} onChange={(e) => actions.nommer(k, e.target.value)} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.libre.colonnes.map((c, i) => (
                  <tr key={i}>
                    {['x', 'y'].map((k) => (
                      <td key={k}>
                        <Case id={`${k}${i + 1}`} label={`${k === 'x' ? nx : ny}, valeur ${i + 1}`} valeur={c[k]} onChange={(t) => actions.saisir(i, k, t)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {pas('pasX', 'Un carreau horizontal vaut', '')}
          </>
        )}
        {pas('pasY', 'Un carreau vertical vaut', s.unite)}
        <form
          className="gf-angle-cible sr-saut"
          onSubmit={(e) => {
            e.preventDefault();
            if (actions.placer(x, y)) {
              setX('');
              setY('');
            }
          }}
        >
          <label>
            <span>Abscisse ({nx})</span>
            <input type="text" inputMode="decimal" value={x} onChange={(e) => setX(e.target.value)} data-reglage="x" />
          </label>
          <label>
            <span>Ordonnée ({ny})</span>
            <input type="text" inputMode="decimal" value={y} onChange={(e) => setY(e.target.value)} data-reglage="y" />
          </label>
          <button type="submit" className="lb-outil" data-geste="placer">
            Placer le point
          </button>
        </form>
        {point ? (
          <div className="gf-angle-cible sr-saut" data-point-choisi="">
            <label>
              <span>{`Note du point (${fr(point.x)} ; ${fr(point.y)})`}</span>
              <input key={point.x} type="text" maxLength={G.NOTE_MAX} defaultValue={point.note ?? ''} style={{ width: 150 }} data-reglage="note" onChange={(e) => actions.annoter(point.x, e.target.value)} />
            </label>
            <button type="button" className="lb-outil" data-geste="retirer" onClick={() => actions.retirer(point.x)}>
              <Eraser size={16} aria-hidden="true" />
              Retirer ce point
            </button>
          </div>
        ) : (
          <p className="gd-note">
            <PenLine size={14} aria-hidden="true" /> Touche un point pour lire ses coordonnées et lui écrire une note ; fais-le glisser pour le déplacer.
          </p>
        )}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : OBJET[g.scene]} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 100" className="gf-schema" role="img" aria-label="Une colonne du tableau donne un point du graphique">
        <rect x="8" y="10" width="90" height="40" fill="#fff" stroke="#0a2257" />
        <line x1="8" y1="30" x2="98" y2="30" stroke="#0a2257" />
        <line x1="50" y1="10" x2="50" y2="50" stroke="#0a2257" />
        <text x="12" y="24" fontSize="9">côté</text>
        <text x="66" y="24" fontSize="9">3</text>
        <text x="12" y="44" fontSize="9">aire</text>
        <text x="66" y="44" fontSize="9">9</text>
        <line x1="120" y1="90" x2="210" y2="90" stroke="#0a2257" />
        <line x1="120" y1="90" x2="120" y2="10" stroke="#0a2257" />
        <circle cx="165" cy="40" r="4" fill="#1553c1" />
        <text x="172" y="38" fontSize="9">(3 ; 9)</text>
      </svg>
      <p className="gd-note">Chaque colonne du tableau donne un point : la valeur du haut en abscisse, celle du bas en ordonnée. On choisit l’unité de chaque axe pour que tous les points tiennent dans le repère. Des points alignés avec l’origine montrent une situation de proportionnalité.</p>
    </>
  );
}

const kitGraphique = {
  moteur: moteurGraphique,
  Vue3D: Scene3D,
  commandes: true,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Du tableau au point',
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : mesure, saisis tes propres valeurs, choisis tes unités et trace tes graphiques.',
};

export default kitGraphique;
