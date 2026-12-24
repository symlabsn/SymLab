'use client';
// Kit « Préparer, diluer, saturer » (PC 3e, C1).
import dynamic from 'next/dynamic';
import { Beaker, Droplet, Droplets, FlaskConical, Minus, Percent, Pipette, Plus, RotateCcw, RotateCw, Scale, Shovel, TestTube, Weight } from 'lucide-react';
import { moteurSolutions } from '@/lab-engine/models/solutions/moteur';
import * as M from '@/lab-engine/models/solutions/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../solutions/Vue2D';
import { Choix, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../solutions/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['dissoudre', 'Dissoudre'], ['diluer', 'Diluer'], ['saturer', 'Saturer']];
const SOLUTES = Object.entries(M.SOLUTES).map(([k, v]) => [k, `${v.nom.split(' (')[0]}, ${v.formule}`]);
const mL = (l) => l.map((v) => [String(v), `${v} mL`]);

function gestes(o) {
  /** Un geste, l'objet qu'il concerne, et le message du modèle après le geste. */
  const faire = (f, quoi, ton) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return;
    o.faire(() => apres);
    o.voir(quoi);
    const r = o.r();
    const depasse = (apres.poste === 'dissoudre' && r.fiole.etat === 'dessus') || (apres.poste === 'diluer' && r.dilution.etat === 'dessus');
    // La frise suit chaque geste ; un message ne s’affiche que pour une erreur ou un résultat.
    if (depasse) o.dire(r.message, 'attention');
    else if (ton) o.dire(r.message, ton(r, apres));
  };
  const pret = (r, m) => ((m.poste === 'dissoudre' && r.fiole.pret) || (m.poste === 'diluer' && r.dilution.pret) || (m.poste === 'saturer' && r.saturation.sature) ? 'succes' : 'info');
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    regler: (p, quoi) => faire((m) => M.regler(m, p), quoi),
    soluteChoisi(solute) {
      if (o.m().solute !== solute) faire((m) => M.regler(m, { solute }), 'flacons-solutes');
      else o.voir('flacons-solutes');
    },
    recommencer: () => faire(M.recommencer, o.m().poste === 'saturer' ? 'becher-agitateur' : 'fiole-jaugee'),
    tare: () => faire(M.tarer, 'balance-solutions'),
    peser(dm) {
      if (o.m().poste !== 'dissoudre') return;
      if (o.m().coupelle >= 20 && dm > 0) return o.dire('La coupelle est pleine : 20 g au plus.', 'attention');
      faire((m) => M.peser(m, dm), 'spatule-coupelle');
    },
    verser: () => faire(M.verser, 'entonnoir-solutions'),
    eau: (v) => faire((m) => M.eau(m, v), 'pissette-eau'),
    troisQuarts: () => faire(M.troisQuarts, 'pissette-eau'),
    agiter: () => faire(M.agiter, o.m().poste === 'saturer' ? 'becher-agitateur' : 'fiole-jaugee', pret),
    prelever: () => faire(M.prelever, 'pipette-jaugee'),
    vider: () => faire(M.vider, 'pipette-jaugee'),
    ajouter: (dm) => faire((m) => M.ajouter(m, dm), 'spatule-coupelle'),
  };
}

export default fabriquerKit({
  moteur: moteurSolutions,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    const eau = (v, V) => [
      ['trois-quarts', 'Eau aux trois quarts', Droplets, a.troisQuarts, false, v >= V * 0.75],
      ['eau5', 'Eau : + 5 mL', Droplet, () => a.eau(5), false, v >= V],
      ['goutte', 'Goutte à goutte : + 0,5 mL', Droplet, () => a.eau(0.5), false, v >= V * 1.04],
    ];
    const fin = [['agiter', m.poste === 'saturer' ? 'Agiter' : 'Boucher et agiter', RotateCw, a.agiter], ['recommencer', 'Rincer et recommencer', RotateCcw, a.recommencer]];
    if (m.poste === 'dissoudre')
      return [
        ['tare', 'Tare', Scale, a.tare, m.tare],
        ['spatule', 'Une spatule : + 1 g', Shovel, () => a.peser(1)],
        ['demi', 'Une demi-spatule : + 0,5 g', Shovel, () => a.peser(0.5)],
        ['pincee', 'Une pincée : + 0,1 g', Plus, () => a.peser(0.1)],
        ['retirer', 'Retirer 0,1 g', Minus, () => a.peser(-0.1), false, !m.coupelle],
        ['verser', 'Verser dans la fiole', FlaskConical, a.verser, false, !m.coupelle],
        '|', ...eau(m.eau, m.fiole), '|', ...fin,
      ];
    if (m.poste === 'diluer')
      return [m.pleine ? ['vider', 'Vider la pipette dans la fiole', FlaskConical, a.vider, true] : ['prelever', `Prélever ${m.pipette} mL`, Pipette, a.prelever], '|', ...eau(m.niveau, m.fille), '|', ...fin];
    return [['g20', 'Ajouter 20 g', Weight, () => a.ajouter(20)], ['g5', 'Ajouter 5 g', Shovel, () => a.ajouter(5)], ['g1', 'Ajouter 1 g', Plus, () => a.ajouter(1)], '|', ...fin];
  },
  frise: ({ m, r }) => [{ dissoudre: 'Peser, dissoudre, compléter au trait', diluer: 'Prélever, puis compléter avec de l’eau', saturer: 'Combien l’eau peut-elle en dissoudre ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'dissoudre') {
      const f = r.fiole;
      return [
        ['balance', Scale, 'Balance', m.tare ? 'tare faite' : 'coupelle comprise', `${fr(f.affichee, 1)} g`],
        ['soluté', FlaskConical, 'Soluté versé', `n = ${fr(f.n, 4)} mol dissoute`, `${fr(m.verse, 1)} g`],
        ['volume', Droplets, 'Volume', { vide: 'fiole vide', sous: 'sous le trait', juste: 'au trait', dessus: 'trait dépassé' }[f.etat], `${fr(m.eau, 1)} mL`],
        ['cm', Beaker, 'Cm = m ÷ V', 'concentration massique', m.dissous ? `${fr(f.Cm, 1)} g/L` : '?'],
        ['c', TestTube, 'C = n ÷ V', 'concentration molaire', m.dissous ? `${fr(f.C, 3)} mol/L` : '?'],
      ];
    }
    if (m.poste === 'diluer') {
      const d = r.dilution;
      return [
        ['mere', Beaker, 'Solution mère', 'sulfate de cuivre', `${fr(M.MERE, 1)} mol/L`],
        ['preleve', Pipette, 'Volume prélevé', `n = ${fr(d.n * 1000, 2)} mmol`, `${fr(m.preleve)} mL`],
        ['volume', Droplets, 'Volume final', { vide: 'fiole vide', sous: 'sous le trait', juste: 'au trait', dessus: 'trait dépassé' }[d.etat], `${fr(m.niveau, 1)} mL`],
        ['facteur', Percent, 'Facteur de dilution', 'V final ÷ V prélevé', d.facteur ? fr(d.facteur, 1) : '?'],
        ['c', TestTube, 'Solution fille', 'C = n ÷ V', d.C ? `${fr(d.C, 4)} mol/L` : '?'],
      ];
    }
    const s = r.saturation;
    return [
      ['ajout', Weight, 'Masse ajoutée', `dans ${m.becher} mL d’eau`, `${fr(m.ajout)} g`],
      ['dissous', Droplets, 'Masse dissoute', m.remue ? 'après agitation' : 'agite d’abord', m.remue ? `${fr(s.dissous, 1)} g` : '?'],
      ['depot', FlaskConical, 'Dépôt', s.sature ? 'solution saturée' : 'non dissous', m.remue ? `${fr(s.depot, 1)} g` : '?'],
      ['cm', Beaker, 'Dissous par litre d’eau', 'à 20 °C', m.remue ? `${fr(s.Cm)} g/L` : '?'],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste !== 'diluer' && <Choix id="solute" nom="Soluté" valeur={m.solute} options={SOLUTES} onChange={a.soluteChoisi} />}
      {m.poste === 'dissoudre' && <Choix id="fiole" nom="Fiole jaugée" valeur={String(m.fiole)} options={mL(M.FIOLES)} onChange={(v) => a.regler({ fiole: Number(v) }, 'fiole-jaugee')} />}
      {m.poste === 'diluer' && (
        <>
          <Choix id="pipette" nom="Pipette jaugée" valeur={String(m.pipette)} options={mL(M.PIPETTES)} onChange={(v) => a.regler({ pipette: Number(v) }, 'pipette-jaugee')} />
          <Choix id="fille" nom="Fiole jaugée" valeur={String(m.fille)} options={mL(M.FIOLES)} onChange={(v) => a.regler({ fille: Number(v) }, 'fiole-jaugee')} />
        </>
      )}
      {m.poste === 'saturer' && <Choix id="becher" nom="Volume d’eau" valeur={String(m.becher)} options={mL(M.BECHERS)} onChange={(v) => a.regler({ becher: Number(v) }, 'becher-agitateur')} />}
    </>
  ),
  objet: (m) => ({ dissoudre: 'fiole-jaugee', diluer: 'pipette-jaugee', saturer: 'becher-agitateur' })[m.poste],
  schemaTitre: 'Concentration',
  schema: () => (
    <>
      <svg viewBox="0 0 220 104" className="gf-schema" role="img" aria-label="Deux récipients de même volume : celui qui contient plus de grains de soluté est le plus concentré">
        {[[12, 5, '#cfe6f5'], [124, 15, '#6ea9e6']].map(([x, n, c], k) => (
          <g key={x}>
            <rect x={x + 2} y="28" width="80" height="54" fill={c} />
            <path d={`M${x} 14V84H${x + 84}V14`} fill="none" stroke="#5b7ea6" strokeWidth="3" />
            {Array.from({ length: n }, (_, i) => (
              <circle key={i} cx={x + 12 + ((i * 29) % 64)} cy={36 + ((i * 17) % 40)} r="3.4" fill="#0f4fc0" />
            ))}
            <text x={x + 42} y="99" fontSize="11" fontWeight="700" textAnchor="middle" fill="#16203a">{k ? 'plus concentrée' : 'moins concentrée'}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Cm = m ÷ V (g/L), C = n ÷ V (mol/L) et Cm = C × M. V est le volume de la solution, en litres.</p>
    </>
  ),
  libre: 'Mode libre : prépare la solution la plus claire que tu peux encore distinguer de l’eau.',
});
