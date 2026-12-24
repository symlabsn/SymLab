'use client';
// Kit « Tirer, pousser, équilibrer » (PC 3e, P3).
import dynamic from 'next/dynamic';
import { ArrowUpDown, Footprints, Hand, Magnet, MoveHorizontal, Ruler, Scale, Target, Weight } from 'lucide-react';
import { SURFACES, moteurForces } from '@/lab-engine/models/forces/moteur';
import * as M from '@/lab-engine/models/forces/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../forces/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../forces/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['suspendre', 'Suspendre ou poser'], ['plaque', 'Plaque et deux fils'], ['pousser', 'Pousser une armoire'], ['aimants', 'Deux objets en interaction']];
const suivant = (l, x) => l[(l.indexOf(x) + 1) % l.length];
const TROUS = [['haut', 'trou du haut'], ['milieu', 'trou du milieu'], ['bas', 'trou du bas']];

function gestes(o) {
  const regler = (p, quoi) => {
    const avant = o.m();
    const apres = M.regler(avant, p);
    if (Object.keys(p).every((k) => apres[k] === avant[k])) return;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
  };
  const dire = (ton = 'info') => o.dire(o.r().message, ton);
  const objet = (v) => {
    regler({ objet: v }, 'objets-peser');
    dire();
  };
  const masse = (c, g) => {
    o.faire((m) => M.charger(m, c, g));
    o.voir('poulies-masses');
    if (o.m().lachee) dire(o.r().equilibre ? 'succes' : 'attention');
  };
  return {
    regler,
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    objet,
    objetSuivant: () => objet(suivant(Object.keys(M.OBJETS), o.m().objet)),
    poser: () => (regler({ traction: 0 }, 'balance-newtons'), dire()),
    suspendre: () => (regler({ traction: M.poids(o.m()) + 6 }, 'dynamometre-50'), dire()),
    trou(c, t) {
      o.faire((m) => M.percer(m, c, t));
      o.voir('plaque-polystyrene');
    },
    masse,
    masseSuivante: (c) => masse(c, o.m().masses[c] >= 300 ? 50 : o.m().masses[c] + 50),
    lacher() {
      o.faire((m) => ({ ...m, lachee: true }));
      o.voir('plaque-polystyrene');
      dire(o.r().equilibre ? 'succes' : 'attention');
    },
    tenir: () => o.faire((m) => ({ ...m, lachee: false })),
    force(v) {
      const avant = o.r().armoire.etat;
      regler({ force: v }, 'armoire-livres');
      const e = o.r().armoire.etat;
      if (e !== avant) dire(e === 'bascule' ? 'attention' : 'info');
    },
    surface: (v) => (regler({ surface: v }, 'sols-essai'), dire()),
    solSuivant: () => (regler({ surface: suivant(Object.keys(SURFACES), o.m().surface) }, 'sols-essai'), dire()),
    replacer: () => regler({ force: 0 }),
    couple: (v) => (regler({ couple: v }, 'aimants-bille'), dire()),
    vecteurs: () => o.ui({ vecteurs: o.extra().vecteurs === false }),
  };
}

export default fabriquerKit({
  moteur: moteurForces,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a, extra }) => [
    ...{
      suspendre: [['poser', 'Poser l’objet', Scale, a.poser, m.traction === 0], ['suspendre', 'Suspendre l’objet', ArrowUpDown, a.suspendre, m.traction >= M.poids(m)]],
      plaque: [['lacher', m.lachee ? 'Tenir la plaque' : 'Lâcher la plaque', Hand, m.lachee ? a.tenir : a.lacher, m.lachee]],
      pousser: [['replacer', 'Arrêter de pousser', Footprints, a.replacer]],
      aimants: [],
    }[m.poste],
    ['vecteurs', 'Vecteurs forces', MoveHorizontal, a.vecteurs, extra.vecteurs !== false],
  ],
  frise: ({ m, r }) => [{ suspendre: 'Qui porte l’objet ?', plaque: 'Quand deux forces se compensent-elles ?', pousser: 'Où faut-il appuyer ?', aimants: 'Qui attire qui ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    const a = r.appui;
    if (m.poste === 'suspendre') return [['fil', ArrowUpDown, 'Force du fil', 'lue sur le dynamomètre', `${fr(a.T)} N`], ['plateau', Scale, 'Force du plateau', 'lue sur la balance', `${fr(a.R)} N`], ['somme', Weight, 'Fil + plateau', 'les deux vers le haut', `${fr(a.T + a.R)} N`]];
    if (m.poste === 'plaque') return [['f1', Weight, 'Fil gauche F₁', `masse de ${m.masses.gauche} g`, `${fr(r.F1, 1)} N`], ['f2', Weight, 'Fil droit F₂', `masse de ${m.masses.droite} g`, `${fr(r.F2, 1)} N`], ['droite', Ruler, 'Même droite d’action', 'observée', r.alignees ? 'oui' : 'non']];
    if (m.poste === 'pousser') return [['poussee', Target, 'Poussée F', `à ${m.hauteur} cm du sol`, `${fr(m.force)} N`], ['frottement', Footprints, 'Frottement f', 'vers l’arrière', `${fr(r.armoire.f)} N`], ['poids', Weight, 'Poids P', `armoire et ${m.charge} kg de livres`, `${fr(r.armoire.P)} N`]];
    return [['distance', Ruler, 'Distance', 'lue sur la règle', `${fr(m.distance, 1)} cm`], ['capteur1', Magnet, 'Capteur de gauche', 'force subie', `${fr(r.F, 2)} N`], ['capteur2', Magnet, 'Capteur de droite', 'force subie', `${fr(r.F, 2)} N`]];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'suspendre' && (
        <>
          <Choix id="objet" nom="Objet" valeur={m.objet} options={Object.entries(M.OBJETS).map(([k, v]) => [k, v.nom])} onChange={a.objet} />
          <Curseur id="traction" nom="Monter le dynamomètre" valeur={m.traction} texte={m.traction <= M.poids(m) ? `tire avec ${m.traction} N` : 'objet soulevé'} min={0} max={50} pas={1} onChange={(traction) => a.regler({ traction }, 'dynamometre-50')} />
        </>
      )}
      {m.poste === 'plaque' && (
        <>
          <Choix id="trouGauche" nom="Fil gauche" valeur={m.trous.gauche} options={TROUS} onChange={(t) => a.trou('gauche', t)} />
          <Choix id="trouDroite" nom="Fil droit" valeur={m.trous.droite} options={TROUS} onChange={(t) => a.trou('droite', t)} />
          <Curseur id="masseGauche" nom="Masse à gauche" valeur={m.masses.gauche} texte={`${m.masses.gauche} g`} min={50} max={300} pas={50} onChange={(g) => a.masse('gauche', g)} />
          <Curseur id="masseDroite" nom="Masse à droite" valeur={m.masses.droite} texte={`${m.masses.droite} g`} min={50} max={300} pas={50} onChange={(g) => a.masse('droite', g)} />
          <Curseur id="poulie" nom="Poulie droite, par rapport à la gauche" valeur={m.poulie} texte={m.poulie === 0 ? 'même hauteur' : `${Math.abs(m.poulie)} cm plus ${m.poulie > 0 ? 'haut' : 'bas'}`} min={-30} max={30} pas={5} onChange={(poulie) => a.regler({ poulie }, 'poulies-masses')} />
        </>
      )}
      {m.poste === 'pousser' && (
        <>
          <Curseur id="force" nom="Valeur de la poussée" valeur={m.force} texte={`${m.force} N`} min={0} max={M.FORCE_MAX} pas={10} onChange={a.force} />
          <Curseur id="hauteur" nom="Hauteur du point d’application" valeur={m.hauteur} texte={`${m.hauteur} cm`} min={20} max={180} pas={10} onChange={(hauteur) => a.regler({ hauteur }, 'armoire-livres')} />
          <Choix id="sens" nom="Direction de la poussée" valeur={m.sens} options={[['horizontale', 'Horizontale'], ['haut', 'Vers le haut (30°)'], ['bas', 'Vers le bas (30°)']]} onChange={(sens) => a.regler({ sens }, 'armoire-livres')} />
          <Choix id="surface" nom="Sol" valeur={m.surface} options={Object.entries(SURFACES)} onChange={a.surface} />
          <Curseur id="charge" nom="Livres dans l’armoire" valeur={m.charge} texte={`${m.charge} kg`} min={0} max={40} pas={10} onChange={(charge) => a.regler({ charge }, 'armoire-livres')} />
        </>
      )}
      {m.poste === 'aimants' && (
        <>
          <Choix id="couple" nom="Objets face à face" valeur={m.couple} options={Object.entries(M.COUPLES).map(([k, v]) => [k, v.nom])} onChange={a.couple} />
          <Curseur id="distance" nom="Distance" valeur={m.distance} texte={`${fr(m.distance, 1)} cm`} min={1} max={10} pas={0.5} onChange={(distance) => a.regler({ distance }, 'aimants-bille')} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ suspendre: 'dynamometre-50', plaque: 'plaque-polystyrene', pousser: 'armoire-livres', aimants: 'capteurs-force' })[m.poste],
  schemaTitre: 'Quatre caractéristiques d’une force',
  schema: () => (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Une force a un point d’application, une direction, un sens et une valeur">
        <rect x="24" y="46" width="66" height="44" rx="4" fill="#d9b98a" stroke="#7a4d26" strokeWidth="2" />
        <path d="M6 90H214" stroke="#5b6b86" strokeWidth="2" />
        <path d="M90 68H210" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M90 68H156" stroke="#e8590c" strokeWidth="5" />
        <path d="M170 68L152 60V76Z" fill="#e8590c" />
        <circle cx="90" cy="68" r="6" fill="#e8590c" />
        <text x="92" y="42" fontSize="11" fontWeight="700" fill="#c2410c">point d’application</text>
        <path d="M100 46L92 60" stroke="#c2410c" strokeWidth="1.5" />
        <text x="128" y="60" fontSize="11" fontWeight="700" textAnchor="middle" fill="#e8590c">F = 30 N</text>
        <text x="214" y="86" fontSize="11" fontWeight="700" textAnchor="end" fill="#475569">direction</text>
      </svg>
      <p className="gd-note">La flèche part du point d’application ; elle suit la direction et le sens de la force ; sa longueur donne la valeur, à l’échelle choisie.</p>
    </>
  ),
  libre: 'Mode libre : cherche des situations où un objet reste au repos alors que plusieurs forces agissent sur lui.',
});
