/** Moteur « multiples et diviseurs » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_DIVISEURS, barre, carrelage, departs, feuilles, fini, grille, heure, marques, produit, rangement, type Diviseurs, type Scene } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatDiviseurs {
  lignes: number;
  reste: number;
  rectangle: boolean;
  nL: number;
  nl: number;
  entiers: number;
  resteL: number;
  restel: number;
  exact: boolean;
  /** Grille : nombres marqués par toutes les tables choisies, ou nombres restants du crible. */
  retenus: number[];
  /** Arbre : facteurs au bout des branches ; `complet` quand ils sont tous premiers. */
  facteurs: number[];
  complet: boolean;
  ecriture: string;
  departA: boolean;
  departB: boolean;
  ensemble: boolean;
  diagnostics: Diagnostic[];
}

export interface MesureDiviseurs {
  scene: Scene;
  n: number;
  colonnes: number;
  lignes: number;
  reste: number;
  rectangle: boolean;
  L: number;
  l: number;
  c: number;
  nL: number;
  nl: number;
  entiers: number;
  resteL: number;
  restel: number;
  exact: boolean;
  tables: number[];
  crible: boolean;
  retenus: number[];
  nombre: number;
  facteurs: number[];
  complet: boolean;
  a: number;
  b: number;
  minute: number;
  ensemble: boolean;
  texte: string;
}

export function resoudreDiviseurs(d: Diviseurs): ResultatDiviseurs {
  const j = rangement(d);
  const k = carrelage(d);
  const f = feuilles(d).map((x) => x.v);
  const dep = departs(d);
  const diagnostics: Diagnostic[] = [];
  if (d.scene === 'carrelage' && !k.exact) diagnostics.push({ code: 'chute', niveau: 'info', message: `Il faudrait couper des carreaux : il reste ${k.resteL} cm sur la longueur et ${k.restel} cm sur la largeur.`, composants: ['carreaux'] });
  return {
    ...j,
    ...k,
    retenus: d.crible ? grille.filter((x) => !barre(d, x)) : d.tables.length ? grille.filter((x) => marques(d, x).length === d.tables.length) : [],
    facteurs: f,
    complet: fini(d),
    ecriture: `${d.noeuds[0].v} = ${produit(f)}`,
    departA: dep.A,
    departB: dep.B,
    ensemble: dep.ensemble,
    diagnostics,
  };
}

const et = (l: number[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : String(l[0] ?? ''));

function texte(d: Diviseurs, r: ResultatDiviseurs): string {
  switch (d.scene) {
    case 'jetons':
      return `${d.n} oranges en lignes de ${d.colonnes} : ${d.n} = ${d.colonnes} × ${r.lignes} + ${r.reste}${r.rectangle ? ' (rectangle)' : ''}`;
    case 'carrelage':
      return `plateau ${d.L} cm × ${d.l} cm, carreaux de ${d.c} cm : ${r.nL} × ${r.nl} = ${r.entiers} carreaux entiers, chute ${r.resteL} cm et ${r.restel} cm${r.exact ? ' (tombe juste)' : ''}`;
    case 'grille':
      if (!d.tables.length) return 'grille de 1 à 100, aucune table choisie';
      if (d.crible) return `crible : multiples de ${et(d.tables)} barrés, il reste ${r.retenus.length} nombres`;
      return `multiples de ${et(d.tables)} jusqu’à 100 : ${r.retenus.length}${r.retenus.length ? `, le premier est ${r.retenus[0]}` : ''}`;
    case 'facteurs':
      return `${r.ecriture}${r.complet ? ' (facteurs premiers)' : ' (à continuer)'}`;
    default:
      return `ligne A toutes les ${d.a} min, ligne B toutes les ${d.b} min : à ${heure(d.minute)} (minute ${d.minute}), ${r.ensemble ? 'les deux cars partent ensemble' : r.departA ? 'le car A part seul' : r.departB ? 'le car B part seul' : 'aucun départ'}`;
  }
}

export const moteurDiviseurs: MoteurSimulation<Diviseurs, ResultatDiviseurs, MesureDiviseurs> = {
  id: 'jetons-diviseurs',
  version: VERSION_MODELE_DIVISEURS,
  resoudre: (montage) => ({ montage, resultat: resoudreDiviseurs(montage), evenements: [] }),
  mesurer: (d, r) => ({
    scene: d.scene,
    n: d.n,
    colonnes: d.colonnes,
    lignes: r.lignes,
    reste: r.reste,
    rectangle: r.rectangle,
    L: d.L,
    l: d.l,
    c: d.c,
    nL: r.nL,
    nl: r.nl,
    entiers: r.entiers,
    resteL: r.resteL,
    restel: r.restel,
    exact: r.exact,
    tables: d.tables,
    crible: d.crible,
    retenus: r.retenus,
    nombre: d.noeuds[0].v,
    facteurs: r.facteurs,
    complet: r.complet,
    a: d.a,
    b: d.b,
    minute: d.minute,
    ensemble: r.ensemble,
    texte: texte(d, r),
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

