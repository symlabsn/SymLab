'use client';
// Kit « maquette d'érosion » (SVT 6e, L12) : roches et végétation des bandes, averses, vent ;
// hauteurs mesurées ; tableau.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CloudRain, LocateFixed, RotateCcw, Ruler, Wind, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurErosion } from '@/lab-engine/models/erosion/moteur';
import { BANDES, NOM_ROCHE, commencee, texteCm } from '@/lab-engine/models/erosion/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../erosion/Vue2D';
import { creerInteractions } from '../erosion/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../erosion/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la maquette en 3D…</div> });
const MATERIEL = ['bac-erosion', 'arrosoir', 'ventilateur', 'regle-plants'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone er-icone--${m}`} aria-hidden="true" />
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
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la maquette">
      {b('averse', 'Une averse', CloudRain, () => actions.averse(1))}
      {b('averses-5', '5 averses', CloudRain, () => actions.averse(5))}
      {b('vent', 'Coup de vent', Wind, () => actions.vent())}
      {b('recommencer', 'Recommencer', RotateCcw, () => actions.recommencer())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        <Ruler size={18} />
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
      {BANDES.map((b) => carte(`bande-${b}`, `Bande ${b}`, 'hauteur à la règle (au départ 10 cm)', texteCm(r.hauteurs[b])))}
      {carte('bassin', 'Bassin', 'épaisseur des dépôts', texteCm(r.bassin))}
      {carte('dune', 'Dune', 'hauteur du sable poussé par le vent', texteCm(r.dune))}
    </>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const fige = commencee(m);
  return (
    <div className="rg">
      <label className="qs-mesure">
        <input type="checkbox" checked={m.pluieForte} data-reglage="pluie-forte" onChange={(e) => actions.pluieForte(e.target.checked)} />
        <span>Averses fortes (arrosoir à gros débit)</span>
      </label>
      {fige && <p className="gd-note">Érosion commencée : les bandes sont verrouillées jusqu’à « Recommencer ».</p>}
      {BANDES.map((b) => (
        <div className="rg-bloc" key={b}>
          <p className="gd-note">
            <strong>Bande {b}</strong>
          </p>
          <label className="gf-angle-cible">
            <span>Roche</span>
            <select value={m.bandes[b].roche} disabled={fige} data-reglage={`${b}-roche`} onChange={(e) => actions.regler(b, { roche: e.target.value })}>
              {Object.entries(NOM_ROCHE).map(([v, n]) => (
                <option key={v} value={v}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="qs-mesure">
            <input type="checkbox" checked={m.bandes[b].vegetation} disabled={fige} data-reglage={`${b}-vegetation`} onChange={(e) => actions.regler(b, { vegetation: e.target.checked })} />
            <span>Végétation</span>
          </label>
        </div>
      ))}
      <Presentation type={sel && equipement(sel) ? sel : 'bac-erosion'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 240 90" className="gf-schema" role="img" aria-label="Roche dure en relief, roche tendre en creux">
        <path d="M10 70 L60 70 L70 30 L110 30 L120 70 L150 70 Q 175 80 200 70 L230 70 L230 85 L10 85 Z" fill="#e2c98f" />
        <rect x="70" y="30" width="40" height="55" fill="#4b4f58" />
        <text x="90" y="24" textAnchor="middle" fontSize="8">roche dure : relief</text>
        <text x="175" y="62" textAnchor="middle" fontSize="8">roche tendre : creux</text>
      </svg>
      <p className="gd-note">L’eau, le vent, les variations de température et les êtres vivants usent les roches. Les roches dures résistent et forment les reliefs ; la végétation protège le sol.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitErosion = {
  moteur: moteurErosion,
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
  graphique: true,
  evolution: false,
  libre: 'Mode libre : compose ta maquette et observe ce que deviennent les bandes sous la pluie et le vent.',
};

export default kitErosion;
