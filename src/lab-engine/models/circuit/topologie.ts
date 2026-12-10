/**
 * Structure d'un montage, indépendamment des valeurs : boucle en série, appareil branché aux
 * bornes d'un dipôle… Sert au protocole guidé (« le montage est-il correct ? ») sans regarder
 * l'image : seule la façon dont les bornes sont reliées compte.
 */
import { estRelie, noeuds } from './solveur';
import type { Circuit, Composant, TypeComposant } from './modele';

export interface Branche {
  id: string;
  type: TypeComposant;
  a: number;
  b: number;
}

const bornesDipole = (c: Composant): [string, string] =>
  c.type === 'generateur' || c.type === 'pile' ? ['+', '-'] : c.type === 'multimetre' ? ['A', 'COM'] : ['a', 'b'];

/**
 * Branches qui laissent passer le courant (interrupteur compris, ouvert ou fermé) : sources,
 * dipôles, et douilles A–COM d'un multimètre. Les douilles V–COM (voltmètre, résistance de
 * 10 MΩ) ne comptent pas : un voltmètre se branche en dérivation, hors de la boucle.
 */
export function branches(circuit: Circuit, idx = noeuds(circuit)): Branche[] {
  const liste: Branche[] = [];
  for (const c of circuit.composants) {
    const [a, b] = bornesDipole(c);
    if (c.type === 'multimetre' && !(estRelie(circuit, c.id, 'A') && estRelie(circuit, c.id, 'COM'))) continue;
    if (c.type !== 'multimetre' && !(estRelie(circuit, c.id, a) || estRelie(circuit, c.id, b))) continue;
    liste.push({ id: c.id, type: c.type, a: idx.get(`${c.id}:${a}`) as number, b: idx.get(`${c.id}:${b}`) as number });
  }
  return liste;
}

/**
 * Si la source est dans une boucle simple (montage en série, sans dérivation), renvoie les
 * composants de cette boucle, sinon null. Les interrupteurs comptent comme des dipôles.
 */
export function boucleSerie(circuit: Circuit, sourceId?: string): string[] | null {
  const idx = noeuds(circuit);
  const br = branches(circuit, idx);
  const source = br.find((x) => (sourceId ? x.id === sourceId : x.type === 'generateur' || x.type === 'pile'));
  if (!source || source.a === source.b) return null;
  // Composante connexe de la source.
  const vusNoeuds = new Set<number>([source.a, source.b]);
  const vusBranches = new Set<string>();
  let change = true;
  while (change) {
    change = false;
    for (const x of br) {
      if (vusBranches.has(x.id)) continue;
      if (vusNoeuds.has(x.a) || vusNoeuds.has(x.b)) {
        vusBranches.add(x.id);
        vusNoeuds.add(x.a);
        vusNoeuds.add(x.b);
        change = true;
      }
    }
  }
  const comp = br.filter((x) => vusBranches.has(x.id));
  if (comp.some((x) => x.a === x.b)) return null;
  const degre = new Map<number, number>();
  for (const x of comp) {
    degre.set(x.a, (degre.get(x.a) ?? 0) + 1);
    degre.set(x.b, (degre.get(x.b) ?? 0) + 1);
  }
  const simple = [...degre.values()].every((d) => d === 2) && comp.length === vusNoeuds.size;
  return simple ? comp.map((x) => x.id) : null;
}

/** Le multimètre m est-il branché (douilles V et COM) aux bornes du dipôle c ? */
export function auxBornes(circuit: Circuit, m: string, c: string): boolean {
  const idx = noeuds(circuit);
  const dip = circuit.composants.find((x) => x.id === c);
  if (!dip) return false;
  const [a, b] = bornesDipole(dip);
  const na = idx.get(`${c}:${a}`);
  const nb = idx.get(`${c}:${b}`);
  const nv = idx.get(`${m}:V`);
  const nc = idx.get(`${m}:COM`);
  if (na === nb || !estRelie(circuit, m, 'V') || !estRelie(circuit, m, 'COM')) return false;
  return (nv === na && nc === nb) || (nv === nb && nc === na);
}

/** Composants branchés en dérivation (aux deux mêmes nœuds) que le multimètre m en voltmètre. */
export function dipoleMesure(circuit: Circuit, m: string): string | null {
  const candidat = circuit.composants.find(
    (c) => c.id !== m && c.type !== 'multimetre' && c.type !== 'interrupteur' && auxBornes(circuit, m, c.id),
  );
  return candidat ? candidat.id : null;
}
