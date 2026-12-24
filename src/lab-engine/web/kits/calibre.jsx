'use client';
// Kit « pesée des mangues » (Maths 3e, A5).
import dynamic from 'next/dynamic';
import { BarChart3, ChartSpline, PackageOpen, RotateCcw, Scale, Sigma, SplitSquareVertical, Weight } from 'lucide-react';
import { ecrireClasse, moteurCalibre } from '@/lab-engine/models/calibre/moteur';
import * as M from '@/lab-engine/models/calibre/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../calibre/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../calibre/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const NOMS = { moyenne: 'La moyenne', mediane: 'La médiane', q1: 'Le premier quartile Q1', q3: 'Le troisième quartile Q3' };
const AIDES = {
  moyenne: 'Multiplie le centre de chaque classe par son effectif, additionne, puis divise par l’effectif total.',
  mediane: 'Sur le polygone des effectifs cumulés, place le point à la moitié de l’effectif total.',
  q1: 'Place le point au quart de l’effectif total.',
  q3: 'Place le point aux trois quarts de l’effectif total.',
};

function gestes(o) {
  return {
    lot: (id) => o.faire((m) => (id === 'perso' ? { ...M.calibreDepart('perso', m), peses: M.somme(m.perso) } : M.calibreDepart(id, m))),
    peser() {
      if (M.tout(o.m())) return o.dire('Toutes les mangues sont pesées.', 'info');
      o.voir('balance-tri');
      o.faire((m) => M.peser(m, 1));
      const v = o.r().derniere;
      const m = o.m();
      o.dire(`${v} g : cette mangue va dans la classe ${ecrireClasse(M.classes(m.amplitude)[M.rang(v, m.amplitude)])}.`, 'info');
    },
    peserTout() {
      o.voir('casier-classes');
      o.faire((m) => M.peser(m, 999));
      o.dire(`${o.m().peses} mangues pesées et rangées par classe.`, 'succes');
    },
    vider() {
      o.faire(M.vider);
      o.dire('Le casier est vide : on recommence.');
    },
    amplitude: (n) => o.faire((m) => M.changerAmplitude(m, n)),
    vue(v) {
      o.voir('tableau-stat');
      o.faire((m) => M.montrer(m, v));
      if (v === 'cumules') o.dire(M.tout(o.m()) ? 'Fais glisser le point : on lit combien de mangues pèsent moins que la masse choisie.' : 'Pèse tout le lot pour compléter le polygone.', 'info');
    },
    curseur: (x) => o.faire((m) => M.deplacer(m, x)),
    perso: (i, n) => o.faire((m) => M.reglerPerso(m, i, n)),
    repondre(q, v) {
      const m = o.m();
      if (!M.tout(m)) return o.dire('Pèse d’abord tout le lot.', 'attention'), false;
      if (!Number.isFinite(v)) return o.dire('Écris un nombre, par exemple 325 ou 337,5.', 'attention'), false;
      o.faire((k) => M.repondre(k, q, v));
      const ok = o.m().trouve[q] !== undefined && Math.abs(v - M.attendu(o.m(), q)) <= M.tolerance(q);
      if (q === 'modale') o.dire(ok ? `Juste : la classe modale est ${ecrireClasse(M.classes(m.amplitude)[v])}.` : 'La classe modale est celle qui a le plus grand effectif.', ok ? 'succes' : 'attention');
      else o.dire(ok ? `Juste. ${NOMS[q]} : ${fr(Math.round(M.attendu(m, q) * 10) / 10)} g.` : `Pas encore. ${AIDES[q]}`, ok ? 'succes' : 'attention');
      return ok;
    },
  };
}

export default fabriquerKit({
  moteur: moteurCalibre,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => [
    ['peser', 'Peser une mangue', Scale, a.peser, false, r.tout],
    ['peser-tout', 'Peser tout le lot', PackageOpen, a.peserTout, false, r.tout],
    ['vider', 'Recommencer', RotateCcw, a.vider, false, !m.peses || m.lot === 'perso'],
    '|',
    ['histogramme', 'Histogramme', BarChart3, () => a.vue('histogramme'), m.vue === 'histogramme'],
    ['cumules', 'Effectifs cumulés', ChartSpline, () => a.vue('cumules'), m.vue === 'cumules'],
  ],
  frise: ({ m, r }) => [`${M.lotDe(m).nom} : ${m.peses} mangue${m.peses > 1 ? 's' : ''} pesée${m.peses > 1 ? 's' : ''}`, r.derniere ? `dernière : ${r.derniere} g` : 'pose une mangue sur la balance'],
  cartes: ({ m, r }) => {
    const t = m.trouve;
    const v = (k) => (t[k] === undefined ? '—' : `${fr(t[k])} g`);
    return [
      ['n', Weight, 'Effectif total', M.lotDe(m).nom, `${m.peses}`],
      ['modale', BarChart3, 'Classe modale', 'le plus grand effectif', t.modale === undefined ? '—' : ecrireClasse(M.classes(m.amplitude)[t.modale])],
      ['moyenne', Sigma, 'Moyenne', 'avec les centres', v('moyenne')],
      ['mediane', SplitSquareVertical, 'Médiane', 'la moitié du lot', v('mediane')],
      ['quartiles', ChartSpline, 'Quartiles', 'Q1 et Q3', `${v('q1')} ; ${v('q3')}`],
      ['curseur', ChartSpline, 'Lecture', `moins de ${fr(m.curseur)} g`, `${fr(Math.round(r.auCurseur * 10) / 10)}`],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="lot" nom="Lot étudié" valeur={m.lot} options={[...M.LOTS.map((l) => [l.id, l.nom]), ['perso', 'Ma série']]} onChange={a.lot} />
      <p className="gd-note">Amplitude des classes :</p>
      <Puces attribut="amplitude" valeur={String(m.amplitude)} options={[['50', '50 g'], ['100', '100 g']]} onChange={(v) => a.amplitude(Number(v))} />
      {m.lot === 'perso' &&
        m.perso.map((n, i) => (
          <label key={i} className="gf-angle-cible">
            <span>{ecrireClasse(M.classes(50)[i])} : {n}</span>
            <input type="range" min="0" max="12" step="1" value={n} data-reglage={`perso-${i}`} onChange={(ev) => a.perso(i, Number(ev.target.value))} />
          </label>
        ))}
      {m.vue === 'cumules' && (
        <label className="gf-angle-cible">
          <span>Point du polygone : {fr(m.curseur)} g, {fr(Math.round(r.auCurseur * 10) / 10)} mangues au-dessous</span>
          <input type="range" min={M.MIN} max={M.MAX} step="0.5" value={m.curseur} data-reglage="curseur" onChange={(ev) => a.curseur(Number(ev.target.value))} />
        </label>
      )}
      {r.tout && (
        <>
          <p className="gd-note">Classe modale :</p>
          <Puces attribut="modale" valeur={m.trouve.modale === undefined ? null : String(m.trouve.modale)} options={M.classes(m.amplitude).map((c, i) => [String(i), ecrireClasse(c)])} onChange={(v) => a.repondre('modale', Number(v))} />
          {Object.keys(NOMS).map((q) => (
            <Saisie key={`${q}${m.lot}${m.amplitude}`} champs={[[q, `${NOMS[q]} (g)`, 'decimal']]} bouton="Vérifier" geste={`verifier-${q}`} onValide={(v) => a.repondre(q, lire(v[q]))} />
          ))}
        </>
      )}
    </>
  ),
  objet: () => 'casier-classes',
  schemaTitre: 'Lire une médiane',
  schema: () => (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="La moitié de l’effectif total donne la médiane sur le polygone des effectifs cumulés">
        <path d="M30 8V104H212" stroke="#33404d" strokeWidth="2.500" fill="none" />
        <path d="M30 104L65 98L100 78L135 36L170 20L205 14" stroke="#1553c1" strokeWidth="3" fill="none" />
        <path d="M30 57H117V104" stroke="#d2622f" strokeWidth="2.500" strokeDasharray="5 4" fill="none" />
        <text x="26" y="61" fontSize="11" fontWeight="800" textAnchor="end" fill="#d2622f">N/2</text>
        <text x="117" y="117" fontSize="11" fontWeight="800" textAnchor="middle" fill="#d2622f">médiane</text>
      </svg>
      <p className="gd-note">Dans la classe médiane, on trouve la valeur par proportionnalité : c’est le théorème de Thalès.</p>
    </>
  ),
  libre: 'Mode libre : pèse un lot ou invente ta série.',
});
