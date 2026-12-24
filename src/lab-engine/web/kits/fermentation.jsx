'use client';
// Kit « Au travail, les levures ! » : flacon avec ou sans air, pâtes à pain, lait et ferments, comptage (SVT 3e, L5).
import dynamic from 'next/dynamic';
import { Beaker, Check, Clock, Droplets, Flame, FlaskConical, Milk, Microscope, Pause, Play, RotateCcw, TestTube, Thermometer, Undo2, Wind, Zap } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/fermentation/modele';
import { direHeure, moteurFermentation } from '@/lab-engine/models/fermentation/moteur';
import { useTic } from '../paillasse/horloge';
import Vue2D from '../fermentation/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../fermentation/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['flacon', 'Le flacon de levures'], ['pate', 'La pâte à pain'], ['lait', 'Du lait au yaourt'], ['comptage', 'Compter les levures']];

function gestes(o) {
  const faire = (f, quoi) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    return !apres.refus;
  };
  const objet = () => ({ flacon: 'flacon-levures', pate: 'bains-pate', lait: 'pots-lait', comptage: 'cellule-comptage' })[o.m().poste];
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    levures: (v) => faire((m) => M.preparer(m, { levures: v }), 'flacon-levures'),
    glucose: (v) => faire((m) => M.preparer(m, { glucose: v === 'oui' }), 'flacon-levures'),
    air: (v) => faire((m) => M.preparer(m, { air: v === 'oui' }), 'pompe-bulles'),
    chauffer: (T) => faire((m) => M.preparer(m, { T }), 'flacon-levures'),
    lancer: () => faire(M.lancer, objet()),
    placer: (t) => faire((m) => M.placer(m, t), objet()),
    remettre: () => faire(M.remettre, objet()),
    tester: (q) => faire((m) => M.tester(m, q), 'bandelettes-levures'),
    cuire: () => faire(M.cuire, 'planche-pains'),
    semer: () => faire(M.semer, 'pots-lait'),
    chaufferLait: (T) => faire((m) => M.chaufferLait(m, T), 'pots-lait'),
    pencher: () => faire(M.pencher, 'pots-lait'),
    marquer: (c, i) => faire((m) => M.marquer(m, c, i), 'cellule-comptage'),
    proposer: (c, x) => faire((m) => M.proposer(m, c, x), 'cellule-comptage'),
    valider: () => faire(M.valider, 'cellule-comptage'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
const signe = (t) => (t ? (t.plus ? 'positif' : 'négatif') : 'à faire');
export default fabriquerKit({
  moteur: moteurFermentation,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    const horloge = [['lancer', m.marche ? 'Pause' : 'Lancer l’horloge', m.marche ? Pause : Play, a.lancer, m.marche], ['remettre', 'Remettre à zéro', RotateCcw, a.remettre], '|'];
    if (m.poste === 'flacon') return [...horloge, ['test-glucose', 'Tester le glucose', TestTube, () => a.tester('glucose'), !!m.tests.glucose], ['test-alcool', 'Tester l’alcool', FlaskConical, () => a.tester('alcool'), !!m.tests.alcool]];
    if (m.poste === 'pate') return [...horloge, ['cuire', 'Mettre au four', Flame, a.cuire, m.cuit]];
    if (m.poste === 'lait') return [['semer', 'Ajouter les ferments', Milk, a.semer, m.seme], ...horloge, ['pencher', m.penche ? 'Redresser les pots' : 'Pencher les pots', Undo2, a.pencher, m.penche]];
    return [...horloge, ['valider', 'Valider le comptage', Check, a.valider, m.valide]];
  },
  frise: ({ m, r }) => [{ flacon: 'Que deviennent les levures et le glucose ?', pate: 'À quelle température la pâte lève-t-elle ?', lait: 'Qui transforme le lait en yaourt ?', comptage: 'Où les levures se multiplient-elles le plus ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'flacon')
      return [
        ['gaz', Wind, 'Gaz carbonique', r.f.trouble > 0.5 ? 'eau de chaux trouble' : 'eau de chaux limpide', `${fr(r.f.co2, 2)} L`],
        ['glucose', TestTube, 'Test du glucose', m.tests.glucose ? `fait à ${direHeure(m.tests.glucose.t)}` : 'bandelette bleue', signe(m.tests.glucose)],
        ['alcool', FlaskConical, 'Test de l’alcool', m.tests.alcool ? `fait à ${direHeure(m.tests.alcool.t)}` : 'bandelette jaune', signe(m.tests.alcool)],
        ['temps', Clock, 'Temps écoulé', `${m.T} °C, ${m.air ? 'avec' : 'sans'} air`, direHeure(m.tf)],
      ];
    if (m.poste === 'pate')
      return [
        ['temps', Clock, 'Temps de repos', m.cuit ? 'puis cuisson' : 'dans les bains', direHeure(m.tp / 60)],
        ...[1, 2, 4].map((i) => [`p${i}`, Thermometer, `Pâte à ${r.pates[i].T} °C`, `× ${fr(r.pates[i].v / M.PATE_0, 1)}`, `${fr(r.pates[i].v, 0)} mL`]),
      ];
    if (m.poste === 'lait')
      return [
        ['temps', Clock, 'Temps écoulé', `étuve à ${m.Tl} °C`, direHeure(m.tl)],
        ['pha', Droplets, 'pH du pot A', m.seme ? 'avec ferments' : 'sans ferments', fr(r.potA.pH, 1)],
        ['phb', Droplets, 'pH du pot B', 'témoin', fr(r.potB.pH, 1)],
        ['acide', Beaker, 'Acide lactique, pot A', `sucre du lait : ${fr(r.potA.lactose, 0)} g/L`, `${fr(r.potA.acide, 1)} g/L`],
      ];
    const n = (c) => (r[c].juste ? `${2 * r[c].n} M/mL` : `${m.propose[c]} comptées`);
    return [
      ['temps', Clock, 'Temps écoulé', '35 °C', direHeure(m.tc)],
      ['air', Microscope, 'Avec air', r.air.juste ? 'M : million' : 'une vaut 2 millions/mL', n('air')],
      ['sans', Microscope, 'Sans air', r.sansAir.juste ? 'M : million' : 'une vaut 2 millions/mL', n('sansAir')],
      ['energie', Zap, 'Énergie libérée', 'avec air / sans air', `${fr(r.eAir, 1)} / ${fr(r.eSansAir, 1)} kJ`],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'flacon' && (
        <>
          <Choix id="levures" nom="Levures" valeur={m.levures} options={Object.entries(M.LEVURES).map(([k, l]) => [k, l.nom])} onChange={a.levures} />
          <Choix id="glucose" nom="Glucose" valeur={m.glucose ? 'oui' : 'non'} options={[['oui', '2 g de glucose'], ['non', 'Pas de glucose']]} onChange={a.glucose} />
          <Choix id="air" nom="Air" valeur={m.air ? 'oui' : 'non'} options={[['non', 'Sans air'], ['oui', 'Avec air (pompe)']]} onChange={a.air} />
          <Curseur id="temperature" nom="Température" valeur={m.T} texte={`${m.T} °C`} min={0} max={60} pas={1} onChange={a.chauffer} />
        </>
      )}
      {m.poste === 'lait' && <Curseur id="etuve" nom="Température de l’étuve" valeur={m.Tl} texte={`${m.Tl} °C`} min={4} max={60} pas={1} onChange={a.chaufferLait} />}
      {m.poste !== 'pate' || !m.cuit ? <Curseur id="temps" nom="Temps" valeur={M.tempsDe(m)} texte={direHeure(m.poste === 'pate' ? m.tp / 60 : M.tempsDe(m))} min={0} max={M.FIN[m.poste]} pas={m.poste === 'pate' ? 5 : 0.25} onChange={a.placer} /> : null}
      {m.poste === 'comptage' && ['air', 'sansAir'].map((c) => <Curseur key={c} id={`compte-${c}`} nom={`Levures comptées, ${M.CULTURES[c].nom}`} valeur={m.propose[c]} texte={`${m.propose[c]}${r[c].juste ? ' ✓' : ''}`} min={0} max={90} pas={1} onChange={(x) => a.proposer(c, x)} />)}
    </>
  ),
  objet: (m) => ({ flacon: 'flacon-levures', pate: 'bains-pate', lait: 'pots-lait', comptage: 'cellule-comptage' })[m.poste],
  schemaTitre: 'Respiration ou fermentation',
  schema: () => (
    <>
      <svg viewBox="0 0 220 132" className="gf-schema" role="img" aria-label="Avec air : glucose plus dioxygène donnent eau, gaz carbonique et beaucoup d’énergie. Sans air : le glucose donne alcool, gaz carbonique et peu d’énergie.">
        {[['Avec air : respiration', 'glucose + dioxygène', 'eau + gaz carbonique', 150, '#1f9aa8', '16 kJ par gramme'], ['Sans air : fermentation', 'glucose', 'alcool + gaz carbonique', 12, '#b0558e', '1,2 kJ par gramme']].map(([t, x, y, l, c, e], i) => (
          <g key={t} transform={`translate(4 ${2 + i * 66})`}>
            <text x="0" y="10" fontSize="10" fontWeight="800" fill={c}>{t}</text>
            <text x="0" y="24" fontSize="9" fontWeight="700" fill="#16203a">{x}</text><text x="98" y="24" fontSize="9" fontWeight="700" fill="#16203a">→ {y}</text>
            <rect x="0" y="32" width={l} height="12" rx="3" fill={c} /><text x={l > 100 ? 6 : l + 6} y="41.5" fontSize="9" fontWeight="800" fill={l > 100 ? '#fff' : '#16203a'}>{e}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Longueur des barres : énergie libérée par 1 g de glucose.</p>
    </>
  ),
  libre: 'Mode libre : cherche la température la plus haute que supportent les levures, puis celle des ferments lactiques.',
});
