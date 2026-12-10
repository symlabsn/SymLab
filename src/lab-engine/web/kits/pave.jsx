'use client';
// Kit « pavé droit » (maths 6e, G8) : boîte 3D qui se déplie en patron et se remplit de cubes
// unité ; vue 2D en perspective cavalière et patron.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Box, LocateFixed, PackageOpen, Plus, Trash2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurPave } from '@/lab-engine/models/pave/moteur';
import { DIM_MAX, DIM_MIN, capacite } from '@/lab-engine/models/pave/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../pave/Vue2D';
import { creerInteractions } from '../pave/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../pave/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du pavé en 3D…</div> });

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['pave-carton', 'cubes-unite'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone pv-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, desactive = false, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const ferme = p.depliage === 0;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le pavé">
      {b('patron', ferme ? 'Déplier en patron' : 'Replier la boîte', PackageOpen, () => actions.basculerPatron(), false, !ferme)}
      <span className="am-separateur" aria-hidden="true" />
      {b('cube', '+ 1 cube', Plus, () => actions.cubes(1), !ferme)}
      {b('rangee', `+ 1 rangée`, Plus, () => actions.cubes(p.L), !ferme)}
      {b('couche', `+ 1 couche`, Box, () => actions.cubes(p.L * p.l), !ferme)}
      {b('vider', 'Vider', Trash2, () => actions.vider(), p.cubes === 0)}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <div className="md-carte" data-mesure="dimensions">
        <span className="md-icone" aria-hidden="true">
          <Box size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Dimensions</span>
          <span className="md-source">longueur × largeur × hauteur</span>
        </div>
        <output className="md-valeur">
          {p.L} × {p.l} × {p.h}
          <small> cm</small>
        </output>
      </div>
      <div className="md-carte" data-mesure="cubes">
        <span className="md-icone" aria-hidden="true">
          <Plus size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Cubes unité posés</span>
          <span className="md-source">
            {r.couches} couche(s) complète(s){r.pleine ? ' · boîte pleine' : ''}
          </span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {p.cubes}
        </output>
      </div>
      <p className="gd-note" data-mesure="faces">
        Faces touchées : {p.facesVues.length} sur 6.
      </p>
    </>
  );
}

function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const dim = (k, nom) => (
    <label className="gf-angle-cible" key={k}>
      <span>{nom}</span>
      <input type="number" min={DIM_MIN} max={DIM_MAX} step="1" inputMode="numeric" value={p[k]} data-reglage={`dim-${k}`} onChange={(e) => actions.regler(k, Number(e.target.value))} />
      <span>cm</span>
    </label>
  );
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Dimensions de la boîte (de {DIM_MIN} à {DIM_MAX} cm)</p>
        {dim('L', 'Longueur')}
        {dim('l', 'Largeur')}
        {dim('h', 'Hauteur')}
        <label className="gf-angle-cible">
          <span>Dépliage</span>
          <input type="range" min="0" max="1" step="0.05" value={p.depliage} data-reglage="depliage" onChange={(e) => actions.deplier(Number(e.target.value))} aria-label="Dépliage de la boîte" />
        </label>
        <p className="gd-note">Capacité si la boîte est pleine : à toi de compter les cubes ({capacite(p) === p.cubes ? 'boîte pleine' : 'pas encore pleine'}).</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'pave-carton'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Pavé droit en perspective cavalière, avec ses trois dimensions, et son patron en croix">
        <g fill="none" stroke="#0a2257" strokeWidth="1.4">
          <path d="M10 100 H80 V60 H10 Z" />
          <path d="M80 100 L100 82 V42 L80 60 M10 60 L30 42 H100" />
          <path d="M10 100 L30 82 H100 M30 82 V42" strokeDasharray="4 3" />
          <path d="M130 40 H160 V20 H190 V40 H210 V60 H190 V80 H160 V60 H130 Z M160 40 H190 V60 H160 Z M160 80 V100 H190 V80" />
        </g>
        <text x="38" y="113" fontSize="9" fill="#0a2257">longueur</text>
        <text x="146" y="114" fontSize="9" fill="#0a2257">patron</text>
      </svg>
      <p className="gd-note">Un pavé droit a 6 faces rectangulaires, 12 arêtes et 8 sommets. En perspective cavalière, les arêtes cachées sont en pointillés.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer(m.donnees?.pleine ? 'succes' : 'info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitPave = {
  moteur: moteurPave,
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
  libre: 'Mode libre : choisis les dimensions, déplie, remplis et compare les volumes.',
};

export default kitPave;
