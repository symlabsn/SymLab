'use client';
// Kit « Les gardiens du corps » : organes de défense, comptage des globules blancs, greffe, ganglion (SVT 3e, L8).
import dynamic from 'next/dynamic';
import { Activity, Bug, Check, Clock, Droplets, HeartPulse, ListOrdered, Pause, Play, Radiation, Route, Ruler, Shield, Syringe, Users } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/defense/modele';
import { direLot, moteurDefense, nombre } from '@/lab-engine/models/defense/moteur';
import Vue2D from '../defense/Vue2D';
import { useTic } from '../paillasse/horloge';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../defense/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['corps', 'Les organes de défense'], ['comptage', 'Compter les globules blancs'], ['greffe', 'La souris greffée'], ['ganglion', 'Le ganglion géant']];
const OBJET = { corps: 'torse-defenses', comptage: 'microscope-comptage', greffe: 'souris-greffe', ganglion: 'ganglion-geant' };
const OUI = (a, b) => [['oui', a], ['non', b]];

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
    montrer: (x) => faire((m) => M.montrer(m, x), 'torse-defenses'),
    trier: (x, f) => faire((m) => M.trier(m, x, f), 'torse-defenses'),
    verifier: () => faire(M.verifierTri, 'torse-defenses'),
    voyageur: (v) => faire((m) => M.choisirVoyageur(m, v), 'modeles-leucocytes'),
    voyager: () => faire(M.voyager, 'torse-defenses'),
    placer: (u) => faire((m) => M.placerVoyage(m, u), 'torse-defenses'),
    patient: (p) => faire((m) => M.choisirPatient(m, p), 'lame-comptage'),
    plus: (k) => faire((m) => M.reglerCompte(m, { [k]: m[k] + 1 }), 'modeles-leucocytes'),
    compte: (x) => faire((m) => M.reglerCompte(m, x), 'lame-comptage'),
    compter: () => faire(M.verifierCompte, 'microscope-comptage'),
    conclure: (b) => faire((m) => M.conclure(m, b), 'microscope-comptage'),
    lot: (x) => faire((m) => M.reglerLot(m, x), x.moelle ? 'moelle-greffe' : 'souris-greffe'),
    suivre: () => faire(M.suivreLot, 'souris-greffe'),
    jour: (j) => faire((m) => M.placerJour(m, j), 'souris-greffe'),
    tester: () => faire(M.tester, 'microbe-affaibli'),
    gorge: (v) => faire((m) => M.choisirGorge(m, v), 'ganglion-geant'),
    film: () => faire(M.suivreGanglion, 'ganglion-geant'),
    temps: (t) => faire((m) => M.placerTemps(m, t), 'ganglion-geant'),
    partie: (p) => faire((m) => M.montrerPartie(m, p), 'ganglion-geant'),
    mesurer: () => faire(M.mesurerGanglion, 'pied-coulisse'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurDefense,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    const pause = (id, t, f) => [id, m.marche ? 'Pause' : t, m.marche ? Pause : Play, f, m.marche];
    if (m.poste === 'corps') return [pause('voyager', 'Suivre le voyage', a.voyager), '|', ['voyage-b', 'Lymphocyte B', Shield, () => a.voyageur('B'), m.voyageur === 'B'], ['voyage-t', 'Lymphocyte T', Shield, () => a.voyageur('T'), m.voyageur === 'T'], ['voyage-p', 'Phagocyte', Shield, () => a.voyageur('phagocyte'), m.voyageur === 'phagocyte'], '|', ['verifier', 'Vérifier les rôles', Check, a.verifier, r.tri]];
    if (m.poste === 'comptage') return [['compter', 'Vérifier mon compte', Check, a.compter, m.cases > 0], '|', ...M.LISTE_PATIENTS.map((p) => [`tube-${p}`, M.PATIENTS[p].nom, Droplets, () => a.patient(p), m.patient === p])];
    if (m.poste === 'greffe') return [['rayons', m.lot.rayons ? 'Moelle détruite' : 'Détruire la moelle', Radiation, () => a.lot({ rayons: !m.lot.rayons }), m.lot.rayons], ['greffer', m.lot.moelle ? 'Greffe faite' : 'Greffer la moelle', Syringe, () => a.lot({ moelle: !m.lot.moelle }), m.lot.moelle], '|', pause('suivre', 'Laisser passer les jours', a.suivre), ['tester', 'Tester les défenses', Bug, a.tester, m.teste]];
    return [pause('film', m.t > 0 && m.t < M.DUREE_GANGLION ? 'Continuer' : 'Laisser passer les jours', a.film), ['mesurer', 'Mesurer le ganglion', Ruler, a.mesurer]];
  },
  frise: ({ m, r }) => [{ corps: 'Où naissent et où vivent les globules blancs ?', comptage: 'Que révèle le nombre de globules blancs du sang ?', greffe: 'À quoi servent la moelle rouge et le thymus ?', ganglion: 'Pourquoi le ganglion gonfle-t-il ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'corps')
      return [
        ['voyage', Route, 'Voyage', M.VOYAGES[m.voyageur].nom, { moelle: 'moelle rouge', sang: 'sang', thymus: 'thymus', ganglion: 'ganglion', tissu: 'peau' }[r.lieu]],
        ['suivis', Shield, 'Voyages suivis', m.voyages.length ? m.voyages.map((v) => M.VOYAGES[v].nom).join(', ') : 'aucun encore', `${m.voyages.length} / 3`],
        ['roles', ListOrdered, 'Rôles des organes', m.triVu ? (r.tri ? 'tout est juste' : 'à corriger') : 'à vérifier', m.triVu ? `${r.justes} / 5` : `${Object.keys(m.tri).length} donnés`],
      ];
    if (m.poste === 'comptage') {
      const c = r.total;
      return [
        ['lympho', Shield, 'Lymphocytes', `normal : ${nombre(M.NORMES.lymphocytes[0])} à ${nombre(M.NORMES.lymphocytes[1])}`, c ? `${nombre(c.lymphocytes)} /mm³` : `${m.cases ? r.vus[0] : m.l} vus`],
        ['phago', Shield, 'Phagocytes', `normal : ${nombre(M.NORMES.phagocytes[0])} à ${nombre(M.NORMES.phagocytes[1])}`, c ? `${nombre(c.phagocytes)} /mm³` : `${m.cases ? r.vus[1] : m.p} vus`],
        ['total', Droplets, 'Total', `normal : ${nombre(M.NORMES.total[0])} à ${nombre(M.NORMES.total[1])}`, c ? `${nombre(c.total)} /mm³` : `case ${Math.min(10, Math.floor(m.cases) + 1)} / 10`],
        ['bilans', Users, 'Conclusions justes', M.PATIENTS[m.patient].signes, `${r.justesP.length} / 4`],
      ];
    }
    if (m.poste === 'greffe')
      return [
        ['jour', Clock, 'Temps', direLot(m.lot), `jour ${fr(m.j, 0)}`],
        ['phago', Shield, 'Phagocytes', '100 % : souris normale', `${fr(r.sang.phagocytes, 0)} %`],
        ['lb', Shield, 'Lymphocytes B', 'ils fabriquent les anticorps', `${fr(r.sang.B, 0)} %`],
        ['lt', Shield, 'Lymphocytes T', 'ils aident les B', `${fr(r.sang.T, 0)} %`],
        ['test', Bug, 'Défense', m.teste ? `test au jour ${fr(m.j, 0)}` : 'microbe affaibli', m.teste ? r.reponse.defense : 'à tester'],
      ];
    return [
      ['jour', Clock, 'Temps', m.malade ? 'depuis le début de l’angine' : 'gorge saine', `jour ${fr(m.t, 0)}`],
      ['taille', Ruler, 'Ganglion', 'au repos : 0,8 cm', `${fr(r.g.diametre, 1)} cm`],
      ['lympho', Activity, 'Lymphocytes', 'multiplication, 100 % au maximum', `${fr(100 * r.g.lymphocytes, 0)} %`],
      ['mesures', HeartPulse, 'Mesures', r.releves.length ? `dernière : jour ${r.releves.at(-1).t}, ${fr(r.releves.at(-1).d, 1)} cm` : 'aucune', `${r.releves.length}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'corps' && (
        <>
          <Choix id="voyageur" nom="Globule suivi" valeur={m.voyageur} options={Object.entries(M.VOYAGES).map(([k, v]) => [k, v.nom])} onChange={a.voyageur} />
          <Curseur id="voyage" nom="Voyage" valeur={m.u} texte={`${fr(100 * m.u, 0)} %`} min={0} max={1} pas={0.01} onChange={a.placer} />
          {M.LISTE_ORGANES.map((o) => <Choix key={o} id={`role-${o}`} nom={M.ORGANES[o].nom} valeur={m.tri[o] ?? ''} options={[['', 'choisis…'], ['primaire', 'organe primaire'], ['secondaire', 'organe secondaire']]} onChange={(f) => f && a.trier(o, f)} />)}
        </>
      )}
      {m.poste === 'comptage' && (
        <>
          <Choix id="patient" nom="Tube de sang" valeur={m.patient} options={M.LISTE_PATIENTS.map((p) => [p, M.PATIENTS[p].nom])} onChange={a.patient} />
          <Curseur id="lympho" nom="Lymphocytes, case 1" valeur={m.l} texte={fr(m.l, 0)} min={0} max={20} pas={1} onChange={(l) => a.compte({ l })} />
          <Curseur id="phago" nom="Phagocytes, case 1" valeur={m.p} texte={fr(m.p, 0)} min={0} max={20} pas={1} onChange={(p) => a.compte({ p })} />
          <Choix id="bilan" nom="Ta conclusion" valeur={m.bilans[m.patient] ?? ''} options={[['', 'choisis…'], ...Object.entries(M.NOM_BILAN)]} onChange={(b) => b && a.conclure(b)} />
        </>
      )}
      {m.poste === 'greffe' && (
        <>
          <Choix id="rayons" nom="Moelle rouge" valeur={m.lot.rayons ? 'oui' : 'non'} options={OUI('détruite par des rayons', 'intacte')} onChange={(v) => a.lot({ rayons: v === 'oui' })} />
          <Choix id="greffe" nom="Greffe de moelle" valeur={m.lot.moelle ? 'oui' : 'non'} options={OUI('oui', 'non')} onChange={(v) => a.lot({ moelle: v === 'oui' })} />
          <Choix id="thymus" nom="Thymus" valeur={m.lot.thymus ? 'oui' : 'non'} options={OUI('présent', 'ôté à la naissance')} onChange={(v) => a.lot({ thymus: v === 'oui' })} />
          <Curseur id="jour" nom="Jour" valeur={Math.round(m.j)} texte={fr(m.j, 0)} min={0} max={M.DUREE_GREFFE} pas={1} onChange={a.jour} />
        </>
      )}
      {m.poste === 'ganglion' && (
        <>
          <Choix id="gorge" nom="Gorge" valeur={m.malade ? 'oui' : 'non'} options={OUI('angine due à une bactérie', 'saine')} onChange={(v) => a.gorge(v === 'oui')} />
          <Curseur id="temps" nom="Jour" valeur={m.t} texte={fr(m.t, 1)} min={0} max={M.DUREE_GANGLION} pas={0.5} onChange={a.temps} />
          <Choix id="partie" nom="Partie du ganglion" valeur={m.partie} options={[['', 'choisis…'], ...Object.entries(M.PARTIES).map(([k, p]) => [k, p.nom])]} onChange={(p) => p && a.partie(p)} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Naître, devenir actif, monter la garde',
  schema: () => (
    <>
      <svg viewBox="0 0 220 132" className="gf-schema" role="img" aria-label="Les globules blancs naissent dans la moelle rouge. Les lymphocytes B y deviennent actifs, les lymphocytes T deviennent actifs dans le thymus. Tous passent par le sang et gagnent les ganglions, la rate et les amygdales.">
        <rect x="4" y="40" width="58" height="52" rx="8" fill="#f8dcd7" stroke="#b3261e" strokeWidth="1.4" /><text x="33" y="63" fontSize="9.5" fontWeight="800" fill="#7d1712" textAnchor="middle">Moelle</text><text x="33" y="76" fontSize="9.5" fontWeight="800" fill="#7d1712" textAnchor="middle">rouge</text>
        <rect x="82" y="8" width="56" height="34" rx="8" fill="#f8dcd7" stroke="#b3261e" strokeWidth="1.4" /><text x="110" y="29" fontSize="9.5" fontWeight="800" fill="#7d1712" textAnchor="middle">Thymus</text>
        <rect x="154" y="34" width="62" height="64" rx="8" fill="#e2f3dc" stroke="#2f7d32" strokeWidth="1.4" /><text x="185" y="55" fontSize="9.5" fontWeight="800" fill="#1d5320" textAnchor="middle">Ganglions</text><text x="185" y="70" fontSize="9.5" fontWeight="800" fill="#1d5320" textAnchor="middle">Rate</text><text x="185" y="85" fontSize="9.5" fontWeight="800" fill="#1d5320" textAnchor="middle">Amygdales</text>
        <path d="M50 38L78 26M140 26L152 40" stroke="#d9701a" strokeWidth="2.6" fill="none" /><path d="M62 72H150" stroke="#2f72d0" strokeWidth="2.6" /><path d="M78 26l-8 0l4 6zM152 40l-3-8l-6 5zM152 72l-8-5v10z" fill="#44546e" /><text x="58" y="24" fontSize="10" fontWeight="800" fill="#c2620f">T</text><text x="106" y="67" fontSize="10" fontWeight="800" fill="#1f5cb5" textAnchor="middle">B</text>
        <text x="70" y="112" fontSize="9" fontWeight="700" fill="#7d1712" textAnchor="middle">organes primaires</text><text x="185" y="112" fontSize="9" fontWeight="700" fill="#1d5320" textAnchor="middle">secondaires</text>
      </svg>
      <p className="gd-note">Entre deux organes, les globules blancs voyagent dans le sang.</p>
    </>
  ),
  libre: 'Mode libre : cherche le jour où la souris greffée retrouve de bonnes défenses.',
});
