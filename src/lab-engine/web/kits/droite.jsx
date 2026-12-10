'use client';
// Kit « droite graduée » (maths 6e, A4 et A9) : règle graduée en 3D et en 2D, curseur, loupe,
// cartes à poser.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ArrowDownToLine, LocateFixed, MoveHorizontal, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurDroite } from '@/lab-engine/models/droite/moteur';
import { texteNombre } from '@/lab-engine/models/droite/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../droite/Vue2D';
import { creerInteractions } from '../droite/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../droite/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la droite graduée en 3D…</div> });
const PAS = [
  [-100, '− 1'],
  [-10, '− 0,1'],
  [-1, '− 0,01'],
  [1, '+ 0,01'],
  [10, '+ 0,1'],
  [100, '+ 1'],
];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['droite-graduee', 'cartes-nombres'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone dr-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const d = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { desactive = false, on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la droite graduée">
      {d.cartes.map((c) => (
        <button key={c.id} type="button" className={`lb-outil dr-carte-btn${d.choisie === c.id ? ' is-on' : ''}${c.pose !== null ? ' is-posee' : ''}`} data-carte={c.id} onClick={() => actions.choisir(c.id)} aria-pressed={d.choisie === c.id}>
          <strong>{c.id}</strong>
          <span>{texteNombre(c.valeur)}</span>
        </button>
      ))}
      {b('poser', 'Poser au curseur', ArrowDownToLine, () => actions.poser(), { desactive: !d.choisie })}
      <span className="am-separateur" aria-hidden="true" />
      {PAS.filter(([v]) => d.loupe || Math.abs(v) >= 10).map(([v, l]) => b(`curseur${v > 0 ? '+' : ''}${v}`, l, v === -100 || v === 100 ? MoveHorizontal : null, () => actions.deplacer(v)))}
      {b('loupe', 'Loupe', Search, () => actions.loupe(), { on: !!d.loupe })}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const d = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <div className="md-carte" data-mesure="curseur">
        <span className="md-icone" aria-hidden="true">
          <MoveHorizontal size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Lecture du curseur</span>
          <span className="md-source">{d.loupe ? 'au centième (loupe)' : 'au dixième'}</span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {r.lecture}
        </output>
      </div>
      <p className="gd-note" data-mesure="ordre">
        Cartes posées : {r.posees} sur {d.cartes.length}
        {r.ordre.length > 1 ? ` · de gauche à droite : ${r.ordre.join(', ')}` : ''}.
      </p>
    </>
  );
}

function Reglages({ store }) {
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <p className="gd-note">Sur une droite graduée, un nombre est d’autant plus grand qu’il est placé plus à droite.</p>
      <Presentation type={sel && equipement(sel) ? sel : 'droite-graduee'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 70" className="gf-schema" role="img" aria-label="Droite graduée de 0 à 2 avec les dixièmes, et une loupe sur l'intervalle de 1 à 1,1 gradué en centièmes">
        <line x1="10" x2="210" y1="30" y2="30" stroke="#0a2257" strokeWidth="1.4" />
        {Array.from({ length: 21 }, (_, i) => (
          <line key={i} x1={10 + i * 10} x2={10 + i * 10} y1="30" y2={i % 10 ? 24 : 18} stroke="#0a2257" />
        ))}
        {['0', '1', '2'].map((t, i) => (
          <text key={t} x={10 + i * 100} y="44" fontSize="9" textAnchor="middle" fill="#0a2257">
            {t}
          </text>
        ))}
        <text x="10" y="64" fontSize="9" fill="#0a2257">Entre deux dixièmes, la loupe montre dix centièmes.</text>
      </svg>
      <p className="gd-note">Pour comparer deux décimaux, on compare les parties entières, puis les dixièmes, puis les centièmes : 1,05 &lt; 1,45 &lt; 1,5.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitDroite = {
  moteur: moteurDroite,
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
  libre: 'Mode libre : place les cartes, déplace le curseur, compare et range les nombres.',
};

export default kitDroite;
