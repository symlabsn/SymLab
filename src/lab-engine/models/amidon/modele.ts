/**
 * SymLab Virtual Lab Engine — modèle « amidon d'une feuille éclairée » (SVT 6e).
 *
 * Plante verte à feuilles panachées (centre vert, bordure blanche sans chlorophylle). Règle
 * qualitative classique (src/lib/svt/experiences.js, testée) : une zone contient de l'amidon si
 * elle est verte et, quand la plante a d'abord passé 48 h à l'obscurité (amidon épuisé), si elle
 * a été éclairée au moins 4 h sans cache. Le test à l'eau iodée ne se lit que sur une feuille
 * décolorée (eau bouillante puis alcool chaud) : sinon la chlorophylle masque la couleur.
 * Documentation : docs/lab/modeles/amidon-feuille.md.
 */
import { amidonDansZone } from '../../../lib/svt/experiences.js';

export const VERSION_MODELE_AMIDON = '1.0.0';

/** Durée d'éclairement à partir de laquelle l'amidon fabriqué est décelable (règle du modèle). */
export const HEURES_UTILES = 4;

export type EtapeTest = 'eau-bouillante' | 'alcool' | 'rincage' | 'eau-iodee';
export const ORDRE_TEST: EtapeTest[] = ['eau-bouillante', 'alcool', 'rincage', 'eau-iodee'];

export interface Feuille {
  id: string;
  /** Bande de papier aluminium posée sur la feuille (les deux faces). */
  cache: boolean;
  /** Heures d'éclairement reçues depuis la dernière mise à l'obscurité. */
  heuresLumiere: number;
  /** La plante avait passé 48 h à l'obscurité avant l'éclairement. */
  obscuritePrealable: boolean;
  prelevee: boolean;
  /** Traitements subis, dans l'ordre. */
  test: EtapeTest[];
}

export interface Paillasse {
  plante: { obscurite48h: boolean; lampe: boolean; heures: number };
  feuilles: Feuille[];
  /** Feuille posée dans la zone de test. */
  enTest: string | null;
}

export type Zone = 'verte-eclairee' | 'verte-cachee' | 'blanche';
export const ZONES: { id: Zone; nom: string }[] = [
  { id: 'verte-eclairee', nom: 'Partie verte éclairée' },
  { id: 'verte-cachee', nom: 'Partie verte sous le cache' },
  { id: 'blanche', nom: 'Partie blanche (sans chlorophylle)' },
];

export type Couleur = 'verte' | 'blanche' | 'decoloree' | 'bleu-noir' | 'brun-jaune' | 'verte-masquee';

/** Couleur d'une zone de la feuille selon son état de traitement. */
export function couleurZone(f: Feuille, zone: Zone): Couleur {
  const verte = zone !== 'blanche';
  const cachee = zone === 'verte-cachee' && f.cache;
  const amidon = amidonDansZone({ verte, cachee }, { obscuritePrealable: f.obscuritePrealable, heuresLumiere: f.heuresLumiere });
  const decoloree = f.test.includes('eau-bouillante') && f.test.includes('alcool');
  if (f.test.includes('eau-iodee')) {
    if (!decoloree && verte) return 'verte-masquee';
    return amidon ? 'bleu-noir' : 'brun-jaune';
  }
  if (decoloree) return 'decoloree';
  return verte ? 'verte' : 'blanche';
}

export const NOM_COULEUR: Record<Couleur, string> = {
  verte: 'verte',
  blanche: 'blanche',
  decoloree: 'décolorée (blanchâtre)',
  'bleu-noir': 'bleu-noir',
  'brun-jaune': 'brun-jaune (couleur de l’eau iodée)',
  'verte-masquee': 'verte : la chlorophylle masque le résultat',
};

export const paillasseDepart = (): Paillasse => ({
  plante: { obscurite48h: false, lampe: false, heures: 0 },
  feuilles: ['F1', 'F2', 'F3'].map((id) => ({ id, cache: false, heuresLumiere: 0, obscuritePrealable: false, prelevee: false, test: [] })),
  enTest: null,
});

const surPlante = (p: Paillasse, fn: (f: Feuille) => Feuille): Paillasse => ({ ...p, feuilles: p.feuilles.map((f) => (f.prelevee ? f : fn(f))) });

/** 48 h dans un placard : la lampe s'éteint, l'amidon des feuilles encore sur la plante s'épuise. */
export function mettreObscurite(p: Paillasse): Paillasse {
  const q = surPlante(p, (f) => ({ ...f, obscuritePrealable: true, heuresLumiere: 0 }));
  return { ...q, plante: { ...q.plante, obscurite48h: true, lampe: false, heures: q.plante.heures + 48 } };
}

export function basculerLampe(p: Paillasse): Paillasse {
  return { ...p, plante: { ...p.plante, lampe: !p.plante.lampe } };
}

/** Le temps passe : les feuilles encore sur la plante reçoivent la lumière si la lampe est allumée. */
export function attendre(p: Paillasse, heures: number): Paillasse {
  const q = p.plante.lampe ? surPlante(p, (f) => ({ ...f, heuresLumiere: f.heuresLumiere + heures })) : p;
  return { ...q, plante: { ...q.plante, heures: q.plante.heures + heures } };
}

export function basculerCache(p: Paillasse, id: string): Paillasse {
  return surPlante(p, (f) => (f.id === id ? { ...f, cache: !f.cache } : f));
}

export function prelever(p: Paillasse, id: string): Paillasse {
  if (p.enTest) return p;
  const f = p.feuilles.find((x) => x.id === id);
  if (!f || f.prelevee) return p;
  return { ...p, feuilles: p.feuilles.map((x) => (x.id === id ? { ...x, prelevee: true } : x)), enTest: id };
}

/** Applique un traitement à la feuille en test ; un traitement déjà fait n'est pas répété. */
export function traiter(p: Paillasse, etape: EtapeTest): Paillasse {
  if (!p.enTest) return p;
  return { ...p, feuilles: p.feuilles.map((f) => (f.id === p.enTest && !f.test.includes(etape) ? { ...f, test: [...f.test, etape] } : f)) };
}

/** Range la feuille testée (elle reste dans la boîte de Petri) pour en tester une autre. */
export function rangerFeuille(p: Paillasse): Paillasse {
  return { ...p, enTest: null };
}
