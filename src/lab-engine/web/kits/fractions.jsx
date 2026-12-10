'use client';
// Kit « bandes de fractions » (maths 5e, A3) : deux bandes A et B, que l'on coupe, regroupe,
// compare et met bout à bout.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Equal, LocateFixed, Minus, Plus, Scissors, Combine, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurFractions } from '@/lab-engine/models/fractions/moteur';
import { D_MAX, encadrement, irreductible, texteFrac } from '@/lab-engine/models/fractions/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../fractions/Vue2D';
import { creerInteractions } from '../fractions/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../fractions/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des bandes en 3D…</div> });
const MATERIEL = ['bandes-fractions', 'cutter-fractions'];
const K = [2, 3, 4, 5];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone fr-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { on = false, titre } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on} title={titre}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les bandes">
      {b('bande-a', 'Bande A', null, () => actions.activer('a'), { on: f.active === 'a' })}
      {b('bande-b', 'Bande B', null, () => actions.activer('b'), { on: f.active === 'b' })}
      <span className="am-separateur" aria-hidden="true" />
      {K.map((k) => b(`couper-${k}`, `Couper en ${k}`, Scissors, () => actions.couper(k), { titre: `Couper chaque part de la bande ${f.active.toUpperCase()} en ${k}` }))}
      <span className="am-separateur" aria-hidden="true" />
      {K.map((k) => b(`regrouper-${k}`, `Regrouper par ${k}`, Combine, () => actions.regrouper(k), { titre: `Regrouper les parts de la bande ${f.active.toUpperCase()} par ${k}` }))}
      <span className="am-separateur" aria-hidden="true" />
      {b('somme', 'A + B bout à bout', Plus, () => actions.assembler('+'))}
      {b('difference', 'Retirer B de A', Minus, () => actions.assembler('−'))}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const f = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        {Icon ? <Icon size={18} /> : null}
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
      {carte('a', null, 'Bande A', `${f.a.d} part(s) par unité${irreductible(f.a) ? ', irréductible' : ''}`, texteFrac(f.a))}
      {carte('b', null, 'Bande B', `${f.b.d} part(s) par unité${irreductible(f.b) ? ', irréductible' : ''}`, texteFrac(f.b))}
      {carte('comparaison', Equal, 'Comparaison des longueurs', r.memesParts ? 'mêmes parts : compare les nombres de parts' : 'parts de tailles différentes', `A ${r.comparaison} B`)}
      {f.resultat && carte('resultat', f.resultat.op === '+' ? Plus : Minus, f.resultat.op === '+' ? 'A + B' : 'A − B', `entre ${encadrement(f.resultat)[0]} et ${encadrement(f.resultat)[1]}`, texteFrac(f.resultat))}
    </>
  );
}

function Reglages({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const champ = (nom, k, label) => (
    <label className="gf-angle-cible" key={`${nom}${k}`}>
      <span>{label}</span>
      <input type="number" min={k === 'd' ? 1 : 0} max={k === 'd' ? D_MAX : 2 * f[nom].d} step="1" inputMode="numeric" value={f[nom][k]} data-reglage={`${nom}-${k}`} onChange={(e) => e.target.value !== '' && actions.choisir(nom, k === 'n' ? Number(e.target.value) : f[nom].n, k === 'd' ? Number(e.target.value) : f[nom].d)} />
    </label>
  );
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Bande A</p>
        {champ('a', 'n', 'Parts coloriées')}
        {champ('a', 'd', 'Parts par unité')}
        <p className="rg-label">Bande B</p>
        {champ('b', 'n', 'Parts coloriées')}
        {champ('b', 'd', 'Parts par unité')}
        <p className="gd-note">Au plus {D_MAX} parts par unité et deux unités par bande.</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'bandes-fractions'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 96" className="gf-schema" role="img" aria-label="2/3 coupé en 4 donne 8/12 ; 3/4 coupé en 3 donne 9/12">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`a${i}`} x={10 + i * 15} y="12" width="15" height="18" fill={i < 8 ? '#3d7be0' : '#fff'} stroke="#0a2257" strokeWidth="0.8" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`b${i}`} x={10 + i * 15} y="40" width="15" height="18" fill={i < 9 ? '#2fa24f' : '#fff'} stroke="#0a2257" strokeWidth="0.8" />
        ))}
        <text x="10" y="76" fontSize="9" fill="#0a2257">2/3 = 8/12 et 3/4 = 9/12, donc 2/3 &lt; 3/4</text>
        <text x="10" y="90" fontSize="9" fill="#0a2257">2/3 + 3/4 = 8/12 + 9/12 = 17/12</text>
      </svg>
      <p className="gd-note">On ne change pas une fraction en multipliant ou en divisant son numérateur et son dénominateur par un même nombre non nul. Pour additionner, on prend d’abord le même dénominateur.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitFractions = {
  moteur: moteurFractions,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Fractions égales',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : choisis tes fractions, coupe, regroupe, compare et additionne.',
};

export default kitFractions;
