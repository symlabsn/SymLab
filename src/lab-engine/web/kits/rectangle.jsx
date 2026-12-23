'use client';
// Kit « triangle rectangle » (Maths 4e, G4).
import dynamic from 'next/dynamic';
import { ArrowRight, Check, Droplets, Equal, NotebookPen, RotateCcw, Ruler, Sigma, X } from 'lucide-react';
import { moteurRectangle } from '@/lab-engine/models/rectangle/moteur';
import * as M from '@/lab-engine/models/rectangle/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../rectangle/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../rectangle/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ORDRES = { cuves: 'retourne la machine et compare les niveaux d’eau', echelle: 'calcule où poser le pied de l’échelle', corde: 'répartis les 12 intervalles pour obtenir un angle droit', arene: 'déplace A et cherche l’angle droit', murs: 'chaque coin est-il d’équerre ?', poteau: 'calcule la longueur du poteau [AH]', pompiers: 'calcule d avec une échelle plus longue' };
const ECH = (p) => !!M.ECHELLES[p];
const OUI = [['oui', 'angle droit'], ['non', 'pas d’angle droit']];

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (id, x, y) => o.faire((m) => M.deplacer(m, id, x, y)),
    cote: (k, v) => o.faire((m) => ({ ...m, [k]: v, retourne: false })),
    noeud: (i, n) => o.faire((m) => M.noeud(m, i, n)),
    mur: (i) => o.faire((m) => ({ ...m, mur: i, verdict: null })),
    retourner() {
      if (o.m().poste !== 'cuves') a.poste('cuves');
      o.voir('cuves-pythagore');
      o.faire(M.retourner);
      const m = o.m();
      const r = o.r();
      if (!m.retourne) return o.dire('Machine remise à l’endroit : toute l’eau revient dans la grande cuve.');
      const d = r.somme - r.carre;
      if (m.angle === 90) return o.dire(`Les deux petites cuves sont pleines, sans une goutte de trop : ${fr(m.ab ** 2)} + ${fr(m.ac ** 2)} = ${fr(r.carre)} dm².`, 'succes');
      return o.dire(d > 0 ? `Angle aigu : il manque ${fr(d)} dm² d’eau pour remplir les deux petites cuves.` : `Angle obtus : ${fr(-d)} dm² d’eau ne trouvent pas de place.`);
    },
    noter() {
      const p = o.m().poste;
      if (p !== 'arene' && !ECH(p)) return undefined;
      o.voir(p === 'arene' ? 'piquet-terrain' : 'echelle-chantier');
      o.faire(M.noter);
      const m = o.m();
      const r = o.r();
      if (p === 'arene') {
        if (r.angle !== 90) return o.dire(`L’angle BAC mesure ${fr(r.angle, 1)}° : A est ${r.angle > 90 ? 'à l’intérieur' : 'à l’extérieur'} du cercle.`);
        return o.dire(r.trouves >= 3 ? 'Trois positions, toujours 90° : A est sur le cercle de diamètre [BC].' : `Angle droit ! A est sur le cercle et OA vaut 5 m. Cherche d’autres positions (${r.trouves} sur 3).`, 'succes');
      }
      return o.dire(`d² + h² : ${fr(m.d ** 2)} + ${fr(r.h ** 2)}, c’est toujours ${fr(r.carre)}, le carré de l’échelle.`);
    },
    repondre(v) {
      const p = o.m().poste;
      const x = Number(String(v).replace(',', '.').replace(/\s|m/g, ''));
      if (!(x > 0)) return o.dire('Écris un nombre de mètres.', 'attention'), false;
      if (!ECH(p) && p !== 'poteau') return o.dire('Choisis d’abord une situation avec une longueur à calculer.', 'attention'), false;
      o.faire((m) => M.repondre(m, x));
      const m = o.m();
      const { juste } = m.verdict;
      if (p === 'poteau') return o.dire(juste ? `Oui : AH = 3,6 × 4,8 ÷ 6, soit ${fr(M.attendu(m))} m. L’aire du triangle calculée de deux façons donne la même valeur.` : 'Calcule l’aire du triangle de deux façons : AB × AC ÷ 2 et BC × AH ÷ 2.', juste ? 'succes' : 'attention'), juste;
      const { l, h } = M.ECHELLES[p];
      return o.dire(juste ? `Oui : d² vaut ${fr(l ** 2)} − ${fr(h ** 2)}, soit ${fr(l ** 2 - h ** 2)}. L’échelle arrive juste à la fenêtre.` : `Avec d = ${fr(x)} m, l’échelle arrive à ${fr(o.r().h)} m. L’hypoténuse est l’échelle : d² est une différence.`, juste ? 'succes' : 'attention'), juste;
    },
    juger(c) {
      const p = o.m().poste;
      if (p !== 'corde' && p !== 'murs') return undefined;
      o.voir('corde-noeuds');
      o.faire((m) => M.juger(m, c));
      const r = o.r();
      const { juste } = o.m().verdict;
      const calcul = `Somme des carrés des deux petits côtés : ${fr(r.somme)}. Carré du plus grand : ${fr(r.carre)}.`;
      return o.dire(juste ? `${calcul} ${c === 'oui' ? 'Égalité : le triangle est rectangle.' : 'Pas d’égalité : le triangle n’est pas rectangle.'}` : `${calcul} Compare ces deux nombres.`, juste ? 'succes' : 'attention');
    },
    auMateriel(id) {
      const p = { 'cuves-pythagore': 'cuves', 'echelle-chantier': 'echelle', 'corde-noeuds': 'corde' }[id];
      const m = o.m().poste;
      if (p && m !== p && !(p === 'echelle' && ECH(m)) && !(p === 'corde' && m === 'murs')) a.poste(p);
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
  moteur: moteurRectangle,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    m.poste === 'cuves' && ['retourner', m.retourne ? 'Remettre à l’endroit' : 'Retourner la machine', RotateCcw, a.retourner, m.retourne],
    ...(m.poste === 'cuves' ? ['|', ...[75, 90, 105].map((g) => [`angle-${g}`, `Angle ${g}°`, Droplets, () => a.cote('angle', g), m.angle === g])] : []),
    (m.poste === 'arene' || ECH(m.poste)) && ['noter', 'Noter cette position', NotebookPen, a.noter],
    ...(m.poste === 'corde' || m.poste === 'murs' ? [['oui', 'Angle droit', Check, () => a.juger('oui')], ['non', 'Pas d’angle droit', X, () => a.juger('non')]] : []),
    m.poste === 'murs' && ['mur-suivant', 'Mur suivant', ArrowRight, () => a.mur((m.mur + 1) % M.MURS.length)],
  ],
  frise: ({ m, r }) => [m.poste === 'murs' ? M.MURS[m.mur][0] : r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) =>
    m.poste === 'cuves'
      ? [
          ['ab', Droplets, 'AB²', `AB mesure ${fr(m.ab)} dm`, `${fr(m.ab ** 2)} dm²`],
          ['ac', Droplets, 'AC²', `AC mesure ${fr(m.ac)} dm`, `${fr(m.ac ** 2)} dm²`],
          ['somme', Sigma, 'AB² + AC²', 'deux petites cuves', `${fr(r.somme)} dm²`],
          ['bc', Equal, 'BC²', `BC mesure ${fr(r.l[2])} dm`, `${fr(r.carre)} dm²`],
        ]
      : ECH(m.poste)
        ? [
            ['d', Ruler, 'Distance d', 'du pied au mur', `${fr(m.d)} m`],
            ['h', Ruler, 'Hauteur atteinte', 'sur le mur', m.poste === 'pompiers' && !m.verdict?.juste ? 'à calculer' : `${fr(r.h)} m`],
            ['l', Equal, 'Carré de l’échelle', `échelle de ${fr(r.l[2])} m`, `${fr(r.carre)} m²`],
          ]
        : m.poste === 'arene'
          ? [
              ['angle', Ruler, 'Angle BAC', 'vu depuis le point A', `${fr(r.angle, 1)}°`],
              ['oa', Ruler, 'OA', 'le rayon mesure 5 m', `${fr(Math.hypot(m.a.x, m.a.y))} m`],
              ['trouves', Check, 'Angles droits', 'positions éloignées', `${Math.min(3, r.trouves)} sur 3`],
            ]
          : m.poste === 'poteau'
            ? [['aire', Sigma, 'Aire de ABC', '3,6 × 4,8 ÷ 2', '8,64 m²'], ['bc', Ruler, 'BC', 'poutre du bas', '6 m']]
            : [
                ['cotes', Ruler, 'Longueurs', 'ruban tendu', r.l.map((v) => fr(v)).join(' ; ') + ' m'],
                ['somme', Sigma, 'Somme des carrés', 'deux petits côtés', `${fr(r.somme)} m²`],
                ['carre', Equal, 'Carré du plus grand', 'troisième côté', `${fr(r.carre)} m²`],
              ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_G} onChange={a.poste} />
      {m.poste === 'cuves' && (
        <>
          {curseur('ab', `AB : ${fr(m.ab)} dm`, m.ab, 2, 4, 0.5, (v) => a.cote('ab', v))}
          {curseur('ac', `AC : ${fr(m.ac)} dm`, m.ac, 2, 4, 0.5, (v) => a.cote('ac', v))}
          {curseur('angle', `Angle A : ${m.angle}°`, m.angle, 75, 105, 5, (v) => a.cote('angle', v))}
        </>
      )}
      {ECH(m.poste) && <Saisie champs={[['distance', `Distance d pour atteindre ${fr(M.ECHELLES[m.poste].h)} m (m)`, 'decimal']]} bouton="Poser l’échelle" geste="repondre" onValide={(v) => a.repondre(v.distance)} />}
      {m.poste === 'poteau' && <Saisie champs={[['hauteur', 'Longueur AH du poteau (m)', 'decimal']]} bouton="Répondre" geste="repondre" onValide={(v) => a.repondre(v.hauteur)} />}
      {m.poste === 'corde' && (
        <>
          {curseur('noeud-a', `AB : ${m.noeuds[0]} intervalles`, m.noeuds[0], 2, 5, 1, (v) => a.noeud(0, v))}
          {curseur('noeud-b', `AC : ${m.noeuds[1]} intervalles`, m.noeuds[1], 2, 5, 1, (v) => a.noeud(1, v))}
          <p className="gd-note">{`Il reste ${m.noeuds[2]} intervalles pour BC : 12 en tout.`}</p>
        </>
      )}
      {m.poste === 'murs' && <Choix id="mur" nom="Coin à vérifier" valeur={m.mur} options={M.MURS.map(([n], i) => [i, `${n}${m.verdicts[i] ? ' ✓' : ''}`])} onChange={a.mur} />}
      {(m.poste === 'corde' || m.poste === 'murs') && <Puces options={OUI} valeur={m.verdict?.choix ?? null} attribut="droit" onChange={a.juger} />}
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.`}</p>
    </>
  ),
  objet: (m) => (m.poste === 'cuves' ? 'cuves-pythagore' : ECH(m.poste) ? 'echelle-chantier' : m.poste === 'arene' ? 'piquet-terrain' : 'corde-noeuds'),
  schemaTitre: 'Théorème de Pythagore',
  schema: () => (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Triangle rectangle en A : BC au carré égale AB au carré plus AC au carré">
        <polygon points="60,20 60,92 156,92" fill="#e8f1fb" stroke="#0a2257" strokeWidth="2" />
        <path d="M60 80h12v12" fill="none" stroke="#d2422f" strokeWidth="2" />
        {[[50, 100, 'A'], [50, 20, 'B'], [168, 98, 'C']].map(([x, y, t]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700">
            {t}
          </text>
        ))}
        <text x="122" y="48" fontSize="11" fill="#d2422f" fontWeight="700">
          hypoténuse
        </text>
        <text x="110" y="114" textAnchor="middle" fontSize="13" fontWeight="800">
          BC² = AB² + AC²
        </text>
      </svg>
      <p className="gd-note">Le théorème sert à calculer une longueur. Sa réciproque sert à prouver qu’un angle est droit.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation, change les longueurs et l’angle.',
});
