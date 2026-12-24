'use client';
// Kit « Le drone du club de robotique » (Maths 3e, G5).
import dynamic from 'next/dynamic';
import { ArrowLeftRight, Flag, MoveUpRight, Navigation, RotateCcw, Route, Undo2, Wind } from 'lucide-react';
import { moteurDrone } from '@/lab-engine/models/drone/moteur';
import * as M from '@/lab-engine/models/drone/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../drone/Vue2D';
import { court } from '../drone/figure';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../drone/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['trajet', 'Trajet à étapes'], ['vent', 'Voler dans le vent'], ['multiple', 'Multiplier un vecteur']];

function gestes(o) {
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    preparer: (u) => o.faire((m) => M.preparer(m, u)),
    scenario: (i) => o.faire((m) => M.choisirScenario(m, Number(i))),
    k: (v) => o.faire((m) => M.choisirK(m, v)),
    voler() {
      const m = o.m();
      o.voir('drone-club');
      if (!M.possible(m)) return o.dire(m.mode === 'trajet' && m.etapes.length >= 4 ? 'Quatre déplacements au maximum : recommence un trajet.' : M.norme(m.u) === 0 && m.mode === 'trajet' ? 'Prépare d’abord un déplacement.' : 'Le drone sortirait du terrain.', 'attention');
      const n = m.resolues.length;
      o.faire(M.voler);
      const gagne = o.m().resolues.length > n && o.m().resolues.at(-1);
      o.dire(gagne === 'tournee' ? 'Tournée réussie : P, Q, R, puis retour en A.' : o.r().message, gagne || o.r().touche ? 'succes' : 'info');
    },
    annuler: () => o.faire(M.annuler),
    recommencer: () => o.faire(M.recommencer),
    echanger() {
      const m = o.m();
      if (m.etapes.length !== 2) return o.dire('Fais exactement deux déplacements, puis échange leur ordre.', 'attention');
      if (M.colineaires(m.etapes[0], m.etapes[1])) return o.dire('Ces deux déplacements ont la même direction : choisis-en deux autres.', 'attention');
      o.faire(M.echanger);
      if (o.m().echange) o.dire('Même arrivée : les quatre déplacements dessinent un parallélogramme, et la somme est sa diagonale.', 'succes');
    },
    repondre(q, v) {
      const m = o.m();
      if (!v.every(Number.isFinite)) return o.dire('Écris un nombre dans chaque case, par exemple 7 ou −2.', 'attention'), false;
      if (q === 'direct' && m.etapes.length < 2) return o.dire('Fais d’abord au moins deux déplacements.', 'attention'), false;
      const ok = M.juste(m, q, v);
      o.faire((k) => M.repondre(k, q, v));
      o.dire(ok ? (q === 'direct' ? `Juste : ${court(v)}. C’est la somme des vecteurs.` : `Juste : AC = ${fr(v[0])} × AB (en vecteurs).`) : q === 'direct' ? 'Pas encore. Ajoute les cases horizontales entre elles, puis les cases verticales.' : 'Pas encore. Divise les cases de AC par celles de AB, avec le signe.', ok ? 'succes' : 'attention');
      return ok;
    },
  };
}

export default fabriquerKit({
  moteur: moteurDrone,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    m.mode === 'trajet'
      ? [
          ['voler', 'Voler', Navigation, a.voler],
          ['annuler', 'Annuler', Undo2, a.annuler, false, !m.etapes.length],
          ['recommencer', 'Nouveau trajet', RotateCcw, a.recommencer, false, !m.etapes.length],
          '|',
          ['echanger', 'Échanger l’ordre', ArrowLeftRight, a.echanger, m.echange, m.etapes.length !== 2],
        ]
      : [
          ['voler', 'Voler', Navigation, a.voler, false, m.vole],
          ['annuler', 'Revenir en A', Undo2, a.annuler, false, !m.vole],
        ],
  frise: ({ m, r }) => [{ trajet: `Déplacement préparé : ${court(m.u)}`, vent: `${M.VENTS[m.scenario].nom} : ${court(M.VENTS[m.scenario].vent)}`, multiple: `Vecteur AB : ${court(M.base(m))}, k = ${fr(m.k)}` }[m.mode], r.message],
  cartes: ({ m, r }) => {
    const c = M.cible(m);
    return [
      ['total', MoveUpRight, 'Résultat', 'du départ au drone', m.mode === 'trajet' && m.etapes.length > 1 && !m.direct ? 'à trouver' : court(r.total)],
      ['distance', Route, 'À vol d’oiseau', 'longueur du résultat', `${fr(r.distance)} m`],
      m.mode === 'trajet' ? ['parcouru', Route, 'Chemin parcouru', `${m.etapes.length} étape${m.etapes.length > 1 ? 's' : ''}`, `${fr(r.longueurTotale)} m`] : ['voulu', Flag, 'De A à la balise C', 'déplacement voulu', court([c[0] - m.depart[0], c[1] - m.depart[1]])],
      m.mode === 'vent' && ['vent', Wind, 'Vent', 'pendant le vol', court(M.VENTS[m.scenario].vent)],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Exercice de vol" valeur={m.mode} options={MODES} onChange={a.mode} />
      {m.mode === 'vent' && <Choix id="scenario" nom="Vent" valeur={String(m.scenario)} options={M.VENTS.map((v, i) => [String(i), v.nom])} onChange={a.scenario} />}
      {m.mode === 'multiple' && <Choix id="scenario" nom="Vecteur AB" valeur={String(m.scenario)} options={M.MULTIPLES.map((v, i) => [String(i), `AB : ${court(v.u)}`])} onChange={a.scenario} />}
      {m.mode !== 'multiple' ? (
        <>
          <Curseur id="ux" nom="Vers la droite (+) ou la gauche (−)" valeur={m.u[0]} texte={fr(m.u[0])} min={-12} max={12} pas={1} onChange={(v) => a.preparer([v, m.u[1]])} />
          <Curseur id="uy" nom="Vers le haut (+) ou le bas (−)" valeur={m.u[1]} texte={fr(m.u[1])} min={-9} max={9} pas={1} onChange={(v) => a.preparer([m.u[0], v])} />
        </>
      ) : (
        <>
          <Curseur id="k" nom="Nombre k" valeur={m.k} texte={`k = ${fr(m.k)}`} min={-2} max={3} pas={0.5} onChange={a.k} />
          <Saisie key={`k${m.scenario}`} champs={[['k', 'AC = k × AB, k =', 'text']]} bouton="Vérifier k" geste="verifier-k" onValide={(v) => a.repondre('k', [lire(v.k)])} />
        </>
      )}
      {m.mode === 'trajet' && <Saisie key={`d${m.etapes.length}`} champs={[['x', 'Direct : droite/gauche', 'text'], ['y', 'Direct : haut/bas', 'text']]} bouton="Vérifier le trajet direct" geste="verifier-direct" onValide={(v) => a.repondre('direct', [lire(v.x), lire(v.y)])} />}
    </>
  ),
  objet: () => 'drone-club',
  schemaTitre: 'Deux façons d’additionner',
  schema: () => (
    <>
      <svg viewBox="0 0 220 106" className="gf-schema" role="img" aria-label="Relation de Chasles et parallélogramme">
        <defs>
          {[['b', '#1553c1'], ['o', '#d2622f'], ['v', '#1f9a55']].map(([k, c]) => <marker key={k} id={`dr-${k}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill={c} /></marker>)}
        </defs>
        <g fill="none" strokeWidth="2.5">
          <path d="M10 86L48 40" stroke="#1553c1" markerEnd="url(#dr-b)" />
          <path d="M48 40L96 24" stroke="#d2622f" markerEnd="url(#dr-o)" />
          <path d="M10 86L96 26" stroke="#1f9a55" markerEnd="url(#dr-v)" />
          <path d="M122 86L160 40" stroke="#1553c1" markerEnd="url(#dr-b)" />
          <path d="M122 86L170 70" stroke="#d2622f" markerEnd="url(#dr-o)" />
          <path d="M160 40L208 24L170 70" stroke="#7a8aa0" strokeDasharray="4 4" />
          <path d="M122 86L207 26" stroke="#1f9a55" markerEnd="url(#dr-v)" />
        </g>
      </svg>
      <p className="gd-note">À gauche, bout à bout (Chasles) ; à droite, même départ (parallélogramme). En vert, la somme.</p>
    </>
  ),
  libre: 'Mode libre : invente un trajet ou change le vent.',
});
