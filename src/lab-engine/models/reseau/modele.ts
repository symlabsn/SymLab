/**
 * Modèle « réseau alimentaire » (SVT 6e, L3 : les relations dans l'environnement).
 * Des êtres vivants d'une savane sénégalaise simplifiée ; l'élève relie un être vivant à celui qui
 * le mange (flèche « est mangé par »). Le modèle n'accepte que les relations de son tableau (régimes
 * simplifiés, à relire par un professeur) et explique les refus (flèche à l'envers, relation qui
 * n'existe pas). Une perturbation (insecticide, feu, récolte) retire des êtres vivants : le modèle
 * cherche, de proche en proche, ceux qui n'ont plus rien à manger.
 */
export const VERSION_MODELE_RESEAU = '1.0.0';

export type Role = 'producteur' | 'herbivore' | 'omnivore' | 'carnivore';
export interface Etre {
  id: string;
  nom: string;
  role: Role;
  /** Ce qu'il mange (ids). */
  mange: string[];
}

export const ETRES: Etre[] = [
  { id: 'herbe', nom: 'Herbe', role: 'producteur', mange: [] },
  { id: 'mil', nom: 'Mil', role: 'producteur', mange: [] },
  { id: 'criquet', nom: 'Criquet', role: 'herbivore', mange: ['herbe', 'mil'] },
  { id: 'souris', nom: 'Souris', role: 'herbivore', mange: ['mil'] },
  { id: 'poule', nom: 'Poule', role: 'omnivore', mange: ['mil', 'criquet'] },
  { id: 'margouillat', nom: 'Margouillat', role: 'carnivore', mange: ['criquet'] },
  { id: 'serpent', nom: 'Serpent', role: 'carnivore', mange: ['souris', 'margouillat'] },
  { id: 'epervier', nom: 'Épervier', role: 'carnivore', mange: ['poule', 'serpent', 'souris'] },
];
export const etre = (id: string) => ETRES.find((e) => e.id === id) ?? null;
export const nom = (id: string) => etre(id)?.nom ?? id;

export const PERTURBATIONS = {
  insecticide: { titre: 'Insecticide sur les criquets', retire: ['criquet'] },
  feu: { titre: 'Feu de brousse (l’herbe brûle)', retire: ['herbe'] },
  recolte: { titre: 'Récolte de tout le mil', retire: ['mil'] },
} as const;
export type Perturbation = keyof typeof PERTURBATIONS;

export interface Fleche {
  de: string;
  vers: string;
}
export interface Reseau {
  fleches: Fleche[];
  /** Premier être vivant touché (le « mangé ») en attente du second. */
  selection: string | null;
  perturbation: Perturbation | null;
  refus: string | null;
  erreurs: number;
}

export const reseauDepart = (): Reseau => ({ fleches: [], selection: null, perturbation: null, refus: null, erreurs: 0 });

export const existe = (de: string, vers: string) => !!etre(vers)?.mange.includes(de);

/** Toucher un être vivant : le premier est le mangé, le second le mangeur. */
export function toucher(r: Reseau, id: string): Reseau {
  if (!etre(id)) return r;
  if (!r.selection || r.selection === id) return { ...r, selection: r.selection === id ? null : id, refus: null };
  const de = r.selection;
  if (r.fleches.some((f) => f.de === de && f.vers === id)) return { ...r, selection: null, refus: null };
  if (existe(de, id)) return { ...r, fleches: [...r.fleches, { de, vers: id }], selection: null, refus: null };
  const refus = existe(id, de)
    ? `Flèche à l’envers : c’est ${nom(de)} qui mange ${nom(id)}. La flèche va du mangé vers le mangeur.`
    : etre(de)?.role === 'producteur' && etre(id)?.role === 'producteur'
      ? 'Un végétal ne mange pas un autre végétal : il fabrique sa propre matière.'
      : `${nom(id)} ne mange pas ${nom(de)} dans cette savane.`;
  return { ...r, selection: null, refus, erreurs: r.erreurs + 1 };
}

export const effacerFleches = (r: Reseau): Reseau => ({ ...r, fleches: [], selection: null, refus: null });
export const perturber = (r: Reseau, p: Perturbation | null): Reseau => ({ ...r, perturbation: p, selection: null, refus: null });

/** Êtres vivants retirés, puis ceux qui n'ont plus rien à manger (de proche en proche, selon le vrai réseau). */
export function effets(p: Perturbation | null) {
  const retires = p ? [...PERTURBATIONS[p].retire] : [];
  const disparus = new Set<string>(retires);
  const prives: string[] = [];
  let change = true;
  while (change) {
    change = false;
    for (const e of ETRES) {
      if (e.role === 'producteur' || disparus.has(e.id)) continue;
      if (e.mange.every((x) => disparus.has(x))) {
        disparus.add(e.id);
        prives.push(e.id);
        change = true;
      }
    }
  }
  return { retires, prives };
}

/** Plus longue chaîne construite par l'élève, en partant d'un producteur. */
export function chaineMax(fleches: Fleche[]): string[] {
  let meilleure: string[] = [];
  const suite = (ch: string[]) => {
    if (ch.length > meilleure.length) meilleure = ch;
    for (const f of fleches) if (f.de === ch[ch.length - 1] && !ch.includes(f.vers)) suite([...ch, f.vers]);
  };
  for (const e of ETRES) if (e.role === 'producteur') suite([e.id]);
  return meilleure.length > 1 ? meilleure : [];
}

export const texteChaine = (ch: string[]) => ch.map(nom).join(' → ');
export const NOM_ROLE: Record<Role, string> = { producteur: 'producteur', herbivore: 'consommateur herbivore', omnivore: 'consommateur omnivore', carnivore: 'consommateur carnivore' };
export const RELATIONS_TOTALES = ETRES.reduce((n, e) => n + e.mange.length, 0);
