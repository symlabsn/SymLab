'use client';
// Kit « pression artérielle et maladies cardiovasculaires » (SVT 4e, L5).
import dynamic from 'next/dynamic';
import { Activity, ArrowDown, ArrowUp, ClipboardList, Dumbbell, Ear, EarOff, Gauge, HeartPulse, Hourglass, Pause, Play, RefreshCw, Salad, Users, Wrench, Zap } from 'lucide-react';
import { moteurTension } from '@/lab-engine/models/tension/moteur';
import * as M from '@/lab-engine/models/tension/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../tension/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../tension/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['mesure', 'Prendre la tension', Gauge], ['vaisseaux', 'Artère et veine', Activity], ['habitudes', 'Habitudes de vie', Salad], ['dossiers', 'Cinq dossiers', ClipboardList]];
const OU = { brassard: 'mesure', poire: 'mesure', manometre: 'mesure', stethoscope: 'mesure', 'loupe-artere': 'mesure', 'artere-ouverte': 'vaisseaux', 'veine-ouverte': 'vaisseaux', 'artere-coeur': 'habitudes', 'ecran-age': 'habitudes', 'patient-assis': 'dossiers', 'loupe-dossier': 'dossiers' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const uniq = (l) => [...new Set(l)];

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const neuf = { pression: 0, marche: false, gonfle: false, noteMax: null, noteMin: null };
  const verifier = () => {
    const [m, r] = [o.m(), o.r()];
    if (m.noteMax === null || m.noteMin === null) return;
    if (!r.juste) return o.dire('Mesure à refaire. La maximale se lit au premier « toum », la minimale quand le bruit disparaît.', 'attention');
    o.faire((s) => ({ ...s, reussies: uniq([...s.reussies, `${s.personne}-${s.situation}`]) }));
    o.dire(`Tension : ${fr(m.noteMax, 0)} / ${fr(m.noteMin, 0)}. ${m.situation === 'repos' ? { normale: 'C’est normal au repos.', élevée: 'Au repos, c’est trop élevé : il faut consulter.', basse: 'C’est bas.' }[r.avis] : 'Cette variation est normale : elle disparaît après quelques minutes de repos.'}`, r.avis === 'élevée' && m.situation === 'repos' ? 'attention' : 'succes');
  };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ mesure: 'Gonfle le brassard au-dessus de 16, puis laisse-le se dégonfler et écoute.', vaisseaux: 'Compare les deux parois. Puis fais travailler le muscle.', habitudes: 'Touche un objet pour changer une habitude, puis avance dans le temps.', dossiers: 'Lis la tension et les signes, regarde la loupe, puis réponds.' }[p]);
    },
    // ——— mesure
    personne(p) { aller('mesure'); o.faire((m) => ({ ...m, ...neuf, personne: p })); o.dire(`${cap(M.PERSONNES[p].nom)}. Gonfle le brassard.`); },
    situation(s) { aller('mesure'); o.faire((m) => ({ ...m, ...neuf, situation: s })); o.dire(`${cap(M.PERSONNES[o.m().personne].nom)}, ${M.SITUATIONS[s].nom}. Reprends la mesure.`); },
    personneSuivante() { const l = Object.keys(M.PERSONNES); a.personne(l[(l.indexOf(o.m().personne) + 1) % l.length]); },
    situationSuivante() { const l = Object.keys(M.SITUATIONS); a.situation(l[(l.indexOf(o.m().situation) + 1) % l.length]); },
    gonfler() {
      aller('mesure');
      o.voir('poire'); o.voir('brassard'); o.voir('manometre');
      if (o.m().pression >= 20) return o.dire('C’est assez : au-dessus de 20, le brassard fait mal.', 'attention');
      o.faire((m) => ({ ...m, marche: false, gonfle: true, noteMax: null, noteMin: null, pression: Math.min(20, m.pression + 4) }));
      const v = M.vraie(o.m().personne, o.m().situation);
      return o.dire(o.m().pression > v.max ? 'L’artère est écrasée, le sang ne passe plus : silence. Laisse maintenant dégonfler.' : 'Continue à gonfler : le sang passe encore.');
    },
    degonfler() {
      aller('mesure');
      if (o.m().pression <= 0) return o.dire('Gonfle d’abord le brassard.', 'attention');
      o.faire((m) => ({ ...m, marche: !m.marche }));
      return o.dire(o.m().marche ? 'La pression baisse doucement. Écoute : au premier « toum », note la maximale.' : 'Pression bloquée.');
    },
    baisser() { aller('mesure'); a.pression(o.m().pression - 0.5); },
    pression(p) {
      aller('mesure');
      const avant = o.r().son;
      o.faire((m) => ({ ...m, marche: false, gonfle: m.gonfle || p > 0, pression: Math.max(0, Math.min(20, p)) }));
      if (o.r().son !== avant) o.dire(o.r().son === 'bat' ? 'Toum… toum… : tu entends les battements.' : 'Silence.');
    },
    passer(dt) {
      const avant = o.r().son;
      o.faire((m) => M.passer(m, dt));
      if (o.r().son !== avant) o.dire(o.r().son === 'bat' ? 'Toum… toum… : premier battement ! Note la maximale.' : 'Plus aucun bruit : le sang coule sans gêne. Note la minimale.', 'attention');
    },
    ecouter() { aller('mesure'); o.voir('stethoscope'); o.dire(o.r().son === 'bat' ? 'Toum… toum… : le sang passe par à-coups sous le brassard.' : 'Silence.'); },
    noter(q) {
      aller('mesure');
      o.voir('stethoscope');
      if (!o.m().gonfle) return o.dire('Gonfle d’abord le brassard.', 'attention');
      if (q === 'min' && o.m().noteMax === null) return o.dire('Note d’abord la maximale.', 'attention');
      o.faire((m) => ({ ...m, [q === 'max' ? 'noteMax' : 'noteMin']: m.pression, marche: q === 'max' ? m.marche : false }));
      if (q === 'min') return verifier();
      return o.dire(`Maximale notée : ${fr(o.m().noteMax, 1)}. Continue jusqu’à la disparition du bruit.`);
    },
    // ——— vaisseaux
    muscle() {
      aller('vaisseaux');
      o.voir('veine-ouverte');
      o.faire((m) => ({ ...m, muscle: !m.muscle, vus: uniq([...m.vus, 'muscle']) }));
      o.dire(o.m().muscle ? 'Le muscle du mollet presse la veine : le sang remonte vers le cœur. Marcher aide la circulation.' : 'Muscle au repos : le sang des veines avance lentement.');
    },
    valvules() {
      aller('vaisseaux');
      o.voir('veine-ouverte');
      o.faire((m) => ({ ...m, valvules: !m.valvules, vus: uniq([...m.vus, 'valvules']) }));
      o.dire(o.m().valvules ? 'Valvules en bon état : le sang ne redescend pas.' : 'Valvules abîmées : le sang redescend et s’accumule. La veine gonfle, c’est une varice.', o.m().valvules ? 'info' : 'attention');
    },
    // ——— habitudes
    habitude(h) {
      aller('habitudes');
      o.voir('artere-coeur');
      o.faire((m) => ({ ...m, caillot: false, habitudes: m.habitudes.includes(h) ? m.habitudes.filter((x) => x !== h) : [...m.habitudes, h] }));
      const oui = o.m().habitudes.includes(h);
      o.dire(`${cap(oui ? M.HABITUDES[h].nom : M.HABITUDES[h].bien)} : à ${o.m().age} ans, l’artère est bouchée à ${fr(o.r().serre, 0)} %.`, oui ? 'attention' : 'succes');
    },
    toutesHabitudes() { aller('habitudes'); o.faire((m) => ({ ...m, caillot: false, habitudes: m.habitudes.length ? [] : [...M.HABS] })); o.dire(o.m().habitudes.length ? 'Tous les risques réunis. Avance dans le temps.' : 'Bonnes habitudes : compare avec la courbe précédente.'); },
    age(v) {
      aller('habitudes');
      o.voir('artere-coeur'); o.voir('ecran-age');
      o.faire((m) => ({ ...m, age: Math.max(M.AGE_MIN, Math.min(M.AGE_MAX, Math.round(v))), caillot: false }));
      const r = o.r();
      o.dire(`${o.m().age} ans : artère bouchée à ${fr(r.serre, 0)} %, débit ${fr(r.debit, 0)} %, tension ${fr(r.tension.max, 0)} / ${fr(r.tension.min, 0)}.${r.serre >= M.SEUIL_CAILLOT ? ' Un caillot peut tout boucher.' : ''}`, r.serre >= M.SEUIL_CAILLOT ? 'attention' : 'info');
    },
    vieillir: () => a.age(o.m().age >= M.AGE_MAX ? M.AGE_MIN : o.m().age + 10),
    caillot() {
      aller('habitudes');
      if (o.r().serre < M.SEUIL_CAILLOT) return o.dire(`Artère encore assez libre (${fr(o.r().serre, 0)} %) : un petit caillot passerait. Le danger commence vers ${M.SEUIL_CAILLOT} %.`);
      o.faire((m) => ({ ...m, caillot: true }));
      return o.dire('Un caillot bouche l’artère : c’est une thrombose. Privée de sang, une partie du muscle du cœur meurt : c’est l’infarctus. Il faut appeler les secours tout de suite.', 'attention');
    },
    // ——— dossiers
    dossier(i) { aller('dossiers'); o.voir('patient-assis'); o.faire((m) => ({ ...m, dossier: i })); o.dire(`${M.DOSSIERS[i].qui} : ${M.DOSSIERS[i].signes}.`); },
    dossierSuivant: () => a.dossier((o.m().dossier + 1) % 5),
    repondre(q) {
      aller('dossiers');
      o.voir('loupe-dossier');
      const d = M.DOSSIERS[o.m().dossier];
      o.faire((m) => ({ ...m, reponses: { ...m.reponses, [d.id]: q } }));
      const juste = d.maladie === q;
      o.dire(juste ? `Oui : ${M.MALADIES[q].nom}, ${M.MALADIES[q].definition}.` : `Pas sûr : ${M.MALADIES[q].nom}, c’est ${M.MALADIES[q].definition}. Relis le dossier.`, juste ? 'succes' : 'attention');
      return juste;
    },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurTension,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      mesure: () => [
        ['gonfler', 'Gonfler', ArrowUp, a.gonfler],
        ['degonfler', m.marche ? 'Bloquer la pression' : 'Laisser dégonfler', m.marche ? Pause : Play, a.degonfler, m.marche],
        ['baisser', 'Baisser un peu', ArrowDown, a.baisser],
        ['noter-max', 'Premier bruit : noter la maximale', Ear, () => a.noter('max'), m.noteMax !== null],
        ['noter-min', 'Plus de bruit : noter la minimale', EarOff, () => a.noter('min'), m.noteMin !== null],
        ['personne', 'Autre personne', Users, a.personneSuivante],
        ['situation', 'Autre situation', RefreshCw, a.situationSuivante],
      ],
      vaisseaux: () => [['muscle', m.muscle ? 'Relâcher le muscle' : 'Faire travailler le muscle', Dumbbell, a.muscle, m.muscle], ['valvules', m.valvules ? 'Abîmer les valvules' : 'Réparer les valvules', Wrench, a.valvules, !m.valvules]],
      habitudes: () => [
        ['vieillir', m.age >= M.AGE_MAX ? 'Revenir à 20 ans' : 'Dix ans plus tard', Hourglass, a.vieillir],
        ['tout', m.habitudes.length ? 'Bonnes habitudes' : 'Tous les risques', Salad, a.toutesHabitudes],
        ['caillot', 'Un caillot arrive', Zap, a.caillot, m.caillot],
      ],
      dossiers: () => [['dossier', 'Dossier suivant', Users, a.dossierSuivant], ...Object.entries(M.MALADIES).map(([d, x]) => [`rep-${d}`, cap(x.nom), null, () => a.repondre(d), m.reponses[M.DOSSIERS[m.dossier].id] === d])],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      mesure: () => [`${cap(M.PERSONNES[m.personne].nom)}, ${M.SITUATIONS[m.situation].nom}`, `brassard : ${fr(m.pression, 1)} cmHg, ${r.son === 'bat' ? 'on entend battre' : 'silence'}`],
      vaisseaux: () => ['Artère en haut, veine en bas', `muscle ${m.muscle ? 'au travail' : 'relâché'}, valvules ${m.valvules ? 'en bon état' : 'abîmées'}`],
      habitudes: () => [`${m.age} ans, artère bouchée à ${fr(r.serre, 0)} %`, `débit ${fr(r.debit, 0)} %, tension ${fr(r.tension.max, 0)} / ${fr(r.tension.min, 0)}`],
      dossiers: () => [M.DOSSIERS[m.dossier].qui, `${r.dossiers} dossier${r.dossiers > 1 ? 's' : ''} sur 5 résolu${r.dossiers > 1 ? 's' : ''}`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['tension', Gauge, 'Tension notée', 'maximale / minimale', `${m.noteMax === null ? '?' : fr(m.noteMax, 1)} / ${m.noteMin === null ? '?' : fr(m.noteMin, 1)}`],
    ['artere', HeartPulse, 'Artère du cœur', `à ${m.age} ans`, `${fr(r.serre, 0)} % bouchée`],
    ['dossiers', ClipboardList, 'Dossiers', 'bien résolus', `${r.dossiers} sur 5`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'mesure' && (
        <>
          <Curseur id="pression" nom="Brassard" valeur={Math.round(m.pression * 2) / 2} min={0} max={20} pas={0.5} texte={`${fr(m.pression, 1)} cmHg`} onChange={a.pression} />
          <Puces attribut="personne" options={Object.entries(M.PERSONNES).map(([k, x]) => [k, cap(x.nom)])} valeur={m.personne} onChange={a.personne} />
          <Puces attribut="situation" options={Object.entries(M.SITUATIONS).map(([k, x]) => [k, cap(x.nom)])} valeur={m.situation} onChange={a.situation} />
        </>
      )}
      {m.poste === 'habitudes' && <Curseur id="age" nom="Âge" valeur={m.age} min={M.AGE_MIN} max={M.AGE_MAX} pas={1} texte={`${m.age} ans`} onChange={a.age} />}
      {m.poste === 'habitudes' && M.HABS.map((h) => <Puces key={h} attribut={`hab-${h}`} options={[['non', cap(M.HABITUDES[h].bien)], ['oui', cap(M.HABITUDES[h].nom)]]} valeur={m.habitudes.includes(h) ? 'oui' : 'non'} onChange={(v) => (v === 'oui') !== m.habitudes.includes(h) && a.habitude(h)} />)}
    </>
  ),
  objet: (m) => ({ mesure: 'manometre', vaisseaux: 'artere-ouverte', habitudes: 'artere-coeur', dossiers: 'loupe-dossier' })[m.poste],
  schemaTitre: 'Lire une tension : 12 / 8',
  schema: () => (
    <>
      <svg viewBox="0 0 250 112" className="gf-schema" role="img" aria-label="La pression monte à 12 quand le cœur se contracte et descend à 8 quand il se relâche">
        <path d="M30 6V92H242" fill="none" stroke="#16203a" strokeWidth="2" />
        <path d="M30 24H242" stroke="#d3201c" strokeWidth="1.500" strokeDasharray="5 4" /><path d="M30 66H242" stroke="#1553c1" strokeWidth="1.500" strokeDasharray="5 4" />
        <path d="M34 66C40 40 44 24 50 24C60 24 66 58 94 66C100 40 104 24 110 24C120 24 126 58 154 66C160 40 164 24 170 24C180 24 186 58 214 66" fill="none" stroke="#7a1f1c" strokeWidth="3" />
        <text x="26" y="28" fontSize="11" fontWeight="800" textAnchor="end" fill="#d3201c">12</text><text x="26" y="70" fontSize="11" fontWeight="800" textAnchor="end" fill="#1553c1">8</text>
        <text x="236" y="17" fontSize="10.500" textAnchor="end" fill="#d3201c" fontWeight="700">maximale : le cœur se contracte</text><text x="236" y="84" fontSize="10.500" textAnchor="end" fill="#1553c1" fontWeight="700">minimale : le cœur se relâche</text>
        <text x="236" y="106" fontSize="10" textAnchor="end" fill="#334155">temps</text>
      </svg>
      <p className="gd-note">Unité : le centimètre de mercure (cmHg). 12 cmHg, c’est 120 mmHg.</p>
    </>
  ),
  libre: 'Mode libre : mesure plusieurs personnes, change leurs habitudes et leur âge. Patients inventés.',
});
