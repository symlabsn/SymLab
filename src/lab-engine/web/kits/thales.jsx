'use client';
// Kit « Thalès sur le terrain » (Maths 3e, G1).
import dynamic from 'next/dynamic';
import { Divide, MoveLeft, MoveRight, Ruler, Sun, Triangle } from 'lucide-react';
import { moteurThales } from '@/lab-engine/models/thales/moteur';
import * as M from '@/lab-engine/models/thales/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../thales/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../thales/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['ombre', 'Les ombres'], ['fleuve', 'La largeur du fleuve'], ['etal', 'L’étal pliant']];
const AIDES = {
  hauteur: 'OM/OA = MN/AB : multiplie MN (1,5 m) par OA et divise par OM.',
  largeur: 'OD/OB = DE/AB : multiplie DE par OB et divise par OD.',
  cran: 'Il faut OA/OB = OC/OE, donc OC = 60 × 60 ÷ 72.',
  aires: 'Les longueurs sont multipliées par k = AB ÷ MN ; les aires, par k².',
};
const DITS = { hauteur: (v) => `la hauteur est ${fr(v)} m`, largeur: (v) => `le fleuve mesure ${fr(v)} m de large`, cran: (v) => `OC = ${fr(v)} cm`, aires: (v) => `l’aire est multipliée par ${fr(v)}` };

function gestes(o) {
  /** Annonce l'alignement au moment où il est obtenu. */
  const suivre = (f) => {
    const avant = o.r().ok;
    o.faire(f);
    if (o.r().ok && !avant) o.dire(o.r().message, 'succes');
  };
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    objet: (v) => o.faire((m) => M.changerObjet(m, v)),
    heure: (v) => o.faire((m) => M.changerHeure(m, v)),
    jalon: (d) => suivre((m) => M.placerJalon(m, d)),
    piquet: (k, v) => suivre((m) => M.placerPiquet(m, k, v)),
    cran(oc) {
      o.voir('etal-pliant');
      o.faire((m) => M.changerCran(m, oc));
      o.dire(o.r().message, o.r().ok ? 'succes' : 'info');
    },
    metre() {
      o.voir('metre-ruban');
      o.faire(M.tendreMetre);
      const c = M.ombre(o.m());
      if (o.m().metre) o.dire(`Le mètre indique OM = ${fr(c.OM)} m et OA = ${fr(c.OA)} m.`, 'info');
    },
    repondre(q, v) {
      const m = o.m();
      if (!Number.isFinite(v)) return o.dire('Écris un nombre, par exemple 9 ou 12,5.', 'attention'), false;
      if (!M.pret(m, q)) return o.dire(q === 'largeur' ? 'Aligne d’abord E, O et A : sans parallèles ni alignement, pas de théorème de Thalès.' : 'Superpose d’abord les deux ombres : N doit être sur [OB].', 'attention'), false;
      const ok = M.juste(m, q, v);
      o.faire((k) => M.repondre(k, q, v));
      o.dire(ok ? `Juste : ${DITS[q](v)}.` : `Pas encore. ${AIDES[q]}`, ok ? 'succes' : 'attention');
      return ok;
    },
  };
}
const ecrire = (k) => (k.haut === null || k.bas === null ? '?' : `${fr(k.haut)}/${fr(k.bas)} ≈ ${fr(Math.round(k.valeur * 1000) / 1000)}`);

export default fabriquerKit({
  moteur: moteurThales,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    m.mode === 'ombre'
      ? [
          ['eloigner', 'Éloigner le jalon', MoveLeft, () => a.jalon(m.jalon + 0.5)],
          ['rapprocher', 'Rapprocher le jalon', MoveRight, () => a.jalon(m.jalon - 0.5)],
          '|',
          ['metre', 'Tendre le mètre', Ruler, a.metre, m.metre],
        ]
      : m.mode === 'fleuve'
        ? [
            ['reculer', 'Augmenter DE', MoveLeft, () => a.piquet('de', m.de + 0.5)],
            ['avancer', 'Diminuer DE', MoveRight, () => a.piquet('de', m.de - 0.5)],
          ]
        : [
            ['cran-plus', 'Cran suivant', MoveRight, () => a.cran(M.CRANS[M.CRANS.indexOf(m.oc) + 1]), false, m.oc === M.CRANS.at(-1)],
            ['cran-moins', 'Cran précédent', MoveLeft, () => a.cran(M.CRANS[M.CRANS.indexOf(m.oc) - 1]), false, m.oc === M.CRANS[0]],
          ],
  frise: ({ m, r }) => [m.mode === 'ombre' ? `À ${M.HEURES[m.heure].nom}, ${M.OBJETS[m.objet].nom}` : m.mode === 'fleuve' ? `OB = ${m.ob} m, OD = ${m.od} m, DE = ${fr(m.de)} m` : `OC = ${m.oc} cm`, r.message],
  cartes: ({ m, r }) => [
    ...r.rapports.map((k, i) => [`rapport${i}`, Divide, k.nom, i ? 'deuxième rapport' : 'premier rapport', ecrire(k)]),
    ['config', Triangle, 'Configuration', m.mode === 'ombre' ? 'triangles emboîtés' : 'triangles croisés', r.ok ? 'réalisée' : 'à régler'],
    m.mode === 'ombre' && ['ombre', Sun, 'Ombre du jalon', 'pour MN = 1,5 m', `${fr(M.ombre(m).ombreJalon)} m`],
    m.mode === 'etal' && ['pente', Triangle, 'Pente du plateau', 'par rapport au sol', `${fr(Math.abs(M.etal(m).pente))}°`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Situation" valeur={m.mode} options={MODES} onChange={a.mode} />
      {m.mode === 'ombre' && (
        <>
          <Choix id="objet" nom="Objet à mesurer" valeur={m.objet} options={Object.entries(M.OBJETS).map(([k, v]) => [k, v.nom])} onChange={a.objet} />
          <p className="gd-note">Heure :</p>
          <Puces attribut="heure" valeur={m.heure} options={Object.entries(M.HEURES).map(([k, v]) => [k, v.nom])} onChange={a.heure} />
          <Curseur id="jalon" nom="Jalon : distance à l’objet" valeur={m.jalon} texte={`${fr(m.jalon)} m`} min={1.5} max={M.ombre(m).OA - 0.3} pas={0.05} onChange={a.jalon} />
          <Saisie key={`h${m.objet}`} champs={[['v', 'Hauteur AB (m)', 'decimal']]} bouton="Vérifier la hauteur" geste="verifier-hauteur" onValide={(v) => a.repondre('hauteur', lire(v.v))} />
          <Saisie key={`a${m.objet}`} champs={[['v', 'Aire de OAB ÷ aire de OMN', 'decimal']]} bouton="Vérifier le rapport" geste="verifier-aires" onValide={(v) => a.repondre('aires', lire(v.v))} />
        </>
      )}
      {m.mode === 'fleuve' && (
        <>
          <Curseur id="ob" nom="OB" valeur={m.ob} texte={`${m.ob} m`} min={6} max={16} pas={1} onChange={(v) => a.piquet('ob', v)} />
          <Curseur id="od" nom="OD" valeur={m.od} texte={`${m.od} m`} min={2} max={6} pas={1} onChange={(v) => a.piquet('od', v)} />
          <Curseur id="de" nom="DE" valeur={m.de} texte={`${fr(m.de)} m`} min={2} max={16} pas={0.1} onChange={(v) => a.piquet('de', v)} />
          <Saisie key={`l${m.ob}`} champs={[['v', 'Largeur AB (m)', 'decimal']]} bouton="Vérifier la largeur" geste="verifier-largeur" onValide={(v) => a.repondre('largeur', lire(v.v))} />
        </>
      )}
      {m.mode === 'etal' && (
        <>
          <p className="gd-note">OA = 60 cm, OB = 72 cm, OE = 60 cm. Cran pour OC :</p>
          <Puces attribut="cran" valeur={String(m.oc)} options={M.CRANS.map((c) => [String(c), `${c} cm`])} onChange={(v) => a.cran(Number(v))} />
          <Saisie champs={[['v', 'OC calculé (cm)', 'decimal']]} bouton="Vérifier OC" geste="verifier-cran" onValide={(v) => a.repondre('cran', lire(v.v))} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ ombre: 'jalon-thales', fleuve: 'piquets-visee', etal: 'etal-pliant' })[m.mode],
  schemaTitre: 'Deux configurations',
  schema: () => (
    <>
      <svg viewBox="0 0 220 108" className="gf-schema" role="img" aria-label="Triangles emboîtés et triangles croisés">
        <path d="M8 92H98L98 18ZM56 92V54" stroke="#33404d" strokeWidth="2.500" fill="none" />
        <path d="M98 92V18M56 92V54" stroke="#1553c1" strokeWidth="3.500" />
        <path d="M128 22L208 92M196 22L118 92" stroke="#33404d" strokeWidth="2.500" />
        <path d="M128 22H196M118 92H208" stroke="#1553c1" strokeWidth="3.500" />
        <text x="4" y="106" fontSize="11" fontWeight="800" fill="#d2622f">O</text>
        <text x="162" y="46" fontSize="11" fontWeight="800" textAnchor="middle" fill="#d2622f">O</text>
      </svg>
      <p className="gd-note">Les droites bleues sont parallèles : les deux triangles ont des côtés proportionnels.</p>
    </>
  ),
  libre: 'Mode libre : change l’heure, l’objet ou les piquets.',
});
