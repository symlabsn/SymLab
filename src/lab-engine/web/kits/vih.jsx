'use client';
// Kit « Le VIH et nos défenses » : cycle du virus, évolution sur douze ans, test de dépistage, situations et prévention (SVT 3e, L11).
import dynamic from 'next/dynamic';
import { Activity, Baby, Ban, Bug, Calendar, Check, Clock, Droplet, FlaskConical, Heart, Pause, Pill, Play, RotateCcw, Shield, SkipForward, StepForward, TriangleAlert, Users, X } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/vih/modele';
import { charge, moteurVih, quand } from '@/lab-engine/models/vih/moteur';
import Vue2D from '../vih/Vue2D';
import { useTic } from '../paillasse/horloge';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../vih/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['cellule', 'Le virus et les cellules'], ['evolution', 'Douze ans de suivi'], ['depistage', 'Le dépistage'], ['situations', 'Les situations']];
const OBJET = { cellule: 'maquette-vih', evolution: 'ecran-suivi', depistage: 'cassette-test', situations: 'presentoir-situations' };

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
    voir: (quoi) => o.voir(quoi),
    cellule: (c) => faire((m) => M.choisirCellule(m, c), M.recepteur(c) ? 'lymphocyte-t4' : 'cellules-temoins'),
    avancer: () => faire(M.avancer, 'maquette-vih'),
    cycle: () => faire(M.cycleEntier, 'maquette-vih'),
    suivre: () => faire(M.suivre, 'ecran-suivi'),
    commencer: () => faire(M.commencer, 'boite-traitement'),
    arreter: () => faire(M.arreter, 'boite-traitement'),
    nouveau: () => faire(M.nouveauSuivi, 'ecran-suivi'),
    an: (t) => faire((m) => M.placerAn(m, t), 'ecran-suivi'),
    personne: (p) => faire((m) => M.choisirPersonne(m, p), 'cassette-test'),
    rdv: (k) => faire((m) => M.choisirRdv(m, k), 'cassette-test'),
    sang: () => faire(M.deposerSang, 'cassette-test'),
    tampon: () => faire(M.verserTampon, 'minuteur-test'),
    lire: (l) => faire((m) => M.lire(m, l), 'cassette-test'),
    regarder: (s) => faire((m) => M.regarder(m, s), 'presentoir-situations'),
    suivante: () => faire(M.situationSuivante, 'presentoir-situations'),
    classer: (v) => faire((m) => M.classer(m, v), 'presentoir-situations'),
    proteger: (b) => faire((m) => M.proteger(m, b), 'affiche-protections'),
    nouveauTri: () => faire(M.nouveauTri, 'presentoir-situations'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
const jeu = (m) => (m.marche ? Pause : Play);
export default fabriquerKit({
  moteur: moteurVih,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'cellule') return [['avancer', 'Étape suivante', StepForward, a.avancer], ['cycle', 'Tout le cycle', SkipForward, a.cycle], '|', ...M.LISTE_CELLULES.map((c) => [`cellule-${c}`, M.CELLULES[c][0].toUpperCase() + M.CELLULES[c].slice(1), { rouge: Droplet, peau: Shield, B: Activity, T4: Users }[c], () => a.cellule(c), m.cellule === c])];
    if (m.poste === 'evolution') return [['suivre', m.marche ? 'Pause' : 'Laisser passer le temps', jeu(m), a.suivre, m.marche], '|', ['commencer', 'Commencer le traitement', Pill, a.commencer, M.traite(m.t, m.debut, m.arret)], ['arreter', 'Arrêter le traitement', Ban, a.arreter], '|', ['nouveau', 'Nouveau suivi', RotateCcw, a.nouveau]];
    if (m.poste === 'depistage') return [['sang', 'Goutte de sang', Droplet, a.sang, m.sang], ['tampon', 'Ajouter le liquide', FlaskConical, a.tampon, m.tampon], '|', ['positif', 'Lire : séropositif (C et T)', Check, () => a.lire('positif')], ['negatif', 'Lire : séronégatif (C seule)', X, () => a.lire('negatif')], ['nul', 'Lire : test non valable', TriangleAlert, () => a.lire('nul')], '|', ['rdv', m.rdv ? 'Revenir à aujourd’hui' : 'Trois mois plus tard', Calendar, () => a.rdv(m.rdv ? 0 : 1), !!m.rdv]];
    return [['suivante', 'Situation suivante', StepForward, a.suivante], '|', ...M.LISTE_VOIES.map((v) => [`voie-${v}`, M.VOIES[v][0].toUpperCase() + M.VOIES[v].slice(1), { sang: Droplet, sexe: Heart, mere: Baby, aucun: Check }[v], () => a.classer(v), m.classes[m.vue] === v]), '|', ['nouveauTri', 'Recommencer', RotateCcw, a.nouveauTri]];
  },
  frise: ({ m, r }) => [{ cellule: 'Quelle cellule le virus attaque-t-il ?', evolution: 'Que deviennent les défenses ?', depistage: 'Comment savoir ?', situations: 'Risque ou idée fausse ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'cellule')
      return [
        ['cible', Users, 'Cellule', r.fixe ? 'elle porte le bon récepteur' : 'aucun récepteur à la bonne forme', M.CELLULES[m.cellule].replace('cellule de la peau', 'peau')],
        ['etape', Activity, 'Étape', r.fixe ? `${r.etape + 1} sur ${M.ETAPES.length}` : m.x >= 1 ? 'le virus repart' : 'le virus arrive', r.fixe ? M.ETAPES[r.etape] : m.x >= 1 ? 'Pas de fixation' : 'Approche'],
        ['essais', Check, 'Cellules essayées', m.essais.length ? m.essais.map((c) => M.CELLULES[c]).join(', ') : 'aucune pour le moment', `${m.essais.length} / 4`],
        ['copies', Bug, 'Virus fabriqués', 'par une seule cellule', r.fixe && r.etape >= 4 ? `${M.COPIES}` : '0'],
      ];
    if (m.poste === 'evolution')
      return [
        ['temps', Clock, 'Temps', m.debut === null ? 'sans traitement' : `traitement à l’année ${fr(m.debut, 1)}`, m.t ? quand(m.t) : 'début'],
        ['t4', Shield, 'Lymphocytes T4', `sida sous ${M.SEUIL_SIDA} par mm³`, `${fr(r.T, 0)} /mm³`],
        ['virus', Bug, 'Virus dans le sang', r.transmet ? 'le virus peut être transmis' : m.t ? 'indétectable : pas de transmission' : 'par millilitre', m.t ? `${charge(r.V)} /mL` : '0'],
        ['anticorps', Activity, 'Anticorps anti-VIH', r.positif ? 'séropositif' : 'test encore négatif', `${fr(r.A, 0)} %`],
      ];
    if (m.poste === 'depistage')
      return [
        ['personne', Users, M.PERSONNES[m.personne].nom, M.PERSONNES[m.personne].dit, m.rdv ? '3 mois après' : 'aujourd’hui'],
        ['temps', Clock, 'Minuteur', 'lire à quinze minutes', `${fr(m.mn, 0)} min`],
        ['bandes', Activity, 'Bandes', 'C : contrôle, T : anticorps anti-VIH', !r.lisible ? 'attends' : r.bandeC ? (r.bandeT ? 'C et T' : 'C seule') : 'aucune'],
        ['statuts', Check, 'Résultats sûrs', `${r.cassettes} cassette${r.cassettes > 1 ? 's' : ''} utilisée${r.cassettes > 1 ? 's' : ''}`, `${r.statuts.length} / 4`],
      ];
    return [
      ['vue', TriangleAlert, 'Situation', M.SITUATIONS[m.vue].nom, M.SITUATIONS[m.vue].court],
      ['classes', Check, 'Classées', 'risque et voie de transmission', `${r.classes} / 9`],
      ['barrieres', Shield, 'Protections', 'une pour chaque situation à risque', `${r.barrieres} / 5`],
      ['rates', X, 'Erreurs', 'idées fausses à corriger', `${m.rates}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'cellule' && <Choix id="cellule" nom="Cellule" valeur={m.cellule} options={M.LISTE_CELLULES.map((c) => [c, M.CELLULES[c]])} onChange={a.cellule} />}
      {m.poste === 'evolution' && <Curseur id="an" nom="Temps" valeur={m.t} texte={`année ${fr(m.t, 1)}`} min={0} max={M.DUREE} pas={0.25} onChange={a.an} />}
      {m.poste === 'depistage' && (
        <>
          <Choix id="personne" nom="Personne" valeur={m.personne} options={M.LISTE_PERSONNES.map((p) => [p, `${M.PERSONNES[p].nom}, ${M.PERSONNES[p].dit}`])} onChange={a.personne} />
          <Choix id="rdv" nom="Rendez-vous" valeur={`${m.rdv}`} options={[['0', 'aujourd’hui'], ['1', 'trois mois plus tard']]} onChange={(v) => a.rdv(+v)} />
        </>
      )}
      {m.poste === 'situations' && (
        <>
          <Choix id="vue" nom="Situation" valeur={m.vue} options={M.LISTE_SITUATIONS.map((s) => [s, M.SITUATIONS[s].nom])} onChange={a.regarder} />
          <Choix id="voie" nom="Risque" valeur={m.classes[m.vue] ?? ''} options={[['', 'choisis…'], ...M.LISTE_VOIES.map((v) => [v, M.VOIES[v]])]} onChange={(v) => v && a.classer(v)} />
          <Choix id="barriere" nom="Protection" valeur={m.barrieres[m.vue] ?? ''} options={[['', 'choisis…'], ...M.LISTE_BARRIERES.map((b) => [b, M.BARRIERES[b]])]} onChange={(b) => b && a.proteger(b)} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Séropositif ou malade du sida ?',
  schema: () => (
    <>
      <svg viewBox="0 0 220 128" className="gf-schema" role="img" aria-label="Séronégatif : pas d’anticorps anti-VIH. Séropositif : des anticorps anti-VIH, souvent aucun signe. Sida : moins de 200 T4 par millimètre cube, des maladies opportunistes.">
        {[['Séronégatif', 'aucun anticorps anti-VIH', 'à confirmer si le risque est récent', '#1f8f52'], ['Séropositif', 'des anticorps anti-VIH dans le sang', 'souvent aucun signe visible', '#c27d00'], ['Sida', 'moins de 200 T4 par mm³', 'maladies opportunistes', '#c2341d']].map(([t, u, v, c], i) => <g key={t}><rect x="4" y={4 + i * 42} width="212" height="37" rx="8" fill="#fff" stroke={c} strokeWidth="1.6" /><rect x="4" y={4 + i * 42} width="64" height="37" rx="8" fill={c} /><text x="36" y={26 + i * 42} fontSize="9.6" fontWeight="800" fill="#fff" textAnchor="middle">{t}</text><text x="74" y={19 + i * 42} fontSize="8" fontWeight="800" fill="#10233f">{u}</text><text x="74" y={33 + i * 42} fontSize="8" fontWeight="600" fill="#44546e">{v}</text></g>)}
      </svg>
      <p className="gd-note">VIH : le virus. Sida : la maladie qui apparaît quand les défenses sont détruites.</p>
    </>
  ),
  libre: 'Mode libre : que se passe-t-il si une personne arrête son traitement parce qu’elle se sent bien ?',
});
