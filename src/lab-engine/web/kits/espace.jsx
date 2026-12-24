'use client';
// Kit « géométrie dans l'espace » (Maths 4e, G8).
import dynamic from 'next/dynamic';
import { Check, Eye, Layers, MoveDiagonal, Ruler, Scissors, Slash, Triangle } from 'lucide-react';
import { NOM_RELATION, moteurEspace } from '@/lab-engine/models/espace/moteur';
import * as M from '@/lab-engine/models/espace/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../espace/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../espace/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ORDRES = { droites: 'touche deux poutres, puis dis leur position', faces: 'choisis deux plans, puis dis leur position', mat: 'mesure l’angle dans deux directions du sol', pasteque: 'calcule le rayon r de la tranche', orthogonale: 'trouve une droite orthogonale à (BD), non coplanaire avec elle', diagonale: 'calcule la longueur de la perche [AG]', tranche: 'place le couteau pour que r mesure 9 cm' };
const RELATIONS = Object.entries(NOM_RELATION);
const PLANS = [['paralleles', 'parallèles'], ['secantes', 'sécants']];

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    choisirDroite(d) {
      const p = o.m().poste;
      if (p !== 'droites' && p !== 'orthogonale') return undefined;
      o.faire((m) => M.choisirDroite(m, d));
      const m = o.m();
      return o.dire(`Droites choisies : (${m.d1}) et (${m.d2}).`);
    },
    choisirPlan(p) {
      if (o.m().poste !== 'faces') return undefined;
      o.faire((m) => M.choisirPlan(m, p));
      return o.dire(`Plans choisis : (${o.m().p1}) et (${o.m().p2}).`);
    },
    regler: (k, v) => o.faire((m) => M.regler(m, k, v)),
    incliner: (k, v) => o.faire((m) => M.incliner(m, k, v)),
    tourner: (v) => o.faire((m) => ({ ...m, dir: ((v % 360) + 360) % 360 })),
    couteau: (v) => o.faire((m) => M.placerCouteau(m, v)),
    transparence: () => M.surFruit(o.m().poste) && o.faire((m) => ({ ...m, transparent: !m.transparent })),
    juger(c) {
      const p = o.m().poste;
      if (!['droites', 'faces', 'orthogonale'].includes(p)) return undefined;
      o.voir('abri-marche');
      o.faire((m) => M.juger(m, c));
      const m = o.m();
      const r = o.r();
      const { juste } = m.verdict;
      const ton = juste ? 'succes' : 'attention';
      const [d1, d2] = [`(${m.d1})`, `(${m.d2})`];
      if (p === 'faces') {
        if (!juste) return o.dire(r.plansParalleles ? 'Ces deux plans n’ont aucun point commun, même prolongés.' : `Cherche leurs points communs : ces deux plans contiennent (${M.intersection(m.p1, m.p2)}).`, ton);
        return o.dire(r.plansParalleles ? 'Oui, parallèles : ils sont perpendiculaires à une même droite.' : `Oui, sécants : ils se coupent suivant la droite (${M.intersection(m.p1, m.p2)}).`, ton);
      }
      if (p === 'orthogonale') return o.dire(juste ? `Oui : ${d2} est perpendiculaire au plan (ABC), donc orthogonale à toutes ses droites, même à (BD) qu’elle ne coupe pas.` : r.relation !== 'non-coplanaires' ? `${d2} et (BD) sont coplanaires. Cherche une droite qui ne coupe pas (BD).` : `${d2} n’est pas orthogonale à (BD) : l’angle mesure ${fr(r.angle, 0)}°.`, ton);
      const ort = r.orthogonales ? ' Elles sont orthogonales.' : '';
      if (juste) return o.dire({ secantes: `Oui : ${d1} et ${d2} se coupent en ${M.commun(m.d1, m.d2)}. Un plan les contient toutes les deux.${ort}`, paralleles: `Oui : ${d1} et ${d2} sont parallèles. Un plan les contient toutes les deux.`, 'non-coplanaires': `Oui : ${d1} et ${d2} ne se coupent pas et ne sont pas parallèles. Aucun plan ne les contient.${ort}` }[r.relation], ton);
      return o.dire({ secantes: 'Regarde bien : ces deux droites ont un point commun.', paralleles: 'Ces deux droites ont la même direction.', 'non-coplanaires': 'Tourne autour de l’abri : elles semblent se croiser, mais l’une passe derrière l’autre.' }[r.relation], ton);
    },
    mesurerAngle() {
      if (o.m().poste !== 'mat') return undefined;
      o.voir('equerre-chantier');
      o.faire(M.mesurerAngle);
      const m = o.m();
      const { angleMat: g } = o.r();
      if (m.verdict.juste) return o.dire('90° avec deux droites sécantes du sol : le mât est perpendiculaire au plan du sol, donc à toutes ses droites.', 'succes');
      return o.dire(g === 90 ? 'Angle droit dans cette direction. Une seule droite ne suffit pas : tourne l’équerre et mesure encore.' : `L’angle mesure ${fr(g)}° : le mât penche. Règle les haubans.`, g === 90 ? 'info' : 'attention');
    },
    couper() {
      const p = o.m().poste;
      if (!M.surFruit(p)) return undefined;
      o.voir('couteau-plan');
      if (o.m().d >= M.R) return o.dire('À 15 cm du centre, le couteau touche la pastèque en un seul point : le plan est tangent.', 'attention');
      o.faire(M.couper);
      const m = o.m();
      if (p === 'pasteque') return o.dire('La tranche est un disque. Calcule son rayon r avec le triangle OHM, rectangle en H.');
      return o.dire(m.verdict.juste ? 'Oui : 15² − 12², c’est 225 − 144, donc 81, et r mesure 9 cm.' : `Ici, r mesure ${fr(o.r().section)} cm. ${o.r().section > 9 ? 'Éloigne' : 'Rapproche'} le couteau du centre.`, m.verdict.juste ? 'succes' : 'attention');
    },
    repondre(v) {
      const p = o.m().poste;
      const x = Number(String(v).replace(',', '.').replace(/[\scm]/g, ''));
      if (!(x >= 0) || v === '') return o.dire('Écris un nombre.', 'attention'), false;
      if (p !== 'pasteque' && p !== 'diagonale') return o.dire('Choisis d’abord la pastèque ou la perche.', 'attention'), false;
      o.voir(p === 'pasteque' ? 'pasteque' : 'abri-marche');
      o.faire((m) => M.repondre(m, x));
      const m = o.m();
      const { juste } = m.verdict;
      if (p === 'diagonale') return o.dire(juste ? 'Oui : AF² vaut 36 + 9, soit 45 ; puis AG² vaut 45 + 4, soit 49. La perche mesure 7 m.' : 'Applique Pythagore deux fois : dans ABF pour trouver AF², puis dans AFG, rectangle en F.', juste ? 'succes' : 'attention'), juste;
      return o.dire(juste ? `Oui : r² vaut 225 − ${fr(m.d ** 2)}, soit ${fr(225 - m.d ** 2)}, donc r ≈ ${fr(o.r().section)} cm. ${m.releves.length < 2 ? 'Change la position du couteau et recommence.' : ''}` : 'OHM est rectangle en H : r² = R² − d². Attention, [OM] est l’hypoténuse.', juste ? 'succes' : 'attention'), juste;
    },
    auMateriel(id) {
      const p = o.m().poste;
      if (id === 'abri-marche' && !M.surAbri(p)) a.poste('droites');
      if ((id === 'mat-drapeau' || id === 'equerre-chantier') && p !== 'mat') a.poste('mat');
      if ((id === 'pasteque' || id === 'couteau-plan') && !M.surFruit(p)) a.poste('pasteque');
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
const DROITES = M.DROITES.map((d) => [d, `(${d})`]);
const FACES = M.PLANS.map(([p, , n]) => [p, `(${p}), ${n}`]);

export default fabriquerKit({
  moteur: moteurEspace,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...(m.poste === 'droites' ? RELATIONS.map(([id, nom]) => [id, nom[0].toUpperCase() + nom.slice(1), Slash, () => a.juger(id)]) : []),
    ...(m.poste === 'faces' ? PLANS.map(([id, nom]) => [id, nom[0].toUpperCase() + nom.slice(1), Layers, () => a.juger(id)]) : []),
    m.poste === 'orthogonale' && ['verifier', 'Vérifier', Check, () => a.juger('orthogonale')],
    m.poste === 'mat' && ['mesurer-angle', 'Mesurer à l’équerre', Triangle, a.mesurerAngle],
    M.surFruit(m.poste) && ['couper', 'Couper', Scissors, a.couper, m.coupee],
    M.surFruit(m.poste) && ['transparence', 'Voir à travers', Eye, a.transparence, m.transparent],
  ],
  frise: ({ m, r }) => [m.poste === 'droites' ? `(${m.d1}) et (${m.d2})` : m.poste === 'faces' ? `Plans (${m.p1}) et (${m.p2})` : r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) =>
    m.poste === 'droites' || m.poste === 'orthogonale'
      ? [['paire', Slash, `(${m.d1}) et (${m.d2})`, 'droites prolongées', m.verdict?.juste ? NOM_RELATION[r.relation] : 'à classer'], ['angle', Triangle, 'Angle entre elles', 'avec une parallèle', m.verdict ? `${fr(r.angle, 0)}°` : 'à trouver']]
      : m.poste === 'faces'
        ? [['paire', Layers, `(${m.p1}) et (${m.p2})`, 'plans prolongés', m.verdict?.juste ? (r.plansParalleles ? 'parallèles' : 'sécants') : 'à classer']]
        : m.poste === 'mat'
          ? [['angle', Triangle, 'Angle à l’équerre', `direction ${m.dir}°`, m.mesures.some((x) => x.dir === m.dir) ? `${fr(r.angleMat)}°` : 'à mesurer'], ['droits', Check, 'Angles droits', 'droites du sol', `${m.mesures.filter((x) => x.angle === 90).length} sur ${m.mesures.length}`]]
          : M.surFruit(m.poste)
            ? [['rayon', Ruler, 'Rayon R', 'de la pastèque', `${M.R} cm`], ['d', MoveDiagonal, 'Distance d', 'du centre au couteau', `${fr(m.d)} cm`], ['r', Ruler, 'Rayon r', 'de la tranche', m.verdict?.juste || (m.poste === 'tranche' && m.coupee) ? `${fr(r.section)} cm` : 'à calculer']]
            : [['ab', Ruler, 'AB, BF et FG', 'arêtes de l’abri', '6, 3 et 2 m'], ['ag', MoveDiagonal, 'Diagonale AG', 'la plus longue perche', m.verdict?.juste ? '7 m' : 'à calculer']],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_E} onChange={a.poste} />
      {m.poste === 'droites' && <Choix id="d1" nom="Première droite" valeur={m.d1} options={DROITES.filter(([d]) => d !== m.d2)} onChange={(v) => a.regler('d1', v)} />}
      {(m.poste === 'droites' || m.poste === 'orthogonale') && <Choix id="d2" nom="Seconde droite" valeur={m.d2} options={DROITES.filter(([d]) => d !== m.d1)} onChange={(v) => a.regler('d2', v)} />}
      {m.poste === 'droites' && <Puces options={RELATIONS} valeur={m.verdict?.choix ?? null} attribut="relation" onChange={a.juger} />}
      {m.poste === 'faces' && (
        <>
          <Choix id="p1" nom="Premier plan" valeur={m.p1} options={FACES.filter(([p]) => p !== m.p2)} onChange={(v) => a.regler('p1', v)} />
          <Choix id="p2" nom="Second plan" valeur={m.p2} options={FACES.filter(([p]) => p !== m.p1)} onChange={(v) => a.regler('p2', v)} />
          <Puces options={PLANS} valeur={m.verdict?.choix ?? null} attribut="plans" onChange={a.juger} />
        </>
      )}
      {m.poste === 'mat' && (
        <>
          {curseur('dir', `Direction de l’équerre : ${m.dir}°`, m.dir, 0, 345, 15, a.tourner)}
          {curseur('ix', `Haubans gauche et droite : ${fr(m.ix)}°`, m.ix, -10, 10, 1, (v) => a.incliner('ix', v))}
          {curseur('iy', `Haubans avant et arrière : ${fr(m.iy)}°`, m.iy, -10, 10, 1, (v) => a.incliner('iy', v))}
        </>
      )}
      {M.surFruit(m.poste) && curseur('d', `Distance du couteau au centre : ${fr(m.d)} cm`, m.d, 0, 15, 0.5, a.couteau)}
      {m.poste === 'pasteque' && <Saisie champs={[['section', 'Rayon r de la tranche (cm)', 'decimal']]} bouton="Répondre" geste="repondre" onValide={(v) => a.repondre(v.section)} />}
      {m.poste === 'diagonale' && <Saisie champs={[['ag', 'Longueur AG (m)', 'decimal']]} bouton="Répondre" geste="repondre" onValide={(v) => a.repondre(v.ag)} />}
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.`}</p>
    </>
  ),
  objet: (m) => (M.surAbri(m.poste) ? 'abri-marche' : m.poste === 'mat' ? 'equerre-chantier' : 'pasteque'),
  schemaTitre: 'Sphère coupée par un plan',
  schema: () => (
    <>
      <svg viewBox="0 0 220 122" className="gf-schema" role="img" aria-label="Le triangle O H M est rectangle en H : r au carré égale R au carré moins d au carré">
        <circle cx="96" cy="62" r="54" fill="#f7c9c4" stroke="#3f7a35" strokeWidth="4" />
        <ellipse cx="130" cy="62" rx="10" ry="42" fill="none" stroke="#1f9d4d" strokeWidth="2" />
        <path d="M96 62H130" stroke="#d2422f" strokeWidth="2.500" />
        <path d="M130 62V20" stroke="#1f9d4d" strokeWidth="2.500" />
        <path d="M96 62L130 20" stroke="#c98a12" strokeWidth="2.500" />
        {[[88, 72, 'O'], [138, 74, 'H'], [138, 16, 'M'], [113, 74, 'd'], [104, 38, 'R'], [140, 46, 'r']].map(([x, y, t]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700">
            {t}
          </text>
        ))}
        <text x="184" y="66" textAnchor="middle" fontSize="11" fontWeight="800">
          r² = R² − d²
        </text>
      </svg>
      <p className="gd-note">Dans l’espace, deux droites qui ne se coupent pas ne sont pas forcément parallèles.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation, change les droites, les plans, le mât ou la coupe.',
});
