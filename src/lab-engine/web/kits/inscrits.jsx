'use client';
// Kit « caméras de l'arène » (Maths 3e, G2).
import dynamic from 'next/dynamic';
import { Camera, Eye, EyeOff, MapPin, RotateCcw, RotateCw, Video, Waypoints } from 'lucide-react';
import { moteurInscrits } from '@/lab-engine/models/inscrits/moteur';
import * as M from '@/lab-engine/models/inscrits/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../inscrits/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../inscrits/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  /** Annonce la première fois qu'une observation est faite. */
  const suivre = (f, textes) => {
    const n = o.m().resolues.length;
    o.faire(f);
    const k = o.m().resolues.length > n && o.m().resolues.at(-1);
    if (k && textes[k]) o.dire(textes[k], 'succes');
  };
  const OBS = {
    diametre: 'L’angle au centre est plat : l’angle AMB est droit, où que soit M.',
    dehors: 'Hors du cercle, AMB est plus petit que la moitié de AOB.',
    dedans: 'Dans le cercle, AMB est plus grand que la moitié de AOB.',
    rentre: 'De retour sur le cercle, AMB est de nouveau la moitié de AOB.',
    stable: 'Trois positions, le même angle : les angles inscrits qui interceptent le même arc sont égaux.',
    'petit-arc': 'M est sur l’autre arc : l’angle intercepte le grand arc et devient obtus.',
  };
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    tourner(d) {
      if (o.m().mode === 'enigme') return o.dire('Dans une énigme, les points sont fixes.', 'info');
      o.faire((m) => M.tournerM(m, d));
    },
    eloigner: (v) => suivre((m) => M.eloignerM(m, v), OBS),
    arc: (v) => suivre((m) => M.changerArc(m, v), OBS),
    masquer() {
      if (o.m().mode === 'enigme') return o.dire('Trouve d’abord la réponse de l’énigme.', 'info');
      o.faire((m) => M.masquer(m, !m.masque));
    },
    relever() {
      const m = o.m();
      if (m.masque) return o.dire('L’angle est masqué : affiche-le pour le relever.', 'attention');
      if (m.rho !== 1) return o.dire('M n’est pas sur le cercle : AMB n’est pas un angle inscrit.', 'attention');
      const n = m.resolues.length;
      o.voir('camera-bord');
      suivre(M.relever, OBS);
      if (o.m().resolues.length === n) o.dire(`Relevé : AMB = ${fr(o.r().inscrit)}°.`, 'info');
    },
    enigme: (i) => o.faire((m) => M.choisirEnigme(m, i)),
    repondre(q, v) {
      const m = o.m();
      if (!Number.isFinite(v)) return o.dire('Écris un nombre, par exemple 40 ou 62,5.', 'attention'), false;
      if (q === 'inscrit' && !m.masque) return o.dire('Masque d’abord l’angle : sinon, ce n’est pas une prévision !', 'info'), false;
      const ok = M.juste(m, q, v);
      o.faire((k) => M.repondre(k, q, v));
      const aide = q === 'rapport' ? 'Divise l’angle au centre par l’angle inscrit.' : q === 'inscrit' ? (m.rho === 1 ? 'Prends la moitié de l’angle au centre qui intercepte le même arc.' : 'M n’est pas sur le cercle : la propriété ne s’applique pas.') : ['AOB = 180° − 2 × 35°, puis prends la moitié.', 'L’angle au centre est le double de l’angle inscrit.', 'L’arc intercepté par AMB est le grand arc : 360° − 140°.'][m.enigme];
      o.dire(ok ? (q === 'rapport' ? 'Juste : l’angle au centre est le double de l’angle inscrit.' : `Juste : ${fr(v)}°.`) : `Pas encore. ${aide}`, ok ? 'succes' : 'attention');
      return ok;
    },
  };
}

export default fabriquerKit({
  moteur: moteurInscrits,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    m.mode === 'enigme'
      ? [['enigme-suivante', 'Énigme suivante', RotateCw, () => a.enigme((m.enigme + 1) % M.ENIGMES.length)]]
      : [
          ['gauche', 'Tourner M vers la gauche', RotateCcw, () => a.tourner(m.m - 15)],
          ['droite', 'Tourner M vers la droite', RotateCw, () => a.tourner(m.m + 15)],
          '|',
          ['relever', 'Relever l’angle', MapPin, a.relever],
          ['masquer', m.masque ? 'Afficher AMB' : 'Masquer AMB', m.masque ? Eye : EyeOff, a.masquer, m.masque],
        ],
  frise: ({ m, r }) => (m.mode === 'enigme' ? [`Énigme ${m.enigme + 1} : on donne ${M.ENIGMES[m.enigme].donne}`, M.ENIGMES[m.enigme].enonce] : [`Angle au centre ${fr(r.centre)}°, angle AMB ${m.masque ? 'masqué' : `${fr(r.inscrit)}°`}`, r.surCercle ? 'M est sur le cercle : AMB est un angle inscrit' : m.rho > 1 ? 'M est hors du cercle' : 'M est dans le cercle']),
  cartes: ({ m, r }) => {
    const e = m.mode === 'enigme' && m.masque ? M.ENIGMES[m.enigme].cherche : null;
    return [
      ['centre', Video, 'Angle au centre', 'caméra en O', e === 'O' ? '?' : `${fr(r.centre)}°`],
      ['inscrit', Camera, 'Angle AMB', r.surCercle ? 'angle inscrit' : 'M hors du cercle', m.masque && e !== 'O' ? '?' : `${fr(r.inscrit)}°`],
      ['arc', Waypoints, 'Arc intercepté', r.haut ? 'grand tour, par le bas' : 'par le haut', e === 'O' ? '?' : `${fr(r.centre)}°`],
      ['releves', MapPin, 'Relevés', 'positions de M', `${m.releves.length}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Situation" valeur={m.mode} options={[['libre', 'Placer les caméras'], ['enigme', 'Énigmes d’angles']]} onChange={a.mode} />
      {m.mode === 'libre' ? (
        <>
          <Curseur id="arc" nom="Arc AB (en haut)" valeur={m.arc} texte={`${m.arc}°`} min={20} max={320} pas={1} onChange={a.arc} />
          <Curseur id="position" nom="Position de M" valeur={m.m} texte={`${m.m}°`} min={0} max={359} pas={1} onChange={a.tourner} />
          <Curseur id="rayon" nom="Distance OM" valeur={m.rho} texte={m.rho === 1 ? 'sur le cercle' : `${fr(Math.round(m.rho * 50) / 10)} m`} min={0.3} max={1.5} pas={0.05} onChange={a.eloigner} />
          <Saisie key="rapport" champs={[['v', 'AOB ÷ AMB =', 'decimal']]} bouton="Vérifier le rapport" geste="verifier-rapport" onValide={(v) => a.repondre('rapport', lire(v.v))} />
          <Saisie key={`i${m.arc}`} champs={[['v', 'AMB prévu (°)', 'decimal']]} bouton="Vérifier la prévision" geste="verifier-inscrit" onValide={(v) => a.repondre('inscrit', lire(v.v))} />
        </>
      ) : (
        <>
          <Choix id="enigme" nom="Énigme" valeur={String(m.enigme)} options={M.ENIGMES.map((_, i) => [String(i), `Énigme ${i + 1}${m.resolues.includes(`enigme:${i}`) ? ' (résolue)' : ''}`])} onChange={(v) => a.enigme(Number(v))} />
          <p className="gd-note">{M.ENIGMES[m.enigme].enonce}</p>
          <Saisie key={`e${m.enigme}`} champs={[['v', `${M.ENIGMES[m.enigme].cherche === 'M' ? 'AMB' : 'AOB'} (°)`, 'decimal']]} bouton="Vérifier" geste="verifier-enigme" onValide={(v) => a.repondre('enigme', lire(v.v))} />
        </>
      )}
    </>
  ),
  objet: () => 'camera-bord',
  schemaTitre: 'Le double et la moitié',
  schema: () => (
    <>
      <svg viewBox="0 0 220 126" className="gf-schema" role="img" aria-label="L’angle au centre est le double de l’angle inscrit de même arc">
        <circle cx="110" cy="62" r="54" fill="#fbf0d6" stroke="#33404d" strokeWidth="2" />
        <path d="M71 25L110 116L149 25" stroke="#d2622f" strokeWidth="3" fill="none" />
        <path d="M71 25L110 62L149 25" stroke="#1553c1" strokeWidth="3" fill="none" />
        <path d="M71 25A54 54 0 0 1 149 25" stroke="#e0a800" strokeWidth="5" fill="none" />
        <text x="110" y="46" fontSize="13" fontWeight="800" textAnchor="middle" fill="#1553c1">2α</text>
        <text x="110" y="96" fontSize="13" fontWeight="800" textAnchor="middle" fill="#b04a1a">α</text>
      </svg>
      <p className="gd-note">Même arc intercepté (en jaune) : l’angle au centre est le double de l’angle inscrit.</p>
    </>
  ),
  libre: 'Mode libre : déplace M et change l’arc.',
});
