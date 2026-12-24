'use client';
// Kit « Des roches transformées sans fondre » : échantillons, presse chauffante, terrain (SVT 3e, L13).
import dynamic from 'next/dynamic';
import { ArrowDownToLine, Clock, Contrast, Droplets, FastForward, Flame, Gauge, Hammer, Layers, Microscope, Mountain, Pause, Play, RotateCcw, Ruler, Slice, Thermometer, Wind } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import { FEUILLETS, moteurMetamorphisme } from '@/lab-engine/models/metamorphisme/moteur';
import * as M from '@/lab-engine/models/metamorphisme/modele';
import { useTic } from '../paillasse/horloge';
import Vue2D from '../metamorphisme/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../metamorphisme/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['echantillons', 'Examiner des roches'], ['presse', 'Presse chauffante'], ['terrain', 'Sur le terrain']];
const OUTIL = { lame: 'lames-minces-roches', marteau: 'marteau-geologue', acide: 'acide-roches', verre: 'plaque-verre-roches' };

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
    roche: (x) => faire((m) => M.prendre(m, x), 'coffret-roches'),
    essai: (x) => faire((m) => M.essayer(m, x), OUTIL[x]),
    polariser: () => faire((m) => M.polariser(m), 'lames-minces-roches'),
    avis: (x) => faire((m) => M.juger(m, x)),
    depart: (x) => faire((m) => M.charger(m, x), 'presse-chauffante'),
    T: (v) => faire((m) => M.reglerT(m, v), 'presse-chauffante'),
    P: (v) => faire((m) => M.reglerP(m, v), 'presse-chauffante'),
    lancer: () => faire(M.lancer, 'presse-chauffante'),
    terminer: () => faire(M.terminer, 'diagramme-pression-temperature'),
    vider: () => faire((m) => M.charger(m, m.depart), 'presse-chauffante'),
    terrain: (x) => faire((m) => M.choisirTerrain(m, x), 'coupe-terrain-roches'),
    profondeur: (v) => faire((m) => M.forer(m, v), 'carotteuse'),
    erosion: (v) => faire((m) => M.eroder(m, v), 'coupe-terrain-roches'),
    distance: (v) => faire((m) => M.approcher(m, v), 'carotteuse'),
    encaissante: (x) => faire((m) => M.entourer(m, x), 'coupe-terrain-roches'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
const ORIGINES = [['', 'Choisir…'], ['argile', 'une argile'], ['gres', 'un grès'], ['calcaire', 'un calcaire'], ['granite', 'un granite']];
export default fabriquerKit({
  moteur: moteurMetamorphisme,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'echantillons')
      return [
        ['lame', 'Regarder au microscope', Microscope, () => a.essai('lame'), m.essai === 'lame'],
        ['polariser', 'Lumière polarisée', Contrast, a.polariser, m.polarise],
        '|',
        ['marteau', 'Donner un coup de marteau', Hammer, () => a.essai('marteau'), m.essai === 'marteau'],
        ['acide', 'Poser une goutte d’acide', Droplets, () => a.essai('acide'), m.essai === 'acide'],
        ['verre', 'Frotter sur la plaque de verre', Slice, () => a.essai('verre'), m.essai === 'verre'],
      ];
    if (m.poste === 'presse')
      return [
        ['lancer', m.marche ? 'Arrêter le temps' : 'Laisser agir', m.marche ? Pause : Play, a.lancer, m.marche],
        ['terminer', 'Aller à la fin', FastForward, a.terminer],
        ['vider', 'Mettre un bloc neuf', RotateCcw, a.vider],
        '|',
        ['polariser', 'Lumière polarisée', Contrast, a.polariser, m.polarise],
      ];
    return m.terrain === 'montagne'
      ? [
          ['montagne', 'Sous une chaîne de montagnes', Mountain, () => a.terrain('montagne'), true],
          ['intrusion', 'Autour d’un granite', Flame, () => a.terrain('intrusion'), false],
          '|',
          ['forer', 'Descendre de 2 km', ArrowDownToLine, () => a.profondeur(m.profondeur + 2)],
          ['eroder', 'Éroder 2 km de roches', Wind, () => a.erosion(m.erosion + 2)],
          ['zero', 'Revenir au départ', RotateCcw, () => { a.erosion(0); a.profondeur(0); }],
        ]
      : [
          ['montagne', 'Sous une chaîne de montagnes', Mountain, () => a.terrain('montagne'), false],
          ['intrusion', 'Autour d’un granite', Flame, () => a.terrain('intrusion'), true],
          '|',
          ['approcher', 'S’approcher du granite de 0,2 km', ArrowDownToLine, () => a.distance(m.distance - 0.2)],
          ['zero', 'S’éloigner au maximum', RotateCcw, () => a.distance(3)],
        ];
  },
  frise: ({ m, r }) => [{ echantillons: 'Comment reconnaître une roche métamorphique ?', presse: 'Quel est le rôle de la chaleur et de la pression ?', terrain: m.terrain === 'montagne' ? 'Que devient l’argile sous une montagne ?' : 'Que fait un granite brûlant à ses voisines ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'echantillons') {
      const on = (e) => r.faits.includes(e);
      return [
        ['roche', Layers, 'Roche', m.roche === 'mystere' ? 'sans étiquette' : `roche ${M.FAMILLES[r.fiche.famille]}`, m.roche === 'mystere' ? 'mystère' : r.fiche.nom],
        ['feuillets', Hammer, 'Marteau', 'comment casse-t-elle ?', on('marteau') ? FEUILLETS[r.fiche.feuillets] : 'à faire'],
        ['cristaux', Microscope, 'Cristaux', 'au microscope', on('lame') ? r.fiche.cristaux : 'à voir'],
        ['tests', Droplets, 'Acide et verre', 'mousse ? raye ?', `${on('acide') ? (r.fiche.acide ? 'mousse' : 'rien') : '?'} / ${on('verre') ? (r.fiche.raye ? 'raye' : 'ne raye pas') : '?'}`],
      ];
    }
    if (m.poste === 'presse')
      return [
        ['T', Thermometer, 'Température atteinte', `réglage : ${fr(m.T, 0)} °C`, `${fr(m.tMax, 0)} °C`],
        ['P', Gauge, 'Pression atteinte', `comme sous ${fr(m.pMax / 27, 0)} km de roches`, `${fr(m.pMax, 0)} MPa`],
        ['duree', Clock, 'Durée', '1 s = 2 millions d’années', `${fr(m.duree, 0)} Ma`],
        ['sortie', Layers, 'Roche obtenue', `départ : ${M.DEPARTS[m.depart].toLowerCase()}`, M.ROCHES[r.sortie].nom],
      ];
    const c = r.carotte;
    return [
      ['T', Thermometer, 'Température subie', '30 °C de plus par km', `${fr(c.T, 0)} °C`],
      ['P', Gauge, 'Pression subie', '27 MPa par km', `${fr(c.P, 0)} MPa`],
      m.terrain === 'montagne' ? ['z', Ruler, 'Formée à', m.erosion ? `érosion : ${fr(m.erosion, 0)} km` : 'sans érosion', `${fr(c.z, 0)} km`] : ['z', Ruler, 'Distance au granite', 'granite à 700 °C', `${fr(m.distance)} km`],
      ['roche', Layers, 'Carotte', c.zone === 'aucune' ? (m.terrain === 'montagne' ? 'trop froid' : 'contact') : M.ZONES[c.zone], M.ROCHES[c.roche].nom],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'echantillons' && (
        <>
          <Choix id="roche" nom="Roche" valeur={m.roche} options={[...M.COFFRET.map((k) => [k, M.ROCHES[k].nom]), ['mystere', 'Roche mystère']]} onChange={a.roche} />
          {m.roche === 'mystere' && <Choix id="avis" nom="Elle vient d’" valeur={m.avis ?? ''} options={ORIGINES} onChange={(x) => x && a.avis(x)} />}
        </>
      )}
      {m.poste === 'presse' && (
        <>
          <Choix id="depart" nom="Bloc de départ" valeur={m.depart} options={Object.entries(M.DEPARTS)} onChange={a.depart} />
          <Curseur id="temperature" nom="Température" valeur={m.T} texte={`${fr(m.T, 0)} °C`} min={20} max={800} pas={10} onChange={a.T} />
          <Curseur id="pression" nom="Pression" valeur={m.P} texte={`${fr(m.P, 0)} MPa`} min={0} max={700} pas={10} onChange={a.P} />
        </>
      )}
      {m.poste === 'terrain' && (
        <>
          <Choix id="terrain" nom="Terrain" valeur={m.terrain} options={Object.entries(M.TERRAINS)} onChange={a.terrain} />
          {m.terrain === 'montagne' ? (
            <>
              <Curseur id="profondeur" nom="Profondeur de la carotte" valeur={m.profondeur} texte={`${fr(m.profondeur, 0)} km`} min={0} max={26} pas={1} onChange={a.profondeur} />
              <Curseur id="erosion" nom="Roches enlevées par l’érosion" valeur={m.erosion} texte={`${fr(m.erosion, 0)} km`} min={0} max={24} pas={1} onChange={a.erosion} />
            </>
          ) : (
            <>
              <Choix id="encaissante" nom="Roche voisine" valeur={m.encaissante} options={[['argile', 'Argile'], ['gres', 'Grès'], ['calcaire', 'Calcaire']]} onChange={a.encaissante} />
              <Curseur id="distance" nom="Distance au granite" valeur={m.distance} texte={`${fr(m.distance)} km`} min={0.1} max={3} pas={0.1} onChange={a.distance} />
            </>
          )}
        </>
      )}
    </>
  ),
  objet: (m) => ({ echantillons: 'coffret-roches', presse: 'presse-chauffante', terrain: 'coupe-terrain-roches' })[m.poste],
  schemaTitre: 'De quoi à quoi ?',
  schema: () => (
    <>
      <svg viewBox="0 0 220 128" className="gf-schema" role="img" aria-label="Argile vers ardoise, micaschiste, gneiss ; grès vers quartzite ; calcaire vers marbre ; granite vers gneiss">
        {[['argile', 'ardoise → micaschiste → gneiss', '#a7a497'], ['grès', 'quartzite', '#d8a56c'], ['calcaire', 'marbre', '#e3d6b0'], ['granite', 'gneiss', '#d9a58e']].map(([a, b, c], i) => (
          <g key={a} transform={`translate(0 ${6 + i * 30})`}><rect x="2" y="0" width="48" height="22" rx="5" fill={c} stroke="#16203a" /><text x="26" y="15" fontSize="10" fontWeight="800" textAnchor="middle" fill="#16203a">{a}</text><path d="M54 11h12m-4-4l4 4-4 4" fill="none" stroke="#d5401e" strokeWidth="2" /><text x="72" y="15" fontSize="9.6" fontWeight="700" fill="#16203a">{b}</text></g>
        ))}
      </svg>
      <p className="gd-note">Toujours à l’état solide. Au-dessus de 750 °C environ, la roche commence à fondre.</p>
    </>
  ),
  libre: 'Mode libre : invente un trajet de température et de pression, puis cherche où il existe dans la nature.',
});
