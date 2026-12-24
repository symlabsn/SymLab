'use client';
// Kit « inéquations et chargement » (Maths 4e, A4).
import dynamic from 'next/dynamic';
import { ArrowLeftRight, Brackets, Check, Minus, Plus, RotateCw, Ruler, Ship, Target } from 'lucide-react';
import { moteurInequations } from '@/lab-engine/models/inequations/moteur';
import * as M from '@/lab-engine/models/inequations/modele';
import { fraction, reduire } from '@/lab-engine/models/rationnels/fraction';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../inequations/Vue2D';
import { Choix, SaisieFraction, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../inequations/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  const ruban = () => Math.min(o.extra().ruban ?? 0, M.situation(o.m().sit).ineqs.length - 1);
  const a = {
    ruban: (k) => o.ui({ ruban: k }),
    essayer: (x) => o.faire((m) => M.essayer(m, x)),
    noter() {
      o.voir('bouee-test');
      o.faire(M.noter);
      const { sit, x } = o.m();
      const s = M.situation(sit);
      o.dire(o.r().valeurs.map((v, k) => `${s.phrases[k]} : ${o.r().textes[k].replace(/−?[\d ]*x/, (t) => `${t.replace('x', '')} × ${x < 0 ? `(${fr(x)})` : fr(x)}`.replace(/^ × /, '').replace(/^− × /, '−'))} est ${v.ok ? 'vrai' : 'faux'}`).join(' ; ') + '.', o.r().valeurs.every((v) => v.ok) ? 'succes' : 'info');
    },
    pas(n) {
      a.essayer(o.m().x + n);
      a.noter();
    },
    borne: (k, v) => {
      const pas = 0.5;
      o.ui({ ruban: k });
      o.faire((m) => M.poser(m, k, { borne: reduire({ n: Math.round(v / pas), d: 2 }) }));
    },
    ecrireBorne(n, d) {
      const q = fraction(n, d);
      if (!q) return o.dire('Écris un nombre entier ou une fraction.', 'attention'), false;
      o.voir('rubans-solutions');
      o.faire((m) => M.poser(m, ruban(), { borne: reduire(q) }));
      return true;
    },
    crochet(k = ruban()) {
      o.voir('rubans-solutions');
      o.ui({ ruban: k });
      o.faire((m) => M.poser(m, k, { inclus: !m.poses[k].demi.inclus }));
      const h = o.m().poses[k].demi;
      o.dire(h.inclus ? 'Crochet tourné vers les solutions : la borne est comprise.' : 'Crochet tourné vers l’extérieur : la borne est exclue.');
    },
    cote(c) {
      o.voir('rubans-solutions');
      o.faire((m) => M.poser(m, ruban(), c ? { cote: c } : { cote: m.poses[ruban()].demi.cote === 'g' ? 'd' : 'g' }));
    },
    verifier() {
      const k = ruban();
      if (!o.m().poses[k].pose) return o.dire('Pose d’abord la borne du ruban : glisse le taquet ou écris un nombre.', 'attention');
      o.faire((m) => M.verifier(m, k));
      const { poses, sit } = o.m();
      const [p, s] = [poses[k].demi, o.r().solutions[k]];
      if (poses[k].juste) {
        o.dire(`Juste : ${M.ecrireDemi(p)}, soit ${M.intervalle(p)}.${o.r().commun && poses.length > 1 ? ' Regarde maintenant la partie commune.' : ''}`, 'succes');
        if (poses.length > 1 && !poses[1 - k].juste) o.ui({ ruban: 1 - k });
        return undefined;
      }
      const q = M.situation(sit).ineqs[k];
      if (p.borne.n * s.borne.d !== s.borne.n * p.borne.d) return o.dire('La borne ne convient pas : quand x est égal à la borne, les deux membres doivent être égaux.', 'attention');
      if (p.cote !== s.cote) return o.dire(q.a - q.c < 0 ? 'Le sens est à revoir : on divise par un nombre négatif, donc l’inégalité change de sens.' : 'Le ruban est du mauvais côté : essaie un nombre de chaque côté de la borne.', 'attention');
      return o.dire('Borne et côté justes. Et la borne elle-même : est-elle solution ?', 'attention');
    },
    verdict(v) {
      o.faire((m) => ({ ...m, verdict: v }));
      const c = o.r().commun;
      if (!c) return o.dire('Vérifie d’abord chaque ruban.', 'attention');
      return o.dire(c.vide === (v === 'aucun') ? (c.vide ? 'Oui : les deux rubans ne se recouvrent nulle part, le système n’a pas de solution.' : `Oui : les solutions communes sont ${c.texte}.`) : 'Regarde si les deux rubans se recouvrent.', c.vide === (v === 'aucun') ? 'succes' : 'attention');
    },
    retourner() {
      o.voir('planche-graduee');
      o.faire((m) => ({ ...m, tours: m.tours + 1 }));
      o.dire(o.m().tours % 2 ? 'Multiplié par −1 : 2 devient −2, 5 devient −5. Avant, 2 < 5 ; maintenant, −2 > −5.' : 'Encore × (−1) : on retrouve 2 < 5.', 'succes');
    },
    situation: (id) => (o.ui({ ruban: 0 }), o.faire((m) => M.ouvrir(m, id))),
  };
  return a;
}
const k0 = ({ m, extra }) => Math.min(extra.ruban ?? 0, m.poses.length - 1);

export default fabriquerKit({
  moteur: moteurInequations,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a, ...c }) => [
    ['moins', m.sit === 'pirogue' ? 'Un sac de moins' : 'x − 1', Minus, () => a.pas(-1)],
    ['plus', m.sit === 'pirogue' ? 'Un sac de plus' : 'x + 1', Plus, () => a.pas(1)],
    '|',
    ...(m.poses.length > 1 ? [0, 1].map((k) => [`ruban-${k + 1}`, k ? 'Ruban bleu' : 'Ruban rouge', Ruler, () => a.ruban(k), k0({ m, ...c }) === k]) : []),
    ['cote', 'Changer de côté', ArrowLeftRight, () => a.cote()],
    ['crochet', 'Tourner le crochet', Brackets, () => a.crochet()],
    ['verifier', 'Vérifier', Check, a.verifier],
    '|',
    ['retourner', 'Multiplier par −1', RotateCw, a.retourner],
  ],
  frise: ({ m, r }) => {
    const s = M.situation(m.sit);
    if (r.commun) return [r.commun.vide ? 'Aucune solution commune' : `Solutions : ${r.commun.texte}`, r.textes.join(' et ')];
    return [r.textes.join(' et '), m.sit === 'pirogue' ? 'x sacs : charge de 650 kg au plus, gain de 500 F au moins' : `x : ${s.inconnue}`];
  },
  cartes: ({ m, r }) => [
    ...r.valeurs.map((v, k) => [`membre-${k}`, k ? Brackets : Ship, M.situation(m.sit).phrases[k], r.textes[k], `${fr(v.gauche)} et ${fr(v.droite)} : ${v.ok ? 'vrai' : 'faux'}`]),
    ['x', Target, m.sit === 'pirogue' ? 'Sacs chargés' : 'Nombre essayé', M.situation(m.sit).inconnue, `x = ${fr(m.x)}`],
    ['commun', Ruler, m.poses.length > 1 ? 'Partie commune' : 'Solutions', 'après vérification des rubans', r.commun?.texte ?? '—'],
  ],
  reglages: ({ m, a, extra }) => {
    const k = k0({ m, extra });
    const p = m.poses[k];
    return (
      <>
        <Choix id="situation" nom="Situation" valeur={m.sit} options={M.SITUATIONS.map((s) => [s.id, s.nom])} onChange={a.situation} />
        <p className="gd-note">{M.situation(m.sit).enonce}</p>
        {m.poses.length > 1 && <Puces options={[[0, 'Ruban rouge (1)'], [1, 'Ruban bleu (2)']]} valeur={k} attribut="ruban" onChange={a.ruban} />}
        <SaisieFraction key={`${m.sit}${k}`} id="borne" nom="Borne" bouton="Placer" geste="borne" onValide={a.ecrireBorne} />
        <p className="rg-label">Les solutions sont</p>
        <Puces options={[['g', 'à gauche : plus petites'], ['d', 'à droite : plus grandes']]} valeur={p.pose ? p.demi.cote : null} attribut="cote" onChange={a.cote} />
        {m.poses.length > 1 && (
          <>
            <p className="rg-label">Les deux conditions à la fois</p>
            <Puces options={[['oui', 'il y a des solutions'], ['aucun', 'aucune solution']]} valeur={m.verdict} attribut="verdict" onChange={a.verdict} />
          </>
        )}
      </>
    );
  },
  objet: () => 'planche-graduee',
  schemaTitre: 'Résoudre −3x ≤ 12',
  schema: () => (
    <>
      <svg viewBox="0 0 220 100" className="gf-schema" role="img" aria-label="Diviser par un nombre négatif change le sens : x supérieur ou égal à −4">
        <text x="70" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0a2257">−3x ≤ 12</text>
        <text x="122" y="30" fontSize="9" fill="#c0392b">÷ (−3), négatif : le sens change</text>
        <text x="70" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0a2257">x ≥ −4</text>
        <line x1="10" x2="212" y1="74" y2="74" stroke="#1b2740" />
        {[-6, -4, -2, 0, 2].map((v) => (
          <g key={v}>
            <line x1={110 + v * 16} x2={110 + v * 16} y1="71" y2="77" stroke="#1b2740" />
            <text x={110 + v * 16} y="90" textAnchor="middle" fontSize="8">{v < 0 ? `−${-v}` : v}</text>
          </g>
        ))}
        <line x1="46" x2="212" y1="74" y2="74" stroke="#d2422f" strokeWidth="5" strokeOpacity="0.6" />
        <path d="M52 65 H46 V83 H52" fill="none" stroke="#d2422f" strokeWidth="2" />
      </svg>
      <p className="gd-note">Ajouter ou retirer un même nombre, multiplier ou diviser par un nombre positif : le sens reste le même. Multiplier ou diviser par un nombre négatif : le sens change. Pour un système, on garde les nombres communs aux deux rubans.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation, essaie des nombres et place les rubans.',
});
