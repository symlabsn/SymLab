'use client';
// Kit « rotations et polygones réguliers » (Maths 4e, G7).
import dynamic from 'next/dynamic';
import { Check, CircleDot, Paintbrush, RotateCcw, RotateCw, Ruler, Spline, Triangle } from 'lucide-react';
import { moteurRotation } from '@/lab-engine/models/rotation/moteur';
import * as M from '@/lab-engine/models/rotation/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../rotation/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../rotation/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ORDRES = { image: 'place l’image M′ du point M', rosace: 'règle l’angle, puis peins un tour complet', polygone: 'calcule ses deux angles', compas: 'règle la corde et reporte-la sur le bord', arc: 'calcule la longueur ℓ de l’arc', neuf: 'ferme une rosace de 9 poissons', centre: 'retrouve le centre O de la rotation', angle140: 'trouve le polygone dont chaque angle mesure 140°' };
const nombre = (v) => Number(String(v).replace(',', '.').replace(/[\s°m]/g, ''));
const consigne = (m) => {
  const c = M.CONSIGNES[m.consigne];
  return `${Math.abs(c)}°, sens ${c > 0 ? 'direct' : 'indirect'}`;
};

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (id, x, y) => o.faire((m) => M.deplacer(m, id, x, y)),
    regler: (k, v) => o.faire((m) => M.regler(m, k, v)),
    sens(i) {
      if (o.m().poste !== 'image') return undefined;
      o.faire((m) => ({ ...m, consigne: i, verdict: null }));
      return o.dire(`Nouvelle consigne : ${consigne(o.m())}. ${i ? 'Le sens indirect est celui des aiguilles d’une montre.' : 'Le sens direct est contraire à celui des aiguilles d’une montre.'}`);
    },
    peindre(tout = false) {
      if (!M.estRosace(o.m().poste)) return undefined;
      o.voir('bras-pochoir');
      o.faire((m) => M.peindre(m, tout === true));
      const m = o.m();
      if (!m.verdict) return o.dire(`${m.k} poissons peints. Le bras a tourné de ${(m.k - 1) * m.alpha}° en tout.`);
      const n = M.motifs(m.alpha);
      if (!n) return o.dire(`Le poisson n° ${m.k} chevauche le premier : 360 ÷ ${m.alpha} n’est pas un nombre entier.`, 'attention');
      return o.dire(m.verdict.juste ? `Rosace fermée avec ${n} poissons : ${n} × ${m.alpha}° = 360°.` : `Rosace fermée, mais avec ${n} poissons. Il en faut 9.`, m.verdict.juste ? 'succes' : 'attention');
    },
    reporter() {
      if (o.m().poste !== 'compas') return undefined;
      o.voir('corde-tendue');
      o.faire(M.reporter);
      const m = o.m();
      if (!m.verdict) return o.dire(`Report n° ${m.reports}.`);
      const e = Math.abs(o.r().tour.ecart);
      return o.dire(m.verdict.juste ? 'Retour exact au point A après 6 reports : la corde mesure le rayon. C’est un hexagone régulier, fait de 6 triangles équilatéraux.' : `Au report n° ${m.reports}, il ${o.r().tour.ecart > 0 ? 'y a' : 'manque'} ${fr(e * 100, 0)} cm${o.r().tour.ecart > 0 ? ' de trop' : ''}. Change la longueur de la corde.`, m.verdict.juste ? 'succes' : 'attention');
    },
    verifier() {
      const p = o.m().poste;
      if (!['image', 'centre', 'angle140'].includes(p)) return undefined;
      o.voir(p === 'image' ? 'bras-pochoir' : 'corde-tendue');
      o.faire(M.verifier);
      const m = o.m();
      const r = o.r();
      const { juste } = m.verdict;
      const ton = juste ? 'succes' : 'attention';
      if (p === 'image') return o.dire(juste ? `Oui : OM′ = OM et l’angle MOM′ mesure ${fr(r.angle)}°. Le poisson a tourné sans se déformer. ${m.releves.length < 2 ? 'Essaie l’autre sens.' : ''}` : Math.abs(r.om - M.OM) > 1e-9 ? `OM′ mesure ${fr(r.om)} m, mais OM mesure ${fr(M.OM)} m : M′ doit rester sur le même cercle.` : `L’angle mesure ${fr(r.angle)}° dans ce sens. On demande ${consigne(m)}.`, ton);
      if (p === 'centre') return o.dire(juste ? 'Oui : OA = OA′ et OB = OB′. O est sur les médiatrices de [AA′] et de [BB′].' : 'Il faut OA = OA′ et aussi OB = OB′.', ton);
      return o.dire(juste ? 'Oui : l’angle au centre mesure 40°, et 180° − 40° = 140°. C’est un polygone à 9 côtés.' : `Avec ${m.n} côtés, chaque angle mesure ${fr(M.angleInterieur(m.n), 1)}°.`, ton);
    },
    repondre(x, y) {
      const p = o.m().poste;
      const [u, v] = [nombre(x), nombre(y ?? 0)];
      if (!(u > 0) || (p === 'polygone' && !(v > 0))) return o.dire('Écris un nombre dans chaque case.', 'attention'), false;
      if (p !== 'polygone' && p !== 'arc') return o.dire('Choisis d’abord le polygone ou la guirlande.', 'attention'), false;
      o.voir('corde-tendue');
      o.faire((m) => M.repondre(m, u, v));
      const m = o.m();
      const { juste } = m.verdict;
      if (p === 'arc') return o.dire(juste ? `Oui : ℓ = π × 4 × ${m.arc} ÷ 180, environ ${fr(o.r().arc)} m.` : 'L’arc est une fraction du cercle : multiplie 2 × π × 4 par l’angle, puis divise par 360.', juste ? 'succes' : 'attention'), juste;
      return o.dire(juste ? `Oui : angle au centre 360° ÷ ${m.n}, et chaque angle du polygone est son supplément. ${m.releves.length < 2 ? 'Change le nombre de côtés et recommence.' : ''}` : 'Le tour complet vaut 360°. L’angle du polygone s’obtient en enlevant l’angle au centre à 180°.', juste ? 'succes' : 'attention'), juste;
    },
    auMateriel(id) {
      const p = o.m().poste;
      if (id === 'bras-pochoir' && p !== 'image' && !M.estRosace(p) && p !== 'arc' && p !== 'centre') a.poste('rosace');
      if (id === 'corde-tendue' && !M.estPolygone(p) && !['compas', 'arc', 'centre'].includes(p)) a.poste('polygone');
    },
  };
  return a;
}
const curseur = (id, nom, v, min, max, step, f) => (
  <label className="gf-angle-cible">
    <span>{nom}</span>
    <input type="range" min={min} max={max} step={step} value={v} data-reglage={id} onChange={(e) => f(Number(e.target.value))} />
  </label>
);

export default fabriquerKit({
  moteur: moteurRotation,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ['image', 'centre', 'angle140'].includes(m.poste) && ['verifier', 'Vérifier', Check, a.verifier],
    ...(m.poste === 'image' ? ['|', ['direct', '70° sens direct', RotateCcw, () => a.sens(0), m.consigne === 0], ['indirect', '120° sens indirect', RotateCw, () => a.sens(1), m.consigne === 1]] : []),
    ...(M.estRosace(m.poste) ? [['peindre', 'Tourner et peindre', Paintbrush, () => a.peindre()], ['tour', 'Peindre tout le tour', RotateCcw, () => a.peindre(true)]] : []),
    m.poste === 'compas' && ['reporter', 'Reporter la corde', Spline, a.reporter],
  ],
  frise: ({ m, r }) => [m.poste === 'image' ? `${r.nom} : ${consigne(m)}` : r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) =>
    m.poste === 'image'
      ? [['om', Ruler, 'OM et OM′', 'distances au centre', `${fr(M.OM)} et ${fr(r.om)} m`], ['angle', RotateCcw, 'Angle MOM′', M.CONSIGNES[m.consigne] > 0 ? 'dans le sens direct' : 'dans le sens indirect', `${fr(r.angle)}°`]]
      : M.estRosace(m.poste)
        ? [['alpha', RotateCcw, 'Angle du bras', 'entre deux poissons', `${m.alpha}°`], ['k', Paintbrush, 'Poissons peints', 'en comptant le premier', `${m.k}`], ['total', CircleDot, 'Bras tourné de', 'depuis le départ', `${(m.k - 1) * m.alpha}°`]]
        : M.estPolygone(m.poste)
          ? [['n', Triangle, 'Nombre de côtés', 'tous égaux', `${m.n}`], ['cote', Ruler, 'Côté', 'longueur d’une corde', `${fr(r.cote)} m`]]
          : m.poste === 'compas'
            ? [['corde', Ruler, 'Corde', 'reportée sur le bord', `${fr(m.corde)} m`], ['reports', Spline, 'Reports', 'à partir de A', `${m.reports}`]]
            : m.poste === 'arc'
              ? [['rayon', Ruler, 'Rayon', 'de O jusqu’au bord', `${fr(M.RAYON)} m`], ['arc', CircleDot, 'Angle au centre', 'intercepte l’arc AB', `${m.arc}°`]]
              : [['oa', Ruler, 'OA et OA′', 'doivent être égales', `${fr(r.rayons[0])} et ${fr(r.rayons[1])} m`], ['ob', Ruler, 'OB et OB′', 'doivent être égales', `${fr(r.rayons[2])} et ${fr(r.rayons[3])} m`]],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_R} onChange={a.poste} />
      {M.estRosace(m.poste) && curseur('alpha', `Angle de rotation : ${m.alpha}°`, m.alpha, 20, 120, 1, (v) => a.regler('alpha', v))}
      {M.estPolygone(m.poste) && curseur('cotes', `Nombre de côtés : ${m.n}`, m.n, 3, 12, 1, (v) => a.regler('n', v))}
      {m.poste === 'compas' && curseur('corde', `Longueur de la corde : ${fr(m.corde)} m`, m.corde, 2, 6, 0.1, (v) => a.regler('corde', Math.round(v * 10) / 10))}
      {m.poste === 'polygone' && <Saisie champs={[['centre', 'Angle au centre (°)', 'decimal'], ['interieur', 'Angle du polygone (°)', 'decimal']]} bouton="Répondre" geste="repondre" onValide={(v) => a.repondre(v.centre, v.interieur)} />}
      {m.poste === 'arc' && <Saisie champs={[['longueur', 'Longueur de l’arc AB (m)', 'decimal']]} bouton="Répondre" geste="repondre" onValide={(v) => a.repondre(v.longueur)} />}
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.`}</p>
    </>
  ),
  objet: (m) => (m.poste === 'image' || M.estRosace(m.poste) ? 'bras-pochoir' : 'corde-tendue'),
  schemaTitre: 'Image par une rotation',
  schema: () => (
    <>
      <svg viewBox="0 0 220 124" className="gf-schema" role="img" aria-label="M prime est l’image de M par la rotation de centre O : O M prime égale O M">
        <defs>
          <marker id="rt-f" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
            <path d="M0 0L7 3L0 6z" fill="#d2422f" />
          </marker>
        </defs>
        <circle cx="96" cy="78" r="66" fill="#f7ecd2" stroke="#a65331" strokeDasharray="4 3" />
        <path d="M96 78L161 66M96 78L118 16" stroke="#1f63c4" strokeWidth="2.500" />
        <path d="M126 72A31 31 0 0 0 107 49" fill="none" stroke="#d2422f" strokeWidth="2.500" markerEnd="url(#rt-f)" />
        {[[88, 90, 'O'], [173, 68, 'M'], [130, 16, 'M′'], [136, 54, 'α']].map(([x, y, t]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700">
            {t}
          </text>
        ))}
      </svg>
      <p className="gd-note">Un centre, un angle, un sens. Polygone régulier à n côtés : on tourne de 360° ÷ n.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation, change l’angle, le nombre de côtés ou la corde.',
});
