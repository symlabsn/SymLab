'use client';
// Kit « Des charges en mouvement » (PC 3e, P5).
import dynamic from 'next/dynamic';
import { ArrowDownToLine, Droplets, Eye, Hand, Magnet, MoveHorizontal, Power, Ruler, Sparkles, Timer, Zap } from 'lucide-react';
import { NOM_INTER, moteurElectrisation, scientifique } from '@/lab-engine/models/electrisation/moteur';
import * as M from '@/lab-engine/models/electrisation/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../electrisation/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../electrisation/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['frotter', 'Frotter une baguette'], ['interaction', 'Deux baguettes chargées'], ['electroscope', 'Conducteur ou isolant ?'], ['solutions', 'Courant dans une solution']];
const suivant = (l, x) => l[(l.indexOf(x) + 1) % l.length];
const VOIR = { frotter: 'baguettes-essai', interaction: 'etrier-fil', electroscope: 'electroscopes-paire', solutions: 'cuve-electrodes' };

function gestes(o) {
  const regler = (p, quoi) => {
    const avant = o.m();
    const apres = M.regler(avant, p);
    if (Object.keys(p).every((k) => apres[k] === avant[k])) return;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
  };
  const dire = (ton = 'info') => o.dire(o.r().message, ton);
  const barreau = (v) => {
    regler({ barreau: v }, 'barreaux-essai');
    if (o.m().apport) dire();
  };
  const solution = (v) => {
    regler({ solution: v }, 'solutions-essai');
    if (o.m().ferme) dire();
  };
  const fermer = () => {
    o.faire((m) => ({ ...m, ferme: !m.ferme }));
    o.voir('cuve-electrodes');
    if (o.m().ferme) dire(o.r().circuit.I ? 'succes' : 'info');
  };
  return {
    regler,
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    frotter() {
      o.faire(M.frotter);
      o.voir('chiffons-essai');
      if (o.m().frottements === 2 || o.m().frottements === 20) dire();
    },
    approcher() {
      o.faire((m) => ({ ...m, pres: !m.pres }));
      o.voir('confettis-papier');
      if (o.m().pres) o.dire(o.r().colles ? `${o.r().colles} confettis sautent sur la baguette : elle les attire à distance.` : 'Rien ne bouge : la baguette n’est pas assez chargée.', o.r().colles ? 'succes' : 'attention');
    },
    neutraliser: () => regler({ frottements: 0, pres: false }, 'baguettes-essai'),
    baguetteSuivante: () => regler({ baguette: suivant(Object.keys(M.BAGUETTES), o.m().baguette) }, 'baguettes-essai'),
    suspendre: (v) => (regler({ suspendue: v, reponse: '' }, 'etrier-fil'), dire()),
    approchee: (v) => (regler({ approchee: v }, 'etrier-fil'), dire()),
    charger(s) {
      o.faire((m) => ({ ...m, apport: s }));
      o.voir('electroscopes-paire');
      dire(s ? 'succes' : 'info');
    },
    barreau,
    barreauSuivant: () => barreau(suivant(Object.keys(M.BARREAUX), o.m().barreau)),
    solution,
    solutionSuivante: () => solution(suivant(Object.keys(M.SOLUTIONS), o.m().solution)),
    fermer,
    loupe: () => {
      o.ui({ loupe: o.extra().loupe === false });
      o.voir('loupe-charges');
    },
  };
}

export default fabriquerKit({
  moteur: moteurElectrisation,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a, extra }) => [
    ...{
      frotter: [['frotter', 'Frotter', Sparkles, a.frotter], ['approcher', m.pres ? 'Éloigner des confettis' : 'Approcher des confettis', ArrowDownToLine, a.approcher, m.pres], ['neutraliser', 'Décharger avec la main', Hand, a.neutraliser]],
      interaction: [],
      electroscope: [['moins', 'Toucher avec l’ébonite (−)', Zap, () => a.charger(-1), m.apport < 0], ['plus', 'Toucher avec le verre (+)', Zap, () => a.charger(1), m.apport > 0], ['doigt', 'Décharger avec le doigt', Hand, () => a.charger(0)]],
      solutions: [['fermer', m.ferme ? 'Ouvrir le circuit' : 'Fermer le circuit', Power, a.fermer, m.ferme]],
    }[m.poste],
    ['loupe', 'Vue des charges', Eye, a.loupe, extra.loupe !== false],
  ],
  frise: ({ m, r }) => [{ frotter: 'D’où viennent les charges ?', interaction: 'Attraction ou répulsion ?', electroscope: 'Les charges peuvent-elles traverser ?', solutions: 'Qui transporte le courant ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'frotter') return [['baguette', Zap, 'Charge de la baguette', `${m.frottements} allers-retours`, `${fr(r.Q, 1)} nC`], ['chiffon', Zap, 'Charge du chiffon', 'opposée', `${fr(-r.Q || 0, 1)} nC`], ['electrons', MoveHorizontal, 'Électrons transférés', r.Q === 0 ? 'aucun' : r.Q < 0 ? 'chiffon → baguette' : 'baguette → chiffon', r.milliards ? `${fr(r.milliards)} milliards` : '0']];
    if (m.poste === 'interaction') return [['effet', Magnet, 'Effet observé', `${NOM_INTER[m.suspendue]} suspendue`, r.inter.effet === 'repulsion' ? 'répulsion' : 'attraction'], ['distance', Ruler, 'Distance', 'entre les bouts frottés', `${m.distance} cm`], ['force', MoveHorizontal, 'Force électrique', 'sur chaque baguette', `${fr(r.inter.F, 2)} mN`]];
    if (m.poste === 'electroscope') return [['gauche', Zap, 'Feuilles de gauche', 'écart de chaque feuille', `${M.ecart(r.electro[0])}°`], ['droite', Zap, 'Feuilles de droite', 'écart de chaque feuille', `${M.ecart(r.electro[1])}°`], ['barreau', Ruler, 'Barreau', 'posé sur les plateaux', M.BARREAUX[m.barreau].nom]];
    return [['intensite', Zap, 'Intensité', 'ampèremètre', `${fr(r.circuit.I * 1000)} mA`], ['quantite', Timer, 'Quantité d’électricité', `Q = I × t, en ${m.duree} s`, `${fr(r.circuit.Q, 2)} C`], ['nombre', Droplets, 'Électrons dans le fil', `en ${m.duree} s`, scientifique(r.circuit.n)]];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'frotter' && (
        <>
          <Choix id="baguette" nom="Baguette" valeur={m.baguette} options={Object.entries(M.BAGUETTES).map(([k, v]) => [k, v.nom])} onChange={(baguette) => a.regler({ baguette }, 'baguettes-essai')} />
          <Choix id="chiffon" nom="Chiffon" valeur={m.chiffon} options={Object.entries(M.CHIFFONS)} onChange={(chiffon) => a.regler({ chiffon }, 'chiffons-essai')} />
          <Choix id="air" nom="Air de la salle" valeur={m.air} options={[['sec', 'Sec (harmattan)'], ['humide', 'Humide (hivernage)']]} onChange={(air) => a.regler({ air })} />
        </>
      )}
      {m.poste === 'interaction' && (
        <>
          <Choix id="suspendue" nom="Baguette suspendue" valeur={m.suspendue} options={Object.entries(NOM_INTER)} onChange={a.suspendre} />
          <Choix id="approchee" nom="Baguette approchée" valeur={m.approchee} options={[['ebonite', NOM_INTER.ebonite], ['verre', NOM_INTER.verre]]} onChange={a.approchee} />
          <Curseur id="distance" nom="Distance" valeur={m.distance} texte={`${m.distance} cm`} min={4} max={20} pas={1} onChange={(distance) => a.regler({ distance }, 'etrier-fil')} />
          {m.suspendue === 'mystere' && <Choix id="reponse" nom="Signe de la baguette mystère" valeur={m.reponse} options={[['', 'Je cherche encore'], ['+', 'Positif (+)'], ['-', 'Négatif (−)']]} onChange={(reponse) => a.regler({ reponse })} />}
        </>
      )}
      {m.poste === 'electroscope' && <Choix id="barreau" nom="Barreau entre les plateaux" valeur={m.barreau} options={Object.entries(M.BARREAUX).map(([k, v]) => [k, v.nom])} onChange={a.barreau} />}
      {m.poste === 'solutions' && (
        <>
          <Choix id="solution" nom="Solution" valeur={m.solution} options={Object.entries(M.SOLUTIONS).map(([k, v]) => [k, v.nom])} onChange={a.solution} />
          <Curseur id="duree" nom="Durée de passage du courant" valeur={m.duree} texte={`${m.duree} s`} min={10} max={300} pas={10} onChange={(duree) => a.regler({ duree }, 'cuve-electrodes')} />
        </>
      )}
    </>
  ),
  objet: (m) => VOIR[m.poste],
  schemaTitre: 'Deux sortes de charges',
  schema: () => (
    <>
      <svg viewBox="0 0 220 108" className="gf-schema" role="img" aria-label="Deux charges de même signe se repoussent, deux charges de signes contraires s’attirent">
        {[[26, '+', '+', -1], [62, '−', '−', -1], [98, '+', '−', 1]].map(([y, p, q, s]) => (
          <g key={y} transform={`translate(0 ${y - 10})`}>
            {[[78, p, -1], [142, q, 1]].map(([x, t, c]) => (
              <g key={x}>
                <circle cx={x} cy="0" r="12" fill={t === '+' ? '#d2281e' : '#1f6fe0'} />
                <text x={x} y="6" fontSize="18" fontWeight="800" textAnchor="middle" fill="#ffffff">{t}</text>
                <path d={`M${x + (s < 0 ? c * 15 : -c * 15)} 0h${s < 0 ? c * 18 : -c * 10}`} stroke="#e8590c" strokeWidth="3" />
                <path d="M0 0L-8 -5V5Z" fill="#e8590c" transform={`translate(${x + (s < 0 ? c * 39 : -c * 30)} 0) rotate(${(s < 0 ? c : -c) > 0 ? 0 : 180})`} />
              </g>
            ))}
          </g>
        ))}
      </svg>
      <p className="gd-note">Même signe : répulsion. Signes contraires : attraction. Seuls les électrons (−) passent d’un corps à l’autre.</p>
    </>
  ),
  libre: 'Mode libre : compare l’effet de l’air sec et de l’air humide, puis classe toutes les solutions.',
});
