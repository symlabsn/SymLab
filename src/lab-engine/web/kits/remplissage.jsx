'use client';
// Kit « remplissage d'un bidon » (maths 6e, A8) : robinet, bidon gradué, chronomètre ; tableau et
// graphique des mesures.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Droplets, LocateFixed, Timer, Trash2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurRemplissage } from '@/lab-engine/models/remplissage/moteur';
import { DEBITS, texteLitres, texteTemps } from '@/lab-engine/models/remplissage/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../remplissage/Vue2D';
import { creerInteractions } from '../remplissage/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../remplissage/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du robinet en 3D…</div> });
const MATERIEL = ['robinet-debit', 'bidon-gradue', 'chronometre'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone rp-icone--${m}`} aria-hidden="true" />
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
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le robinet">
      {b('ouvrir-30', 'Ouvrir 30 s', Droplets, () => actions.ouvrir(30))}
      {b('ouvrir-60', 'Ouvrir 1 min', Droplets, () => actions.ouvrir(60))}
      {b('vider', 'Vider le bidon', Trash2, () => actions.vider())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <div className="md-carte" data-mesure="temps">
        <span className="md-icone" aria-hidden="true">
          <Timer size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Chronomètre</span>
          <span className="md-source">temps d’ouverture cumulé</span>
        </div>
        <output className="md-valeur">{texteTemps(r.t)}</output>
      </div>
      <div className="md-carte" data-mesure="niveau">
        <span className="md-icone" aria-hidden="true">
          <Droplets size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Niveau lu sur le bidon</span>
          <span className="md-source">graduation au décilitre</span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {texteLitres(r.niveau)}
        </output>
      </div>
    </>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <div className="rg-bloc">
        <label className="gf-angle-cible">
          <span>Débit du robinet</span>
          <select value={r.debit} data-reglage="debit" onChange={(e) => actions.debit(Number(e.target.value))}>
            {DEBITS.map((d) => (
              <option key={d} value={d}>
                {String(d / 10).replace('.', ',')} L/min
              </option>
            ))}
          </select>
        </label>
        <label className="gf-angle-cible">
          <span>Eau au départ</span>
          <select value={r.initial} data-reglage="initial" onChange={(e) => actions.initial(Number(e.target.value))}>
            {[0, 10, 20, 50].map((d) => (
              <option key={d} value={d}>
                {String(d / 10).replace('.', ',')} L
              </option>
            ))}
          </select>
        </label>
        <p className="gd-note">Changer un réglage remet le chronomètre à zéro.</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'robinet-debit'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 100" className="gf-schema" role="img" aria-label="Tableau de proportionnalité temps-volume et droite passant par l'origine">
        <path d="M20 85 H110 M20 85 V10" stroke="#0a2257" />
        <path d="M20 85 L105 20" stroke="#1553c1" strokeWidth="2" />
        <text x="112" y="88" fontSize="8" fill="#0a2257">t</text>
        <text x="12" y="12" fontSize="8" fill="#0a2257">V</text>
        <text x="122" y="30" fontSize="9" fill="#0a2257">t (min) : 1 · 2 · 3</text>
        <text x="122" y="44" fontSize="9" fill="#0a2257">V (L) : 1,2 · 2,4 · 3,6</text>
        <text x="122" y="58" fontSize="9" fill="#0a2257">× 1,2</text>
      </svg>
      <p className="gd-note">Deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre, le coefficient de proportionnalité. Leur graphique est une droite qui passe par l’origine.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitRemplissage = {
  moteur: moteurRemplissage,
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
  libre: 'Mode libre : règle le débit et l’eau au départ, mesure et compare les tableaux.',
};

export default kitRemplissage;
