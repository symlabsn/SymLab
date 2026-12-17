/** Moteur « plante sous cloche : production d'amidon » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import {
  CLOCHES,
  NOM_AIR,
  NOM_ARROSAGE,
  NOM_COULEUR,
  ORDRE_TEST,
  VERSION_MODELE_AMIDON,
  ZONES,
  couleurZone,
  differences,
  matiereMg,
  nomLumiere,
  rythme,
  type Air,
  type Arrosage,
  type Couleur,
  type IdCloche,
  type Lumiere,
  type Paillasse,
  type Zone,
} from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatAmidon {
  /** Couleurs des zones de chaque feuille, telles qu'on les voit. */
  couleurs: Record<string, Record<Zone, Couleur>>;
  /** Rythme de fabrication de l'amidon dans chaque cloche (1 = lampe à 100 %, arrosée, air normal). */
  rythmes: Record<IdCloche, number>;
  /** Matière fabriquée estimée d'après le dioxygène rejeté (mg). */
  matiere: Record<IdCloche, number>;
  /** Facteurs qui diffèrent entre les deux cloches. */
  differences: ('lumiere' | 'arrosage' | 'air')[];
  diagnostics: Diagnostic[];
}

/** Observation d'une feuille testée : ses conditions et la couleur de chaque zone. */
export interface ObservationFeuille {
  id: string;
  cloche: IdCloche;
  lumiere: Lumiere;
  arrosage: Arrosage;
  air: Air;
  obscuritePrealable: boolean;
  cache: boolean;
  heuresLumiere: number;
  lisible: boolean;
  zones: Record<Zone, Couleur>;
}

/** Une mesure : l'heure, les capteurs de CO₂ des deux cloches et, s'il y en a une, la feuille en test. */
export interface ObservationAmidon {
  heure: number;
  co2: Record<IdCloche, number>;
  o2: Record<IdCloche, number>;
  feuille: ObservationFeuille | null;
}

const NOM_FACTEUR = { lumiere: 'la lumière', arrosage: 'l’eau', air: 'l’air (CO₂)' };

export function resoudreAmidon(p: Paillasse): ResultatAmidon {
  const couleurs: ResultatAmidon['couleurs'] = {};
  for (const f of p.feuilles) couleurs[f.id] = Object.fromEntries(ZONES.map((z) => [z.id, couleurZone(f, z.id)])) as Record<Zone, Couleur>;
  const rythmes = Object.fromEntries(CLOCHES.map((c) => [c, Math.round(rythme(p.cloches[c]) * 100) / 100])) as Record<IdCloche, number>;
  const matiere = Object.fromEntries(CLOCHES.map((c) => [c, Math.round(matiereMg(p.cloches[c]) * 10) / 10])) as Record<IdCloche, number>;
  const diff = differences(p);
  const diagnostics: Diagnostic[] = [];
  const f = p.feuilles.find((x) => x.id === p.enTest);
  if (f && f.test.includes('eau-iodee') && !(f.test.includes('eau-bouillante') && f.test.includes('alcool'))) {
    diagnostics.push({ code: 'feuille-non-decoloree', niveau: 'attention', message: `La feuille ${f.id} n’a pas été décolorée (eau bouillante puis alcool chaud) : sa chlorophylle masque la couleur de l’eau iodée. Prélève une autre feuille.`, composants: [f.id] });
  }
  if (f) {
    const ordre = f.test.map((e) => ORDRE_TEST.indexOf(e));
    if (ordre.some((v, i) => i > 0 && v < ordre[i - 1])) diagnostics.push({ code: 'ordre-test', niveau: 'info', message: 'Les traitements n’ont pas été faits dans l’ordre du protocole : eau bouillante, alcool chaud, rinçage, eau iodée.', composants: [f.id] });
  }
  if (CLOCHES.some((c) => p.cloches[c].lumiere > 0) && !p.obscurite48h) {
    diagnostics.push({ code: 'sans-deamidonnage', niveau: 'info', message: 'Les plantes ne sont pas passées à l’obscurité : leurs feuilles vertes contiennent encore l’amidon des jours précédents.', composants: [] });
  }
  if (diff.length > 1) {
    diagnostics.push({ code: 'plusieurs-differences', niveau: 'attention', message: `Les deux cloches diffèrent par ${diff.map((d) => NOM_FACTEUR[d]).join(' et ')} : si les résultats diffèrent, tu ne sauras pas quel facteur l’explique. Ne change qu’un facteur à la fois.`, composants: [] });
  }
  for (const c of CLOCHES) {
    if (p.cloches[c].arrosage === 'seche') diagnostics.push({ code: `fletrie-${c}`, niveau: 'info', message: `La plante de la cloche ${c} manque d’eau : elle flétrit et ferme ses stomates.`, composants: [c] });
  }
  return { couleurs, rythmes, matiere, differences: diff, diagnostics };
}

export function observer(p: Paillasse): ObservationAmidon {
  const f = p.feuilles.find((x) => x.id === p.enTest);
  const c = f ? p.cloches[f.cloche] : null;
  return {
    heure: p.heures,
    co2: { A: Math.round(p.cloches.A.co2), B: Math.round(p.cloches.B.co2) },
    o2: { A: Math.round(p.cloches.A.o2 * 10) / 10, B: Math.round(p.cloches.B.o2 * 10) / 10 },
    feuille:
      f && c
        ? {
            id: f.id,
            cloche: f.cloche,
            lumiere: c.lumiere,
            arrosage: c.arrosage,
            air: c.air,
            obscuritePrealable: f.obscuritePrealable,
            cache: f.cache,
            heuresLumiere: f.heuresLumiere,
            lisible: f.test.includes('eau-iodee') && f.test.includes('eau-bouillante') && f.test.includes('alcool'),
            zones: Object.fromEntries(ZONES.map((z) => [z.id, couleurZone(f, z.id)])) as Record<Zone, Couleur>,
          }
        : null,
  };
}

export const moteurAmidon: MoteurSimulation<Paillasse, ResultatAmidon, ObservationAmidon> = {
  id: 'amidon-feuille',
  version: VERSION_MODELE_AMIDON,
  resoudre: (montage) => ({ montage, resultat: resoudreAmidon(montage), evenements: [] }),
  mesurer: (p) => observer(p),
  echantillon: () => ({}),
  annonce: () => '',
};

export const texteCouleur = (c: Couleur) => NOM_COULEUR[c];

/** Conditions d'une feuille testée, en clair. */
export const texteConditions = (f: ObservationFeuille) =>
  `cloche ${f.cloche} : ${nomLumiere(f.lumiere)}, ${NOM_ARROSAGE[f.arrosage]}, ${NOM_AIR[f.air]} ; ${f.obscuritePrealable ? '48 h d’obscurité avant' : 'sans obscurité préalable'} ; ${f.cache ? 'cache' : 'sans cache'} ; ${String(f.heuresLumiere).replace('.', ',')} h de lumière`;
