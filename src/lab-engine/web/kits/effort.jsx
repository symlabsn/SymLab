'use client';
// Kit « L'énergie pendant l'effort » : épreuve d'effort, sang du muscle, oxydation dans une fibre, chaleur des graines (SVT 3e, L4).
import dynamic from 'next/dynamic';
import { Activity, ArrowDownToLine, ArrowUpFromLine, Check, Clock, Droplet, Eraser, Flame, FlaskConical, Gauge, Heart, Hexagon, Minus, Mountain, Pause, Pencil, Play, Plus, RotateCcw, Thermometer, Wind, Zap } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/effort/modele';
import { moteurEffort } from '@/lab-engine/models/effort/moteur';
import Vue2D from '../effort/Vue2D';
import { useTic } from '../paillasse/horloge';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../effort/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['effort', 'L’épreuve d’effort'], ['muscle', 'Le sang du muscle'], ['fibre', 'Dans la fibre'], ['graines', 'La chaleur des graines']];
const OBJET = { effort: 'tapis-roulant', muscle: 'bras-muscle', fibre: 'fibre-musculaire', graines: 'flacons-isolants' };
const maj = (t) => t[0].toUpperCase() + t.slice(1);

function gestes(o) {
  const faire = (f, quoi) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    return !apres.refus;
  };
  return {
    poste: (p) => o.faire((m) => M.changerPoste(m, p)),
    voir: (quoi) => o.voir(quoi),
    vitesse: (v) => faire((m) => M.regler(m, v), 'tapis-roulant'),
    accelerer: () => faire(M.accelerer, 'tapis-roulant'),
    ralentir: () => faire(M.ralentir, 'tapis-roulant'),
    altitude: (a) => faire((m) => M.monter(m, a), 'masque-mesure'),
    noter: () => faire(M.noter, 'ecran-effort'),
    effacer: () => faire(M.effacer, 'ecran-effort'),
    activite: (a) => faire((m) => M.bouger(m, a), 'bras-muscle'),
    prelever: (v) => { const ok = faire((m) => M.prelever(m, v), 'seringues-sang'); if (ok) o.voir('analyseur-sang'); return ok; },
    glucose: () => faire(M.apporterGlucose, 'fibre-musculaire'),
    dioxygene: () => faire((m) => M.apporterO2(m), 'fibre-musculaire'),
    oxyder: () => faire(M.oxyder, 'fibre-musculaire'),
    vider: () => faire(M.vider, 'fibre-musculaire'),
    remplir: (f, c) => faire((m) => M.remplir(m, f, c), 'flacons-isolants'),
    attendre: () => faire(M.attendre, 'flacons-isolants'),
    heure: (h) => faire((m) => M.placerHeure(m, h), 'flacons-isolants'),
    testerAir: () => faire(M.testerAir, 'eau-chaux-graines'),
    nouveaux: () => faire(M.nouveauxFlacons, 'flacons-isolants'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurEffort,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'effort') return [['moins', 'Ralentir de 2 km/h', Minus, a.ralentir], ['plus', 'Accélérer de 2 km/h', Plus, a.accelerer], '|', ['noter', 'Noter cette vitesse', Pencil, a.noter], ['effacer', 'Effacer les relevés', Eraser, a.effacer], '|', ...M.LISTE_ALTITUDES.map((x) => [`alt-${x}`, x ? `Altitude ${M.ALTITUDES[x].nom}` : 'Niveau de la mer', Mountain, () => a.altitude(x), m.alt === x])];
    if (m.poste === 'muscle') return [...M.LISTE_ACTIVITES.map((x) => [`act-${x}`, maj(M.ACTIVITES[x].nom), { repos: Pause, leger: Activity, intense: Zap }[x], () => a.activite(x), m.activite === x]), '|', ['prelever-artere', 'Prélever dans l’artère', ArrowDownToLine, () => a.prelever('artere')], ['prelever-veine', 'Prélever dans la veine', ArrowUpFromLine, () => a.prelever('veine')]];
    if (m.poste === 'fibre') return [['glucose', 'Apporter 1 glucose', Hexagon, a.glucose], ['dioxygene', 'Apporter 3 dioxygènes', Wind, a.dioxygene], '|', ['oxyder', 'Lancer l’oxydation', Flame, a.oxyder, m.marche], '|', ['vider', 'Vider la fibre', RotateCcw, a.vider]];
    return [['attendre', m.marche ? 'Pause' : 'Laisser passer le temps', m.marche ? Pause : Play, a.attendre, m.marche], ['chaux', 'Tester l’air à l’eau de chaux', FlaskConical, a.testerAir, m.chaux], '|', ['nouveaux', 'Nouveaux flacons', RotateCcw, a.nouveaux]];
  },
  frise: ({ m, r }) => [{ effort: 'Que change l’effort ?', muscle: 'Que prend le muscle dans le sang ?', fibre: 'D’où vient l’énergie ?', graines: 'Les graines vivantes chauffent-elles ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'effort')
      return [
        ['O2', Wind, 'Dioxygène consommé', `${fr(r.ventilation, 0)} L d’air respirés par minute`, `${fr(r.O2, 2)} L/min`],
        ['coeur', Heart, 'Cœur', `maximum ${M.COEUR_MAX} battements/min`, `${r.coeur} /min`],
        ['energie', Zap, 'Énergie libérée', `mouvement ${r.mouvement} kJ, chaleur ${r.chaleur} kJ`, `${r.energie} kJ/min`],
        ['releves', Pencil, 'Relevés', M.ALTITUDES[m.alt].nom, `${m.releves.length}`],
      ];
    if (m.poste === 'muscle')
      return [
        ['debit', Droplet, 'Sang reçu', M.ACTIVITES[m.activite].nom, `${r.debit} mL/min`],
        ['O2', Wind, 'Dioxygène pris', 'artère moins veine', r.complet ? `${fr(r.echanges.O2, 1)} mL/min` : 'à mesurer'],
        ['glucose', Hexagon, 'Glucose pris', 'artère moins veine', r.complet ? `${fr(r.echanges.glucose, 1)} mg/min` : 'à mesurer'],
        ['CO2', ArrowUpFromLine, 'Dioxyde de carbone', 'veine moins artère', r.complet ? `${fr(r.echanges.CO2, 1)} mL/min` : 'à mesurer'],
      ];
    if (m.poste === 'fibre')
      return [
        ['glucose', Hexagon, 'Glucose', 'dans la fibre', `${m.g}`],
        ['O2', Wind, 'Dioxygène', `six pour un glucose`, `${m.o}`],
        ['energie', Zap, 'Énergie libérée', `mouvement ${fr(r.mouvementF, 0)} kJ, chaleur ${fr(r.chaleurF, 0)} kJ`, `${fr(r.kJ, 0)} kJ`],
        ['dechets', ArrowUpFromLine, 'Rejetés', 'dioxyde de carbone et eau', `${r.CO2f} et ${r.eau}`],
      ];
    return [
      ['TA', Thermometer, 'Flacon A', m.A ? M.CONTENUS[m.A].nom : 'vide', `${fr(r.TA, 1)} °C`],
      ['TB', Thermometer, 'Flacon B', m.B ? M.CONTENUS[m.B].nom : 'vide', `${fr(r.TB, 1)} °C`],
      ['temps', Clock, 'Temps', 'sur 48 heures', `${fr(m.h, 0)} h`],
      ['chaux', m.chaux ? Check : Gauge, 'Eau de chaux', 'blanche si dioxyde de carbone', m.chaux ? (r.trouble.A || r.trouble.B ? 'blanche' : 'limpide') : 'à tester'],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'effort' && (
        <>
          <Curseur id="vitesse" nom="Vitesse du tapis" valeur={m.v} texte={m.v ? `${m.v} km/h` : 'repos'} min={0} max={M.VITESSE_MAX} pas={1} onChange={a.vitesse} />
          <Choix id="altitude" nom="Altitude" valeur={`${m.alt}`} options={M.LISTE_ALTITUDES.map((x) => [`${x}`, M.ALTITUDES[x].nom])} onChange={(v) => a.altitude(+v)} />
        </>
      )}
      {m.poste === 'muscle' && <Choix id="activite" nom="Muscle" valeur={m.activite} options={M.LISTE_ACTIVITES.map((x) => [x, M.ACTIVITES[x].nom])} onChange={a.activite} />}
      {m.poste === 'graines' && (
        <>
          {['A', 'B'].map((k) => <Choix key={k} id={`flacon-${k}`} nom={`Flacon ${k}`} valeur={m[k] ?? ''} options={[['', 'choisis…'], ...M.LISTE_CONTENUS.map((c) => [c, M.CONTENUS[c].nom])]} onChange={(c) => c && a.remplir(k, c)} />)}
          <Curseur id="heure" nom="Temps" valeur={m.h} texte={`${fr(m.h, 0)} h`} min={0} max={M.DUREE_GRAINES} pas={1} onChange={a.heure} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'L’oxydation du glucose',
  schema: () => (
    <>
      <svg viewBox="0 0 220 112" className="gf-schema" role="img" aria-label="Glucose et dioxygène entrent dans la cellule. L’oxydation produit du dioxyde de carbone, de l’eau et de l’énergie : mouvement et chaleur.">
        <rect x="66" y="16" width="88" height="60" rx="14" fill="#fbe3dd" stroke="#b5352e" strokeWidth="2" /><text x="110" y="42" fontSize="10" fontWeight="800" fill="#7c1f1b" textAnchor="middle">cellule</text><text x="110" y="57" fontSize="8.6" fontWeight="700" fill="#7c1f1b" textAnchor="middle">oxydation</text>
        {[['glucose', 32, '#9a6b00'], ['dioxygène', 60, '#c2341d']].map(([t, y, c]) => <g key={t}><text x="4" y={y} fontSize="8.6" fontWeight="800" fill={c}>{t}</text><path d={`M48 ${y - 3}h14m-4 -4l5 4l-5 4`} fill="none" stroke={c} strokeWidth="1.8" /></g>)}
        {[['dioxyde de', 27, '#3c4653'], ['carbone', 36, '#3c4653'], ['eau', 62, '#1b7fa6']].map(([t, y, c]) => <text key={t} x="176" y={y} fontSize="8.4" fontWeight="800" fill={c}>{t}</text>)}{[[32, '#3c4653'], [59, '#1b7fa6']].map(([y, c]) => <path key={y} d={`M157 ${y}h14m-4 -4l5 4l-5 4`} fill="none" stroke={c} strokeWidth="1.8" />)}
        <path d="M110 78v10m-4 -4l4 5l4 -5" fill="none" stroke="#e2621b" strokeWidth="2" /><text x="110" y="103" fontSize="9.4" fontWeight="800" fill="#c2450c" textAnchor="middle">énergie : mouvement et chaleur</text>
      </svg>
      <p className="gd-note">Une molécule de glucose a besoin de six molécules de dioxygène.</p>
    </>
  ),
  libre: 'Mode libre : à quelle vitesse le coureur libère-t-il deux fois plus d’énergie qu’en marchant à 5 km/h ?',
});
