'use client';
// Kit « masse volumique » (PC 4e, P3).
import dynamic from 'next/dynamic';
import { ArrowDownToLine, Beaker, Box, Droplets, Eye, FlaskConical, Hash, Layers, Pin, RotateCcw, Scale, Undo2 } from 'lucide-react';
import { moteurMasseVol } from '@/lab-engine/models/massevol/moteur';
import * as M from '@/lab-engine/models/massevol/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../massevol/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../massevol/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ou = (c) => ({ fond: 'au fond', sirop: 'sur le sirop', eau: 'sur l’eau', huile: 'sur l’huile', alcool: 'sur l’alcool' })[c];

function gestes(o) {
  const a = {
    poste(p) {
      o.faire((m) => ({ ...m, poste: p, pres: false }));
      o.dire({ solides: 'Poste des solides : pèse, puis plonge dans l’eau.', liquides: 'Poste des liquides : pose le bécher vide et fais la tare.', colonne: 'Colonne : verse les quatre liquides doucement.' }[p]);
    },
    prendre(id) {
      o.voir('objets-solides');
      o.faire((m) => M.prendre(m, id));
      o.dire(`Tu prends : ${M.solideDe(id).nom}.`);
    },
    peser() {
      o.voir('balance-tare');
      o.faire((m) => M.placerObjet(m, 'balance'));
      o.dire(`La balance affiche ${fr(o.r().balance, 1)} g.`);
    },
    plonger() {
      o.voir('eprouvette-deplacement');
      o.faire((m) => M.placerObjet(m, 'eprouvette'));
      if (M.solideDe(o.m().objet).rho < 1) o.dire('Il flotte : l’eau ne monte pas de tout son volume. Enfonce-le avec l’aiguille.', 'attention');
      else o.dire('L’objet est sous l’eau : lis le nouveau niveau.');
    },
    enfoncer() {
      if (o.m().ou !== 'eprouvette') return o.dire('Plonge d’abord l’objet dans l’éprouvette.', 'attention');
      if (M.solideDe(o.m().objet).rho > 1) return o.dire('Inutile : cet objet coule tout seul.');
      o.faire(M.enfoncer);
      return o.dire('Le bouchon est entièrement sous l’eau : lis le nouveau niveau.');
    },
    reposer: () => o.faire((m) => M.placerObjet(m, 'table')),
    pres: () => o.faire((m) => ({ ...m, pres: !m.pres })),
    calculer(v, rho) {
      const [V, q] = [lire(v), lire(rho)];
      if (!Number.isFinite(V) || !Number.isFinite(q)) return o.dire('Écris le volume et la masse volumique.', 'attention'), false;
      const s = M.solideDe(o.m().objet);
      if (!o.m().peses.includes(s.id) || !o.m().plonges.includes(s.id)) return o.dire('Il faut d’abord peser l’objet, puis le plonger entièrement.', 'attention'), false;
      o.faire((m) => M.repondreSolide(m, V, q));
      const ok = o.m().solides[s.id].juste;
      o.dire(ok ? `Juste : ρ = ${fr(q)} g/cm³. Cherche cette valeur dans la table.` : V !== s.V ? `Volume à revoir : niveau final moins ${M.V_EAU} mL.` : 'Le volume est bon. Divise la masse par le volume.', ok ? 'succes' : 'attention');
      return ok;
    },
    nommer(id) {
      if (id === '') return;
      if (!o.m().solides[o.m().objet]) return void o.dire('Calcule d’abord la masse volumique.', 'attention');
      o.voir('table-rho');
      o.faire((m) => M.nommer(m, id));
      const ok = o.m().solides[o.m().objet].matiereJuste;
      o.dire(ok ? (id === 'aucune' ? 'Bien vu : aucune matière pure de la table n’a cette masse volumique. C’est un mélange de métaux.' : `Oui, c’est cohérent avec ${id === 'or' ? 'de l’or' : `la matière « ${M.TABLE.find((t) => t.id === id).nom} »`}.`) : 'Compare ta valeur avec celles de la table.', ok ? 'succes' : 'attention');
    },
    liquide(id) {
      o.voir('liquides-a-peser');
      o.faire((m) => M.prendreLiquide(m, id));
      o.dire(`50 mL de liquide dans l’éprouvette : ${M.nomLiquide(id)}.`);
    },
    becher() {
      if (o.m().poste !== 'liquides') a.poste('liquides');
      o.voir('balance-tare');
      o.faire((m) => (m.becher ? M.prendreLiquide(m, m.liquide) : { ...m, becher: true }));
      o.dire(o.m().becher ? `Bécher vide sur le plateau : ${fr(o.r().balance, 1)} g.` : 'Bécher retiré, vidé et séché.');
    },
    tarer() {
      if (o.m().verse) return o.dire('Trop tard : on tare avant de verser. Retire le bécher et recommence.', 'attention');
      if (!o.m().becher) return o.dire('Pose d’abord le bécher vide.', 'attention');
      o.faire((m) => ({ ...m, tare: true }));
      return o.dire('Tare faite : l’affichage est revenu à zéro.', 'succes');
    },
    verser() {
      if (!o.m().becher) return o.dire('Pose d’abord le bécher sur la balance.', 'attention');
      o.faire((m) => ({ ...m, verse: true }));
      return o.dire(o.m().tare ? `50 mL versés : la balance affiche ${fr(o.r().balance, 1)} g de liquide.` : 'Tu as oublié la tare : la balance compte aussi le bécher.', o.m().tare ? 'info' : 'attention');
    },
    rhoLiquide(t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la masse volumique calculée.', 'attention'), false;
      if (!o.m().verse) return o.dire('Verse d’abord les 50 mL dans le bécher.', 'attention'), false;
      o.faire((m) => M.repondreLiquide(m, v));
      const ok = o.m().liquides[o.m().liquide].juste;
      o.dire(ok ? `Juste. La densité de ce liquide est ${fr(v, 3)}, sans unité.` : 'Divise la masse du liquide seul par 50 cm³.', ok ? 'succes' : 'attention');
      return ok;
    },
    nommerX(id) {
      if (!o.m().liquides.inconnu?.juste) return void o.dire('Trouve d’abord la masse volumique du liquide X.', 'attention');
      const juste = id === 'glycerine';
      o.faire((m) => ({ ...m, nomX: { v: id, juste } }));
      return void o.dire(juste ? 'Oui : 1,26 g/cm³, c’est la glycérine.' : 'Compare avec la table des liquides.', juste ? 'succes' : 'attention');
    },
    verserCouche(c) {
      if (o.m().poste !== 'colonne') a.poste('colonne');
      if (o.m().colonne.includes(c)) return o.dire(`Ce liquide est déjà dans la colonne : ${M.nomLiquide(c)}.`);
      if (!M.versable(o.m(), c)) return o.dire('L’eau et l’alcool se mélangeraient : verse d’abord l’huile, qui les sépare.', 'attention');
      o.voir('colonne-liquides');
      o.faire((m) => M.verserCouche(m, c));
      const i = M.rangees(o.m().colonne).indexOf(c);
      return o.dire(o.m().colonne.length === 1 ? 'Première couche en place.' : `Versé doucement : il se place ${i === 0 ? 'tout en bas, il est le plus dense' : i === o.m().colonne.length - 1 ? 'tout en haut, il est le moins dense' : 'entre un liquide plus dense et un moins dense'}.`);
    },
    vider() {
      o.faire((m) => ({ ...m, colonne: [], laches: [], previsions: {} }));
      o.dire('Colonne vidée : les prévisions sont effacées.');
    },
    choisirLacher(id) {
      o.voir('objets-a-lacher');
      o.faire((m) => ({ ...m, poste: 'colonne', lacher: id }));
      const l = M.LACHERS.find((x) => x.id === id);
      o.dire(`${l.nom[0].toUpperCase()}${l.nom.slice(1)} : ${fr(l.rho)} g/cm³. Prévois sa place avant de le lâcher.`);
    },
    prevoir(c) {
      if (c === '') return;
      if (o.m().colonne.length < 4) return void o.dire('Verse d’abord les quatre liquides.', 'attention');
      if (o.m().previsions[o.m().lacher]) return void o.dire('Ta prévision est déjà notée : lâche l’objet.', 'attention');
      o.faire((m) => M.prevoir(m, c));
      return void o.dire(`Prévision notée : ${ou(c)}. Lâche l’objet pour vérifier.`);
    },
    lacher() {
      if (o.m().poste !== 'colonne') a.poste('colonne');
      if (!o.m().colonne.length) return o.dire('Verse d’abord les liquides.', 'attention');
      const p = o.m().previsions[o.m().lacher];
      if (!p && o.m().colonne.length === 4) return o.dire('Note d’abord ta prévision dans les réglages.', 'attention');
      o.faire(M.lacher);
      const l = M.LACHERS.find((x) => x.id === o.m().lacher);
      const c = M.arret(l.rho, o.m().colonne);
      return o.dire(`L’objet s’arrête ${ou(c)}.${p ? (p.juste ? ' Ta prévision était juste.' : ' Ce n’était pas ta prévision : compare les masses volumiques.') : ''}`, p?.juste ? 'succes' : p ? 'attention' : 'info');
    },
    auMateriel(id) {
      const p = { 'objets-solides': 'solides', 'eprouvette-deplacement': 'solides', 'aiguille-fine': 'solides', 'liquides-a-peser': 'liquides', 'colonne-liquides': 'colonne', 'objets-a-lacher': 'colonne' }[id];
      if (p && p !== o.m().poste) o.faire((m) => ({ ...m, poste: p, pres: false }));
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurMasseVol,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ['poste-solides', 'Solides', Box, () => a.poste('solides'), m.poste === 'solides'],
    ['poste-liquides', 'Liquides', Droplets, () => a.poste('liquides'), m.poste === 'liquides'],
    ['poste-colonne', 'Colonne', Layers, () => a.poste('colonne'), m.poste === 'colonne'],
    '|',
    ...(m.poste === 'solides'
      ? [
          ['peser', 'Peser', Scale, a.peser, m.ou === 'balance'],
          ['plonger', 'Plonger dans l’eau', ArrowDownToLine, a.plonger, m.ou === 'eprouvette'],
          ['enfoncer', 'Enfoncer', Pin, a.enfoncer, m.enfonce],
          ['reposer', 'Reposer', Undo2, a.reposer, false, m.ou === 'table'],
          ['pres', 'Lire de près', Eye, a.pres, m.pres],
        ]
      : m.poste === 'liquides'
        ? [
            ['becher', m.becher ? 'Retirer le bécher' : 'Poser le bécher', Beaker, a.becher, m.becher],
            ['tarer', 'Tare', RotateCcw, a.tarer, m.tare],
            ['verser', 'Verser 50 mL', Droplets, a.verser, m.verse, m.verse],
          ]
        : [
            ...M.COUCHES.map((c) => [`verser-${c}`, { sirop: 'Sirop', eau: 'Eau', huile: 'Huile', alcool: 'Alcool' }[c], FlaskConical, () => a.verserCouche(c), m.colonne.includes(c)]),
            '|',
            ['lacher', 'Lâcher l’objet', ArrowDownToLine, a.lacher, m.laches.includes(m.lacher)],
            ['vider', 'Vider', RotateCcw, a.vider],
          ]),
  ],
  frise: ({ m, r }) =>
    m.poste === 'solides'
      ? [`Objet : ${r.solide.nom}`, m.ou === 'balance' ? `masse : ${fr(r.balance, 1)} g` : m.ou === 'eprouvette' ? 'lis le niveau de l’eau et compare à 50 mL' : 'à peser et à plonger']
      : m.poste === 'liquides'
        ? [`50 mL de liquide : ${M.nomLiquide(m.liquide)}`, m.verse ? `balance : ${fr(r.balance, 1)} g${m.tare ? '' : ', bécher compris'}` : m.tare ? 'tare faite, tu peux verser' : m.becher ? 'fais la tare' : 'pose le bécher vide']
        : [`Colonne : ${m.colonne.length} liquide${m.colonne.length > 1 ? 's' : ''} sur 4`, m.colonne.length < 4 ? 'verse doucement chaque liquide' : `objet : ${M.LACHERS.find((l) => l.id === m.lacher).nom}`],
  cartes: ({ m, r }) =>
    m.poste === 'solides'
      ? [
          ['masse', Scale, 'Masse', 'balance au dixième de gramme', m.peses.includes(m.objet) ? `${fr(M.masseDe(r.solide), 1)} g` : '—'],
          ['volume', Droplets, 'Volume', 'calculé par toi', m.solides[m.objet] ? `${fr(m.solides[m.objet].V)} cm³` : 'à calculer'],
          ['rho', Hash, 'Masse volumique', 'calculée par toi', m.solides[m.objet] ? `${fr(m.solides[m.objet].rho)} g/cm³` : 'à calculer'],
          ['identifies', Box, 'Objets identifiés', 'mesures et matière justes', `${r.identifies} / 8`],
        ]
      : m.poste === 'liquides'
        ? [
            ['balance', Scale, 'Balance', m.tare ? 'après la tare' : 'sans tare', `${fr(r.balance, 1)} g`],
            ['rho-liquide', Hash, 'Masse volumique', 'calculée par toi', m.liquides[m.liquide] ? `${fr(m.liquides[m.liquide].rho, 3)} g/cm³` : 'à calculer'],
          ]
        : [
            ['couches', Layers, 'Liquides versés', 'du plus dense au moins dense', M.rangees(m.colonne).map((c) => (c === 'huile' ? 'huile' : c)).join(', ') || 'aucun'],
            ['previsions', Eye, 'Prévisions justes', 'avant de lâcher', `${r.previsionsJustes} / 5`],
          ],
  reglages: ({ m, a }) =>
    m.poste === 'solides' ? (
      <>
        <Choix id="objet" nom="Objet" valeur={m.objet} options={M.SOLIDES.map((s) => [s.id, s.nom])} onChange={a.prendre} />
        <Saisie key={m.objet} champs={[['v', 'Volume de l’objet, en cm³', 'decimal'], ['rho', 'Masse volumique, en g/cm³', 'decimal']]} bouton="Vérifier" geste="calculer" onValide={({ v, rho }) => a.calculer(v, rho)} />
        <Choix id="matiere" nom="Cet objet peut être en" valeur={m.solides[m.objet]?.matiere ?? ''} options={[['', '…'], ...M.TABLE.map((t) => [t.id, t.nom]), ['aucune', 'aucune matière pure de la table']]} onChange={a.nommer} />
      </>
    ) : m.poste === 'liquides' ? (
      <>
        <Choix id="liquide" nom="Liquide" valeur={m.liquide} options={M.LIQUIDES.map((l) => [l, M.nomLiquide(l)])} onChange={a.liquide} />
        <Saisie key={m.liquide} champs={[['rho', 'Masse volumique, en g/cm³', 'decimal']]} bouton="Vérifier" geste="rho-liquide" onValide={({ rho }) => a.rhoLiquide(rho)} />
        {m.liquide === 'inconnu' && <Choix id="nom-x" nom="Le liquide X est" valeur={m.nomX?.v ?? ''} options={[['', '…'], ...M.TABLE_LIQUIDES.map((l) => [l.id, l.nom])]} onChange={a.nommerX} />}
      </>
    ) : (
      <>
        <Choix id="lacher" nom="Objet à lâcher" valeur={m.lacher} options={M.LACHERS.map((l) => [l.id, `${l.nom} (${fr(l.rho)})`])} onChange={a.choisirLacher} />
        <Choix id="prevision" nom="Il va s’arrêter" valeur={m.previsions[m.lacher]?.choix ?? ''} options={[['', '…'], ...['alcool', 'huile', 'eau', 'sirop', 'fond'].map((c) => [c, ou(c)])]} onChange={a.prevoir} />
      </>
    ),
  objet: (m) => ({ solides: 'eprouvette-deplacement', liquides: 'liquides-a-peser', colonne: 'colonne-liquides' })[m.poste],
  schemaTitre: 'Mesurer une masse volumique',
  schema: () => (
    <>
      <svg viewBox="0 0 240 120" className="gf-schema" role="img" aria-label="Déplacement d’eau : volume égal au niveau final moins le niveau initial">
        {[[40, 66, false], [104, 46, true]].map(([x, y, o]) => (
          <g key={x}>
            <path d={`M${x} ${y}h34v${108 - y}h-34z`} fill="#5aa7dc" opacity="0.5" />
            <path d={`M${x} 12V108h34V12`} fill="none" stroke="#5b7a96" strokeWidth="2" />
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M${x + 34} ${18 + i * 9.6}h-9`} stroke="#16203a" strokeWidth="1" />
            ))}
            {o && <rect x={x + 9} y="84" width="16" height="22" rx="2" fill="#c8693a" />}
            <text x={x + 17} y="119" fontSize="8.5" textAnchor="middle">
              {o ? 'V final' : 'V initial'}
            </text>
          </g>
        ))}
        <path d="M74 66H150M138 46H158" stroke="#c0392b" strokeWidth="1.2" strokeDasharray="4 3" />
        <path d="M152 47V65" stroke="#c0392b" strokeWidth="2" />
        <text x="162" y="60" fontSize="11" fontWeight="700" fill="#c0392b">V objet</text>
        <text x="162" y="90" fontSize="14" fontWeight="800">ρ = m ÷ V</text>
      </svg>
      <p className="gd-note">1 mL = 1 cm³. La masse volumique dépend de la matière, pas de la taille de l’objet. La densité est le rapport avec la masse volumique de l’eau : moins de 1, l’objet flotte ; plus de 1, il coule.</p>
    </>
  ),
  libre: 'Mode libre : pèse, plonge, verse et lâche les objets dans l’ordre que tu veux.',
});
