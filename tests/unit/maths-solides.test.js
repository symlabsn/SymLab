// Calculs des solides (6e) : cube et pavé droit, perspective, arêtes cachées, patron.
import { describe, expect, it } from 'vitest';
import {
  ARETES, FACES, NOMS_SOMMETS, VUE_DEPART, aireTotale, aretesACoter, aretesVues, denombrer, dimensionsSolide, facesVues,
  cylindre, normale, patron3D, patronPave, prismeTriangle, projeter, sommetsPave, tourner, volumePave,
} from '@/lib/maths/solides';

const pave = { longueur: 4, largeur: 3, hauteur: 2 };
const proches = (p, q, eps = 1e-9) => p.every((x, i) => Math.abs(x - q[i]) <= eps);

describe('Cube et pavé droit', () => {
  it('compte 6 faces, 12 arêtes et 8 sommets (relation d’Euler)', () => {
    const n = denombrer();
    expect(n).toEqual({ faces: 6, aretes: 12, sommets: 8 });
    expect(n.faces - n.aretes + n.sommets).toBe(2);
    expect(sommetsPave(pave)).toHaveLength(8);
    expect(NOMS_SOMMETS.join('')).toBe('ABCDEFGH');
  });

  it('chaque arête borde exactement deux faces et chaque sommet trois faces', () => {
    for (const [a, b] of ARETES) {
      expect(FACES.filter((f) => f.sommets.includes(a) && f.sommets.includes(b))).toHaveLength(2);
    }
    for (let s = 0; s < 8; s += 1) expect(FACES.filter((f) => f.sommets.includes(s))).toHaveLength(3);
  });

  it('les arêtes mesurent la longueur, la largeur ou la hauteur', () => {
    const S = sommetsPave(pave);
    for (const [a, b, dim] of ARETES) {
      const d = Math.hypot(...S[a].map((x, i) => x - S[b][i]));
      expect(d).toBeCloseTo(pave[dim], 12);
    }
    expect(ARETES.filter((a) => a[2] === 'longueur')).toHaveLength(4);
  });

  it('les normales des faces pointent vers l’extérieur', () => {
    const S = sommetsPave(pave);
    for (const f of FACES) {
      const poly = f.sommets.map((i) => S[i]);
      const centre = [0, 1, 2].map((k) => poly.reduce((s, p) => s + p[k], 0) / 4);
      const n = normale(poly);
      expect(n[0] * centre[0] + n[1] * centre[1] + n[2] * centre[2]).toBeGreaterThan(0);
    }
  });

  it('lit les dimensions du cube et du pavé', () => {
    expect(dimensionsSolide('cube', { longueur: 5, largeur: 2, hauteur: 1 })).toEqual({ longueur: 5, largeur: 5, hauteur: 5 });
    expect(dimensionsSolide('cube')).toEqual({ longueur: 3, largeur: 3, hauteur: 3 });
    expect(dimensionsSolide('pave', pave)).toEqual(pave);
    expect(dimensionsSolide('pave', { longueur: -1, largeur: 'x' })).toEqual({ longueur: 4, largeur: 3, hauteur: 2 });
  });

  it('calcule le volume et l’aire totale', () => {
    expect(volumePave(pave)).toBe(24);
    expect(volumePave({ longueur: 3, largeur: 3, hauteur: 3 })).toBe(27);
    expect(volumePave({ longueur: 0.1, largeur: 0.2, hauteur: 10 })).toBe(0.2);
    expect(aireTotale(pave)).toBe(52);
  });
});

describe('Rotation, projection et arêtes cachées', () => {
  it('une rotation conserve les longueurs', () => {
    const p = [1, 2, 3];
    const q = tourner(p, { rx: 37, ry: -112 });
    expect(Math.hypot(...q)).toBeCloseTo(Math.hypot(...p), 12);
    expect(tourner(p, { rx: 0, ry: 0 })).toEqual(p);
    expect(proches(tourner([1, 0, 0], { ry: 90 }), [0, 0, -1])).toBe(true);
  });

  it('projette sur l’écran avec y vers le bas', () => {
    expect(projeter([1, 2, 5], { echelle: 10, cx: 100, cy: 50 })).toEqual([110, 30]);
  });

  it('vu de face, seule la face de devant est visible', () => {
    const S = sommetsPave(pave).map((p) => tourner(p, { rx: 0, ry: 0 }));
    const vues = facesVues(S).filter((f) => f.visible).map((f) => f.id);
    expect(vues).toEqual(['devant']);
  });

  it('dans la vue de départ, trois faces sont visibles et trois arêtes sont cachées', () => {
    const S = sommetsPave(pave).map((p) => tourner(p, VUE_DEPART));
    const vues = facesVues(S).filter((f) => f.visible).map((f) => f.id).sort();
    expect(vues).toEqual(['dessus', 'devant', 'droite']);
    const cachees = aretesVues(S).filter((a) => !a.visible);
    expect(cachees).toHaveLength(3);
    // Les arêtes cachées partent du sommet E, caché derrière le solide.
    for (const a of cachees) expect([a.a, a.b]).toContain(4);
  });

  it('choisit une arête visible pour écrire chaque dimension', () => {
    const S = sommetsPave(pave).map((p) => tourner(p, VUE_DEPART));
    const cotes = aretesACoter(S);
    const visibles = aretesVues(S).filter((a) => a.visible);
    for (const dim of ['longueur', 'largeur', 'hauteur']) {
      const [a, b] = cotes[dim];
      expect(visibles.some((v) => v.a === a && v.b === b && v.dimension === dim)).toBe(true);
    }
  });
});

describe('Patron en croix', () => {
  it('les six rectangles ont l’aire totale du pavé', () => {
    const p = patronPave(pave);
    expect(p.rectangles).toHaveLength(6);
    expect(p.aire).toBe(aireTotale(pave));
    expect(p.largeur).toBe(14);
    expect(p.hauteur).toBe(8);
    const cube = patronPave({ longueur: 3, largeur: 3, hauteur: 3 });
    expect(cube.aire).toBe(54);
    expect(cube.rectangles.every((r) => r.largeur === 3 && r.hauteur === 3)).toBe(true);
  });

  it('chaque face du patron a les dimensions de la face du pavé', () => {
    const p = patronPave(pave);
    for (const f of FACES) {
      const r = p.rectangles.find((x) => x.id === f.id);
      expect([r.largeur, r.hauteur].sort()).toEqual(f.dims.map((d) => pave[d]).sort());
    }
  });

  it('les rectangles ne se chevauchent pas et restent dans le cadre', () => {
    const { rectangles, largeur, hauteur } = patronPave(pave);
    for (const r of rectangles) {
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.y).toBeGreaterThanOrEqual(0);
      expect(r.x + r.largeur).toBeLessThanOrEqual(largeur);
      expect(r.y + r.hauteur).toBeLessThanOrEqual(hauteur);
    }
    for (const r of rectangles) {
      for (const s of rectangles) {
        if (r === s) continue;
        const chevauche = r.x < s.x + s.largeur && s.x < r.x + r.largeur && r.y < s.y + s.hauteur && s.y < r.y + r.hauteur;
        expect(chevauche, `${r.id} et ${s.id}`).toBe(false);
      }
    }
  });

  it('fermé, le dépliage redonne le pavé ; à plat, il donne le patron vu de face', () => {
    const S = sommetsPave(pave);
    const ferme = patron3D(pave, 0);
    for (const f of FACES) {
      const pts = ferme.find((x) => x.id === f.id).points;
      for (const p of pts) expect(f.sommets.some((i) => proches(S[i], p))).toBe(true);
      // Même orientation que la face du pavé : la normale reste extérieure.
      const n = normale(pts);
      const m = normale(f.sommets.map((i) => S[i]));
      expect(n[0] * m[0] + n[1] * m[1] + n[2] * m[2]).toBeGreaterThan(0);
    }
    const plat = patron3D(pave, 1);
    const { rectangles } = patronPave(pave);
    for (const f of plat) {
      for (const p of f.points) expect(p[2]).toBeCloseTo(pave.largeur / 2, 9);
      expect(normale(f.points)[2]).toBeGreaterThan(0);
      // Coordonnées du patron 2D : x décalé, y vers le bas.
      const r = rectangles.find((x) => x.id === f.id);
      const xs = f.points.map((p) => p[0] + pave.longueur / 2 + pave.largeur);
      const ys = f.points.map((p) => pave.hauteur / 2 + pave.largeur - p[1]);
      expect(Math.min(...xs)).toBeCloseTo(r.x, 9);
      expect(Math.max(...xs)).toBeCloseTo(r.x + r.largeur, 9);
      expect(Math.min(...ys)).toBeCloseTo(r.y, 9);
      expect(Math.max(...ys)).toBeCloseTo(r.y + r.hauteur, 9);
    }
  });

  it('pendant le dépliage, les faces gardent leurs dimensions', () => {
    for (const t of [0.25, 0.5, 0.8]) {
      for (const f of patron3D(pave, t)) {
        const [p, q, r] = f.points;
        const a = Math.hypot(...p.map((x, i) => x - q[i]));
        const b = Math.hypot(...q.map((x, i) => x - r[i]));
        const dims = FACES.find((x) => x.id === f.id).dims.map((d) => pave[d]);
        expect([a, b].map((x) => Math.round(x * 1e9) / 1e9).sort()).toEqual(dims.sort());
      }
    }
  });
});

describe('Prisme droit et cylindre (5e)', () => {
  it('prisme à base triangle rectangle 3-4-5', () => {
    const p = prismeTriangle({ a: 3, b: 4, h: 5 });
    expect(p.c).toBe(5);
    expect(p.perimetreBase).toBe(12);
    expect(p.aireBase).toBe(6);
    expect(p.aireLaterale).toBe(60);
    expect(p.aireTotale).toBe(72);
    expect(p.volume).toBe(30);
    // Relation d'Euler pour un polyèdre : F + S − A = 2.
    expect(p.faces + p.sommets - p.aretes).toBe(2);
  });

  it('cylindre avec π ≈ 3,14', () => {
    const c = cylindre({ r: 2, h: 5 });
    expect(c.perimetreBase).toBe(12.56);
    expect(c.aireBase).toBe(12.56);
    expect(c.aireLaterale).toBe(62.8);
    expect(c.volume).toBe(62.8);
    expect(c.aireTotale).toBe(87.92);
    expect(cylindre({ r: 1, h: 1 }, Math.PI).volume).toBeCloseTo(Math.PI, 5);
  });
});
