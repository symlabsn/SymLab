'use client';
// Kit « translations et vecteurs » (Maths 4e, G5).
import dynamic from 'next/dynamic';
import { ArrowRight, ArrowUpRight, Check, Compass, Plus, Rocket, Ruler } from 'lucide-react';
import { moteurTranslation } from '@/lab-engine/models/translation/moteur';
import * as M from '@/lab-engine/models/translation/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../translation/Vue2D';
import { Choix, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../translation/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const ORDRES = { grue: 'règle la flèche AB, puis lance le portique', retour: 'quelle flèche ramène le conteneur ?', image: 'place les images E′, F′ et G′', chasles: 'déplace B et compare avec AC', egaux: 'choisis les vecteurs égaux à AB', courant: 'corrige le cap pour arriver au quai', quatrieme: 'place D pour que ABCD soit un parallélogramme' };
const LANCE = ['grue', 'retour', 'courant'];

function gestes(o) {
  const a = {
    poste: (id) => o.faire((m) => M.changer(m, id)),
    deplacer: (id, x, y) => o.faire((m) => M.deplacer(m, id, x, y)),
    choisir: (i) => o.m().poste === 'egaux' && o.faire((m) => M.choisir(m, i)),
    lancer() {
      const p = o.m().poste;
      if (!LANCE.includes(p)) return undefined;
      o.voir(p === 'courant' ? 'fleche-vecteur' : 'portique-port');
      o.faire((m) => ({ ...m, fait: false }));
      o.faire(M.lancer);
      const r = o.r();
      if (p === 'courant') return o.dire(r.reussi ? 'Arrivée au quai : le déplacement du moteur et celui du courant s’additionnent.' : 'La pirogue n’arrive pas au quai. Le point D est au bout de la somme des deux flèches.', r.reussi ? 'succes' : 'attention');
      if (r.reussi) return o.dire(p === 'retour' ? 'Le conteneur est revenu : c’est le vecteur opposé, même direction, même longueur, sens contraire.' : `Bien posé ! Chaque coin du conteneur a glissé de ${fr(r.ab)} m, dans la direction et le sens de A vers B.`, 'succes');
      return o.dire(`Le conteneur a glissé de ${fr(r.ab)} m ${r.sens}, mais il n’est pas sur la place prévue. Compte les dalles : elles mesurent 2 m.`, 'attention');
    },
    verifier() {
      const p = o.m().poste;
      o.voir(p === 'chasles' ? 'chariot-elevateur' : 'fleche-vecteur');
      const avant = o.m();
      o.faire(M.verifier);
      const m = o.m();
      const r = o.r();
      if (p === 'image') return o.dire(r.images === 3 ? 'Les trois images sont justes. EE′, FF′, GG′ et AB sont des vecteurs égaux : le triangle garde ses longueurs et ses angles.' : `${r.images} image${r.images > 1 ? 's' : ''} sur 3. ABE′E doit être un parallélogramme : même direction, même sens, même longueur que AB.`, r.images === 3 ? 'succes' : 'attention');
      if (p === 'chasles') {
        if (m.resolues.includes('relais') && !avant.resolues.includes('relais')) return o.dire('AB et BC sont des vecteurs égaux : B est le milieu de [AC].', 'succes');
        return o.dire(m.releves.length > 1 ? 'B a changé, mais l’arrivée est la même : AB suivi de BC donne toujours le déplacement AC. C’est la relation de Chasles.' : 'Position notée. Déplace B et note encore : le déplacement total change-t-il ?', m.releves.length > 1 ? 'succes' : 'info');
      }
      if (p === 'egaux') return o.dire(m.verdict.juste ? 'Oui : ces flèches ont la même direction, le même sens et la même longueur que AB.' : 'Vérifie trois choses pour chaque flèche : direction, sens et longueur.', m.verdict.juste ? 'succes' : 'attention');
      if (p === 'quatrieme') return o.dire(m.verdict.juste ? 'Oui : les vecteurs AB et DC sont égaux, donc ABCD est un parallélogramme.' : 'Le vecteur DC doit être égal au vecteur AB : attention au sens.', m.verdict.juste ? 'succes' : 'attention');
      return undefined;
    },
    auMateriel(id) {
      const p = o.m().poste;
      if ((id === 'portique-port' || id === 'conteneur-port') && !['grue', 'retour'].includes(p)) a.poste('grue');
      if (id === 'chariot-elevateur' && p !== 'chasles') a.poste('chasles');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurTranslation,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    LANCE.includes(m.poste) ? ['lancer', m.poste === 'courant' ? 'Partir en mer' : 'Lancer le portique', Rocket, a.lancer, m.fait] : ['verifier', m.poste === 'chasles' ? 'Noter ce détour' : 'Vérifier', Check, a.verifier],
    ...(m.poste === 'egaux' ? ['|', ...M.FLECHES.map((_, i) => [`fleche-${i + 1}`, `Flèche n° ${i + 1}`, ArrowUpRight, () => a.choisir(i), m.choix.includes(i)])] : []),
  ],
  frise: ({ m, r }) => [r.nom, ORDRES[m.poste]],
  cartes: ({ m, r }) => [
    ['ab', Ruler, 'Longueur de AB', m.poste === 'courant' ? 'déplacement dû au moteur' : 'vecteur choisi', `${fr(r.ab)} m`],
    ['sens', Compass, 'Sens de AB', 'de A vers B', r.sens],
    (m.poste === 'chasles' || m.poste === 'courant') && ['bc', ArrowRight, m.poste === 'courant' ? 'Courant' : 'Longueur de BC', 'second déplacement', `${fr(r.bc)} m`],
    (m.poste === 'chasles' || m.poste === 'courant') && ['ac', Plus, 'Déplacement total', 'somme des deux vecteurs', `${fr(r.ac)} m`],
    m.poste === 'image' && ['images', Check, 'Images justes', 'E′, F′ et G′', `${r.images} sur 3`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Situation" valeur={m.poste} options={M.POSTES_T} onChange={a.poste} />
      <p className="gd-note">{`${ORDRES[m.poste][0].toUpperCase()}${ORDRES[m.poste].slice(1)}. Les points avancent de 0,5 m en 0,5 m.`}</p>
    </>
  ),
  objet: (m) => (['grue', 'retour'].includes(m.poste) ? 'portique-port' : m.poste === 'chasles' ? 'chariot-elevateur' : 'fleche-vecteur'),
  schemaTitre: 'Image d’un point',
  schema: () => (
    <>
      <svg viewBox="0 0 220 116" className="gf-schema" role="img" aria-label="M prime est l’image de M : A B M prime M est un parallélogramme">
        <defs>
          <marker id="tr-f" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
            <path d="M0 0L7 3L0 6z" fill="#d2422f" />
          </marker>
        </defs>
        <polygon points="30,40 140,20 186,78 76,98" fill="#e8f1fb" />
        <path d="M30 40L76 98M140 20L186 78" stroke="#64748b" strokeDasharray="4 3" />
        <path d="M30 40L136 21M76 98L182 79" stroke="#d2422f" strokeWidth="2.500" markerEnd="url(#tr-f)" />
        {[[22, 38, 'A'], [148, 18, 'B'], [198, 84, 'M′'], [66, 108, 'M']].map(([x, y, t]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700">
            {t}
          </text>
        ))}
      </svg>
      <p className="gd-note">Un vecteur, c’est une direction, un sens et une longueur. ABM′M est un parallélogramme, dans cet ordre.</p>
    </>
  ),
  libre: 'Mode libre : choisis une situation et déplace le bout des flèches.',
});
