'use client';
// Kit « boîte à choix » (SVT 6e, L2) : régler les deux compartiments, attendre, compter.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bug, LocateFixed, RotateCcw, Timer, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurChoix } from '@/lab-engine/models/choix/moteur';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../choix/Vue2D';
import { creerInteractions } from '../choix/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../choix/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la boîte à choix en 3D…</div> });
const MATERIEL = ['boite-choix', 'cloportes', 'papier-humide', 'cache-carton'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone bc-icone--${m}`} aria-hidden="true" />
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
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la boîte à choix">
      {b('attendre-1', 'Attendre 1 min', Timer, () => actions.attendre(1))}
      {b('attendre-5', 'Attendre 5 min', Timer, () => actions.attendre(5))}
      {b('recommencer', 'Reposer au milieu', RotateCcw, () => actions.recommencer())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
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
      {carte('temps', Timer, 'Temps', 'depuis la pose au milieu', `${r.t} min`)}
      {carte('A', Bug, 'Cloportes en A', 'compartiment de gauche', r.t ? String(r.A) : '—')}
      {carte('B', Bug, 'Cloportes en B', 'compartiment de droite', r.t ? String(r.B) : '—')}
    </>
  );
}

function Reglages({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const ligne = (cote) => (
    <div className="rg-bloc" key={cote}>
      <p className="gd-note">
        <strong>Compartiment {cote}</strong> ({cote === 'A' ? 'gauche' : 'droite'})
      </p>
      <div className="mi-choix">
        <button type="button" className={`mi-bouton${!b[cote].humide ? ' is-on' : ''}`} data-reglage={`${cote}-sec`} onClick={() => actions.regler(cote, { humide: false })}>
          sec
        </button>
        <button type="button" className={`mi-bouton${b[cote].humide ? ' is-on' : ''}`} data-reglage={`${cote}-humide`} onClick={() => actions.regler(cote, { humide: true })}>
          papier humide
        </button>
        <button type="button" className={`mi-bouton${!b[cote].sombre ? ' is-on' : ''}`} data-reglage={`${cote}-eclaire`} onClick={() => actions.regler(cote, { sombre: false })}>
          éclairé
        </button>
        <button type="button" className={`mi-bouton${b[cote].sombre ? ' is-on' : ''}`} data-reglage={`${cote}-sombre`} onClick={() => actions.regler(cote, { sombre: true })}>
          sous un cache
        </button>
      </div>
    </div>
  );
  return (
    <div className="rg">
      {ligne('A')}
      {ligne('B')}
      <p className="gd-note">Changer un réglage repose les cloportes au milieu et remet le temps à zéro.</p>
      <Presentation type={sel && equipement(sel) ? sel : 'boite-choix'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="Boîte à choix : un seul facteur change entre A et B">
        <rect x="10" y="20" width="95" height="50" fill="#b7c8d8" stroke="#0a2257" />
        <rect x="105" y="20" width="95" height="50" fill="#f3ecdc" stroke="#0a2257" />
        <text x="57" y="14" textAnchor="middle" fontSize="8.5">A : humide, éclairé</text>
        <text x="152" y="14" textAnchor="middle" fontSize="8.5">B : sec, éclairé</text>
        <text x="105" y="84" textAnchor="middle" fontSize="8">un seul facteur change : l’humidité</text>
      </svg>
      <p className="gd-note">Pour savoir si un facteur (humidité, lumière) agit, on ne fait varier que lui entre les deux compartiments ; l’expérience avec deux compartiments identiques est le témoin.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitChoix = {
  moteur: moteurChoix,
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
  libre: 'Mode libre : teste toutes les combinaisons de conditions et refais plusieurs essais.',
};

export default kitChoix;
