'use client';
// Kit « balance et équations » (Maths 4e, A3).
import dynamic from 'next/dynamic';
import { Divide, FileText, Package, RotateCcw, Scale, Target, Weight } from 'lucide-react';
import { moteurBalance } from '@/lab-engine/models/balance/moteur';
import * as M from '@/lab-engine/models/balance/modele';
import { ecrire, fraction, reduire } from '@/lab-engine/models/rationnels/fraction';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../balance/Vue2D';
import { Choix, Saisie, SaisieFraction, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../balance/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const VERDICTS = [['une', 'une solution'], ['aucune', 'aucune solution'], ['toutes', 'tous les nombres']];

function gestes(o) {
  const a = {
    enlever(cote, objet, n = -1) {
      o.voir(objet === 'sac' ? 'sacs-inconnus' : 'poids-laiton');
      const s = M.bouger(o.m(), cote, objet, n);
      if (!s) return o.dire(o.m().parts > 1 ? 'Le partage est fait : « Recommencer » remet l’équation de départ.' : 'Il n’y a plus rien de ce genre à enlever ici.', 'attention');
      o.faire(s);
      const e = o.r().ecart;
      if (o.r().nature !== 'une') return undefined;
      if (e) o.dire(`La balance penche à ${e > 0 ? 'gauche' : 'droite'} : fais la même chose de l’autre côté.`, 'attention');
      else o.dire(`Équilibre : ${o.r().equation}.`, 'succes');
      return undefined;
    },
    deux(objet) {
      const s = M.bouger(o.m(), 'g', objet, -1);
      const t = s && M.bouger({ ...s, journal: o.m().journal }, 'd', objet, -1);
      if (!t) return o.dire('Il faut en avoir au moins un de chaque côté.', 'attention');
      o.voir(objet === 'sac' ? 'sacs-inconnus' : 'poids-laiton');
      return o.faire(t);
    },
    partager() {
      const s = M.partager(o.m());
      if (!s) return o.dire('On partage quand il ne reste que des sacs d’un côté et que des poids de l’autre, en équilibre.', 'attention');
      o.faire(s);
      return o.dire(`On garde une part sur ${s.parts} de chaque côté : ${s.journal.at(-1)}.`, 'succes');
    },
    essayer(n, d) {
      const x = fraction(n, d);
      if (!x) return o.dire('Écris un nombre entier ou une fraction.', 'attention'), false;
      o.faire((m) => M.essayer(m, reduire(x)));
      const { gauche, droite } = o.m().essais.at(-1);
      o.dire(`Avec x = ${ecrire(reduire(x))} : ${fr(gauche)} à gauche, ${fr(droite)} à droite. ${Math.abs(gauche - droite) < 1e-9 ? 'C’est égal : ce nombre est solution.' : 'Ce n’est pas égal : ce nombre n’est pas solution.'}`, Math.abs(gauche - droite) < 1e-9 ? 'succes' : 'info');
      return true;
    },
    repondre(n, d) {
      const x = fraction(n, d);
      if (!x) return o.dire('Écris un nombre entier ou une fraction.', 'attention'), false;
      o.faire((m) => M.repondre(m, reduire(x)));
      const ok = o.m().reponse.juste;
      const p = M.PROBLEMES.find((y) => y.id === o.m().probleme);
      o.dire(ok ? `Juste : x = ${ecrire(reduire(x))}. ${p ? p.reponse : ''}`.trim() : 'Remplace x par ce nombre dans l’équation de départ : les deux membres ne sont pas égaux.', ok ? 'succes' : 'attention');
      return ok;
    },
    juger(v) {
      o.faire((m) => M.juger(m, v));
      const n = o.r().nature;
      if (v !== n) return o.dire('Enlève tous les sacs des deux côtés et regarde ce qui reste.', 'attention');
      return o.dire({ une: 'Oui : il reste des sacs d’un seul côté, l’équation a une seule solution.', aucune: 'Oui : sans les sacs, les deux nombres sont différents. Aucun x ne convient.', toutes: 'Oui : sans les sacs, les deux nombres sont égaux. N’importe quel x convient.' }[n], 'succes');
    },
    equation: (i) => o.faire((m) => M.charger(m, M.EQUATIONS[i])),
    probleme: (id) => o.faire((m) => (id === 'aucun' ? M.charger(m, M.EQUATIONS[0]) : M.ouvrirProbleme(m, id))),
    ecrireEquation(v) {
      const eq = Object.fromEntries(['a', 'b', 'c', 'd'].map((k) => [k, String(v[k]).trim() === '' ? 0 : lire(v[k])]));
      if (!M.equationValide(eq)) return o.dire(`Choisis des entiers : de 0 à ${M.MAX.sacs} sacs et de 0 à ${M.MAX.kg} poids de chaque côté, avec une solution positive.`, 'attention'), false;
      if (!o.m().probleme) return o.faire((m) => M.charger(m, eq)), true;
      o.faire((m) => M.traduire(m, eq));
      const ok = o.m().traduction.juste;
      o.dire(ok ? `Bonne traduction : ${M.ecrireEq(eq)}. Résous-la maintenant.` : `${M.ecrireEq(eq)} ne dit pas la même chose que l’énoncé. Relis ce que x représente.`, ok ? 'succes' : 'attention');
      return ok;
    },
    recommencer: () => o.faire(M.recommencer),
  };
  return a;
}
const pb = (m) => M.PROBLEMES.find((p) => p.id === m.probleme);

export default fabriquerKit({
  moteur: moteurBalance,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ r, a }) => [
    ['g-sac', 'Gauche : 1 sac de moins', Package, () => a.enlever('g', 'sac')],
    ['g-kg', 'Gauche : 1 kg de moins', Weight, () => a.enlever('g', 'kg')],
    '|',
    ['d-sac', 'Droite : 1 sac de moins', Package, () => a.enlever('d', 'sac')],
    ['d-kg', 'Droite : 1 kg de moins', Weight, () => a.enlever('d', 'kg')],
    '|',
    ['partager', r.partage ? `Partager en ${r.partage.k}` : 'Partager', Divide, a.partager],
    ['recommencer', 'Recommencer', RotateCcw, a.recommencer],
  ],
  frise: ({ m, r }) => {
    const p = pb(m);
    if (p && !m.traduction?.juste) return [p.nom, p.enonce];
    return [r.equation, r.ecart ? `la balance penche à ${r.ecart > 0 ? 'gauche' : 'droite'}` : m.parts > 1 ? 'une part de chaque côté : la masse d’un sac' : 'équilibre : ce que tu fais d’un côté, fais-le de l’autre'];
  },
  cartes: ({ m, r }) => [
    ['equation', FileText, 'Équation de départ', pb(m)?.nom ?? 'choisie dans les réglages', m.journal.length ? M.ecrireEq(m.depart) : 'à écrire'],
    ['etape', Scale, 'Sur la balance', r.ecart ? 'elle penche' : 'en équilibre', m.journal.length ? r.equation : '—'],
    ['ecart', Weight, 'Écart entre les plateaux', 'gauche − droite', `${fr(r.ecart)} kg`],
    ['essai', Target, 'Dernier essai', 'x remplacé par un nombre', m.essais.length ? `${ecrire(m.essais.at(-1).x)} : ${fr(m.essais.at(-1).gauche)} et ${fr(m.essais.at(-1).droite)}` : '—'],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="probleme" nom="Situation" valeur={m.probleme ?? 'aucun'} options={[['aucun', 'Balance seule'], ...M.PROBLEMES.map((p) => [p.id, p.nom])]} onChange={a.probleme} />
      {!m.probleme && <Choix id="equation" nom="Équation" valeur={M.EQUATIONS.findIndex((q) => M.ecrireEq(q) === M.ecrireEq(m.depart))} options={[...M.EQUATIONS.map((q, i) => [i, M.ecrireEq(q)]), [-1, 'la mienne']]} onChange={(i) => i >= 0 && a.equation(i)} />}
      {pb(m) && <p className="gd-note">{`x est : ${pb(m).inconnue}.`}</p>}
      <Saisie key={m.probleme ?? 'libre'} champs={[['a', 'a'], ['b', 'b'], ['c', 'c'], ['d', 'd']]} bouton="Écrire a·x + b = c·x + d" geste="ecrire" onValide={a.ecrireEquation} />
      <SaisieFraction id="essai" nom="Essayer x =" bouton="Essayer" geste="essayer" onValide={a.essayer} />
      <SaisieFraction id="reponse" nom="Ma solution x =" bouton="Vérifier" geste="repondre" onValide={a.repondre} />
      <p className="rg-label">Cette équation a</p>
      <Puces options={VERDICTS} valeur={m.verdict} attribut="verdict" onChange={a.juger} />
    </>
  ),
  objet: () => 'balance-roberval',
  schemaTitre: 'Résoudre a·x + b = c·x + d',
  schema: () => (
    <>
      <svg viewBox="0 0 220 104" className="gf-schema" role="img" aria-label="Étapes de résolution de 3x + 2 = x + 8">
        {[['3x + 2 = x + 8', 14], ['2x + 2 = 8', 40], ['2x = 6', 66], ['x = 3', 92]].map(([t, y]) => (
          <text key={t} x="70" y={y} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0a2257">
            {t}
          </text>
        ))}
        {[['− x des deux côtés', 27], ['− 2 des deux côtés', 53], ['÷ 2 des deux côtés', 79]].map(([t, y]) => (
          <text key={t} x="128" y={y} fontSize="9" fill="#c0392b">
            {t}
          </text>
        ))}
      </svg>
      <p className="gd-note">On ne change pas les solutions d’une équation quand on ajoute ou retire le même nombre aux deux membres, ou quand on les multiplie ou divise par un même nombre différent de 0. On vérifie toujours dans l’équation de départ.</p>
    </>
  ),
  libre: 'Mode libre : écris ta propre équation, équilibre la balance et vérifie ta solution.',
});
