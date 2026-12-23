'use client';
// Kit « carreaux algébriques » (Maths 4e, A2) : développer, factoriser et découper une terrasse.
import dynamic from 'next/dynamic';
import { Grid2x2, Grid3x3, LayoutGrid, Minus, Move, Package, Plus, Ruler, Scissors, Sigma } from 'lucide-react';
import { moteurTuiles } from '@/lab-engine/models/tuiles/moteur';
import * as M from '@/lab-engine/models/tuiles/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../tuiles/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../tuiles/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const OBJET = { developper: 'carreau-x', factoriser: 'lot-carreaux', difference: 'scie-carrelage' };
const SCENE = Object.fromEntries(Object.entries(OBJET).map(([k, v]) => [v, k]));

function gestes(o) {
  const a = {
    auMateriel: (id) => SCENE[id] && o.faire((m) => M.allerScene(m, SCENE[id])),
    scene(s) {
      o.voir(OBJET[s]);
      o.get().ui({ selection: OBJET[s] });
      o.faire((m) => M.allerScene(m, s));
    },
    x: (v) => o.faire((m) => (m.scene === 'difference' && M.reglerX(m, v).x <= m.n ? m : M.reglerX(m, v))),
    terme: (k, v) => o.faire((m) => M.reglerTerme(m, k, v)),
    coef: (k, v) => o.faire((m) => M.reglerCoef(m, k, v)),
    repondre(v) {
      const [A, B, C] = ['A', 'B', 'C'].map((k) => (String(v[k]).trim() === '' ? 0 : lire(v[k])));
      if (![A, B, C].every(Number.isFinite)) return o.dire('Écris un nombre dans chaque case (0 si le terme n’existe pas).', 'attention'), false;
      o.faire((m) => M.repondre(m, A, B, C));
      const { juste, produit } = o.m().reponse;
      const vrai = M.developpement(o.m());
      const quoi = vrai.A !== A ? 'les grands carreaux' : vrai.B !== B ? 'les bandes' : 'les petits carreaux';
      o.dire(juste ? `Juste : ${produit} = ${M.trinome(A, B, C)}.` : `Recompte ${quoi}, et n’oublie pas de retirer ce qui est hachuré en rouge.`, juste ? 'succes' : 'attention');
      return juste;
    },
    lot: (i) => o.faire((m) => M.choisirLot(m, i)),
    ranger(k) {
      o.faire((m) => M.ranger(m, m.rangees + k));
      const d = M.manque(o.m());
      if (d === 0) o.dire(`Le rectangle est complet : ${o.r().somme} = ${o.r().produit}.`, 'succes');
    },
    n: (v) => o.faire((m) => M.reglerN(m, v)),
    couper() {
      o.faire(M.couper);
      const m = o.m();
      o.dire(m.coupe ? `La bande a tourné : même aire, mais un rectangle de ${M.binome(1, m.n)} sur ${M.binome(1, -m.n)}.` : `Un carré de côté x, moins un coin de côté ${m.n}.`, m.coupe ? 'succes' : 'info');
    },
  };
  return a;
}
const TERMES = Array.from({ length: M.TERME.max - M.TERME.min + 1 }, (_, i) => M.TERME.min + i).map((v) => [v, v < 0 ? `− ${-v}` : `+ ${v}`]);

export default fabriquerKit({
  moteur: moteurTuiles,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ['scene-developper', 'Développer', Grid3x3, () => a.scene('developper'), m.scene === 'developper'],
    ['scene-factoriser', 'Factoriser', Package, () => a.scene('factoriser'), m.scene === 'factoriser'],
    ['scene-difference', 'Découper x² − n²', Scissors, () => a.scene('difference'), m.scene === 'difference'],
    '|',
    ['x-moins', 'x plus petit', Minus, () => a.x(m.x - 0.5)],
    ['x-plus', 'x plus grand', Plus, () => a.x(m.x + 0.5)],
    '|',
    m.scene === 'factoriser' && ['ranger-moins', 'Une bande en bas', Move, () => a.ranger(-1), false, m.rangees === 0],
    m.scene === 'factoriser' && ['ranger-plus', 'Une bande à droite', Move, () => a.ranger(1), false, m.rangees === M.LOTS[m.lot][0]],
    m.scene === 'difference' && ['couper', m.coupe ? 'Remettre en place' : 'Couper et tourner', Scissors, a.couper],
  ],
  frise: ({ m, r }) =>
    ({
      developper: [`Terrasse ${r.produit}`, m.reponse?.juste && m.reponse.produit === r.produit ? `= ${r.somme}` : 'compte les carreaux de chaque sorte et écris l’aire'],
      factoriser: [`Lot : ${r.somme}`, r.manque === 0 ? `rectangle complet : ${r.produit}` : r.manque > 0 ? `il manque ${r.manque} petit${r.manque > 1 ? 's' : ''} carreau${r.manque > 1 ? 'x' : ''} : change le rangement des bandes` : `${-r.manque} petit${r.manque < -1 ? 's' : ''} carreau${r.manque < -1 ? 'x' : ''} en trop : change le rangement des bandes`],
      difference: [m.coupe ? `Rectangle ${r.produit}` : `Carré découpé : ${r.somme}`, `aire ${fr(r.aireProduit)} dans les deux cas, avec x = ${fr(m.x)}`],
    })[m.scene],
  cartes: ({ m, r }) => [
    ['x', Ruler, 'Côté x', 'réglable', fr(m.x)],
    m.scene !== 'difference' && ['grands', Grid2x2, 'Grands carreaux', 'aire x × x', m.scene === 'factoriser' ? '1' : m.reponse?.juste ? String(r.compte.x2) : 'à compter'],
    m.scene !== 'difference' && ['bandes', LayoutGrid, 'Bandes', 'aire x × 1', m.scene === 'factoriser' ? String(M.LOTS[m.lot][0]) : m.reponse?.juste ? String(r.compte.x) : 'à compter'],
    m.scene !== 'difference' && ['petits', Grid3x3, 'Petits carreaux', 'aire 1 × 1', m.scene === 'factoriser' ? String(M.LOTS[m.lot][1]) : m.reponse?.juste ? String(r.compte['1']) : 'à compter'],
    ['aire-produit', Sigma, 'Aire en produit', r.produit, fr(r.aireProduit)],
    ['aire-somme', Sigma, 'Aire en somme', m.scene !== 'developper' || m.reponse?.juste ? r.somme : 'carreaux comptés un par un', fr(r.aireSomme)],
  ],
  reglages: ({ m, a }) => (
    <>
      <Curseur id="x" nom="Côté x" valeur={m.x} min={M.X.min} max={M.X.max} pas={M.X.pas} texte={fr(m.x)} onChange={a.x} />
      {m.scene === 'developper' && (
        <>
          <Choix id="c" nom="Longueur : nombre de x" valeur={m.c} options={[[1, 'x'], [2, '2x']]} onChange={(v) => a.coef('c', v)} />
          <Choix id="a" nom="Longueur : terme ajouté" valeur={m.a} options={TERMES} onChange={(v) => a.terme('a', v)} />
          <Choix id="d" nom="Largeur : nombre de x" valeur={m.d} options={[[1, 'x'], [2, '2x']]} onChange={(v) => a.coef('d', v)} />
          <Choix id="b" nom="Largeur : terme ajouté" valeur={m.b} options={TERMES} onChange={(v) => a.terme('b', v)} />
          <p className="rg-label">{`${M.produitEcrit(m)} = A x² + B x + C`}</p>
          <Saisie champs={[['A', 'A ='], ['B', 'B ='], ['C', 'C =']]} bouton="Vérifier" geste="repondre" onValide={a.repondre} />
        </>
      )}
      {m.scene === 'factoriser' && <Choix id="lot" nom="Lot de carreaux" valeur={m.lot} options={M.LOTS.map(([p, q], i) => [i, M.trinome(1, p, q)])} onChange={a.lot} />}
      {m.scene === 'difference' && <Curseur id="n" nom="Coin retiré : côté" valeur={m.n} min={1} max={Math.floor(m.x - 1)} texte={String(m.n)} onChange={a.n} />}
      <p className="gd-note">x est une longueur que l’on peut changer : l’égalité entre le produit et la somme reste vraie.</p>
    </>
  ),
  objet: (m) => OBJET[m.scene],
  schemaTitre: 'Double distributivité et identités remarquables',
  schema: () => (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Rectangle de côtés x + a et x + b découpé en quatre">
        <rect x="50" y="20" width="60" height="50" fill="#cfe0f4" stroke="#0a2257" />
        <rect x="110" y="20" width="30" height="50" fill="#d5ebd2" stroke="#0a2257" />
        <rect x="50" y="70" width="60" height="22" fill="#d5ebd2" stroke="#0a2257" />
        <rect x="110" y="70" width="30" height="22" fill="#f7dfb0" stroke="#0a2257" />
        <g fontSize="10" textAnchor="middle" fill="#0a2257">
          <text x="80" y="49">x²</text>
          <text x="125" y="49">ax</text>
          <text x="80" y="85">bx</text>
          <text x="125" y="85">ab</text>
          <text x="80" y="14">x</text>
          <text x="125" y="14">a</text>
          <text x="40" y="49">x</text>
          <text x="40" y="85">b</text>
        </g>
      </svg>
      <p className="gd-note">(x + a)(x + b) = x² + ax + bx + ab. Trois cas à connaître : (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².</p>
    </>
  ),
  libre: 'Mode libre : invente une terrasse, écris son aire de deux façons et change la valeur de x.',
});
