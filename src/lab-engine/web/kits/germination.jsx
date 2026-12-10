'use client';
// Kit « germination » (SVT 6e, L8) : conditions de chaque boîte, jours, graines germées ;
// graine ouverte à légender ; tableau et graphique.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CalendarPlus, LocateFixed, RotateCcw, Scissors, Sprout, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurGermination } from '@/lab-engine/models/germination/moteur';
import { BOITES, NOM_EAU, NOM_ETAT, NOM_LUMIERE, NOM_TEMP } from '@/lab-engine/models/germination/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../germination/Vue2D';
import GraineOuverte from '../germination/GraineOuverte';
import { creerInteractions } from '../germination/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../germination/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du germoir en 3D…</div> });
const MATERIEL = ['boites-petri', 'graines-niebe', 'refrigerateur', 'scalpel'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone gm-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const ouverte = useStore(store, (s) => s.montage.grainOuverte);
  const b = (id, label, Icon, onClick) => (
    <button key={id} type="button" className="lb-outil" onClick={onClick} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le germoir">
      {b('jour', '+1 jour', CalendarPlus, () => actions.avancer(1))}
      {b('jours-2', '+2 jours', CalendarPlus, () => actions.avancer(2))}
      {b('recommencer', 'Recommencer', RotateCcw, () => actions.recommencer())}
      {b('ouvrir-graine', ouverte ? 'Refermer la graine' : 'Ouvrir une graine', Scissors, () => actions.ouvrir())}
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
      <div className="md-carte" data-mesure="jour">
        <span className="md-icone" aria-hidden="true">
          <CalendarPlus size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Durée</span>
          <span className="md-source">depuis la mise en germoir</span>
        </div>
        <output className="md-valeur">jour {r.jour}</output>
      </div>
      {BOITES.map((b) => (
        <div className="md-carte" data-mesure={`boite-${b}`} key={b}>
          <span className="md-icone" aria-hidden="true">
            <Sprout size={18} />
          </span>
          <div className="md-texte">
            <span className="md-titre">Boîte {b}</span>
            <span className="md-source">graines germées sur 10</span>
          </div>
          <output className="md-valeur" aria-live="polite">
            {r.jour ? `${r.germees[b]}/10` : '—'}
          </output>
        </div>
      ))}
    </>
  );
}

function Choix({ id, label, valeur, options, onChange, inactif }) {
  return (
    <label className="gf-angle-cible">
      <span>{label}</span>
      <select value={valeur} disabled={inactif} data-reglage={id} onChange={(e) => onChange(e.target.value)}>
        {Object.entries(options).map(([v, n]) => (
          <option key={v} value={v}>
            {n}
          </option>
        ))}
      </select>
    </label>
  );
}

function Reglages({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const fige = g.jour > 0;
  return (
    <div className="rg">
      {g.grainOuverte && (
        <div className="gm-ouverte">
          <p className="gd-note">Graine gonflée ouverte : touche chaque partie pour la nommer ({g.partiesVues.length}/5).</p>
          <GraineOuverte vues={g.partiesVues} onPartie={actions.partie} />
        </div>
      )}
      {fige && <p className="gd-note">Expérience lancée : les conditions sont verrouillées jusqu’à « Recommencer ».</p>}
      {BOITES.map((b) => (
        <div className="rg-bloc" key={b}>
          <p className="gd-note">
            <strong>Boîte {b}</strong>
          </p>
          <Choix id={`${b}-eau`} label="Eau" valeur={g.boites[b].eau} options={NOM_EAU} inactif={fige} onChange={(v) => actions.regler(b, { eau: v })} />
          <Choix id={`${b}-temperature`} label="Température" valeur={g.boites[b].temperature} options={NOM_TEMP} inactif={fige} onChange={(v) => actions.regler(b, { temperature: v })} />
          <Choix id={`${b}-lumiere`} label="Lumière" valeur={g.boites[b].lumiere} options={NOM_LUMIERE} inactif={fige} onChange={(v) => actions.regler(b, { lumiere: v })} />
          <Choix id={`${b}-etat`} label="Graines" valeur={g.boites[b].etat} options={NOM_ETAT} inactif={fige} onChange={(v) => actions.regler(b, { etat: v })} />
        </div>
      ))}
      <Presentation type={sel && equipement(sel) ? sel : 'boites-petri'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 240 90" className="gf-schema" role="img" aria-label="Étapes de la germination">
        {[0, 1, 2, 3].map((k) => (
          <g key={k} transform={`translate(${30 + k * 58} 50)`}>
            <ellipse cx="0" cy="0" rx={k ? 12 : 9} ry={k ? 8 : 6} fill="#e9d6b0" stroke="#8b5a2b" />
            {k >= 1 && <line x1="6" y1="4" x2={10 + k * 4} y2={14 + k * 4} stroke="#d9c9a0" strokeWidth="3" />}
            {k >= 2 && <line x1="0" y1="-6" x2="0" y2={-14 - (k - 2) * 12} stroke={k === 3 ? '#3f8f3a' : '#e6d27a'} strokeWidth="3" />}
            {k === 3 && <ellipse cx="6" cy="-28" rx="7" ry="3" fill="#3f8f3a" />}
            <text x="0" y="36" textAnchor="middle" fontSize="7">
              {['graine sèche', 'gonfle, radicule', 'tigelle', 'feuilles'][k]}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Une graine vivante germe avec de l’eau, de l’air et une température convenable. On compare chaque boîte au témoin A, où rien ne manque.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitGermination = {
  moteur: moteurGermination,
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
  libre: 'Mode libre : combine les conditions comme tu veux et suis la germination jour après jour.',
};

export default kitGermination;
