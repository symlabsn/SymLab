'use client';
// Kit « droites remarquables du triangle » (Maths 4e, G3).
import dynamic from 'next/dynamic';
import { Crosshair, NotebookPen, RefreshCw, Ruler, Slash, Target, Triangle } from 'lucide-react';
import { longueur, moteurRemarquables, nomsDistances } from '@/lab-engine/models/remarquables/moteur';
import * as M from '@/lab-engine/models/remarquables/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../remarquables/Vue2D';
import { Choix, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../remarquables/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ORDRES = { puits: 'trace les médiatrices, puis place le puits', sentiers: 'trace les trois hauteurs', plaque: 'trouve où poser la pointe', bassin: 'trace les bissectrices, puis place le bassin', quatre: 'déplace A, B et C, observe O, H, G et I' };
const MEDIATRICE = { A: '[BC]', B: '[CA]', C: '[AB]' };
const OU = {
  puits: { aigu: 'à l’intérieur du triangle', rectangle: 'au milieu de l’hypoténuse', obtus: 'à l’extérieur du triangle' },
  sentiers: { aigu: 'à l’intérieur du triangle', rectangle: 'au sommet de l’angle droit', obtus: 'à l’extérieur du triangle' },
};

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (id, x, y) => o.faire((m) => M.deplacer(m, id, x, y)),
    tracer(s) {
      const { poste } = o.m();
      if (!M.FAMILLE[poste]) return;
      o.voir('cordeau-traceur');
      o.faire((m) => M.tracer(m, s));
      const { traces } = o.m();
      const nom = `${M.NOM_FAMILLE[M.FAMILLE[poste]]} ${poste === 'puits' ? `de ${MEDIATRICE[s]}` : `issue de ${s}`}`;
      if (traces.length === 3) o.dire('Les trois droites passent par le même point : elles sont concourantes.', 'succes');
      else o.dire(traces.includes(s) ? `Tracée : ${nom}.` : `Effacée : ${nom}.`);
    },
    placer() {
      if (o.m().traces.length < 2) return o.dire('Trace au moins deux droites : le point est à leur intersection.', 'attention');
      return o.faire(M.placer);
    },
    autrePlaque() {
      if (o.m().poste !== 'plaque') a.poste('plaque');
      o.voir('plaque-triangle');
      o.faire(M.autrePlaque);
      o.dire('Autre plaque : son centre de gravité a changé.');
    },
    noter() {
      const { poste } = o.m();
      o.faire(M.noter);
      const m = o.m();
      const r = o.r();
      const L = (v) => longueur(poste, v);
      if (poste === 'quatre') return o.dire(r.ecart < 0.12 ? 'Les quatre points sont confondus : le triangle est équilatéral.' : `O, H et G sont alignés. Écart le plus grand entre les quatre points : ${fr(r.ecart)} m.`, r.ecart < 0.12 ? 'succes' : 'info');
      if (poste === 'plaque') {
        if (r.penche) return o.dire('La plaque penche : la pointe n’est pas sous le centre de gravité.', 'attention');
        return o.dire(`Équilibre ! AG vaut ${L(r.d[0])} et AA′ vaut ${L(r.d[2])} : G est aux deux tiers de la médiane à partir de A.`, 'succes');
      }
      if (!r.juste) return o.dire(m.traces.length < 2 ? 'Trace d’abord les droites, puis place le point à leur intersection.' : 'Le point n’est pas encore à l’intersection des droites.', 'attention');
      if (m.traces.length < 3) return o.dire('Trace aussi la troisième droite pour vérifier qu’elle passe par ce point.', 'attention');
      if (poste === 'bassin') return o.dire(`Le bassin touche les trois côtés : son rayon est ${L(r.d[0])}.`, 'succes');
      return o.dire(`${poste === 'puits' ? `PA = PB = PC, soit ${L(r.d[0])}. ` : ''}Triangle ${r.type} : le point est ${OU[poste][r.type]}.`, 'succes');
    },
    auMateriel(id) {
      if (id === 'plaque-triangle' && o.m().poste !== 'plaque') a.poste('plaque');
      if (id === 'bassin-jardin' && o.m().poste !== 'bassin') a.poste('bassin');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurRemarquables,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...(M.FAMILLE[m.poste] ? [...M.SOMMETS.map((s) => [`tracer-${s}`, m.poste === 'puits' ? `Médiatrice de ${MEDIATRICE[s]}` : `${{ sentiers: 'Hauteur', plaque: 'Médiane', bassin: 'Bissectrice' }[m.poste]} issue de ${s}`, Slash, () => a.tracer(s), m.traces.includes(s)]), '|', ['placer', 'Placer à l’intersection', Crosshair, a.placer]] : []),
    m.poste === 'plaque' && ['autre-plaque', 'Changer de plaque', RefreshCw, a.autrePlaque],
    ['noter', 'Noter', NotebookPen, a.noter],
  ],
  frise: ({ m, r }) => [r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) => [
    ...nomsDistances(m.poste).map((n, i) => [`d${i}`, Ruler, n, { puits: 'du puits à la maison', sentiers: 'sentier perpendiculaire à la clôture', plaque: i === 2 ? 'longueur de la médiane' : 'sur la médiane issue de A', bassin: 'du centre au côté', quatre: 'de I au côté' }[m.poste], longueur(m.poste, r.d[i])]),
    m.poste === 'plaque' ? ['pente', Target, 'Inclinaison', 'plaque sur sa pointe', `${fr(r.penche, 1)}°`] : ['type', Triangle, 'Triangle', `plus grand angle : ${fr(Math.max(...r.angles), 1)}°`, r.type],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_R} onChange={a.poste} />
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}.${m.poste === 'plaque' ? '' : ' Tout près d’un angle droit, le triangle devient exactement rectangle.'}`}</p>
    </>
  ),
  objet: (m) => (m.poste === 'plaque' ? 'plaque-triangle' : m.poste === 'bassin' ? 'bassin-jardin' : 'cordeau-traceur'),
  schemaTitre: 'Quatre familles de droites',
  schema: () => (
    <ul className="gd-liste">
      <li>
        <b style={{ color: '#1f63c4' }}>Médiatrices</b> : point O, à égale distance des trois sommets.
      </li>
      <li>
        <b style={{ color: '#d2422f' }}>Hauteurs</b> : point H, l’orthocentre.
      </li>
      <li>
        <b style={{ color: '#1f9d4d' }}>Médianes</b> : point G, le centre de gravité, aux deux tiers à partir du sommet.
      </li>
      <li>
        <b style={{ color: '#b96b00' }}>Bissectrices</b> : point I, à égale distance des trois côtés.
      </li>
    </ul>
  ),
  libre: 'Mode libre : déforme le triangle et observe où va le point de concours.',
});
