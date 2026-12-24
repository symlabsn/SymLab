'use client';
// Kit « Jaune, vert, bleu » : acides et bases (PC 3e, C2).
import dynamic from 'next/dynamic';
import { Clock, Droplet, Droplets, FlaskConical, Gauge, Mountain, Pipette, RotateCcw, Ruler, Tag, TestTube, Thermometer, Wind } from 'lucide-react';
import { moteurAcides } from '@/lab-engine/models/acides/moteur';
import * as M from '@/lab-engine/models/acides/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../acides/Vue2D';
import { ORDRE } from '../acides/noms';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../acides/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['classer', 'Reconnaître'], ['doser', 'Doser'], ['calcaire', 'Acide et calcaire']];
const mol = (c) => `${fr(c, 2)} mol/L`;

function gestes(o) {
  const faire = (f, quoi, ton) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    if (ton) o.dire(o.r().message, ton);
  };
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    regler: (p, quoi) => faire((m) => M.regler(m, p), quoi),
    solution: (id) => faire((m) => M.choisir(m, id), 'solutions-maison'),
    tester(t) {
      faire((m) => M.tester(m, t), { bbt: 'bbt-gouttes', papier: 'papier-ph-3e', phmetre: 'phmetre-3e' }[t]);
      if (o.r().essai.teinte === 'masquee' && t === 'bbt') o.dire(o.r().message, 'attention');
    },
    classer(n) {
      if (!o.r().essai.faits.length) return o.dire('Fais d’abord un test : on ne classe pas une solution à l’œil.', 'attention');
      faire((m) => M.classer(m, n), 'solutions-maison');
      if (o.r().bilan.classees === 9) o.dire(o.r().message, o.r().bilan.justes === 9 ? 'succes' : 'attention');
    },
    couler(dv) {
      if (o.m().poste !== 'doser') return;
      if (o.m().v >= M.BURETTE.V) return o.dire('La burette est vide.', 'attention');
      const avant = o.r().dosage.etat;
      faire((m) => M.couler(m, dv), 'burette-dosage');
      const etat = o.r().dosage.etat;
      if (etat !== avant) o.dire(o.r().message, etat === 'equivalence' ? 'succes' : 'attention');
    },
    plonger: () => faire(M.plonger, 'pierre-calcaire'),
    attendre(dt) {
      const avant = o.r().attaque;
      faire((m) => M.attendre(m, dt), 'tube-chaux');
      const a = o.r().attaque;
      if (a.trouble > 0.4 && avant.trouble <= 0.4) o.dire('L’eau de chaux se trouble : le gaz est du dioxyde de carbone.', 'succes');
      else if (a.fini && !avant.fini) o.dire(o.r().message, 'info');
    },
    recommencer: () => faire(M.recommencer, { classer: 'solutions-maison', doser: 'becher-dosage', calcaire: 'pierre-calcaire' }[o.m().poste]),
  };
}

export default fabriquerKit({
  moteur: moteurAcides,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    if (m.poste === 'classer') {
      const f = r.essai.faits;
      return [
        ['bbt', 'Une goutte de BBT', Droplet, () => a.tester('bbt'), f.includes('bbt')],
        ['papier', 'Papier pH', Ruler, () => a.tester('papier'), f.includes('papier')],
        ['phmetre', 'pH-mètre', Gauge, () => a.tester('phmetre'), f.includes('phmetre')],
        '|',
        ['acide', 'Classer : acide', Tag, () => a.classer('acide'), r.essai.classe === 'acide'],
        ['neutre', 'Classer : neutre', Tag, () => a.classer('neutre'), r.essai.classe === 'neutre'],
        ['basique', 'Classer : basique', Tag, () => a.classer('basique'), r.essai.classe === 'basique'],
        '|',
        ['recommencer', 'Nettoyer et recommencer', RotateCcw, a.recommencer],
      ];
    }
    if (m.poste === 'doser')
      return [
        ['v5', 'Verser 5 mL', Droplets, () => a.couler(5)],
        ['v1', 'Verser 1 mL', Droplets, () => a.couler(1)],
        ['goutte', 'Deux gouttes : 0,1 mL', Droplet, () => a.couler(0.1)],
        '|',
        ['recommencer', 'Remplir et recommencer', RotateCcw, a.recommencer],
      ];
    return [
      ['plonger', 'Plonger le calcaire et boucher', Mountain, a.plonger, m.plonge, m.plonge],
      ['t1', 'Attendre 1 min', Clock, () => a.attendre(1), false, !m.plonge],
      ['t5', 'Attendre 5 min', Clock, () => a.attendre(5), false, !m.plonge],
      '|',
      ['recommencer', 'Vider et recommencer', RotateCcw, a.recommencer],
    ];
  },
  frise: ({ m, r }) => [{ classer: 'Acide, neutre ou basique ?', doser: 'Quel volume pour arriver au vert ?', calcaire: 'Que fait un acide sur une pierre calcaire ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'classer') {
      const e = r.essai;
      return [
        ['bbt', Droplet, 'BBT', M.SOLUTIONS[m.solution].nom, e.teinte === 'masquee' ? 'illisible' : (e.teinte ?? '?')],
        ['papier', Ruler, 'Papier pH', 'à une unité près', e.papier ? `pH ${e.papier}` : '?'],
        ['phmetre', Gauge, 'pH-mètre', 'à 0,1 près', e.phmetre !== null ? `pH ${fr(e.phmetre, 1)}` : '?'],
        ['bilan', Tag, 'Solutions classées', `${r.bilan.testees} testées`, `${r.bilan.classees} sur 9`],
      ];
    }
    if (m.poste === 'doser') {
      const d = r.dosage;
      return [
        ['v', Pipette, 'Volume versé', `burette à ${mol(M.BURETTE.C)}`, `${fr(m.v, 1)} mL`],
        ['ph', Gauge, 'pH du bécher', { jaune: 'BBT jaune', vert: 'BBT vert', bleu: 'BBT bleu' }[d.teinte], fr(d.pH, 1)],
        ['h', FlaskConical, 'H⁺ en excès', 'dans tout le bécher', m.inconnue ? '?' : `${fr(d.H, 2)} mmol`],
        ['oh', FlaskConical, 'OH⁻ en excès', 'dans tout le bécher', `${fr(d.OH, 2)} mmol`],
        ['t', Thermometer, 'Température', 'la réaction chauffe un peu', `${fr(d.T, 1)} °C`],
      ];
    }
    const a = r.attaque;
    return [
      ['duree', Clock, 'Durée', a.fini ? 'réaction terminée' : 'réaction en cours', `${m.t} min`],
      ['dissous', Mountain, 'Calcaire dissous', 'bloc de 10 g', `${fr(a.dissous, 2)} g`],
      ['co2', Wind, 'Dioxyde de carbone', '24 L par mole', `${fr(a.co2, 2)} L`],
      ['acide', TestTube, 'Acide restant', 'part des ions H⁺', `${fr(a.acideReste * 100)} %`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'classer' && <Choix id="solution" nom="Solution testée" valeur={m.solution} options={ORDRE.map((id) => [id, M.SOLUTIONS[id].nom])} onChange={a.solution} />}
      {m.poste === 'doser' && !m.inconnue && (
        <>
          <Choix id="becher" nom="Dans le bécher" valeur={m.becher} options={[['acide', 'Acide chlorhydrique'], ['base', 'Soude (hydroxyde de sodium)']]} onChange={(becher) => a.regler({ becher }, 'becher-dosage')} />
          <Choix id="C" nom="Concentration dans le bécher" valeur={String(m.C)} options={M.CONCENTRATIONS.map((c) => [String(c), mol(c)])} onChange={(v) => a.regler({ C: Number(v) }, 'becher-dosage')} />
          <Choix id="V" nom="Volume dans le bécher" valeur={String(m.V)} options={M.VOLUMES.map((v) => [String(v), `${v} mL`])} onChange={(v) => a.regler({ V: Number(v) }, 'becher-dosage')} />
        </>
      )}
      {m.poste === 'doser' && m.inconnue && <Curseur id="reponse" nom="Ma réponse : concentration de l’acide" valeur={m.reponse} texte={mol(m.reponse)} min={0.01} max={0.12} pas={0.01} onChange={(reponse) => a.regler({ reponse }, 'becher-dosage')} />}
      {m.poste === 'calcaire' && (
        <>
          <Choix id="acide" nom="Liquide" valeur={m.acide} options={Object.entries(M.ACIDES).map(([k, v]) => [k, v.nom])} onChange={(acide) => a.regler({ acide }, 'pierre-calcaire')} />
          {m.acide === 'chlorhydrique' && <Choix id="Ca" nom="Concentration de l’acide" valeur={String(m.Ca)} options={M.C_HCL.map((c) => [String(c), mol(c)])} onChange={(v) => a.regler({ Ca: Number(v) }, 'pierre-calcaire')} />}
          <Choix id="Va" nom="Volume d’acide" valeur={String(m.Va)} options={M.V_ACIDE.map((v) => [String(v), `${v} mL`])} onChange={(v) => a.regler({ Va: Number(v) }, 'pierre-calcaire')} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ classer: 'solutions-maison', doser: 'burette-dosage', calcaire: 'pierre-calcaire' })[m.poste],
  schemaTitre: 'Échelle de pH',
  schema: () => (
    <>
      <svg viewBox="0 0 220 92" className="gf-schema" role="img" aria-label="Échelle de pH de 1 à 14 : acide au-dessous de 7, neutre à 7, basique au-dessus">
        {M.PAPIER.map((c, i) => (
          <g key={c}>
            <rect x={5 + i * 15} y="24" width="15" height="24" fill={c} />
            <text x={12.5 + i * 15} y="62" fontSize="10" fontWeight="700" textAnchor="middle" fill="#16203a">{i + 1}</text>
          </g>
        ))}
        <rect x="95" y="21" width="15" height="30" fill="none" stroke="#16203a" strokeWidth="2" />
        <text x="45" y="15" fontSize="12" fontWeight="700" textAnchor="middle" fill="#c2410c">acide</text>
        <text x="103" y="15" fontSize="12" fontWeight="700" textAnchor="middle" fill="#2f7d32">neutre</text>
        <text x="168" y="15" fontSize="12" fontWeight="700" textAnchor="middle" fill="#1b55c8">basique</text>
        <text x="110" y="84" fontSize="11" fontWeight="700" textAnchor="middle" fill="#16203a">BBT : jaune, vert, bleu</text>
      </svg>
      <p className="gd-note">Plus le pH est petit, plus la solution est acide. Neutralisation : H⁺ + OH⁻ → H₂O.</p>
    </>
  ),
  libre: 'Mode libre : verse l’acide dans la soude et compare la courbe avec celle du dosage inverse.',
});
