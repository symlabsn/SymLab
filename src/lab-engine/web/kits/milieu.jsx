'use client';
// Kit « inventaire d'un milieu » (SVT 6e, L1) : stations, instruments de mesure, classement des
// éléments trouvés.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Droplets, ListChecks, LocateFixed, MapPin, Sun, Thermometer, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurMilieu } from '@/lab-engine/models/milieu/moteur';
import { INSTRUMENTS, NOM_CATEGORIE, NOM_STATION, STATIONS, bienClasse, presents, texteLux } from '@/lab-engine/models/milieu/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../milieu/Vue2D';
import { creerInteractions } from '../milieu/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../milieu/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du coin d’école en 3D…</div> });
const MATERIEL = ['quadrat', 'thermometre-air', 'hygrometre', 'luxmetre'];
const ICONES = { 'thermometre-air': Thermometer, hygrometre: Droplets, luxmetre: Sun };

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone mi-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Stations et instruments">
      {STATIONS.map((s) => b(`station-${s}`, NOM_STATION[s], MapPin, () => actions.aller(s), m.station === s))}
      <span className="am-separateur" aria-hidden="true" />
      {INSTRUMENTS.map((i) => b(`instrument-${i}`, `${m.poses.includes(i) ? 'Retirer' : 'Poser'} : ${equipement(i)?.nomCourt ?? i}`, ICONES[i], () => actions.instrument(i), m.poses.includes(i)))}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur) => (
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
      </output>
    </div>
  );
  const pose = 'pose l’instrument';
  return (
    <>
      {carte('temperature', Thermometer, 'Température de l’air', r.temperature === null ? pose : NOM_STATION[r.station], r.temperature === null ? '—' : `${r.temperature} °C`)}
      {carte('humidite', Droplets, 'Humidité de l’air', r.humidite === null ? pose : NOM_STATION[r.station], r.humidite === null ? '—' : `${r.humidite} %`)}
      {carte('eclairement', Sun, 'Éclairement', r.eclairement === null ? pose : NOM_STATION[r.station], r.eclairement === null ? '—' : texteLux(r.eclairement))}
      {carte('inventaire', ListChecks, 'Inventaire de la station', 'éléments bien classés', `${r.justes} / ${r.presents}`)}
    </>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra.element ?? null);
  const filtre = useStore(store, (s) => s.extra.filtre ?? null);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="gd-note">
          Station : <strong>{NOM_STATION[m.station]}</strong>. Classe chaque élément trouvé.
        </p>
        <div className="mi-filtre" role="group" aria-label="Surligner dans la scène">
          <span>Surligner :</span>
          {[[null, 'rien'], ...Object.entries(NOM_CATEGORIE)].map(([c, nom]) => (
            <button key={c ?? 'rien'} type="button" className={`mi-bouton${filtre === c ? ' is-on' : ''}`} data-filtre={c ?? 'rien'} aria-pressed={filtre === c} onClick={() => actions.filtrer(c)}>
              {nom}
            </button>
          ))}
        </div>
        <ul className="mi-liste">
          {presents(m).map((e) => (
            <li key={e.id} className={`mi-ligne${e.id === choisi ? ' is-choisi' : ''}`} data-element={e.id}>
              <button type="button" className="mi-nom" data-observer={e.id} onClick={() => actions.choisir(e.id)} title="Observer de près dans la scène">
                {m.classement[e.id] ? (bienClasse(m, e.id) ? '✓ ' : '✗ ') : ''}
                {e.nom}
                <span className="mi-loupe" aria-hidden="true">
                  🔍
                </span>
              </button>
              <span className="mi-choix">
                {Object.entries(NOM_CATEGORIE).map(([c, nom]) => (
                  <button key={c} type="button" className={`mi-bouton${m.classement[e.id] === c ? ' is-on' : ''}`} data-classer={`${e.id}:${c}`} onClick={() => actions.classer(e.id, c)}>
                    {nom}
                  </button>
                ))}
                {e.categorie === 'humain' && bienClasse(m, e.id) && (
                  <button type="button" className="mi-bouton mi-bouton--ramasser" data-ramasser={e.id} onClick={() => actions.ramasser(e.id)}>
                    Ramasser
                  </button>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'quadrat'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 100" className="gf-schema" role="img" aria-label="Les composantes de l'environnement : vivantes et non vivantes">
        <rect x="70" y="6" width="80" height="22" rx="5" fill="#dbe8fb" stroke="#0a2257" />
        <text x="110" y="21" textAnchor="middle" fontSize="9">Environnement</text>
        <path d="M110 28 V40 M50 40 H170 M50 40 V50 M170 40 V50" stroke="#0a2257" />
        <rect x="10" y="50" width="80" height="22" rx="5" fill="#d8f0dc" stroke="#0a2257" />
        <text x="50" y="65" textAnchor="middle" fontSize="8.5">vivantes</text>
        <rect x="130" y="50" width="80" height="22" rx="5" fill="#f3e6c4" stroke="#0a2257" />
        <text x="170" y="65" textAnchor="middle" fontSize="8.5">non vivantes</text>
        <text x="50" y="90" textAnchor="middle" fontSize="7.5">animaux, végétaux, champignons</text>
        <text x="170" y="86" textAnchor="middle" fontSize="7.5">eau, air, sol, lumière,</text>
        <text x="170" y="96" textAnchor="middle" fontSize="7.5">température, objets fabriqués</text>
      </svg>
      <p className="gd-note">Un être vivant naît, se nourrit, respire, grandit, se reproduit et meurt. Les conditions du milieu (température, humidité, lumière) changent d’un endroit à l’autre et agissent sur les êtres vivants.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitMilieu = {
  moteur: moteurMilieu,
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
  libre: 'Mode libre : explore les trois stations, mesure et classe ce que tu veux.',
};

export default kitMilieu;
