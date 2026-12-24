'use client';
// Kit « contamination par les micro-organismes » (SVT 4e, L10).
import dynamic from 'next/dynamic';
import { ArrowRight, Bug, Clock, DoorOpen, Droplet, FastForward, FlaskConical, Pause, Play, RotateCcw, ScanSearch, Shield, ShieldOff, Table, Thermometer, Users } from 'lucide-react';
import { moteurMicrobes } from '@/lab-engine/models/microbes/moteur';
import * as M from '@/lab-engine/models/microbes/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../microbes/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../microbes/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['observer', 'Reconnaître', ScanSearch], ['entrer', 'Entrer dans le corps', DoorOpen], ['culture', 'Se multiplier', Clock], ['plaie', 'Une plaie infectée', Bug], ['proteger', 'Se protéger', Shield]];
const OU = { 'loupe-microbes': 'observer', 'mannequin-entrees': 'entrer', 'panneau-ist': 'entrer', 'boite-culture': 'culture', 'etuve-culture': 'culture', 'courbe-culture': 'culture', 'coupe-plaie': 'plaie', 'flacon-antiseptique': 'plaie', 'courbe-plaie': 'plaie', 'bacs-protection': 'proteger' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const finCulture = () => { const { temperature: T } = o.m(); const n = fr(o.r().bacteries, 0); o.dire(T >= 60 ? 'Après 10 h à 70 °C : aucune bactérie vivante. La chaleur les a tuées.' : T < 8 ? 'Après 10 h à 4 °C : toujours 10 bactéries. Le froid arrête la multiplication, mais ne les tue pas.' : `Après 10 h à ${T} °C : ${n} bactéries.`, 'succes'); };
  const finPlaie = () => { const i = o.r().issue; o.dire({ guerison: 'Après 24 h, la plaie est propre.', septicemie: 'Septicémie : les microbes circulent dans tout le corps. C’est une urgence.', toxemie: 'Toxémie : le microbe reste dans la plaie, mais sa toxine circule dans le sang. C’est le tétanos.', encours: 'Après 24 h, l’infection dure encore.' }[i], i === 'guerison' ? 'succes' : 'attention'); };
  const regler = (p, texte) => { aller('plaie'); o.faire((m) => ({ ...m, ...p, soin: 'soin' in p ? p.soin : null, temps: 0, marche: false })); o.dire(texte); };
  const situer = (cle, v) => {
    aller('entrer');
    o.voir('mannequin-entrees');
    const s = M.SITUATIONS[o.m().situation];
    o.faire((m) => ({ ...m, ist: false, [cle]: { ...m[cle], [s.id]: v } }));
    const [x, y] = [o.m().voies[s.id], o.m().modes[s.id]];
    if (cle === 'voies' && v !== s.voie) return o.dire('Regarde mieux : quel endroit du corps le microbe touche-t-il en premier ?', 'attention');
    if (cle === 'modes' && v !== s.mode) return o.dire(s.mode === 'directe' ? 'Le microbe passe d’une personne à l’autre sans rien entre elles.' : `Il y a un intermédiaire : ${s.intermediaire}.`, 'attention');
    return o.dire(x === s.voie && y === s.mode ? `Juste : ${M.VOIES[s.voie]}, ${M.MODES[s.mode]}. Maladie possible : ${s.maladie}.` : 'Juste. Et l’autre question ?', 'succes');
  };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ observer: 'Choisis un prélèvement et classe le microbe : bactérie, virus, protozoaire ou champignon.', entrer: 'Pour chaque situation, dis par où entre le microbe et s’il y a un intermédiaire.', culture: 'Dix bactéries sont posées dans la boîte. Choisis la température et lance 10 heures.', plaie: 'Lance 24 heures sans soin, puis recommence avec l’antiseptique.', proteger: 'Range chaque objet dans le bon bac.' }[p]);
    },
    microbe(id) { aller('observer'); o.voir('loupe-microbes'); o.faire((m) => ({ ...m, microbe: id })); const x = M.microbe(id); o.dire(`${cap(x.lieu)} : tu vois ${x.indice}.`); },
    classer(g) {
      aller('observer');
      const x = M.microbe(o.m().microbe);
      o.voir('loupe-microbes');
      o.faire((m) => ({ ...m, groupes: { ...m.groupes, [x.id]: g } }));
      const ok = g === x.groupe;
      o.dire(ok ? `Juste, ${x.nom} : ${x.note}.` : `Non. Indice : ${x.indice}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    suivant() { const i = M.MICROBES.findIndex((x) => x.id === o.m().microbe); a.microbe(M.MICROBES[(i + 1) % M.MICROBES.length].id); },
    situation(i) { aller('entrer'); o.faire((m) => ({ ...m, situation: i, ist: false })); o.dire(M.SITUATIONS[i].texte); },
    situationSuivante() { a.situation((o.m().situation + 1) % M.SITUATIONS.length); },
    voie: (v) => situer('voies', v),
    mode: (v) => situer('modes', v),
    tableauIst() { aller('entrer'); o.voir('panneau-ist'); o.faire((m) => ({ ...m, ist: !m.ist })); if (o.m().ist) o.dire('Une IST peut rester sans signe : seul un test permet de savoir. Le préservatif protège.'); },
    temperature(T) { aller('culture'); o.voir('etuve-culture'); o.faire((m) => ({ ...m, temperature: T, heure: 0, marche: false })); o.dire(`Étuve à ${T} °C, dix bactéries dans la boîte.`); },
    lancerCulture() { aller('culture'); o.voir('boite-culture'); o.voir('courbe-culture'); if (o.m().heure >= M.HEURES_CULTURE) o.faire((m) => ({ ...m, heure: 0 })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    avancer(h = 1) { aller('culture'); o.voir('boite-culture'); o.voir('courbe-culture'); if (o.m().heure >= M.HEURES_CULTURE) return finCulture(); o.faire((m) => ({ ...M.passer({ ...m, heure: Math.min(M.HEURES_CULTURE, Math.floor(m.heure + 1e-6) + h), marche: false }, 0), marche: false })); return o.m().heure >= M.HEURES_CULTURE ? finCulture() : o.dire(`${fr(o.m().heure, 0)} h : ${fr(o.r().bacteries, 0)} bactéries.`); },
    germe(g) { regler({ germe: g }, g === 'tetanos' ? 'Un clou plein de terre a déposé le bacille du tétanos.' : 'Un objet sale a déposé des staphylocoques.'); },
    defenses() { regler({ defenses: !o.m().defenses }, o.m().defenses ? 'Personne aux défenses affaiblies : peu de globules blancs arrivent.' : 'Personne en bonne santé : les globules blancs répondent.'); },
    soigner() {
      aller('plaie');
      o.voir('flacon-antiseptique');
      if (o.m().soin !== null) return o.dire('L’antiseptique est déjà mis. Recommence pour comparer.');
      if (o.m().temps >= M.HEURES_PLAIE) return o.dire('Les 24 heures sont passées. Recommence pour soigner plus tôt.', 'attention');
      const t = Math.ceil(o.m().temps);
      o.faire((m) => ({ ...m, soin: t }));
      return o.dire(`Plaie lavée et antiseptique mis à ${t} h : la plupart des microbes sont tués.${o.m().germe === 'tetanos' ? ' Contre le tétanos, il faut aussi le vaccin.' : ''}`, 'succes');
    },
    lancerPlaie() { aller('plaie'); o.voir('coupe-plaie'); o.voir('courbe-plaie'); if (o.m().temps >= M.HEURES_PLAIE) o.faire((m) => ({ ...m, temps: 0, soin: null })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    finPlaie() { aller('plaie'); o.voir('coupe-plaie'); o.voir('courbe-plaie'); o.faire((m) => ({ ...M.passer({ ...m, temps: M.HEURES_PLAIE, marche: true }, 0), marche: false })); finPlaie(); },
    recommencer() { regler({}, 'Nouvelle plaie : un million de microbes, aucun soin.'); },
    objetProtection(id) { aller('proteger'); o.faire((m) => ({ ...m, objet: id })); o.dire(`${cap(M.OBJETS.find((x) => x.id === id).nom)} : dans quel bac ?`); },
    ranger(b) {
      aller('proteger');
      o.voir('bacs-protection');
      const x = M.OBJETS.find((q) => q.id === o.m().objet);
      const ok = b === x.bac;
      o.faire((m) => { const bacs = { ...m.bacs, [x.id]: b }; const reste = M.OBJETS.find((q) => bacs[q.id] !== q.bac && q.id !== x.id); return { ...m, bacs, objet: ok && reste ? reste.id : m.objet }; });
      o.dire(`${cap(x.nom)} : ${ok ? '' : 'mauvais bac, '}${x.note}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    passer(dt) { if (!o.m().marche) return; const p = o.m().poste; o.faire((m) => M.passer(m, dt)); if (o.m().marche) return; if (p === 'culture') finCulture(); if (p === 'plaie') finPlaie(); },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
const sit = (m) => M.SITUATIONS[m.situation];
export default fabriquerKit({
  moteur: moteurMicrobes,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      observer: () => [...Object.entries(M.GROUPES).map(([g, n]) => [`groupe-${g}`, cap(n.replace(' microscopique', '')), null, () => a.classer(g), m.groupes[m.microbe] === g]), ['suivant', 'Autre prélèvement', ArrowRight, a.suivant]],
      entrer: () => [...[['peau', 'Peau'], ['respiratoire', 'Nez et poumons'], ['digestive', 'Bouche'], ['genitale', 'Muqueuses génitales']].map(([v, n]) => [`voie-${v}`, n, null, () => a.voie(v), m.voies[sit(m).id] === v]), ['mode-directe', 'Direct', Users, () => a.mode('directe'), m.modes[sit(m).id] === 'directe'], ['mode-indirecte', 'Avec intermédiaire', Bug, () => a.mode('indirecte'), m.modes[sit(m).id] === 'indirecte'], ['suivante', 'Situation suivante', ArrowRight, a.situationSuivante], ['ist', 'Tableau des IST', Table, a.tableauIst, m.ist]],
      culture: () => [['lancer-culture', m.marche ? 'Arrêter' : 'Lancer 10 heures', m.marche ? Pause : Play, a.lancerCulture, m.marche], ['une-heure', 'Une heure', Clock, () => a.avancer(1)], ['dix-heures', 'Aller à 10 h', FastForward, () => a.avancer(10)]],
      plaie: () => [['germe-staphylocoque', 'Staphylocoque', null, () => a.germe('staphylocoque'), m.germe === 'staphylocoque'], ['germe-tetanos', 'Tétanos', null, () => a.germe('tetanos'), m.germe === 'tetanos'], ['defenses', 'Défenses affaiblies', ShieldOff, a.defenses, !m.defenses], ['soigner', 'Antiseptique', Droplet, a.soigner, m.soin !== null], ['lancer-plaie', m.marche ? 'Arrêter' : 'Lancer 24 heures', m.marche ? Pause : Play, a.lancerPlaie, m.marche], ['fin-plaie', 'Aller à 24 h', FastForward, a.finPlaie], ['recommencer', 'Nouvelle plaie', RotateCcw, a.recommencer]],
      proteger: () => Object.entries(M.PROTECTIONS).map(([b, n]) => [`bac-${b}`, cap(n.split(' : ')[0]), null, () => a.ranger(b), m.bacs[m.objet] === b]),
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      observer: () => [`Prélèvement : ${M.microbe(m.microbe).lieu}`, `${r.reconnus} sur ${M.MICROBES.length} bien classés`],
      entrer: () => [m.ist ? 'Tableau des IST' : sit(m).texte, `${r.situations} sur ${M.SITUATIONS.length} situations comprises`],
      culture: () => [`${m.temperature} °C, ${fr(m.heure, 1)} h`, `${fr(r.bacteries, 0)} bactérie${r.bacteries > 1 ? 's' : ''}`],
      plaie: () => [`${fr(m.temps, 1)} h après la blessure`, `${fr(r.microbesPlaie, 1)} millions de microbes ; ${M.ISSUES[r.issue]}`],
      proteger: () => [`Objet : ${M.OBJETS.find((x) => x.id === m.objet).nom}`, `${r.proteges} sur ${M.OBJETS.length} bien rangés`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['microbes', Bug, 'Microbes', 'bien classés', `${r.reconnus} sur ${M.MICROBES.length}`],
    ['culture', Thermometer, 'Culture', `à ${m.temperature} °C, ${fr(m.heure, 0)} h`, fr(r.bacteries, 0)],
    ['plaie', FlaskConical, 'Plaie', M.ISSUES[r.issue].split(' : ')[0], `${fr(r.microbesPlaie, 1)} millions`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'observer' && <Puces attribut="microbe" options={M.MICROBES.map((x) => [x.id, cap(x.lieu)])} valeur={m.microbe} onChange={a.microbe} />}
      {m.poste === 'entrer' && <Puces attribut="situation" options={M.SITUATIONS.map((x, i) => [`${i}`, `Situation ${i + 1}`])} valeur={`${m.situation}`} onChange={(i) => a.situation(Number(i))} />}
      {m.poste === 'culture' && <Puces attribut="temperature" options={M.TEMPERATURES.map((T) => [`${T}`, `${T} °C`])} valeur={`${m.temperature}`} onChange={(T) => a.temperature(Number(T))} />}
      {m.poste === 'proteger' && <Puces attribut="objet" options={M.OBJETS.map((x) => [x.id, cap(x.nom)])} valeur={m.objet} onChange={a.objetProtection} />}
    </>
  ),
  objet: (m) => ({ observer: 'loupe-microbes', entrer: m.ist ? 'panneau-ist' : 'mannequin-entrees', culture: 'boite-culture', plaie: 'coupe-plaie', proteger: 'bacs-protection' })[m.poste],
  schemaTitre: 'De la contamination à l’infection',
  schema: () => (
    <>
      <svg viewBox="0 0 250 78" className="gf-schema" role="img" aria-label="Contamination, multiplication, passage dans le sang">
        <path d="M4 22H36L42 34L48 22H78V54H4Z" fill="#e8a595" stroke="#8a5a3d" strokeWidth="2" /><circle cx="42" cy="16" r="4" fill="#e0a51f" />
        <path d="M90 22H120L128 36L136 22H164V54H90Z" fill="#e08672" stroke="#8a5a3d" strokeWidth="2" />{[[122, 38], [128, 44], [134, 39], [126, 32], [138, 46], [118, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.500" fill="#e0a51f" />)}
        <path d="M176 28H246V48H176Z" fill="#d8503f" stroke="#8b2f38" strokeWidth="2" />{[186, 204, 222, 238].map((x, i) => <circle key={x} cx={x} cy={34 + (i % 2) * 8} r="3.500" fill="#ffd166" />)}
        {[[41, 'contamination'], [127, 'multiplication'], [211, 'dans le sang']].map(([x, t]) => <text key={t} x={x} y="70" fontSize="10" textAnchor="middle" fill="#334155" fontWeight="700">{t}</text>)}
      </svg>
      <p className="gd-note">Si le microbe passe dans le sang : septicémie. Si seule sa toxine y passe : toxémie.</p>
    </>
  ),
  libre: 'Mode libre : classe les microbes, change la température, soigne la plaie plus ou moins tôt.',
});
