'use client';
// Kit « métrologie » (PC 4e, P2).
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUp, Eye, Hash, Ruler, Scale, Sigma, Thermometer, Timer, Wrench } from 'lucide-react';
import { moteurMetrologie } from '@/lab-engine/models/metrologie/moteur';
import * as M from '@/lab-engine/models/metrologie/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../metrologie/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../metrologie/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTE_DU_MATERIEL = Object.fromEntries([...M.POSTES.flatMap((p) => p.instruments.map((i) => [i.materiel, [p.id, i.id]])), ['pendule-simple', ['duree', 'chrono']], ['carnet-mesures', ['duree', 'chrono']]]);

function gestes(o) {
  const a = {
    poste(g) {
      o.faire((m) => ({ ...m, grandeur: g }));
      o.dire(`Tu mesures ${{ longueur: 'la longueur', masse: 'la masse', volume: 'le volume', temperature: 'la température', duree: 'la durée' }[g]} : ${M.posteDe(g).objet}.`);
    },
    instrument(id) {
      o.faire((m) => ({ ...m, instruments: { ...m.instruments, [m.grandeur]: id } }));
      const i = o.r().instrument;
      o.voir(i.materiel);
      o.dire(`${i.nom} : la plus petite ${i.numerique ? 'variation affichée' : 'graduation'} vaut ${i.id === 'coulisse' ? '0,1 mm' : `${fr(i.pas)} ${o.r().poste.unite}`}.`);
    },
    autre() {
      const l = o.r().poste.instruments;
      a.instrument(l[(l.findIndex((i) => i.id === o.r().instrument.id) + 1) % l.length].id);
    },
    oeil(d) {
      o.faire((m) => ({ ...m, oeil: Math.max(-1, Math.min(1, m.oeil + d)) }));
      o.dire({ 1: 'Ton œil est trop haut : la graduation lue est trop grande.', 0: 'Ton œil est en face du niveau.', '-1': 'Ton œil est trop bas : la graduation lue est trop petite.' }[o.m().oeil], o.m().oeil ? 'attention' : 'succes');
    },
    lireMesure(t) {
      const v = lire(t);
      const { poste, instrument: i } = o.r();
      if (!Number.isFinite(v)) return o.dire('Écris le nombre lu sur l’instrument.', 'attention'), false;
      const juge = M.jugerLecture(o.m(), String(t), v);
      if (juge === 'decimales') return o.dire(`Trop de décimales : avec cet instrument, on ne peut pas lire plus fin que ${fr(i.pas)} ${poste.unite}.`, 'attention'), false;
      o.faire((m) => M.noter(m, v, juge === 'juste'));
      if (juge === 'juste') return o.dire(`Lecture juste : ${fr(v)} ${poste.unite}, au plus près d’une graduation de ${fr(i.pas)} ${poste.unite}.`, 'succes'), true;
      o.dire(juge === 'oeil' ? 'Place d’abord ton œil en face du niveau du liquide.' : i.id === 'coulisse' && Math.abs(v / 10 - M.vraie(o.m())) < 0.006 ? 'L’afficheur est en millimètres : convertis en centimètres.' : 'Relis la graduation : commence par le nombre écrit juste avant, puis compte les petits traits.', 'attention');
      return false;
    },
    compter(n) {
      o.faire((m) => ({ ...m, n, moyenne: null }));
      o.dire(n === 10 ? 'Tu chronomètres dix oscillations d’affilée.' : 'Tu chronomètres une seule oscillation.');
    },
    chronometrer() {
      if (o.m().grandeur !== 'duree') a.poste('duree');
      const n = o.m().n;
      if (o.m().series[n].length >= M.ECARTS.length) return o.dire('Le carnet est plein : huit mesures suffisent.', 'attention');
      o.faire((m) => M.chronometrer(m, n));
      return o.dire(`Mesure n° ${o.m().series[n].length} : ${o.r().derniere.toFixed(2).replace('.', ',')} s pour ${n === 1 ? 'une oscillation' : 'dix oscillations'}.`);
    },
    ecarter(i) {
      o.faire((m) => M.ecarter(m, i));
      o.dire(o.m().ecartes.includes(i) ? `La mesure n° ${i + 1} est barrée : elle ne compte plus dans la moyenne.` : `La mesure n° ${i + 1} compte de nouveau.`);
    },
    moyenne(t) {
      const v = lire(t);
      if (!Number.isFinite(v) || !o.r().moyenne) return o.dire('Chronomètre d’abord dix oscillations plusieurs fois.', 'attention'), false;
      o.faire((m) => M.repondreMoyenne(m, v));
      const ok = o.m().moyenne.juste;
      o.dire(ok ? 'Moyenne juste. Elle est plus fiable qu’une seule mesure.' : 'Additionne les durées gardées, puis divise par leur nombre.', ok ? 'succes' : 'attention');
      return ok;
    },
    periode(t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la durée d’une oscillation.', 'attention'), false;
      o.faire((m) => M.repondrePeriode(m, v));
      const ok = o.m().periode.juste;
      o.dire(ok ? `Oui : une oscillation dure environ ${fr(v)} s.` : 'Divise par 10 la moyenne des dix oscillations.', ok ? 'succes' : 'attention');
      return ok;
    },
    scientifique(x, n) {
      const [p, q] = [lire(x), lire(n)];
      if (!Number.isFinite(p) || !Number.isFinite(q)) return o.dire('Écris le nombre et l’exposant.', 'attention'), false;
      o.faire((m) => M.repondreScientifique(m, p, q));
      const ok = o.m().scientifique.juste;
      o.dire(ok ? 'Notation juste : le premier nombre est entre 1 et 10, et la puissance de dix donne l’ordre de grandeur.' : p < 1 || p >= 10 ? 'Le premier nombre doit être au moins égal à 1 et plus petit que 10.' : '1 cm vaut un centième de mètre : c’est dix à la puissance moins deux.', ok ? 'succes' : 'attention');
      return ok;
    },
    lot(l) {
      o.faire(M.metrologieDepart({ lot: l }));
      o.dire(`Objets ${l} : tout est à mesurer de nouveau.`);
    },
    auMateriel(id) {
      const p = POSTE_DU_MATERIEL[id];
      if (p) o.faire((m) => ({ ...m, grandeur: p[0], instruments: { ...m.instruments, [p[0]]: p[1] } }));
    },
  };
  return a;
}
const ICONES = { longueur: Ruler, masse: Scale, volume: Eye, temperature: Thermometer, duree: Timer };

export default fabriquerKit({
  moteur: moteurMetrologie,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...M.POSTES.map((p) => [`poste-${p.id}`, p.nom, ICONES[p.id], () => a.poste(p.id), m.grandeur === p.id]),
    '|',
    ...(m.grandeur === 'duree'
      ? [
          ['une', 'Une oscillation', null, () => a.compter(1), m.n === 1],
          ['dix', 'Dix oscillations', null, () => a.compter(10), m.n === 10],
          ['chronometrer', 'Chronométrer', Timer, a.chronometrer],
        ]
      : [['instrument', 'Changer d’instrument', Wrench, a.autre]]),
    ...(m.grandeur === 'volume'
      ? [
          ['oeil-haut', 'Monter l’œil', ArrowUp, () => a.oeil(1), false, m.oeil === 1],
          ['oeil-bas', 'Baisser l’œil', ArrowDown, () => a.oeil(-1), false, m.oeil === -1],
        ]
      : []),
  ],
  frise: ({ m, r }) => [
    `${r.poste.nom} : ${r.poste.objet}`,
    m.grandeur === 'duree' ? `${m.series[m.n].length} mesure${m.series[m.n].length > 1 ? 's' : ''} de ${m.n === 1 ? 'une oscillation' : 'dix oscillations'}` : `${r.instrument.nom}, à ${r.instrument.id === 'coulisse' ? '0,1 mm' : `${fr(r.instrument.pas)} ${r.poste.unite}`} près`,
  ],
  cartes: ({ m, r }) => {
    const l = (m.lectures[m.grandeur] ?? []).at(-1);
    return m.grandeur === 'duree'
      ? [
          ['derniere', Timer, 'Dernière durée', 'lue sur le chronomètre', r.derniere === null ? '—' : `${r.derniere.toFixed(2).replace('.', ',')} s`],
          ['etendue', Sigma, 'Écart entre les mesures', 'plus grande moins plus petite', r.etendue === null ? '—' : `${fr(r.etendue)} s`],
          ['moyenne', Hash, 'Moyenne', 'calculée par toi', m.moyenne?.juste ? `${fr(m.moyenne.v)} s` : 'à calculer'],
        ]
      : [
          ['instrument', Wrench, r.instrument.nom, r.instrument.numerique ? 'plus petite variation' : 'plus petite graduation', r.instrument.id === 'coulisse' ? '0,1 mm' : `${fr(r.instrument.pas)} ${r.poste.unite}`],
          ['lecture', ICONES[m.grandeur], 'Ta lecture', l ? (l.juste ? 'juste' : 'à revoir') : 'à écrire dans les réglages', l ? `${fr(l.v)} ${r.poste.unite}` : '—'],
          ['si', Hash, 'Unité internationale', l?.juste ? 'conversion de ta lecture' : 'après une lecture juste', l?.juste ? `${r.poste.si ? l.v.toString().replace('.', ',') + ` × 10${{ '-2': '⁻²', '-3': '⁻³', '-6': '⁻⁶' }[r.poste.si]}` : fr(l.v)} ${r.poste.uniteSI}` : r.poste.uniteSI],
        ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="poste" nom="Grandeur" valeur={m.grandeur} options={M.POSTES.map((p) => [p.id, p.nom])} onChange={a.poste} />
      {m.grandeur !== 'duree' ? (
        <>
          <Choix id="instrument" nom="Instrument" valeur={r.instrument.id} options={r.poste.instruments.map((i) => [i.id, i.nom])} onChange={a.instrument} />
          <Saisie key={m.grandeur + r.instrument.id} champs={[['v', `Ta lecture, en ${r.poste.unite}`, 'decimal']]} bouton="Noter" geste="noter" onValide={({ v }) => a.lireMesure(v)} />
          {m.grandeur === 'longueur' && <Saisie key="sci" champs={[['x', 'Longueur en mètres : nombre entre 1 et 10', 'decimal'], ['n', 'exposant de 10']]} bouton="Vérifier" geste="scientifique" onValide={({ x, n }) => a.scientifique(x, n)} />}
        </>
      ) : (
        <>
          {m.n === 10 && m.series[10].length > 0 && (
            <>
              <p className="gd-note">Touche une mesure pour l’écarter ou la reprendre.</p>
              <div className="rg-rangee">
                {m.series[10].map((v, i) => (
                  <button key={i} type="button" className={`rg-puce${m.ecartes.includes(i) ? ' rg-puce--on' : ''}`} aria-pressed={m.ecartes.includes(i)} data-ecarter={i} onClick={() => a.ecarter(i)}>
                    {`n° ${i + 1}${m.ecartes.includes(i) ? ' écartée' : ''}`}
                  </button>
                ))}
              </div>
            </>
          )}
          <Saisie key="moy" champs={[['v', 'Moyenne de dix oscillations, en s', 'decimal']]} bouton="Vérifier" geste="moyenne" onValide={({ v }) => a.moyenne(v)} />
          <Saisie key="per" champs={[['v', 'Durée d’une oscillation, en s', 'decimal']]} bouton="Vérifier" geste="periode" onValide={({ v }) => a.periode(v)} />
        </>
      )}
      <Puces attribut="lot" valeur={m.lot} options={[['A', 'Objets A'], ['B', 'Objets B']]} onChange={a.lot} />
    </>
  ),
  objet: (m) => M.instrumentDe(m).materiel,
  schemaTitre: 'Bien lire une graduation',
  schema: () => (
    <>
      <svg viewBox="0 0 240 120" className="gf-schema" role="img" aria-label="Lecture au bas du ménisque, l’œil en face">
        <path d="M40 10V108H96V10" fill="none" stroke="#5b7a96" strokeWidth="2" />
        <path d="M41 56Q68 66 95 56V107H41z" fill="#c2272d" opacity="0.5" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M96 ${16 + i * 9}h${i % 5 === 0 ? -18 : -10}`} stroke="#16203a" strokeWidth={i % 5 === 0 ? 1.6 : 1} />
        ))}
        {[['trop haut', 20, '#c0392b'], ['en face', 61, '#1f9d4d'], ['trop bas', 102, '#c0392b']].map(([t, y, c]) => (
          <g key={t}>
            <path d={`M160 ${y}L68 61`} stroke={c} strokeWidth="1.4" strokeDasharray={y === 61 ? undefined : '4 3'} />
            <path d={`M160 ${y}q9 -8 18 0q-9 8 -18 0z`} fill="#fff" stroke={c} strokeWidth="1.4" />
            <circle cx="169" cy={y} r="2.6" fill="#5a3a1c" />
            <text x="184" y={y + 4} fontSize="10" fontWeight="700" fill={c}>
              {t}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Une mesure, c’est un nombre et une unité. On n’écrit pas plus de décimales que l’instrument n’en donne. Pour une durée courte, on mesure dix fois plus long, on recommence, on écarte une valeur anormale et on fait la moyenne.</p>
    </>
  ),
  libre: 'Mode libre : choisis une grandeur, un instrument et des objets, puis écris tes lectures.',
});
