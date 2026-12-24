'use client';
// Kit « racine carrée » (Maths 3e, A1).
import dynamic from 'next/dynamic';
import { ArrowLeftRight, Check, Grid2x2, Grid3x3, Maximize2, Minimize2, PencilLine, Ruler, Scissors, Square, Undo2 } from 'lucide-react';
import { ecrireR, metres, moteurRacine, valeurR } from '@/lab-engine/models/racine/moteur';
import * as M from '@/lab-engine/models/racine/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../racine/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../racine/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const OBJET = { carre: 'cordeau-carre', gazon: 'plaques-gazon', partage: 'cordeaux-partage', somme: 'cordeau-carre' };

function gestes(o) {
  const a = {
    poste: (p) => o.faire((m) => (m.poste === p ? m : M.changerPosteRacine(m, p))),
    auMateriel(id) {
      if (id === 'plaques-gazon') a.poste('gazon');
      if (id === 'cordeaux-partage') a.poste('partage');
      if ((id === 'cordeau-carre' && o.m().poste !== 'somme') || id === 'mesureur-aire') a.poste('carre');
    },
    aire: (v) => o.faire((m) => M.changerAire(m, v)),
    pas: (p) => o.faire((m) => M.changerPas(m, p)),
    regler: (cm) => o.faire((m) => M.reglerCote(m, cm)),
    allonger(n) {
      o.voir('mesureur-aire');
      o.faire((m) => M.reglerCote(m, m.cm + n * m.pas));
      const r = o.r();
      o.dire(`Côté ${fr(r.cote)} m : ${fr(r.cote)}² = ${fr(r.aire, 4)} m².`);
    },
    noter() {
      o.voir('mesureur-aire');
      o.faire(M.noterCote);
      const { m, r } = { m: o.m(), r: o.r() };
      if (r.signe === 0) return o.dire(`${fr(r.cote)}² = ${m.aire} : √${m.aire} = ${fr(r.cote)} exactement.`, 'succes');
      const fin = m.bas !== null && m.haut !== null ? m.haut - m.bas : 999;
      return o.dire(`${fr(r.cote)} m est trop ${r.signe < 0 ? 'court' : 'long'} (${fr(r.aire, 4)} m²). ${r.encadrement}.${fin <= 1 ? ' Encadrement au centième !' : fin <= 10 ? ' Encadrement au dixième.' : ''}`, fin <= 10 ? 'succes' : 'info');
    },
    gazon() {
      o.voir('plaques-gazon');
      o.faire((m) => M.avancerGazon(m));
      o.dire(o.m().coupe === 1 ? 'Chaque carré est coupé selon une diagonale : quatre triangles rectangles isocèles.' : 'Les quatre triangles forment un carré de 2 m². Son côté est la diagonale d’un carré de 1 m : √2 m.', o.m().coupe === 2 ? 'succes' : 'info');
    },
    remettre: () => o.faire((m) => M.avancerGazon(m, 0)),
    partager(n) {
      o.voir('cordeaux-partage');
      o.faire((m) => M.partager(m, m.n + n));
      const { m, r } = { m: o.m(), r: o.r() };
      o.dire(m.n === 1 ? `Le carré entier : ${m.aire} m².` : `${m.n * m.n} petits carrés de ${m.aire} ÷ ${m.n * m.n} = ${fr(r.part, 3)} m² chacun.${r.partEntiere ? ` Le côté vaut ${m.n} fois √${r.part}.` : ''}`, r.partEntiere && m.n > 1 ? 'succes' : 'info');
    },
    ecrire(v) {
      const [p, q] = [lire(v.a || '1'), lire(v.b)];
      if (!Number.isInteger(p) || !Number.isInteger(q) || p < 1 || q < 1) return o.dire('Écris deux nombres entiers : a devant le radical, b dessous.', 'attention'), false;
      if (M.carreCherche(o.m()) === null) return o.dire('Ces deux racines ne se réduisent pas en un seul terme a√b.', 'attention'), false;
      o.faire((m) => M.ecrireRacine(m, p, q));
      const e = o.m().ecriture;
      const c = M.carreCherche(o.m());
      if (!e.juste) return o.dire(`(${p}√${q})² = ${p * p} × ${q} = ${p * p * q}, et il faut ${c}.`, 'attention'), false;
      if (!e.reduite) return o.dire(`C’est égal, mais ${q} contient encore un carré : simplifie davantage.`, 'attention'), false;
      return o.dire(`Juste : ${o.m().poste === 'partage' ? `√${c}` : o.r().paire.map((x) => `√${x}`).join(' + ')} = ${ecrireR(c)}.`, 'succes'), true;
    },
    paire: (i) => o.faire((m) => M.changerPaire(m, i)),
    comparer() {
      o.voir('cordeau-carre');
      o.faire(M.comparerSomme);
      const { paire, somme, coteGrand } = o.r();
      o.dire(`Bout à bout : √${paire[0]} + √${paire[1]} ${valeurR(somme)}. Un seul carré de ${paire[0] + paire[1]} m² : √${paire[0] + paire[1]} ${valeurR(coteGrand)}. Donc √${paire[0]} + √${paire[1]} est plus grand que √${paire[0] + paire[1]}.`, 'succes');
    },
  };
  return a;
}

const formeAB = (m, a) => <Saisie key={`${m.poste}${m.aire}${m.paire}`} champs={[['a', 'a =', 'numeric'], ['b', '√b, b =', 'numeric']]} bouton="Vérifier a√b" geste="ecrire" onValide={a.ecrire} />;

export default fabriquerKit({
  moteur: moteurRacine,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    ({
      carre: [
        ['raccourcir', 'Raccourcir', Minimize2, () => a.allonger(-1)],
        ['allonger', 'Allonger', Maximize2, () => a.allonger(1)],
        '|',
        ['noter', 'Noter ce côté', PencilLine, a.noter],
      ],
      gazon: [
        ['gazon', m.coupe === 0 ? 'Couper les diagonales' : 'Assembler un carré', m.coupe === 0 ? Scissors : Square, a.gazon, false, m.coupe === 2],
        ['remettre', 'Remettre', Undo2, a.remettre, false, m.coupe === 0],
      ],
      partage: [
        ['parts-moins', 'Moins de parts', Grid2x2, () => a.partager(-1), false, m.n === 1],
        ['parts-plus', 'Plus de parts', Grid3x3, () => a.partager(1), false, m.n === 6],
      ],
      somme: [['comparer', 'Comparer au grand carré', ArrowLeftRight, a.comparer]],
    })[m.poste],
  frise: ({ m, r }) =>
    ({
      carre: [`Côté ${fr(r.cote)} m : ${fr(r.aire, 4)} m²`, `on cherche ${m.aire} m² ; ${r.signe === 0 ? 'c’est exact' : r.signe < 0 ? 'trop court' : 'trop long'}`],
      gazon: [['Deux carrés de 1 m²', 'Quatre triangles', 'Un carré de 2 m²'][m.coupe], m.coupe === 2 ? 'son côté mesure √2 m' : 'coupe-les, puis assemble les morceaux'],
      partage: [`${m.n * m.n} petit${m.n > 1 ? 's' : ''} carré${m.n > 1 ? 's' : ''} de ${fr(r.part, 3)} m²`, `le grand carré fait ${m.aire} m²`],
      somme: [`√${r.paire[0]} + √${r.paire[1]}`, m.grand ? `${valeurR(r.somme)}, et √${r.paire[0] + r.paire[1]} ${valeurR(r.coteGrand)}` : 'compare avec un seul grand carré'],
    })[m.poste],
  cartes: ({ m, r }) =>
    ({
      carre: [
        ['cote', Ruler, 'Côté', 'réglé au cordeau', `${fr(r.cote)} m`],
        ['aire', Square, 'Aire', 'côté × côté', `${fr(r.aire, 4)} m²`],
        ['encadrement', Check, `√${m.aire}`, 'd’après tes notes', m.bas === null && m.haut === null ? '—' : r.encadrement],
      ],
      gazon: [
        ['aire', Square, 'Aire du nouveau carré', '1 + 1', m.coupe === 2 ? '2 m²' : '—'],
        ['cote', Ruler, 'Son côté', 'diagonale d’un carré de 1 m', m.coupe === 2 ? '√2 ≈ 1,41 m' : '—'],
      ],
      partage: [
        ['parts', Grid3x3, 'Petits carrés', `${m.n} sur chaque côté`, String(m.n * m.n)],
        ['aire', Square, 'Aire d’un petit carré', `${m.aire} ÷ ${m.n * m.n}`, `${fr(r.part, 3)} m²`],
        ['ecriture', PencilLine, 'Écriture a√b', 'la tienne', m.ecriture ? `${m.ecriture.a === 1 ? '' : m.ecriture.a}√${m.ecriture.b}${m.ecriture.juste && m.ecriture.reduite ? ' ✓' : ' ✗'}` : '—'],
      ],
      somme: [
        ['cotes', Ruler, 'Les deux côtés', 'bout à bout', `${fr(r.cotes[0])} m + ${fr(r.cotes[1])} m`],
        ['somme', ArrowLeftRight, 'Somme', `√${r.paire[0]} + √${r.paire[1]}`, `${valeurR(r.somme)} m`],
        ['grand', Square, 'Grand carré', `côté √${r.paire[0] + r.paire[1]}`, m.grand ? `${valeurR(r.coteGrand)} m` : '—'],
      ],
    })[m.poste],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={M.POSTES_RACINE} onChange={a.poste} />
      {M.AIRES[m.poste] && <Choix id="aire" nom="Aire du carré" valeur={m.aire} options={M.AIRES[m.poste].map((v) => [v, `${v} m²`])} onChange={a.aire} />}
      {m.poste === 'carre' && (
        <>
          <Puces attribut="pas" valeur={m.pas} options={[[100, 'pas 1 m'], [10, '0,1 m'], [1, '0,01 m']]} onChange={a.pas} />
          <label className="gf-angle-cible">
            <span>Côté : {metres(m.cm)} m</span>
            <input type="range" min={m.pas} max="900" step={m.pas} value={m.cm} data-reglage="cote" onChange={(e) => a.regler(Number(e.target.value))} />
          </label>
        </>
      )}
      {m.poste === 'partage' && (
        <>
          <p className="gd-note">{`√${m.aire} = a√b, avec b le plus petit possible :`}</p>
          {formeAB(m, a)}
        </>
      )}
      {m.poste === 'somme' && (
        <>
          <Choix id="paire" nom="Les deux carrés" valeur={m.paire} options={M.PAIRES.map((p, i) => [i, `${p[0]} m² et ${p[1]} m²`])} onChange={a.paire} />
          <p className="gd-note">{`Peut-on réduire √${M.PAIRES[m.paire][0]} + √${M.PAIRES[m.paire][1]} ?`}</p>
          {formeAB(m, a)}
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Racine carrée',
  schema: () => (
    <>
      <svg viewBox="0 0 220 112" className="gf-schema" role="img" aria-label="Un carré d’aire a a pour côté racine carrée de a">
        <rect x="16" y="14" width="76" height="76" fill="#dcefd2" stroke="#2c7a3f" strokeWidth="3" />
        <text x="54" y="57" textAnchor="middle" fontSize="16" fontWeight="800">a m²</text>
        <text x="54" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1553c1">√a m</text>
        <rect x="128" y="14" width="76" height="76" fill="#fdf0d8" stroke="#b9650b" strokeWidth="3" />
        <path d="M153.300 14V90M178.600 14V90M128 39.300H204M128 64.600H204" stroke="#b9650b" strokeWidth="1.500" />
        <text x="166" y="106" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1553c1">√18 = 3√2</text>
      </svg>
      <p className="gd-note">√a est le nombre positif dont le carré est a. Pour a et b positifs : √(a × b) = √a × √b, mais √a + √b n’est pas √(a + b).</p>
    </>
  ),
  libre: 'Mode libre : choisis une aire, règle le cordeau ou partage le carré.',
});
