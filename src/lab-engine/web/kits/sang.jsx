'use client';
// Kit « le sang » (SVT 4e, L3).
import dynamic from 'next/dynamic';
import { Activity, AlarmClock, ArrowRight, ClipboardList, Focus, Microscope, Move, RefreshCw, TestTube, Users, Wind } from 'lucide-react';
import { moteurSang } from '@/lab-engine/models/sang/moteur';
import * as M from '@/lab-engine/models/sang/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../sang/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../sang/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['vaisseau', 'Dans un vaisseau', Activity], ['frottis', 'Frottis au microscope', Microscope], ['tubes', 'Deux tubes de sang', TestTube], ['analyse', 'Analyse de sang', ClipboardList]];
const OU = { 'vaisseau-ouvert': 'vaisseau', 'robinet-o2': 'vaisseau', 'microscope-sang': 'frottis', 'lames-frottis': 'frottis', 'oculaire-frottis': 'frottis', 'tube-sedimentation': 'tubes', 'tube-coagulation': 'tubes', 'cube-sang': 'analyse', 'fiche-analyse': 'analyse' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const a = {
    poste(p) {
      aller(p);
      o.dire({ vaisseau: 'Regarde le sang couler. Quelles cellules vois-tu ?', frottis: 'Choisis un objectif, mets au point, puis touche une cellule.', tubes: 'Un tube avec anticoagulant, l’autre sans. Laisse passer les heures.', analyse: 'Compare le patient au témoin et aux valeurs normales.' }[p]);
    },
    patient(p) {
      const q = o.m().poste;
      if (q === 'frottis') o.voir('lames-frottis');
      o.faire((m) => ({ ...m, patient: p, touchee: null, lus: m.poste === 'analyse' ? [...new Set([...m.lus, p])] : m.lus }));
      o.dire(`Patient ${p} : ${M.DOSSIERS[p].signes}.`);
    },
    patientSuivant: () => a.patient(M.PATIENTS[(M.PATIENTS.indexOf(o.m().patient) + 1) % 4]),
    oxygene() {
      aller('vaisseau');
      o.voir('robinet-o2');
      o.faire((m) => ({ ...m, o2: !m.o2 }));
      const [m, r] = [o.m(), o.r()];
      if (m.patient === 'C') return o.dire(m.o2 ? `Le dioxygène revient : une partie des hématies reprend sa forme. Débit ${fr(r.debit, 0)} %.` : `Moins de dioxygène, comme en altitude : les hématies deviennent rigides, en faucille, et bouchent le vaisseau. Débit ${fr(r.debit, 0)} %.`, m.o2 ? 'info' : 'attention');
      return o.dire(m.o2 ? 'Dioxygène normal.' : 'Moins de dioxygène, comme en altitude. Les hématies gardent leur forme.');
    },
    // ——— frottis
    objectif(v) {
      aller('frottis');
      o.voir('microscope-sang');
      o.faire((m) => ({ ...m, objectif: v, touchee: null }));
      o.dire(`Objectif ×${v}, grossissement ×${v * 10}. ${o.r().net ? 'L’image est nette.' : 'Refais la mise au point.'}`);
    },
    objectifSuivant: () => a.objectif(M.OBJECTIFS[(M.OBJECTIFS.indexOf(o.m().objectif) + 1) % 3]),
    vis(vis) {
      aller('frottis');
      o.voir('microscope-sang');
      const avant = o.r().net;
      o.faire((m) => ({ ...m, vis: Math.max(0, Math.min(100, vis)) }));
      if (o.r().net && !avant) o.dire('Image nette.', 'succes');
    },
    nettete() { a.vis(M.CIBLE[o.m().objectif]); o.dire('Image nette.', 'succes'); },
    deplacer(dx = 0.7, dy = 0) {
      aller('frottis');
      o.voir('lames-frottis');
      const d = M.CHAMP[o.m().objectif];
      const x = o.m().cx + dx * d > M.LIMITE;
      o.faire((m) => (x ? { ...m, cx: -M.LIMITE + 60, cy: m.cy + d * 0.7 > M.LIMITE ? -M.LIMITE + 60 : m.cy + d * 0.7, touchee: null } : M.deplacer(m, dx * d, dy * d)));
    },
    toucher(x, y) {
      aller('frottis');
      o.voir('oculaire-frottis');
      if (!o.r().net) return o.dire('C’est flou : fais d’abord la mise au point.', 'attention');
      if (o.m().objectif < 40) return o.dire('Les cellules sont trop petites : passe à l’objectif ×40 ou ×100.', 'attention');
      const c = M.celluleEn(o.m().patient, x, y);
      if (!c) return o.dire('Ici, il n’y a que du plasma, le liquide du sang.');
      o.faire((m) => ({ ...m, touchee: c, trouvees: [...new Set([...m.trouvees, c.type])] }));
      const i = M.CELLULES[c.type];
      return o.dire(`${i.nom} : ${i.texte}.`, 'succes');
    },
    /** Amène au centre de l'oculaire une cellule d'un type pas encore reconnu. */
    chercher() {
      aller('frottis');
      o.voir('oculaire-frottis');
      if (!o.r().net) return o.dire('Fais d’abord la mise au point.', 'attention');
      if (o.m().objectif < 40) return o.dire('Passe à l’objectif ×40 ou ×100.', 'attention');
      const m = o.m();
      const l = M.cellulesDans(m.patient, m.cx, m.cy, 1300).filter((c) => !m.trouvees.includes(c.type) && Math.abs(c.x) < M.LIMITE && Math.abs(c.y) < M.LIMITE);
      if (!l.length) return o.dire('Tu as reconnu tous les types de cellules de cette lame.', 'succes');
      const c = l.sort((p, q) => M.CELLULES[q.type].d - M.CELLULES[p.type].d || Math.hypot(p.x - m.cx, p.y - m.cy) - Math.hypot(q.x - m.cx, q.y - m.cy))[0];
      o.faire((s) => ({ ...s, cx: c.x, cy: c.y, touchee: null }));
      return o.dire('Une cellule nouvelle est au centre. Observe son noyau, puis touche-la.');
    },
    toucherCentre: () => a.toucher(o.m().cx, o.m().cy),
    // ——— tubes
    heures(h) {
      aller('tubes');
      o.voir('tube-sedimentation');
      o.faire((m) => ({ ...m, heures: Math.max(0, Math.min(M.HEURES_MAX, h)) }));
      o.voir('tube-coagulation');
      const [m, r] = [o.m(), o.r()];
      o.dire(m.heures ? `${fr(m.heures, 1)} h. Avec anticoagulant : ${fr(r.plasma, 0)} % de plasma au-dessus des hématies${m.patient === 'D' && m.heures > 1 ? ', et une couche blanche épaisse' : ''}. Sans : un caillot et ${fr(r.serum, 0)} % de sérum.` : 'Sang tout juste prélevé.');
    },
    attendre: () => a.heures(o.m().heures >= M.HEURES_MAX ? 0 : o.m().heures < 1 ? 1 : o.m().heures < 3 ? 3 : o.m().heures < 6 ? 6 : o.m().heures < 12 ? 12 : 24),
    // ——— analyse
    conclure(d) {
      aller('analyse');
      o.voir('fiche-analyse');
      const p = o.m().patient;
      o.faire((m) => ({ ...m, conclusions: { ...m.conclusions, [p]: d }, lus: [...new Set([...m.lus, p])] }));
      const juste = M.DOSSIERS[p].maladie === d;
      const x = M.DOSSIERS[p].analyse;
      o.dire(juste ? `Oui, patient ${p} : ${M.NOM_MALADIE[d]}. ${{ sain: 'Toutes les valeurs sont normales.', anemie: 'Trop peu d’hématies et d’hémoglobine.', drepanocytose: 'Peu d’hématies, et sur le frottis elles sont en faucille.', leucemie: 'Beaucoup trop de leucocytes.' }[d]}` : { sain: 'Regarde les barres en orange : une valeur sort de la zone normale.', anemie: x.leucocytes > 20000 ? 'Le nombre de leucocytes est surprenant, non ?' : p === 'C' ? 'Le nombre d’hématies est bas, mais quelle est leur forme sur le frottis ?' : 'Relis le nombre d’hématies.', drepanocytose: 'Regarde le frottis : vois-tu des hématies en faucille ?', leucemie: 'Dans une leucémie, il y a beaucoup trop de leucocytes.' }[d], juste ? 'succes' : 'attention');
      return juste;
    },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurSang,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ['patient', 'Patient suivant', Users, a.patientSuivant],
    ...{
      vaisseau: () => [['o2', m.o2 ? 'Moins de dioxygène' : 'Dioxygène normal', Wind, a.oxygene, !m.o2]],
      frottis: () => [
        ['objectif', 'Objectif suivant', RefreshCw, a.objectifSuivant],
        ['nettete', 'Mettre au point', Focus, a.nettete],
        ['deplacer', 'Déplacer la lame', Move, () => a.deplacer()],
        ['chercher', 'Chercher une autre cellule', ArrowRight, a.chercher],
        ['toucher', 'Reconnaître la cellule du centre', Microscope, a.toucherCentre],
      ],
      tubes: () => [['attendre', m.heures >= M.HEURES_MAX ? 'Nouveau prélèvement' : 'Laisser passer du temps', AlarmClock, a.attendre]],
      analyse: () => Object.entries(M.NOM_MALADIE).map(([d, n]) => [`conclure-${d}`, cap(n), null, () => a.conclure(d), m.conclusions[m.patient] === d]),
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      vaisseau: () => [`Patient ${m.patient}, dioxygène ${m.o2 ? 'normal' : 'faible'}`, `débit : ${fr(r.debit, 0)} % de la normale`],
      frottis: () => [`Patient ${m.patient}, grossissement ×${m.objectif * 10}`, !r.net ? 'image floue' : m.touchee ? M.CELLULES[m.touchee.type].nom : `${m.trouvees.length} types de cellules reconnus`],
      tubes: () => [`Patient ${m.patient}, ${fr(m.heures, 1)} h`, `plasma ${fr(r.plasma, 0)} %, sérum ${fr(r.serum, 0)} %`],
      analyse: () => [`Patient ${m.patient} : ${M.DOSSIERS[m.patient].signes}`, m.conclusions[m.patient] ? `ta conclusion : ${M.NOM_MALADIE[m.conclusions[m.patient]]}` : `${r.justes} sur 4 dossiers résolus`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['cellules', Microscope, 'Cellules reconnues', 'au microscope', `${m.trouvees.length}`],
    ['hematies', Activity, 'Hématies', `patient ${m.patient}, par mm³`, `${fr(r.analyse.hematies / 1e6, 1)} M`],
    ['dossiers', ClipboardList, 'Dossiers', 'bien conclus', `${r.justes} sur 4`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      <Puces attribut="patient" options={M.PATIENTS.map((p) => [p, `Patient ${p}`])} valeur={m.patient} onChange={a.patient} />
      {m.poste === 'frottis' && (
        <>
          <Choix id="objectif" nom="Objectif" valeur={String(m.objectif)} options={M.OBJECTIFS.map((x) => [String(x), `×${x}`])} onChange={(x) => a.objectif(Number(x))} />
          <Curseur id="vis" nom="Mise au point" valeur={m.vis} min={0} max={100} pas={1} texte={M.nette(m) ? 'nette' : 'floue'} onChange={a.vis} />
        </>
      )}
      {m.poste === 'tubes' && <Curseur id="heures" nom="Temps" valeur={m.heures} min={0} max={M.HEURES_MAX} pas={0.5} texte={`${fr(m.heures, 1)} h`} onChange={a.heures} />}
    </>
  ),
  objet: (m) => ({ vaisseau: 'vaisseau-ouvert', frottis: 'oculaire-frottis', tubes: 'tube-sedimentation', analyse: 'fiche-analyse' })[m.poste],
  schemaTitre: 'De quoi est fait le sang ?',
  schema: () => (
    <>
      <svg viewBox="0 0 250 118" className="gf-schema" role="img" aria-label="Plasma, globules blancs et plaquettes, hématies">
        <path d="M14 6V96a16 16 0 0 0 32 0V6" fill="none" stroke="#16203a" strokeWidth="2.500" />
        <rect x="16" y="14" width="28" height="44" fill="#f3d67e" />
        <rect x="16" y="58" width="28" height="4" fill="#d9c9f2" />
        <path d="M16 62H44V96a14 14 0 0 1-28 0Z" fill="#a3121b" />
        {[['plasma, environ 55 %', 'eau, nutriments, déchets, hormones', 36, '#8a6a00'], ['leucocytes et plaquettes, environ 1 %', 'défense, arrêt des saignements', 62, '#6a37a8'], ['hématies, environ 45 %', 'transport du dioxygène', 90, '#a3121b']].map(([t, s, y, c]) => (
          <g key={t}><path d={`M46 ${y}H58`} stroke={c} strokeWidth="2" /><text x="62" y={y} fontSize="10.500" fontWeight="800" fill={c}>{t}</text><text x="62" y={y + 12} fontSize="10" fill="#334155">{s}</text></g>
        ))}
      </svg>
      <p className="gd-note">Sérum : le liquide qui sort d’un caillot. C’est du plasma sans fibrinogène.</p>
    </>
  ),
  libre: 'Mode libre : observe les quatre patients, au microscope, en tube et en chiffres. Dossiers fictifs.',
});
