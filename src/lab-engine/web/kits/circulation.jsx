'use client';
// Kit « la circulation du sang » (SVT 4e, L4).
import dynamic from 'next/dynamic';
import { Activity, ArrowRight, Droplet, GitCompareArrows, Hand, HeartPulse, PersonStanding, RefreshCw, Snowflake, Waypoints, Wrench } from 'lucide-react';
import { moteurCirculation } from '@/lab-engine/models/circulation/moteur';
import * as M from '@/lab-engine/models/circulation/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../circulation/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../circulation/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['coeur', 'Le cœur ouvert', HeartPulse], ['circuit', 'Le double circuit', Waypoints], ['echanges', 'Les échanges', GitCompareArrows], ['effort', 'Repos et effort', PersonStanding]];
const OU = { 'coeur-ouvert': 'coeur', 'circuit-double': 'circuit', 'goutte-sang': 'circuit', 'capillaire-ouvert': 'echanges', 'tissu-echange': 'echanges', 'ecran-teneurs': 'echanges', 'tapis-course': 'effort', 'colonnes-debit': 'effort' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const ORDRE = ['libre', 'oreillettes', 'ventricules', 'repos'];
const uniq = (l) => [...new Set(l)];

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const nomStation = (s) => (s.id === 'organe' ? M.NOM_CIBLE[o.m().organe] : s.nom);
  const a = {
    poste(p) {
      aller(p);
      o.dire({ coeur: 'Touche une partie du cœur pour la nommer, puis fige le battement.', circuit: 'Guide la goutte de sang : touche l’endroit où elle va ensuite.', echanges: 'Regarde quelles molécules quittent le sang et lesquelles y entrent.', effort: 'Compte le pouls, puis fais courir l’élève.' }[p]);
    },
    // ——— cœur
    partie(id) {
      aller('coeur');
      o.voir('coeur-ouvert');
      o.faire((m) => ({ ...m, partie: id, parties: uniq([...m.parties, id]) }));
      o.dire(`${cap(M.PARTIES[id].nom)} : ${M.PARTIES[id].texte}.`);
    },
    partieSuivante() { const l = Object.keys(M.PARTIES); a.partie(l[(l.indexOf(o.m().partie) + 1) % l.length]); },
    phase(p) {
      aller('coeur');
      o.voir('coeur-ouvert');
      o.faire((m) => ({ ...m, phase: p, phases: p === 'libre' ? m.phases : uniq([...m.phases, p]) }));
      o.dire(M.PHASES[p].texte);
    },
    phaseSuivante: () => a.phase(ORDRE[(ORDRE.indexOf(o.m().phase) + 1) % 4]),
    fuite() {
      if (!['coeur', 'effort'].includes(o.m().poste)) aller('coeur');
      o.faire((m) => ({ ...m, fuite: !m.fuite }));
      o.dire(o.m().fuite ? `La valvule de gauche ferme mal : à chaque battement, une partie du sang, en jaune, remonte dans l’oreillette. Il ne part plus que ${fr(o.r().volume, 0)} mL dans l’aorte.` : `Valvule réparée : ${fr(o.r().volume, 0)} mL par battement.`, o.m().fuite ? 'attention' : 'succes');
    },
    // ——— circuit
    guider(id) {
      aller('circuit');
      o.voir('circuit-double');
      const m = o.m();
      const suite = M.STATIONS[(m.etape + 1) % 10];
      if (id === M.STATIONS[m.etape].id) return o.dire(`La goutte est déjà ici : ${nomStation(M.STATIONS[m.etape])}.`);
      if (id !== suite.id) {
        o.faire((s) => ({ ...s, erreurs: s.erreurs + 1 }));
        return o.dire(m.etape === 1 ? 'Pas encore. Du ventricule droit, le sang part vers les poumons.' : ['od', 'og'].includes(M.STATIONS[m.etape].id) ? 'Pas encore. D’une oreillette, le sang descend dans le ventricule du même côté.' : 'La goutte ne peut pas y aller directement. Suis le tuyau.', 'attention');
      }
      return a.avancer();
    },
    avancer() {
      aller('circuit');
      o.voir('goutte-sang');
      o.faire(M.avancer);
      const m = o.m();
      const s = M.STATIONS[m.etape];
      if (m.etape === 0) return o.dire(`Tour complet ! La goutte est passée deux fois par le cœur.${m.erreurs ? '' : ' Sans aucune erreur.'}`, 'succes');
      if (s.id === 'poumons') return o.dire('Dans les poumons, la goutte prend du dioxygène et rejette du dioxyde de carbone. Elle devient rouge vif.', 'succes');
      if (s.id === 'organe') return o.dire(`Dans ${M.NOM_CIBLE[m.organe]}, la goutte cède du dioxygène et prend du dioxyde de carbone.`, 'succes');
      return o.dire(`${cap(s.nom)}. Où va la goutte ensuite ?`);
    },
    versOrgane(id) {
      if (o.m().etape === 7 && o.m().organe === id) return a.guider('organe');
      if (o.m().etape === 7) { o.faire((m) => ({ ...m, organe: id })); return a.guider('organe'); }
      aller('circuit');
      o.faire((m) => ({ ...m, organe: id }));
      return o.dire(`Au prochain passage, la goutte ira dans ${M.NOM_CIBLE[id]}.`);
    },
    // ——— échanges
    tissu(t) {
      aller('echanges');
      o.voir('tissu-echange');
      o.faire((m) => ({ ...m, tissu: t }));
      const e = o.r().echange;
      o.dire({ 'muscle-repos': `Le muscle prend ${-e.o2} mL de dioxygène et rend ${e.co2} mL de dioxyde de carbone.`, 'muscle-effort': `À l’effort, le muscle prend ${-e.o2} mL de dioxygène : trois fois plus qu’au repos.`, poumon: `Au poumon, c’est l’inverse : le sang gagne ${e.o2} mL de dioxygène et perd ${-e.co2} mL de dioxyde de carbone.`, intestin: `Après un repas, le sang gagne ${e.glucose} mg de glucose dans l’intestin.` }[t]);
    },
    tissuSuivant() { const l = Object.keys(M.TISSUS); a.tissu(l[(l.indexOf(o.m().tissu) + 1) % l.length]); },
    // ——— effort
    effort(e) {
      aller('effort');
      o.voir('tapis-course');
      o.voir('colonnes-debit');
      o.faire((m) => ({ ...m, effort: e }));
      const r = o.r();
      o.dire(`${cap(M.EFFORTS[e].nom)} : le cœur envoie ${fr(r.debit / 1000, 1)} L par minute, dont ${fr(M.REPARTITION[e].muscles / 1000, 1)} L pour les muscles.`);
    },
    effortSuivant() { const l = Object.keys(M.EFFORTS); a.effort(l[(l.indexOf(o.m().effort) + 1) % 3]); },
    compter() {
      aller('effort');
      const e = o.m().effort;
      o.faire((m) => ({ ...m, comptes: uniq([...m.comptes, e]) }));
      const n = M.pouls15(e);
      o.dire(`Pouls pris au poignet : ${n} battements en 15 secondes. En une minute, multiplie par 4 : environ ${n * 4}.`, 'succes');
    },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurCirculation,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      coeur: () => [
        ['partie', 'Nommer une partie', Hand, a.partieSuivante],
        ['phase', 'Figer le temps suivant', Snowflake, a.phaseSuivante],
        ['battre', 'Laisser battre', HeartPulse, () => a.phase('libre'), m.phase === 'libre'],
        ['fuite', m.fuite ? 'Réparer la valvule' : 'Abîmer une valvule', Wrench, a.fuite, m.fuite],
      ],
      circuit: () => [['avancer', 'Avancer la goutte', ArrowRight, a.avancer], ...Object.entries(M.NOM_CIBLE).map(([id, n]) => [`vers-${id}`, `Vers ${n}`, Droplet, () => a.versOrgane(id), m.organe === id])],
      echanges: () => [['tissu', 'Changer d’organe', RefreshCw, a.tissuSuivant]],
      effort: () => [['effort', 'Changer d’effort', PersonStanding, a.effortSuivant], ['compter', 'Prendre le pouls', Activity, a.compter]],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      coeur: () => [cap(M.PHASES[m.phase].nom), m.partie ? M.PARTIES[m.partie].nom : 'touche une partie du cœur'],
      circuit: () => [`Goutte : ${r.station === 'organe' ? M.NOM_CIBLE[m.organe] : r.station}`, `sang ${r.riche ? 'riche' : 'pauvre'} en dioxygène`],
      echanges: () => [cap(M.TISSUS[m.tissu].nom), 'teneurs pour 100 mL de sang'],
      effort: () => [`${cap(M.EFFORTS[m.effort].nom)} : ${r.bpm} battements par minute`, `débit du cœur : ${fr(r.debit / 1000, 1)} L par minute`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['volume', HeartPulse, 'Par battement', 'sang envoyé dans l’aorte', `${fr(r.volume, 0)} mL`],
    ['trajet', Waypoints, 'Goutte de sang', 'étapes franchies', `${m.franchies}`],
    ['debit', Activity, 'Débit du cœur', `${r.bpm} battements par minute`, `${fr(r.debit / 1000, 1)} L/min`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'coeur' && <Puces attribut="phase" options={ORDRE.map((p) => [p, cap(M.PHASES[p].nom)])} valeur={m.phase} onChange={a.phase} />}
      {m.poste === 'circuit' && <Puces attribut="organe" options={Object.entries(M.NOM_CIBLE).map(([p, n]) => [p, cap(n)])} valeur={m.organe} onChange={a.versOrgane} />}
      {m.poste === 'echanges' && <Puces attribut="tissu" options={Object.entries(M.TISSUS).map(([p, x]) => [p, cap(x.nom)])} valeur={m.tissu} onChange={a.tissu} />}
      {m.poste === 'effort' && <Puces attribut="effort" options={Object.entries(M.EFFORTS).map(([p, x]) => [p, cap(x.nom)])} valeur={m.effort} onChange={a.effort} />}
    </>
  ),
  objet: (m) => ({ coeur: 'coeur-ouvert', circuit: 'goutte-sang', echanges: 'capillaire-ouvert', effort: 'tapis-course' })[m.poste],
  schemaTitre: 'La double circulation',
  schema: () => (
    <>
      <svg viewBox="0 0 250 132" className="gf-schema" role="img" aria-label="Petite circulation vers les poumons, grande circulation vers les organes">
        <rect x="82" y="4" width="86" height="22" rx="8" fill="#f3c3b9" /><text x="125" y="19" fontSize="11" fontWeight="800" textAnchor="middle" fill="#7a1f1c">poumons</text>
        <rect x="82" y="106" width="86" height="22" rx="8" fill="#f0c9a8" /><text x="125" y="121" fontSize="11" fontWeight="800" textAnchor="middle" fill="#6b4a1f">organes</text>
        <rect x="80" y="46" width="42" height="40" rx="8" fill="#8fa3e6" /><rect x="128" y="46" width="42" height="40" rx="8" fill="#f08c80" />
        <text x="101" y="63" fontSize="9.500" textAnchor="middle" fill="#10204a" fontWeight="700">cœur</text><text x="101" y="75" fontSize="9.500" textAnchor="middle" fill="#10204a" fontWeight="700">droit</text>
        <text x="149" y="63" fontSize="9.500" textAnchor="middle" fill="#4a1010" fontWeight="700">cœur</text><text x="149" y="75" fontSize="9.500" textAnchor="middle" fill="#4a1010" fontWeight="700">gauche</text>
        <g fill="none" strokeWidth="4"><path d="M80 54H58V15H80" stroke="#4a5fae" /><path d="M168 15H192V54H172" stroke="#d62a24" /><path d="M170 78H206V117H170" stroke="#d62a24" /><path d="M82 117H44V78H78" stroke="#4a5fae" /></g>
        <text x="6" y="32" fontSize="9.500" fill="#334155">petite</text><text x="6" y="44" fontSize="9.500" fill="#334155">circulation</text>
        <text x="210" y="96" fontSize="9.500" fill="#334155">grande</text><text x="210" y="108" fontSize="9.500" fill="#334155">circul.</text>
      </svg>
      <p className="gd-note">Débit du cœur = battements par minute × volume d’un battement.</p>
    </>
  ),
  libre: 'Mode libre : fais battre le cœur, guide la goutte, change d’organe et d’effort.',
});
