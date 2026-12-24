'use client';
// Kit « Cinq métaux à l'épreuve » : métaux usuels (PC 3e, C3).
import dynamic from 'next/dynamic';
import { CalendarDays, Clock, Droplets, Flame, FlaskConical, Gauge, Layers, Magnet, Paintbrush, RotateCcw, Scale, Sparkles, TestTube, Wind } from 'lucide-react';
import { moteurMetaux } from '@/lab-engine/models/metaux/moteur';
import * as M from '@/lab-engine/models/metaux/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../metaux/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../metaux/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['lames', 'À l’air'], ['chauffer', 'Dans la flamme'], ['tubes', 'Dans l’acide'], ['volume', 'Volume de gaz']];
const METAUX = M.IDS.map((id) => [id, M.METAUX[id].nom]);
const mol = (c) => `${fr(c, 1)} mol/L`;
const nomLame = (l) => (l === 'X' ? 'Lame X' : M.METAUX[l].nom);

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
    lame: (id) => faire((m) => M.choisir(m, id), { lames: 'lames-metaux', chauffer: null, tubes: 'tubes-metaux', volume: null }[o.m().poste]),
    essayer: (e) => faire((m) => M.essayer(m, e), { aimant: 'aimant-metaux', peser: 'balance-metaux', gratter: 'lames-metaux' }[e]),
    vieillir: () => (o.m().duree >= M.DUREES.length - 1 ? o.dire('Vingt ans : c’est la fin de l’expérience.', 'attention') : faire(M.vieillir, 'presentoir-air')),
    chauffer(dt) {
      if (o.r().oxydation.fini) return o.dire('Tout le métal est déjà oxydé.', 'attention');
      faire((m) => M.chauffer(m, dt), 'chalumeau-metaux');
      if (o.r().oxydation.fini) o.dire(o.r().message, 'succes');
    },
    verser: () => faire(M.verser, 'tubes-metaux'),
    attendre(dt) {
      const avant = o.r().flacon;
      faire((m) => M.attendre(m, dt), o.m().poste === 'tubes' ? 'tubes-metaux' : 'cuve-gaz');
      const f = o.r().flacon;
      if (o.m().poste === 'volume' && f.fini && !avant.fini) o.dire(o.r().message, f.h2 > M.EPROUVETTE ? 'attention' : 'succes');
    },
    enflammer() {
      if (!o.m().verse) return o.dire('Verse d’abord l’acide dans les tubes.', 'attention');
      faire(M.enflammer, 'allumette-metaux');
      o.dire(o.r().message, o.m().flamme[o.m().metal] ? 'succes' : 'info');
    },
    plonger: () => faire(M.plonger, 'cuve-gaz'),
    recommencer: () => faire(M.recommencer, { lames: 'lames-metaux', chauffer: 'balance-metaux', tubes: 'tubes-metaux', volume: 'cuve-gaz' }[o.m().poste]),
  };
}

export default fabriquerKit({
  moteur: moteurMetaux,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    const refaire = ['recommencer', 'Recommencer', RotateCcw, a.recommencer];
    if (m.poste === 'lames') {
      const f = r.lame.essais;
      return [
        ['vieillir', 'Laisser passer du temps', CalendarDays, a.vieillir],
        '|',
        ['aimant', 'Approcher l’aimant', Magnet, () => a.essayer('aimant'), f.includes('aimant')],
        ['peser', 'Peser la lame', Scale, () => a.essayer('peser'), f.includes('peser')],
        ['gratter', 'Gratter la surface', Paintbrush, () => a.essayer('gratter'), f.includes('gratter')],
        '|',
        refaire,
      ];
    }
    if (m.poste === 'chauffer')
      return [
        ['c1', 'Chauffer 1 min', Flame, () => a.chauffer(1)],
        ['c5', 'Chauffer 5 min', Flame, () => a.chauffer(5)],
        '|',
        ['gaz', 'Dioxygène pur', Wind, () => a.regler({ gaz: m.gaz === 'o2' ? 'air' : 'o2' }, 'dioxygene-metaux'), m.gaz === 'o2'],
        refaire,
      ];
    if (m.poste === 'tubes')
      return [
        ['verser', 'Verser l’acide dans les cinq tubes', Droplets, a.verser, m.verse, m.verse],
        ['t1', 'Attendre 1 min', Clock, () => a.attendre(1), false, !m.verse],
        ['t10', 'Attendre 10 min', Clock, () => a.attendre(10), false, !m.verse],
        '|',
        ['flamme', 'Présenter l’allumette', Flame, a.enflammer],
        refaire,
      ];
    return [
      ['plonger', 'Faire tomber le métal dans l’acide', TestTube, a.plonger, m.plonge, m.plonge],
      ['t1', 'Attendre 1 min', Clock, () => a.attendre(1), false, !m.plonge],
      ['t10', 'Attendre 10 min', Clock, () => a.attendre(10), false, !m.plonge],
      '|',
      refaire,
    ];
  },
  frise: ({ m, r }) => [{ lames: m.mystere ? 'Quel est le métal de la lame X ?' : 'Que devient un métal laissé dehors ?', chauffer: 'Que donne un métal chauffé dans le dioxygène ?', tubes: 'Quels métaux un acide dilué attaque-t-il ?', volume: 'Combien de gaz pour cette masse de métal ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'lames') {
      const l = r.lame;
      const v = M.vraie(m.lame);
      return [
        ['aspect', Sparkles, 'Aspect', nomLame(m.lame), m.lame === 'X' ? 'peinte' : l.aspect],
        ['couche', Layers, 'Couche formée', l.protege ? 'compacte : elle protège' : 'poreuse : elle ne protège pas', m.lame === 'X' ? '?' : l.couche],
        ['perte', Gauge, 'Épaisseur perdue', 'lame de 1000 µm', m.lame === 'X' ? '?' : `${fr(l.perte, l.perte < 10 ? 1 : 0)} µm`],
        ['aimant', Magnet, 'Aimant', 'essai', l.essais.includes('aimant') ? (M.METAUX[v].aimant ? 'attirée' : 'pas attirée') : '?'],
        ['masse', Scale, 'Masse', 'pour 20 cm³', l.essais.includes('peser') ? `${fr(M.masseLame(m.lame), 0)} g` : '?'],
      ];
    }
    if (m.poste === 'chauffer') {
      const o = r.oxydation;
      return [
        ['balance', Scale, 'Balance', 'métal et oxyde', `${fr(o.total, 2)} g`],
        ['o2', Wind, 'Dioxygène fixé', m.gaz === 'air' ? 'pris dans l’air' : 'pris à la bouteille', `${fr(o.mO2, 2)} g`],
        ['oxyde', Layers, 'Oxyde formé', M.OXYDES[m.metal].formule, `${fr(o.oxyde, 2)} g`],
        ['reste', Flame, 'Métal restant', `${fr(m.tC, 1)} min de chauffage`, `${fr(o.reste, 2)} g`],
      ];
    }
    const f = m.poste === 'tubes' ? r.tube : r.flacon;
    const commun = [
      ['duree', Clock, 'Durée', f.fini ? 'réaction terminée' : 'dans l’acide', `${m.poste === 'tubes' ? m.tT : m.tV} min`],
      ['h2', Wind, 'Gaz dégagé', '24 L par mole', `${fr(f.h2, m.poste === 'tubes' ? 1 : 0)} mL`],
      ['reste', Layers, 'Métal restant', M.METAUX[m.metal].nom, `${fr(f.reste, m.poste === 'tubes' ? 3 : 2)} g`],
    ];
    if (m.poste === 'tubes') return [...commun, ['flamme', Flame, 'Essai à la flamme', M.METAUX[m.metal].nom, m.flamme[m.metal] === undefined ? '?' : m.flamme[m.metal] ? '« pop »' : 'rien']];
    return [...commun, ['nm', Scale, 'Métal au départ', `${fr(m.mV, 2)} ÷ ${fr(M.METAUX[m.metal].M, 1)}`, `${fr(f.nM * 1000, 1)} mmol`], ['nh', FlaskConical, 'Ions H⁺ au départ', `${fr(m.C, 1)} × ${m.V}`, `${fr(f.nH * 1000, 0)} mmol`]];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      <Choix id="metal" nom="Métal" valeur={m.poste === 'lames' ? m.lame : m.metal} options={m.mystere && m.poste === 'lames' ? [...METAUX, ['X', 'Lame X']] : METAUX} onChange={a.lame} />
      {m.poste === 'lames' && (
        <>
          <Choix id="climat" nom="Lieu d’exposition" valeur={m.climat} options={Object.entries(M.CLIMATS)} onChange={(climat) => a.regler({ climat }, 'presentoir-air')} />
          <Choix id="duree" nom="Durée à l’air libre" valeur={String(m.duree)} options={M.DUREES.map(([, t], i) => [String(i), t])} onChange={(v) => a.regler({ duree: Number(v) }, 'presentoir-air')} />
          {m.mystere && <Choix id="reponse" nom="Ma réponse : la lame X est en…" valeur={m.reponse} options={[['', '…'], ...METAUX]} onChange={(reponse) => a.regler({ reponse }, 'lames-metaux')} />}
        </>
      )}
      {m.poste === 'chauffer' && (
        <>
          <Curseur id="mC" nom="Masse de métal" valeur={m.mC} texte={`${fr(m.mC, 1)} g`} min={0.5} max={6} pas={0.1} onChange={(mC) => a.regler({ mC }, 'balance-metaux')} />
          <Choix id="gaz" nom="Gaz autour du métal" valeur={m.gaz} options={[['air', 'Air'], ['o2', 'Dioxygène pur']]} onChange={(gaz) => a.regler({ gaz }, 'dioxygene-metaux')} />
        </>
      )}
      {m.poste === 'tubes' && <Choix id="acide" nom="Liquide" valeur={m.acide} options={Object.entries(M.ACIDES).map(([k, v]) => [k, v.nom])} onChange={(acide) => a.regler({ acide }, 'tubes-metaux')} />}
      {m.poste === 'volume' && (
        <>
          <Curseur id="mV" nom="Masse de métal" valeur={m.mV} texte={`${fr(m.mV, 2)} g`} min={0.05} max={1} pas={0.01} onChange={(mV) => a.regler({ mV }, 'cuve-gaz')} />
          <Choix id="C" nom="Concentration de l’acide" valeur={String(m.C)} options={M.C_ACIDE.map((c) => [String(c), mol(c)])} onChange={(v) => a.regler({ C: Number(v) }, 'cuve-gaz')} />
          <Choix id="V" nom="Volume d’acide" valeur={String(m.V)} options={M.V_ACIDE.map((v) => [String(v), `${v} mL`])} onChange={(v) => a.regler({ V: Number(v) }, 'cuve-gaz')} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ lames: 'lames-metaux', chauffer: 'chalumeau-metaux', tubes: 'tubes-metaux', volume: 'cuve-gaz' })[m.poste],
  schemaTitre: 'Air, flamme, acide',
  schema: () => (
    <>
      <svg viewBox="0 0 220 112" className="gf-schema" role="img" aria-label="Tableau : l’aluminium, le zinc et le fer sont attaqués par les acides dilués, le plomb et le cuivre ne le sont pas">
        {['', 'à chaud', 'acide dilué'].map((t, i) => <text key={t} x={[0, 98, 176][i]} y="12" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#46546b">{t}</text>)}
        {M.IDS.map((id, i) => (
          <g key={id}>
            <rect x="2" y={17 + i * 19} width="216" height="17" rx="3" fill={i % 2 ? '#f3f5f8' : '#e9eef5'} />
            <circle cx="13" cy={25.5 + i * 19} r="6" fill={M.METAUX[id].couleur} stroke="#4a5a70" strokeWidth="0.8" />
            <text x="24" y={29.5 + i * 19} fontSize="11" fontWeight="700" fill="#16203a">{M.METAUX[id].symbole}</text>
            <text x="98" y={29.5 + i * 19} fontSize="11" fontWeight="700" textAnchor="middle" fill="#7a1f14">{M.OXYDES[id].formule}</text>
            <text x="176" y={29.5 + i * 19} fontSize="11" fontWeight="700" textAnchor="middle" fill={M.EQUATIONS[id] ? '#15633a' : '#8a96ab'}>{M.EQUATIONS[id] ? `H₂ et ${M.METAUX[id].ion}` : 'aucune action'}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Métal + dioxygène donne un oxyde ; métal attaqué + acide dilué donne des ions et du dihydrogène.</p>
    </>
  ),
  libre: 'Mode libre : compare le fer et l’aluminium sur la côte pendant vingt ans, puis la même masse des deux métaux dans l’acide.',
});
