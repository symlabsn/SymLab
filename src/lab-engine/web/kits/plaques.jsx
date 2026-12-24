'use client';
// Kit « La Terre en mouvement » : globe, limites de plaques, convection, plis et failles (SVT 3e, L12).
import dynamic from 'next/dynamic';
import { Activity, ArrowLeftRight, Bone, ChevronsLeft, ChevronsRight, Clock, Flame, Gauge, Globe2, History, Layers, Leaf, Map as Carte, Mountain, MoveHorizontal, Pause, Play, RotateCcw, Ruler, Timer, Triangle, Waves } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import { moteurPlaques } from '@/lab-engine/models/plaques/moteur';
import * as M from '@/lab-engine/models/plaques/modele';
import { PLAQUES } from '@/lab-engine/models/plaques/donnees';
import { useTic } from '../paillasse/horloge';
import Vue2D from '../plaques/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../plaques/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['globe', 'Le globe et ses calques'], ['limite', 'Limites de plaques'], ['convection', 'Cuve de convection'], ['maquette', 'Plis et failles']];

function gestes(o) {
  const faire = (f, quoi) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    return true;
  };
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    calque(c) {
      if (o.m().age >= 1 && c !== 'fossiles') faire((m) => M.remonter(m, 0));
      faire((m) => M.basculer(m, c), c === 'fossiles' ? 'indices-wegener' : 'calques-globe');
    },
    age: (v) => faire((m) => M.remonter({ ...m, marche: false }, v), 'curseur-temps'),
    trajet: (v) => faire((m) => M.suivre(m, v), 'globe-actif'),
    plaque: (p) => faire((m) => M.toucherPlaque(m, p), 'globe-actif'),
    indice: (i) => faire((m) => M.toucherIndice(m, i), 'indices-wegener'),
    limite: (l) => faire((m) => M.choisirLimite(m, l), 'bloc-plaques'),
    vitesse: (v) => faire((m) => M.reglerVitesse(m, v), 'tableau-plaques'),
    temps: (v) => faire((m) => M.avancer({ ...m, marche: false }, v), 'tableau-plaques'),
    repere: (x) => faire((m) => M.montrerRepere(m, x), 'bloc-plaques'),
    chauffe: (c) => faire((m) => M.placerChauffe(m, c), 'cuve-convection'),
    puissance: (p) => faire((m) => M.chauffer(m, p), 'cuve-convection'),
    secondes: (s) => faire((m) => M.laisserAller({ ...m, marche: false }, s), 'plaquettes-liege'),
    matiere: (x) => faire((m) => M.remplir(m, x), 'boite-couches'),
    deplacement: (d) => faire((m) => M.deplacer(m, d), 'boite-couches'),
    lancer() {
      if (o.m().poste === 'convection' && o.m().puissance === 0) { o.dire('Allume d’abord le chauffage : règle la puissance.', 'attention'); return; }
      faire(M.lancer);
    },
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
const jouer = (m, a, nom) => ['lancer', m.marche ? 'Arrêter le temps' : nom, m.marche ? Pause : Play, a.lancer, m.marche];
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurPlaques,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'globe')
      return [
        ['seismes', 'Calque des séismes', Activity, () => a.calque('seismes'), m.calques.includes('seismes')],
        ['volcans', 'Calque des volcans', Triangle, () => a.calque('volcans'), m.calques.includes('volcans')],
        ['plaques', 'Calque des limites de plaques', Carte, () => a.calque('plaques'), m.calques.includes('plaques')],
        ['fossiles', 'Fossiles et roches anciennes', Bone, () => a.calque('fossiles'), m.calques.includes('fossiles')],
        '|',
        jouer(m, a, m.age < 1 ? 'Revivre 200 millions d’années' : 'Avancer jusqu’à aujourd’hui'),
        ['pangee', 'Aller à la Pangée (200 Ma)', History, () => a.age(200), m.age >= 200],
        ['aujourdhui', 'Revenir à aujourd’hui', Globe2, () => a.age(0), m.age < 1],
      ];
    if (m.poste === 'limite')
      return [
        ['ecartement', 'Deux plaques s’écartent', ArrowLeftRight, () => a.limite('ecartement'), m.limite === 'ecartement'],
        ['subduction', 'Un océan passe sous un continent', Waves, () => a.limite('subduction'), m.limite === 'subduction'],
        ['collision', 'Deux continents se heurtent', Mountain, () => a.limite('collision'), m.limite === 'collision'],
        '|',
        jouer(m, a, 'Lancer le temps'),
        ['plus', 'Avancer de 5 millions d’années', ChevronsRight, () => a.temps(m.temps + 5)],
        ['zero', 'Revenir au départ', RotateCcw, () => a.temps(0)],
      ];
    if (m.poste === 'convection')
      return [
        ['centre', 'Chauffer au centre', Flame, () => a.chauffe('centre'), m.chauffe === 'centre'],
        ['bords', 'Chauffer sur les bords', MoveHorizontal, () => a.chauffe('bords'), m.chauffe === 'bords'],
        '|',
        jouer(m, a, 'Lancer le chronomètre'),
        ['trente', 'Laisser passer 10 s', Timer, () => a.secondes(m.secondes + 10)],
        ['zero', 'Recommencer', RotateCcw, () => a.secondes(0)],
      ];
    return [
      ['pate', 'Remplir de pâte à modeler', Layers, () => a.matiere('pate'), m.matiere === 'pate'],
      ['sable', 'Remplir de sable tassé', Layers, () => a.matiere('sable'), m.matiere === 'sable'],
      '|',
      ['pousser', 'Pousser de 2 cm', ChevronsLeft, () => a.deplacement(m.deplacement - 2)],
      ['tirer', 'Tirer de 2 cm', ChevronsRight, () => a.deplacement(m.deplacement + 2)],
      ['zero', 'Couches plates', RotateCcw, () => a.deplacement(0)],
    ];
  },
  frise: ({ m, r }) => [{ globe: m.age < 1 && m.calques.length ? 'Où la Terre bouge-t-elle ?' : 'Les continents ont-ils voyagé ?', limite: 'Que se passe-t-il au bord des plaques ?', convection: 'Qu’est-ce qui met les plaques en mouvement ?', maquette: 'Comment les roches se plissent-elles et cassent-elles ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'globe')
      return [
        ['age', History, 'Date', m.age < 1 ? 'la Terre actuelle' : 'il y a', m.age < 1 ? 'aujourd’hui' : `${fr(m.age, 0)} Ma`],
        ['ecart', Ruler, M.TRAJETS[m.trajet].nom, m.age < 1 ? 'distance actuelle' : `aujourd’hui : ${fr(r.ecart0, 0)} km`, `${fr(r.ecart, 0)} km`],
        ['plaque', Globe2, 'Plaque touchée', m.plaque ? 'bouge d’un seul bloc' : 'touche le globe', m.plaque ? PLAQUES[m.plaque].nom.replace('plaque ', '').replace(/^(de|des) /, '') : '-'],
      ];
    if (m.poste === 'limite')
      return [
        ['temps', Clock, 'Temps écoulé', `à ${fr(m.vitesse)} cm par an`, `${fr(m.temps, 1)} Ma`],
        ['km', Ruler, 'Déplacement', `${fr(m.vitesse)} cm/an = ${fr(m.vitesse * 10, 0)} km par Ma`, `${fr(r.zone.km, 0)} km`],
        m.limite === 'collision' ? ['altitude', Mountain, 'Altitude moyenne', `croûte de ${fr(r.zone.epaisseur, 0)} km`, `${fr(r.zone.altitude, 0)} m`] : ['foyers', Activity, 'Foyers des séismes', 'profondeur maximale', `${fr(r.zone.foyer, 0)} km`],
        m.limite !== 'collision' && ['ocean', Waves, 'Océan', m.limite === 'ecartement' ? 'il s’ouvre' : 'il se ferme', `${fr(r.zone.largeur, 0)} km`],
      ];
    if (m.poste === 'convection')
      return [
        ['puissance', Flame, 'Chauffage', m.chauffe === 'centre' ? 'au centre' : 'sur les bords', `${fr(m.puissance, 0)} / 10`],
        ['temps', Timer, 'Chronomètre', 'jusqu’à 60 s', `${fr(m.secondes, 0)} s`],
        ['ecart', Ruler, 'Écart', `${fr(r.vPlaquettes)} mm/s par plaquette`, `${r.plaquettes} mm`],
      ];
    return [
      ['taux', Gauge, m.deplacement <= 0 ? 'Raccourcissement' : 'Étirement', `${fr(Math.abs(m.deplacement), 0)} cm sur 40`, `${fr(Math.abs(r.boite.taux), 1)} %`],
      ['epaisseur', Layers, 'Épaisseur moyenne', 'départ : 6 cm', `${fr(r.boite.epaisseur, 1)} cm`],
      ['structure', Leaf, 'Structure', M.MATIERES[m.matiere].split(' (')[1].replace(')', ''), M.STRUCTURES[r.boite.structure].split(' : ')[0]],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'globe' && (
        <>
          <Curseur id="age" nom="Remonter le temps" valeur={Math.round(m.age)} texte={m.age < 1 ? 'aujourd’hui' : `il y a ${fr(m.age, 0)} Ma`} min={0} max={200} pas={5} onChange={a.age} />
          <Choix id="trajet" nom="Distance mesurée" valeur={m.trajet} options={Object.entries(M.TRAJETS).map(([k, t]) => [k, t.nom])} onChange={a.trajet} />
          <Choix id="indice" nom="Indice de Wegener" valeur={m.indice ?? ''} options={[['', 'Choisir…'], ...Object.entries(M.INDICES).map(([k, i]) => [k, i.nom])]} onChange={(i) => i && a.indice(i)} />
        </>
      )}
      {m.poste === 'limite' && (
        <>
          <Curseur id="vitesse" nom="Vitesse des plaques" valeur={m.vitesse} texte={`${fr(m.vitesse)} cm/an`} min={1} max={10} pas={1} onChange={a.vitesse} />
          <Curseur id="temps" nom="Temps écoulé" valeur={m.temps} texte={`${fr(m.temps, 1)} Ma`} min={0} max={30} pas={0.5} onChange={a.temps} />
          <Choix id="repere" nom="Montrer" valeur={m.repere ?? ''} options={[['', 'Choisir…'], ...Object.entries(M.REPERES3).filter(([, x]) => x.ou.includes(m.limite)).map(([k, x]) => [k, x.nom])]} onChange={(x) => x && a.repere(x)} />
        </>
      )}
      {m.poste === 'convection' && (
        <>
          <Curseur id="puissance" nom="Puissance du chauffage" valeur={m.puissance} texte={`${fr(m.puissance, 0)} / 10`} min={0} max={10} pas={1} onChange={a.puissance} />
          <Curseur id="secondes" nom="Chronomètre" valeur={m.secondes} texte={`${fr(m.secondes, 0)} s`} min={0} max={60} pas={1} onChange={a.secondes} />
        </>
      )}
      {m.poste === 'maquette' && <Curseur id="deplacement" nom="Bord mobile" valeur={m.deplacement} texte={m.deplacement === 0 ? 'au repos' : `${m.deplacement < 0 ? 'poussé' : 'tiré'} de ${fr(Math.abs(m.deplacement), 0)} cm (${fr(Math.abs(r.boite.taux), 1)} %)`} min={-14} max={10} pas={1} onChange={a.deplacement} />}
    </>
  ),
  objet: (m) => ({ globe: 'globe-actif', limite: 'bloc-plaques', convection: 'cuve-convection', maquette: 'boite-couches' })[m.poste],
  schemaTitre: 'Trois sortes de limites',
  schema: () => (
    <>
      <svg viewBox="0 0 220 126" className="gf-schema" role="img" aria-label="Écartement : dorsale. Subduction : une plaque plonge. Collision : montagne">
        {[['Écartement', <><path d="M92 16h42l6 8v4H92zM198 16h-42l-6 8v4h48z" fill="#cfae96" stroke="#7a5c44" /><path d="M145 14l-7 16h14z" fill="#ff5a1f" /></>, -1], ['Subduction', <><path d="M92 18h44l26 18-7 6-24-14H92z" fill="#4a4c50" /><path d="M140 18l14-10 8 8h36v10h-40z" fill="#cfae96" stroke="#7a5c44" /></>, 1], ['Collision', <path key="c" d="M92 18h32l10-9 7 5 8-9 9 9 6-4 10 8h24v12h-30l-14 7-14-7H92z" fill="#cfae96" stroke="#7a5c44" />, 1]].map(([nom, d, s], i) => (
          <g key={nom} transform={`translate(0 ${i * 42})`}><text x="4" y="24" fontSize="10" fontWeight="800" fill="#16203a">{nom}</text>{d}<path d={s > 0 ? 'M94 10h12m-4-3l4 3-4 3M196 10h-12m4-3l-4 3 4 3' : 'M106 10H94m4-3l-4 3 4 3M184 10h12m-4-3l4 3-4 3'} fill="none" stroke="#16203a" strokeWidth="1.6" /></g>
        ))}
      </svg>
      <p className="gd-note">1 cm par an, c’est 10 km par million d’années.</p>
    </>
  ),
  libre: 'Mode libre : revis l’ouverture de l’Atlantique, ferme un océan, puis plisse des couches.',
});
