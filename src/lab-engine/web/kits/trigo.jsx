'use client';
// Kit « Le phare et l'échelle » (Maths 3e, G3).
import dynamic from 'next/dynamic';
import { Calculator, MapPin, MoveLeft, MoveRight, RotateCcw, RotateCw, Ruler, Triangle, TrendingUp } from 'lucide-react';
import { moteurTrigo } from '@/lab-engine/models/trigo/moteur';
import * as M from '@/lab-engine/models/trigo/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../trigo/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../trigo/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['echelle', 'L’échelle'], ['planche', 'La planche au bras de 1 m'], ['phare', 'La hauteur du phare'], ['pirogue', 'La pirogue au large']];
const a4 = (v) => fr(v, 4);
const AIDES = {
  pied: 'cos(angle) = BA ÷ BC : multiplie la longueur de l’échelle par le cosinus.',
  carres: 'Lis cos et sin, élève chacun au carré, puis ajoute.',
  hauteur: 'Multiplie la distance par tan(angle), puis ajoute 1,5 m.',
  large: 'tan(angle) = 18 ÷ distance, donc distance = 18 ÷ tan(angle).',
  cos: '(cos x)² = 1 − 0,36.',
  tan: 'tan x = sin x ÷ cos x.',
};
const DITS = { pied: (v) => `le pied est à ${fr(v)} m du mur`, carres: () => 'la somme vaut toujours 1', hauteur: () => 'le phare mesure 20 m', large: (v) => `la pirogue est à ${fr(v)} m environ`, cos: () => 'cos x = 0,8', tan: () => 'tan x = 0,75' };

function gestes(o) {
  return {
    mode(v) {
      o.faire((m) => M.changerMode(m, v));
      o.dire(o.r().message, 'info');
    },
    echelle: (v) => o.faire((m) => M.choisirEchelle(m, v)),
    incliner(v) {
      const avant = o.r().message;
      o.faire((m) => M.inclinerEchelle(m, v));
      if (o.r().message !== avant) o.dire(o.r().message, o.m().angle >= 65 && o.m().angle <= 75 ? 'succes' : 'info');
    },
    metre() {
      o.faire((m) => M.mettreMetre(m, !m.metre));
      if (!o.m().metre) o.dire('Mètre rangé : calcule la distance du pied au mur.', 'info');
    },
    relever() {
      const m = o.m();
      const n = m.resolues.length;
      if (m.mode === 'echelle') {
        if (!m.metre) return o.dire('Déroule d’abord le mètre.', 'attention');
        o.voir('echelle-mur');
        o.faire(M.releverEchelle);
        o.dire(o.m().resolues.length > n ? 'Trois échelles, les mêmes rapports : ils ne dépendent que de l’angle.' : `BC = ${m.longueur} m : AC ÷ BC ≈ ${a4(M.sin(m.angle))} et BA ÷ BC ≈ ${a4(M.cos(m.angle))}.`, o.m().resolues.length > n ? 'succes' : 'info');
      } else {
        o.voir('planche-trigo');
        o.faire(M.lirePlanche);
        o.dire(o.m().resolues.length > n ? `sin ${m.bras}° = cos ${90 - m.bras}° : les angles ${m.bras}° et ${90 - m.bras}° sont complémentaires.` : `Lu : cos ${m.bras}° ≈ ${a4(M.cos(m.bras))} et sin ${m.bras}° ≈ ${a4(M.sin(m.bras))}.`, o.m().resolues.length > n ? 'succes' : 'info');
      }
    },
    tourner: (v) => o.faire((m) => M.tournerBras(m, v)),
    placer: (v) => o.faire((m) => M.placerClinometre(m, v)),
    pirogue: (v) => o.faire((m) => M.choisirPirogue(m, Number(v))),
    calculer(x) {
      if (!Number.isFinite(x) || x < 0 || x > 90) return o.dire('Écris un angle entre 0 et 90 degrés.', 'attention'), false;
      o.dire(`${fr(x)}° : cos ≈ ${a4(M.cos(x))} ; sin ≈ ${a4(M.sin(x))} ; tan ${x > 89.9 ? 'non définie' : `≈ ${a4(M.tan(x))}`}.`, 'info');
      return true;
    },
    repondre(q, v) {
      const m = o.m();
      if (!Number.isFinite(v)) return o.dire('Écris un nombre, par exemple 1,37.', 'attention'), false;
      if (q === 'pied' && m.metre) return o.dire('Range d’abord le mètre : sinon, ce n’est pas une prévision !', 'info'), false;
      const ok = M.juste(m, q, v);
      o.faire((k) => M.repondre(k, q, v));
      o.dire(ok ? `Juste : ${DITS[q](v)}.` : `Pas encore. ${AIDES[q]}`, ok ? 'succes' : 'attention');
      return ok;
    },
  };
}

export default fabriquerKit({
  moteur: moteurTrigo,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    m.mode === 'echelle'
      ? [
          ['coucher', 'Coucher l’échelle', RotateCw, () => a.incliner(m.angle - 5), false, m.angle <= 40],
          ['redresser', 'Redresser l’échelle', RotateCcw, () => a.incliner(m.angle + 5), false, m.angle >= 80],
          '|',
          ['relever', 'Relever les rapports', MapPin, a.relever],
          ['metre', m.metre ? 'Ranger le mètre' : 'Dérouler le mètre', Ruler, a.metre, m.metre],
        ]
      : m.mode === 'planche'
        ? [
            ['descendre', 'Baisser le bras', RotateCw, () => a.tourner(m.bras - 5), false, m.bras === 0],
            ['monter', 'Lever le bras', RotateCcw, () => a.tourner(m.bras + 5), false, m.bras === 90],
            '|',
            ['relever', 'Relever cos et sin', MapPin, a.relever],
          ]
        : m.mode === 'phare'
          ? [
              ['reculer', 'Reculer de 1 m', MoveLeft, () => a.placer(m.distance + 1), false, m.distance >= 40],
              ['avancer', 'Avancer de 1 m', MoveRight, () => a.placer(m.distance - 1), false, m.distance <= 10],
            ]
          : [['pirogue-suivante', 'Autre pirogue', MoveRight, () => a.pirogue(M.PIROGUES[(M.PIROGUES.indexOf(m.pirogue) + 1) % M.PIROGUES.length])]],
  frise: ({ m, r }) => [{ echelle: `Échelle de ${m.longueur} m, angle ${m.angle}°`, planche: `Bras de 1 m à ${m.bras}°`, phare: `Clinomètre à ${fr(m.distance)} m du phare, angle ${fr(r.angle)}°`, pirogue: `Pirogue vue sous un angle de ${fr(r.angle)}°` }[m.mode], r.message],
  cartes: ({ r }) => [
    ['cos', Triangle, 'Cosinus', 'adjacent ÷ hypoténuse', a4(r.cos)],
    ['sin', Triangle, 'Sinus', 'opposé ÷ hypoténuse', a4(r.sin)],
    ['tan', TrendingUp, 'Tangente', 'opposé ÷ adjacent', r.tan === null ? 'non définie' : a4(r.tan)],
    ['angle', Calculator, 'Angle étudié', 'en degrés', `${fr(r.angle)}°`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Situation" valeur={m.mode} options={MODES} onChange={a.mode} />
      {m.mode === 'echelle' && (
        <>
          <p className="gd-note">Longueur de l’échelle :</p>
          <Puces attribut="echelle" valeur={String(m.longueur)} options={M.ECHELLES.map((l) => [String(l), `${l} m`])} onChange={(v) => a.echelle(Number(v))} />
          <Curseur id="angle" nom="Angle avec le sol" valeur={m.angle} texte={`${m.angle}°`} min={40} max={80} pas={1} onChange={a.incliner} />
          <Saisie key={`p${m.longueur}${m.angle}`} champs={[['v', 'Distance BA (m)', 'decimal']]} bouton="Vérifier la distance" geste="verifier-pied" onValide={(v) => a.repondre('pied', lire(v.v))} />
        </>
      )}
      {m.mode === 'planche' && (
        <>
          <Curseur id="bras" nom="Angle du bras" valeur={m.bras} texte={`${m.bras}°`} min={0} max={90} pas={1} onChange={a.tourner} />
          <Saisie champs={[['v', '(cos x)² + (sin x)² =', 'decimal']]} bouton="Vérifier la somme" geste="verifier-carres" onValide={(v) => a.repondre('carres', lire(v.v))} />
          <p className="gd-note">Défi : sin x = 0,6. Sans mesurer x :</p>
          <Saisie key="cos" champs={[['v', 'cos x =', 'decimal']]} bouton="Vérifier cos x" geste="verifier-cos" onValide={(v) => a.repondre('cos', lire(v.v))} />
          <Saisie key="tan" champs={[['v', 'tan x =', 'decimal']]} bouton="Vérifier tan x" geste="verifier-tan" onValide={(v) => a.repondre('tan', lire(v.v))} />
        </>
      )}
      {m.mode === 'phare' && (
        <>
          <Curseur id="distance" nom="Distance au phare" valeur={m.distance} texte={`${fr(m.distance)} m`} min={10} max={40} pas={0.5} onChange={a.placer} />
          <Saisie champs={[['v', 'Hauteur du phare (m)', 'decimal']]} bouton="Vérifier la hauteur" geste="verifier-hauteur" onValide={(v) => a.repondre('hauteur', lire(v.v))} />
        </>
      )}
      {m.mode === 'pirogue' && (
        <>
          <p className="gd-note">L’œil du gardien est à 18 m au-dessus de l’eau.</p>
          <Saisie key={`d${m.pirogue}`} champs={[['v', 'Distance (m)', 'decimal']]} bouton="Vérifier la distance" geste="verifier-large" onValide={(v) => a.repondre('large', lire(v.v))} />
        </>
      )}
      <Saisie key="calc" champs={[['x', 'Calculatrice : angle (°)', 'decimal']]} bouton="cos, sin, tan" geste="calculatrice" onValide={(v) => a.calculer(lire(v.x))} />
    </>
  ),
  objet: (m) => ({ echelle: 'echelle-mur', planche: 'planche-trigo', phare: 'clinometre', pirogue: 'phare-cote' })[m.mode],
  schemaTitre: 'Les trois rapports',
  schema: () => (
    <>
      <svg viewBox="0 0 220 122" className="gf-schema" role="img" aria-label="Côté adjacent, côté opposé et hypoténuse">
        <path d="M30 98H176V18Z" fill="#eaf2fd" />
        <path d="M30 98H176" stroke="#1553c1" strokeWidth="3.5" />
        <path d="M176 98V18" stroke="#d2622f" strokeWidth="3.5" />
        <path d="M30 98L176 18" stroke="#e0a800" strokeWidth="3.5" />
        <path d="M164 98V86H176" stroke="#33404d" strokeWidth="1.5" fill="none" />
        <path d="M62 98A32 32 0 0 0 58 82" stroke="#1f8a4d" strokeWidth="2.5" fill="none" />
        <g fontSize="11" fontWeight="700" textAnchor="middle">
          <text x="103" y="113" fill="#1553c1">adjacent</text>
          <text x="198" y="62" fill="#b04a1a">opposé</text>
          <text x="88" y="46" fill="#8a6500">hypoténuse</text>
          <text x="74" y="93" fill="#1f8a4d">x</text>
        </g>
      </svg>
      <p className="gd-note">cos x = adj ÷ hyp ; sin x = opp ÷ hyp ; tan x = opp ÷ adj.</p>
    </>
  ),
  libre: 'Mode libre : change d’échelle, d’angle ou de situation.',
});
