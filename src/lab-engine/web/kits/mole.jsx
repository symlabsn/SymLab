'use client';
// Kit « mole et grandeurs molaires » (PC 4e, C3).
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUp, Boxes, Eraser, Flame, Minus, Plus, RefreshCw, Scale, Snowflake, Wheat, Wind } from 'lucide-react';
import { moteurMole } from '@/lab-engine/models/mole/moteur';
import * as M from '@/lab-engine/models/mole/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../mole/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../mole/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
const suivantDans = (l, x) => l[(l.indexOf(x) + 1) % l.length];
const POSTES = [
  ['riz', 'Compter en pesant', Wheat],
  ['balance', 'Balance et moles', Scale],
  ['gaz', 'Gaz et ballon', Wind],
];
const OU = { 'grains-riz': 'riz', 'sac-riz': 'riz', 'balance-mole': 'balance', 'bocaux-corps': 'balance', 'spatule-dose': 'balance', 'table-molaire': 'balance', 'casier-paquets': 'balance', 'cylindre-gaz': 'gaz', 'bouteilles-gaz': 'gaz', 'ballon-lache': 'gaz' };
const nomGaz = (id) => `${majuscule(M.gazDe(id).nom)} ${M.ecrire(M.gazDe(id).f)}`;

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const direGaz = () => o.dire(`${nomGaz(o.m().gaz)} : ${fr(o.m().n, 2)} mol à ${fr(o.m().T, 0)} °C occupent ${fr(o.r().V, 1)} L et pèsent ${fr(o.r().mGaz, 1)} g.`);
  const a = {
    poste(p) {
      aller(p);
      if (p === 'riz') o.dire('Combien de grains dans le sac ? Pèse d’abord quelques grains.');
      else if (p === 'balance') o.dire('Choisis un corps, calcule sa masse molaire, puis pèse-le.');
      else direGaz();
    },
    // ——— riz
    grains(d) {
      aller('riz');
      o.voir('grains-riz');
      o.faire((m) => M.compterRiz(m, m.grains + d));
      o.dire(o.m().grains ? `${o.m().grains} grains : ${fr(o.r().masseGrains, 2)} g.` : 'La balance est vide.');
    },
    sac(t) {
      aller('riz');
      o.voir('sac-riz');
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris un nombre de grains.', 'attention'), false;
      o.faire((m) => M.repondreSac(m, v));
      const { juste } = o.m().sac;
      o.dire(juste ? 'Oui : 1 000 g ÷ 0,025 g, environ 40 000 grains, comptés sans ouvrir le sac.' : 'Combien pèse un seul grain ? Combien de fois cette masse tient-elle dans 1 000 g ?', juste ? 'succes' : 'attention');
      return juste;
    },
    // ——— balance
    corps(id) {
      aller('balance');
      o.voir('bocaux-corps');
      o.faire((m) => M.changerCorps(m, id));
      const c = M.corpsDe(id);
      o.dire(`${majuscule(c.nom)}, formule ${M.ecrire(c.f)}. La balance est remise à zéro.`);
    },
    corpsSuivant: () => a.corps(suivantDans(M.CORPS.map((c) => c.id), o.m().corps)),
    doser(d) {
      aller('balance');
      o.voir('spatule-dose');
      a.masse(o.m().m + d);
    },
    masse(v) {
      const avant = o.r().n;
      o.faire((m) => M.peser(m, v));
      const { n } = o.r();
      if (Math.abs(n - 1) <= 0.01 && Math.abs(avant - 1) > 0.01) o.dire(`Voilà une mole ${M.deCorps(o.m().corps)} : 6,02 × 10²³ entités.`, 'succes');
    },
    molaire(t) {
      aller('balance');
      o.voir('table-molaire');
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la masse molaire en g/mol.', 'attention'), false;
      o.faire((m) => M.repondreMolaire(m, v));
      const c = M.corpsDe(o.m().corps);
      const ok = Math.abs(v - o.r().M) < 0.05;
      o.dire(ok ? `Oui : M(${M.ecrire(c.f)}) = ${M.detailMolaire(c.f)}${M.detailMolaire(c.f) === fr(o.r().M, 1) ? '' : `, soit ${fr(o.r().M, 1)}`} g/mol.` : 'Lis les masses molaires des atomes sur la table et multiplie chacune par son indice.', ok ? 'succes' : 'attention');
      return ok;
    },
    quantite(t) {
      aller('balance');
      o.voir('casier-paquets');
      const v = lire(t);
      if (!o.m().m) return o.dire('Pèse d’abord un échantillon.', 'attention'), false;
      if (!Number.isFinite(v)) return o.dire('Écris la quantité de matière en mol.', 'attention'), false;
      const n = o.m().calculs.length;
      o.faire((m) => M.repondreQuantite(m, v));
      const ok = o.m().calculs.length > n || o.m().calculs.some((c) => c.corps === o.m().corps && c.m === o.m().m);
      o.dire(ok ? `Oui : ${fr(o.m().m, 1)} ÷ ${fr(o.r().M, 1)} donne environ ${fr(o.r().n, 3)} mol.` : 'Divise la masse lue sur la balance par la masse molaire.', ok ? 'succes' : 'attention');
      return ok;
    },
    // ——— gaz
    gaz(id) {
      aller('gaz');
      o.voir('bouteilles-gaz');
      o.faire((m) => M.reglerGaz(m, { gaz: id }));
      direGaz();
    },
    gazSuivant: () => a.gaz(suivantDans(M.GAZ.map((g) => g.id), o.m().gaz)),
    nGaz(n) {
      aller('gaz');
      o.voir('cylindre-gaz');
      o.faire((m) => M.reglerGaz(m, { n }));
      direGaz();
    },
    temperature(T) {
      aller('gaz');
      o.voir('cylindre-gaz');
      o.faire((m) => M.reglerGaz(m, { T }));
      o.dire(`À ${fr(o.m().T, 0)} °C, le volume molaire est ${fr(o.r().Vm, 1)} L/mol.`);
    },
    prevoir(sens) {
      aller('gaz');
      o.voir('ballon-lache');
      if (o.m().lache) o.faire((m) => ({ ...m, lache: false }));
      o.faire((m) => M.prevoir(m, sens));
      const { juste } = o.m().previsions.at(-1);
      const s = M.sensBallon(M.gazDe(o.m().gaz).f);
      o.dire(`${juste ? 'Bien prévu' : 'Non'} : le ballon ${s}. Densité ${fr(o.r().d, 2)}, ${s === 'monte' ? 'plus petite' : 'plus grande'} que 1.`, juste ? 'succes' : 'attention');
    },
    rattacher() {
      aller('gaz');
      o.voir('ballon-lache');
      o.faire((m) => ({ ...m, lache: false }));
      o.dire('Ballon rattaché. Fais une prévision, puis il sera lâché.');
    },
    auMateriel(id) {
      if (OU[id]) aller(OU[id]);
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurMole,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      riz: () => [
        ['plus-10', 'Ajouter 10 grains', Plus, () => a.grains(10), false, m.grains >= M.GRAINS_MAX],
        ['plus-50', 'Ajouter 50 grains', Plus, () => a.grains(50), false, m.grains >= M.GRAINS_MAX],
        ['vider-riz', 'Vider la balance', Eraser, () => a.grains(-M.GRAINS_MAX), false, !m.grains],
      ],
      balance: () => [
        ['corps-suivant', 'Changer de corps', RefreshCw, a.corpsSuivant],
        ['plus-1', 'Ajouter 1 g', Plus, () => a.doser(1), false, m.m >= M.M_MAX],
        ['plus-10g', 'Ajouter 10 g', Plus, () => a.doser(10), false, m.m >= M.M_MAX],
        ['plus-100', 'Ajouter 100 g', Plus, () => a.doser(100), false, m.m >= M.M_MAX],
        ['moins-1', 'Retirer 1 g', Minus, () => a.doser(-1), false, m.m <= 0],
        ['moins-10', 'Retirer 10 g', Minus, () => a.doser(-10), false, m.m <= 0],
        ['vider', 'Vider la balance', Eraser, () => a.masse(0), false, !m.m],
      ],
      gaz: () => [
        ['gaz-suivant', 'Changer de gaz', RefreshCw, a.gazSuivant],
        ['n-plus', 'Ajouter 0,1 mol', Plus, () => a.nGaz(m.n + 0.1), false, m.n >= M.N_GAZ_MAX],
        ['n-moins', 'Retirer 0,1 mol', Minus, () => a.nGaz(m.n - 0.1), false, m.n <= 0],
        ['chaud', 'Chauffer de 20 °C', Flame, () => a.temperature(m.T + 20), false, m.T >= M.T_GAZ.max],
        ['froid', 'Refroidir de 20 °C', Snowflake, () => a.temperature(m.T - 20), false, m.T <= M.T_GAZ.min],
        '|',
        ['monte', 'Il va monter : lâcher', ArrowUp, () => a.prevoir('monte')],
        ['descend', 'Il va descendre : lâcher', ArrowDown, () => a.prevoir('descend')],
        ['rattacher', 'Rattacher le ballon', null, a.rattacher, false, !m.lache],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      riz: () => [`${m.grains} grains : ${fr(r.masseGrains, 2)} g`, m.sac?.juste ? 'sac compté : environ 40 000 grains' : 'sac de 1 kg à compter'],
      balance: () => [`${fr(m.m, 1)} g ${M.deCorps(m.corps)}, ${M.ecrire(M.corpsDe(m.corps).f)}`, m.molaires.includes(m.corps) ? `M = ${fr(r.M, 1)} g/mol, n = ${fr(r.n, 3)} mol` : 'masse molaire à calculer'],
      gaz: () => [`${nomGaz(m.gaz)} : ${fr(m.n, 2)} mol`, `${fr(r.V, 1)} L à ${fr(m.T, 0)} °C, masse ${fr(r.mGaz, 1)} g`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['quantite', Boxes, 'Quantité de matière', m.poste === 'gaz' ? M.gazDe(m.gaz).nom : M.corpsDe(m.corps).nom, `${fr(m.poste === 'gaz' ? m.n : r.n, 3)} mol`],
    ['nombre', Scale, 'Nombre d’entités', 'atomes, molécules ou ensembles d’ions', M.scientifique((m.poste === 'gaz' ? m.n : r.n) * M.AVOGADRO)],
    ['volume', Wind, 'Volume molaire du gaz', `à ${fr(m.T, 0)} °C`, `${fr(r.Vm, 1)} L/mol`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'riz' && <Saisie champs={[['v', 'Nombre de grains dans le sac de 1 kg']]} bouton="Vérifier" geste="sac" onValide={({ v }) => a.sac(v)} />}
      {m.poste === 'balance' && (
        <>
          <Puces attribut="corps" options={M.CORPS.map((c) => [c.id, `${c.nom} ${M.ecrire(c.f)}`])} valeur={m.corps} onChange={a.corps} />
          <Curseur id="masse" nom="Masse posée" valeur={m.m} min={0} max={M.M_MAX} pas={0.5} texte={`${fr(m.m, 1)} g`} onChange={a.masse} />
          <Saisie key={`M${m.corps}`} champs={[['v', `Masse molaire de ${M.ecrire(M.corpsDe(m.corps).f)}, en g/mol`]]} bouton="Vérifier" geste="molaire" onValide={({ v }) => a.molaire(v)} />
          <Saisie key={`n${m.corps}`} champs={[['v', 'Quantité de matière posée, en mol']]} bouton="Vérifier" geste="quantite" onValide={({ v }) => a.quantite(v)} />
        </>
      )}
      {m.poste === 'gaz' && (
        <>
          <Puces attribut="gaz" options={M.GAZ.map((g) => [g.id, `${g.nom} ${M.ecrire(g.f)}`])} valeur={m.gaz} onChange={a.gaz} />
          <Curseur id="n" nom="Quantité de matière" valeur={m.n} min={0} max={M.N_GAZ_MAX} pas={0.05} texte={`${fr(m.n, 2)} mol`} onChange={a.nGaz} />
          <Curseur id="T" nom="Température" valeur={m.T} min={M.T_GAZ.min} max={M.T_GAZ.max} pas={5} texte={`${fr(m.T, 0)} °C`} onChange={a.temperature} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ riz: 'grains-riz', balance: 'balance-mole', gaz: 'cylindre-gaz' })[m.poste],
  schemaTitre: 'Passer de l’un à l’autre',
  schema: () => (
    <>
      <svg viewBox="0 0 250 112" className="gf-schema" role="img" aria-label="Relations entre masse, quantité de matière, nombre d’entités et volume d’un gaz">
        {[['masse m (g)', 45, 22, '#c98a12'], ['volume V (L)', 45, 90, '#2f8f5b'], ['nombre N', 210, 56, '#8e5bd6']].map(([t, x, y, c]) => (
          <g key={t}>
            <rect x={x - 38} y={y - 13} width="76" height="26" rx="7" fill="#fff" stroke={c} strokeWidth="2" />
            <text x={x} y={y + 4} fontSize="10.5" fontWeight="800" textAnchor="middle">{t}</text>
          </g>
        ))}
        <circle cx="128" cy="56" r="21" fill="#1553c1" />
        <text x="128" y="54" fontSize="13" fontWeight="800" textAnchor="middle" fill="#fff">n</text>
        <text x="128" y="66" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#fff">mol</text>
        <path d="M84 28L109 46M84 84L109 66M149 56H171" stroke="#16203a" strokeWidth="2" fill="none" />
        <text x="101" y="30" fontSize="10" fontWeight="800">÷ M</text>
        <text x="101" y="88" fontSize="10" fontWeight="800">÷ Vm</text>
        <text x="160" y="49" fontSize="8" fontWeight="800" textAnchor="middle">× 6,02·10²³</text>
      </svg>
      <p className="gd-note">n = m ÷ M pour tous les corps. Pour un gaz : n = V ÷ Vm, avec Vm = 22,4 L/mol à 0 °C et environ 24 L/mol à 20 °C.</p>
      <p className="gd-note">Densité d’un gaz par rapport à l’air : d = M ÷ 29.</p>
    </>
  ),
  libre: 'Mode libre : pèse une mole de chaque corps, compare les tas, remplis le ballon avec chaque gaz.',
});
