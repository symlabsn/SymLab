'use client';
// Kit « Le sel, la charrette et le puits » (PC 3e, P4).
import dynamic from 'next/dynamic';
import { Gauge, MoveHorizontal, Play, Ruler, Target, Timer, Zap } from 'lucide-react';
import { PISTES, joules, moteurTravail } from '@/lab-engine/models/travail/moteur';
import * as M from '@/lab-engine/models/travail/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../travail/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../travail/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['wagonnet', 'Pousser un wagonnet'], ['charrette', 'Tirer une charrette'], ['puits', 'Remonter l’eau du puits']];
const suivant = (l, x) => l[(l.indexOf(x) + 1) % l.length];
const VOIR = { wagonnet: 'wagonnet-sel', charrette: 'charrette-cheval', puits: 'puits-coupe' };

function gestes(o) {
  const regler = (p, quoi) => {
    const avant = o.m();
    const apres = M.regler(avant, p);
    if (Object.keys(p).every((k) => apres[k] === avant[k])) return;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
  };
  const piste = (v) => regler({ piste: v }, 'pistes-roulage');
  return {
    regler,
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    lancer(quoi) {
      o.faire(M.lancer);
      o.voir(typeof quoi === 'string' ? quoi : VOIR[o.m().poste]);
      o.dire(o.r().message, o.r().limite ? 'attention' : 'succes');
    },
    piste,
    pisteSuivante: () => piste(suivant(Object.keys(PISTES), o.m().piste)),
    sacSuivant: () => regler({ charge: o.m().charge >= 1000 ? 0 : o.m().charge + 100 }, 'sacs-mil'),
    moyen: (v) => regler({ moyen: v }, v === 'pompe' ? 'pompe-solaire' : 'puits-coupe'),
    vecteurs: () => o.ui({ vecteurs: o.extra().vecteurs === false }),
  };
}

export default fabriquerKit({
  moteur: moteurTravail,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a, extra }) => [
    ['lancer', m.lance ? 'Recommencer l’essai' : 'Lancer l’essai', Play, a.lancer, m.lance],
    '|',
    ['vecteurs', 'Vecteurs forces', MoveHorizontal, a.vecteurs, extra.vecteurs !== false],
  ],
  frise: ({ m, r }) => [{ wagonnet: 'La force favorise-t-elle le déplacement ?', charrette: 'De quoi dépend le travail du cheval ?', puits: 'Même travail, même puissance ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    const ok = m.lance && !r.limite;
    const v = (x) => (ok ? x : '?');
    return [
      ['force', Target, { wagonnet: 'Force de l’ouvrier', charrette: 'Traction du cheval', puits: m.moyen === 'pompe' ? 'Force de la pompe' : 'Force de la corde' }[m.poste], 'constante', `${fr(r.F)} N`],
      ['deplacement', Ruler, m.poste === 'puits' ? 'Hauteur' : 'Déplacement', 'du point d’application', v(`${fr(r.l, 1)} m`)],
      ['duree', Timer, 'Durée', 'lue au tableau de mesures', v(`${fr(r.t, 1)} s`)],
      ['travail', Zap, 'Travail de la force', ok ? `travail ${r.nature}` : 'lance l’essai', v(joules(r.W))],
      ['puissance', Gauge, 'Puissance moyenne', 'travail ÷ durée', v(`${fr(r.P)} W`)],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'wagonnet' && (
        <>
          <Choix id="sens" nom="Direction de la force" valeur={m.sens} options={[['avant', 'Vers l’avant'], ['oblique', 'En oblique (60°)'], ['cote', 'Perpendiculaire'], ['arriere', 'En sens contraire']]} onChange={(sens) => a.regler({ sens }, 'ouvrier-pousseur')} />
          <Curseur id="force" nom="Valeur de la force" valeur={m.force} texte={`${m.force} N`} min={5} max={M.FORCE_MAX} pas={5} onChange={(force) => a.regler({ force }, 'ouvrier-pousseur')} />
          <Curseur id="longueur" nom="Longueur de l’essai" valeur={m.longueur} texte={`${m.longueur} m`} min={2} max={10} pas={1} onChange={(longueur) => a.regler({ longueur }, 'bornes-distance')} />
        </>
      )}
      {m.poste === 'charrette' && (
        <>
          <Curseur id="charge" nom="Sacs de mil" valeur={m.charge} texte={`${m.charge / 50} sacs, ${m.charge} kg`} min={0} max={1000} pas={100} onChange={(charge) => a.regler({ charge }, 'sacs-mil')} />
          <Choix id="piste" nom="Piste" valeur={m.piste} options={Object.entries(PISTES)} onChange={a.piste} />
          <Curseur id="distance" nom="Distance" valeur={m.distance} texte={`${m.distance} m`} min={50} max={500} pas={50} onChange={(distance) => a.regler({ distance }, 'charrette-cheval')} />
          <Choix id="vitesse" nom="Allure du cheval" valeur={String(m.vitesse)} options={M.VITESSES.map((v) => [String(v), `${v >= 3 ? 'trot' : 'pas'}, ${fr(v, 1)} m/s`])} onChange={(v) => a.regler({ vitesse: Number(v) }, 'charrette-cheval')} />
        </>
      )}
      {m.poste === 'puits' && (
        <>
          <Choix id="moyen" nom="Moyen" valeur={m.moyen} options={Object.entries(M.MOYENS).map(([k, v]) => [k, v.nom])} onChange={a.moyen} />
          <Curseur id="eau" nom="Masse d’eau" valeur={m.eau} texte={`${m.eau} kg`} min={5} max={40} pas={5} onChange={(eau) => a.regler({ eau }, 'puits-coupe')} />
          <Curseur id="profondeur" nom="Profondeur du puits" valeur={m.profondeur} texte={`${m.profondeur} m`} min={5} max={30} pas={5} onChange={(profondeur) => a.regler({ profondeur }, 'puits-coupe')} />
          <Curseur id="allure" nom="Vitesse de l’eau" valeur={m.allure} texte={`${fr(m.allure, 1)} m/s`} min={0.2} max={2} pas={0.2} onChange={(allure) => a.regler({ allure }, 'puits-coupe')} />
          {m.moyen !== 'pompe' && <Choix id="mouvement" nom="Mouvement" valeur={m.mouvement} options={[['monter', 'Remonter le seau plein'], ['descendre', 'Redescendre le seau plein']]} onChange={(mouvement) => a.regler({ mouvement }, 'puits-coupe')} />}
        </>
      )}
    </>
  ),
  objet: (m) => VOIR[m.poste],
  schemaTitre: 'Moteur, nul ou résistant',
  schema: () => (
    <>
      <svg viewBox="0 0 220 112" className="gf-schema" role="img" aria-label="Le travail est moteur si la force a le sens du déplacement, nul si elle lui est perpendiculaire, résistant si elle a le sens contraire">
        {[[8, 'moteur', '#15803d', 1, 0], [82, 'nul', '#475569', 0, -1], [156, 'résistant', '#c9253a', -1, 0]].map(([x, nom, c, dx, dy]) => (
          <g key={nom}>
            <rect x={x + 14} y="40" width="28" height="20" rx="3" fill="#d9b98a" stroke="#7a4d26" strokeWidth="1.5" />
            <path d={`M${x + 28} 50l${dx * 26} ${dy * 30}`} stroke={c} strokeWidth="4" />
            <path d="M0 0L-9 -5V5Z" transform={`translate(${x + 28 + dx * 32} ${50 + dy * 36}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`} fill={c} />
            <path d={`M${x + 8} 72h36`} stroke="#0e7490" strokeWidth="2.5" />
            <path d="M0 0L-7 -4V4Z" transform={`translate(${x + 50} 72)`} fill="#0e7490" />
            <text x={x + 28} y="96" fontSize="12" fontWeight="700" textAnchor="middle" fill={c}>{nom}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Flèche bleu-vert : le déplacement. W = F × l si la force a la direction du déplacement ; P = W ÷ t.</p>
    </>
  ),
  libre: 'Mode libre : cherche deux essais très différents qui ont exactement le même travail.',
});
