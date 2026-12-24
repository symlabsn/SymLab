'use client';
// Kit « Voir net » : dissection de l'œil, accommodation, défauts de la vue (SVT 3e, L2).
import dynamic from 'next/dynamic';
import { CircleDot, Droplet, Eraser, Eye, Focus, Glasses, Layers, Moon, Mountain, RotateCcw, Scissors, Smartphone, Sparkles, Stethoscope, Sun, Target, Waves, ZoomIn } from 'lucide-react';
import { moteurVision } from '@/lab-engine/models/vision/moteur';
import * as M from '@/lab-engine/models/vision/modele';
import Vue2D from '../vision/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../vision/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['dissection', 'Dissection d’un œil'], ['accommodation', 'Mise au point'], ['consultation', 'Consultation']];
const nb = (x, d = 1) => Number(x.toFixed(d)).toLocaleString('fr-FR').replace('-', '−');
const ICONES = { nettoyer: Eraser, cornee: Scissors, iris: CircleDot, cristallin: ZoomIn, ouvrir: Layers, vitree: Droplet, retine: Waves };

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
    couper(c) {
      if (faire((m) => M.couper(m, c), c === 'cristallin' ? 'loupe-journal' : 'trousse-dissection')) return;
      const { etape } = o.m();
      const suite = M.ORDRE_COUPS[etape];
      o.dire(M.ORDRE_COUPS.indexOf(c) < etape ? 'Ce geste est déjà fait.' : `Pas encore. ${M.COUPS[suite].faute} Il faut d’abord : ${M.COUPS[suite].nom.toLowerCase()}.`, 'attention');
    },
    montrer(p) {
      if (!faire((m) => M.montrer(m, p), 'oeil-boeuf')) o.dire('Cette partie est encore cachée : continue la dissection.', 'attention');
    },
    neuf: () => faire(M.oeilNeuf, 'oeil-boeuf'),
    distance: (v) => faire((m) => M.eloigner(m, v), 'livre-rail'),
    effort(v) {
      const max = M.reserve(o.m().age);
      faire((m) => M.accommoder(m, v), 'oeil-coupe');
      if (v > max + 0.05) o.dire(`À ${o.m().age} ans, le cristallin ne peut pas se bomber davantage.`, 'attention');
    },
    auto: () => faire(M.auto, 'oeil-coupe'),
    age: (v) => faire((m) => M.vieillir(m, v), 'oeil-coupe'),
    lumiere: (v) => faire((m) => M.eclairer(m, v), 'oeil-vivant'),
    patient: (v) => faire((m) => M.recevoir(m, v), 'patient-vue'),
    test: (v) => faire((m) => M.tester(m, v), 'vue-patient'),
    verre: (v) => faire((m) => M.poserVerre(m, v), 'verres-correcteurs'),
    force: (v) => faire((m) => M.reglerForce(m, v), 'verres-correcteurs'),
    avis(v) {
      faire((m) => M.diagnostiquer(m, v), 'patient-vue');
      o.dire(o.r().message, o.r().avisJuste ? 'succes' : 'attention');
    },
  };
}
const PAS = [7, 10, 14, 20, 25, 30, 40, 50, 70, 100, 200, 500, M.LOIN];
export default fabriquerKit({
  moteur: moteurVision,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'dissection') return [...M.ORDRE_COUPS.map((c, i) => [`coup-${c}`, `${i + 1}. ${M.COUPS[c].nom}`, ICONES[c], () => a.couper(c), m.etape > i]), '|', ['neuf', 'Prendre un autre œil', RotateCcw, a.neuf]];
    if (m.poste === 'accommodation')
      return [
        ['loin', 'Regarder au loin', Mountain, () => a.distance(M.LOIN), m.distance >= M.LOIN],
        ['pres', 'Téléphone à 25 cm', Smartphone, () => a.distance(25), m.distance === 25],
        '|',
        ['auto', 'Laisser l’œil faire la mise au point', Focus, a.auto],
        ['repos', 'Relâcher le cristallin', Eye, () => a.effort(0)],
        '|',
        ['nuit', 'Éteindre la lampe', Moon, () => a.lumiere(0), m.lumiere === 0],
        ['soleil', 'Pleine lumière', Sun, () => a.lumiere(10), m.lumiere === 10],
      ];
    return [
      ['test-loin', 'Lire le tableau', Mountain, () => a.test('loin'), m.test === 'loin'],
      ['test-pres', 'Lire un message de près', Smartphone, () => a.test('pres'), m.test === 'pres'],
      ['test-cadran', 'Regarder le cadran rayé', Sparkles, () => a.test('cadran'), m.test === 'cadran'],
      '|',
      ['sans', 'Ôter le verre', Eye, () => a.verre('aucun'), m.verre === 'aucun'],
      ['convergent', 'Verre convergent', Glasses, () => a.verre('convergent'), m.verre === 'convergent'],
      ['divergent', 'Verre divergent', Glasses, () => a.verre('divergent'), m.verre === 'divergent'],
      ['cylindrique', 'Verre cylindrique', Glasses, () => a.verre('cylindrique'), m.verre === 'cylindrique'],
    ];
  },
  frise: ({ m, r }) => [{ dissection: 'Que trouve la lumière sur son chemin ?', accommodation: 'Comment l’œil voit-il net de loin et de près ?', consultation: 'Où se forme l’image, et quel verre la ramène ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'dissection')
      return [
        ['etape', Scissors, 'Dissection', m.etape < 7 ? `suite : ${M.COUPS[M.ORDRE_COUPS[m.etape]].nom.toLowerCase()}` : 'terminée', `${m.etape} / 7`],
        ['partie', Eye, 'Partie touchée', m.partie ? (M.PARTIES[m.partie].transparent ? 'transparente' : 'opaque') : 'touche une partie', m.partie ? M.PARTIES[m.partie].nom : '-'],
        ['milieux', Layers, 'Milieux transparents', 'cornée, humeurs, cristallin', '4'],
      ];
    if (m.poste === 'accommodation')
      return [
        ['distance', Smartphone, 'Objet', m.distance >= M.LOIN ? 'lumière presque parallèle' : `besoin : ${nb(M.besoin(m.distance))} δ`, m.distance >= M.LOIN ? 'loin' : `${nb(m.distance, 0)} cm`],
        ['effort', Focus, 'Accommodation', `au plus ${nb(r.max)} δ à ${m.age} ans`, `${nb(m.effort)} δ`],
        ['image', Target, 'Image', r.net ? 'nette' : 'floue', M.DIT_OU[r.ou].replace('de la rétine', '').replace('la rétine', 'rétine')],
        ['pupille', Eye, 'Pupille', `${nb(r.lumiereEntree)} fois la lumière d’une pupille de 2 mm`, `${nb(r.pupille)} mm`],
      ];
    return [
      ['image', Target, 'Image', { loin: 'de loin', pres: 'de près', cadran: 'cadran' }[m.test], r.vue.net ? 'nette' : r.vue.deux ? 'double' : r.vue.ou === 'avant' ? 'avant' : 'derrière'],
      ['verre', Glasses, 'Verre', m.verre === 'aucun' ? 'aucun essai' : `${nb(m.force)} δ`, m.verre === 'aucun' ? 'sans' : m.verre],
      ['effort', Focus, 'Accommodation', `au plus ${nb(M.PATIENTS[m.patient].reserve)} δ`, `${nb(r.vue.effort)} δ`],
      ['avis', Stethoscope, 'Diagnostic', r.gueri && m.verre !== 'aucun' ? 'vue corrigée' : 'à prouver par des tests', m.avis ? M.DEFAUTS[m.avis].nom : '?'],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'dissection' && <Choix id="partie" nom="Montrer une partie" valeur={m.partie ?? ''} options={[['', 'Choisir…'], ...M.ORDRE_PARTIES.map((p) => [p, M.PARTIES[p].nom])]} onChange={(p) => p && a.montrer(p)} />}
      {m.poste === 'accommodation' && (
        <>
          <Choix id="distance" nom="Distance de l’objet" valeur={String(m.distance)} options={PAS.map((d) => [String(d), d >= M.LOIN ? 'loin (baobab)' : `${nb(d, 0)} cm`])} onChange={(d) => a.distance(Number(d))} />
          <Curseur id="effort" nom="Cristallin plus bombé" valeur={m.effort} texte={`${nb(m.effort)} δ`} min={0} max={14} pas={0.5} onChange={a.effort} />
          <Curseur id="age" nom="Âge de la personne" valeur={m.age} texte={`${m.age} ans`} min={10} max={70} pas={2} onChange={a.age} />
          <Curseur id="lumiere" nom="Lumière" valeur={m.lumiere} texte={`${M.ENDROITS[Math.round(m.lumiere)]}, pupille ${nb(r.pupille)} mm`} min={0} max={10} pas={1} onChange={a.lumiere} />
        </>
      )}
      {m.poste === 'consultation' && (
        <>
          <Choix id="patient" nom="Patient" valeur={m.patient} options={M.ORDRE_PATIENTS.map((p) => [p, `${M.PATIENTS[p].nom}, ${M.PATIENTS[p].age} ans`])} onChange={a.patient} />
          <Curseur id="force" nom="Force du verre" valeur={m.force} texte={`${nb(m.force)} δ`} min={0.5} max={4} pas={0.5} onChange={a.force} />
          <Choix id="avis" nom="Mon diagnostic" valeur={m.avis ?? ''} options={[['', 'Choisir…'], ...Object.entries(M.DEFAUTS).map(([k, d]) => [k, d.nom])]} onChange={(d) => d && a.avis(d)} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ dissection: 'oeil-boeuf', accommodation: 'oeil-coupe', consultation: 'patient-vue' })[m.poste],
  schemaTitre: 'Où se forme l’image ?',
  schema: () => (
    <>
      <svg viewBox="0 0 220 126" className="gf-schema" role="img" aria-label="Œil normal : image sur la rétine. Myope : image avant la rétine. Hypermétrope : image derrière la rétine">
        {[['Normal', 0, 1], ['Myope', -9, 1.14], ['Hypermétrope', 9, 0.88]].map(([nom, d, k], i) => (
          <g key={nom} transform={`translate(0 ${3 + i * 41})`}>
            <text x="4" y="22" fontSize="10" fontWeight="800" fill="#16203a">{nom}</text>
            <ellipse cx={150} cy="18" rx={20 * k} ry="17" fill="#f3f8fb" stroke="#b9a48c" strokeWidth="2.4" />
            <ellipse cx={150 - 13 * k} cy="18" rx="3.4" ry="8" fill="#fbe9bd" stroke="#c79a3a" />
            {[-6, 0, 6].map((h) => { const [xc, xr] = [150 - 13 * k, 150 + 19 * k]; const xf = xr + d; return <path key={h} d={`M80 ${18 + h}H${xc}L${xr} ${18 + h * (1 - (xr - xc) / (xf - xc))}`} fill="none" stroke="#e08a00" strokeWidth="1.3" />; })}
            <circle cx={150 + 19 * k + d} cy="18" r="2.6" fill={d ? '#d23b2a' : '#1f9d57'} />
          </g>
        ))}
      </svg>
      <p className="gd-note">Myope : œil trop long, verre divergent. Hypermétrope : œil trop court, verre convergent.</p>
    </>
  ),
  libre: 'Mode libre : ouvre un œil neuf, vieillis la personne de 10 en 10 ans, puis reçois chaque patient.',
});
