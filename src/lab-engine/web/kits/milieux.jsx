'use client';
// Kit « droites des milieux » (Maths 4e, G2).
import dynamic from 'next/dynamic';
import { Equal, MoveUp, NotebookPen, RotateCw, Ruler, Triangle } from 'lucide-react';
import { moteurMilieux } from '@/lab-engine/models/milieux/moteur';
import * as M from '@/lab-engine/models/milieux/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../milieux/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../milieux/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const NATURES = [['quelconque', 'quelconque'], ['rectangle', 'toujours un rectangle'], ['parallelogramme', 'toujours un parallélogramme']];
const ORDRES = { marigot: 'place I et J aux milieux des cordes', charpente: 'fais glisser J jusqu’à ce que la pièce soit horizontale', fanion: 'fais pivoter les trois coins', etang: 'trouve sa largeur sans aide', champ: 'déplace les coins, observe les milieux' };
const MARES = ['marigot', 'etang'];

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (id, x, y) => o.faire((m) => M.deplacer(m, id, x, y)),
    hausser: (h) => o.faire((m) => M.hausser(m, h)),
    pivoter(s) {
      if (o.m().poste !== 'fanion') a.poste('fanion');
      o.voir('toile-ombrage');
      o.faire((m) => M.tourner180(m, s));
      const n = o.m().tours.length;
      if (n === 3) o.dire('Les trois coins recouvrent exactement la pièce du milieu : les quatre triangles sont superposables.', 'succes');
      else if (o.m().tours.includes(s)) o.dire(`Le coin ${s} a fait un demi-tour autour d’un milieu : il recouvre la pièce centrale.`);
    },
    noter() {
      o.voir('corde-arpenteur');
      const avant = o.m().essais.length;
      o.faire(M.noter);
      const m = o.m();
      const r = o.r();
      if (m.poste === 'fanion') return m.tours.length < 3 ? o.dire('Fais d’abord pivoter les trois coins.', 'attention') : o.dire(`Périmètre de ABC : ${fr(r.p)} m. Périmètre de IJK : ${fr(r.pm)} m, la moitié.`, 'succes');
      if (m.poste === 'champ') return m.essais.length === avant ? o.dire('Change nettement la forme du champ avant de noter encore.', 'attention') : o.dire(`Forme n° ${m.essais.length} : côtés du quadrilatère des milieux ${r.cotes.map((c) => fr(c)).join(' ; ')} m.`);
      if (!r.milieux) return o.dire(m.poste === 'charpente' ? `La pièce penche de ${fr(Math.abs(r.pente), 1)}°. Regarde la bulle.` : 'I et J ne sont pas encore aux milieux : compare les longueurs de chaque côté.', 'attention');
      if (m.poste === 'charpente') return o.dire(`La pièce est horizontale, donc parallèle à [BC]. J est au milieu de [AC] et IJ = ${fr(r.ij)} m, la moitié de ${fr(r.bc)} m.`, 'succes');
      return o.dire(`I et J sont les milieux, IJ = ${fr(r.ij)} m et (IJ) est parallèle à (BC).${m.poste === 'marigot' && !m.resolues.includes('deuxieme') ? ' Déplace A et note encore : que devient IJ ?' : ''}`, 'succes');
    },
    largeur(v) {
      const x = Number(String(v).replace(',', '.').replace(/\s|m/g, ''));
      if (!(x > 0)) return o.dire('Écris un nombre de mètres.', 'attention'), false;
      if (!MARES.includes(o.m().poste)) return o.dire('Cette question porte sur un marigot : choisis cette situation.', 'attention'), false;
      o.faire((m) => M.repondre(m, x));
      const { juste } = o.m().verdict;
      o.dire(juste ? `Oui, le marigot mesure ${fr(o.r().bc)} m de large : c’est le double de IJ.` : 'IJ mesure la moitié de BC, à condition que I et J soient les milieux.', juste ? 'succes' : 'attention');
      return juste;
    },
    nature(v) {
      if (o.m().poste !== 'champ') return undefined;
      if (o.m().essais.length < 3) return o.dire('Note d’abord trois formes de champ très différentes.', 'attention');
      o.faire((m) => M.repondre(m, v));
      const { juste } = o.m().verdict;
      return o.dire(juste ? 'Oui : chaque côté est parallèle à une diagonale du champ et mesure sa moitié. Les côtés opposés sont donc parallèles et égaux.' : 'Regarde les côtés opposés : longueurs et directions.', juste ? 'succes' : 'attention');
    },
    auMateriel(id) {
      if (id === 'niveau-bulle' && o.m().poste !== 'charpente') a.poste('charpente');
      if (id === 'toile-ombrage' && o.m().poste !== 'fanion') a.poste('fanion');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurMilieux,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...(m.poste === 'fanion' ? [...['A', 'B', 'C'].map((s) => [`pivoter-${s}`, `Pivoter le coin ${s}`, RotateCw, () => a.pivoter(s), m.tours.includes(s)]), '|'] : []),
    ['noter', m.poste === 'champ' ? 'Noter cette forme' : 'Noter les longueurs', NotebookPen, a.noter],
    ...(m.poste === 'champ' ? ['|', ...NATURES.map(([id, t]) => [id, t, Triangle, () => a.nature(id)])] : []),
  ],
  frise: ({ m, r }) => [r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) =>
    m.poste === 'fanion'
      ? [['p', Triangle, 'Périmètre de ABC', 'grande toile', `${fr(r.p)} m`], ['pm', Triangle, 'Périmètre de IJK', 'pièce du milieu', `${fr(r.pm)} m`]]
      : m.poste === 'champ'
        ? [['c1', Ruler, 'IJ et KL', 'côtés opposés', `${fr(r.cotes[0])} m et ${fr(r.cotes[2])} m`], ['c2', Ruler, 'JK et LI', 'côtés opposés', `${fr(r.cotes[1])} m et ${fr(r.cotes[3])} m`]]
        : [
            ['ai', Equal, 'AI et IB', 'corde de A à B', `${fr(r.ai)} m et ${fr(r.ib)} m`],
            ['aj', Equal, 'AJ et JC', 'corde de A à C', `${fr(r.aj)} m et ${fr(r.jc)} m`],
            ['ij', Ruler, 'IJ', m.poste === 'charpente' ? `BC mesure ${fr(r.bc)} m` : 'BC est inaccessible', `${fr(r.ij)} m`],
            m.poste === 'charpente' && ['pente', MoveUp, 'Pente de la pièce', 'niveau à bulle', `${fr(Math.abs(r.pente), 1)}°`],
          ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_M} onChange={a.poste} />
      {m.poste === 'charpente' && (
        <label className="gf-angle-cible">
          <span>{`Hauteur du toit : ${fr(m.pts.A.y - 2.4)} m`}</span>
          <input type="range" min="1.2" max="2.6" step="0.1" value={m.pts.A.y - 2.4} data-reglage="hauteur" onChange={(e) => a.hausser(Number(e.target.value))} />
        </label>
      )}
      {MARES.includes(m.poste) && <Saisie champs={[['largeur', 'Largeur BC du marigot (m)', 'decimal']]} bouton="Répondre" geste="repondre" onValide={(v) => a.largeur(v.largeur)} />}
      {m.poste === 'champ' && (
        <>
          <p className="rg-label">{`Le quadrilatère des milieux est… (${m.essais.length} formes notées)`}</p>
          <Puces options={NATURES} valeur={m.verdict?.choix ?? null} attribut="nature" onChange={a.nature} />
        </>
      )}
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.`}</p>
    </>
  ),
  objet: (m) => (m.poste === 'charpente' ? 'niveau-bulle' : m.poste === 'fanion' ? 'toile-ombrage' : 'corde-arpenteur'),
  schemaTitre: 'Droite des milieux',
  schema: () => (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Triangle ABC, I et J milieux de deux côtés, IJ parallèle à BC et deux fois plus court">
        <polygon points="80,10 20,92 196,92" fill="#e8f1fb" stroke="#0a2257" strokeWidth="2" />
        <line x1="50" y1="51" x2="138" y2="51" stroke="#1f9d4d" strokeWidth="3.500" />
        {[[80, 8, 'A'], [12, 102, 'B'], [204, 102, 'C'], [40, 52, 'I'], [148, 52, 'J']].map(([x, y, t]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700">
            {t}
          </text>
        ))}
        <text x="94" y="66" textAnchor="middle" fontSize="11" fill="#1f9d4d" fontWeight="700">
          IJ = BC ÷ 2
        </text>
      </svg>
      <p className="gd-note">Deux milieux donnent une parallèle, deux fois plus courte. Un milieu et une parallèle donnent l’autre milieu.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation et déplace les points entourés d’orange.',
});
