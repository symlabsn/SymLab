'use client';
// Kit « route des solutions » (Maths 3e, A2).
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, Ban, CircleDot, Flag, Ruler, Scale, Search, Sigma } from 'lucide-react';
import { ecrireCalcul, ecrireEnonce, ecrireFacteur, moteurSignes } from '@/lab-engine/models/signes/moteur';
import * as M from '@/lab-engine/models/signes/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../signes/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../signes/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  const fin = () => {
    const r = o.r();
    if (r.complet) o.dire(`${ecrireEnonce(M.enonceDe(o.m().enonce))} : S = ${r.solution}.`, 'succes');
    return r.complet;
  };
  const a = {
    enonce: (id) => o.faire((m) => M.changerEnonce(m, id)),
    placer: (x) => o.faire((m) => M.placer(m, x)),
    avancer(d) {
      o.voir('moto-x');
      o.faire((m) => M.placer(m, m.x + d));
      const [m, r] = [o.m(), o.r()];
      o.dire(`x = ${fr(m.x)} : ${ecrireCalcul(M.enonceDe(m.enonce), m.x)}. La phrase est ${r.vrai ? 'vraie' : 'fausse'}.`);
    },
    planter() {
      o.voir('tableau-signes');
      const [m, r] = [o.m(), o.r()];
      const e = M.enonceDe(m.enonce);
      if (m.drapeaux.includes(m.x)) return o.dire('Il y a déjà un drapeau ici.', 'info');
      if (r.gauche !== r.droite) return o.dire(`Ici, ${ecrireCalcul(e, m.x)} : ce n’est pas ${fr(e.c)}. Le drapeau se plante là où les deux membres sont égaux.`, 'attention');
      o.faire(M.planter);
      if (!fin()) o.dire(`Drapeau planté : ${ecrireCalcul(e, m.x)}. ${M.toutPlante(o.m()) ? 'Tous les drapeaux sont posés : essaie un nombre dans chaque intervalle.' : 'Y en a-t-il un autre ?'}`, 'succes');
    },
    vide() {
      const n = M.racines(M.enonceDe(o.m().enonce)).length;
      if (n) return o.dire(`Cherche encore : il y a ${n === 1 ? 'une position' : 'deux positions'} où les membres sont égaux.`, 'attention');
      o.faire(M.annoncerVide);
      o.dire('Juste : une valeur absolue n’est jamais négative. S = ∅.', 'succes');
    },
    essayer() {
      o.voir('balance-membres');
      const m = o.m();
      const e = M.enonceDe(m.enonce);
      if (!M.toutPlante(m)) return o.dire('Plante d’abord les drapeaux aux positions où les deux membres sont égaux.', 'attention');
      if (M.rangDe(e, m.x) === null) return o.dire('Tu es sur un drapeau : avance dans un intervalle.', 'attention');
      o.faire(M.essayer);
      const t = o.m().essais.find((k) => k.x === m.x);
      o.dire(`x = ${fr(m.x)} : ${ecrireCalcul(e, m.x)}, donc la phrase est ${t.vrai ? 'vraie' : 'fausse'} dans tout l’intervalle.${M.toutEssaye(o.m()) ? ' Et les bornes ?' : ''}`, t.vrai ? 'succes' : 'info');
    },
    bornes(v) {
      if (!M.toutEssaye(o.m())) return o.dire('Essaie d’abord un nombre dans chaque intervalle.', 'attention');
      o.faire((m) => M.deciderBornes(m, v));
      if (!fin()) o.dire(`Regarde le signe : « ${M.enonceDe(o.m().enonce).rel} » ${v ? 'refuse' : 'accepte'} l’égalité.`, 'attention');
    },
  };
  return a;
}
const facteurs = (e, r) => e.f.map((f, i) => ['f' + i, CircleDot, ecrireFacteur(f), 'pour cette valeur de x', `${fr(r.facteurs[i])} (${r.facteurs[i] > 0 ? '+' : r.facteurs[i] < 0 ? '−' : '0'})`]);

export default fabriquerKit({
  moteur: moteurSignes,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils({ m, a }) {
    const e = M.enonceDe(m.enonce);
    return [
      ['reculer', 'Reculer', ArrowLeft, () => a.avancer(-0.5), false, m.x === -M.XMAX],
      ['avancer', 'Avancer', ArrowRight, () => a.avancer(0.5), false, m.x === M.XMAX],
      '|',
      ['planter', 'Planter un drapeau', Flag, a.planter],
      ...(M.estInequation(e) ? [['essayer', 'Essayer ce nombre', Search, a.essayer]] : [['vide', 'Aucune solution', Ban, a.vide]]),
    ];
  },
  frise: ({ m, r }) => [`x = ${fr(m.x)}`, r.solution ? `S = ${r.solution}` : `${ecrireCalcul(M.enonceDe(m.enonce), m.x)} : ${r.vrai ? 'vrai' : 'faux'}`],
  cartes({ m, r }) {
    const e = M.enonceDe(m.enonce);
    return [
      ['phrase', Sigma, 'Phrase', r.vrai ? 'vraie pour ce x' : 'fausse pour ce x', ecrireEnonce(e)],
      ...(e.genre === 'produit' ? facteurs(e, r) : e.genre === 'abs' ? [['distance', Ruler, `Distance à ${fr(r.antenne.x)}`, 'lue sur la route', `${fr(Math.abs(m.x - r.antenne.x))} km`]] : []),
      ['membres', Scale, 'Les deux membres', ecrireCalcul(e, m.x), `${fr(r.gauche)} ${r.gauche === r.droite ? '=' : r.gauche < r.droite ? '<' : '>'} ${fr(r.droite)}`],
      ['solutions', Flag, 'Ensemble S', r.complet ? 'complet' : 'à trouver', r.solution ?? '—'],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="enonce" nom="Phrase à rendre vraie" valeur={m.enonce} options={M.ENONCES.map((e) => [e.id, ecrireEnonce(e)])} onChange={a.enonce} />
      <label className="gf-angle-cible">
        <span>Position de la moto : x = {fr(m.x)}</span>
        <input type="range" min={-M.XMAX} max={M.XMAX} step="0.5" value={m.x} data-reglage="position" onChange={(ev) => a.placer(Number(ev.target.value))} />
      </label>
      {M.estInequation(M.enonceDe(m.enonce)) && M.toutEssaye(m) && (
        <>
          <p className="gd-note">Les nombres marqués par un drapeau sont-ils solutions ?</p>
          <Puces attribut="bornes" valeur={m.bornes === null ? null : m.bornes ? 'oui' : 'non'} options={[['oui', 'bornes comprises'], ['non', 'bornes exclues']]} onChange={(v) => a.bornes(v === 'oui')} />
        </>
      )}
    </>
  ),
  objet: () => 'moto-x',
  schemaTitre: 'Distance et valeur absolue',
  schema: () => (
    <>
      <svg viewBox="0 0 220 96" className="gf-schema" role="img" aria-label="Les points à la distance 4 de 3 sont moins 1 et 7">
        <path d="M8 58H212" stroke="#33404d" strokeWidth="3" />
        <path d="M50 58H170" stroke="#1f9d4d" strokeWidth="9" strokeOpacity="0.45" />
        {[[50, '−1'], [110, '3'], [170, '7']].map(([x, t]) => (
          <g key={t}>
            <path d={`M${x} 48V68`} stroke="#33404d" strokeWidth="3" />
            <text x={x} y="86" textAnchor="middle" fontSize="15" fontWeight="800">{t}</text>
          </g>
        ))}
        <path d="M110 40C100 20 60 20 50 40M110 40C120 20 160 20 170 40" fill="none" stroke="#1553c1" strokeWidth="2.500" />
        <text x="80" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1553c1">4</text>
        <text x="140" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1553c1">4</text>
      </svg>
      <p className="gd-note">|x − 3| = 4 : x est à la distance 4 du nombre 3. |x − 3| ≤ 4 : x est entre −1 et 7, bornes comprises.</p>
    </>
  ),
  libre: 'Mode libre : choisis une phrase et cherche tous les x qui la rendent vraie.',
});
