// Intensité dans chaque fil, déduite des courants des appareils : c'est elle que dessinent les
// flèches de la paillasse 3D. Un nœud électrique est un arbre de fils ; la loi des nœuds donne le
// courant de chaque branche. Deux fils en double entre les mêmes bornes : un seul porte la flèche.
import type { Circuit } from './modele';
import type { Resultat } from './solveur';

/** Courant (A) de chaque fil, compté positivement de `f.de` vers `f.a`. */
export function courantsFils(circuit: Circuit, r: Pick<Resultat, 'dipoles' | 'lectures'>): Record<string, number> {
  const injecte = new Map<string, number>();
  const ajouter = (cle: string, I: number) => injecte.set(cle, (injecte.get(cle) ?? 0) + I);
  const aretes: { id: string | null; a: string; b: string }[] = circuit.fils.map((f) => ({ id: f.id, a: `${f.de.c}:${f.de.b}`, b: `${f.a.c}:${f.a.b}` }));
  for (const c of circuit.composants) {
    const I = r.dipoles[c.id]?.I ?? 0;
    if (c.type === 'generateur' || c.type === 'pile') {
      ajouter(`${c.id}:+`, I);
      ajouter(`${c.id}:-`, -I);
    } else if (c.type === 'resistor' || c.type === 'lampe') {
      ajouter(`${c.id}:a`, -I);
      ajouter(`${c.id}:b`, I);
    } else if (c.type === 'multimetre' && c.mode === 'A') {
      const i = r.lectures[c.id]?.vraie ?? 0;
      ajouter(`${c.id}:A`, -i);
      ajouter(`${c.id}:COM`, i);
    } else if (c.type === 'interrupteur' && c.ferme) aretes.push({ id: null, a: `${c.id}:a`, b: `${c.id}:b` });
  }
  const voisins = new Map<string, { n: string; i: number }[]>();
  aretes.forEach((e, i) => {
    for (const [x, y] of [[e.a, e.b], [e.b, e.a]]) voisins.set(x, [...(voisins.get(x) ?? []), { n: y, i }]);
  });
  const vu = new Set<string>();
  const res: Record<string, number> = Object.fromEntries(circuit.fils.map((f) => [f.id, 0]));
  /** Courant total qui sort du sous-arbre de `s` vers son parent. */
  const visiter = (s: string): number => {
    vu.add(s);
    let total = injecte.get(s) ?? 0;
    for (const { n, i } of voisins.get(s) ?? []) {
      if (vu.has(n)) continue;
      const I = visiter(n);
      const e = aretes[i];
      if (e.id) res[e.id] = e.a === n ? I : -I;
      total += I;
    }
    return total;
  };
  for (const s of voisins.keys()) if (!vu.has(s)) visiter(s);
  return res;
}
