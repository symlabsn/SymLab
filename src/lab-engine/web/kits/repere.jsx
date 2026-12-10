'use client';
// Kit « repère du plan » (maths 6e, A10) : placer des points par leurs coordonnées, lire celles du
// point mystère.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Eraser, LocateFixed, MapPin, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurRepere } from '@/lab-engine/models/repere/moteur';
import { NOMS, position, texteCoord } from '@/lab-engine/models/repere/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../repere/Vue2D';
import { creerInteractions } from '../repere/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../repere/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du repère en 3D…</div> });
const MATERIEL = ['repere-plan', 'epingles'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone rq-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Points à placer">
      {NOMS.map((n) => b(`point-${n}`, `Point ${n}`, MapPin, () => actions.choisir(n), r.actif === n))}
      <span className="am-separateur" aria-hidden="true" />
      {b('effacer', 'Effacer le point', Eraser, () => actions.effacer())}
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.montage);
  const p = r.points[r.actif];
  return (
    <div className="md-carte" data-mesure="point">
      <span className="md-icone" aria-hidden="true">
        <MapPin size={18} />
      </span>
      <div className="md-texte">
        <span className="md-titre">Point {r.actif}</span>
        <span className="md-source">{p ? position(p) : 'touche le quadrillage pour le placer'}</span>
      </div>
      <output className="md-valeur" aria-live="polite">
        {p ? texteCoord(r.actif, p) : 'non placé'}
      </output>
    </div>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const lire = (t) => Number(String(t).replace(',', '.').replace('−', '-'));
  return (
    <div className="rg">
      <form
        className="rg-bloc"
        onSubmit={(e) => {
          e.preventDefault();
          if (x.trim() === '' || y.trim() === '') return;
          actions.placer(lire(x), lire(y));
        }}
      >
        <p className="gd-note">Placer le point {r.actif} par ses coordonnées :</p>
        <label className="gf-angle-cible">
          <span>Abscisse x</span>
          <input type="text" inputMode="decimal" value={x} onChange={(e) => setX(e.target.value)} data-reglage="x" />
        </label>
        <label className="gf-angle-cible">
          <span>Ordonnée y</span>
          <input type="text" inputMode="decimal" value={y} onChange={(e) => setY(e.target.value)} data-reglage="y" />
        </label>
        <button type="submit" className="lb-outil" data-geste="placer-coord">
          Placer {r.actif}
        </button>
      </form>
      <Presentation type={sel && equipement(sel) ? sel : 'repere-plan'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Repère avec le point A de coordonnées 3 et 2">
        <path d="M20 90 H200 M60 110 V10" stroke="#0a2257" strokeWidth="1.5" />
        <path d="M60 50 H120 V90" stroke="#1553c1" strokeDasharray="3 3" />
        <circle cx="120" cy="50" r="3" fill="#e08a00" />
        <text x="125" y="46" fontSize="10">A(3 ; 2)</text>
        <text x="117" y="102" fontSize="9">3</text>
        <text x="50" y="54" fontSize="9">2</text>
        <text x="52" y="102" fontSize="9">O</text>
        <text x="190" y="102" fontSize="9">x</text>
        <text x="64" y="16" fontSize="9">y</text>
      </svg>
      <p className="gd-note">Un point du plan est repéré par deux nombres relatifs : son abscisse (lue sur l’axe horizontal) puis son ordonnée (lue sur l’axe vertical). On écrit A(3 ; 2).</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitRepere = {
  moteur: moteurRepere,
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
  libre: 'Mode libre : place des points, trace des figures, cherche des symétriques.',
};

export default kitRepere;
