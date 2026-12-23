/** Moteur « du tableau au graphique » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { SERIES, VERSION_MODELE_GRAPHIQUE, alignesOrigine, forme, hauteur, juste, serieCourante, valeur, type Forme, type Grandeur, type Graphique, type Pt, type Recipient, type Scene, type Serie } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatGraphique {
  perimetre: number;
  aire: number;
  hauteur: number;
  justes: Record<Serie, number>;
  faux: Record<Serie, number>;
  diagnostics: Diagnostic[];
}
export interface MesureGraphique {
  scene: Scene;
  cote: number;
  perimetre: number;
  aire: number;
  recipient: Recipient;
  minutes: number;
  hauteur: number;
  pasY: number;
  points: Record<Serie, (Pt & { juste: boolean })[]>;
  alignes: Record<Grandeur, boolean | null>;
  formes: Record<Serie, Forme | null>;
  texte: string;
}

const TOUTES = Object.keys(SERIES) as Serie[];
const fr = (x: number) => String(x).replace('.', ',');
const parSerie = <T>(f: (s: Serie) => T) => Object.fromEntries(TOUTES.map((s) => [s, f(s)])) as Record<Serie, T>;

export function resoudreGraphique(g: Graphique): ResultatGraphique {
  const compte = (ok: boolean) => parSerie((s) => g.points[s].filter((p) => juste(s, p) === ok).length);
  const faux = compte(false);
  const n = faux[serieCourante(g)];
  return {
    perimetre: valeur('perimetre', g.cote),
    aire: valeur('aire', g.cote),
    hauteur: hauteur(g.recipient, g.minutes),
    justes: compte(true),
    faux,
    diagnostics: n ? [{ code: 'point-faux', niveau: 'attention', message: `${n} point(s) ne correspondent pas au tableau (en rouge).`, composants: ['repere-gradue'] }] : [],
  };
}

const NOM_RECIPIENT: Record<Recipient, string> = { fut: 'fût vide au départ', entame: 'fût entamé', bassine: 'bassine' };
function decrire(g: Graphique, r: ResultatGraphique) {
  if (g.scene === 'carre') return `côté ${fr(g.cote)} cm : périmètre ${fr(r.perimetre)} cm, aire ${fr(r.aire)} cm² ; points justes : ${r.justes.aire} (aire), ${r.justes.perimetre} (périmètre)`;
  if (g.scene === 'bassin') return `${NOM_RECIPIENT[g.recipient]}, ${g.minutes} min de robinet : ${fr(r.hauteur)} cm d’eau ; points justes : ${r.justes[g.recipient]}`;
  return `tableau « ${g.libre.nomX} → ${g.libre.nomY} » : ${g.points.libre.length} point(s)`;
}

export const moteurGraphique: MoteurSimulation<Graphique, ResultatGraphique, MesureGraphique> = {
  id: 'tableau-graphique',
  version: VERSION_MODELE_GRAPHIQUE,
  resoudre: (montage) => ({ montage, resultat: resoudreGraphique(montage), evenements: [] }),
  mesurer: (g, r) => {
    const bons = (s: Serie) => g.points[s].filter((p) => juste(s, p));
    return {
      scene: g.scene,
      cote: g.cote,
      perimetre: r.perimetre,
      aire: r.aire,
      recipient: g.recipient,
      minutes: g.minutes,
      hauteur: r.hauteur,
      pasY: g.pasY,
      points: parSerie((s) => g.points[s].map((p) => ({ ...p, juste: juste(s, p) }))),
      alignes: { perimetre: alignesOrigine(bons('perimetre')), aire: alignesOrigine(bons('aire')) },
      formes: parSerie((s) => forme(bons(s))),
      texte: decrire(g, r),
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
