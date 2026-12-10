'use client';
// Kit « circuit électrique » du laboratoire : paillasse 3D et 2D, boîte à matériel, outils,
// réglages des appareils, mesures directes, schéma normalisé. Le cadre commun (LaboExperience)
// ne connaît que l'interface du kit.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { LocateFixed, Move, RotateCw, Square, Trash2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurCircuit } from '@/lab-engine/models/circuit/moteur';
import Plan2D from '../circuit/Plan2D';
import Reglages from '../circuit/Reglages';
import MesuresDirectes from '../circuit/MesuresDirectes';
import SchemaReference from '../circuit/SchemaReference';
import { creerInteractions, NOMS_TYPES } from '../circuit/interactions';
import { COULEURS_FILS, nomBorne } from '../circuit/geometrie';

const Scene3D = dynamic(() => import('../circuit/Scene3D'), {
  ssr: false,
  loading: () => <div className="lb-chargement">Chargement de la paillasse 3D…</div>,
});

const nf = (x, d = 1) => x.toFixed(d).replace('.', ',');
const NOMS_BOITE = { generateur: 'Générateur', pile: 'Pile', resistor: 'Résistance', lampe: 'Lampe', interrupteur: 'Interrupteur', multimetre: 'Multimètre' };

function FilEnCours({ store, actions }) {
  const filDe = useStore(store, (s) => s.extra.filDe ?? null);
  const couleur = useStore(store, (s) => s.extra.couleur ?? 'rouge');
  const composants = useStore(store, (s) => s.montage.composants);
  if (!filDe) return null;
  return (
    <div className="lb-fil" role="status">
      <span className="lb-pastille" style={{ background: COULEURS_FILS[couleur] }} aria-hidden="true" />
      Fil {couleur} depuis {nomBorne(composants, filDe)} : touche une autre borne.
      <button type="button" className="lb-lien" onClick={() => actions.annulerFil()}>
        Annuler
      </button>
    </div>
  );
}

function BoiteMateriel({ exp, store, actions }) {
  const mode = useStore(store, (s) => s.mode);
  const defiId = useStore(store, (s) => s.defiId);
  const couleur = useStore(store, (s) => s.extra.couleur ?? 'rouge');
  const ajoutables = exp.boite ? exp.boite(mode, defiId).ajoutables : Object.keys(NOMS_TYPES);
  return (
    <div className="lb-boite" role="group" aria-label="Boîte à matériel">
      {ajoutables.map((t) => (
        <button key={t} type="button" className="lb-boite-item" onClick={() => actions.ajouter(t)} aria-label={`Ajouter : ${NOMS_TYPES[t]}`} title={`Ajouter : ${NOMS_TYPES[t]}`}>
          <span className={`lb-boite-icone lb-boite-icone--${t}`} aria-hidden="true" />
          <span>{NOMS_BOITE[t]}</span>
        </button>
      ))}
      <div className="lb-boite-fils" role="radiogroup" aria-label="Couleur du prochain fil">
        <span>Fils</span>
        {Object.entries(COULEURS_FILS).map(([nom, c]) => (
          <button key={nom} type="button" role="radio" aria-checked={couleur === nom} aria-label={`Fil ${nom}`} className={`lb-couleur${couleur === nom ? ' is-on' : ''}`} style={{ background: c }} onClick={() => actions.couleur(nom)} />
        ))}
      </div>
    </div>
  );
}

function Outils({ store, actions, api, vue }) {
  const outil = useStore(store, (s) => s.outil);
  const b = (id, label, Icon, onClick, on = false, icone = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}${icone ? ' lb-outil--icone' : ''}`} onClick={onClick} aria-pressed={icone ? undefined : on} title={label}>
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils" role="toolbar" aria-label="Outils de la paillasse">
      {b('deplacer', 'Déplacer', Move, () => actions.outil('deplacer'), outil === 'deplacer')}
      {b('pivoter', 'Pivoter', RotateCw, () => actions.outil('pivoter'), outil === 'pivoter')}
      {b('supprimer', 'Retirer', Trash2, () => actions.outil('supprimer'), outil === 'supprimer')}
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85), false, true)}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18), false, true)}
      {vue === '3d' && b('dessus', 'Vue de dessus', Square, () => api.current?.vueDessus(), false, true)}
      {b('recentrer', 'Recentrer la vue', LocateFixed, () => api.current?.recentrer(), false, true)}
    </div>
  );
}

function apresEnregistrement(store) {
  return (m) => {
    const d = m.donnees;
    const s = store.getState();
    if (d.dipole && d.U !== null && d.I !== null) {
      s.annoncer('succes', `Mesure n° ${m.n} enregistrée pour ${d.dipole.etiquette} : U = ${nf(d.U, 2)} V ; I = ${nf(d.I * 1000, 1)} mA.`);
    } else {
      s.annoncer('info', `Mesure n° ${m.n} enregistrée, sans couple (U ; I) : il faut un voltmètre aux bornes du dipôle et un ampèremètre en série avec lui.`);
    }
  };
}


function Schema({ etat }) {
  return (
    <>
      <SchemaReference variante={etat.mode === 'defi' && etat.defiId === 'lampe-9v' ? 'lampe' : 'ohm'} dipole={etat.mode === 'defi' && etat.defiId === 'resistance-effacee' ? 'X' : 'R1'} />
      <p className="gd-note">Symboles normalisés. Le voltmètre est en dérivation, l’ampèremètre en série : le courant entre par la douille A.</p>
    </>
  );
}

function ReglagesCircuit({ store, actions, restrictions }) {
  return <Reglages store={store} actions={actions} sansOhmmetre={restrictions.includes('sans-ohmmetre')} />;
}

const kitCircuit = {
  moteur: moteurCircuit,
  Vue3D: Scene3D,
  Vue2D: Plan2D,
  creerInteractions,
  Boite: BoiteMateriel,
  Outils,
  EnCours: FilEnCours,
  MesuresDirectes,
  Reglages: ReglagesCircuit,
  Schema,
  apresEnregistrement,
  graphique: true,
  libre: 'Mode libre : ajoute du matériel et réalise tes propres montages.',
};

export default kitCircuit;
