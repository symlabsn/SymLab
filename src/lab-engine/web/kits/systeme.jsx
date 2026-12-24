'use client';
// Kit « commandes au marché » (Maths 3e, A3).
import dynamic from 'next/dynamic';
import { Ban, CircleCheck, Divide, Equal, Infinity as Infini, MapPin, Minus, RotateCcw, ShoppingBasket, Tag, X } from 'lucide-react';
import { ecrireLigne, direLigne, moteurSysteme, prix } from '@/lab-engine/models/systeme/moteur';
import * as M from '@/lab-engine/models/systeme/modele';
import Vue2D from '../systeme/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../systeme/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  const suite = (texte) => {
    const m = o.m();
    const r = o.r();
    if (m.conclu === 'unique') return o.dire(`${texte} Prix trouvés : bouteille ${prix(r.connus.x)} F, mangue ${prix(r.connus.y)} F. La solution est le couple ${r.solution}.`, 'succes');
    if (r.preuve) return o.dire(`${texte} Il ne reste aucun objet et le total est ${prix(m.lignes.find(M.vide).c)} F. Que faut-il conclure ?`, 'info');
    o.dire(texte, 'info');
  };
  const sur = (i, geste) => {
    o.voir('commandes');
    o.faire((m) => geste(m, i));
    return direLigne(o.m().lignes[i]);
  };
  return {
    systeme: (id) => o.faire((m) => M.systemeDepart(id, m)),
    viser: (i) => o.ui({ ligne: i }),
    multiplier(i, k) {
      const l = o.m().lignes[i];
      if (!M.peutMultiplier(l, k)) return o.dire(M.vide(l) ? 'Cette commande est vide.' : `Trop d’objets : le plateau porte au plus ${M.MAX_OBJETS} objets de chaque sorte.`, 'attention');
      suite(`On achète ${k} fois la commande ${M.nomLigne(i)} : ${sur(i, (m) => M.multiplier(m, i, k))}.`);
    },
    retrancher(i) {
      if (!M.peutRetrancher(o.m(), i)) return o.dire(`La commande ${M.nomLigne(1 - i)} contient des objets qui ne sont pas dans ${M.nomLigne(i)} : on ne peut pas la retirer.`, 'attention');
      suite(`On retire la commande ${M.nomLigne(1 - i)} : il reste ${sur(i, M.retrancher)}.`);
    },
    partager(i) {
      const k = M.parts(o.m().lignes[i]);
      if (k < 2) return o.dire('Aucun partage en parts égales n’est possible ici.', 'attention');
      suite(`On partage en ${k} parts égales : ${sur(i, M.partager)}.`);
    },
    payer(i) {
      if (!M.peutPayer(o.m(), i)) return o.dire(`Il faut d’abord connaître le prix d’un objet : une bouteille seule ou une mangue seule dans la commande ${M.nomLigne(1 - i)}.`, 'attention');
      suite(`On remplace par le prix connu : ${sur(i, M.payer)}.`);
    },
    remettre() {
      o.faire(M.remettre);
      o.dire('Les commandes de départ sont revenues.');
    },
    placer: (x, y) => o.faire((m) => M.placer(m, x, y)),
    verifier() {
      o.voir('tableau-droites');
      o.faire(M.verifierPoint);
      const { point, sommes } = o.r();
      const { x, y } = o.m().essai;
      const s = M.systemeDe(o.m().systeme).lignes;
      const dit = s.map((l, i) => `(${i + 1}) : ${l.a} × ${x} + ${l.b} × ${y} = ${prix(sommes[i])}, ${point[i] ? 'juste' : `au lieu de ${prix(l.c)}`}`).join(' ; ');
      o.dire(`${dit}.`, point[0] && point[1] ? 'succes' : point[0] || point[1] ? 'info' : 'attention');
    },
    conclure(g) {
      if (!M.preuve(o.m())) return o.dire('Montre-le d’abord : combine les deux commandes jusqu’à ne plus avoir d’objet.', 'attention');
      if (M.preuve(o.m()) !== g) return o.dire('Regarde le total qui reste quand il n’y a plus d’objet.', 'attention');
      o.faire((m) => M.conclure(m, g));
      o.dire(g === 'aucune' ? 'Juste : 0 objet ne peut pas coûter de l’argent. Le système n’a pas de solution, les droites sont parallèles.' : 'Juste : 0 = 0 est toujours vrai. Les deux tickets donnent la même droite : une infinité de solutions.', 'succes');
    },
  };
}
const ligneDe = (extra) => extra?.ligne ?? 0;

export default fabriquerKit({
  moteur: moteurSysteme,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils({ m, a, extra }) {
    const i = ligneDe(extra);
    return [
      ['doubler', `${M.nomLigne(i)} × 2`, X, () => a.multiplier(i, 2)],
      ['tripler', `${M.nomLigne(i)} × 3`, X, () => a.multiplier(i, 3)],
      ['retrancher', `${M.nomLigne(i)} − ${M.nomLigne(1 - i)}`, Minus, () => a.retrancher(i)],
      ['partager', `Partager ${M.nomLigne(i)}`, Divide, () => a.partager(i)],
      ['payer', 'Payer à part', Tag, () => a.payer(i)],
      '|',
      ['verifier', 'Vérifier le point', MapPin, a.verifier],
      ['remettre', 'Remettre', RotateCcw, a.remettre, false, !m.trace.length],
    ];
  },
  frise: ({ m, r }) => [r.solution ? `Solution : ${r.solution}` : r.equations.join('  et  '), m.trace.length ? m.trace.join(', ') : 'commandes de départ'],
  cartes: ({ m, r }) => [
    ['l1', ShoppingBasket, 'Commande (1)', direLigne(m.lignes[0]), ecrireLigne(m.lignes[0])],
    ['l2', ShoppingBasket, 'Commande (2)', direLigne(m.lignes[1]), ecrireLigne(m.lignes[1])],
    ['point', MapPin, 'Point choisi', r.point.map((v, i) => `(${i + 1}) ${v ? 'vérifiée' : 'non vérifiée'}`).join(', '), `(${prix(m.essai.x)} ; ${prix(m.essai.y)})`],
    ['solution', CircleCheck, 'Solution', m.conclu ? 'prouvée' : 'à trouver', r.solution ?? '—'],
  ],
  reglages: ({ m, a, extra }) => (
    <>
      <Choix id="systeme" nom="Les deux commandes" valeur={m.systeme} options={M.SYSTEMES.map((s) => [s.id, s.titre])} onChange={a.systeme} />
      <p className="gd-note">Commande à transformer :</p>
      <Puces attribut="ligne" valeur={String(ligneDe(extra))} options={[['0', `(1) ${ecrireLigne(m.lignes[0])}`], ['1', `(2) ${ecrireLigne(m.lignes[1])}`]]} onChange={(v) => a.viser(Number(v))} />
      {['x', 'y'].map((k) => (
        <label key={k} className="gf-angle-cible">
          <span>Point du tableau : {k} = {prix(m.essai[k])} F</span>
          <input type="range" min="0" max={M.PRIX_MAX} step="50" value={m.essai[k]} data-reglage={`point-${k}`} onChange={(ev) => (k === 'x' ? a.placer(Number(ev.target.value), m.essai.y) : a.placer(m.essai.x, Number(ev.target.value)))} />
        </label>
      ))}
      {M.preuve(m) && !m.conclu && (
        <>
          <p className="gd-note">Il ne reste aucun objet. Le système a…</p>
          <Puces attribut="conclusion" valeur={null} options={[['aucune', 'aucune solution', Ban], ['infinite', 'une infinité de solutions', Infini]]} onChange={a.conclure} />
        </>
      )}
    </>
  ),
  objet: () => 'commandes',
  schemaTitre: 'La combinaison en quatre étapes',
  schema: () => (
    <>
      <ol className="gd-note" style={{ paddingLeft: 18 }}>
        <li>Multiplier pour avoir la même quantité d’un objet dans les deux commandes.</li>
        <li>Retrancher : cet objet disparaît.</li>
        <li>Partager pour trouver le premier prix.</li>
        <li>Le remplacer dans l’autre équation.</li>
      </ol>
      <p className="gd-note"><Equal size={14} aria-hidden /> On termine en vérifiant dans les deux équations de départ.</p>
    </>
  ),
  libre: 'Mode libre : choisis deux commandes et trouve les prix.',
});
