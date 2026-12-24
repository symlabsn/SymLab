'use client';
// Kit « La fabrique de bougies » (Maths 3e, G4).
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUp, Box, Droplets, Package, PackageOpen, RotateCcw, Scissors, Triangle } from 'lucide-react';
import { moteurBougies } from '@/lab-engine/models/bougies/moteur';
import * as M from '@/lab-engine/models/bougies/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../bougies/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../bougies/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['verser', 'Verser la cire'], ['mesurer', 'Mesurer la bougie'], ['patron', 'Déplier l’emballage'], ['couper', 'Couper la pointe']];
const cone = (m) => m.solide === 'cone';
const AIDES = {
  laterale: (m) => `Pythagore dans le triangle rectangle : ${cone(m) ? 'rayon² + hauteur²' : 'OI² + hauteur²'}.`,
  aire: (m) => (cone(m) ? 'π × rayon × génératrice.' : `Aire d’un triangle × ${M.SOLIDES[m.solide].cotes}.`),
  volume: () => 'Aire de la base × hauteur ÷ 3.',
  angle: () => '360 × rayon ÷ génératrice.',
  petit: () => 'Volume de la bougie entière × k × k × k.',
  tronc: () => 'Volume de la bougie entière moins volume de la petite.',
};
const UNITES = { laterale: 'cm', aire: 'cm²', volume: 'cm³', angle: '°', petit: 'cm³', tronc: 'cm³' };

function gestes(o) {
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    solide: (v) => o.faire((m) => M.changerSolide(m, v)),
    dim: (d) => o.faire((m) => M.dimensionner(m, d)),
    verser() {
      const m = o.m();
      o.voir('moule-pointu');
      if (m.versees >= 3) return o.dire('Le moule droit est plein : vide-le pour recommencer.', 'info');
      o.faire(M.verser);
      o.dire(o.r().message, o.m().versees === 3 ? 'succes' : 'info');
    },
    vider: () => o.faire(M.vider),
    deplier(v) {
      o.voir('feuille-emballage');
      o.faire((m) => M.deplier(m, v));
      o.dire(o.r().message, 'info');
    },
    fil(k) {
      if (o.m().coupee) return;
      o.faire((m) => M.placerFil(m, k));
    },
    regler: (k) => o.faire((m) => M.placerFil(m, k)),
    couper() {
      o.voir('fil-chaud');
      o.faire(M.couper);
      o.dire(o.r().message, 'info');
    },
    repondre(q, v) {
      const m = o.m();
      if (!Number.isFinite(v)) return o.dire('Écris un nombre, par exemple 188,5.', 'attention'), false;
      if ((q === 'petit' || q === 'tronc') && !m.coupee) return o.dire('Coupe d’abord la bougie.', 'attention'), false;
      const ok = M.juste(m, q, v);
      o.faire((k) => M.repondre(k, q, v));
      o.dire(ok ? `Juste : ${fr(M.attendu(m, q))} ${UNITES[q]}${q === 'angle' ? '' : ' environ'}.` : `Pas encore. ${AIDES[q](m)}`, ok ? 'succes' : 'attention');
      return ok;
    },
  };
}
const Q = ({ a, m, q, nom, bouton }) => <Saisie key={`${q}${m.solide}${m.base}${m.h}${m.k}`} champs={[['v', nom, 'decimal']]} bouton={bouton} geste={`verifier-${q}`} onValide={(v) => a.repondre(q, lire(v.v))} />;

export default fabriquerKit({
  moteur: moteurBougies,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    ({
      verser: [
        ['verser', 'Verser', Droplets, a.verser, false, m.versees >= 3],
        ['vider', 'Vider', RotateCcw, a.vider, false, m.versees === 0],
      ],
      mesurer: [
        ['plus-haut', 'Plus haute', ArrowUp, () => a.dim({ h: m.h + 1 }), false, m.h >= 20],
        ['moins-haut', 'Moins haute', ArrowDown, () => a.dim({ h: m.h - 1 }), false, m.h <= 6],
      ],
      patron: [['deplier', m.deplie ? 'Replier' : 'Déplier', m.deplie ? Package : PackageOpen, () => a.deplier(!m.deplie), m.deplie]],
      couper: [
        ['monter-fil', 'Monter le fil', ArrowUp, () => a.regler(m.k - 0.05), false, m.coupee || m.k <= 0.1],
        ['descendre-fil', 'Descendre le fil', ArrowDown, () => a.regler(m.k + 0.05), false, m.coupee || m.k >= 0.95],
        '|',
        ['couper', m.coupee ? 'Recoller la pointe' : 'Couper', Scissors, a.couper, m.coupee],
      ],
    })[m.mode],
  frise: ({ m, r }) => [`${M.SOLIDES[m.solide].nom[0].toUpperCase()}${M.SOLIDES[m.solide].nom.slice(1)} : ${M.SOLIDES[m.solide].base} ${m.base} cm, hauteur ${fr(m.h)} cm`, r.message],
  cartes: ({ m, r }) => {
    const su = (q, v, u) => (m.resolues.includes(q) ? `${fr(v, 1)} ${u}` : '?');
    return [
      ['base', Box, 'Aire de la base', cone(m) ? 'π × rayon²' : 'polygone régulier', `${fr(r.aireBase, 1)} cm²`],
      ['laterale', Triangle, cone(m) ? 'Génératrice' : 'Hauteur d’une face', 'à calculer', su('laterale', r.laterale, 'cm')],
      ['volume', Droplets, 'Volume', 'base × hauteur ÷ 3', su('volume', r.volume, 'cm³')],
      m.mode === 'couper' ? ['k', Scissors, 'Rapport k', 'SO′ ÷ SO', fr(m.k)] : ['aire', Package, 'Aire latérale', 'emballage', su('aire', r.aireLaterale, 'cm²')],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Travail" valeur={m.mode} options={MODES} onChange={a.mode} />
      <p className="gd-note">Forme de la bougie :</p>
      <Puces attribut="solide" valeur={m.solide} options={[['cone', 'Cône'], ['carree', 'Pyramide carrée'], ['hexa', 'Pyramide hexagonale']]} onChange={a.solide} />
      <Curseur id="base" nom={cone(m) ? 'Rayon de la base' : 'Côté de la base'} valeur={m.base} texte={`${m.base} cm`} min={4} max={12} pas={1} onChange={(v) => a.dim({ base: v })} />
      <Curseur id="hauteur" nom="Hauteur" valeur={m.h} texte={`${fr(m.h)} cm`} min={6} max={20} pas={0.5} onChange={(v) => a.dim({ h: v })} />
      {m.mode === 'mesurer' && (
        <>
          <Q a={a} m={m} q="laterale" nom={cone(m) ? 'Génératrice SA (cm)' : 'Hauteur d’une face SI (cm)'} bouton="Vérifier la longueur" />
          <Q a={a} m={m} q="volume" nom="Volume (cm³)" bouton="Vérifier le volume" />
        </>
      )}
      {m.mode === 'patron' && (
        <>
          <Q a={a} m={m} q="aire" nom="Aire latérale (cm²)" bouton="Vérifier l’aire" />
          {cone(m) && <Q a={a} m={m} q="angle" nom="Angle du secteur (°)" bouton="Vérifier l’angle" />}
        </>
      )}
      {m.mode === 'couper' && (
        <>
          <Curseur id="fil" nom="Position du fil : k" valeur={m.k} texte={`k = ${fr(m.k)}`} min={0.1} max={0.95} pas={0.01} onChange={a.regler} />
          <Q a={a} m={m} q="petit" nom="Volume de la pointe (cm³)" bouton="Vérifier la pointe" />
          <Q a={a} m={m} q="tronc" nom="Volume du tronc (cm³)" bouton="Vérifier le tronc" />
        </>
      )}
    </>
  ),
  objet: (m) => ({ verser: 'moule-droit', mesurer: 'moule-pointu', patron: 'feuille-emballage', couper: 'fil-chaud' })[m.mode],
  schemaTitre: 'Longueurs, aires, volumes',
  schema: () => (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Section parallèle à la base">
        <path d="M40 104H180L110 10Z" fill="#f2dca6" stroke="#7a5a1e" strokeWidth="2" />
        <path d="M75 57H145L110 10Z" fill="#e2a63a" stroke="#c2410c" strokeWidth="2" />
        <text x="110" y="44" fontSize="12" fontWeight="800" textAnchor="middle" fill="#12233f">k³ V</text>
        <text x="110" y="88" fontSize="12" fontWeight="800" textAnchor="middle" fill="#12233f">V − k³ V</text>
      </svg>
      <p className="gd-note">Section parallèle à la base : longueurs × k, aires × k², volumes × k³.</p>
    </>
  ),
  libre: 'Mode libre : change la forme et les dimensions.',
});
