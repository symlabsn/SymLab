/** Moteur « amidon d'une feuille » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOM_COULEUR, ORDRE_TEST, VERSION_MODELE_AMIDON, ZONES, couleurZone, type Couleur, type Paillasse, type Zone } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatAmidon {
  /** Couleurs des zones de chaque feuille, telles qu'on les voit. */
  couleurs: Record<string, Record<Zone, Couleur>>;
  diagnostics: Diagnostic[];
}

/** Observation enregistrée : la feuille en test, ses conditions et la couleur de chaque zone. */
export interface ObservationAmidon {
  feuille: string;
  obscuritePrealable: boolean;
  cache: boolean;
  heuresLumiere: number;
  lisible: boolean;
  zones: Record<Zone, Couleur>;
}

export function resoudreAmidon(p: Paillasse): ResultatAmidon {
  const couleurs: ResultatAmidon['couleurs'] = {};
  for (const f of p.feuilles) couleurs[f.id] = Object.fromEntries(ZONES.map((z) => [z.id, couleurZone(f, z.id)])) as Record<Zone, Couleur>;
  const diagnostics: Diagnostic[] = [];
  const f = p.feuilles.find((x) => x.id === p.enTest);
  if (f && f.test.includes('eau-iodee') && !(f.test.includes('eau-bouillante') && f.test.includes('alcool'))) {
    diagnostics.push({ code: 'feuille-non-decoloree', niveau: 'attention', message: `La feuille ${f.id} n’a pas été décolorée (eau bouillante puis alcool chaud) : sa chlorophylle masque la couleur de l’eau iodée. Prélève une autre feuille.`, composants: [f.id] });
  }
  if (f) {
    const ordre = f.test.map((e) => ORDRE_TEST.indexOf(e));
    if (ordre.some((v, i) => i > 0 && v < ordre[i - 1])) diagnostics.push({ code: 'ordre-test', niveau: 'info', message: 'Les traitements n’ont pas été faits dans l’ordre du protocole : eau bouillante, alcool chaud, rinçage, eau iodée.', composants: [f.id] });
  }
  if (p.plante.lampe && !p.plante.obscurite48h && p.plante.heures === 0) {
    diagnostics.push({ code: 'sans-deamidonnage', niveau: 'info', message: 'La plante n’est pas passée à l’obscurité : ses feuilles vertes contiennent déjà l’amidon des jours précédents.', composants: [] });
  }
  return { couleurs, diagnostics };
}

export const moteurAmidon: MoteurSimulation<Paillasse, ResultatAmidon, ObservationAmidon | null> = {
  id: 'amidon-feuille',
  version: VERSION_MODELE_AMIDON,
  resoudre: (montage) => ({ montage, resultat: resoudreAmidon(montage), evenements: [] }),
  mesurer: (p, r) => {
    const f = p.feuilles.find((x) => x.id === p.enTest);
    if (!f) return null;
    return {
      feuille: f.id,
      obscuritePrealable: f.obscuritePrealable,
      cache: f.cache,
      heuresLumiere: f.heuresLumiere,
      lisible: f.test.includes('eau-iodee') && f.test.includes('eau-bouillante') && f.test.includes('alcool'),
      zones: r.couleurs[f.id],
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

export const texteCouleur = (c: Couleur) => NOM_COULEUR[c];
