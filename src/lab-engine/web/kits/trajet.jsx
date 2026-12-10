'use client';
// Kit « plan à l'échelle et moto » (maths 5e, A4) : mesurer un trajet sur un plan de quartier
// fictif, convertir avec l'échelle, puis suivre une moto à vitesse constante (tableau
// temps-distance, pourcentage du trajet).
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bike, Clock, LocateFixed, Percent, RotateCcw, Ruler, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurTrajet } from '@/lab-engine/models/trajet/moteur';
import { ECHELLES, LIEUX, VITESSE } from '@/lab-engine/models/trajet/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../trajet/Vue2D';
import { creerInteractions } from '../trajet/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../trajet/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du plan en 3D…</div> });
const MATERIEL = ['plan-quartier', 'regle-plan', 'moto-compteur', 'chrono-trajet'];
const fr = (x) => String(x).replace('.', ',');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone tj-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le plan">
      {b('regle', 'Poser la règle', Ruler, () => actions.regle(), { on: p.regle })}
      <span className="am-separateur" aria-hidden="true" />
      {b('minute', 'Rouler 1 min', Bike, () => actions.avancer(1))}
      {b('cinq-minutes', 'Rouler 5 min', Bike, () => actions.avancer(5))}
      {b('repartir', 'Repartir', RotateCcw, () => actions.repartir())}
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
      {carte('plan', Ruler, 'Longueur sur le plan', p.regle ? `${LIEUX[p.depart].nom} → ${LIEUX[p.arrivee].nom}, au mm` : 'pose la règle', p.regle ? fr(r.planCm) : '—', 'cm')}
      {carte('temps', Clock, 'Chronomètre', `moto à ${p.vitesse} km/h`, String(p.t), 'min')}
      {carte('compteur', Bike, 'Compteur de la moto', r.arrive ? 'arrivée' : 'distance parcourue', fr(r.parcourue), 'm')}
      {carte('pourcentage', Percent, 'Part du trajet parcourue', 'jauge du trajet', fr(r.pourcentage), '%')}
    </>
  );
}

function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const lieux = (k, label) => (
    <label className="gf-angle-cible">
      <span>{label}</span>
      <select value={p[k]} data-reglage={k} onChange={(e) => actions.regler(k, e.target.value)}>
        {Object.entries(LIEUX).map(([id, l]) => (
          <option key={id} value={id}>
            {l.nom}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Trajet (quartier fictif)</p>
        {lieux('depart', 'Départ')}
        {lieux('arrivee', 'Arrivée')}
        <label className="gf-angle-cible">
          <span>Échelle du plan</span>
          <select value={String(p.echelle)} data-reglage="echelle" onChange={(e) => actions.regler('echelle', Number(e.target.value))}>
            {ECHELLES.map((e) => (
              <option key={e} value={String(e)}>{`1/${e}`}</option>
            ))}
          </select>
        </label>
        <label className="gf-angle-cible">
          <span>Vitesse de la moto</span>
          <input type="number" min={VITESSE.min} max={VITESSE.max} step={VITESSE.pas} inputMode="numeric" value={p.vitesse} data-reglage="vitesse" onChange={(e) => e.target.value !== '' && actions.regler('vitesse', Number(e.target.value))} />
          <span>km/h</span>
        </label>
        <p className="gd-note">Changer un réglage ramène la moto au départ et remet le chronomètre à zéro.</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'plan-quartier'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="Échelle : 1 cm sur le plan représente E cm en réalité">
        <line x1="12" y1="24" x2="72" y2="24" stroke="#0a2257" strokeWidth="3" />
        <text x="12" y="16" fontSize="9" fill="#0a2257">1 cm sur le plan</text>
        <text x="84" y="27" fontSize="9" fill="#0a2257">→ 10 000 cm = 100 m (à 1/10 000)</text>
        <text x="12" y="56" fontSize="9" fill="#0a2257">distance = vitesse × temps</text>
        <text x="12" y="74" fontSize="9" fill="#0a2257">30 km/h = 30 000 m en 60 min = 500 m/min</text>
      </svg>
      <p className="gd-note">À l’échelle 1/E, une longueur réelle est E fois la longueur sur le plan. À vitesse constante, la distance parcourue est proportionnelle au temps ; le coefficient est la vitesse.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitTrajet = {
  moteur: moteurTrajet,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Échelle et vitesse',
  apresEnregistrement,
  graphique: true,
  evolution: false,
  libre: 'Mode libre : choisis un trajet, une échelle et une vitesse, et compare tes tableaux.',
};

export default kitTrajet;
