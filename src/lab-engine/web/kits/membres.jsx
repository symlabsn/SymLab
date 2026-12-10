'use client';
// Kit « membres et déplacement » (SVT 6e, L6) : modèles articulés, mesure des membres au mètre
// ruban, mode d'appui, patte levée ; tableau comparatif.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Footprints, LocateFixed, Ruler, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurMembres } from '@/lab-engine/models/membres/moteur';
import { ANIMAUX, APPUIS, NOM_APPUI, animal, texteCm } from '@/lab-engine/models/membres/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../membres/Vue2D';
import { creerInteractions } from '../membres/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../membres/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du modèle articulé en 3D…</div> });
const MATERIEL = ['modeles-animaux', 'metre-ruban', 'loupe'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone mb-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const levee = useStore(store, (s) => s.montage.patteLevee);
  const b = (id, label, Icon, onClick) => (
    <button key={id} type="button" className="lb-outil" onClick={onClick} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le modèle">
      {b('mesurer-anterieur', 'Mesurer l’antérieur', Ruler, () => actions.mesurer('anterieur'))}
      {b('mesurer-posterieur', 'Mesurer le postérieur', Ruler, () => actions.mesurer('posterieur'))}
      {b('lever-patte', levee ? 'Reposer la patte' : 'Lever une patte', Footprints, () => actions.lever())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        <Ruler size={18} />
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
      {carte('animal', 'Modèle', 'animal étudié', animal(r.animal).nom)}
      {carte('anterieur', 'Membre antérieur', 'bras + avant-bras + main', r.anterieur != null ? texteCm(r.anterieur) : '—')}
      {carte('posterieur', 'Membre postérieur', 'cuisse + jambe + pied', r.posterieur != null ? texteCm(r.posterieur) : '—')}
      {carte('rapport', 'Postérieur ÷ antérieur', 'à calculer après les deux mesures', r.rapport != null ? String(r.rapport).replace('.', ',') : '—')}
    </>
  );
}

function Reglages({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const sel = useStore(store, (x) => x.selection);
  const a = animal(s.animal);
  return (
    <div className="rg">
      <label className="gf-angle-cible">
        <span>Animal</span>
        <select value={s.animal} data-reglage="animal" onChange={(e) => actions.choisir(e.target.value)}>
          {ANIMAUX.map((x) => (
            <option key={x.id} value={x.id}>
              {x.nom}
            </option>
          ))}
        </select>
      </label>
      {a.appui ? (
        <label className="gf-angle-cible">
          <span>Appui observé</span>
          <select value={s.releves[s.animal].appui ?? ''} data-reglage="appui" onChange={(e) => actions.appui(e.target.value)}>
            <option value="">— à choisir —</option>
            {APPUIS.map((x) => (
              <option key={x} value={x}>
                {NOM_APPUI[x]}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="gd-note">La grenouille est un amphibien : on étudie ici la longueur de ses membres, pas son mode d’appui.</p>
      )}
      <Presentation type={sel && equipement(sel) ? sel : 'modeles-animaux'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 240 90" className="gf-schema" role="img" aria-label="Trois modes d’appui">
        {[
          [20, 'plantigrade', [[0, 0], [8, -30], [8, -55]], 'plante'],
          [100, 'digitigrade', [[0, 0], [14, -18], [6, -50]], 'doigts'],
          [180, 'onguligrade', [[0, 0], [2, -28], [10, -55]], 'sabot'],
        ].map(([x, t, p, c]) => (
          <g key={t} transform={`translate(${x} 70)`}>
            <polyline points={p.map(([a, b]) => `${a},${b}`).join(' ')} fill="none" stroke="#0a2257" strokeWidth="4" strokeLinecap="round" />
            {c === 'plante' && <line x1="-4" x2="26" y1="0" y2="0" stroke="#e8892b" strokeWidth="5" />}
            {c === 'doigts' && <line x1="-6" x2="8" y1="0" y2="0" stroke="#e8892b" strokeWidth="5" />}
            {c === 'sabot' && <rect x="-5" y="-4" width="10" height="6" fill="#e8892b" />}
            <text x="10" y="16" textAnchor="middle" fontSize="8">
              {t}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Un membre a trois segments articulés. Selon la partie qui touche le sol (en orange), l’animal est plantigrade, digitigrade ou onguligrade.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitMembres = {
  moteur: moteurMembres,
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
  libre: 'Mode libre : compare les membres des quatre animaux, lève une patte, observe les appuis.',
};

export default kitMembres;
