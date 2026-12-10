'use client';
// Kit « blocs décimaux » (maths 6e, A1 à A3) : tapis de numération en 3D et tableau en 2D ;
// ajouter, retirer, casser un bloc en dix, grouper dix blocs.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Blocks, LocateFixed, Minus, Plus, Scissors, Trash2, Combine, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurBlocs } from '@/lab-engine/models/blocs/moteur';
import { COLONNES, peutCasser, peutGrouper, texteNombre } from '@/lab-engine/models/blocs/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../blocs/Vue2D';
import { creerInteractions } from '../blocs/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../blocs/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du tapis en 3D…</div> });
const NOMS = { dizaines: 'Dizaines', unites: 'Unités', dixiemes: 'Dixièmes', centiemes: 'Centièmes' };

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['tapis-numeration', 'blocs-base-dix'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone bl-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const b = useStore(store, (s) => s.montage);
  const k = useStore(store, (s) => s.extra.colonne ?? 'unites');
  const btn = (id, label, Icon, onClick, { desactive = false, on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le tapis">
      {COLONNES.map((c) => btn(`col-${c}`, NOMS[c], null, () => actions.colonne(c), { on: k === c }))}
      <span className="am-separateur" aria-hidden="true" />
      {btn('plus', '+ 1 bloc', Plus, () => actions.plus())}
      {btn('moins', '− 1 bloc', Minus, () => actions.moins(), { desactive: b.n[k] === 0 })}
      {btn('casser', 'Casser en 10', Scissors, () => actions.casser(), { desactive: !peutCasser(b, k) })}
      {btn('grouper', 'Grouper 10', Combine, () => actions.grouper(), { desactive: !peutGrouper(b, k) })}
      {btn('vider', 'Vider', Trash2, () => actions.vider())}
      <span className="am-separateur" aria-hidden="true" />
      {btn('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {btn('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {btn('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const b = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <div className="md-carte" data-mesure="nombre">
        <span className="md-icone" aria-hidden="true">
          <Blocks size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Nombre sur le tapis</span>
          <span className="md-source">{r.decomposition}</span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {r.ecriture ?? 'à grouper'}
        </output>
      </div>
      <p className="gd-note" data-mesure="blocs">
        {r.blocs} bloc(s) sur le tapis{b.depart ? ` · nombre de départ : ${texteNombre(b.depart)}` : ''}.
      </p>
    </>
  );
}

function Reglages({ store }) {
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <p className="gd-note">Une plaque vaut 1 unité. Dix plaques font une dizaine ; une barre vaut un dixième de plaque ; un petit cube vaut un centième.</p>
      <Presentation type={sel && equipement(sel) ? sel : 'blocs-base-dix'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="Une plaque égale dix barres ; une barre égale dix petits cubes">
        <rect x="8" y="14" width="50" height="50" fill="#1553c1" />
        <text x="64" y="44" fontSize="12" fill="#0a2257">=</text>
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={76 + i * 5.5} y="14" width="4.5" height="50" fill="#1a8f4a" />
        ))}
        <text x="136" y="44" fontSize="12" fill="#0a2257">;</text>
        <rect x="146" y="14" width="4.5" height="50" fill="#1a8f4a" />
        <text x="156" y="44" fontSize="12" fill="#0a2257">=</text>
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={168 + (i % 2) * 6} y={14 + Math.floor(i / 2) * 10} width="4.5" height="4.5" fill="#e08a00" />
        ))}
        <text x="10" y="82" fontSize="9" fill="#0a2257">1 unité = 10 dixièmes ; 1 dixième = 10 centièmes</text>
      </svg>
      <p className="gd-note">Dans un nombre décimal, chaque chiffre vaut dix fois moins que celui de sa gauche : 2,35 = 2 unités 3 dixièmes 5 centièmes = 235 centièmes.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitBlocs = {
  moteur: moteurBlocs,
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
  libre: 'Mode libre : construis des nombres, casse et groupe les blocs, observe que la valeur ne change pas.',
};

export default kitBlocs;
