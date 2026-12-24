'use client';
// Kit « Le voyage d'une roche » : paysage, cire, schéma du cycle (SVT 3e, L14).
import dynamic from 'next/dynamic';
import { ArrowDownToLine, ArrowUpFromLine, Check, CloudRain, Clock, FastForward, Flame, Grip, Hammer, Layers, Mountain, RotateCcw, Route, Shrink, Snowflake, Thermometer } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/cycle/modele';
import { moteurCycle } from '@/lab-engine/models/cycle/moteur';
import { useTic } from '../paillasse/horloge';
import { FAMILLE_COULEUR } from '../cycle/noms';
import Vue2D from '../cycle/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../cycle/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['voyage', 'Voyage dans la croûte'], ['cire', 'Le cycle en cire'], ['schema', 'Construire le schéma']];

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
    agir: (p) => faire((m) => M.agir(m, p), 'temoin-roche'),
    recommencer: () => faire(M.recommencer, 'temoin-roche'),
    raper: () => faire(M.raper, 'rape-cire'),
    presser: () => faire(M.presser, 'presse-vis'),
    chauffer: (T) => faire((m) => M.chauffer(m, T), 'bain-marie-cire'),
    force: (f) => faire((m) => M.forcer(m, f), 'presse-vis'),
    attendre: () => faire(M.attendre, 'bain-marie-cire'),
    crayons: () => faire(M.recommencerCire, 'crayons-cire'),
    fleche: (f) => faire((m) => M.choisirFleche(m, f), 'table-cycle'),
    carte: (c) => faire((m) => M.poserCarte(m, c), 'cartes-cycle'),
    verifier: () => faire(M.verifier, 'cartes-cycle'),
    vider: () => faire(M.viderSchema, 'cartes-cycle'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
const cap = (t) => t[0].toUpperCase() + t.slice(1);
export default fabriquerKit({
  moteur: moteurCycle,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'voyage')
      return [
        ['refroidir', 'Refroidir en profondeur', Snowflake, () => a.agir('refroidir')],
        ['jaillir', 'Faire jaillir', ArrowUpFromLine, () => a.agir('jaillir')],
        ['fondre', 'Fondre', Flame, () => a.agir('fondre')],
        '|',
        ['soulever', 'Soulever', Mountain, () => a.agir('soulever')],
        ['eroder', 'Éroder et transporter', CloudRain, () => a.agir('eroder')],
        ['enfouir', 'Tasser et cimenter', ArrowDownToLine, () => a.agir('enfouir')],
        ['serrer', 'Pression et chaleur', Shrink, () => a.agir('serrer')],
        '|',
        ['recommencer', 'Repartir du magma', RotateCcw, a.recommencer],
      ];
    if (m.poste === 'cire')
      return [
        ['raper', 'Râper', Grip, a.raper],
        ['presser', 'Presser', Hammer, a.presser],
        '|',
        ['tiede', 'Tiédir à 45 °C', Thermometer, () => a.chauffer(45), m.consigne === 45],
        ['chaud', 'Chauffer à 70 °C', Flame, () => a.chauffer(70), m.consigne === 70],
        ['froid', 'Laisser refroidir', Snowflake, () => a.chauffer(M.T_SALLE), m.consigne === M.T_SALLE],
        ['attendre', 'Aller à la fin', FastForward, a.attendre],
        '|',
        ['crayons', 'Prendre des crayons neufs', RotateCcw, a.crayons],
      ];
    return [
      ['c-refroidissement', 'Refroidissement', Snowflake, () => a.carte('refroidissement')],
      ['c-erosion', 'Érosion, transport, dépôt', CloudRain, () => a.carte('erosion')],
      ['c-cimentation', 'Tassement, cimentation', ArrowDownToLine, () => a.carte('cimentation')],
      ['c-metamorphisme', 'Pression et chaleur', Shrink, () => a.carte('metamorphisme')],
      ['c-fusion', 'Fusion', Flame, () => a.carte('fusion')],
      '|',
      ['verifier', 'Vérifier', Check, a.verifier, m.verifie],
      ['vider', 'Vider le schéma', RotateCcw, a.vider],
    ];
  },
  frise: ({ m, r }) => [{ voyage: 'Que devient la matière ?', cire: 'Peut-on refaire le cycle avec de la cire ?', schema: 'Comment passe-t-on d’une boîte à l’autre ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'voyage')
      return [
        ['matiere', Layers, 'Matière', cap(M.FAMILLES[r.famille]), r.fiche.nom],
        ['T', Thermometer, 'Température', M.LIEUX[m.lieu].nom, `${fr(r.T, 0)} °C`],
        ['ma', Clock, 'Temps écoulé', `${m.trajet.length} étape${m.trajet.length > 1 ? 's' : ''}`, `${fr(m.ma, 0)} Ma`],
        ['familles', Route, 'Familles visitées', r.tour ? 'tour complet' : 'magma et trois roches', `${r.familles.filter((f) => f !== 'sediment').length} sur 4`],
      ];
    if (m.poste === 'cire')
      return [
        ['forme', Layers, 'Cire', `comme : ${r.cire.roche}`, r.cire.nom],
        ['T', Thermometer, 'Température', `réglage : ${fr(m.consigne, 0)} °C`, `${fr(m.Tc, 0)} °C`],
        ['etat', Flame, 'État', 'molle à 40 °C, liquide à 60 °C', m.forme === 'fondue' ? 'liquide' : m.Tc >= M.MOLLE ? 'molle' : 'dure'],
        ['force', Shrink, 'Serrage', 'il faut au moins 50 %', `${fr(m.force, 0)} %`],
      ];
    return [
      ['fleche', Route, 'Flèche choisie', (() => { const f = M.FLECHES.find((x) => x[0] === m.fleche); return `${M.FAMILLES[f[1]]} vers ${M.FAMILLES[f[2]]}`; })(), m.fleche],
      ['posees', Layers, 'Cartes posées', 'huit flèches', `${r.posees} sur 8`],
      ['justes', Check, 'Flèches justes', m.verifie ? 'dernière vérification' : 'vérifie pour savoir', m.verifie ? `${r.justes} sur 8` : '?'],
      ['essais', Clock, 'Vérifications', 'moins, c’est mieux', `${m.essais}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'cire' && (
        <>
          <Curseur id="temperature" nom="Température du bain" valeur={m.consigne} texte={`${fr(m.consigne, 0)} °C`} min={25} max={80} pas={1} onChange={a.chauffer} />
          <Curseur id="force" nom="Serrage de la presse" valeur={m.force} texte={`${fr(m.force, 0)} %`} min={0} max={100} pas={10} onChange={a.force} />
        </>
      )}
      {m.poste === 'schema' && <Choix id="fleche" nom="Flèche" valeur={m.fleche} options={M.FLECHES.map(([id, de, vers]) => [id, `${id} : ${M.FAMILLES[de]} → ${M.FAMILLES[vers]}`])} onChange={a.fleche} />}
    </>
  ),
  objet: (m) => ({ voyage: 'temoin-roche', cire: 'crayons-cire', schema: 'table-cycle' })[m.poste],
  schemaTitre: 'Les trois familles',
  schema: () => (
    <>
      <svg viewBox="0 0 220 118" className="gf-schema" role="img" aria-label="Roches magmatiques : magma refroidi. Roches sédimentaires : grains tassés et collés. Roches métamorphiques : roches écrasées et chauffées sans fondre.">
        {[['magmatique', 'Magmatique', 'magma refroidi'], ['sedimentaire', 'Sédimentaire', 'grains tassés et collés'], ['metamorphique', 'Métamorphique', 'écrasée et chauffée, sans fondre']].map(([f, n, t], i) => (
          <g key={f} transform={`translate(4 ${6 + i * 37})`}><rect width="80" height="28" rx="7" fill={FAMILLE_COULEUR[f]} stroke="#16203a" /><text x="40" y="18" fontSize="10" fontWeight="800" textAnchor="middle" fill="#16203a">{n}</text><text x="88" y="18" fontSize="8.6" fontWeight="700" fill="#16203a">{t}</text></g>
        ))}
      </svg>
      <p className="gd-note">Toute roche peut se transformer en une autre. Aucune étape n’est obligatoire.</p>
    </>
  ),
  libre: 'Mode libre : invente un voyage de dix étapes, puis raconte-le.',
});
