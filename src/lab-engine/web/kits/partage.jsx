'use client';
// Kit « partage décimal » (maths 6e, A6) : un tas de blocs partagé en parts égales, en 3D et en 2D.
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { LocateFixed, Scissors, Share2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurPartage } from '@/lab-engine/models/partage/moteur';
import { PARTS_MAX, PARTS_MIN, peutCasser, peutDistribuer } from '@/lab-engine/models/partage/modele';
import { COLONNES, texteDecomposition, texteNombre } from '@/lab-engine/models/blocs/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../partage/Vue2D';
import { creerInteractions } from '../partage/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../partage/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du partage en 3D…</div> });
const NOMS = { dizaines: 'Dizaines', unites: 'Unités', dixiemes: 'Dixièmes', centiemes: 'Centièmes' };

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['blocs-base-dix', 'assiettes-partage'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone pa-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const k = useStore(store, (s) => s.extra.colonne ?? 'unites');
  const b = (id, label, Icon, onClick, { desactive = false, on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes du partage">
      {COLONNES.map((c) => b(`col-${c}`, `${NOMS[c]} (${p.tas[c]})`, null, () => actions.colonne(c), { on: k === c }))}
      <span className="am-separateur" aria-hidden="true" />
      {b('distribuer', 'Distribuer', Share2, () => actions.distribuer(), { desactive: !peutDistribuer(p, k) })}
      {b('casser', 'Casser en 10', Scissors, () => actions.casser(), { desactive: !peutCasser(p, k) })}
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
      <div className="md-carte" data-mesure="part">
        <span className="md-icone" aria-hidden="true">
          <Share2 size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Une part</span>
          <span className="md-source">{texteDecomposition(p.parPart)}</span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {texteNombre(r.part)}
        </output>
      </div>
      <div className="md-carte" data-mesure="reste">
        <span className="md-icone" aria-hidden="true">
          <Scissors size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Dans le tas</span>
          <span className="md-source">{r.termine ? 'partage terminé' : 'partage en cours'}</span>
        </div>
        <output className="md-valeur">{texteNombre(r.reste)}</output>
      </div>
    </>
  );
}

function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const [n, setN] = useState(texteNombre(p.nombre));
  const [k, setK] = useState(String(p.parts));
  useEffect(() => {
    setN(texteNombre(p.nombre));
    setK(String(p.parts));
  }, [p.nombre, p.parts]);
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Nouveau partage (le tas est reconstitué)</p>
        <label className="gf-angle-cible">
          <span>Nombre</span>
          <input type="text" inputMode="decimal" value={n} data-reglage="nombre" onChange={(e) => setN(e.target.value)} />
        </label>
        <label className="gf-angle-cible">
          <span>Parts</span>
          <input type="number" min={PARTS_MIN} max={PARTS_MAX} value={k} data-reglage="parts" onChange={(e) => setK(e.target.value)} />
        </label>
        <button type="button" className="lb-outil" data-geste="nouveau-partage" onClick={() => actions.regler(n, Number(k))}>
          Préparer le partage
        </button>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'assiettes-partage'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 80" className="gf-schema" role="img" aria-label="Division posée de 7,5 par 3 : 2,5">
        <text x="20" y="22" fontSize="12" fill="#0a2257">7,5</text>
        <path d="M55 8 V60 M55 28 H110" stroke="#0a2257" />
        <text x="66" y="22" fontSize="12" fill="#0a2257">3</text>
        <text x="66" y="44" fontSize="12" fill="#0a2257">2,5</text>
        <text x="20" y="40" fontSize="10" fill="#0a2257">1 5</text>
        <text x="20" y="58" fontSize="10" fill="#0a2257">  0</text>
        <text x="120" y="30" fontSize="9" fill="#0a2257">2 unités par part, reste 1</text>
        <text x="120" y="44" fontSize="9" fill="#0a2257">1 unité = 10 dixièmes</text>
        <text x="120" y="58" fontSize="9" fill="#0a2257">15 dixièmes : 5 par part</text>
      </svg>
      <p className="gd-note">Chaque distribution correspond à un chiffre du quotient ; casser un bloc correspond à « abaisser » le chiffre suivant dans la division posée.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitPartage = {
  moteur: moteurPartage,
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
  libre: 'Mode libre : choisis un nombre et un nombre de parts, partage et observe le reste.',
};

export default kitPartage;
