'use client';
// Kit « distances sur le terrain » (Maths 4e, G1).
import dynamic from 'next/dynamic';
import { Check, Circle, Minus, NotebookPen, Plus, Ruler, Target } from 'lucide-react';
import { moteurDistance } from '@/lab-engine/models/distance/moteur';
import * as M from '@/lab-engine/models/distance/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../distance/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../distance/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSITIONS = [['secante', 'sécante'], ['tangente', 'tangente'], ['disjointe', 'aucun point commun']];
const ORDRES = { chemin: 'glisse B, puis note les longueurs', cordes: 'le triangle est-il possible ?', route: 'glisse P jusqu’au plus court chemin', arroseur: 'règle le rayon du jet', fontaine: 'place F à égale distance de A et de B', lampe: 'place L à égale distance des deux rues', detour: 'glisse P : MP + PN le plus petit possible' };

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (x, y) => o.faire((m) => M.placer(m, x, y)),
    noter() {
      o.voir('corde-arpenteur');
      const avant = o.m().resolues.length;
      o.faire(M.noter);
      const { poste, resolues } = o.m();
      const { valeurs: v, ok, egaux } = o.r();
      const neuf = resolues.length > avant;
      const t = {
        chemin: () => (ok ? `AB + BC = AC, car B est sur le segment [AC] : ${fr(v[0] + v[1])} m.` : `AB + BC, c’est ${fr(v[0] + v[1])} m et AC, c’est ${fr(v[2])} m : le détour est plus long.`),
        route: () => (ok ? `C’est le plus court : ${fr(v[0])} m. (MP) est perpendiculaire à la route : P est le pied H de la perpendiculaire.` : `MP mesure ${fr(v[0])} m. Existe-t-il un point de la route plus proche de M ?`),
        detour: () => (ok ? `Plus court trajet : ${fr(v[0] + v[1])} m. Les deux cordes font le même angle avec la route, comme un rayon qui se reflète.` : `MP + PN, c’est ${fr(v[0] + v[1])} m. Essaie plus à gauche ou plus à droite.`),
        fontaine: () => (ok ? (egaux >= 3 ? 'Tous les points à égale distance de A et de B sont alignés : c’est la médiatrice de [AB].' : `F est à ${fr(v[0])} m de A et de B. Trouve d’autres points, assez loin de celui-ci (${egaux} sur 3).`) : 'FA et FB ne sont pas égales.'),
        lampe: () => (ok ? (egaux >= 3 ? 'Tous ces points sont sur la bissectrice de l’angle des deux rues.' : `L est à ${fr(v[0])} m des deux rues. Trouve d’autres points, assez loin de celui-ci (${egaux} sur 3).`) : 'Les deux distances ne sont pas égales.'),
        cordes: () => `a = ${v[0]} m, b = ${v[1]} m, c = ${v[2]} m. Dis si le triangle est possible.`,
        arroseur: () => `Distance du centre au sentier : ${fr(v[0])} m ; rayon du jet : ${fr(v[1])} m.`,
      }[poste]();
      o.dire(t, ok || neuf ? 'succes' : 'info');
    },
    corde(i, n) {
      o.faire((m) => ({ ...m, verdict: null, cordes: m.cordes.map((v, k) => (k === i ? Math.min(8, Math.max(2, n)) : v)) }));
    },
    rayon(n) {
      o.voir('arroseur-rotatif');
      if (o.m().poste !== 'arroseur') a.poste('arroseur');
      o.faire((m) => ({ ...m, verdict: null, r: Math.min(5.5, Math.max(1.5, m.r + n)) }));
      o.dire(`Rayon du jet : ${fr(o.m().r)} m.`);
    },
    juger(c) {
      if (!['cordes', 'arroseur'].includes(o.m().poste)) return undefined;
      o.faire((m) => M.juger(m, c));
      const { verdict, poste, cordes, r } = o.m();
      if (poste === 'cordes') {
        const [x, y, z] = [...cordes].sort((p, q) => p - q);
        return o.dire(verdict.juste ? `Oui : la plus grande corde mesure ${z} m et les deux autres font ${x + y} m ensemble. ${z < x + y ? 'Le triangle est constructible.' : z === x + y ? 'Les trois points sont alignés : ce n’est pas un vrai triangle.' : 'Les cordes ne se rejoignent pas.'}` : 'Compare la plus grande longueur à la somme des deux autres.', verdict.juste ? 'succes' : 'attention');
      }
      const d = fr(M.O.y - M.SENTIER);
      return o.dire(verdict.juste ? { secante: `Oui : ${d} < ${fr(r)}, le jet traverse le sentier.`, tangente: `Oui : d = r = ${d} m. Le bord du jet touche le sentier en un seul point, au bout du rayon perpendiculaire.`, disjointe: `Oui : ${d} > ${fr(r)}, le sentier reste sec.` }[c] : 'Compare la distance d du centre au sentier et le rayon r.', verdict.juste ? 'succes' : 'attention');
    },
    auMateriel(id) {
      if (id === 'arroseur-rotatif' && o.m().poste !== 'arroseur') a.poste('arroseur');
      if (id === 'borne-distance' && !['fontaine', 'lampe'].includes(o.m().poste)) a.poste('fontaine');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurDistance,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...(m.poste === 'arroseur' ? [['rayon-moins', 'Jet plus court', Minus, () => a.rayon(-0.5)], ['rayon-plus', 'Jet plus long', Plus, () => a.rayon(0.5)], '|', ...POSITIONS.map(([id, t]) => [id, t, Circle, () => a.juger(id)])] : []),
    ...(m.poste === 'cordes' ? [['oui', 'Triangle possible', Check, () => a.juger('oui')], ['non', 'Triangle impossible', Ruler, () => a.juger('non')]] : []),
    ...(m.poste === 'arroseur' || m.poste === 'cordes' ? [] : [['noter', 'Noter les longueurs', NotebookPen, a.noter]]),
  ],
  frise: ({ m, r }) => [r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) => [
    ...r.noms.map((n, i) => [`l-${n}`, Ruler, n, m.poste === 'arroseur' ? (i ? 'rayon du jet' : 'centre au sentier') : 'corde tendue', `${fr(r.valeurs[i])} m`]),
    ['chemin', 'detour'].includes(m.poste) && ['somme', Target, r.noms.slice(0, 2).join(' + '), 'longueur du trajet', `${fr(r.valeurs[0] + r.valeurs[1])} m`],
    ['fontaine', 'lampe'].includes(m.poste) && ['egaux', Target, 'Points trouvés', 'à égale distance, éloignés entre eux', `${Math.min(3, r.egaux)} sur 3`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_D} onChange={a.poste} />
      {m.poste === 'cordes' &&
        ['a', 'b', 'c'].map((n, i) => (
          <label key={n} className="gf-angle-cible">
            <span>{`Corde ${n} : ${m.cordes[i]} m`}</span>
            <input type="range" min="2" max="8" step="1" value={m.cordes[i]} data-reglage={`corde-${n}`} onChange={(e) => a.corde(i, Number(e.target.value))} />
          </label>
        ))}
      {m.poste === 'cordes' && <Puces options={[['oui', 'triangle possible'], ['non', 'triangle impossible']]} valeur={m.verdict?.choix ?? null} attribut="verdict" onChange={a.juger} />}
      {m.poste === 'arroseur' && (
        <>
          <p className="rg-label">Le sentier et le cercle arrosé</p>
          <Puces options={POSITIONS} valeur={m.verdict?.choix ?? null} attribut="verdict" onChange={a.juger} />
        </>
      )}
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.`}</p>
    </>
  ),
  objet: () => 'corde-arpenteur',
  schemaTitre: 'Droite et cercle',
  schema: () => (
    <>
      <svg viewBox="0 0 220 96" className="gf-schema" role="img" aria-label="Droite sécante, tangente ou sans point commun avec un cercle">
        {[[38, 'd < r', 50], [110, 'd = r', 62], [182, 'd > r', 72]].map(([x, t, y]) => (
          <g key={t}>
            <circle cx={x} cy="38" r="24" fill="#e6f5ea" stroke="#1f9d4d" strokeWidth="2" />
            <line x1={x - 32} x2={x + 32} y1={y} y2={y} stroke="#0a2257" strokeWidth="2" />
            <line x1={x} x2={x} y1="38" y2={y} stroke="#d2422f" strokeDasharray="3 2" />
            <text x={x} y="92" textAnchor="middle" fontSize="11" fontWeight="700">
              {t}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">d est la distance du centre à la droite, mesurée sur la perpendiculaire. Sécante : deux points communs. Tangente : un seul. Sinon, aucun.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation et déplace le point entouré d’orange.',
});
