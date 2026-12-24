'use client';
// Kit « changements d'état » (PC 4e, P1).
import dynamic from 'next/dynamic';
import { Clock, FlaskConical, Flame, Microscope, Pause, Play, Scale, Snowflake, Sparkles, Thermometer, Umbrella } from 'lucide-react';
import { NOM_PHASE, duree, moteurEtats } from '@/lab-engine/models/etats/moteur';
import * as M from '@/lab-engine/models/etats/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../etats/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../etats/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  const surveiller = (avant) => {
    const [m, r] = [o.m(), o.r()];
    if (avant.changement !== r.changement && r.changement) o.dire(`${r.changement[0].toUpperCase()}${r.changement.slice(1)} : le thermomètre indique ${fr(r.T, 1)} °C.`, 'info');
    else if (avant.changement && !r.changement && r.phase === 'liquide' && m.mode === 'chauffe') o.dire('Tout le solide a fondu : la température recommence à monter.', 'info');
    else if (avant.marche && !m.marche) o.dire(r.corps.id === 'eau' ? 'La plaque se coupe : il ne reste presque plus d’eau dans le bécher.' : `La plaque se coupe à ${M.T_COUPURE} °C.`, 'attention');
  };
  const avancer = (dt) => {
    const avant = { changement: o.r().changement, marche: o.m().marche };
    o.faire((m) => M.passer(m, dt));
    surveiller(avant);
  };
  const chauffe = () => o.m().poste !== 'chauffe' && o.faire((m) => ({ ...m, poste: 'chauffe' }));
  const a = {
    mode(k) {
      chauffe();
      o.voir(k === 'froid' ? 'bain-froid' : 'plaque-chauffante');
      o.faire((m) => M.regler(m, m.mode === k ? 'arret' : k));
      o.dire({ chauffe: 'La plaque chauffe. Surveille le thermomètre.', froid: 'Le bécher est plongé dans le bain froid.', arret: 'Arrêt : la température ne change plus.' }[o.m().mode]);
    },
    marche: () => o.faire((m) => ({ ...m, marche: !m.marche && m.mode !== 'arret' })),
    passer: avancer,
    minute() {
      if (o.m().mode === 'arret') return o.dire('Allume d’abord la plaque, ou plonge le bécher dans le bain froid.', 'attention');
      return avancer(60);
    },
    couvercle() {
      o.voir('couvercle-froid');
      o.faire((m) => ({ ...m, couvercle: !m.couvercle }));
      o.dire(o.m().couvercle ? 'Couvercle froid en place : la vapeur va s’y refroidir.' : 'Couvercle retiré : la vapeur part dans l’air.');
    },
    corps(id) {
      o.faire((m) => M.changerCorps(m, id));
      o.dire(`Bécher avec 100 g ${{ eau: 'de glace à −20 °C', stearique: 'd’acide stéarique, une cire blanche', inconnu: 'd’un solide blanc inconnu' }[id]}.`);
    },
    palier(quoi, t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la température lue sur le palier.', 'attention'), false;
      o.faire((m) => M.noterPalier(m, quoi, v));
      const ok = o.m().paliers[quoi].juste;
      o.dire(ok ? `Juste : pendant ${quoi === 'fusion' ? 'la fusion' : 'l’ébullition'}, la température reste à ${fr(quoi === 'fusion' ? o.r().corps.fusion : o.r().corps.ebullition)} °C.` : 'Cherche la partie horizontale de la courbe : la température n’y change pas.', ok ? 'succes' : 'attention');
      return ok;
    },
    nommer(i) {
      if (i < 0) return;
      o.faire((m) => M.nommerX(m, i));
      const ok = o.m().nomX.juste;
      o.dire(ok ? 'Bien identifié : le palier est à 80 °C, c’est du naphtalène.' : 'Compare la température du palier avec la table.', ok ? 'succes' : 'attention');
    },
    phenomene(id) {
      o.faire((m) => M.allerPhenomene(m, id));
      o.voir('table-phenomenes');
    },
    suivant(n) {
      const i = M.PHENOMENES.findIndex((p) => p.id === o.m().phenomene);
      a.phenomene(M.PHENOMENES[(i + n + 8) % 8].id);
    },
    lancer() {
      if (o.m().poste !== 'phenomenes') a.phenomene(o.m().phenomene);
      o.faire(M.lancer);
      o.dire(M.phenomeneDe(o.m().phenomene).vu);
    },
    prouver() {
      const p = M.phenomeneDe(o.m().phenomene);
      if (!o.m().essais[p.id].lance) return o.dire('Déclenche d’abord le phénomène.', 'attention');
      o.voir('essai-controle');
      o.faire(M.prouver);
      return o.dire(`${p.essai} : ${p.preuve}`);
    },
    classer(k) {
      const p = M.phenomeneDe(o.m().phenomene);
      const e = o.m().essais[p.id];
      if (!e.lance) return o.dire('Déclenche d’abord le phénomène et observe.', 'attention');
      o.faire((m) => M.classer(m, k));
      const ok = k === p.type;
      return o.dire(ok ? `Oui, phénomène ${k} (${p.mot}). ${k === 'physique' ? 'Aucune nouvelle substance.' : 'Une nouvelle substance s’est formée.'}` : 'Regarde l’essai de contrôle : retrouve-t-on la substance de départ ?', ok ? 'succes' : 'attention');
    },
    auMateriel(id) {
      if (id === 'table-phenomenes' || id === 'essai-controle') o.faire((m) => ({ ...m, poste: 'phenomenes', marche: false }));
      else if (o.m().poste !== 'chauffe') chauffe();
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurEtats,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    m.poste === 'chauffe'
      ? [
          ['chauffer', 'Chauffer', Flame, () => a.mode('chauffe'), m.mode === 'chauffe'],
          ['refroidir', 'Refroidir', Snowflake, () => a.mode('froid'), m.mode === 'froid'],
          '|',
          ['minute', 'Avancer d’une minute', Clock, a.minute],
          ['marche', m.marche ? 'Arrêter le temps' : 'Laisser filer le temps', m.marche ? Pause : Play, a.marche, m.marche],
          '|',
          ['couvercle', 'Couvercle froid', Umbrella, a.couvercle, m.couvercle],
          ['phenomenes', 'Table des phénomènes', FlaskConical, () => a.phenomene(m.phenomene)],
        ]
      : [
          ['precedent', 'Phénomène précédent', null, () => a.suivant(-1)],
          ['suivant', 'Phénomène suivant', null, () => a.suivant(1)],
          '|',
          ['lancer', M.phenomeneDe(m.phenomene).action, Sparkles, a.lancer, m.essais[m.phenomene].lance],
          ['controler', M.phenomeneDe(m.phenomene).essai, Microscope, a.prouver, m.essais[m.phenomene].preuve],
          '|',
          ['physique', 'C’est physique', null, () => a.classer('physique'), m.essais[m.phenomene].choix === 'physique'],
          ['chimique', 'C’est chimique', null, () => a.classer('chimique'), m.essais[m.phenomene].choix === 'chimique'],
        ],
  frise: ({ m, r }) =>
    m.poste === 'chauffe'
      ? [`${r.corps.nom} : ${fr(r.T, 1)} °C, ${NOM_PHASE[r.phase]}`, r.changement ? `${r.changement} en cours` : m.mode === 'arret' ? 'chauffe ou refroidis le bécher' : `temps écoulé : ${duree(m.t)}`]
      : [M.phenomeneDe(m.phenomene).nom, m.essais[m.phenomene].preuve ? M.phenomeneDe(m.phenomene).preuve : m.essais[m.phenomene].lance ? M.phenomeneDe(m.phenomene).vu : 'déclenche le phénomène, contrôle, puis classe'],
  cartes: ({ m, r }) =>
    m.poste === 'chauffe'
      ? [
          ['temperature', Thermometer, 'Température', 'lue sur le thermomètre', `${fr(r.T, 1)} °C`],
          ['solide', Snowflake, 'Solide', 'dans le bécher', `${fr(r.masseSolide, 0)} g`],
          ['liquide', FlaskConical, 'Liquide', 'dans le bécher', `${fr(r.masseLiquide, 0)} g`],
          ['vapeur', Scale, 'Vapeur partie', 'dont recueillie en liquide', `${fr(m.vapeur, 0)} g (${fr(m.recueilli, 0)} g)`],
        ]
      : [
          ['classes', FlaskConical, 'Bien classés', 'sur huit phénomènes', `${r.justes} / 8`],
          ['type', Sparkles, 'Ton choix', M.phenomeneDe(m.phenomene).nom, m.essais[m.phenomene].choix ?? '—'],
        ],
  reglages: ({ m, r, a }) =>
    m.poste === 'chauffe' ? (
      <>
        <Choix id="corps" nom="Dans le bécher" valeur={m.corps} options={M.CORPS.map((c) => [c.id, c.id === 'eau' ? 'glace' : c.nom])} onChange={a.corps} />
        <Saisie key={`f${m.corps}`} champs={[['v', 'Température du palier de fusion, en °C']]} bouton="Vérifier" geste="palier-fusion" onValide={({ v }) => a.palier('fusion', v)} />
        {r.corps.ebullition !== null && <Saisie key="e" champs={[['v', 'Température du palier d’ébullition, en °C']]} bouton="Vérifier" geste="palier-ebullition" onValide={({ v }) => a.palier('ebullition', v)} />}
        {m.corps === 'inconnu' && <Choix id="nom-x" nom="Le solide X est" valeur={m.nomX?.v ?? -1} options={[[-1, '…'], ...M.TABLE_FUSION.map(([n], i) => [i, n])]} onChange={a.nommer} />}
      </>
    ) : (
      <Choix id="phenomene" nom="Phénomène" valeur={m.phenomene} options={M.PHENOMENES.map((p, i) => [p.id, `${i + 1}. ${p.nom}`])} onChange={a.phenomene} />
    ),
  objet: (m) => (m.poste === 'chauffe' ? 'plaque-chauffante' : 'table-phenomenes'),
  schemaTitre: 'Les changements d’état',
  schema: () => (
    <>
      <svg viewBox="0 0 240 120" className="gf-schema" role="img" aria-label="Solide, liquide, gaz et les six changements d’état">
        {[['Solide', 40, '#e8f0fb'], ['Liquide', 120, '#d6ecf7'], ['Gaz', 200, '#f3eefb']].map(([t, x, f]) => (
          <g key={t}>
            <rect x={x - 28} y="46" width="56" height="28" rx="7" fill={f} stroke="#1553c1" />
            <text x={x} y="64" textAnchor="middle" fontSize="12" fontWeight="700">
              {t}
            </text>
          </g>
        ))}
        <defs>
          <marker id="fl-et" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0L8 4L0 8z" fill="#24324a" />
          </marker>
        </defs>
        {[['M52 44 Q80 24 106 43', 'fusion', 80, 28, '#c0392b'], ['M132 44 Q160 24 186 43', 'vaporisation', 160, 28, '#c0392b'], ['M108 76 Q80 94 54 77', 'solidification', 80, 97, '#1553c1'], ['M188 76 Q160 94 134 77', 'liquéfaction', 160, 97, '#1553c1'], ['M40 44 Q120 -16 200 43', 'sublimation', 120, 11, '#c0392b'], ['M200 76 Q120 136 40 77', 'condensation', 120, 117, '#1553c1']].map(([d, t, x, y, c]) => (
          <g key={t}>
            <path d={d} fill="none" stroke={c} strokeWidth="1.8" markerEnd="url(#fl-et)" />
            <text x={x} y={y} textAnchor="middle" fontSize="9.5" fontWeight="600">
              {t}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">En rouge, il faut chauffer ; en bleu, il faut refroidir. Pendant un changement d’état d’un corps pur, la température reste constante et la masse totale se conserve.</p>
    </>
  ),
  libre: 'Mode libre : choisis le contenu du bécher, chauffe, refroidis, ou explore la table des phénomènes.',
});
