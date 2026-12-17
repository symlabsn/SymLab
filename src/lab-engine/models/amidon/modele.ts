/**
 * SymLab Virtual Lab Engine — modèle « plante sous cloche : production d'amidon » (SVT 6e).
 *
 * Deux plantes vertes à feuilles panachées (centre vert, bordure blanche sans chlorophylle), chacune
 * sous une cloche de verre d'environ 20 L posée sur une plaque. Pour chaque cloche, l'élève règle
 * trois facteurs : la lumière (lampe de 0 à 100 %), l'eau (plante arrosée ou sol sec) et l'air
 * (air normal, potasse qui absorbe le dioxyde de carbone, ou air enrichi en dioxyde de carbone).
 * Un capteur mesure le dioxyde de carbone (CO₂) dans chaque cloche.
 *
 * Production (modèle semi-quantitatif, unités arbitraires pour l'amidon) : à chaque pas de temps,
 * une partie verte éclairée fabrique de l'amidon au rythme P = fL × fE × fC (1 = lampe à 100 %,
 * plante arrosée, air à 420 ppm), où fL croît avec la lumière, fE dépend de l'état d'hydratation de
 * la plante (stomates fermés quand elle flétrit) et fC de la teneur en CO₂ de la cloche. Toutes les
 * parties consomment lentement leur amidon (respiration, transport vers le reste de la plante) :
 * 48 h d'obscurité suffisent à l'épuiser. La plante absorbe le CO₂ de la cloche à la lumière et en
 * rejette un peu par respiration (avec le sol du pot) ; la potasse l'absorbe.
 *
 * Test à l'eau iodée : bleu-noir si l'amidon dépasse SEUIL_NET, bleu pâle au-dessus de SEUIL_TRACE,
 * brun-jaune sinon. Le test ne se lit que sur une feuille décolorée (eau bouillante puis alcool
 * chaud). Documentation : docs/lab/modeles/amidon-feuille.md.
 */

export const VERSION_MODELE_AMIDON = '2.0.0';

// ——— Constantes du modèle (documentées) ————————————————————————————————————————————————————

/** Teneur en CO₂ de l'air extérieur (ppm), valeur de référence. */
export const CO2_AIR = 420;
/** Teneur en CO₂ dans une cloche enrichie (bécher de bicarbonate et de vinaigre), en ppm. */
export const CO2_ENRICHI = 1200;
/** Absorption maximale du CO₂ par la plante en conditions de référence (ppm de la cloche par heure). */
export const ABSORPTION_REF = 75;
/** CO₂ rejeté par la respiration de la plante et du sol du pot (ppm par heure). */
export const RESPIRATION = 18;
/** Constante de demi-saturation du CO₂ (ppm). */
export const K_CO2 = 300;
/** Vitesse d'absorption du CO₂ par la potasse (par heure). */
export const ABSORPTION_POTASSE = 2.5;
/** Volume d'air d'une cloche (L) : 1 ppm de CO₂ y représente 0,02 mL. */
export const VOLUME_CLOCHE = 20;
/** Amidon fabriqué par heure dans une partie verte en conditions de référence (unités arbitraires). */
export const PRODUCTION_REF = 0.17;
/** Amidon consommé par heure (respiration, transport vers les autres organes). */
export const CONSOMMATION = 0.02;
/** Amidon contenu dans les feuilles d'une plante restée à la lumière les jours précédents. */
export const AMIDON_INITIAL = 0.8;
/** En dessous : rien de visible à l'eau iodée ; au-dessus de SEUIL_NET : bleu-noir franc. */
export const SEUIL_TRACE = 0.3;
export const SEUIL_NET = 0.5;
/** Hydratation : une plante au sol sec flétrit (0,3) ; arrosée, elle récupère de 0,25 par heure. */
export const TURGESCENCE_SECHE = 0.3;
export const REPRISE_EAU = 0.25;
/** Pas de calcul (h). */
const PAS = 0.25;

export type IdCloche = 'A' | 'B';
export const CLOCHES: IdCloche[] = ['A', 'B'];
export type Air = 'normal' | 'potasse' | 'enrichi';
export type Arrosage = 'arrosee' | 'seche';
export const LUMIERES = [0, 25, 50, 100] as const;
export type Lumiere = (typeof LUMIERES)[number];

export const NOM_AIR: Record<Air, string> = { normal: 'air normal', potasse: 'potasse (air privé de CO₂)', enrichi: 'air enrichi en CO₂' };
export const NOM_ARROSAGE: Record<Arrosage, string> = { arrosee: 'plante arrosée', seche: 'sol sec depuis 5 jours' };
export const nomLumiere = (l: Lumiere) => (l === 0 ? 'lampe éteinte' : `lampe à ${l} %`);

export type EtapeTest = 'eau-bouillante' | 'alcool' | 'rincage' | 'eau-iodee';
export const ORDRE_TEST: EtapeTest[] = ['eau-bouillante', 'alcool', 'rincage', 'eau-iodee'];

export interface Cloche {
  id: IdCloche;
  lumiere: Lumiere;
  arrosage: Arrosage;
  air: Air;
  /** CO₂ mesuré par le capteur de la cloche (ppm). */
  co2: number;
  /** 1 : plante bien hydratée ; 0,3 : plante flétrie. */
  turgescence: number;
  /** Bilan de dioxygène depuis la fermeture de la cloche (mL) : rejeté à la lumière, consommé par la respiration. */
  o2: number;
}

export interface Feuille {
  id: string;
  cloche: IdCloche;
  /** Bande de papier aluminium posée sur les deux faces de la feuille. */
  cache: boolean;
  /** Amidon de la partie verte non couverte (unités arbitraires, 0 à 1). */
  amidon: number;
  /** Amidon de la partie verte sous le cache (égal à `amidon` quand il n'y a pas de cache). */
  amidonCache: number;
  /** Heures d'éclairement reçues depuis la dernière mise à l'obscurité. */
  heuresLumiere: number;
  /** La plante avait passé 48 h à l'obscurité avant l'éclairement. */
  obscuritePrealable: boolean;
  prelevee: boolean;
  /** Traitements subis, dans l'ordre. */
  test: EtapeTest[];
}

/** Un relevé des capteurs (heure de l'horloge, CO₂ de chaque cloche). */
export interface Releve {
  h: number;
  A: number;
  B: number;
}

export interface Paillasse {
  /** Horloge de l'expérience (h). */
  heures: number;
  obscurite48h: boolean;
  cloches: Record<IdCloche, Cloche>;
  feuilles: Feuille[];
  /** Feuille posée dans la zone de test. */
  enTest: string | null;
  /** Relevés des capteurs depuis la fermeture des cloches. */
  releves: Releve[];
}

export type Zone = 'verte-eclairee' | 'verte-cachee' | 'blanche';
export const ZONES: { id: Zone; nom: string }[] = [
  { id: 'verte-eclairee', nom: 'Partie verte éclairée' },
  { id: 'verte-cachee', nom: 'Partie verte sous le cache' },
  { id: 'blanche', nom: 'Partie blanche (sans chlorophylle)' },
];

export type Couleur = 'verte' | 'blanche' | 'decoloree' | 'bleu-noir' | 'bleu-pale' | 'brun-jaune' | 'verte-masquee';

export const NOM_COULEUR: Record<Couleur, string> = {
  verte: 'verte',
  blanche: 'blanche',
  decoloree: 'décolorée (blanchâtre)',
  'bleu-noir': 'bleu-noir',
  'bleu-pale': 'bleu pâle (un peu d’amidon)',
  'brun-jaune': 'brun-jaune (couleur de l’eau iodée)',
  'verte-masquee': 'verte : la chlorophylle masque le résultat',
};

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const arrondi = (x: number, n = 2) => Math.round(x * 10 ** n) / 10 ** n;

/** Facteur lumière (0 à 1) : croît vite puis plafonne. */
export const facteurLumiere = (l: number) => (l <= 0 ? 0 : (1 - Math.exp((-2.3 * l) / 100)) / (1 - Math.exp(-2.3)));
/** Facteur eau : stomates fermés quand la plante flétrit. */
export const facteurEau = (t: number) => clamp((t - TURGESCENCE_SECHE) / 0.6);
/** Facteur CO₂ (1 à 420 ppm ; plus de 1 dans un air enrichi). */
export const facteurCO2 = (c: number) => c / (c + K_CO2) / (CO2_AIR / (CO2_AIR + K_CO2));

/** Rythme de fabrication de l'amidon dans une cloche (1 = conditions de référence). */
export function rythme(c: Cloche, obscurite = false): number {
  if (obscurite) return 0;
  return facteurLumiere(c.lumiere) * facteurEau(c.turgescence) * facteurCO2(c.co2);
}

/** Amidon d'une zone de feuille, ou 0 pour la partie blanche. */
export function amidonZone(f: Feuille, zone: Zone): number {
  if (zone === 'blanche') return 0;
  if (zone === 'verte-cachee' && f.cache) return f.amidonCache;
  return f.amidon;
}

export const couleurAmidon = (a: number): Couleur => (a >= SEUIL_NET ? 'bleu-noir' : a >= SEUIL_TRACE ? 'bleu-pale' : 'brun-jaune');

/** Couleur d'une zone de la feuille selon son état de traitement. */
export function couleurZone(f: Feuille, zone: Zone): Couleur {
  const verte = zone !== 'blanche';
  const decoloree = f.test.includes('eau-bouillante') && f.test.includes('alcool');
  if (f.test.includes('eau-iodee')) {
    if (!decoloree && verte) return 'verte-masquee';
    return couleurAmidon(amidonZone(f, zone));
  }
  if (decoloree) return 'decoloree';
  return verte ? 'verte' : 'blanche';
}

const clocheDepart = (id: IdCloche): Cloche => ({ id, lumiere: 0, arrosage: 'arrosee', air: 'normal', co2: CO2_AIR, turgescence: 1, o2: 0 });

export const FEUILLES_PAR_PLANTE = 3;
export const paillasseDepart = (): Paillasse => ({
  heures: 0,
  obscurite48h: false,
  cloches: { A: clocheDepart('A'), B: clocheDepart('B') },
  feuilles: CLOCHES.flatMap((c) =>
    Array.from({ length: FEUILLES_PAR_PLANTE }, (_, i) => ({
      id: `${c}${i + 1}`,
      cloche: c,
      cache: false,
      amidon: AMIDON_INITIAL,
      amidonCache: AMIDON_INITIAL,
      heuresLumiere: 0,
      obscuritePrealable: false,
      prelevee: false,
      test: [] as EtapeTest[],
    })),
  ),
  enTest: null,
  releves: [{ h: 0, A: CO2_AIR, B: CO2_AIR }],
});

const majCloche = (p: Paillasse, id: IdCloche, fn: (c: Cloche) => Cloche): Paillasse => ({ ...p, cloches: { ...p.cloches, [id]: fn(p.cloches[id]) } });
const releve = (p: Paillasse): Releve => ({ h: p.heures, A: Math.round(p.cloches.A.co2), B: Math.round(p.cloches.B.co2) });

/** Air de départ d'une cloche que l'on vient de refermer (la potasse l'appauvrit ensuite). */
const co2Depart = (air: Air) => (air === 'enrichi' ? CO2_ENRICHI : CO2_AIR);

/** Un pas de temps : échanges de gaz dans chaque cloche, amidon des feuilles encore sur les plantes. */
function pas(p: Paillasse, dt: number, obscurite = false): Paillasse {
  const cloches = { ...p.cloches };
  const rythmes = {} as Record<IdCloche, number>;
  for (const id of CLOCHES) {
    const c = { ...cloches[id] };
    const r = rythme(c, obscurite);
    rythmes[id] = r;
    const absorbe = ABSORPTION_REF * r;
    const potasse = c.air === 'potasse' ? ABSORPTION_POTASSE * c.co2 : 0;
    c.co2 = Math.max(0, c.co2 + (RESPIRATION - absorbe - potasse) * dt);
    // Dioxygène : rejeté autant que le CO₂ absorbé par la plante, consommé autant que le CO₂ respiré.
    c.o2 += ((absorbe - RESPIRATION) * dt * VOLUME_CLOCHE) / 1000;
    c.turgescence = c.arrosage === 'seche' ? TURGESCENCE_SECHE : Math.min(1, c.turgescence + REPRISE_EAU * dt);
    cloches[id] = c;
  }
  const feuilles = p.feuilles.map((f) => {
    if (f.prelevee) return f;
    const r = rythmes[f.cloche];
    const eclairee = !obscurite && p.cloches[f.cloche].lumiere > 0;
    const amidon = clamp(f.amidon + (PRODUCTION_REF * r - CONSOMMATION) * dt);
    const amidonCache = f.cache ? clamp(f.amidonCache - CONSOMMATION * dt) : amidon;
    return { ...f, amidon, amidonCache, heuresLumiere: f.heuresLumiere + (eclairee ? dt : 0) };
  });
  return { ...p, cloches, feuilles, heures: p.heures + dt };
}

/** Le temps passe (h) : relevés des capteurs à chaque demi-heure. */
export function attendre(p: Paillasse, heures: number): Paillasse {
  let q = p;
  const n = Math.round(heures / PAS);
  for (let i = 0; i < n; i++) {
    q = pas(q, PAS);
    if (Math.abs((q.heures * 2) % 1) < 1e-6) q = { ...q, releves: [...q.releves, releve(q)] };
  }
  return { ...q, heures: arrondi(q.heures) };
}

/**
 * 48 h dans un placard noir : les plantes épuisent l'amidon de leurs feuilles. On les replace
 * ensuite sous leurs cloches, refermées sur un air neuf : les capteurs repartent de zéro.
 */
export function mettreObscurite(p: Paillasse): Paillasse {
  let q = p;
  for (let i = 0; i < 48 / PAS; i++) q = pas(q, PAS, true);
  const feuilles = q.feuilles.map((f) => (f.prelevee ? f : { ...f, obscuritePrealable: true, heuresLumiere: 0 }));
  const cloches = Object.fromEntries(CLOCHES.map((id) => [id, { ...q.cloches[id], co2: co2Depart(q.cloches[id].air), o2: 0 }])) as Record<IdCloche, Cloche>;
  const r = { ...q, heures: arrondi(q.heures), obscurite48h: true, feuilles, cloches };
  return { ...r, releves: [releve(r)] };
}

export function reglerLumiere(p: Paillasse, id: IdCloche, l: Lumiere): Paillasse {
  return majCloche(p, id, (c) => ({ ...c, lumiere: l }));
}

/** Allume (100 %) ou éteint les deux lampes. */
export function lampes(p: Paillasse, allumer: boolean): Paillasse {
  return CLOCHES.reduce((q, id) => reglerLumiere(q, id, allumer ? 100 : 0), p);
}

export function reglerArrosage(p: Paillasse, id: IdCloche, a: Arrosage): Paillasse {
  return majCloche(p, id, (c) => ({ ...c, arrosage: a, turgescence: a === 'seche' ? TURGESCENCE_SECHE : c.turgescence }));
}

/**
 * Change l'air d'une cloche : on la soulève pour poser (ou retirer) la coupelle de potasse ou le
 * bécher de bicarbonate, puis on la referme sur un air neuf.
 */
export function reglerAir(p: Paillasse, id: IdCloche, air: Air): Paillasse {
  if (p.cloches[id].air === air) return p;
  const q = majCloche(p, id, (c) => ({ ...c, air, co2: co2Depart(air), o2: 0 }));
  return { ...q, releves: [...q.releves, releve(q)] };
}

export function basculerCache(p: Paillasse, id: string): Paillasse {
  return { ...p, feuilles: p.feuilles.map((f) => (f.id === id && !f.prelevee ? { ...f, cache: !f.cache, amidonCache: f.amidon } : f)) };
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

/** Range la feuille testée (elle reste dans sa boîte de Petri) pour en tester une autre. */
export function rangerFeuille(p: Paillasse): Paillasse {
  return { ...p, enTest: null };
}

/** Facteurs qui diffèrent entre les deux cloches (lumière, eau, air). */
export function differences(p: Paillasse): ('lumiere' | 'arrosage' | 'air')[] {
  const a = p.cloches.A;
  const b = p.cloches.B;
  return (['lumiere', 'arrosage', 'air'] as const).filter((k) => a[k] !== b[k]);
}

/** Matière fabriquée dans une cloche, estimée d'après le dioxygène rejeté (mg de glucides, ≈ 1,2 mg par mL). */
export const matiereMg = (c: Cloche) => Math.max(0, c.o2 * 1.23);
