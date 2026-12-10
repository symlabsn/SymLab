'use client';
// Kit « globe terrestre » (maths 6e, G9) : sphère 3D quadrillée et planisphère 2D, curseur de
// lecture des coordonnées géographiques, placement de points.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Crosshair, Globe2, LocateFixed, MapPin, Trash2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurGlobe } from '@/lab-engine/models/globe/moteur';
import { texteLat, texteLon } from '@/lab-engine/models/globe/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../globe/Vue2D';
import { creerInteractions } from '../globe/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../globe/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du globe en 3D…</div> });

const REPERES = [
  ['equateur', 'Équateur'],
  ['greenwich', 'Méridien d’origine'],
  ['poles', 'Pôles'],
  ['paralleles', 'Parallèles'],
  ['meridiens', 'Méridiens'],
];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {['globe-terrestre', 'curseur-coordonnees'].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone gl-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const extra = useStore(store, (s) => s.extra);
  const g = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { desactive = false, on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const vise = g.points.find((p) => p.id === g.lu);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le globe">
      {REPERES.map(([id, nom]) => b(id, nom, Globe2, () => actions.repere(id), { on: extra.surligne === id }))}
      <span className="am-separateur" aria-hidden="true" />
      {b('placer', 'Placer un point', MapPin, () => actions.basculerPlacer(), { on: !!extra.placer })}
      {b('effacer', 'Effacer le point visé', Trash2, () => actions.effacer(), { desactive: !vise || vise.fixe })}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => s.resultat.lecture);
  return (
    <>
      <div className="md-carte" data-mesure="coordonnees">
        <span className="md-icone" aria-hidden="true">
          <Crosshair size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Curseur de lecture</span>
          <span className="md-source">{lecture ? `point ${lecture.point} · ${lecture.hemisphere === 'équateur' ? 'sur l’équateur' : `hémisphère ${lecture.hemisphere}`}` : 'touche un point pour le viser'}</span>
        </div>
        <output className="md-valeur gl-lecture" aria-live="polite" aria-label={lecture ? lecture.texte : 'aucun point visé'}>
          {lecture ? `${texteLat(lecture.lat)} ; ${texteLon(lecture.lon)}` : '—'}
        </output>
      </div>
      <div className="gl-points" role="group" aria-label="Viser un point">
        {g.points.map((p) => (
          <button key={p.id} type="button" className={`lb-outil${g.lu === p.id ? ' is-on' : ''}`} data-viser={p.id} onClick={() => actions.toucherPoint(p.id)}>
            {p.id}
          </button>
        ))}
      </div>
    </>
  );
}

function Reglages({ store, actions }) {
  const sel = useStore(store, (s) => s.selection);
  const [lat, setLat] = useState('0');
  const [ns, setNs] = useState('N');
  const [lon, setLon] = useState('0');
  const [eo, setEo] = useState('E');
  const nb = (v, max) => Math.max(0, Math.min(max, Math.round(Number(String(v).replace(',', '.')) || 0)));
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Placer un point par ses coordonnées</p>
        <label className="gf-angle-cible">
          <span>Latitude</span>
          <input type="number" min="0" max="90" step="1" inputMode="numeric" value={lat} data-reglage="latitude" onChange={(e) => setLat(e.target.value)} />
          <span>°</span>
          <select value={ns} data-reglage="latitude-sens" onChange={(e) => setNs(e.target.value)} aria-label="Nord ou Sud">
            <option value="N">Nord</option>
            <option value="S">Sud</option>
          </select>
        </label>
        <label className="gf-angle-cible">
          <span>Longitude</span>
          <input type="number" min="0" max="180" step="1" inputMode="numeric" value={lon} data-reglage="longitude" onChange={(e) => setLon(e.target.value)} />
          <span>°</span>
          <select value={eo} data-reglage="longitude-sens" onChange={(e) => setEo(e.target.value)} aria-label="Est ou Ouest">
            <option value="E">Est</option>
            <option value="O">Ouest</option>
          </select>
        </label>
        <button type="button" className="lb-outil" data-geste="placer-coord" onClick={() => actions.placerCoord((ns === 'N' ? 1 : -1) * nb(lat, 90), (eo === 'E' ? 1 : -1) * nb(lon, 180))}>
          Placer ce point
        </button>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'globe-terrestre'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 130" className="gf-schema" role="img" aria-label="Sphère avec l'axe des pôles, l'équateur, le méridien d'origine, et un point M avec sa latitude et sa longitude">
        <circle cx="80" cy="65" r="52" fill="#eaf2fb" stroke="#0a2257" strokeWidth="1.4" />
        <ellipse cx="80" cy="65" rx="52" ry="14" fill="none" stroke="#d1342f" strokeWidth="1.4" />
        <path d="M80 13 A20 52 0 0 0 80 117" fill="none" stroke="#1a8f4a" strokeWidth="1.4" />
        <path d="M80 4 V126" stroke="#0a2257" strokeDasharray="4 3" />
        <path d="M80 65 L118 76 M80 65 L120 42" stroke="#e07b00" strokeWidth="1.2" />
        <circle cx="120" cy="42" r="3" fill="#1553c1" />
        <text x="125" y="40" fontSize="9" fill="#0a2257">M</text>
        <text x="84" y="10" fontSize="8" fill="#0a2257">N</text>
        <text x="84" y="126" fontSize="8" fill="#0a2257">S</text>
        <text x="140" y="70" fontSize="8" fill="#d1342f">équateur</text>
        <text x="140" y="94" fontSize="8" fill="#1a8f4a">méridien d’origine</text>
        <text x="140" y="52" fontSize="8" fill="#e07b00">latitude de M</text>
      </svg>
      <p className="gd-note">La latitude d’un point se mesure depuis l’équateur, vers le Nord ou le Sud (de 0° à 90°). Sa longitude se mesure depuis le méridien d’origine, vers l’Est ou l’Ouest (de 0° à 180°).</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer(m.donnees?.point ? 'succes' : 'info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitGlobe = {
  moteur: moteurGlobe,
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
  libre: 'Mode libre : place des points, vise-les et lis leurs coordonnées.',
};

export default kitGlobe;
