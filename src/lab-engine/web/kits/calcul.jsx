'use client';
// Kit « arbre de calcul » (maths 6e, A7) : l'expression en ligne, dont l'élève choisit l'opération
// à effectuer ; le schéma de calcul se construit en 3D et en 2D.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Calculator, ListOrdered, LocateFixed, RotateCcw, TriangleAlert, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurCalcul } from '@/lab-engine/models/calcul/moteur';
import { EXPRESSIONS, texteNb } from '@/lab-engine/models/calcul/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../calcul/Vue2D';
import { creerInteractions } from '../calcul/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../calcul/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de l’arbre de calcul en 3D…</div> });
const MATERIEL = ['tableau-calcul', 'arbre-calcul'];
/** Ce qui touche un signe : un nombre, ou une parenthèse (« (…) »). */
const operande = (j) => (j?.k === 'n' ? texteNb(j.v) : '(…)');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone ac-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const c = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick) => (
    <button key={id} type="button" className="lb-outil" onClick={onClick} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Expression à calculer">
      <span className="ac-ligne" aria-label="Expression en cours">
        {c.ligne.map((x, i) =>
          x.k === 'op' ? (
            <button key={i} type="button" className={`ac-jeton ac-jeton--op${c.refus?.i === i ? ' is-refus' : ''}`} data-geste={`op-${i}`} aria-label={x.o === '^' ? `Calculer ${operande(c.ligne[i - 1])} à la puissance ${operande(c.ligne[i + 1])}` : `Effectuer ${operande(c.ligne[i - 1])} ${x.o} ${operande(c.ligne[i + 1])}`} onClick={() => actions.effectuer(i)}>
              {x.o === '^' ? 'puiss.' : x.o}
            </button>
          ) : (
            <span key={i} className={`ac-jeton${c.ligne[i - 1]?.k === 'op' && c.ligne[i - 1].o === '^' ? ' ac-jeton--exposant' : ''}`}>
              {x.k === 'n' ? texteNb(x.v) : x.k}
            </span>
          ),
        )}
      </span>
      <span className="am-separateur" aria-hidden="true" />
      {b('recommencer', 'Recommencer', RotateCcw, () => actions.recommencer())}
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const c = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id}>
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
      {carte('resultat', Calculator, 'Résultat', c.depart, r.termine ? texteNb(r.valeur ?? 0) : 'en cours')}
      {carte('etapes', ListOrdered, 'Étapes faites', c.etapes[c.etapes.length - 1] ?? 'aucune', String(c.etapes.length))}
      {carte('erreurs', TriangleAlert, 'Choix refusés', 'priorités non respectées', String(c.erreurs))}
    </>
  );
}

function Reglages({ store, actions }) {
  const c = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const [texte, setTexte] = useState('');
  const liste = c.liste ?? EXPRESSIONS;
  return (
    <div className="rg">
      <div className="rg-bloc">
        <label className="gf-angle-cible">
          <span>Expression</span>
          <select value={liste.includes(c.depart) ? c.depart : ''} data-reglage="expression" onChange={(e) => e.target.value && actions.expression(e.target.value)}>
            <option value="">(la mienne)</option>
            {liste.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <form
          className="gf-angle-cible"
          onSubmit={(e) => {
            e.preventDefault();
            if (actions.expression(texte)) setTexte('');
          }}
        >
          <label>
            <span>Écris ton expression</span>
            <input type="text" inputMode="decimal" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="ex. (3 + 4) × 5 − 2" data-reglage="saisie" />
          </label>
          <button type="submit" className="lb-outil" data-geste="nouvelle-expression">
            Calculer
          </button>
        </form>
        <p className="gd-note">Pour multiplier, tape × ou x ou * ; pour diviser, : ou / ; pour une puissance, ^ (5^2 s’écrit 5²).</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'tableau-calcul'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Schéma de calcul de 3 + 4 × 5">
        {[
          [30, 18, '3'],
          [110, 18, '4'],
          [180, 18, '5'],
        ].map(([x, y, t]) => (
          <g key={t}>
            <rect x={x - 14} y={y - 10} width="28" height="20" rx="4" fill="#dbe8fb" stroke="#0a2257" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="10">{t}</text>
          </g>
        ))}
        <path d="M110 28 L145 52 M180 28 L145 52 M30 28 L90 82 M145 72 L90 82" stroke="#0a2257" />
        <rect x="131" y="52" width="28" height="20" rx="4" fill="#f6c75a" stroke="#0a2257" />
        <text x="145" y="66" textAnchor="middle" fontSize="10">20</text>
        <text x="166" y="50" fontSize="10">×</text>
        <rect x="76" y="82" width="28" height="20" rx="4" fill="#2fa84f" stroke="#0a2257" />
        <text x="90" y="96" textAnchor="middle" fontSize="10" fill="#fff">23</text>
        <text x="110" y="80" fontSize="10">+</text>
      </svg>
      <p className="gd-note">Ordre des calculs : d’abord les parenthèses (les plus intérieures), puis × et : de gauche à droite, puis + et − de gauche à droite. La dernière opération, en bas du schéma, donne son nom à l’expression (somme, différence, produit, quotient).</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitCalcul = {
  moteur: moteurCalcul,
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
  libre: 'Mode libre : écris tes propres expressions et regarde leur schéma de calcul.',
};

export default kitCalcul;
