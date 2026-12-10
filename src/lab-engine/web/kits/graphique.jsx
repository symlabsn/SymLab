'use client';
// Kit « du tableau au graphique » (maths 5e, A6) : mesurer une plaque carrée, remplir le tableau,
// choisir l'unité des ordonnées, placer soi-même les points.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Eraser, LocateFixed, Minus, Plus, Ruler, Square, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurGraphique } from '@/lab-engine/models/graphique/moteur';
import { NOMS, PAS_Y, UNITES } from '@/lab-engine/models/graphique/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../graphique/Vue2D';
import { creerInteractions } from '../graphique/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../graphique/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la plaque et du graphique en 3D…</div> });
const MATERIEL = ['plaque-carree', 'repere-gradue'];
const fr = (x) => String(x).replace('.', ',');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone gq-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const g = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes">
      {b('cote-moins', 'Côté − 0,5', Minus, () => actions.pas(-1))}
      {b('cote-plus', 'Côté + 0,5', Plus, () => actions.pas(1))}
      <span className="am-separateur" aria-hidden="true" />
      {b('grandeur-aire', 'Graphique de l’aire', Square, () => actions.grandeur('aire'), { on: g.grandeur === 'aire' })}
      {b('grandeur-perimetre', 'Graphique du périmètre', Ruler, () => actions.grandeur('perimetre'), { on: g.grandeur === 'perimetre' })}
      {b('effacer', 'Effacer ces points', Eraser, () => actions.effacer())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const g = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur, unite) => (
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
        {unite && <small> {unite}</small>}
      </output>
    </div>
  );
  return (
    <>
      {carte('cote', Ruler, 'Côté', 'règle', fr(g.cote), 'cm')}
      {carte('perimetre', Ruler, 'Périmètre', 'tour de la plaque', fr(r.perimetre), 'cm')}
      {carte('aire', Square, 'Aire', 'carreaux de 1 cm² comptés', fr(r.aire), 'cm²')}
      {carte('points', Square, `Points justes (${NOMS[g.grandeur]})`, r.faux[g.grandeur] ? `${r.faux[g.grandeur]} faux, en rouge` : 'vérifiés avec le tableau', String(r.justes[g.grandeur]))}
    </>
  );
}

function Reglages({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  return (
    <div className="rg">
      <div className="rg-bloc">
        <label className="gf-angle-cible">
          <span>Un carreau vertical vaut</span>
          <select value={String(g.pasY)} data-reglage="pas-y" onChange={(e) => actions.pasY(Number(e.target.value))}>
            {PAS_Y.map((p) => (
              <option key={p} value={String(p)}>
                {p}
              </option>
            ))}
          </select>
          <span>{UNITES[g.grandeur]}</span>
        </label>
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
            <span>Abscisse (côté)</span>
            <input type="text" inputMode="decimal" value={x} onChange={(e) => setX(e.target.value)} data-reglage="x" />
          </label>
          <label>
            <span>Ordonnée ({NOMS[g.grandeur]})</span>
            <input type="text" inputMode="decimal" value={y} onChange={(e) => setY(e.target.value)} data-reglage="y" />
          </label>
          <button type="submit" className="lb-outil" data-geste="placer">
            Placer le point
          </button>
        </form>
        <p className="gd-note">Place les points à partir de ton tableau de mesures : le côté en abscisse, la grandeur en ordonnée.</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'repere-gradue'} />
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
      <p className="gd-note">Chaque colonne du tableau donne un point : la valeur du haut en abscisse, celle du bas en ordonnée. On choisit l’unité de chaque axe pour que tous les points tiennent dans le repère.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitGraphique = {
  moteur: moteurGraphique,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Du tableau au point',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : mesure des plaques, choisis tes unités et trace tes graphiques.',
};

export default kitGraphique;
