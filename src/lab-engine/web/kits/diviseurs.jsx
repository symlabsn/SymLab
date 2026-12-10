'use client';
// Kit « jetons et carrelage » (maths 5e, A2) : ranger n jetons en lignes de c (division
// euclidienne, diviseurs) ou carreler un sol avec des carreaux carrés (diviseurs communs, PGCD).
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Grid2x2, LocateFixed, Minus, Plus, Rows3, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurDiviseurs } from '@/lab-engine/models/diviseurs/moteur';
import { LIMITES, SOLS } from '@/lab-engine/models/diviseurs/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../diviseurs/Vue2D';
import { creerInteractions } from '../diviseurs/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../diviseurs/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la paillasse en 3D…</div> });
const MATERIEL = ['jetons', 'sol-carrelage', 'carreaux-carres'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone dv-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const d = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { on = false, desactive = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const k = d.scene === 'jetons' ? 'colonnes' : 'c';
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la paillasse">
      {b('scene-jetons', 'Jetons', Rows3, () => actions.scene('jetons'), { on: d.scene === 'jetons' })}
      {b('scene-carrelage', 'Carrelage', Grid2x2, () => actions.scene('carrelage'), { on: d.scene === 'carrelage' })}
      <span className="am-separateur" aria-hidden="true" />
      {b('moins', d.scene === 'jetons' ? 'Une colonne de moins' : 'Carreau plus petit', Minus, () => actions.pas(k, -1), { desactive: d[k] <= 1 })}
      {b('plus', d.scene === 'jetons' ? 'Une colonne de plus' : 'Carreau plus grand', Plus, () => actions.pas(k, 1))}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const d = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur, unite = '') => (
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
  if (d.scene === 'jetons')
    return (
      <>
        {carte('lignes', Rows3, 'Lignes complètes', `${d.n} jetons, ${d.colonnes} par ligne`, String(r.lignes))}
        {carte('reste', Minus, 'Jetons restants', 'en orange', String(r.reste))}
      </>
    );
  return (
    <>
      {carte('entiers', Grid2x2, 'Carreaux entiers', `${r.nL} sur la longueur × ${r.nl} sur la largeur`, String(r.entiers))}
      {carte('chute-L', Minus, 'Chute sur la longueur', `sol de ${d.L} cm`, String(r.resteL), 'cm')}
      {carte('chute-l', Minus, 'Chute sur la largeur', `sol de ${d.l} cm`, String(r.restel), 'cm')}
    </>
  );
}

function Reglages({ store, actions }) {
  const d = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const champ = (k, label, unite = '') => (
    <label className="gf-angle-cible" key={k}>
      <span>{label}</span>
      <input type="number" min={LIMITES[k][0]} max={LIMITES[k][1]} step="1" inputMode="numeric" value={d[k]} data-reglage={k} onChange={(e) => e.target.value !== '' && actions.regler(k, Number(e.target.value))} />
      {unite && <span>{unite}</span>}
    </label>
  );
  const iSol = SOLS.findIndex(([L, l]) => L === d.L && l === d.l);
  return (
    <div className="rg">
      <div className="rg-bloc">
        {d.scene === 'jetons' ? (
          <>
            <p className="rg-label">Jetons (de 1 à 60)</p>
            {champ('n', 'Nombre de jetons')}
            {champ('colonnes', 'Jetons par ligne')}
          </>
        ) : (
          <>
            <p className="rg-label">Sol et carreaux (en cm)</p>
            <label className="gf-angle-cible">
              <span>Sol</span>
              <select value={iSol >= 0 ? String(iSol) : ''} data-reglage="sol" onChange={(e) => e.target.value !== '' && actions.sol(Number(e.target.value))}>
                <option value="">(le mien)</option>
                {SOLS.map(([L, l], i) => (
                  <option key={i} value={String(i)}>{`${L} cm × ${l} cm`}</option>
                ))}
              </select>
            </label>
            {champ('L', 'Longueur', 'cm')}
            {champ('l', 'Largeur', 'cm')}
            {champ('c', 'Côté du carreau', 'cm')}
          </>
        )}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : d.scene === 'jetons' ? 'jetons' : 'sol-carrelage'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 100" className="gf-schema" role="img" aria-label="14 jetons rangés par 4 : 3 lignes et 2 jetons restants">
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={20 + (i % 4) * 18} cy={18 + Math.floor(i / 4) * 18} r="7" fill={i >= 12 ? '#f08a24' : '#1553c1'} />
        ))}
        <text x="100" y="40" fontSize="11" fill="#0a2257">14 = 4 × 3 + 2</text>
        <text x="100" y="58" fontSize="9" fill="#0a2257">dividende = diviseur × quotient + reste</text>
        <text x="100" y="74" fontSize="9" fill="#0a2257">reste plus petit que le diviseur</text>
      </svg>
      <p className="gd-note">c divise n quand le reste de la division de n par c est 0. Un nombre premier a exactement deux diviseurs : 1 et lui-même. Le PGCD de deux nombres est leur plus grand diviseur commun.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitDiviseurs = {
  moteur: moteurDiviseurs,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Division euclidienne',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : range des jetons de toutes les façons, ou carrelle des sols de tes dimensions.',
};

export default kitDiviseurs;
