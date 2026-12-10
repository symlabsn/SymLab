'use client';
// Kit « bacs de culture » (SVT 6e, L5) : arrosage et sol de chaque bac, semaines, mesures de
// hauteur ; tableau et graphique.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CalendarPlus, LocateFixed, RotateCcw, Ruler, Sprout, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurCulture } from '@/lab-engine/models/culture/moteur';
import { BACS, NOM_ARROSAGE, NOM_SOL, texteCm } from '@/lab-engine/models/culture/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../culture/Vue2D';
import { creerInteractions } from '../culture/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../culture/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des bacs de culture en 3D…</div> });
const MATERIEL = ['bacs-culture', 'arrosoir', 'compost', 'regle-plants'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone cu-icone--${m}`} aria-hidden="true" />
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
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les bacs">
      {b('semaine', '+1 semaine', CalendarPlus, () => actions.avancer(1))}
      {b('semaines-2', '+2 semaines', CalendarPlus, () => actions.avancer(2))}
      {b('nouvelle', 'Nouvelle culture', RotateCcw, () => actions.nouvelle())}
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
      <div className="md-carte" data-mesure="semaine">
        <span className="md-icone" aria-hidden="true">
          <Sprout size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Âge des plants</span>
          <span className="md-source">depuis le semis</span>
        </div>
        <output className="md-valeur">{r.semaine} sem.</output>
      </div>
      {BACS.map((b) => (
        <div className="md-carte" data-mesure={`bac-${b}`} key={b}>
          <span className="md-icone" aria-hidden="true">
            <Ruler size={18} />
          </span>
          <div className="md-texte">
            <span className="md-titre">Bac {b}</span>
            <span className="md-source">hauteur moyenne des 5 plants</span>
          </div>
          <output className="md-valeur" aria-live="polite">
            {r.semaine ? texteCm(r.moyennes[b]) : '—'}
          </output>
        </div>
      ))}
    </>
  );
}

function Reglages({ store, actions }) {
  const c = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      {c.semaine > 0 && <p className="gd-note">Plants semés : les réglages sont verrouillés jusqu’à la prochaine culture.</p>}
      {BACS.map((b) => (
        <div className="rg-bloc" key={b}>
          <p className="gd-note">
            <strong>Bac {b}</strong>
          </p>
          <label className="gf-angle-cible">
            <span>Arrosage</span>
            <select value={c.bacs[b].arrosage} disabled={c.semaine > 0} data-reglage={`${b}-arrosage`} onChange={(e) => actions.regler(b, { arrosage: Number(e.target.value) })}>
              {NOM_ARROSAGE.map((n, i) => (
                <option key={n} value={i}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="gf-angle-cible">
            <span>Sol</span>
            <select value={c.bacs[b].sol} disabled={c.semaine > 0} data-reglage={`${b}-sol`} onChange={(e) => actions.regler(b, { sol: e.target.value })}>
              {Object.entries(NOM_SOL).map(([v, n]) => (
                <option key={v} value={v}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
      ))}
      <Presentation type={sel && equipement(sel) ? sel : 'bacs-culture'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="Témoin et bac qui ne diffère que par un facteur">
        {[
          [20, 'Témoin', '#d9c28f', 40],
          [120, 'Compost', '#4a3626', 60],
        ].map(([x, t, sol, h]) => (
          <g key={t}>
            <rect x={x} y="62" width="80" height="12" fill={sol} />
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={x + 14 + k * 17} x2={x + 14 + k * 17} y1="62" y2={62 - h} stroke="#3f8f3a" strokeWidth="3" />
            ))}
            <text x={x + 40} y="86" textAnchor="middle" fontSize="8">
              {t}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Pour savoir si une technique améliore la production, on compare un bac où l’on change un seul facteur à un bac témoin identique en tout le reste, et on mesure plusieurs plants.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitCulture = {
  moteur: moteurCulture,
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
  libre: 'Mode libre : combine arrosage et sol comme tu veux et suis la croissance semaine par semaine.',
};

export default kitCulture;
