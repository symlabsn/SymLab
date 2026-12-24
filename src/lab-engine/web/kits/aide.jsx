'use client';
// Kit « Vaccin, sérum ou antibiotique ? » : calendrier de vaccins, sérum contre vaccin, antibiogramme, traitement jour par jour (SVT 3e, L10).
import dynamic from 'next/dynamic';
import { Activity, Bug, Calendar, Check, Clock, FlaskConical, Pause, Pill, Play, RotateCcw, Ruler, Shield, Syringe, Thermometer, Users } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/aide/modele';
import { foule, moteurAide } from '@/lab-engine/models/aide/moteur';
import Vue2D from '../aide/Vue2D';
import { useTic } from '../paillasse/horloge';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../aide/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['vaccin', 'Le calendrier de vaccins'], ['serum', 'Sérum ou vaccin ?'], ['antibiogramme', 'L’antibiogramme'], ['traitement', 'Le traitement']];
const OBJET = { vaccin: 'carnet-vaccins', serum: 'cheval-serum', antibiogramme: 'boite-antibiogramme', traitement: 'pilulier-semaine' };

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
    mois: (t) => faire((m) => M.placerMois(m, t), 'ecran-anticorps'),
    vacciner: () => faire(M.vacciner, 'carnet-vaccins'),
    temps: () => faire(M.laisserPasser, 'ecran-anticorps'),
    rencontrer: () => faire(M.rencontrer, 'ecran-anticorps'),
    nouveau: () => faire(M.nouveauSuivi, 'carnet-vaccins'),
    preparer: () => faire(M.preparer, o.m().prep >= 2 ? 'flacon-serum' : 'cheval-serum'),
    soin: (s) => faire((m) => M.choisirSoin(m, s), 'flacon-serum'),
    suivre: () => faire((m) => (m.poste === 'serum' ? M.suivreSoin(m) : M.suivreCure(m)), o.m().poste === 'serum' ? 'ecran-anticorps' : 'thermometre-malade'),
    jour: (j) => faire((m) => (m.poste === 'serum' ? M.placerJour(m, j) : M.placerCure(m, j))),
    souche: (s) => faire((m) => M.choisirSouche(m, s), 'boite-antibiogramme'),
    poser: (d) => faire((m) => M.poser(m, d), 'boite-antibiogramme'),
    poserTous: () => faire(M.poserTous, 'boite-antibiogramme'),
    incuber: () => faire(M.incuber, 'boite-antibiogramme'),
    viser: (d) => faire((m) => M.viserDisque(m, d), 'regle-zones'),
    pied: (x) => faire((m) => M.reglerPied(m, x), 'regle-zones'),
    mesurer: () => faire(M.mesurerZone, 'regle-zones'),
    prescrire: (x) => faire((m) => M.prescrire(m, x), 'boite-antibiogramme'),
    germe: (g) => faire((m) => M.choisirGerme(m, g), 'thermometre-malade'),
    prise: (i) => faire((m) => M.basculerPrise(m, i), 'pilulier-semaine'),
    prises: (k) => faire((m) => M.reglerPrises(m, k), 'pilulier-semaine'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
const jeu = (m) => (m.marche ? Pause : Play);
export default fabriquerKit({
  moteur: moteurAide,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'vaccin') return [['vacciner', 'Faire une dose', Syringe, a.vacciner], ['temps', m.marche && m.contact === null ? 'Pause' : 'Laisser passer le temps', jeu(m), a.temps, m.marche], ['rencontrer', 'Le microbe arrive', Bug, a.rencontrer], '|', ['nouveau', 'Nouveau suivi', RotateCcw, a.nouveau]];
    if (m.poste === 'serum') return [...(m.prep < 4 ? [['preparer', M.ETAPES_SERUM[m.prep], FlaskConical, a.preparer]] : []), ['suivre', m.marche ? 'Pause' : 'Suivre 60 jours', jeu(m), a.suivre, m.marche], '|', ...M.LISTE_SOINS.map((s) => [`soin-${s}`, s === 'rien' ? 'Aucun soin' : M.SOINS[s][0].toUpperCase() + M.SOINS[s].slice(1), { rien: Users, serum: Shield, vaccin: Syringe, deux: Check }[s], () => a.soin(s), m.soin === s])];
    if (m.poste === 'antibiogramme') return [['poserTous', 'Poser les six disques', Pill, a.poserTous, m.poses.length === 6], ['incuber', m.marche ? 'Pause' : 'Incuber 24 h', jeu(m), a.incuber, m.marche], ['mesurer', 'Mesurer la zone', Ruler, a.mesurer], '|', ...M.LISTE_SOUCHES.map((s) => [`souche-${s}`, `Boîte de ${M.SOUCHES[s].nom}`, Users, () => a.souche(s), m.souche === s])];
    return [['suivre', m.marche ? 'Pause' : 'Suivre 14 jours', jeu(m), a.suivre, m.marche], '|', ...[[7, '7 jours'], [3, '3 jours'], [0, 'Aucune prise']].map(([k, t]) => [`prises${k}`, t, Pill, () => a.prises(k), M.nbPrises(m.prises) === k]), '|', ['bacterie', 'Angine (bactérie)', Bug, () => a.germe('bacterie'), m.germe === 'bacterie'], ['virus', 'Rhume (virus)', Activity, () => a.germe('virus'), m.germe === 'virus']];
  },
  frise: ({ m, r }) => [{ vaccin: 'Quand faut-il faire les rappels ?', serum: 'Que donner après une blessure ?', antibiogramme: 'Quel antibiotique est efficace ?', traitement: 'Pourquoi aller jusqu’au bout ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'vaccin')
      return [
        ['taux', Activity, 'Anticorps', `seuil de protection : ${M.SEUIL} UA`, `${fr(r.taux, 0)} UA`],
        ['mois', Calendar, 'Temps', `${m.doses.length} dose${m.doses.length > 1 ? 's' : ''} : ${m.doses.length ? m.doses.map((d) => fr(d, 1)).join(', ') : 'aucune'}`, `mois ${fr(m.t, 1)}`],
        ['jours', Thermometer, 'Maladie', m.contact === null ? 'le microbe n’est pas encore arrivé' : `microbe au mois ${fr(m.contact, 1)}`, m.contact === null ? '…' : `${r.jours} jour${r.jours > 1 ? 's' : ''}`],
        ['memoire', Shield, 'Mémoire', 'doses qui ont laissé une mémoire', `${r.memoires} / 3`],
      ];
    if (m.poste === 'serum')
      return [
        ['jour', Clock, 'Temps', `soin : ${M.SOINS[m.soin]}`, `jour ${fr(m.j, 0)}`],
        ['passif', Shield, 'Anticorps reçus', 'du sérum : immunité passive', `${fr(r.passif, 0)} UA`],
        ['actif', Activity, 'Anticorps fabriqués', 'après le vaccin : immunité active', `${fr(r.actif, 0)} UA`],
        ['suivis', Check, 'Soins suivis', m.soins.length ? m.soins.map((s) => M.SOINS[s]).join(', ') : 'aucun suivi complet', `${m.soins.length} / 4`],
      ];
    if (m.poste === 'antibiogramme')
      return [
        ['patient', Users, 'Patient', M.SOUCHES[m.souche].signe, M.SOUCHES[m.souche].nom],
        ['etuve', Clock, 'À l’étuve', '37 °C pendant 24 h', `${fr(m.h, 0)} h`],
        ['zone', Ruler, m.disque === 'T' ? 'Disque témoin' : `Antibiotique ${m.disque}`, r.mesure ? (m.disque === 'T' ? 'aucune zone claire' : `bactérie : ${M.NOM_EFFET[M.effet(r.zone)]}`) : 'à mesurer', r.mesure ? `${r.zone} mm` : `${m.pied} mm ?`],
        ['justes', Check, 'Bons choix', `${m.rates} erreur${m.rates > 1 ? 's' : ''}`, `${r.justes.length} / 3`],
      ];
    return [
      ['jour', Clock, 'Temps', `${r.prises} prise${r.prises > 1 ? 's' : ''} sur 7`, `jour ${fr(m.d, 0)}`],
      ['fievre', Thermometer, 'Température', r.T >= 37.8 ? 'fièvre' : 'pas de fièvre', `${fr(r.T, 1)} °C`],
      ['microbes', Bug, m.germe === 'virus' ? 'Virus' : 'Bactéries', 'par millilitre', foule(r.n)],
      ['part', Pill, 'Peu sensibles', m.germe === 'virus' ? 'un virus n’est jamais sensible' : 'part des bactéries restantes', m.germe === 'virus' || r.n === 0 ? '…' : `${fr(r.part, r.part < 1 ? 3 : 0)} %`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'vaccin' && <Curseur id="mois" nom="Mois" valeur={m.t} texte={`mois ${fr(m.t, 1)}`} min={0} max={M.DUREE_VACCIN} pas={0.5} onChange={a.mois} />}
      {m.poste === 'serum' && (
        <>
          <Choix id="soin" nom="Soin donné" valeur={m.soin} options={M.LISTE_SOINS.map((s) => [s, M.SOINS[s]])} onChange={a.soin} />
          <Curseur id="jour" nom="Jour" valeur={m.j} texte={`jour ${fr(m.j, 0)}`} min={0} max={M.DUREE_SERUM} pas={1} onChange={a.jour} />
        </>
      )}
      {m.poste === 'antibiogramme' && (
        <>
          <Choix id="souche" nom="Patient" valeur={m.souche} options={M.LISTE_SOUCHES.map((s) => [s, `${M.SOUCHES[s].nom}, ${M.SOUCHES[s].signe}`])} onChange={a.souche} />
          <Choix id="disque" nom="Disque à mesurer" valeur={m.disque} options={M.LISTE_DISQUES.map((d) => [d, d === 'T' ? 'témoin' : `antibiotique ${d}`])} onChange={a.viser} />
          <Curseur id="pied" nom="Règle" valeur={m.pied} texte={`${m.pied} mm`} min={5} max={36} pas={1} onChange={a.pied} />
          <Choix id="choix" nom="Le plus efficace" valeur={m.choix[m.souche] ?? ''} options={[['', 'choisis…'], ...M.LISTE_ANTIBIO.map((x) => [x, `antibiotique ${x}`])]} onChange={(x) => x && a.prescrire(x)} />
        </>
      )}
      {m.poste === 'traitement' && (
        <>
          <Choix id="germe" nom="Maladie" valeur={m.germe} options={[['bacterie', 'angine, due à une bactérie'], ['virus', 'rhume, dû à un virus']]} onChange={a.germe} />
          <Curseur id="prises" nom="Jours de prise" valeur={M.nbPrises(m.prises)} texte={`${M.nbPrises(m.prises)} jours`} min={0} max={7} pas={1} onChange={a.prises} />
          <Curseur id="jour" nom="Jour" valeur={m.d} texte={`jour ${fr(m.d, 1)}`} min={0} max={M.DUREE_CURE} pas={0.5} onChange={a.jour} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Trois façons d’aider l’organisme',
  schema: () => (
    <>
      <svg viewBox="0 0 220 132" className="gf-schema" role="img" aria-label="Vaccin : on apporte un antigène inoffensif, l’effet est lent et durable. Sérum : on apporte des anticorps, l’effet est immédiat et court. Antibiotique : il détruit des bactéries.">
        {[['Vaccin', 'un antigène inoffensif', 'lent, durable : prévenir', '#1f62d6'], ['Sérum', 'des anticorps tout prêts', 'immédiat, court : soigner', '#b57d00'], ['Antibiotique', 'une substance contre les bactéries', 'jamais contre un virus', '#7a4bb0']].map(([t, u, v, c], i) => <g key={t}><rect x="4" y={4 + i * 43} width="212" height="38" rx="8" fill="#fff" stroke={c} strokeWidth="1.6" /><rect x="4" y={4 + i * 43} width="66" height="38" rx="8" fill={c} /><text x="37" y={27 + i * 43} fontSize="10" fontWeight="800" fill="#fff" textAnchor="middle">{t}</text><text x="78" y={20 + i * 43} fontSize="8.4" fontWeight="800" fill="#10233f">{u}</text><text x="78" y={34 + i * 43} fontSize="8.4" fontWeight="600" fill="#44546e">{v}</text></g>)}
      </svg>
      <p className="gd-note">UA : unité arbitraire, choisie pour comparer des taux d’anticorps.</p>
    </>
  ),
  libre: 'Mode libre : que se passe-t-il si un malade oublie une seule prise, au milieu de son traitement ?',
});
