'use client';
// Kit « sauts des relatifs » (Maths 5e, A5) : une grenouille sur la droite graduée, une cabine entre
// falaise et fond de mer, un thermomètre de chambre froide. La position finale est la valeur de
// l'expression écrite.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Anchor, Footprints, MapPin, Minus, Plus, RotateCcw, Rabbit, Sigma, Thermometer } from 'lucide-react';
import { moteurSauts } from '@/lab-engine/models/sauts/moteur';
import { K_MAX, SCENES, positions, texteNb, texteSaut } from '@/lab-engine/models/sauts/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../sauts/Vue2D';
import { creerInteractions } from '../sauts/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../sauts/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const OBJET = { droite: 'pion-sauteur', altitude: 'cabine-altitude', temperature: 'thermometre-froid' };
const NOM = { droite: 'Position', altitude: 'Altitude', temperature: 'Température' };
const DEPART = { droite: 'Départ de la grenouille', altitude: 'Altitude de départ (m)', temperature: 'Température de départ (°C)' };
const avecUnite = (v, scene) => `${texteNb(v)}${SCENES[scene].unite ? ` ${SCENES[scene].unite}` : ''}`;

function Outils({ store, actions }) {
  const scene = useStore(store, (s) => s.montage.scene);
  const st = (id, label, Icon) => <Bouton id={`scene-${id}`} label={label} Icon={Icon} onClick={() => actions.scene(id)} on={scene === id} />;
  const u = SCENES[scene].unite;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la graduation">
      {st('droite', 'Droite', Rabbit)}
      {st('altitude', 'Mer', Anchor)}
      {st('temperature', 'Froid', Thermometer)}
      <Separateur />
      <Bouton id="ajouter-plus" label={`Ajouter +1${u && ` ${u}`}`} Icon={Plus} onClick={() => actions.sauter('+', 1)} />
      <Bouton id="ajouter-moins" label={`Ajouter −1${u && ` ${u}`}`} Icon={Plus} onClick={() => actions.sauter('+', -1)} />
      <Bouton id="soustraire-plus" label={`Soustraire +1${u && ` ${u}`}`} Icon={Minus} onClick={() => actions.sauter('−', 1)} />
      <Bouton id="soustraire-moins" label={`Soustraire −1${u && ` ${u}`}`} Icon={Minus} onClick={() => actions.sauter('−', -1)} />
      <Separateur />
      <Bouton id="recommencer" label="Effacer les sauts" Icon={RotateCcw} onClick={() => actions.recommencer()} />
    </div>
  );
}

function EnCours({ store }) {
  const x = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const d = x.sauts[x.sauts.length - 1];
  const p = positions(x);
  const notes = {
    '+': 'ajouter un négatif fait aller du côté des négatifs',
    '−': 'soustraire un nombre, c’est ajouter son opposé',
    '×': 'même signe : produit positif ; signes contraires : produit négatif',
  };
  return <Frise titre={`${r.expression} = ${avecUnite(r.position, x.scene)}`} note={d ? `${texteSaut(d)} : de ${texteNb(p[p.length - 2])} à ${texteNb(p[p.length - 1])} ; ${notes[d.op]}` : 'choisis un saut dans les réglages, ou utilise les boutons'} />;
}

function MesuresDirectes({ store }) {
  const x = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <Carte id="position" Icon={x.scene === 'temperature' ? Thermometer : MapPin} titre={NOM[x.scene]} source={r.expression} valeur={avecUnite(r.position, x.scene)} />
      <Carte id="sauts" Icon={Footprints} titre="Sauts faits" source={`départ ${avecUnite(x.depart, x.scene)}`} valeur={String(x.sauts.length)} />
      <Carte id="somme" Icon={Sigma} titre="Somme algébrique" source="chaque saut devient un terme" valeur={r.somme} />
    </>
  );
}

function Reglages({ store, actions }) {
  const sel = useStore(store, (s) => s.selection);
  const x = useStore(store, (s) => s.montage);
  const [depart, setDepart] = useState('');
  const [op, setOp] = useState('+');
  const [b, setB] = useState('');
  const [k, setK] = useState('2');
  return (
    <div className="rg">
      <div className="rg-bloc">
        <form
          className="gf-angle-cible"
          onSubmit={(e) => {
            e.preventDefault();
            if (actions.depart(depart)) setDepart('');
          }}
        >
          <label>
            <span>{DEPART[x.scene]}</span>
            <input type="text" inputMode="decimal" value={depart} placeholder={texteNb(x.depart)} onChange={(e) => setDepart(e.target.value)} data-reglage="depart" />
          </label>
          <button type="submit" className="lb-outil" data-geste="placer-depart">
            Placer
          </button>
        </form>
        <Puces
          options={[
            ['+', 'ajouter'],
            ['−', 'soustraire'],
            ['×', 'répéter k fois'],
          ]}
          valeur={op}
          attribut="operation"
          onChange={setOp}
        />
        <form
          className="gf-angle-cible sr-saut"
          onSubmit={(e) => {
            e.preventDefault();
            if (actions.sauter(op, b, k)) setB('');
          }}
        >
          {op === '×' && (
            <label>
              <span>k</span>
              <input type="number" min={-K_MAX} max={K_MAX} step="1" value={k} onChange={(e) => setK(e.target.value)} data-reglage="k" />
            </label>
          )}
          <label>
            <span>le nombre</span>
            <input type="text" inputMode="decimal" value={b} placeholder="ex. −2,5" onChange={(e) => setB(e.target.value)} data-reglage="nombre" />
          </label>
          <button type="submit" className="lb-outil" data-geste="sauter">
            Sauter
          </button>
        </form>
        <p className="gd-note">Tape − (ou -) pour un nombre négatif, et une virgule pour les décimaux.</p>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : OBJET[x.scene]} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="2 − (−5) : demi-tour puis saut de 5 vers la droite, arrivée en 7">
        <line x1="10" y1="60" x2="210" y2="60" stroke="#0a2257" strokeWidth="1.5" />
        {[0, 2, 7].map((v) => (
          <text key={v} x={30 + v * 22} y="76" fontSize="9" textAnchor="middle" fill="#0a2257">
            {v}
          </text>
        ))}
        <path d="M74 56 Q129 10 184 56" fill="none" stroke="#2fa24f" strokeWidth="2" />
        <text x="90" y="18" fontSize="9" fill="#0a2257">2 − (−5) = 2 + 5 = 7</text>
      </svg>
      <p className="gd-note">Ajouter un positif : vers la droite, vers le haut. Ajouter un négatif : vers la gauche, vers le bas. Soustraire un nombre, c’est ajouter son opposé. Le produit de deux nombres de même signe est positif, de signes contraires est négatif.</p>
    </>
  );
}

const kitSauts = {
  moteur: moteurSauts,
  Vue3D: Scene3D,
  commandes: true,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Soustraire, c’est ajouter l’opposé',
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : choisis un lieu, un départ, et enchaîne tes sauts.',
};

export default kitSauts;
