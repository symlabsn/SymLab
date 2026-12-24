'use client';
// Kit « De l'écharde aux anticorps » : plaie et inflammation, phagocytose, sérums, courbe d'anticorps (SVT 3e, L7).
import dynamic from 'next/dynamic';
import { Activity, Bug, Check, Clock, Droplet, Droplets, FlaskConical, ListOrdered, Pause, Play, RotateCcw, Shield, Syringe, TestTube, Thermometer, Users } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/immunite/modele';
import { direMilliers, moteurImmunite } from '@/lab-engine/models/immunite/moteur';
import Vue2D from '../immunite/Vue2D';
import { COULEUR } from '../immunite/noms';
import { useTic } from '../paillasse/horloge';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../immunite/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['plaie', 'Une écharde dans la peau'], ['phago', 'Le globule blanc géant'], ['serums', 'Sérums et antigènes'], ['courbe', 'La souris et ses anticorps']];
const OBJET = { plaie: 'peau-coupee', phago: 'polynucleaire-geant', serums: 'plaque-serums', courbe: 'souris-immunisee' };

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
    suivre: () => faire(M.suivrePlaie, 'peau-coupee'),
    heure: (t) => faire((m) => M.placerHeure(m, t), 'peau-coupee'),
    laver: () => faire(M.laver, 'antiseptique-plaie'),
    nouvelle: () => faire(M.recommencerPlaie, 'peau-coupee'),
    defenses: (d) => faire((m) => M.choisirDefenses(m, d), 'peau-coupee'),
    ranger: (e) => faire((m) => M.ranger(m, e), 'peau-coupee'),
    verifier: () => faire(M.verifierOrdre, 'peau-coupee'),
    film: () => faire(M.suivrePhago, 'polynucleaire-geant'),
    placer: (s) => faire((m) => M.placerFilm(m, s), 'polynucleaire-geant'),
    nommer: (p) => faire((m) => M.nommer(m, p), 'polynucleaire-geant'),
    serum: (s) => faire((m) => M.choisirSerum(m, s), 'serums-souris'),
    microbe: (x) => faire((m) => M.choisirMicrobe(m, x), 'serums-souris'),
    puits: (s, x) => faire((m) => M.choisirMicrobe(M.choisirSerum(m, s), x), 'plaque-serums'),
    melanger: () => faire(M.melanger, 'plaque-serums'),
    vider: () => faire(M.viderPlaque, 'plaque-serums'),
    avis: (a) => faire((m) => M.conclure(m, a), 'serums-souris'),
    injecter: () => faire(M.injecter, 'seringues-antigenes'),
    rappel: (x) => faire((m) => M.choisirRappel(m, x), 'seringues-antigenes'),
    jours: () => faire(M.suivreJours, 'souris-immunisee'),
    jour: (j) => faire((m) => M.placerJour(m, j), 'souris-immunisee'),
    prelever: () => faire(M.prelever, 'souris-immunisee'),
    souris: () => faire(M.nouvelleSouris, 'souris-immunisee'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurImmunite,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    if (m.poste === 'plaie') return [['suivre', m.marche ? 'Pause' : m.t > 0 ? 'Continuer' : 'Laisser passer le temps', m.marche ? Pause : Play, a.suivre, m.marche], ['laver', 'Laver et désinfecter', Droplet, a.laver, m.lave !== null], ['nouvelle', 'Nouvelle écharde', RotateCcw, a.nouvelle], '|', ['verifier', 'Vérifier l’ordre', Check, a.verifier, r.juste]];
    if (m.poste === 'phago') return [['film', m.marche ? 'Pause' : 'Lancer le film', m.marche ? Pause : Play, a.film, m.marche], '|', ...[['contact', 'Contact', 0.27], ['dedans', 'Entrée', 0.48], ['poche', 'Dans la poche', 0.72], ['sortie', 'Sortie', 0.94]].map(([id, t, s]) => [id, t, Bug, () => a.placer(s), Math.abs(m.s - s) < 0.01])];
    if (m.poste === 'serums') return [['melanger', 'Mélanger', FlaskConical, a.melanger, r.amas !== null], ['vider', 'Nettoyer la plaque', RotateCcw, a.vider]];
    return [['injecter', m.injecte ? 'Deuxième injection' : 'Première injection', Syringe, a.injecter, m.jour2 !== null], ['jours', m.marche ? 'Pause' : 'Laisser passer les jours', m.marche ? Pause : Play, a.jours, m.marche], ['prelever', 'Prélever du sang', TestTube, a.prelever], '|', ['souris', 'Nouvelle souris', RotateCcw, a.souris]];
  },
  frise: ({ m, r }) => [{ plaie: 'Que se passe-t-il sous la peau après une piqûre d’écharde ?', phago: 'Comment un globule blanc élimine-t-il un microbe ?', serums: 'Un anticorps agit-il contre tous les microbes ?', courbe: 'L’organisme se souvient-il d’un antigène ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'plaie')
      return [
        ['microbes', Bug, 'Microbes', m.lave === null ? 'plaie non lavée' : `plaie lavée à ${fr(m.lave, 0)} h`, r.p.microbes < 0.05 ? '0' : `${direMilliers(r.p.microbes)} milliers`],
        ['globules', Shield, 'Globules blancs', 'arrivés dans la plaie', `${fr(r.p.globules * 100, 0)} %`],
        ['peau', Thermometer, 'Peau autour', 'au repos : 33 °C', `${fr(r.temperature, 1)} °C`],
        ['etapes', ListOrdered, 'Étapes', m.ordreVu ? (r.juste ? 'dans le bon ordre' : 'à corriger') : 'touche les étiquettes', `${m.ordre.length} / 5`],
      ];
    if (m.poste === 'phago')
      return [
        ['film', Clock, 'Film', r.phase === 'approche' ? 'approche du microbe' : 'une étape est à nommer', `${fr(m.s * 100, 0)} %`],
        ['etapes', ListOrdered, 'Étapes bien nommées', 'adhésion, ingestion, digestion, rejet', `${r.noms} / 4`],
      ];
    if (m.poste === 'serums')
      return [
        ['melange', FlaskConical, 'Mélange', `${M.SERUMS[m.serum].nom}, microbe ${m.microbe}`, r.amas === null ? 'à faire' : r.amas ? 'amas' : 'pas d’amas'],
        ['plaque', TestTube, 'Plaque', 'puits remplis', `${m.melanges.length} / 8`],
        ['mystere', Users, 'Sérum mystère', 'la souris a rencontré…', m.avis ? { X: 'X', Y: 'Y', aucun: 'aucun' }[m.avis] + (r.avis ? ' ✓' : ' ?') : '?'],
      ];
    return [
      ['jour', Clock, 'Temps', m.jour2 === null ? (m.injecte ? 'une injection de X' : 'pas encore d’injection') : `deuxième injection : jour ${m.jour2}`, m.injecte ? `jour ${Math.round(m.j)}` : '—'],
      ['antix', Droplets, 'Anticorps anti-X', 'unités arbitraires', `${fr(r.ac.x, 1)} UA`],
      ['antiy', Droplets, 'Anticorps anti-Y', 'unités arbitraires', `${fr(r.ac.y, 1)} UA`],
      ['sang', Activity, 'Prélèvements', r.releves.length ? `dernier : jour ${r.releves.at(-1).j}, ${fr(r.releves.at(-1).x, 1)} UA` : 'aucun', `${r.releves.length}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'plaie' && (
        <>
          <Choix id="defenses" nom="Personne" valeur={m.defenses} options={[['normales', 'en bonne santé'], ['faibles', 'très peu de globules blancs']]} onChange={a.defenses} />
          <Curseur id="heures" nom="Temps" valeur={m.t} texte={`${fr(m.t, 0)} h`} min={0} max={M.DUREE_PLAIE} pas={0.5} onChange={a.heure} />
          <Choix id="etape" nom="Étape suivante" valeur="" options={[['', m.ordre.length === 5 ? 'liste complète' : `étape ${m.ordre.length + 1}…`], ...['dilatation', 'phagocytose', 'entree', 'sortie', 'alerte'].map((x) => [x, `${m.ordre.includes(x) ? 'retirer : ' : ''}${M.NOM_ETAPE[x]}`])]} onChange={(x) => x && a.ranger(x)} />
        </>
      )}
      {m.poste === 'phago' && (
        <>
          <Curseur id="film" nom="Avancer le film" valeur={m.s} texte={`${fr(m.s * 100, 0)} %`} min={0} max={1} pas={0.01} onChange={a.placer} />
          <Choix id="nom" nom="Nom de l’étape" valeur={m.noms[M.phaseDe(m.s)] ?? ''} options={[['', 'choisis…'], ...['digestion', 'adhesion', 'rejet', 'ingestion'].map((x) => [x, M.NOM_PHASE[x].nom])]} onChange={(x) => x && a.nommer(x)} />
        </>
      )}
      {m.poste === 'serums' && (
        <>
          <Choix id="serum" nom="Sérum" valeur={m.serum} options={M.LISTE_SERUMS.map((s) => [s, M.SERUMS[s].nom])} onChange={a.serum} />
          <Choix id="microbe" nom="Microbe" valeur={m.microbe} options={[['X', 'X, antigènes pointus'], ['Y', 'Y, antigènes ronds']]} onChange={a.microbe} />
          <Choix id="avis" nom="La souris mystère a rencontré" valeur={m.avis} options={[['', 'choisis…'], ['X', 'l’antigène X'], ['Y', 'l’antigène Y'], ['aucun', 'aucun des deux']]} onChange={(x) => x && a.avis(x)} />
        </>
      )}
      {m.poste === 'courbe' && (
        <>
          <Choix id="rappel" nom="Deuxième injection" valeur={m.rappel} options={[['X', 'encore X'], ['Y', 'Y seulement'], ['XY', 'X et Y ensemble']]} onChange={a.rappel} />
          <Curseur id="jour" nom="Jour" valeur={Math.round(m.j)} texte={fr(m.j, 0)} min={m.jour2 ?? 0} max={M.DUREE_COURBE} pas={1} onChange={a.jour} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Deux lignes de défense',
  schema: () => (
    <>
      <svg viewBox="0 0 220 132" className="gf-schema" role="img" aria-label="Première défense : inflammation et phagocytose, en quelques heures, contre tous les microbes. Seconde défense : anticorps, en plusieurs jours, contre un seul antigène, avec mémoire.">
        <rect x="4" y="6" width="212" height="54" rx="8" fill="#ece6fa" stroke="#7c6bc0" strokeWidth="1.4" /><circle cx="30" cy="33" r="17" fill="#dfe3ff" stroke="#7c6bc0" strokeWidth="1.4" /><g fill={COULEUR.globule}><circle cx="23" cy="30" r="5" /><circle cx="31" cy="25" r="5" /><circle cx="37" cy="34" r="5" /></g><circle cx="29" cy="41" r="3" fill={COULEUR.microbe} />
        <text x="54" y="22" fontSize="10" fontWeight="800" fill="#43217a">Tout de suite : globules blancs</text><text x="54" y="36" fontSize="9" fill="#16203a">en quelques heures</text><text x="54" y="49" fontSize="9" fill="#16203a">contre tous les microbes</text>
        <rect x="4" y="70" width="212" height="56" rx="8" fill="#e4effd" stroke="#1f5fd0" strokeWidth="1.4" /><path d="M30 118V100M30 100L19 84M30 100L41 84" stroke="#2f7fd8" strokeWidth="5" strokeLinecap="round" fill="none" />
        <text x="54" y="86" fontSize="10" fontWeight="800" fill="#123f91">Ensuite : anticorps</text><text x="54" y="100" fontSize="9" fill="#16203a">en plusieurs jours</text><text x="54" y="113" fontSize="9" fill="#16203a">contre un seul antigène, avec mémoire</text>
      </svg>
      <p className="gd-note">Les deux défenses travaillent ensemble.</p>
    </>
  ),
  libre: 'Mode libre : change le jour de la deuxième injection et cherche le meilleur écart entre les deux.',
});
