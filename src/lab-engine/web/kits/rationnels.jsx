'use client';
// Kit « échelle de crue » (Maths 4e, A1) : lire un niveau d'eau en fraction de mètre, prévoir une
// crue ou une décrue, comparer l'amont et l'aval d'un barrage.
import dynamic from 'next/dynamic';
import { Droplets, Gauge, Milestone, MoveVertical, RefreshCw, Ruler, Scale, Timer, Waves } from 'lucide-react';
import { moteurRationnels } from '@/lab-engine/models/rationnels/moteur';
import * as M from '@/lab-engine/models/rationnels/modele';
import { ecrire, enParts, fraction } from '@/lab-engine/models/rationnels/fraction';
import Vue2D from '../rationnels/Vue2D';
import { SaisieFraction, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../rationnels/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const OBJET = { lire: 'echelle-crue', crue: 'pince-prevision', duree: 'station-crue', comparer: 'barrage-vanne' };
const POSTE = Object.fromEntries(Object.entries(OBJET).map(([k, v]) => [v, k]));
const PAS_DE_SENS = 'Écris deux nombres entiers, avec un dénominateur différent de zéro.';

function gestes(o) {
  const fixer = (f, sinon) => (f ? (o.faire(f), true) : (o.dire(sinon, 'attention'), false));
  const a = {
    auMateriel: (id) => POSTE[id] && o.faire((f) => M.allerPoste(f, POSTE[id])),
    poste(p) {
      o.voir(OBJET[p]);
      o.get().ui({ selection: OBJET[p] });
      o.faire((f) => M.allerPoste(f, p));
    },
    graduer(g) {
      o.faire((f) => M.graduer(f, g));
      const r = o.r();
      const ici = o.m().poste === 'comparer' ? r.amontJuste && r.avalJuste : r.amontJuste;
      if (ici) o.dire(o.m().poste === 'comparer' ? 'Les deux niveaux tombent sur une graduation.' : 'L’eau arrive juste sur une graduation : compte les parts depuis 0.', 'succes');
    },
    graduation: (k) => a.graduer(M.GRADUATIONS[Math.min(M.GRADUATIONS.length - 1, Math.max(0, M.GRADUATIONS.indexOf(o.m().grad) + k))]),
    lire(n, d) {
      if (!fixer(M.lireNiveau(o.m(), n, d), PAS_DE_SENS)) return false;
      const l = o.m().lecture;
      if (!l.juste) o.dire(`${ecrire(l.q)} m n’est pas le niveau de l’eau. Compte les parts à partir de 0, vers le haut (+) ou vers le bas (−).`, 'attention');
      else o.dire(l.irreductible ? `Juste : ${ecrire(l.q)} m, et la fraction est irréductible.` : `Juste : ${ecrire(l.q)} m. Tu peux encore simplifier cette fraction.`, 'succes');
      return l.juste;
    },
    regler: (k) => (n, d) => fixer(fraction(n, d) && M.regler(o.m(), k, fraction(n, d)), PAS_DE_SENS),
    prevoir: (n, d) => fixer(M.prevoir(o.m(), n, d), 'La prévision doit être une fraction comprise entre −3 et 3.'),
    lancer() {
      const f = o.m();
      if (!M.dansEchelle(M.niveauFutur(f))) return o.dire('Avec cette variation, l’eau sortirait de l’échelle (de −3 m à 3 m). Choisis-en une autre.', 'attention');
      o.faire(M.lancer);
      const c = o.m().crues.at(-1);
      const op = `${ecrire(c.de)} ${c.delta.n < 0 ? '−' : '+'} ${ecrire({ n: Math.abs(c.delta.n), d: c.delta.d })} = ${ecrire(c.a)}`;
      if (!c.prevu) return o.dire(`L’eau est maintenant à ${ecrire(c.a)} m : ${op}. La prochaine fois, prévois avant de regarder.`);
      return o.dire(c.juste ? `Prévision juste : ${op}.` : `L’eau s’arrête à ${ecrire(c.a)} m, ta prévision était ${ecrire(c.prevu)} m. ${op}.`, c.juste ? 'succes' : 'attention');
    },
    signe(s) {
      o.faire((f) => M.comparerNiveaux(f, s));
      const ok = o.r().signe === s;
      o.dire(ok ? `Oui : ${ecrire(o.m().amont)} ${s} ${ecrire(o.m().aval)}.` : 'Regarde les deux échelles : le plus grand nombre est le niveau le plus haut.', ok ? 'succes' : 'attention');
    },
    denivele(n, d) {
      if (!fixer(M.ecrireDenivele(o.m(), n, d), PAS_DE_SENS)) return false;
      const ok = o.m().denivele.juste;
      o.dire(ok ? 'Juste : dénivelé = niveau amont − niveau aval.' : 'Soustrais le niveau aval du niveau amont. Soustraire un nombre, c’est ajouter son opposé.', ok ? 'succes' : 'attention');
      return ok;
    },
    nouveaux: () => o.faire(M.nouveauxNiveaux),
  };
  return a;
}

const f2 = (q) => ecrire(q);
export default fabriquerKit({
  moteur: moteurRationnels,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ['poste-lire', 'Lire le niveau', Ruler, () => a.poste('lire'), m.poste === 'lire'],
    ['poste-crue', 'Crue et décrue', Waves, () => a.poste('crue'), m.poste === 'crue'],
    ['poste-duree', 'Vitesse × durée', Timer, () => a.poste('duree'), m.poste === 'duree'],
    ['poste-comparer', 'Comparer', Scale, () => a.poste('comparer'), m.poste === 'comparer'],
    '|',
    ['grad-moins', 'Moins de parts', Milestone, () => a.graduation(-1)],
    ['grad-plus', 'Plus de parts', Milestone, () => a.graduation(1)],
    '|',
    (m.poste === 'crue' || m.poste === 'duree') && ['lancer', 'Laisser venir l’eau', Droplets, a.lancer],
    ['nouveaux', 'Autres niveaux', RefreshCw, a.nouveaux],
  ],
  frise: ({ m, r }) =>
    ({
      lire: [`Chaque mètre est coupé en ${m.grad} part${m.grad > 1 ? 's' : ''}`, r.amontJuste ? 'l’eau de l’amont tombe juste sur une graduation' : 'l’eau tombe entre deux graduations : essaie un autre nombre de parts'],
      crue: [`L’eau va ${m.variation.n < 0 ? 'baisser' : 'monter'} de ${f2({ n: Math.abs(m.variation.n), d: m.variation.d })} m`, m.prevision ? `ta prévision : ${f2(m.prevision)} m` : `niveau actuel : ${f2(m.amont)} m ; écris ta prévision, puis laisse venir l’eau`],
      duree: [`${f2(m.vitesse)} m par jour pendant ${f2(m.duree)} jour`, m.prevision ? `ta prévision : ${f2(m.prevision)} m` : `niveau actuel : ${f2(m.amont)} m ; calcule d’abord vitesse × durée`],
      comparer: [`Amont ${f2(m.amont)} m, aval ${f2(m.aval)} m`, r.amontJuste && r.avalJuste ? `en parts égales : ${f2(enParts(m.amont, m.grad))} et ${f2(enParts(m.aval, m.grad))}` : 'cherche une graduation où les deux niveaux tombent juste'],
    })[m.poste],
  cartes: ({ m, r }) => [
    ['niveau', Ruler, 'Niveau amont', 'lu sur l’échelle de gauche', m.lecture?.juste || m.poste !== 'lire' ? `${f2(m.amont)} m` : 'à lire'],
    m.poste === 'comparer' && ['aval', Ruler, 'Niveau aval', 'échelle de droite', `${f2(m.aval)} m`],
    ['parts', Milestone, 'Une graduation', `mètre coupé en ${m.grad}`, `${f2({ n: 1, d: m.grad })} m`],
    (m.poste === 'crue' || m.poste === 'duree') && ['variation', MoveVertical, 'Variation', m.poste === 'duree' ? 'vitesse × durée' : 'choisie dans les réglages', m.poste === 'duree' ? `${f2(m.vitesse)} × ${f2(m.duree)}` : `${f2(m.variation)} m`],
    m.poste === 'comparer' && ['denivele', Scale, 'Dénivelé', 'amont − aval', m.denivele?.juste ? `${f2(r.denivele)} m` : 'à calculer'],
    ['previsions', Gauge, 'Prévisions justes', 'crues et décrues', `${m.crues.filter((c) => c.juste).length} sur ${m.crues.length}`],
  ],
  reglages: ({ m, a }) => (
    <>
      <p className="rg-label">Couper chaque mètre en</p>
      <Puces options={M.GRADUATIONS.map((g) => [g, String(g)])} valeur={m.grad} attribut="grad" onChange={a.graduer} />
      {m.poste === 'lire' && <SaisieFraction id="niveau" nom="Niveau amont" unite="m" bouton="Vérifier" geste="lire" onValide={a.lire} />}
      {m.poste === 'crue' && <SaisieFraction key={`v${f2(m.variation)}`} id="variation" nom={`Variation (${f2(m.variation)})`} unite="m" bouton="Choisir" geste="regler-variation" onValide={a.regler('variation')} />}
      {m.poste === 'duree' && (
        <>
          <SaisieFraction id="vitesse" nom={`Vitesse (${f2(m.vitesse)})`} unite="m/jour" bouton="Choisir" geste="regler-vitesse" onValide={a.regler('vitesse')} />
          <SaisieFraction id="duree" nom={`Durée (${f2(m.duree)})`} unite="jour" bouton="Choisir" geste="regler-duree" onValide={a.regler('duree')} />
        </>
      )}
      {(m.poste === 'crue' || m.poste === 'duree') && <SaisieFraction id="prevision" nom="Ma prévision" unite="m" bouton="Poser la pince rouge" geste="prevoir" onValide={a.prevoir} />}
      {m.poste === 'comparer' && (
        <>
          <p className="rg-label">{`${f2(m.amont)} … ${f2(m.aval)}`}</p>
          <Puces options={[['<', 'plus petit que <'], ['=', 'égal à ='], ['>', 'plus grand que >']]} valeur={m.signe} attribut="signe" onChange={a.signe} />
          <SaisieFraction id="denivele" nom="Dénivelé amont − aval" unite="m" bouton="Vérifier" geste="denivele" onValide={a.denivele} />
        </>
      )}
      <p className="gd-note">Laisse le dénominateur vide pour écrire un nombre entier. Un niveau sous le repère 0 est négatif.</p>
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'La droite des rationnels',
  schema: () => (
    <>
      <svg viewBox="0 0 220 90" className="gf-schema" role="img" aria-label="Droite graduée en quarts, de −2 à 2">
        <line x1="8" y1="50" x2="212" y2="50" stroke="#0a2257" />
        {Array.from({ length: 17 }, (_, i) => (
          <line key={i} x1={14 + i * 12} x2={14 + i * 12} y1={i % 4 ? 46 : 42} y2={i % 4 ? 54 : 58} stroke="#0a2257" />
        ))}
        {[-2, -1, 0, 1, 2].map((k) => (
          <text key={k} x={110 + k * 48} y="72" textAnchor="middle" fontSize="9">
            {ecrire({ n: k, d: 1 })}
          </text>
        ))}
        <circle cx="50" cy="50" r="3.5" fill="#c0392b" />
        <text x="50" y="34" textAnchor="middle" fontSize="9" fill="#c0392b">−5/4</text>
        <circle cx="146" cy="50" r="3.5" fill="#1553c1" />
        <text x="146" y="34" textAnchor="middle" fontSize="9" fill="#1553c1">3/4 = 6/8</text>
      </svg>
      <p className="gd-note">Pour ajouter ou comparer deux rationnels, on les écrit avec le même dénominateur : on coupe l’unité en parts qui conviennent aux deux. Pour multiplier, on multiplie les numérateurs entre eux et les dénominateurs entre eux.</p>
    </>
  ),
  libre: 'Mode libre : choisis les variations, prévois le niveau de l’eau et compare les deux côtés du barrage.',
});
