'use client';
// Kit « quartier et santé » (SVT 6e, L9 à L11) : mesures de prévention, temps qui passe,
// malades comptés ; tableau, graphique, schémas d'observation.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CalendarPlus, LocateFixed, RotateCcw, Users, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurQuartier } from '@/lab-engine/models/quartier/moteur';
import { MESURES, NOM_MALADES, PAS } from '@/lab-engine/models/quartier/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../quartier/Vue2D';
import Observation from '../quartier/Observation';
import { creerInteractions } from '../quartier/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../quartier/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du quartier en 3D…</div> });
export const MATERIEL_QUARTIER = {
  paludisme: ['quartier', 'moustiquaire', 'gite-larvaire', 'microscope'],
  ascaridiase: ['quartier', 'latrine', 'savon', 'microscope'],
  cholera: ['quartier', 'puits', 'savon', 'latrine'],
};

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  const maladie = useStore(store, (s) => s.montage.maladie);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL_QUARTIER[maladie].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone qs-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const pas = useStore(store, (s) => PAS[s.montage.maladie]);
  const b = (id, label, Icon, onClick) => (
    <button key={id} type="button" className="lb-outil" onClick={onClick} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le quartier">
      {b('jour', '+1 jour', CalendarPlus, () => actions.avancer(1))}
      {b('pas', pas === 7 ? '+1 semaine' : `+${pas} jours`, CalendarPlus, () => actions.avancer(pas))}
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
  const maladie = useStore(store, (s) => s.montage.maladie);
  const carte = (id, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        <Users size={18} />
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
      {carte('jour', 'Durée', 'depuis le début de l’observation', `jour ${r.jour}`)}
      {carte('malades', 'Aujourd’hui', NOM_MALADES[maladie], String(r.malades))}
      {carte('cas', 'Cas depuis le début', 'sur 60 habitants', String(r.cas))}
    </>
  );
}

function Reglages({ store, actions }) {
  const q = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <p className="gd-note">{q.jour > 0 ? 'Observation lancée : mesures verrouillées jusqu’à « Recommencer ».' : 'Choisis les mesures de prévention du quartier :'}</p>
      {MESURES[q.maladie].map((m) => (
        <label key={m.id} className="qs-mesure">
          <input type="checkbox" checked={!!q.mesures[m.id]} disabled={q.jour > 0} data-reglage={m.id} onChange={() => actions.basculer(m.id)} />
          <span>{m.nom}</span>
        </label>
      ))}
      <Presentation type={sel && equipement(sel) ? sel : 'quartier'} />
    </div>
  );
}

function Schema({ etat }) {
  const maladie = etat.montage.maladie;
  const texte = {
    paludisme: 'Le moustique (anophèle femelle) est le vecteur ; ses œufs, larves et nymphes vivent dans l’eau stagnante. Le plasmodium, agent pathogène, vit dans le sang.',
    ascaridiase: 'Les œufs sortent avec les selles et mûrissent dans le sol ; on avale les œufs mûrs avec des mains sales ou des légumes mal lavés.',
    cholera: 'Le vibrion sort avec les selles des malades ; il contamine l’eau de boisson et les aliments, puis entre par la bouche.',
  }[maladie];
  return (
    <>
      <Observation maladie={maladie} />
      <p className="gd-note">{texte}</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitQuartier = {
  moteur: moteurQuartier,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Agent pathogène et cycle',
  apresEnregistrement,
  graphique: true,
  evolution: false,
  libre: 'Mode libre : combine les mesures comme tu veux et compare l’évolution des malades.',
};

export default kitQuartier;
