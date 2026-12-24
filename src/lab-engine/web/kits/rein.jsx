'use client';
// Kit « Le rein, station d'épuration » : appareil urinaire, néphron, analyses, équilibre de l'eau (SVT 3e, L6).
import dynamic from 'next/dynamic';
import { Activity, Check, Clock, Droplet, Droplets, FlaskConical, GlassWater, ListOrdered, Pause, Play, Stethoscope, Syringe, TestTube, Users } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/rein/modele';
import { direV, moteurRein } from '@/lab-engine/models/rein/moteur';
import { useTic } from '../paillasse/horloge';
import Vue2D from '../rein/Vue2D';
import { COULEUR } from '../rein/noms';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../rein/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['appareil', 'Le trajet de l’urine'], ['nephron', 'Dans un néphron'], ['analyse', 'Plasma et urine'], ['equilibre', 'L’équilibre de l’eau']];
const OBJET = { appareil: 'torse-urinaire', nephron: 'nephron-geant', analyse: 'tubes-analyse', equilibre: 'colonnes-eau' };
const liste = (o) => Object.entries(o).map(([k, x]) => [k, x.nom]);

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
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    montrer: (id) => faire((m) => M.montrer(m, id), ['cortex', 'pyramides', 'bassinet'].includes(id) ? 'rein-ouvert' : 'torse-urinaire'),
    injecter: () => faire(M.injecter, 'traceur-urinaire'),
    minute: (t) => faire((m) => M.placerMinute(m, t), 'traceur-urinaire'),
    bloquer: () => faire(M.bloquer, 'torse-urinaire'),
    ajouter: (x) => faire((m) => M.ajouter(m, x), 'torse-urinaire'),
    verifier: () => faire(M.verifierTrajet, 'torse-urinaire'),
    profil: (p) => faire((m) => M.choisirProfil(m, p), 'nephron-geant'),
    sonder: (s) => faire((m) => M.avancerSonde(m, s), 'sonde-nephron'),
    voyager: () => faire(M.suivreSonde, 'nephron-geant'),
    patient: (p) => faire((m) => M.choisirPatient(m, p), 'tubes-analyse'),
    tremper: () => faire(M.tremper, 'bandelettes-urine'),
    doser: () => faire(M.doser, 'tubes-analyse'),
    proposer: (x) => faire((m) => M.proposer(m, x), 'tubes-analyse'),
    conclure: () => faire(M.conclure, 'tubes-analyse'),
    eau: (p) => faire((m) => M.reglerEau(m, p), 'colonnes-eau'),
    reins: (x) => faire((m) => M.changerReins(m, x), 'rein-artificiel'),
    jour: (j) => faire((m) => M.placerJour(m, j), 'rein-artificiel'),
    jours: () => faire(M.passerJours, 'rein-artificiel'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurRein,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'appareil') return [['injecter', m.marche ? 'Pause' : m.t >= 0 && m.t < M.ETAPES_TRACEUR.fin ? 'Continuer' : 'Injecter le traceur', m.marche ? Pause : m.t >= 0 && m.t < M.ETAPES_TRACEUR.fin ? Play : Syringe, a.injecter, m.marche], ['bloquer', m.calcul ? 'Enlever le calcul' : 'Boucher l’uretère gauche', Droplet, a.bloquer, m.calcul], '|', ['verifier', 'Vérifier le trajet', Check, a.verifier, m.trajetVu]];
    if (m.poste === 'nephron') return [['voyager', m.marche ? 'Pause' : 'Voyager dans le tube', m.marche ? Pause : Play, a.voyager, m.marche], '|', ['capsule', 'Capsule', FlaskConical, () => a.sonder(0), m.s === 0], ['milieu', 'Milieu', FlaskConical, () => a.sonder(0.5), m.s === 0.5], ['sortie', 'Sortie', FlaskConical, () => a.sonder(1), m.s === 1]];
    if (m.poste === 'analyse') return [['tremper', 'Tremper la bandelette', TestTube, a.tremper, m.bandelettes.includes(m.patient)], ['doser', 'Lancer les dosages', Activity, a.doser, m.dosages.includes(m.patient)], '|', ['conclure', 'Donner ma conclusion', Stethoscope, a.conclure, M.avisJuste(m, m.patient)]];
    return [['jours', m.marche ? 'Pause' : 'Laisser passer 7 jours', m.marche ? Pause : Play, a.jours, m.marche]];
  },
  frise: ({ m, r }) => [{ appareil: 'Où l’urine est-elle fabriquée, et par où passe-t-elle ?', nephron: 'Comment 180 L de liquide filtré deviennent-ils 1,5 L d’urine ?', analyse: 'Que révèle la comparaison du plasma et de l’urine ?', equilibre: 'Comment l’eau du corps reste-t-elle stable ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'appareil')
      return [
        ['temps', Clock, 'Temps', m.t < 0 ? 'traceur non injecté' : 'après l’injection', m.t < 0 ? '—' : `${fr(m.t, 0)} min`],
        ['sang', Droplets, 'Traceur dans le sang', '100 % juste après l’injection', `${fr(r.x.sang * 100, 0)} %`],
        ['vessie', GlassWater, 'Vessie', m.calcul ? 'uretère gauche bouché' : 'les deux uretères ouverts', `${fr(r.x.vessie * 100, 0)} %`],
        ['trajet', ListOrdered, 'Trajet de l’urine', m.trajetVu ? (r.juste ? 'dans le bon ordre' : 'à corriger') : 'touche les étiquettes', `${m.trajet.length} / 4`],
      ];
    if (m.poste === 'nephron') {
      const c = r.tube;
      return [
        ['volume', Droplets, 'Eau dans le tube', `par jour, dans ${r.lieu}`, direV(c.V)],
        ['glucose', TestTube, 'Glucose', `plasma : ${fr(M.PROFILS[m.profil].glucose, 1)} g/L`, `${fr(c.cGlucose, 1)} g/L`],
        ['uree', TestTube, 'Urée', 'plasma : 0,3 g/L', `${fr(c.cUree, 1)} g/L`],
        ['sels', TestTube, 'Sels', 'plasma : 7 g/L', `${fr(c.cSels, 1)} g/L`],
      ];
    }
    if (m.poste === 'analyse') {
      const p = M.PATIENTS[m.patient]; const f = m.dosages.includes(m.patient); const v = (i, d = 1) => (f ? `${fr(p.plasma[i], d)} / ${fr(p.urine[i], p.urine[i] >= 10 || !p.urine[i] ? 0 : 1)}` : '— / —');
      return [
        ['glucose', TestTube, 'Glucose', 'plasma / urine, en g/L', v(0)],
        ['proteines', TestTube, 'Protéines', 'plasma / urine, en g/L', v(1, 0)],
        ['uree', TestTube, 'Urée', 'plasma / urine, en g/L', v(2)],
        ['patients', Users, 'Conclusions justes', `${m.rates} erreur${m.rates > 1 ? 's' : ''}`, `${r.justes.length} / 5`],
      ];
    }
    return [
      ['urine', Droplet, 'Urine', m.reins === 'sains' ? (r.teinte < 0.2 ? 'claire' : r.teinte < 0.55 ? 'jaune' : 'foncée') : 'aucune', `${fr(r.b.urine, 1)} L/jour`],
      ['corps', GlassWater, 'Eau du corps', 'adulte de 70 kg', `${fr(r.b.eau, 1)} L`],
      ['uree', Activity, 'Urée du sang', 'normal : 0,15 à 0,45 g/L', `${fr(r.b.uree, 1)} g/L`],
      ['jours', Clock, 'Temps', { sains: 'reins sains', panne: 'reins en panne', dialyse: 'rein artificiel' }[m.reins], `jour ${fr(m.jours, 0)}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'appareil' && (
        <>
          <Curseur id="minutes" nom="Temps" valeur={Math.max(0, m.t)} texte={m.t < 0 ? 'pas injecté' : `${fr(m.t, 0)} min`} min={0} max={M.ETAPES_TRACEUR.fin} pas={0.5} onChange={a.minute} />
          <Choix id="etape" nom="Trajet : organe suivant" valeur="" options={[['', m.trajet.length === 4 ? 'liste complète' : `étape ${m.trajet.length + 1}…`], ...['vessie', 'rein', 'uretre', 'uretere'].map((x) => [x, `${m.trajet.includes(x) ? 'retirer : ' : ''}${M.ORGANES[x].nom}`])]} onChange={(x) => x && a.ajouter(x)} />
        </>
      )}
      {m.poste === 'nephron' && (
        <>
          <Choix id="profil" nom="Personne" valeur={m.profil} options={liste(M.PROFILS)} onChange={a.profil} />
          <Curseur id="sonde" nom="Place de la sonde" valeur={m.s} texte={`${fr(m.s * 100, 0)} %`} min={0} max={1} pas={0.01} onChange={a.sonder} />
        </>
      )}
      {m.poste === 'analyse' && (
        <>
          <Choix id="patient" nom="Patient" valeur={m.patient} options={liste(M.PATIENTS)} onChange={a.patient} />
          <Choix id="avis" nom="Ma conclusion" valeur={m.propose} options={liste(M.AVIS)} onChange={a.proposer} />
        </>
      )}
      {m.poste === 'equilibre' && (
        <>
          <Choix id="reins" nom="Reins" valeur={m.reins} options={[['sains', 'en bonne santé'], ['panne', 'en panne'], ['dialyse', 'remplacés par un rein artificiel']]} onChange={a.reins} />
          <Curseur id="boisson" nom="Boisson par jour" valeur={m.boisson} texte={`${fr(m.boisson, 1)} L`} min={0.5} max={6} pas={0.5} onChange={(boisson) => a.eau({ boisson })} />
          <Curseur id="sueur" nom="Sueur par jour" valeur={m.sueur} texte={`${fr(m.sueur, 1)} L`} min={0.2} max={4} pas={0.2} onChange={(sueur) => a.eau({ sueur })} />
          <Curseur id="jour" nom="Jour" valeur={m.jours} texte={fr(m.jours, 0)} min={0} max={7} pas={0.5} onChange={a.jour} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Filtrer, puis reprendre',
  schema: () => (
    <>
      <svg viewBox="0 0 220 138" className="gf-schema" role="img" aria-label="Le sang est filtré : 180 litres par jour passent dans le tube. 178,5 litres retournent dans le sang. Il reste 1,5 litre d’urine.">
        <defs><marker id="fl-rein" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#16203a" /></marker></defs>
        <rect x="6" y="16" width="208" height="24" rx="12" fill="#f2b8b2" stroke="#c8332b" strokeWidth="1.5" /><text x="110" y="31.5" fontSize="10" fontWeight="800" textAnchor="middle" fill="#8f1d17">sang</text>
        <rect x="6" y="84" width="150" height="22" rx="11" fill="#fdf0c4" stroke="#b98a1c" strokeWidth="1.5" /><text x="80" y="98.5" fontSize="10" fontWeight="800" textAnchor="middle" fill="#6e5108">tube du néphron</text>
        <path d="M34 42V80" stroke="#16203a" strokeWidth="6" markerEnd="none" /><path d="M34 74V82" stroke="#16203a" strokeWidth="2" markerEnd="url(#fl-rein)" /><path d="M112 82V44" stroke="#1f8f45" strokeWidth="6" /><path d="M158 95H186" stroke="#b98a1c" strokeWidth="2.5" markerEnd="url(#fl-rein)" />
        <text x="42" y="58" fontSize="9" fontWeight="800" fill="#16203a">1. filtration</text><text x="42" y="70" fontSize="9" fill="#16203a">180 L</text><text x="120" y="58" fontSize="9" fontWeight="800" fill="#1f8f45">2. réabsorption</text><text x="120" y="70" fontSize="9" fill="#1f8f45">178,5 L</text><text x="203" y="92" fontSize="9" fontWeight="800" textAnchor="middle" fill="#6e5108">urine</text><text x="203" y="104" fontSize="9" textAnchor="middle" fill="#6e5108">1,5 L</text>
        {Object.entries(COULEUR).map(([k, c], i) => <g key={k}><circle cx={12 + i * 43} cy="126" r="4.5" fill={c} /><text x={19 + i * 43} y="129" fontSize="8" fontWeight="700" fill="#16203a">{{ eau: 'eau', sels: 'sels', glucose: 'glucose', uree: 'urée', proteines: 'protéines' }[k]}</text></g>)}
      </svg>
      <p className="gd-note">Volumes filtrés par les deux reins en un jour, chez un adulte.</p>
    </>
  ),
  libre: 'Mode libre : cherche combien il faut boire, selon la chaleur, pour garder une urine claire.',
});
