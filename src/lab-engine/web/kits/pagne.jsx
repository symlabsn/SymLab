'use client';
// Kit « Le pagne au pochoir » (Maths 3e, G7).
import dynamic from 'next/dynamic';
import { Copy, Eraser, FlipHorizontal2, Move, Paintbrush, Ruler, Shapes } from 'lucide-react';
import { CONFIGS, decrire, moteurPagne } from '@/lab-engine/models/pagne/moteur';
import * as M from '@/lab-engine/models/pagne/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../pagne/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../pagne/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['trouver', 'Retrouver la transformation'], ['deux', 'Deux symétries de suite'], ['rosace', 'Imprimer une rosace']];
const TYPES = [['translation', 'Translation'], ['symetrie', 'Symétrie axiale'], ['rotation', 'Rotation'], ['centrale', 'Symétrie centrale']];

function gestes(o) {
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    enigme: (i) => o.faire((m) => M.choisirEnigme(m, Number(i))),
    regler: (r) => o.faire((m) => M.regler(m, r)),
    appliquer() {
      o.faire(M.appliquer);
      const m = o.m();
      o.voir('pochoir');
      if (M.reussi(m)) return o.dire(o.r().message, 'succes');
      const [f, c] = [M.transformer(M.departDe(m), m.essai), M.transformer(M.departDe(m), M.ENIGMES[m.enigme].t)];
      o.dire(f.m !== c.m ? (c.m === -1 ? 'L’image cherchée est retournée : il faut une symétrie axiale.' : 'L’image cherchée n’est pas retournée : ce n’est pas une symétrie axiale.') : Math.abs(((f.a - c.a + 540) % 360) - 180) > 1e-6 ? 'L’orientation n’est pas la bonne.' : 'Bonne orientation, mais pas la bonne place.', 'attention');
    },
    config: (c) => o.faire((m) => M.choisirConfig(m, c)),
    deux: (r) => o.faire((m) => M.reglerDeux(m, r)),
    symetrie() {
      o.faire(M.symetrie);
      const m = o.m();
      o.voir(m.config === 'centres' ? 'broche-centre' : 'regles-axes');
      o.dire(o.r().message, 'info');
    },
    effacer: () => o.faire(M.effacer),
    nature: (t) => o.ui({ nature: t }),
    repondre(v) {
      const m = o.m();
      const t = o.extra().nature ?? 'translation';
      if (m.etapes < 2) return o.dire('Applique d’abord les deux symétries.', 'attention'), false;
      if (!Number.isFinite(v) && t !== 'centrale') return o.dire('Écris la longueur en cases, ou l’angle en degrés.', 'attention'), false;
      const ok = M.juste(m, t, v);
      o.faire((k) => M.repondre(k, t, v));
      const type = M.composee(m).type;
      o.dire(ok ? `Juste : ${decrire(M.composee(m))}.` : t !== type && !(m.config === 'secants' && t === 'rotation') ? 'Ce n’est pas la bonne nature : compare l’orientation du premier et du dernier oiseau.' : m.config === 'secants' ? 'Bonne nature. Compare l’angle AIA″ et l’angle des deux axes.' : 'Bonne nature. Compte les cases de A à A″.', ok ? 'succes' : 'attention');
      return ok;
    },
    alpha: (v) => o.faire((m) => M.reglerAlpha(m, v)),
    tourner() {
      o.faire(M.tourner);
      o.voir('encre-textile');
      o.dire(o.r().message, M.fermee(o.m()) ? 'succes' : 'info');
    },
  };
}

export default fabriquerKit({
  moteur: moteurPagne,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    ({
      trouver: [['appliquer', 'Déplacer le pochoir', Move, a.appliquer], ['effacer', 'Effacer', Eraser, a.effacer, false, !m.essai]],
      deux: [['symetrie', m.etapes ? 'Seconde symétrie' : 'Première symétrie', FlipHorizontal2, a.symetrie, false, m.etapes > 1], ['effacer', 'Recommencer', Eraser, a.effacer, false, !m.etapes]],
      rosace: [['tourner', 'Tourner et imprimer', Copy, a.tourner, false, M.fermee(m) || m.copies >= 12], ['effacer', 'Recommencer', Eraser, a.effacer, false, m.copies < 2]],
    })[m.mode],
  frise: ({ m, r }) => [{ trouver: `${M.ENIGMES[m.enigme].nom} : quelle transformation mène de A à A′ ?`, deux: `${CONFIGS[m.config]} : ${m.config === 'secants' ? `${fr(m.theta)}°` : `${fr(m.ecart)} cases`}`, rosace: `Rosace : ${fr(m.alpha)}° entre deux oiseaux` }[m.mode], r.message],
  cartes: ({ m }) =>
    m.mode === 'trouver'
      ? [['choix', Shapes, 'Transformation choisie', 'tes réglages', decrire(M.choisie(m))], ['etat', Paintbrush, 'Superposition', 'essai et image', m.essai ? (M.reussi(m) ? 'exacte' : 'non') : 'à essayer']]
      : m.mode === 'deux'
        ? [['ecart', Ruler, m.config === 'secants' ? 'Angle des axes' : m.config === 'centres' ? 'Distance PR' : 'Écart des axes', 'réglage', m.config === 'secants' ? `${fr(m.theta)}°` : `${fr(m.ecart)} cases`], ['etapes', FlipHorizontal2, 'Symétries appliquées', 'dans l’ordre', `${m.etapes} sur 2`], ['unique', Shapes, 'Transformation unique', 'ta réponse', m.trouve ? decrire(M.composee(m)) : 'à trouver']]
        : [['copies', Copy, 'Oiseaux imprimés', 'autour de I', fr(m.copies)], ['total', Ruler, 'Angle parcouru', 'nombre × angle', `${fr(m.copies * m.alpha)}°`]],
  reglages: ({ m, a, extra }) => (
    <>
      <Choix id="mode" nom="Travail" valeur={m.mode} options={MODES} onChange={a.mode} />
      {m.mode === 'trouver' && (
        <>
          <Choix id="enigme" nom="Pagne" valeur={String(m.enigme)} options={M.ENIGMES.map((e, i) => [String(i), e.nom])} onChange={a.enigme} />
          <Choix id="type" nom="Transformation" valeur={m.type} options={TYPES} onChange={(type) => a.regler({ type })} />
          {m.type === 'translation' ? (
            <>
              <Curseur id="ux" nom="Vecteur : x" valeur={m.u[0]} texte={fr(m.u[0])} min={-10} max={10} pas={0.5} onChange={(v) => a.regler({ u: [v, m.u[1]] })} />
              <Curseur id="uy" nom="Vecteur : y" valeur={m.u[1]} texte={fr(m.u[1])} min={-7} max={7} pas={0.5} onChange={(v) => a.regler({ u: [m.u[0], v] })} />
            </>
          ) : (
            <>
              <Curseur id="cx" nom={m.type === 'symetrie' ? 'Point de l’axe : x' : 'Centre : x'} valeur={m.c[0]} texte={fr(m.c[0])} min={-7} max={7} pas={0.5} onChange={(v) => a.regler({ c: [v, m.c[1]] })} />
              <Curseur id="cy" nom={m.type === 'symetrie' ? 'Point de l’axe : y' : 'Centre : y'} valeur={m.c[1]} texte={fr(m.c[1])} min={-5} max={5} pas={0.5} onChange={(v) => a.regler({ c: [m.c[0], v] })} />
            </>
          )}
          {m.type === 'rotation' && <Curseur id="angle" nom="Angle (+ : sens contraire des aiguilles)" valeur={m.angle} texte={`${fr(m.angle)}°`} min={-180} max={180} pas={15} onChange={(angle) => a.regler({ angle })} />}
          {m.type === 'symetrie' && <Curseur id="phi" nom="Inclinaison de l’axe" valeur={m.phi} texte={`${fr(m.phi)}°`} min={0} max={165} pas={15} onChange={(phi) => a.regler({ phi })} />}
        </>
      )}
      {m.mode === 'deux' && (
        <>
          <Choix id="config" nom="Symétries" valeur={m.config} options={Object.entries(CONFIGS)} onChange={a.config} />
          {m.config === 'secants' ? <Curseur id="theta" nom="Angle des axes" valeur={m.theta} texte={`${fr(m.theta)}°`} min={15} max={90} pas={15} onChange={(theta) => a.deux({ theta })} /> : <Curseur id="ecart" nom={m.config === 'centres' ? 'Distance PR' : 'Écart des axes'} valeur={m.ecart} texte={`${fr(m.ecart)} cases`} min={1.5} max={5} pas={0.5} onChange={(ecart) => a.deux({ ecart })} />}
          <Choix id="nature" nom="Transformation unique" valeur={extra.nature ?? 'translation'} options={TYPES} onChange={a.nature} />
          <Saisie champs={[['valeur', 'Longueur (cases) ou angle (°)', 'decimal']]} bouton="Vérifier" geste="verifier" onValide={(v) => a.repondre(lire(v.valeur))} />
        </>
      )}
      {m.mode === 'rosace' && <Curseur id="alpha" nom="Angle entre deux oiseaux" valeur={m.alpha} texte={`${fr(m.alpha)}°`} min={15} max={180} pas={15} onChange={a.alpha} />}
    </>
  ),
  objet: (m) => ({ trouver: 'pochoir', deux: m.config === 'centres' ? 'broche-centre' : 'regles-axes', rosace: 'broche-centre' })[m.mode],
  schemaTitre: 'Deux symétries en une',
  schema: () => (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Deux symétries d’axes parallèles donnent une translation">
        <path d="M78 8V84M128 8V84" stroke="#d9a441" strokeWidth="3" />
        <g fill="#1c3f94"><path d="M20 60V26L42 60Z" /></g>
        <g fill="#9aa8be"><path d="M136 60V26L114 60Z" transform="translate(0 0)" /></g>
        <g fill="#17683c"><path d="M120 60V26L142 60Z" transform="translate(0 0)" opacity=".9" /></g>
        <path d="M20 94H116" stroke="#1f9a55" strokeWidth="3" />
        <path d="M124 94l-10-5v10z" fill="#1f9a55" />
        <text x="68" y="108" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1f7a45">2 × écart</text>
        <text x="103" y="20" fontSize="11" fontWeight="700" textAnchor="middle" fill="#7a4a9e">écart</text>
      </svg>
      <p className="gd-note">Axes parallèles : translation du double de l’écart. Axes sécants : rotation du double de l’angle.</p>
    </>
  ),
  libre: 'Mode libre : invente une énigme ou change l’angle de la rosace.',
});
