'use client';
// Kit « Du méthane au gaz de la cuisine » : hydrocarbures (PC 3e, C4).
import dynamic from 'next/dynamic';
import { AlertTriangle, Atom, Box, CircleMinus, CirclePlus, Clock, CloudFog, Cookie, DoorOpen, Droplets, Flame, Gauge, Lightbulb, PlugZap, RotateCcw, Scale, Sparkles, TestTubes, ThermometerSun, Wind, Wrench } from 'lucide-react';
import { moteurHydrocarbures } from '@/lab-engine/models/hydrocarbures/moteur';
import * as M from '@/lab-engine/models/hydrocarbures/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../hydrocarbures/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../hydrocarbures/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['molecule', 'Construire'], ['combustion', 'Brûler un gaz'], ['cuisine', 'Fuite dans la cuisine']];

function gestes(o) {
  const faire = (f, quoi, ton) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    if (ton) o.dire(o.r().message, ton);
    return true;
  };
  const cuisine = (f, quoi) => {
    if (o.m().explose) return o.dire('La scène est arrêtée. Appuie sur « Recommencer ».', 'attention');
    faire(f, quoi);
    if (o.m().explose) o.dire(o.r().message, 'attention');
    else if (o.r().cuisine.sur) o.dire(o.r().message, 'succes');
  };
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    regler: (p, quoi) => faire((m) => M.regler(m, p), quoi),
    squelette: (p) => faire((m) => M.squelette(m, p), 'molecule-hc'),
    poser(k = 1, i) {
      if (!faire((m) => M.poserH(m, k, i), 'atomes-ch')) return o.dire('Chaque carbone a déjà ses quatre liaisons : la molécule est complète.', 'attention');
      if (o.r().molecule.complete) o.dire(o.r().message, 'succes');
    },
    oter: (i) => faire((m) => M.oterH(m, i), 'atomes-ch') || o.dire('Il n’y a plus d’hydrogène à retirer.', 'attention'),
    bulle() {
      const x = o.r().molecule;
      if (!x.complete) return o.dire('Termine d’abord la molécule : il reste des liaisons libres.', 'attention');
      if (x.etat !== 'gaz') return o.dire(`À 25 °C, ce corps est liquide : on ne peut pas gonfler une bulle avec.`, 'attention');
      faire(M.bulle, 'bulle-gaz');
      o.dire(o.r().message, 'info');
    },
    allumer: () => faire(M.allumer, 'bec-gaz'),
    bruler(dt) {
      if (!o.m().allume) return o.dire('Le bec est éteint : allume-le d’abord.', 'attention');
      if (!faire((m) => M.bruler(m, dt), 'bec-gaz')) o.dire('Vingt minutes : la mesure est finie. Recommence avec un autre réglage.', 'attention');
    },
    attendre: () => cuisine((m) => M.attendre(m, 10), 'bouteille-gaz'),
    robinet: () => cuisine(M.robinet, 'bouteille-gaz'),
    ouvrir: (q) => cuisine((m) => M.ouvrir(m, q), 'ouvertures-hc'),
    savon: () => cuisine(M.savonner, 'bouteille-gaz'),
    tuyau() {
      if (o.m().tuyau === 'neuf') return o.dire('Le tuyau est déjà neuf.', 'attention');
      if (o.m().robinet) return o.dire('Ferme d’abord le robinet de la bouteille : le gaz sortirait à plein débit.', 'attention');
      cuisine(M.changerTuyau, 'bouteille-gaz');
    },
    interrupteur() {
      cuisine(M.interrupteur, 'ouvertures-hc');
      if (!o.m().explose) o.dire('Cette fois la lampe s’allume sans dégât, mais l’étincelle d’un interrupteur peut enflammer le gaz : n’y touche jamais en cas d’odeur.', 'attention');
    },
    recommencer: () => faire(M.recommencer, { molecule: 'molecule-hc', combustion: 'bec-gaz', cuisine: 'bouteille-gaz' }[o.m().poste]),
  };
}

export default fabriquerKit({
  moteur: moteurHydrocarbures,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    const refaire = ['recommencer', 'Recommencer', RotateCcw, a.recommencer];
    if (m.poste === 'molecule')
      return [
        ['poser', 'Poser un hydrogène', CirclePlus, () => a.poser(1)],
        ['oter', 'Retirer un hydrogène', CircleMinus, () => a.oter()],
        ['remplir', 'Remplir toutes les liaisons', Atom, () => a.poser(20)],
        '|',
        ['compact', 'Modèle compact', Box, () => a.regler({ compact: !m.compact }, 'molecule-hc'), m.compact],
        ['bulle', 'Souffler une bulle de ce gaz', CloudFog, a.bulle],
        '|',
        refaire,
      ];
    if (m.poste === 'combustion')
      return [
        ['allumer', m.allume ? 'Éteindre le bec' : 'Allumer le bec', Flame, a.allumer, m.allume],
        '|',
        ['b1', 'Laisser brûler 1 min', Clock, () => a.bruler(1)],
        ['b5', 'Laisser brûler 5 min', Clock, () => a.bruler(5)],
        '|',
        refaire,
      ];
    return [
      ['attendre', 'Attendre 10 min', Clock, a.attendre],
      '|',
      ['robinet', m.robinet ? 'Fermer le robinet' : 'Ouvrir le robinet', Wrench, a.robinet, m.robinet],
      ['porte', m.porte ? 'Fermer la porte' : 'Ouvrir la porte', DoorOpen, () => a.ouvrir('porte'), m.porte],
      ['fenetre', m.fenetre ? 'Fermer la fenêtre' : 'Ouvrir la fenêtre', Wind, () => a.ouvrir('fenetre'), m.fenetre],
      '|',
      ['savon', 'Passer de l’eau savonneuse sur le tuyau', Droplets, a.savon, m.savon],
      ['tuyau', 'Changer le tuyau', PlugZap, a.tuyau, m.tuyau === 'neuf'],
      ['interrupteur', 'Appuyer sur l’interrupteur', Lightbulb, a.interrupteur],
      '|',
      refaire,
    ];
  },
  frise: ({ m, r }) => [{ molecule: 'Quelle molécule obtient-on avec ces carbones ?', combustion: 'Que produit la flamme, selon l’air reçu ?', cuisine: 'Où va le gaz, et comment réagir ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'molecule') {
      const x = r.molecule;
      return [
        ['formule', Atom, 'Formule brute', x.complete ? x.famille : `${x.libres} liaison${x.libres > 1 ? 's' : ''} libre${x.libres > 1 ? 's' : ''}`, x.formule],
        ['semi', Sparkles, 'Semi-développée', x.complete ? x.usuel || x.nom : 'à compléter', x.complete ? x.semi : '?'],
        ['masse', Scale, 'Masse molaire', `${m.nC} × 12 + ${x.nH} × 1`, `${x.masse} g/mol`],
        ['densite', Gauge, 'Densité', `${x.masse} ÷ 29`, x.complete ? fr(x.densite) : '?'],
        ['etat', ThermometerSun, 'À 25 °C', x.usage || 'état physique', x.complete ? x.etat : '?'],
      ];
    }
    if (m.poste === 'combustion') {
      const b = r.combustion;
      return [
        ['flamme', Flame, 'Combustion', `${fr(m.air, 1)} L/min d’air`, !m.allume ? 'bec éteint' : b.complete ? 'complète' : 'incomplète'],
        ['gaz', Wind, 'Gaz brûlé', `${m.tB} min`, `${fr(b.gaz)} L`],
        ['co2', TestTubes, 'CO₂ formé', b.trouble > 0.05 ? 'eau de chaux trouble' : 'eau de chaux claire', `${fr(b.co2)} L`],
        ['eau', Droplets, 'Eau formée', b.sulfateBleu ? 'sulfate bleu' : 'sulfate blanc', `${fr(b.eau)} g`],
        ['co', AlertTriangle, 'CO dans la salle', b.ppm > 30 ? 'le détecteur sonne' : 'rien à signaler', `${m.allume ? fr(b.ppm, 0) : 0} ppm`],
        ['suie', Cookie, 'Suie', 'carbone non brûlé', `${fr(b.suie)} g`],
      ];
    }
    const c = r.cuisine;
    const g = M.INFLAMMABLE[m.gazK];
    return [
      ['temps', Clock, 'Durée', c.fuite ? 'la fuite continue' : 'fuite arrêtée', `${m.tK} min`],
      ['sol', Gauge, 'Gaz au ras du sol', g.nom, `${fr(c.sol, 1)} %`],
      ['plafond', Gauge, 'Gaz sous le plafond', g.nom, `${fr(c.plafond, 1)} %`],
      ['plage', AlertTriangle, 'Zone explosive', `d = ${fr(g.d)}`, `${fr(g.bas, 1)} à ${fr(g.haut, 1)} %`],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'molecule' && (
        <>
          <Curseur id="nC" nom="Atomes de carbone" valeur={m.nC} texte={`${m.nC}`} min={1} max={M.N_MAX} pas={1} onChange={(nC) => a.squelette({ nC })} />
          <Choix id="liaison" nom="Liaison entre les deux premiers carbones" valeur={String(m.liaison)} options={m.nC < 2 ? [['1', 'Aucune (un seul carbone)']] : [['1', 'Simple C–C'], ['2', 'Double C=C'], ['3', 'Triple C≡C']]} onChange={(v) => a.squelette({ liaison: Number(v) })} />
          <Choix id="ramifie" nom="Forme de la chaîne" valeur={r.molecule.ramifie ? 'oui' : 'non'} options={M.peutRamifier(m.nC, m.liaison) ? [['non', 'Droite'], ['oui', 'Ramifiée']] : [['non', 'Droite']]} onChange={(v) => a.squelette({ ramifie: v === 'oui' })} />
        </>
      )}
      {m.poste === 'combustion' && (
        <>
          <Choix id="gaz" nom="Gaz du bec (0,24 L/min)" valeur={m.gaz} options={Object.entries(M.GAZ).map(([k, g]) => [k, `${g.nom} ${M.brute(g.n, g.h)}`])} onChange={(gaz) => a.regler({ gaz }, 'bec-gaz')} />
          <Curseur id="air" nom="Air mélangé au gaz" valeur={m.air} texte={`${fr(m.air, 1)} L/min`} min={M.AIR.min} max={M.AIR.max} pas={0.1} onChange={(air) => a.regler({ air }, 'bec-gaz')} />
        </>
      )}
      {m.poste === 'cuisine' && <Choix id="gazK" nom="Gaz de la cuisinière" valeur={m.gazK} options={[['butane', 'Butane (bouteille)'], ['methane', 'Méthane (biogaz, gaz naturel)']]} onChange={(gazK) => a.regler({ gazK }, 'bouteille-gaz')} />}
    </>
  ),
  objet: (m) => ({ molecule: 'molecule-hc', combustion: 'bec-gaz', cuisine: 'bouteille-gaz' })[m.poste],
  schemaTitre: 'Trois familles',
  schema: () => (
    <>
      <svg viewBox="0 0 220 112" className="gf-schema" role="img" aria-label="Alcanes : liaison simple, alcènes : liaison double, alcynes : liaison triple">
        {[['Alcanes', 'CₙH₂ₙ₊₂', 1, 'C₂H₆'], ['Alcènes', 'CₙH₂ₙ', 2, 'C₂H₄'], ['Alcynes', 'CₙH₂ₙ₋₂', 3, 'C₂H₂']].map(([nom, f, k, ex], i) => (
          <g key={nom} transform={`translate(0 ${4 + i * 36})`}>
            <rect x="2" width="216" height="32" rx="5" fill={['#e9eef5', '#fff3d9', '#fde7e4'][i]} />
            <text x="10" y="14" fontSize="11" fontWeight="800" fill="#16203a">{nom}</text>
            <text x="10" y="27" fontSize="11" fontWeight="700" fill="#7a1f14">{f}</text>
            {Array.from({ length: k }, (_, j) => <path key={j} d={`M118 ${16 + (j - (k - 1) / 2) * 6}H150`} stroke="#2b333f" strokeWidth="2.4" />)}
            {[112, 156].map((x) => <g key={x}><circle cx={x} cy="16" r="10" fill="#2f3338" /><text x={x} y="20" fontSize="11" fontWeight="800" textAnchor="middle" fill="#fff">C</text></g>)}
            <text x="196" y="20" fontSize="11" fontWeight="700" textAnchor="middle" fill="#46546b">{ex}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Une liaison de plus entre deux carbones, c’est deux hydrogènes de moins.</p>
    </>
  ),
  libre: 'Mode libre : cherche les deux molécules C₄H₁₀, puis la quantité d’air qui rend bleue la flamme de chaque gaz.',
});
