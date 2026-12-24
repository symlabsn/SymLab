'use client';
// Kit « jardin et contraintes » (Maths 3e, A4).
import dynamic from 'next/dynamic';
import { Banknote, CircleCheck, Droplets, Grid3x3, LayoutGrid, Search, SquareSplitHorizontal, SquareSplitVertical } from 'lucide-react';
import { ecrireCalcul, ecrireContrainte, ecrireFrontiere, ecrireRegle, moteurDemiplans } from '@/lab-engine/models/demiplans/moteur';
import * as M from '@/lab-engine/models/demiplans/modele';
import Vue2D from '../demiplans/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../demiplans/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const visee = (m, extra) => Math.min(extra?.contrainte ?? 0, M.contraintes(m).length - 1);
const bilan = (m) => M.contraintes(m).map((c) => `${ecrireCalcul(c, m.x, m.y)} et on veut ${c.rel} ${c.c} : ${M.verifie(c, m.x, m.y) ? 'juste' : 'faux'}`).join(' ; ');

function gestes(o) {
  const fin = () => {
    const m = o.m();
    if (M.complet(m)) return o.dire(M.contraintes(m).length > 1 ? 'Les deux demi-plans sont justes : les solutions du système sont dans la partie commune, en vert foncé.' : 'Juste : toutes les solutions sont dans la zone coloriée.', 'succes'), true;
    return false;
  };
  return {
    regle(id) {
      o.ui({ contrainte: 0 });
      o.faire((m) => M.jardinDepart(id, m));
    },
    viser: (i) => o.ui({ contrainte: i }),
    placer: (x, y) => o.faire((m) => M.placer(m, x, y)),
    essayer() {
      o.voir('planches');
      o.faire(M.essayer);
      const [m, r] = [o.m(), o.r()];
      o.dire(`(${m.x} ; ${m.y}) : ${bilan(m)}. ${r.permis ? 'Cette plantation est possible.' : 'Cette plantation est impossible.'}`, r.permis ? 'succes' : 'attention');
    },
    colorier(avec) {
      o.voir('tableau-zones');
      const m = o.m();
      const i = visee(m, o.extra());
      const c = M.contraintes(m)[i];
      if (M.valeur(c, m.x, m.y) === c.c) return o.dire(`Le point est sur la droite ${ecrireFrontiere(c)}. Déplace-le d’un côté, puis colorie.`, 'attention');
      o.faire((k) => M.colorier(k, i, avec));
      const bon = o.m().cotes[i] === M.bonCote(c);
      if (!bon) return o.dire(`Vérifie avec ton point : ${ecrireCalcul(c, m.x, m.y)}. On veut ${c.rel} ${c.c}.`, 'attention');
      if (!fin()) o.dire(o.m().frontieres[i] === null ? `Bon côté. Et les points de la droite ${ecrireFrontiere(c)}, conviennent-ils ?` : 'Bon côté. Passe à l’autre contrainte.', 'info');
    },
    frontiere(v) {
      const m = o.m();
      const i = visee(m, o.extra());
      const c = M.contraintes(m)[i];
      o.faire((k) => M.deciderFrontiere(k, i, v));
      if (v !== M.large(c)) return o.dire(`Regarde le signe « ${c.rel} » : ${M.large(c) ? 'il accepte' : 'il refuse'} l’égalité.`, 'attention');
      if (!fin()) o.dire(v ? 'Juste : la frontière est comprise, trait plein.' : 'Juste : la frontière est exclue, trait en pointillés.', 'succes');
    },
  };
}

export default fabriquerKit({
  moteur: moteurDemiplans,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ a }) => [
    ['essayer', 'Essayer cette plantation', Search, a.essayer],
    '|',
    ['colorier', 'Colorier du côté du point', SquareSplitHorizontal, () => a.colorier(true)],
    ['autre-cote', 'Colorier l’autre côté', SquareSplitVertical, () => a.colorier(false)],
  ],
  frise: ({ m, r }) => [`(${m.x} ; ${m.y}) : ${m.x} de tomates, ${m.y} d’oignons`, r.permis ? 'plantation possible' : 'plantation impossible'],
  cartes: ({ m, r }) => [
    ...M.contraintes(m).map((c, i) => [c.id, r.verifies[i] ? CircleCheck : Grid3x3, `Contrainte (${i + 1})`, c.dit, ecrireContrainte(c)]),
    ['conso', Droplets, 'Eau utilisée', r.reste >= 0 ? `il reste ${r.reste} m³` : `il manque ${-r.reste} m³`, `${r.eau} m³`],
    ['places', LayoutGrid, 'Planches', r.libres >= 0 ? `${r.libres} libre${r.libres > 1 ? 's' : ''}` : `${-r.libres} de trop`, `${m.x + m.y}`],
    ['recette', Banknote, 'Recette', 'si tout est vendu', `${r.recette} 000 F`.replace(/^0 000/, '0')],
  ],
  reglages: ({ m, a, extra }) => {
    const i = visee(m, extra);
    const c = M.contraintes(m);
    return (
      <>
        <Choix id="regle" nom="Contraintes à respecter" valeur={m.regle} options={M.REGLES.map((r) => [r.id, `${r.titre} : ${ecrireRegle({ regle: r.id })}`])} onChange={a.regle} />
        {[['x', 'Planches de tomates'], ['y', 'Planches d’oignons']].map(([k, nom]) => (
          <label key={k} className="gf-angle-cible">
            <span>{nom} : {k} = {m[k]}</span>
            <input type="range" min="0" max={M.MAX} step="1" value={m[k]} data-reglage={`planches-${k}`} onChange={(ev) => (k === 'x' ? a.placer(Number(ev.target.value), m.y) : a.placer(m.x, Number(ev.target.value)))} />
          </label>
        ))}
        {c.length > 1 && (
          <>
            <p className="gd-note">Contrainte à colorier :</p>
            <Puces attribut="contrainte" valeur={String(i)} options={c.map((k, j) => [String(j), `(${j + 1}) ${ecrireContrainte(k)}`])} onChange={(v) => a.viser(Number(v))} />
          </>
        )}
        <p className="gd-note">Les points de la droite {ecrireFrontiere(c[i])} sont-ils solutions ?</p>
        <Puces attribut="frontiere" valeur={m.frontieres[i] === null ? null : m.frontieres[i] ? 'oui' : 'non'} options={[['oui', 'oui, trait plein'], ['non', 'non, pointillés']]} onChange={(v) => a.frontiere(v === 'oui')} />
      </>
    );
  },
  objet: () => 'planches',
  schemaTitre: 'Une droite, deux demi-plans',
  schema: () => (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Une droite partage le plan en deux demi-plans">
        <path d="M30 100V15L190 100Z" fill="#1f9d4d" fillOpacity="0.3" />
        <path d="M30 8V104M22 100H210" stroke="#33404d" strokeWidth="2.500" fill="none" />
        <path d="M20 10L200 105" stroke="#1553c1" strokeWidth="3" />
        <circle cx="70" cy="80" r="4.500" fill="#17823b" />
        <circle cx="140" cy="38" r="4.500" fill="#d2422f" />
        <text x="80" y="84" fontSize="12" fontWeight="700" fill="#17823b">vrai</text>
        <text x="150" y="42" fontSize="12" fontWeight="700" fill="#d2422f">faux</text>
      </svg>
      <p className="gd-note">D’un côté de la droite, l’inéquation est toujours vraie ; de l’autre, toujours fausse. Un essai suffit pour choisir.</p>
    </>
  ),
  libre: 'Mode libre : change les contraintes et cherche les plantations permises.',
});
