'use client';
// Kit « réaction chimique » (PC 4e, C4).
import dynamic from 'next/dynamic';
import { AlarmClock, Atom, Beaker, DoorOpen, Eraser, Flame, FlaskConical, Magnet, Play, Plus, RefreshCw, Scale, Wind } from 'lucide-react';
import { moteurReaction } from '@/lab-engine/models/reaction/moteur';
import * as M from '@/lab-engine/models/reaction/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../reaction/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../reaction/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [
  ['bouteille', 'Bouteille pesée', FlaskConical],
  ['fer', 'Fer et soufre', Flame],
  ['atomes', 'Équations et atomes', Atom],
  ['fourneau', 'Fourneau et sécurité', Wind],
];
const OU = { 'bouteille-reaction': 'bouteille', 'dose-bicarbonate': 'bouteille', 'eau-de-chaux': 'bouteille', 'poudres-fer-soufre': 'fer', 'coupelle-reaction': 'fer', 'bec-amorce': 'fer', 'aimant-test': 'fer', 'plateaux-atomes': 'atomes', 'fourneau-charbon': 'fourneau', 'detecteur-co': 'fourneau' };
const reste = (r) => (r.limitant === 'aucun' ? 'Il ne reste ni fer ni soufre.' : r.limitant === 'Fe' ? `Il reste ${fr(r.mS, 2)} g de soufre, en excès.` : `Il reste ${fr(r.mFe, 2)} g de fer, en excès.`);

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const a = {
    poste(p) {
      aller(p);
      o.dire({ bouteille: 'Pèse avant, mélange, puis pèse après.', fer: 'Dose le fer et le soufre, prévois, puis chauffe un seul point.', atomes: 'Ajuste les coefficients : autant d’atomes de chaque sorte des deux côtés.', fourneau: 'Une chambre, un fourneau, une fenêtre. Observe le détecteur.' }[p]);
    },
    passer(dt) {
      const [m0, r0] = [o.m(), o.r()];
      o.faire((m) => M.passer(m, dt));
      const [m, r] = [o.m(), o.r()];
      if (m0.poste === 'bouteille' && m0.xb < 1 && m.xb >= 1) o.dire(m.bouchon ? `Fin des bulles. La bouteille est dure : ${fr(r.gaz, 2)} g de gaz y sont enfermés. Relis la balance.` : 'Fin des bulles. Le gaz s’est échappé dans l’air : relis la balance.', 'succes');
      if (m0.poste === 'fer' && m0.xf < 1 && m.xf >= 1) o.dire(`${fr(r.mFeS, 2)} g de sulfure de fer, un solide noir. ${reste(r)}`, m.prevision && !m.prevision.juste ? 'attention' : 'succes');
      if (r0.danger !== r.danger) o.dire({ aucun: 'L’air est redevenu sain. Il faut toujours aérer.', present: 'Bip, bip ! Le dioxygène manque : du monoxyde de carbone se forme. Il n’a ni couleur ni odeur.', mortel: 'Danger de mort ! Ouvre la fenêtre et sors le fourneau.' }[r.danger], r.danger === 'aucun' ? 'succes' : 'attention');
    },
    attendre: () => a.passer({ bouteille: 4, fer: 4, atomes: 0, fourneau: 5 }[o.m().poste]),
    // ——— bouteille
    pincees(n) {
      aller('bouteille');
      o.voir('dose-bicarbonate');
      o.faire((m) => M.doserBicarbonate(m, n));
      o.dire(`${fr(o.m().pincees * M.PINCEE, 1)} g de bicarbonate sur le papier, à côté de la bouteille. Total : ${fr(o.r().masse, 2)} g.`);
    },
    melanger() {
      aller('bouteille');
      o.voir('bouteille-reaction');
      if (o.m().melange) return o.dire('La réaction a déjà eu lieu. Prépare une nouvelle bouteille.');
      o.faire((m) => ({ ...m, melange: true }));
      return o.dire(o.m().bouchon ? 'Le bicarbonate tombe dans le vinaigre et tu visses aussitôt. Des bulles apparaissent.' : 'Des bulles apparaissent. Sans bouchon, le gaz sort.', o.m().bouchon ? 'info' : 'attention');
    },
    bouchon() {
      aller('bouteille');
      o.voir('bouteille-reaction');
      const avant = o.m().perdu;
      o.faire(M.ouvrirFermer);
      const d = o.m().perdu - avant;
      o.dire(o.m().bouchon ? 'Bouchon vissé.' : d > 0.01 ? `Pschit ! ${fr(d, 2)} g de gaz sortent. La balance baisse.` : 'Bouchon retiré.');
    },
    chaux() {
      aller('bouteille');
      o.voir('eau-de-chaux');
      if (o.r().gaz - o.m().perdu < 0.05) return o.dire(o.m().melange ? 'Le gaz est déjà parti. Recommence avec le bouchon.' : 'Il n’y a pas encore de gaz : mélange d’abord.', 'attention');
      if (o.m().xb < 1) return o.dire('Attends la fin des bulles.', 'attention');
      o.faire((m) => ({ ...m, trouble: true, bouchon: false, perdu: M.gazForme(m) }));
      return o.dire('Le gaz passe par le tuyau. L’eau de chaux devient laiteuse : c’est du dioxyde de carbone.', 'succes');
    },
    refaire() {
      aller('bouteille');
      o.voir('bouteille-reaction');
      o.faire(M.refaireBouteille);
      o.dire('Nouvelle bouteille : vinaigre dedans, bicarbonate à côté.');
    },
    // ——— fer et soufre
    doser(p) {
      aller('fer');
      o.voir('poudres-fer-soufre');
      o.faire((m) => M.doserFer(m, p));
      o.dire(`${o.m().fe} g de fer et ${o.m().s} g de soufre, bien mélangés.`);
    },
    prevoir(t) {
      aller('fer');
      o.voir('coupelle-reaction');
      const v = lire(t);
      if (!o.m().fe || !o.m().s) return o.dire('Dose d’abord les deux réactifs.', 'attention'), false;
      if (o.m().chauffe) return o.dire('Trop tard, c’est déjà chauffé. Change le mélange.', 'attention'), false;
      if (!Number.isFinite(v)) return o.dire('Écris une masse en grammes.', 'attention'), false;
      o.faire((m) => M.prevoirFer(m, v));
      const { juste } = o.m().prevision;
      o.dire(juste ? `Bonne prévision : ${fr(v, 2)} g. Chauffe pour vérifier.` : 'Pas tout à fait. Cherche d’abord le réactif qui manque : 7 g de fer pour 4 g de soufre.', juste ? 'succes' : 'attention');
      return juste;
    },
    chauffer() {
      aller('fer');
      o.voir('bec-amorce');
      if (!o.m().fe || !o.m().s) return o.dire('Il faut du fer et du soufre.', 'attention');
      if (o.m().chauffe) return o.dire('Ce mélange a déjà réagi. Prépare-en un autre.');
      o.faire((m) => ({ ...m, chauffe: true, aimant: null }));
      return o.dire('Tu chauffes un seul point. Le mélange rougit et la réaction avance toute seule.');
    },
    aimant() {
      aller('fer');
      o.voir('aimant-test');
      const [m, r] = [o.m(), o.r()];
      if (!m.fe && !m.s) return o.dire('La coupelle est vide.', 'attention');
      if (r.marche) return o.dire('C’est brûlant : attends la fin.', 'attention');
      o.faire((x) => ({ ...x, aimant: x.xf >= 1 ? 'apres' : 'avant' }));
      if (m.xf < 1) return o.dire(m.fe ? 'L’aimant arrache les grains de fer : ce n’est qu’un mélange.' : 'Rien : le soufre n’est pas attiré.');
      return o.dire(r.mFe > 0.01 ? 'Seul le fer en excès est attiré. Le sulfure de fer reste en place.' : 'Plus rien n’est attiré : le sulfure de fer est un corps nouveau.', 'succes');
    },
    // ——— atomes
    equation(id) {
      aller('atomes');
      o.voir('plateaux-atomes');
      o.faire((m) => M.choisirEquation(m, id));
      o.dire(`${M.EQS[id].nom}. Compte les atomes de chaque côté.`);
    },
    equationSuivante: () => a.equation(M.IDS_EQ[(M.IDS_EQ.indexOf(o.m().eq) + 1) % M.IDS_EQ.length]),
    coef(i, v) {
      aller('atomes');
      o.voir('plateaux-atomes');
      o.faire((m) => M.changerCoef(m, i, v));
      const { bilan, equation } = o.r();
      const faux = bilan.elements.filter((e) => e.gauche !== e.droite);
      o.dire(faux.length ? `${equation} : ${faux.map((e) => `${e.element} ${e.gauche} contre ${e.droite}`).join(', ')}.` : `${equation} : tout est équilibré. Lance la réaction.`, faux.length ? 'info' : 'succes');
    },
    lancer() {
      aller('atomes');
      o.voir('plateaux-atomes');
      const { bilan } = o.r();
      if (!bilan.equilibree) return o.dire('Impossible : des atomes apparaîtraient ou disparaîtraient.', 'attention');
      if (!M.plusPetits(o.m().eq, o.m().coefs)) return o.dire('C’est équilibré, mais on prend les plus petits nombres entiers : simplifie.', 'attention');
      o.faire((m) => ({ ...m, lance: false }));
      o.faire(M.lancer);
      return o.dire(`${o.r().equation}. Les mêmes atomes se regroupent autrement : ${fr(bilan.masseReactifs, 1)} g avant, ${fr(bilan.masseProduits, 1)} g après.`, 'succes');
    },
    // ——— fourneau
    allumer() {
      aller('fourneau');
      o.voir('fourneau-charbon');
      o.faire((m) => (m.allume ? { ...m, allume: false, t: 0, o2: M.O2_AIR, co: 0 } : { ...m, allume: true }));
      o.dire(o.m().allume ? `Le charbon rougit : carbone + dioxygène → dioxyde de carbone. Fenêtre ${o.m().fenetre ? 'ouverte' : 'fermée'}.` : 'Fourneau éteint et chambre aérée.');
    },
    fenetre() {
      aller('fourneau');
      o.voir('detecteur-co');
      o.faire((m) => ({ ...m, fenetre: !m.fenetre }));
      o.dire(o.m().fenetre ? 'Fenêtre ouverte : l’air se renouvelle.' : 'Fenêtre fermée : le dioxygène ne se renouvelle plus.', o.m().fenetre ? 'info' : 'attention');
    },
    auMateriel(id) {
      if (OU[id]) aller(OU[id]);
    },
  };
  return a;
}
const especes = (m) => [...M.EQS[m.eq].reactifs, ...M.EQS[m.eq].produits];

export default fabriquerKit({
  moteur: moteurReaction,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      bouteille: () => [
        ['pincee', 'Ajouter une pincée', Plus, () => a.pincees(m.pincees >= M.PINCEES_MAX ? 1 : m.pincees + 1), false, m.melange],
        ['melanger', 'Mélanger', Play, a.melanger, false, m.melange],
        ['bouchon', m.bouchon ? 'Dévisser le bouchon' : 'Visser le bouchon', null, a.bouchon, m.bouchon],
        ['chaux', 'Tester à l’eau de chaux', Beaker, a.chaux, m.trouble],
        ['attendre', 'Attendre', AlarmClock, a.attendre, false, !r.marche],
        ['refaire', 'Nouvelle bouteille', RefreshCw, a.refaire],
      ],
      fer: () => [
        ['fe-plus', 'Fer : ajouter 1 g', Plus, () => a.doser({ fe: m.fe + 1 }), false, m.fe >= M.FE_MAX],
        ['fe-plus5', 'Fer : ajouter 5 g', Plus, () => a.doser({ fe: m.fe + 5 }), false, m.fe >= M.FE_MAX],
        ['s-plus', 'Soufre : ajouter 1 g', Plus, () => a.doser({ s: m.s + 1 }), false, m.s >= M.S_MAX],
        ['s-plus5', 'Soufre : ajouter 5 g', Plus, () => a.doser({ s: m.s + 5 }), false, m.s >= M.S_MAX],
        ['chauffer', 'Chauffer un point', Flame, a.chauffer, m.chauffe, !m.fe || !m.s],
        ['aimant', 'Approcher l’aimant', Magnet, a.aimant],
        ['attendre', 'Attendre', AlarmClock, a.attendre, false, !r.marche],
        ['vider', 'Vider la coupelle', Eraser, () => a.doser({ fe: 0, s: 0 }), false, !m.fe && !m.s],
      ],
      atomes: () => [
        ['equation', 'Changer d’équation', RefreshCw, a.equationSuivante],
        ...especes(m).map((f, i) => [`coef-${i}`, `${m.coefs[i]} ${M.ecrire(f)}, ajouter 1`, Plus, () => a.coef(i, m.coefs[i] >= M.COEF_MAX ? 1 : m.coefs[i] + 1)]),
        ['lancer', 'Lancer la réaction', Play, a.lancer, m.lance],
      ],
      fourneau: () => [
        ['allumer', m.allume ? 'Éteindre et aérer' : 'Allumer le fourneau', Flame, a.allumer, m.allume],
        ['fenetre', m.fenetre ? 'Fermer la fenêtre' : 'Ouvrir la fenêtre', DoorOpen, a.fenetre, m.fenetre],
        ['attendre', 'Attendre 10 min', AlarmClock, a.attendre, false, !r.marche],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      bouteille: () => [`Bouteille ${m.bouchon ? 'fermée' : 'ouverte'} : ${fr(r.masse, 2)} g`, !m.melange ? 'avant la réaction' : m.xb < 1 ? 'des bulles se forment' : `gaz formé : ${fr(r.gaz, 2)} g${m.perdu > 0 ? ', parti' : ', enfermé'}`],
      fer: () => [`Fer ${fr(r.mFe, 1)} g, soufre ${fr(r.mS, 1)} g`, m.xf > 0 ? `sulfure de fer : ${fr(r.mFeS, 1)} g, total ${fr(r.total, 1)} g` : m.prevision ? `prévision : ${fr(m.prevision.v, 1)} g` : `mélange de ${fr(r.total, 0)} g`],
      atomes: () => [r.equation, r.bilan.equilibree ? `équilibrée : ${fr(r.bilan.masseReactifs, 1)} g de chaque côté` : 'pas encore équilibrée'],
      fourneau: () => [m.allume ? `${fr(m.t, 0)} min, fenêtre ${m.fenetre ? 'ouverte' : 'fermée'}` : 'fourneau éteint', `dioxygène ${fr(m.o2, 1)} %, ${M.nomAir(m)}`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['avant', Scale, 'Masse avant', 'réactifs', `${fr(m.poste === 'fer' ? m.fe + m.s : m.poste === 'atomes' ? r.bilan.masseReactifs : M.BOUTEILLE + M.VINAIGRE + m.pincees * M.PINCEE, 2)} g`],
    ['apres', Scale, 'Masse maintenant', m.poste === 'atomes' ? 'produits' : 'lue sur la balance', `${fr(m.poste === 'fer' ? r.total : m.poste === 'atomes' ? r.bilan.masseProduits : r.masse, 2)} g`],
    ['air', Wind, 'Air de la chambre', M.nomAir(m), `${fr(m.o2, 1)} % de O₂`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'bouteille' && <Curseur id="pincees" nom="Bicarbonate" valeur={m.pincees} min={1} max={M.PINCEES_MAX} pas={1} texte={`${fr(m.pincees * M.PINCEE, 1)} g`} onChange={a.pincees} />}
      {m.poste === 'fer' && (
        <>
          <Curseur id="fe" nom="Fer" valeur={m.fe} min={0} max={M.FE_MAX} pas={1} texte={`${m.fe} g`} onChange={(fe) => a.doser({ fe })} />
          <Curseur id="s" nom="Soufre" valeur={m.s} min={0} max={M.S_MAX} pas={1} texte={`${m.s} g`} onChange={(s) => a.doser({ s })} />
          <Saisie key={`${m.fe}-${m.s}`} champs={[['v', 'Masse de sulfure de fer prévue (g)']]} bouton="Prévoir" geste="prevoir" onValide={({ v }) => a.prevoir(v)} />
        </>
      )}
      {m.poste === 'atomes' && (
        <>
          <Puces attribut="equation" options={M.IDS_EQ.map((id) => [id, `${M.EQS[id].nom}${m.faites.includes(id) ? ' ✓' : ''}`])} valeur={m.eq} onChange={a.equation} />
          {especes(m).map((f, i) => (
            <Curseur key={`${m.eq}${f}${i}`} id={`coef${i}`} nom={`Devant ${M.ecrire(f)}`} valeur={m.coefs[i]} min={1} max={M.COEF_MAX} pas={1} texte={`${m.coefs[i]}`} onChange={(v) => a.coef(i, v)} />
          ))}
        </>
      )}
    </>
  ),
  objet: (m) => ({ bouteille: 'bouteille-reaction', fer: 'coupelle-reaction', atomes: 'plateaux-atomes', fourneau: 'fourneau-charbon' })[m.poste],
  schemaTitre: 'La combustion du méthane',
  schema: () => (
    <>
      <svg viewBox="0 0 250 104" className="gf-schema" role="img" aria-label="CH₄ + 2 O₂ → CO₂ + 2 H₂O, avec les atomes">
        {(() => {
          const B = ({ x, y, e }) => <circle cx={x} cy={y} r={{ H: 5.5, C: 9, O: 8.5 }[e]} fill={M.STYLE[e].c} stroke="#16203a" strokeWidth="1" />;
          return (
            <>
              {[[14, 30], [36, 30], [14, 52], [36, 52]].map(([x, y]) => <B key={`${x}${y}`} x={x} y={y} e="H" />)}
              <B x={25} y={41} e="C" />
              {[28, 54].map((y) => <g key={y}><B x={70} y={y} e="O" /><B x={84} y={y} e="O" /></g>)}
              <path d="M104 41H128M122 35L129 41L122 47" fill="none" stroke="#1553c1" strokeWidth="2.5" />
              <B x={146} y={41} e="O" /><B x={174} y={41} e="O" /><B x={160} y={41} e="C" />
              {[26, 54].map((y) => <g key={y}><B x={214} y={y + 7} e="H" /><B x={232} y={y + 7} e="H" /><B x={223} y={y} e="O" /></g>)}
              {[['CH₄', 25], ['2 O₂', 77], ['CO₂', 160], ['2 H₂O', 223]].map(([t, x]) => <text key={t} x={x} y="90" fontSize="12" fontWeight="800" textAnchor="middle">{t}</text>)}
            </>
          );
        })()}
      </svg>
      <p className="gd-note">De chaque côté : 1 atome de carbone, 4 d’hydrogène, 4 d’oxygène.</p>
      <p className="gd-note">On change les coefficients, jamais les indices des formules.</p>
    </>
  ),
  libre: 'Mode libre : essaie les quatre postes. Les réactifs sont virtuels ; en vrai, toujours avec un enseignant.',
});
