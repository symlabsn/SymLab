'use client';
// Kit « rectangle produit » (maths 6e, A5) : cadre de multiplication quadrillé au dixième ; le
// rectangle L × l se découpe en plaques, barres et petits carrés comptés par le modèle.
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { Grid2x2, LocateFixed, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurProduit } from '@/lab-engine/models/produit/moteur';
import { MAX_L, MAX_LARG, texteDixiemes } from '@/lab-engine/models/produit/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../produit/Vue2D';
import { creerInteractions } from '../produit/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../produit/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du cadre en 3D…</div> });

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['cadre-multiplication', 'pieces-multiplication'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone pr-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le cadre">
      {b('decouper', 'Découper en pièces', Grid2x2, () => actions.decouper(), p.decoupe)}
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
  const ligne = (id, nom, v, couleur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone pr-pastille" style={{ background: couleur }} aria-hidden="true" />
      <div className="md-texte">
        <span className="md-titre">{nom}</span>
      </div>
      <output className="md-valeur">{p.decoupe ? v : '—'}</output>
    </div>
  );
  return (
    <>
      <p className="gd-note">
        Rectangle de {texteDixiemes(p.L)} sur {texteDixiemes(p.l)}
        {p.decoupe ? '' : ' · découpe-le pour compter ses pièces'}.
      </p>
      {ligne('plaques', 'Plaques (1 × 1)', r.plaques, '#1553c1')}
      {ligne('barres', 'Barres (1 × 0,1)', r.barres, '#1a8f4a')}
      {ligne('carres', 'Petits carrés (0,1 × 0,1)', r.carres, '#e08a00')}
    </>
  );
}

function Champ({ k, nom, valeur, max, actions }) {
  const [t, setT] = useState(texteDixiemes(valeur));
  useEffect(() => setT(texteDixiemes(valeur)), [valeur]);
  return (
    <label className="gf-angle-cible">
      <span>{nom}</span>
      <input type="text" inputMode="decimal" value={t} data-reglage={`dim-${k}`} onChange={(e) => setT(e.target.value)} onBlur={() => actions.regler(k, t)} onKeyDown={(e) => e.key === 'Enter' && actions.regler(k, t)} aria-label={`${nom} (de 0,1 à ${max})`} />
    </label>
  );
}

function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Côtés du rectangle (au dixième)</p>
        <Champ k="L" nom="Longueur" valeur={p.L} max={MAX_L / 10} actions={actions} />
        <Champ k="l" nom="Largeur" valeur={p.l} max={MAX_LARG / 10} actions={actions} />
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'cadre-multiplication'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="Rectangle 2,3 sur 1,2 découpé en 2 plaques, 7 barres et 6 petits carrés">
        <rect x="10" y="30" width="40" height="40" fill="#1553c1" stroke="#fff" />
        <rect x="50" y="30" width="40" height="40" fill="#1553c1" stroke="#fff" />
        <rect x="90" y="30" width="12" height="40" fill="#1a8f4a" />
        <rect x="10" y="22" width="80" height="8" fill="#1a8f4a" />
        <rect x="90" y="22" width="12" height="8" fill="#e08a00" />
        <text x="120" y="40" fontSize="9" fill="#0a2257">2,3 × 1,2</text>
        <text x="120" y="54" fontSize="9" fill="#0a2257">= 2 + 0,7 + 0,06</text>
        <text x="120" y="68" fontSize="9" fill="#0a2257">= 2,76</text>
      </svg>
      <p className="gd-note">Une plaque vaut 1, une barre 0,1, un petit carré 0,01. On peut aussi calculer 23 × 12 = 276, puis placer la virgule : 2 chiffres après la virgule en tout dans les facteurs, donc 2,76.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitProduit = {
  moteur: moteurProduit,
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
  libre: 'Mode libre : règle les côtés, découpe et compte les pièces de chaque produit.',
};

export default kitProduit;
