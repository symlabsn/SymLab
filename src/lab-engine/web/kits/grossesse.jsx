'use client';
// Kit « de la fécondation à la naissance » (SVT 4e, L7).
import dynamic from 'next/dynamic';
import { ArrowLeftRight, Baby, FastForward, FlaskConical, Heart, Hourglass, Pause, Play, RotateCcw, Route, TrendingUp } from 'lucide-react';
import { moteurGrossesse, texteMasse } from '@/lab-engine/models/grossesse/moteur';
import * as M from '@/lab-engine/models/grossesse/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../grossesse/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../grossesse/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['rencontre', 'La rencontre', FlaskConical], ['voyage', 'Le voyage', Route], ['croissance', 'Grandir', TrendingUp], ['echanges', 'Le placenta', ArrowLeftRight], ['naissance', 'La naissance', Baby]];
const OU = { 'boites-culture': 'rencontre', 'loupe-gametes': 'rencontre', 'trajet-embryon': 'voyage', 'loupe-embryon': 'voyage', 'uterus-grossesse': 'croissance', 'courbes-foetus': 'croissance', 'sang-mere': 'echanges', 'barriere-placenta': 'echanges', 'sang-bebe': 'echanges', 'uterus-naissance': 'naissance', 'ecran-naissance': 'naissance' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const FIN = { rencontre: ['heure', M.HEURES], voyage: ['jour', M.JOUR_FIN], croissance: ['mois', M.MOIS] };

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const direVoyage = () => { const E = M.ETATS[o.r().etat]; o.dire(`Jour ${Math.floor(o.m().jour)} : ${E.nom}, dans ${E.lieu === 'trompe' ? 'la trompe' : 'l’utérus'}.${o.r().etat === 'nide' ? ' C’est la nidation : la grossesse commence.' : ''}`, o.r().etat === 'nide' ? 'succes' : 'info'); };
  const direBoite = () => { const [m, r] = [o.m(), o.r()]; o.dire(m.heure < M.HEURES ? `${cap(M.BOITES[m.boite].nom)}, ${fr(m.heure, 0)} h.` : r.cellules ? 'Un œuf s’est formé et se divise : un spermatozoïde est entré dans l’ovule.' : `Après 36 h : aucun œuf avec des ${M.BOITES[m.boite].contenu}.`, m.heure < M.HEURES ? 'info' : r.cellules ? 'succes' : 'attention'); };
  const direMois = () => { const [m, r] = [o.m(), o.r()]; const i = Math.floor(m.mois + 1e-6); o.dire(`${i} mois : ${fr(r.longueur, 1)} cm, ${texteMasse(r.masse)}. ${M.REPERES[i]}`); };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ rencontre: 'Choisis une boîte et laisse passer 36 heures.', voyage: 'Suis l’embryon jour après jour, de la trompe à l’utérus.', croissance: 'Fais passer les mois et lis les deux courbes.', echanges: 'Pour chaque substance, dis si elle traverse le placenta et dans quel sens.', naissance: 'Remets les étapes de la naissance dans l’ordre.' }[p]);
    },
    boite(b) { aller('rencontre'); o.voir('boites-culture'); o.faire((m) => ({ ...m, boite: b, heure: 0, marche: false })); o.dire(`${cap(M.BOITES[b].nom)} : ${M.BOITES[b].contenu}. Laisse passer le temps.`); },
    lecture() {
      const f = FIN[o.m().poste];
      if (!f) return;
      if (o.m()[f[0]] >= f[1]) o.faire((m) => ({ ...m, [f[0]]: 0 }));
      if (o.m().poste === 'rencontre') { o.voir('boites-culture'); o.voir('loupe-gametes'); }
      o.faire((m) => ({ ...m, marche: !m.marche }));
    },
    allerFin() { const f = FIN[o.m().poste]; if (!f) return; o.faire((m) => ({ ...M.passer({ ...m, marche: true }, 999), marche: false })); ({ rencontre: () => { o.voir('loupe-gametes'); direBoite(); }, voyage: () => { o.voir('loupe-embryon'); direVoyage(); }, croissance: direMois })[o.m().poste](); },
    passer(dt) {
      const [p, avant, r0] = [o.m().poste, o.m(), o.r()];
      o.faire((m) => M.passer(m, dt));
      const m = o.m();
      if (p === 'rencontre' && !m.marche) direBoite();
      if (p === 'voyage' && (o.r().etat !== r0.etat || !m.marche)) { o.voir('loupe-embryon'); o.voir('trajet-embryon'); direVoyage(); }
      if (p === 'croissance' && Math.floor(m.mois) !== Math.floor(avant.mois)) direMois();
    },
    jour(j) { aller('voyage'); o.voir('trajet-embryon'); o.voir('loupe-embryon'); o.faire((m) => ({ ...m, jour: Math.max(0, Math.min(M.JOUR_FIN, j)), marche: false })); direVoyage(); },
    demain: () => a.jour(Math.floor(o.m().jour) + 1),
    mois(v) { aller('croissance'); o.voir('uterus-grossesse'); o.voir('courbes-foetus'); o.faire((m) => ({ ...m, mois: Math.max(0, Math.min(M.MOIS, Math.round(v))), marche: false })); direMois(); },
    moisSuivant: () => a.mois(o.m().mois >= M.MOIS ? 1 : Math.floor(o.m().mois) + 1),
    substance(id) { aller('echanges'); o.faire((m) => ({ ...m, substance: id })); const s = M.SUBSTANCES.find((x) => x.id === id); o.dire(`${cap(s.nom)} : traverse le placenta ou non ?`); },
    substanceSuivante() { const l = M.SUBSTANCES; const i = l.findIndex((s) => s.id === o.m().substance); const n = [...l.slice(i + 1), ...l.slice(0, i + 1)].find((s) => o.m().reponses[s.id] !== s.sens) ?? l[(i + 1) % l.length]; a.substance(n.id); },
    repondre(q) {
      aller('echanges');
      o.voir('barriere-placenta');
      const s = M.SUBSTANCES.find((x) => x.id === o.m().substance);
      o.faire((m) => ({ ...m, reponses: { ...m.reponses, [s.id]: q } }));
      const juste = q === s.sens;
      o.dire(juste ? `Juste, ${M.SENS[q]} : ${s.note}.` : `Regarde les grains : ${s.nom}, ${M.SENS[s.sens]}. Corrige ta réponse.`, juste ? (s.danger ? 'attention' : 'succes') : 'attention');
      return juste;
    },
    etape(id) {
      aller('naissance');
      o.voir('uterus-naissance'); o.voir('ecran-naissance');
      const n = o.m().faites;
      if (n >= 4) return o.dire('La naissance est terminée. Recommence si tu veux la revoir.');
      const i = M.ETAPES.findIndex((e) => e.id === id);
      if (i !== n) return o.dire(i < n ? 'Cette étape est déjà passée.' : 'Trop tôt : une autre étape vient avant.', 'attention');
      o.faire((m) => ({ ...m, faites: n + 1, marche: true }));
      return o.dire(`Étape ${n + 1} : ${M.ETAPES[i].texte}.`, 'succes');
    },
    rejouer() { aller('naissance'); o.faire((m) => ({ ...m, faites: 0, naissance: 0, marche: false })); o.dire('Quelle est la première étape ?'); },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurGrossesse,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    const temps = [['lecture', m.marche ? 'Arrêter le temps' : 'Laisser passer le temps', m.marche ? Pause : Play, a.lecture, m.marche], ['fin', { rencontre: 'Aller à 36 h', voyage: 'Aller au jour 8', croissance: 'Aller à 9 mois' }[m.poste], FastForward, a.allerFin]];
    return [
      ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
      '|',
      ...{
        rencontre: () => [...Object.entries(M.BOITES).map(([b, x]) => [`boite-${b}`, cap(x.nom), null, () => a.boite(b), m.boite === b]), ...temps],
        voyage: () => [['demain', 'Jour suivant', Hourglass, a.demain], ...temps],
        croissance: () => [['mois-suivant', m.mois >= M.MOIS ? 'Revenir au début' : 'Un mois de plus', Hourglass, a.moisSuivant], ...temps],
        echanges: () => [['substance', 'Autre substance', ArrowLeftRight, a.substanceSuivante], ...Object.entries(M.SENS).map(([q, t]) => [`rep-${q}`, cap(t), null, () => a.repondre(q), m.reponses[m.substance] === q])],
        naissance: () => [...[2, 0, 3, 1].map((i) => [`etape-${M.ETAPES[i].id}`, cap(M.ETAPES[i].nom), null, () => a.etape(M.ETAPES[i].id), i < m.faites]), ['rejouer', 'Recommencer', RotateCcw, a.rejouer]],
      }[m.poste](),
    ];
  },
  frise: ({ m, r }) =>
    ({
      rencontre: () => [`${cap(M.BOITES[m.boite].nom)} : ${M.BOITES[m.boite].contenu}`, `${fr(m.heure, 0)} h, ${r.cellules ? `œuf formé, ${r.cellules} cellule${r.cellules > 1 ? 's' : ''}` : 'pas d’œuf'}`],
      voyage: () => [`Jour ${Math.floor(m.jour)} : ${M.ETATS[r.etat].nom}`, `dans ${r.lieu === 'trompe' ? 'la trompe' : 'l’utérus'}`],
      croissance: () => [`${fr(m.mois, 0)} mois : ${r.stade}`, `${fr(r.longueur, 1)} cm, ${texteMasse(r.masse)}`],
      echanges: () => [`${cap(M.SUBSTANCES.find((s) => s.id === m.substance).nom)}`, `${r.justes} réponse${r.justes > 1 ? 's' : ''} juste${r.justes > 1 ? 's' : ''} sur ${M.SUBSTANCES.length}`],
      naissance: () => [m.faites ? cap(M.ETAPES[m.faites - 1].nom) : 'Tout est prêt', `col ouvert : ${fr(r.col, 0)} cm`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['boites', FlaskConical, 'Boîtes testées', '36 heures', `${m.testees.length} sur 3`],
    ['placenta', ArrowLeftRight, 'Placenta', 'réponses justes', `${r.justes} sur ${M.SUBSTANCES.length}`],
    ['naissance', Heart, 'Naissance', 'étapes remises en ordre', `${m.faites} sur 4`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'voyage' && <Curseur id="jour" nom="Jour" valeur={Math.floor(m.jour)} min={0} max={M.JOUR_FIN} pas={1} texte={`${Math.floor(m.jour)}`} onChange={a.jour} />}
      {m.poste === 'croissance' && <Curseur id="mois" nom="Mois de grossesse" valeur={Math.round(m.mois)} min={0} max={M.MOIS} pas={1} texte={`${fr(m.mois, 0)} mois`} onChange={a.mois} />}
      {m.poste === 'echanges' && <Puces attribut="substance" options={M.SUBSTANCES.map((s) => [s.id, cap(s.nom)])} valeur={m.substance} onChange={a.substance} />}
    </>
  ),
  objet: (m) => ({ rencontre: 'loupe-gametes', voyage: 'loupe-embryon', croissance: 'uterus-grossesse', echanges: 'barriere-placenta', naissance: 'uterus-naissance' })[m.poste],
  schemaTitre: 'Neuf mois en une ligne',
  schema: () => (
    <>
      <svg viewBox="0 0 250 92" className="gf-schema" role="img" aria-label="Fécondation, nidation au septième jour, embryon jusqu’à deux mois, fœtus jusqu’à neuf mois, naissance">
        <rect x="10" y="38" width="52" height="20" fill="#f1b591" /><rect x="62" y="38" width="178" height="20" fill="#a06a4b" />
        <text x="36" y="52" fontSize="10" fontWeight="700" textAnchor="middle" fill="#16203a">embryon</text><text x="151" y="52" fontSize="11" fontWeight="700" textAnchor="middle" fill="#fff">fœtus</text>
        <path d="M10 34V28M16 62V68M62 34V28M240 34V28" stroke="#16203a" strokeWidth="1.500" />
        <text x="8" y="22" fontSize="10" fill="#1553c1" fontWeight="700">fécondation</text><text x="12" y="80" fontSize="10" fill="#c2431d" fontWeight="700">nidation (jour 7)</text><text x="76" y="22" fontSize="10" fill="#334155">2 mois</text><text x="242" y="22" fontSize="10" textAnchor="end" fill="#1553c1" fontWeight="700">naissance (9 mois)</text>
      </svg>
      <p className="gd-note">La grossesse dure 270 à 280 jours, soit environ 9 mois.</p>
    </>
  ),
  libre: 'Mode libre : reprends chaque étape, compare les mois, teste toutes les substances.',
});
