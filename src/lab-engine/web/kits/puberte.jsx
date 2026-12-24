'use client';
// Kit « puberté et rôle des organes génitaux » (SVT 4e, L6).
import dynamic from 'next/dynamic';
import { ArrowRight, Baby, CalendarDays, Clock, FlaskConical, HeartPulse, Pause, Play, RotateCcw, Ruler, Scissors, Shuffle, Thermometer, TrendingUp, Users } from 'lucide-react';
import { moteurPuberte } from '@/lab-engine/models/puberte/moteur';
import * as M from '@/lab-engine/models/puberte/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../puberte/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../puberte/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['croissance', 'Grandir', Ruler], ['organes', 'Organes et rôles', HeartPulse], ['ablation', 'Expériences', FlaskConical], ['cycle', 'Le cycle', CalendarDays]];
const OU = { toise: 'croissance', 'courbe-taille': 'croissance', 'tableau-puberte': 'croissance', 'ecran-roles': 'organes', 'animal-temoin': 'ablation', 'animal-opere': 'ablation', 'loupe-hormone': 'ablation', 'ecran-ablation': 'ablation', 'ovaire-cycle': 'cycle', 'uterus-cycle': 'cycle', 'thermometre-cycle': 'cycle' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const uniq = (l) => [...new Set(l)];

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const direPhase = () => { const [m, r] = [o.m(), o.r()]; return `Jour ${Math.floor(m.jour)} : ${M.PHASES[r.phase]}. Température ${fr(r.temperature, 1)} °C, muqueuse ${fr(r.muqueuse, 0)} mm.`; };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ croissance: 'Fais passer les années, puis classe chaque changement.', organes: 'Touche un organe pour lire son rôle. Réponds aux questions de l’écran.', ablation: 'Choisis une opération, laisse passer les semaines, compare au témoin.', cycle: 'Avance jour après jour et surveille la température.' }[p]);
    },
    // ——— croissance
    age(v) {
      aller('croissance');
      o.voir('toise'); o.voir('courbe-taille');
      o.faire((m) => ({ ...m, age: Math.min(M.AGE_FIN, Math.max(M.AGE_DEBUT, Math.round(v))) }));
      const [m, r] = [o.m(), o.r()];
      o.dire(`${m.age} ans : fille ${fr(r.fille, 0)} cm, garçon ${fr(r.garcon, 0)} cm.${m.age === 12 ? ' La puberté commence souvent plus tôt chez les filles.' : m.age === 14 ? ' Les garçons grandissent maintenant plus vite.' : ''}`);
    },
    grandir: () => a.age(o.m().age >= M.AGE_FIN ? M.AGE_DEBUT : o.m().age + 1),
    classer(q) {
      aller('croissance');
      o.voir('tableau-puberte');
      const c = M.CHANGEMENTS[o.m().carte];
      if (!c) return o.dire('Toutes les cartes sont posées. Recommence si tu veux corriger.');
      o.faire((m) => { const classement = { ...m.classement, [c.id]: q }; const i = M.CHANGEMENTS.findIndex((x) => x.qui !== classement[x.id]); return { ...m, classement, carte: c.qui === q ? (i < 0 ? M.CHANGEMENTS.length : i) : m.carte }; });
      return o.dire(c.qui === q ? `Oui : ${c.texte}, ${M.QUI[q]}.` : `Pas seulement, ou pas là : ${c.texte}. Réessaie.`, c.qui === q ? 'succes' : 'attention');
    },
    recommencerCartes() { aller('croissance'); o.faire((m) => ({ ...m, classement: {}, carte: 0 })); },
    // ——— organes
    appareil(x) { aller('organes'); o.faire((m) => ({ ...m, appareil: x, organe: null })); o.dire(x === 'feminin' ? 'Appareil féminin. À droite, la trompe et l’ovaire sont ouverts.' : 'Appareil masculin. À droite, le testicule est ouvert.'); },
    autreAppareil: () => a.appareil(o.m().appareil === 'feminin' ? 'masculin' : 'feminin'),
    toucher(id) {
      aller('organes');
      const x = M.ORGANES.find((q) => q.id === id);
      const q = M.ORGANES.find((y) => !o.m().trouves.includes(y.id));
      o.voir('ecran-roles'); o.voir(x.appareil === 'feminin' ? 'modele-feminin' : 'modele-masculin');
      const juste = q?.id === id;
      o.faire((m) => ({ ...m, appareil: x.appareil, organe: id, trouves: juste ? uniq([...m.trouves, id]) : m.trouves }));
      const suite = M.ORGANES.find((y) => !o.m().trouves.includes(y.id));
      o.dire(`${cap(x.nom)} : ${x.role}.${juste ? (suite ? ` Trouvé ! ${suite.appareil !== x.appareil ? 'Passe à l’autre appareil.' : ''}` : ' Les huit organes sont trouvés !') : ''}`, juste ? 'succes' : 'info');
    },
    trajet() { aller('organes'); o.faire((m) => ({ ...m, trajet: !m.trajet })); if (o.m().trajet) o.dire(o.m().appareil === 'feminin' ? 'L’ovule quitte l’ovaire, entre dans la trompe et avance vers l’utérus.' : 'Les spermatozoïdes vont du testicule à l’urètre par le canal déférent.'); },
    // ——— ablation
    bete(b) { aller('ablation'); o.faire((m) => ({ ...m, bete: b, semaine: 0, marche: false })); o.dire(`${cap(M.BETES[b].nom)} : on mesure la ${M.BETES[b].mesure}.`); },
    autreBete: () => a.bete(o.m().bete === 'coq' ? 'souris' : 'coq'),
    traitement(t) {
      aller('ablation');
      o.voir('animal-opere');
      o.faire((m) => ({ ...m, traitement: t, semaine: 0, marche: t !== 'temoin', opere: t !== 'temoin' }));
      const b = M.BETES[o.m().bete];
      o.dire({ temoin: 'Deux témoins : rien ne change.', ablation: `On enlève les ${b.organes}, sous anesthésie, chez l’animal de droite.`, greffe: `On enlève les ${b.organes}, puis on greffe un ${b.organe} sous la peau.`, hormone: `On enlève les ${b.organes}, puis on injecte l’hormone : ${b.hormone}.` }[t]);
    },
    semaine(v) { aller('ablation'); o.voir('ecran-ablation'); o.faire((m) => ({ ...m, semaine: v, marche: false })); a.bilan(); },
    bilan() { const [m, r] = [o.m(), o.r()]; const b = M.BETES[m.bete]; o.dire(`Semaine ${fr(m.semaine, 0)} : ${b.mesure} ${fr(r.mesure, 1)} ${b.unite}. L’animal ${r.signe ? b.signe : b.sansSigne}.`, m.semaine >= M.SEMAINES ? 'succes' : 'info'); },
    // ——— cycle
    jour(v) { aller('cycle'); o.voir('thermometre-cycle'); o.voir('ovaire-cycle'); o.voir('uterus-cycle'); o.faire((m) => ({ ...m, marche: false, jour: Math.max(1, Math.min(M.jourFin(m.duree), Math.round(v))) })); o.dire(direPhase()); },
    demain: () => a.jour(Math.floor(o.m().jour) + 1),
    duree(d) { aller('cycle'); o.faire((m) => ({ ...m, duree: Math.round(d), jour: 1, marque: null, marche: false })); o.dire(`Cycle de ${o.m().duree} jours. Quel jour l’ovulation aura-t-elle lieu ?`); },
    marquer() {
      aller('cycle');
      const j = Math.floor(o.m().jour);
      o.faire((m) => ({ ...m, marque: j, marche: false }));
      const ov = o.r().ovulation;
      o.dire(j === ov ? `Oui : jour ${j}, juste avant la montée de température, 14 jours avant les règles suivantes.` : j > ov ? 'Trop tard : l’ovulation a lieu juste avant la montée de température.' : 'Trop tôt : la température n’est pas encore montée. Continue.', j === ov ? 'succes' : 'attention');
      return j === ov;
    },
    enceinte() { aller('cycle'); o.faire((m) => ({ ...m, enceinte: !m.enceinte })); o.dire(o.m().enceinte ? 'Avec une grossesse, la muqueuse reste, la température aussi, et les règles n’arrivent pas.' : 'Sans grossesse, la muqueuse se détache : ce sont les règles.'); },
    // ——— commun
    lecture() {
      const m = o.m();
      if (m.poste === 'ablation') { if (m.semaine >= M.SEMAINES) o.faire((s) => ({ ...s, semaine: 0 })); o.voir('ecran-ablation'); } else { aller('cycle'); o.voir('thermometre-cycle'); o.voir('uterus-cycle'); if (o.m().jour >= M.jourFin(o.m().duree)) o.faire((s) => ({ ...s, jour: 1 })); }
      o.faire((s) => ({ ...s, marche: !s.marche }));
    },
    passer(dt) {
      const avant = [o.r().phase, o.m().marche];
      o.faire((m) => M.passer(m, dt));
      const m = o.m();
      if (m.poste === 'cycle' && o.r().phase !== avant[0]) o.dire(direPhase());
      if (m.poste === 'ablation' && avant[1] && !m.marche) { o.voir('ecran-ablation'); a.bilan(); }
    },
    auMateriel(id) { if (id === 'modele-feminin') a.appareil('feminin'); else if (id === 'modele-masculin') a.appareil('masculin'); else if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurPuberte,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      croissance: () => [
        ['grandir', m.age >= M.AGE_FIN ? 'Revenir à 9 ans' : 'Un an de plus', TrendingUp, a.grandir],
        ['cl-fille', 'Chez la fille', null, () => a.classer('fille')],
        ['cl-garcon', 'Chez le garçon', null, () => a.classer('garcon')],
        ['cl-deux', 'Chez les deux', Users, () => a.classer('deux')],
        ['cl-debut', 'Reprendre les cartes', RotateCcw, a.recommencerCartes],
      ],
      organes: () => [['appareil', m.appareil === 'feminin' ? 'Voir l’appareil masculin' : 'Voir l’appareil féminin', Shuffle, a.autreAppareil], ['trajet', m.trajet ? 'Cacher le trajet' : m.appareil === 'feminin' ? 'Suivre l’ovule' : 'Suivre les spermatozoïdes', ArrowRight, a.trajet, m.trajet]],
      ablation: () => [
        ['bete', m.bete === 'coq' ? 'Passer à la souris' : 'Passer au coq', Shuffle, a.autreBete],
        ['tr-ablation', 'Ablation', Scissors, () => a.traitement('ablation'), m.traitement === 'ablation'],
        ['tr-greffe', 'Ablation puis greffe', null, () => a.traitement('greffe'), m.traitement === 'greffe'],
        ['tr-hormone', 'Ablation puis hormone', FlaskConical, () => a.traitement('hormone'), m.traitement === 'hormone'],
        ['lecture', m.marche ? 'Arrêter le temps' : 'Laisser passer les semaines', m.marche ? Pause : Play, a.lecture, m.marche],
      ],
      cycle: () => [
        ['demain', 'Jour suivant', ArrowRight, a.demain],
        ['lecture', m.marche ? 'Arrêter le temps' : 'Laisser passer les jours', m.marche ? Pause : Play, a.lecture, m.marche],
        ['ovulation', 'Ovulation ce jour', Thermometer, a.marquer, m.marque !== null],
        ['enceinte', m.enceinte ? 'Sans grossesse' : 'Avec grossesse', Baby, a.enceinte, m.enceinte],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      croissance: () => [`${m.age} ans : fille ${fr(r.fille, 0)} cm, garçon ${fr(r.garcon, 0)} cm`, M.CHANGEMENTS[m.carte] ? `carte : ${M.CHANGEMENTS[m.carte].texte}` : 'toutes les cartes sont bien classées'],
      organes: () => { const q = M.ORGANES.find((x) => !m.trouves.includes(x.id)); return [q ? q.question : 'Les huit organes sont trouvés', `${m.trouves.length} sur ${M.ORGANES.length}`]; },
      ablation: () => [`${cap(M.BETES[m.bete].nom)} : ${M.TRAITEMENTS[m.traitement]}`, `semaine ${fr(m.semaine, 0)}, ${M.BETES[m.bete].mesure} ${fr(r.mesure, 1)} ${M.BETES[m.bete].unite}`],
      cycle: () => [`Jour ${Math.floor(m.jour)} : ${M.PHASES[r.phase]}`, `${fr(r.temperature, 1)} °C, muqueuse ${fr(r.muqueuse, 0)} mm`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['cartes', Users, 'Changements', 'bien classés', `${r.classes} sur ${M.CHANGEMENTS.length}`],
    ['organes', HeartPulse, 'Organes', 'retrouvés par leur rôle', `${m.trouves.length} sur ${M.ORGANES.length}`],
    ['cycle', Clock, 'Cycle', `${m.duree} jours`, m.marque === r.ovulation ? `ovulation le jour ${m.marque}` : 'ovulation à trouver'],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'croissance' && <Curseur id="age" nom="Âge" valeur={m.age} min={M.AGE_DEBUT} max={M.AGE_FIN} pas={1} texte={`${m.age} ans`} onChange={a.age} />}
      {m.poste === 'organes' && <Puces attribut="organe" options={M.ORGANES.filter((x) => x.appareil === m.appareil).map((x) => [x.id, cap(x.nom)])} valeur={m.organe} onChange={a.toucher} />}
      {m.poste === 'ablation' && <Curseur id="semaine" nom="Semaine" valeur={Math.round(m.semaine)} min={0} max={M.SEMAINES} pas={1} texte={`${fr(m.semaine, 0)}`} onChange={a.semaine} />}
      {m.poste === 'ablation' && <Puces attribut="traitement" options={Object.entries(M.TRAITEMENTS).map(([k, x]) => [k, cap(x)])} valeur={m.traitement} onChange={a.traitement} />}
      {m.poste === 'cycle' && <Curseur id="duree" nom="Durée du cycle" valeur={m.duree} min={M.CYCLE_MIN} max={M.CYCLE_MAX} pas={1} texte={`${m.duree} jours`} onChange={a.duree} />}
      {m.poste === 'cycle' && <Curseur id="jour" nom="Jour" valeur={Math.floor(m.jour)} min={1} max={M.jourFin(m.duree)} pas={1} texte={`${Math.floor(m.jour)}`} onChange={a.jour} />}
    </>
  ),
  objet: (m) => ({ croissance: 'toise', organes: m.appareil === 'feminin' ? 'modele-feminin' : 'modele-masculin', ablation: 'animal-opere', cycle: 'thermometre-cycle' })[m.poste],
  schemaTitre: 'Un cycle de 28 jours',
  schema: () => (
    <>
      <svg viewBox="0 0 250 96" className="gf-schema" role="img" aria-label="Règles du jour 1 au jour 5, ovulation le jour 14, règles suivantes après le jour 28">
        <rect x="8" y="34" width="42" height="24" fill="#e2574c" /><rect x="50" y="34" width="67" height="24" fill="#f6c9a4" /><rect x="125" y="34" width="117" height="24" fill="#f3d572" /><circle cx="121" cy="46" r="13" fill="#1553c1" />
        <text x="121" y="50" fontSize="11" fontWeight="800" textAnchor="middle" fill="#fff">14</text>
        <text x="29" y="50" fontSize="10" fontWeight="700" textAnchor="middle" fill="#fff">règles</text><text x="83" y="50" fontSize="10" textAnchor="middle" fill="#16203a">avant</text><text x="183" y="50" fontSize="10" textAnchor="middle" fill="#16203a">après : 14 jours</text>
        <text x="121" y="26" fontSize="11" fontWeight="800" textAnchor="middle" fill="#1553c1">ovulation</text><text x="8" y="74" fontSize="10" fill="#334155">jour 1</text><text x="242" y="74" fontSize="10" textAnchor="end" fill="#334155">jour 28</text>
      </svg>
      <p className="gd-note">L’ovulation a lieu environ 14 jours avant les règles suivantes.</p>
    </>
  ),
  libre: 'Mode libre : change la durée du cycle, compare les expériences, reprends les cartes.',
});
