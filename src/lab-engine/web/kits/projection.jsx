'use client';
// Kit « projection orthogonale » (Maths 4e, G6).
import dynamic from 'next/dynamic';
import { ArrowDown, Check, Moon, NotebookPen, Ruler, Sun, Target } from 'lucide-react';
import { NOM_CAS, moteurProjection } from '@/lab-engine/models/projection/moteur';
import * as M from '@/lab-engine/models/projection/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../projection/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../projection/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ORDRES = { point: 'fais glisser H jusqu’à l’angle droit', segment: 'tourne l’échelle et observe son ombre', milieu: 'place l’ombre I′ du milieu I', repere: 'calcule les coordonnées du milieu M', ombre: 'incline l’échelle pour une ombre de 3 m', quart: 'place l’ombre L′ d’une lanterne au milieu de [AI]', symetrique: 'place B pour que M soit le milieu de [AB]' };
const HEURE = ['segment', 'milieu'];

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (id, x, y) => o.faire((m) => M.deplacer(m, id, x, y)),
    heure(h) {
      if (!HEURE.includes(o.m().poste)) return undefined;
      o.faire((m) => ({ ...m, heure: h, verdict: null }));
      return o.dire(h === 'matin' ? 'Le matin, les rayons arrivent inclinés : l’ombre n’est plus la projection orthogonale.' : 'À midi au zénith, les rayons sont perpendiculaires au sol : l’ombre est la projection orthogonale.');
    },
    verifier() {
      const p = o.m().poste;
      if (p === 'repere') return o.dire('Écris les deux coordonnées de M dans les réglages.', 'attention');
      o.voir(p === 'point' ? 'rampe-chargement' : p === 'symetrique' ? 'mur-quadrille' : 'echelle-suspendue');
      const avant = o.m().resolues.length;
      o.faire(M.verifier);
      const m = o.m();
      const r = o.r();
      const { juste } = m.verdict;
      const ton = juste ? 'succes' : 'attention';
      if (p === 'point') return o.dire(juste ? `H est le projeté orthogonal de M sur (d). MH = ${fr(r.mh)} m : c’est la plus courte distance de M à la rampe.` : `L’angle mesure ${fr(r.angle)}°. Le fil à plomb est vertical, mais la rampe est inclinée : il ne donne pas la perpendiculaire à (d).`, ton);
      if (p === 'segment') {
        if (!juste) return o.dire('Reviens à midi : ces rayons ne sont pas perpendiculaires au sol.', ton);
        const n = ['parallele', 'perpendiculaire', 'oblique'].filter((k) => m.resolues.includes(k)).length;
        const dit = { parallele: 'Échelle parallèle au sol : l’ombre garde la longueur de l’échelle.', perpendiculaire: 'Échelle perpendiculaire au sol : l’ombre se réduit à un point.', oblique: `Échelle inclinée : l’ombre mesure ${fr(r.ombre)} m, moins que les 5 m de l’échelle.` }[r.cas];
        return o.dire(`${dit} ${n === 3 ? 'Les trois cas sont notés.' : `${n} cas sur 3.`}`, avant < m.resolues.length ? 'succes' : 'info');
      }
      if (p === 'milieu') {
        if (m.heure !== 'midi') return o.dire('Reviens à midi pour avoir la projection orthogonale.', 'attention');
        return o.dire(juste ? `A′I′ et I′B′ mesurent toutes les deux ${fr(r.ai)} m : I′ est le milieu de [A′B′]. ${m.releves.length >= 2 ? 'La projection conserve le milieu.' : 'Change l’inclinaison et recommence.'}` : `A′I′ mesure ${fr(r.ai)} m et I′B′ mesure ${fr(r.ib)} m. Descends tout droit depuis la lanterne.`, ton);
      }
      if (p === 'ombre') return o.dire(juste ? 'Oui : 3 m d’ombre pour 5 m d’échelle. B est donc 4 m plus haut ou plus bas que A (Pythagore).' : `L’ombre mesure ${fr(r.ombre)} m. Fais tourner l’échelle en tirant sur B.`, ton);
      if (p === 'quart') return o.dire(juste ? 'Oui : L est au quart de l’échelle, donc L′ est au quart de l’ombre.' : `A′L′ mesure ${fr(r.ai)} m sur ${fr(r.ombre)} m d’ombre. Prends le milieu, puis encore le milieu.`, ton);
      const c = M.centre(m);
      return o.dire(juste ? 'Oui : M(−1 ; 3) est le milieu de [AB].' : `Le milieu de [AB] est en (${fr(c.x)} ; ${fr(c.y)}). Il faut arriver en (−1 ; 3).`, ton);
    },
    repondre(x, y) {
      if (o.m().poste !== 'repere') return o.dire('Choisis d’abord « Le mur quadrillé ».', 'attention'), false;
      const [u, v] = [x, y].map((t) => Number(String(t).replace(',', '.').replace('−', '-').replace(/\s/g, '')));
      if (!Number.isFinite(u) || !Number.isFinite(v) || x === '' || y === '') return o.dire('Écris deux nombres.', 'attention'), false;
      o.voir('mur-quadrille');
      o.faire((m) => M.repondre(m, u, v));
      const { juste } = o.m().verdict;
      return o.dire(juste ? 'Oui, M(−1 ; 2,5). Chaque coordonnée de M est la moyenne de celles de A et de B.' : 'Projette A et B sur chaque axe, puis prends le milieu des deux projetés : somme divisée par 2.', juste ? 'succes' : 'attention'), juste;
    },
    auMateriel(id) {
      const p = { 'echelle-suspendue': 'segment', 'fil-plomb': 'point', 'rampe-chargement': 'point', 'mur-quadrille': 'repere' }[id];
      const m = o.m();
      if (p === 'point' ? m.poste !== 'point' : p === 'repere' ? !M.surMur(m) : p && !M.PERCHE[m.poste]) a.poste(p);
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurProjection,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    m.poste !== 'repere' && ['verifier', m.poste === 'segment' ? 'Noter ce cas' : 'Vérifier', m.poste === 'segment' ? NotebookPen : Check, a.verifier],
    ...(HEURE.includes(m.poste) ? ['|', ['midi', 'Soleil au zénith', Sun, () => a.heure('midi'), m.heure === 'midi'], ['matin', 'Soleil du matin', Moon, () => a.heure('matin'), m.heure === 'matin']] : []),
  ],
  frise: ({ m, r }) => [r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) =>
    m.poste === 'point'
      ? [['mh', Ruler, 'Longueur MH', 'corde tendue', `${fr(r.mh)} m`], ['angle', Target, 'Angle en H', 'entre (MH) et (d)', `${fr(r.angle, 1)}°`]]
      : M.surMur(m)
        ? [['axes', Target, 'Projetés de A et B', 'sur l’axe des abscisses', M.bouts(m).map((p) => fr(p.x)).join(' et ')], ['axes-y', Target, 'Projetés de A et B', 'sur l’axe des ordonnées', M.bouts(m).map((p) => fr(p.y)).join(' et ')]]
        : [
            ['ab', Ruler, 'Échelle AB', NOM_CAS[r.cas], `${fr(r.ab)} m`],
            ['ombre', ArrowDown, 'Ombre A′B′', m.heure === 'midi' ? 'projection orthogonale' : 'rayons inclinés', `${fr(r.ombre)} m`],
            (m.poste === 'milieu' || m.poste === 'quart') && ['ai', Ruler, m.poste === 'milieu' ? 'A′I′ et I′B′' : 'A′L′ et L′B′', 'mesurées au sol', `${fr(r.ai)} et ${fr(r.ib)} m`],
          ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_P} onChange={a.poste} />
      {m.poste === 'repere' && <Saisie champs={[['x', 'Abscisse de M', 'text'], ['y', 'Ordonnée de M', 'text']]} bouton="Répondre" geste="repondre" onValide={(v) => a.repondre(v.x, v.y)} />}
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.`}</p>
      {M.PERCHE[m.poste] && <p className="gd-note">Tire sur A pour déplacer l’échelle, sur B pour la faire tourner.</p>}
    </>
  ),
  objet: (m) => (m.poste === 'point' ? 'rampe-chargement' : M.surMur(m) ? 'mur-quadrille' : 'echelle-suspendue'),
  schemaTitre: 'Projeté orthogonal',
  schema: () => (
    <>
      <svg viewBox="0 0 220 116" className="gf-schema" role="img" aria-label="A prime, I prime et B prime sont les projetés de A, I et B sur la droite d">
        <path d="M10 92H210" stroke="#0a2257" strokeWidth="2.500" />
        <path d="M40 66L180 18" stroke="#d2422f" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 66V92M110 42V92M180 18V92" stroke="#1f63c4" strokeWidth="1.600" strokeDasharray="4 3" />
        <path d="M40 82h10v10M110 82h10v10M170 92v-10h10" fill="none" stroke="#1f9d4d" strokeWidth="1.600" />
        {[[40, 56, 'A'], [110, 32, 'I'], [186, 14, 'B'], [40, 108, 'A′'], [110, 108, 'I′'], [180, 108, 'B′'], [206, 86, '(d)']].map(([x, y, t]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700">
            {t}
          </text>
        ))}
      </svg>
      <p className="gd-note">La longueur change en général, mais le milieu reste le milieu.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation, déplace les points et change l’heure du soleil.',
});
