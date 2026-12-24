'use client';
// Kit « structure de la matière » (PC 4e, C2).
import dynamic from 'next/dynamic';
import { ArrowDownToLine, Atom, Box, Check, CircleMinus, CirclePlus, Eraser, Gem, GlassWater, Hexagon, Minus, RefreshCw, Snowflake, Thermometer, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurMatiere } from '@/lab-engine/models/matiere/moteur';
import * as M from '@/lab-engine/models/matiere/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../matiere/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../matiere/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
const POSTES = [
  ['zoom', 'Zoom jusqu’à l’atome', GlassWater],
  ['etats', 'Boîte de particules', Box],
  ['molecules', 'Molécules', Hexagon],
  ['ions', 'Ions', Gem],
];
const OU = { 'verre-zoom': 'zoom', 'echelle-dix': 'zoom', 'boite-particules': 'etats', 'regulateur-temp': 'etats', 'piston-boite': 'etats', 'boules-atomes': 'molecules', 'socle-molecule': 'molecules', 'bacs-ions': 'ions', 'compteur-charge': 'ions', 'cristal-sel': 'ions' };
const PALIERS = [-20, 20, 110];

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const direCharge = () => {
    const { charge, neutre } = o.r();
    if (neutre) return o.dire(`Charge totale 0 : le solide est neutre. Sa formule est ${M.formuleIonique(o.m().cation, o.m().anion)}.`, 'succes');
    return o.dire(charge > 0 ? `Il y a ${charge} charge(s) positive(s) de trop : ajoute des ions négatifs.` : charge < 0 ? `Il y a ${-charge} charge(s) négative(s) de trop : ajoute des ions positifs.` : 'Le plateau est vide.');
  };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ zoom: 'Zoome pas à pas : chaque pas agrandit dix fois.', etats: 'Change la température et regarde les particules.', molecules: 'Prends des atomes dans les bacs, puis assemble-les.', ions: 'Pose des ions jusqu’à ce que la charge totale soit nulle.' }[p]);
    },
    // ——— zoom
    zoom(e) {
      aller('zoom');
      o.voir('echelle-dix');
      const avant = o.m().e;
      o.faire((m) => M.zoomer(m, e));
      if (o.m().e === avant) return o.dire(e < M.ZOOM.min ? 'Tu es arrivé à l’atome : c’est la plus petite échelle de ce voyage.' : 'Tu es revenu au verre d’eau.');
      const x = o.r().etape;
      return o.dire(`${majuscule(x.nom)}, ${x.taille}. ${x.dit}`, x.e === M.ZOOM.min ? 'succes' : 'info');
    },
    atome(v) {
      if (v === '') return;
      const e = Number(v);
      o.faire((m) => ({ ...m, atome: e }));
      o.dire(e === -10 ? 'Oui : le diamètre d’un atome est de l’ordre de 10⁻¹⁰ m.' : 'Regarde la règle blanche quand un seul atome remplit la vue.', e === -10 ? 'succes' : 'attention');
    },
    // ——— états
    temperature(T) {
      aller('etats');
      o.voir('regulateur-temp');
      const avant = o.r().etat;
      o.faire((m) => M.chauffer(m, T));
      const { etat } = o.r();
      if (etat !== avant) o.dire({ solide: 'Solidification : les particules se rangent et ne font plus que vibrer.', liquide: avant === 'solide' ? 'Fusion : les particules se touchent encore, mais glissent les unes sur les autres.' : 'Liquéfaction : les particules se rapprochent et tombent au fond.', gaz: 'Vaporisation : les particules s’éloignent et occupent toute la boîte.' }[etat]);
    },
    etatSuivant() {
      const i = ['solide', 'liquide', 'gaz'].indexOf(o.r().etat);
      a.temperature(PALIERS[(i + 1) % 3]);
    },
    decrire(d) {
      aller('etats');
      o.voir('boite-particules');
      const { etat } = o.r();
      o.faire((m) => ({ ...m, descriptions: { ...m.descriptions, [etat]: d } }));
      o.dire(d === etat ? `Oui : dans ${{ solide: 'un solide', liquide: 'un liquide', gaz: 'un gaz' }[etat]}, les particules sont ${M.DESCRIPTIONS.find((x) => x.id === d).nom}.` : 'Regarde mieux : se touchent-elles ? Sont-elles rangées ?', d === etat ? 'succes' : 'attention');
    },
    pousser(V) {
      aller('etats');
      o.voir('piston-boite');
      o.faire((m) => M.pousser(m, typeof V === 'number' ? V : undefined));
      const { etat } = o.r();
      const { V: v } = o.m();
      o.dire(etat === 'gaz' ? (v < 1 ? `Le gaz se comprime : volume réduit à ${fr(v * 100, 0)} %, pression ${fr(1 / v, 1)} fois plus grande.` : 'Le piston est remonté : le gaz occupe de nouveau toute la boîte.') : `Le piston ne descend pas : dans ${etat === 'solide' ? 'le solide' : 'le liquide'}, les particules se touchent déjà.`, etat === 'gaz' ? 'info' : 'attention');
    },
    // ——— molécules
    ajouter(s, n = 1) {
      aller('molecules');
      o.voir('boules-atomes');
      o.faire((m) => M.ajouter(m, s, n));
      o.dire(o.r().formule ? `Atomes choisis : ${o.r().formule}.` : 'Le socle est vide.');
    },
    assembler() {
      aller('molecules');
      o.voir('socle-molecule');
      if (o.m().assemblee) return o.dire('La molécule est déjà assemblée. Prends d’autres atomes pour en faire une autre.');
      const n = M.total(o.m().compte);
      if (!n) return o.dire('Pose d’abord des atomes sur le socle.', 'attention');
      o.faire(M.assembler);
      const x = M.moleculeDe(o.m().assemblee);
      return x ? o.dire(`${majuscule(x.nom)}, ${M.formuleDe(x)} : ${n} atomes. On la trouve dans ${x.ou}.`.replace('dans l’électrolyse', 'par l’électrolyse'), 'succes') : o.dire(`${o.r().formule} : ces atomes ne forment aucune des molécules de l’atelier. Relis la formule cherchée.`, 'attention');
    },
    vider() {
      aller('molecules');
      o.faire((m) => ({ ...m, compte: { ...M.VIDE }, assemblee: null }));
      o.dire('Le socle est vide.');
    },
    compact() {
      aller('molecules');
      o.faire((m) => ({ ...m, compact: !m.compact }));
      o.dire(o.m().compact ? 'Modèle compact : les atomes s’interpénètrent, comme dans la réalité.' : 'Modèle éclaté : les bâtonnets montrent les liaisons.');
    },
    classer(c) {
      const x = M.moleculeDe(o.m().assemblee);
      if (!x) return o.dire('Assemble d’abord une molécule.', 'attention');
      o.faire((m) => ({ ...m, classement: { ...m.classement, [x.id]: c } }));
      const ok = M.natureDe(x) === c;
      return o.dire(ok ? `Oui : ${M.formuleDe(x)} contient ${c === 'simple' ? 'un seul élément, c’est un corps pur simple' : 'plusieurs éléments, c’est un corps pur composé'}.` : 'Combien de symboles différents lis-tu dans la formule ?', ok ? 'succes' : 'attention');
    },
    // ——— ions
    poser(cle, n) {
      aller('ions');
      o.voir('bacs-ions');
      const v = o.m()[cle] + n;
      if (v > (cle === 'nc' ? M.NC_MAX : M.NA_MAX)) return o.dire('Le plateau est plein pour cette sorte d’ion.', 'attention');
      o.faire((m) => M.poserIons(m, { [cle]: v }));
      return direCharge();
    },
    ion(cle, id) {
      aller('ions');
      o.voir('bacs-ions');
      o.faire((m) => M.poserIons(m, cle === 'cation' ? { cation: id, nc: 1, na: 0 } : { anion: id, na: 0 }));
      o.dire(`${majuscule(M.ionDe(id).nom)} ${M.ecrireIon(M.ionDe(id))} choisi.`);
    },
    auMateriel(id) {
      if (OU[id]) aller(OU[id]);
      if (id === 'verre-zoom' && o.m().e !== -1) o.faire((m) => M.zoomer(m, -1));
      if (id === 'cristal-sel') o.dire('Dans le sel, chaque ion Na⁺ est entouré d’ions Cl⁻, et chaque ion Cl⁻ d’ions Na⁺.');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurMatiere,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      zoom: () => [
        ['zoom-plus', 'Zoomer dix fois', ZoomIn, () => a.zoom(m.e - 1), false, m.e <= M.ZOOM.min],
        ['zoom-moins', 'Dézoomer dix fois', ZoomOut, () => a.zoom(m.e + 1), false, m.e >= M.ZOOM.max],
      ],
      etats: () => [
        ['froid', 'Refroidir de 10 °C', Snowflake, () => a.temperature(m.T - 10), false, m.T <= M.T_MIN],
        ['chaud', 'Chauffer de 10 °C', Thermometer, () => a.temperature(m.T + 10), false, m.T >= M.T_MAX],
        ['etat-suivant', 'Changer d’état', RefreshCw, a.etatSuivant],
        ['pousser', r.etat === 'gaz' && m.V < 0.6 ? 'Relâcher le piston' : 'Appuyer sur le piston', ArrowDownToLine, () => a.pousser(), m.V < 1],
        '|',
        ...M.DESCRIPTIONS.map((d) => [`dire-${d.id}`, majuscule(d.nom), null, () => a.decrire(d.id), m.descriptions[r.etat] === d.id]),
      ],
      molecules: () => [
        ...M.SYMBOLES.map((s) => [`atome-${s}`, `Ajouter ${s}`, Atom, () => a.ajouter(s), false, !m.assemblee && m.compte[s] >= M.N_MAX]),
        ['assembler', 'Assembler', Check, a.assembler, !!m.assemblee],
        ['compact', m.compact ? 'Modèle éclaté' : 'Modèle compact', Hexagon, a.compact, m.compact],
        ['simple', 'Corps pur simple', null, () => a.classer('simple'), m.classement[m.assemblee] === 'simple'],
        ['compose', 'Corps pur composé', null, () => a.classer('compose'), m.classement[m.assemblee] === 'compose'],
        ['vider', 'Vider le socle', Eraser, a.vider],
      ],
      ions: () => [
        ['ion-plus', `Ajouter ${M.ecrireIon(M.ionDe(m.cation))}`, CirclePlus, () => a.poser('nc', 1), false, m.nc >= M.NC_MAX],
        ['ion-moins', `Ajouter ${M.ecrireIon(M.ionDe(m.anion))}`, CircleMinus, () => a.poser('na', 1), false, m.na >= M.NA_MAX],
        ['retirer-plus', `Retirer ${M.ecrireIon(M.ionDe(m.cation))}`, Minus, () => a.poser('nc', -1), false, m.nc <= 0],
        ['retirer-moins', `Retirer ${M.ecrireIon(M.ionDe(m.anion))}`, Minus, () => a.poser('na', -1), false, m.na <= 0],
        ['cation-suivant', 'Autre ion positif', RefreshCw, () => a.ion('cation', M.CATIONS[(M.CATIONS.findIndex((i) => i.id === m.cation) + 1) % M.CATIONS.length].id)],
        ['anion-suivant', 'Autre ion négatif', RefreshCw, () => a.ion('anion', M.ANIONS[(M.ANIONS.findIndex((i) => i.id === m.anion) + 1) % M.ANIONS.length].id)],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      zoom: () => [`${majuscule(r.etape.nom)} : ${r.etape.taille}`, `la règle blanche mesure ${M.puissance(m.e)} m`],
      etats: () => [`${fr(m.T, 0)} °C : ${r.etat}`, r.etat === 'gaz' ? `volume ${fr(m.V * 100, 0)} %, pression × ${fr(r.pression, 1)}` : 'les particules se touchent'],
      molecules: () => (m.assemblee ? [`${majuscule(M.moleculeDe(m.assemblee).nom)} : ${r.formule}`, `${M.total(m.compte)} atomes, modèle ${m.compact ? 'compact' : 'éclaté'}`] : [r.formule ? `Sur le socle : ${r.formule}` : 'Socle vide', `${m.faites.length} molécule(s) assemblée(s)`]),
      ions: () => [r.neutre ? `Solide neutre : ${M.formuleIonique(m.cation, m.anion)}` : `Charge totale : ${r.charge > 0 ? '+' : r.charge < 0 ? '−' : ''}${Math.abs(r.charge)}`, `${m.nc} ${M.ecrireIon(M.ionDe(m.cation))} et ${m.na} ${M.ecrireIon(M.ionDe(m.anion))}`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['zoom', ZoomIn, 'Échelle', r.etape.nom, `${M.puissance(m.e)} m`],
    ['molecules', Hexagon, 'Molécules assemblées', `${r.classees.length} bien classée(s)`, `${m.faites.length} sur ${M.MOLECULES.length}`],
    ['neutres', Gem, 'Solides neutres', [...new Set(m.neutres.map((x) => x.formule))].join(', ') || 'aucun encore', String(new Set(m.neutres.map((x) => x.formule)).size)],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'zoom' && (
        <>
          <Curseur id="zoom" nom="Échelle" valeur={-m.e} min={-M.ZOOM.max} max={-M.ZOOM.min} pas={1} texte={`${M.puissance(m.e)} m`} onChange={(v) => a.zoom(-v)} />
          <Choix id="atome" nom="Diamètre d’un atome, de l’ordre de" valeur={m.atome === null ? '' : String(m.atome)} options={[['', '…'], ...[-3, -6, -8, -10, -15].map((e) => [String(e), `${M.puissance(e)} m`])]} onChange={a.atome} />
        </>
      )}
      {m.poste === 'etats' && (
        <>
          <Curseur id="T" nom="Température" valeur={m.T} min={M.T_MIN} max={M.T_MAX} pas={5} texte={`${fr(m.T, 0)} °C`} onChange={a.temperature} />
          {M.etatDe(m.T) === 'gaz' && <Curseur id="V" nom="Volume du gaz" valeur={Math.round(m.V * 100)} min={M.V_MIN * 100} max={100} pas={10} texte={`${fr(m.V * 100, 0)} %`} onChange={(v) => a.pousser(v / 100)} />}
        </>
      )}
      {m.poste === 'molecules' && !m.assemblee && (
        <div className="rg-rangee">
          {M.SYMBOLES.filter((s) => m.compte[s]).map((s) => (
            <button key={s} type="button" className="rg-puce" data-geste={`retirer-${s}`} onClick={() => a.ajouter(s, -1)}>
              <Minus size={14} aria-hidden /> {s} ({m.compte[s]})
            </button>
          ))}
        </div>
      )}
      {m.poste === 'ions' && (
        <>
          <Puces attribut="cation" options={M.CATIONS.map((i) => [i.id, M.ecrireIon(i)])} valeur={m.cation} onChange={(id) => a.ion('cation', id)} />
          <Puces attribut="anion" options={M.ANIONS.map((i) => [i.id, M.ecrireIon(i)])} valeur={m.anion} onChange={(id) => a.ion('anion', id)} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ zoom: 'verre-zoom', etats: 'boite-particules', molecules: 'socle-molecule', ions: 'compteur-charge' })[m.poste],
  schemaTitre: 'Les couleurs des atomes',
  schema: () => (
    <>
      <svg viewBox="0 0 250 92" className="gf-schema" role="img" aria-label="Couleurs conventionnelles des atomes">
        {M.SYMBOLES.map((s, i) => (
          <g key={s} transform={`translate(${24 + i * 40} 34)`}>
            <circle r={M.ATOMES[s].r * 40} fill={M.ATOMES[s].couleur} stroke="#5b6b80" />
            <text y="4.5" fontSize="13" fontWeight="800" textAnchor="middle" fill={['H', 'S'].includes(s) ? '#16203a' : '#fff'}>{s}</text>
            <text y="32" fontSize="8.6" fontWeight="700" textAnchor="middle">{M.ATOMES[s].nom}</text>
            <text y="43" fontSize="8" textAnchor="middle">{M.ATOMES[s].teinte}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Une formule donne le symbole de chaque élément, suivi en bas à droite du nombre d’atomes. Le nombre 1 ne s’écrit pas.</p>
      <p className="gd-note">Solide ionique : la somme des charges positives et négatives est nulle.</p>
    </>
  ),
  libre: 'Mode libre : voyage dans les échelles, fais bouillir la boîte, assemble les quatorze molécules, cherche d’autres solides neutres.',
});
