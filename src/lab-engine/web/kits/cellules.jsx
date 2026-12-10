'use client';
// Kit « microscope optique » (SVT 6e, L7) : lame, objectif, mise au point, coloration,
// comptages ; tableau des observations.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ChevronDown, ChevronsDown, ChevronsUp, ChevronUp, Droplet, LocateFixed, MoveHorizontal, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurCellules } from '@/lab-engine/models/cellules/moteur';
import { NOM_PREPARATION, OBJECTIFS, OCULAIRE, PREPARATIONS, texteUm } from '@/lab-engine/models/cellules/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../cellules/Vue2D';
import { creerInteractions } from '../cellules/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../cellules/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du microscope en 3D…</div> });
const MATERIEL = ['microscope', 'lames', 'bleu-methylene'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone mc-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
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
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes au microscope">
      {b('macro-plus', 'Macro +', ChevronsUp, () => actions.vis(5))}
      {b('macro-moins', 'Macro −', ChevronsDown, () => actions.vis(-5))}
      {b('micro-plus', 'Micro +', ChevronUp, () => actions.vis(1))}
      {b('micro-moins', 'Micro −', ChevronDown, () => actions.vis(-1))}
      {b('colorer', 'Colorer', Droplet, () => actions.colorer())}
      {b('deplacer', 'Déplacer la lame', MoveHorizontal, () => actions.deplacer())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const m = useStore(store, (s) => s.montage);
  const carte = (id, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        <ZoomIn size={18} />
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
      {carte('grossissement', 'Grossissement', `oculaire ×${OCULAIRE} × objectif ×${m.objectif}`, `×${r.grossissement}`)}
      {carte('champ', 'Diamètre du champ', 'indice de champ 18 mm ÷ objectif', texteUm(r.champ))}
      {carte('nettete', 'Image', 'mise au point', !m.prep ? '—' : r.nette ? 'nette' : 'floue')}
      {carte('taille', 'Taille d’une cellule', 'champ ÷ nombre compté sur le diamètre', m.compteDiametre ? texteUm(r.champ / m.compteDiametre) : '—')}
    </>
  );
}

function Compte({ id, label, valeur, onChange }) {
  return (
    <label className="gf-angle-cible cm-comptage">
      <span>{label}</span>
      <input type="number" min="0" step="1" inputMode="numeric" value={valeur ?? ''} data-reglage={id} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
    </label>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <label className="gf-angle-cible">
        <span>Lame</span>
        <select value={m.prep ?? ''} data-reglage="lame" onChange={(e) => actions.placer(e.target.value)}>
          <option value="">— aucune —</option>
          {PREPARATIONS.map((p) => (
            <option key={p} value={p}>
              {NOM_PREPARATION[p]}
            </option>
          ))}
        </select>
      </label>
      <label className="gf-angle-cible">
        <span>Objectif</span>
        <select value={m.objectif} data-reglage="objectif" onChange={(e) => actions.objectif(Number(e.target.value))}>
          {OBJECTIFS.map((o) => (
            <option key={o} value={o}>
              ×{o} (grossissement ×{o * OCULAIRE})
            </option>
          ))}
        </select>
      </label>
      <p className="gd-note">Tes comptages (dans le champ actuel) :</p>
      <Compte id="compte-diametre" label="Cellules sur le trait rouge (diamètre)" valeur={m.compteDiametre} onChange={(n) => actions.noter('compteDiametre', n)} />
      <Compte id="compte-individus" label={m.prep === 'levure' ? 'Levures dans le cadre' : 'Êtres vivants dans le champ'} valeur={m.compteIndividus} onChange={(n) => actions.noter('compteIndividus', n)} />
      <Compte id="compte-division" label={m.prep === 'levure' ? '… dont avec un bourgeon' : '… dont en train de se diviser'} valeur={m.compteDivision} onChange={(n) => actions.noter('compteDivision', n)} />
      <Presentation type={sel && equipement(sel) ? sel : 'microscope'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 240 90" className="gf-schema" role="img" aria-label="Cellule d’épiderme d’oignon, levure qui bourgeonne, paramécie qui se divise">
        <rect x="10" y="25" width="80" height="26" fill="#dfe9fb" stroke="#4a6fae" strokeWidth="2" />
        <ellipse cx="38" cy="38" rx="6" ry="5" fill="#1d3f8a" />
        <text x="50" y="72" textAnchor="middle" fontSize="8">cellule (paroi, noyau)</text>
        <circle cx="130" cy="38" r="12" fill="#efe6c4" stroke="#8a7a46" strokeWidth="1.5" />
        <circle cx="146" cy="30" r="6" fill="#efe6c4" stroke="#8a7a46" strokeWidth="1.5" />
        <text x="136" y="72" textAnchor="middle" fontSize="8">bourgeonnement</text>
        <ellipse cx="190" cy="38" rx="16" ry="9" fill="#efe6c4" stroke="#6f6230" strokeWidth="1.5" />
        <ellipse cx="220" cy="38" rx="16" ry="9" fill="#efe6c4" stroke="#6f6230" strokeWidth="1.5" />
        <text x="205" y="72" textAnchor="middle" fontSize="8">division en deux</text>
      </svg>
      <p className="gd-note">Taille réelle d’une cellule = diamètre du champ ÷ nombre de cellules alignées sur ce diamètre.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitCellules = {
  moteur: moteurCellules,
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
  libre: 'Mode libre : observe les trois lames à tous les grossissements, colore, compte.',
};

export default kitCellules;
