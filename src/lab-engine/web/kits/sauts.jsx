'use client';
// Kit « sauts sur la droite des relatifs » (maths 5e, A5) : un pion part d'une abscisse et enchaîne
// des sauts (ajouter, soustraire, répéter) ; sa position finale est la valeur de l'expression.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Footprints, LocateFixed, MapPin, RotateCcw, Sigma, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurSauts } from '@/lab-engine/models/sauts/moteur';
import { K_MAX, texteNb } from '@/lab-engine/models/sauts/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../sauts/Vue2D';
import { creerInteractions } from '../sauts/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../sauts/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la droite en 3D…</div> });
const MATERIEL = ['droite-sauts', 'pion-sauteur'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone sr-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ actions, api }) {
  const b = (id, label, Icon, onClick) => (
    <button key={id} type="button" className="lb-outil" onClick={onClick} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la droite">
      {b('recommencer', 'Effacer les sauts', RotateCcw, () => actions.recommencer())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const x = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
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
      {carte('position', MapPin, 'Position du pion', r.expression, texteNb(r.position))}
      {carte('sauts', Footprints, 'Sauts faits', `départ ${texteNb(x.depart)}`, String(x.sauts.length))}
      {carte('somme', Sigma, 'Somme algébrique', 'chaque saut devient un terme', r.somme)}
    </>
  );
}

function Reglages({ store, actions }) {
  const sel = useStore(store, (s) => s.selection);
  const x = useStore(store, (s) => s.montage);
  const [depart, setDepart] = useState('');
  const [op, setOp] = useState('+');
  const [b, setB] = useState('');
  const [k, setK] = useState('2');
  return (
    <div className="rg">
      <div className="rg-bloc">
        <form
          className="gf-angle-cible"
          onSubmit={(e) => {
            e.preventDefault();
            if (actions.depart(depart)) setDepart('');
          }}
        >
          <label>
            <span>Départ du pion</span>
            <input type="text" inputMode="decimal" value={depart} placeholder={texteNb(x.depart)} onChange={(e) => setDepart(e.target.value)} data-reglage="depart" />
          </label>
          <button type="submit" className="lb-outil" data-geste="placer-depart">
            Placer
          </button>
        </form>
        <form
          className="gf-angle-cible sr-saut"
          onSubmit={(e) => {
            e.preventDefault();
            if (actions.sauter(op, b, k)) setB('');
          }}
        >
          <label>
            <span>Saut</span>
            <select value={op} onChange={(e) => setOp(e.target.value)} data-reglage="operation">
              <option value="+">ajouter</option>
              <option value="−">soustraire</option>
              <option value="×">répéter k fois</option>
            </select>
          </label>
          {op === '×' && (
            <label>
              <span>k</span>
              <input type="number" min={-K_MAX} max={K_MAX} step="1" value={k} onChange={(e) => setK(e.target.value)} data-reglage="k" />
            </label>
          )}
          <label>
            <span>le nombre</span>
            <input type="text" inputMode="decimal" value={b} placeholder="ex. −2,5" onChange={(e) => setB(e.target.value)} data-reglage="nombre" />
          </label>
          <button type="submit" className="lb-outil" data-geste="sauter">
            Sauter
          </button>
        </form>
        <p className="gd-note">Tape − (ou -) pour un nombre négatif, et une virgule pour les décimaux.</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'pion-sauteur'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="2 − (−5) : demi-tour puis saut de 5 vers la droite, arrivée en 7">
        <line x1="10" y1="60" x2="210" y2="60" stroke="#0a2257" strokeWidth="1.5" />
        {[0, 2, 7].map((v) => (
          <text key={v} x={30 + v * 22} y="76" fontSize="9" textAnchor="middle" fill="#0a2257">
            {v}
          </text>
        ))}
        <path d="M74 56 Q129 10 184 56" fill="none" stroke="#2fa24f" strokeWidth="2" />
        <text x="90" y="18" fontSize="9" fill="#0a2257">2 − (−5) = 2 + 5 = 7</text>
      </svg>
      <p className="gd-note">Ajouter un positif : vers la droite ; ajouter un négatif : vers la gauche. Soustraire un nombre, c’est ajouter son opposé. Le produit de deux nombres de même signe est positif, de signes contraires est négatif.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitSauts = {
  moteur: moteurSauts,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Soustraire, c’est ajouter l’opposé',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : choisis un départ et enchaîne tes sauts.',
};

export default kitSauts;
