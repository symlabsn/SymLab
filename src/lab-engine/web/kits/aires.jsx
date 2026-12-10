'use client';
// Kit « aires sur plaque quadrillée » (maths 6e, G7) : formes en carton posées sur une plaque
// quadrillée en cm ; comptage des carreaux, forme doublée, contour (périmètre).
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Copy, Grid3x3, LocateFixed, Ruler, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurAires } from '@/lab-engine/models/aires/moteur';
import { DIMENSIONS, FORMES, NOMS, peutDoubler } from '@/lab-engine/models/aires/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../aires/Vue2D';
import { creerInteractions } from '../aires/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../aires/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la plaque en 3D…</div> });

const NOMS_DIMS = { L: 'Longueur', l: 'Largeur', b: 'Base', h: 'Hauteur', d: 'Décalage du sommet', D: 'Grande diagonale', B: 'Grande base', r: 'Rayon' };
const nomDim = (forme, k) => (forme === 'losange' && k === 'd' ? 'Petite diagonale' : forme === 'trapeze' && k === 'b' ? 'Petite base' : NOMS_DIMS[k]);
const fr = (v) => String(v).replace('.', ',');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['plaque-quadrillee', 'formes-carton'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone ai-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const a = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { desactive = false, on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la plaque">
      {FORMES.map((f) => b(`forme-${f}`, NOMS[f][0].toUpperCase() + NOMS[f].slice(1), null, () => actions.forme(f), { on: a.forme === f }))}
      <span className="am-separateur" aria-hidden="true" />
      {b('quadrillage', 'Compter les carreaux', Grid3x3, () => actions.quadrillage(), { on: a.quadrillage })}
      {b('doubler', 'Doubler la forme', Copy, () => actions.doubler(), { on: a.double, desactive: !peutDoubler(a) })}
      {b('perimetre', 'Suivre le contour', Ruler, () => actions.perimetre(), { on: a.perimetreVu })}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const a = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <div className="md-carte" data-mesure="carreaux">
        <span className="md-icone" aria-hidden="true">
          <Grid3x3 size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Carreaux de 1 cm²</span>
          <span className="md-source">{a.quadrillage ? `entiers (vert) · coupés (jaune) : ${r.partiels}` : 'active « Compter les carreaux »'}</span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {a.quadrillage ? r.pleins : '—'}
        </output>
      </div>
      <div className="md-carte" data-mesure="perimetre">
        <span className="md-icone" aria-hidden="true">
          <Ruler size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Périmètre</span>
          <span className="md-source">{a.perimetreVu ? 'longueur du contour, au centième' : 'active « Suivre le contour »'}</span>
        </div>
        <output className="md-valeur">
          {a.perimetreVu ? fr(r.perimetre) : '—'}
          <small> cm</small>
        </output>
      </div>
    </>
  );
}

function Reglages({ store, actions }) {
  const a = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Dimensions du {NOMS[a.forme]} (en cm)</p>
        {DIMENSIONS[a.forme].map(([k, min, max]) => (
          <label className="gf-angle-cible" key={k}>
            <span>{nomDim(a.forme, k)}</span>
            <input type="number" min={min} max={max} step="1" inputMode="numeric" value={a.dims[k]} data-reglage={`dim-${k}`} onChange={(e) => actions.regler(k, Number(e.target.value))} />
            <span>cm</span>
          </label>
        ))}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'plaque-quadrillee'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Un triangle rectangle et sa copie retournée forment un rectangle ; un disque et les carreaux qui l'encadrent">
        <g stroke="#0a2257" strokeWidth="1.3">
          <path d="M10 90 H90 L10 30 Z" fill="#1553c1" fillOpacity="0.25" />
          <path d="M90 90 V30 H10 Z" fill="#b49ae0" fillOpacity="0.3" strokeDasharray="5 3" />
          <circle cx="160" cy="58" r="34" fill="#1553c1" fillOpacity="0.2" />
        </g>
        <text x="12" y="104" fontSize="9" fill="#0a2257">triangle = moitié du rectangle</text>
        <text x="132" y="104" fontSize="9" fill="#0a2257">disque : A = π × r × r</text>
      </svg>
      <p className="gd-note">Rectangle : L × l. Triangle : (base × hauteur) : 2. Losange : (D × d) : 2. Trapèze : ((B + b) × h) : 2. Disque : π × r × r, avec π ≈ 3,14.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitAires = {
  moteur: moteurAires,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Schéma de référence',
  apresEnregistrement,
  graphique: false,
  libre: 'Mode libre : pose des formes, compte les carreaux, double-les et compare aires et périmètres.',
};

export default kitAires;
