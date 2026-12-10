// Modèle « constructions géométriques » : les instruments construisent exactement, les lectures
// imitent la règle (mm) et le rapporteur (degré), une droite « à l'œil » n'est pas perpendiculaire.
import { describe, expect, it } from 'vitest';
import { angleDroites, intersectionCercles, type Figure } from '../../src/lab-engine/models/geometrie/modele';
import { ajouterPoint, gommer, poserInstrument, tracerCercle, tracerParallele, tracerPerpendiculaire, tracerRegle } from '../../src/lab-engine/models/geometrie/actions';
import { resoudreFigure } from '../../src/lab-engine/models/geometrie/moteur';

const depart = (): Figure => ({
  points: [{ id: 'A', nom: 'A', x: 6, y: 2, fixe: true }],
  droites: [{ id: 'd', nom: '(d)', x: 2, y: 8, dx: 0.96, dy: -0.28, outil: 'enonce', appuis: [], fixe: true }],
  cercles: [],
  instrument: null,
  outilsUtilises: [],
  compteur: 0,
});

describe('constructions géométriques', () => {
  it('l’équerre trace une perpendiculaire exacte ; le rapporteur lit 90°', () => {
    const { figure, id } = tracerPerpendiculaire(depart(), 'd', 'A');
    const f = poserInstrument(figure, { type: 'angle', d1: 'd', d2: id! });
    const r = resoudreFigure(f);
    expect(r.lecture?.valeur).toBe(90);
    expect(r.relations).toEqual([{ a: 'd', b: id, type: 'perpendiculaires' }]);
    expect(f.outilsUtilises).toEqual(['equerre']);
  });

  it('deux perpendiculaires à une même droite sont parallèles', () => {
    let f = depart();
    f = ajouterPoint(f, 12, 3).figure;
    const B = f.points[1].id;
    const p1 = tracerPerpendiculaire(f, 'd', 'A');
    const p2 = tracerPerpendiculaire(p1.figure, 'd', B);
    const r = resoudreFigure(poserInstrument(p2.figure, { type: 'angle', d1: p1.id!, d2: p2.id! }));
    expect(r.lecture?.valeur).toBeNull();
    expect(r.relations.some((x) => x.type === 'paralleles')).toBe(true);
  });

  it('une droite tracée à la règle « à l’œil » : le rapporteur lit 88°, l’assistant le signale', () => {
    let f = depart();
    // Direction perpendiculaire à (d), tournée de 2° : la droite fait 88° avec (d).
    const a = (2 * Math.PI) / 180;
    const [ux, uy] = [0.28 * Math.cos(a) - 0.96 * Math.sin(a), 0.28 * Math.sin(a) + 0.96 * Math.cos(a)];
    f = ajouterPoint(f, 6 + 3 * ux, 2 + 3 * uy).figure;
    const H = f.points.at(-1)!.id;
    const t = tracerRegle(f, 'A', H);
    const r = resoudreFigure(poserInstrument(t.figure, { type: 'angle', d1: 'd', d2: t.id! }));
    expect(r.lecture?.valeur).toBeGreaterThanOrEqual(85);
    expect(r.lecture?.valeur).toBeLessThan(90);
    expect(r.diagnostics.map((d) => d.code)).toContain('presque-perpendiculaires');
  });

  it('la parallèle passe par le point et la règle graduée lit au millimètre', () => {
    let f = ajouterPoint(depart(), 3, 3).figure;
    const B = f.points.at(-1)!.id;
    const par = tracerParallele(f, 'd', B);
    expect(angleDroites(par.figure.droites[0], par.figure.droites[1])).toBeLessThan(1e-9);
    f = poserInstrument(par.figure, { type: 'longueur', a: 'A', b: B });
    // AB = √(9 + 1) = 3,162… → 3,2 cm
    expect(resoudreFigure(f).lecture?.valeur).toBeCloseTo(3.2, 10);
  });

  it('distance d’un point à une droite (équerre + règle)', () => {
    const f = poserInstrument(depart(), { type: 'distance', p: 'A', d: 'd' });
    // |(6-2)(-0,28) - (2-8)(0,96)| = |-1,12 + 5,76| = 4,64 → 4,6 cm
    expect(resoudreFigure(f).lecture?.valeur).toBeCloseTo(4.6, 10);
  });

  it('médiatrice au compas : les intersections des deux cercles sont à égale distance de A et B', () => {
    let f = ajouterPoint(depart(), 12, 2).figure;
    const B = f.points.at(-1)!.id;
    f = ajouterPoint(f, 9, 6).figure; // ouverture du compas
    const O = f.points.at(-1)!.id;
    const c1 = tracerCercle(f, 'A', O);
    // même ouverture depuis B : cercle de centre B passant par un point à la même distance
    const r = c1.figure.cercles[0].r;
    const c2 = { ...c1.figure.cercles[0], id: 'c2', cx: 12, cy: 2, centre: B, r };
    const pts = intersectionCercles(c1.figure.cercles[0], c2);
    expect(pts).toHaveLength(2);
    for (const p of pts) expect(Math.hypot(p.x - 6, p.y - 2)).toBeCloseTo(Math.hypot(p.x - 12, p.y - 2), 9);
  });

  it('un point posé près d’une intersection s’y accroche ; la gomme épargne l’énoncé', () => {
    const t = tracerPerpendiculaire(depart(), 'd', 'A');
    const pied = { x: 0, y: 0 };
    const d = t.figure.droites;
    const det = d[0].dx * d[1].dy - d[0].dy * d[1].dx;
    const k = ((d[1].x - d[0].x) * d[1].dy - (d[1].y - d[0].y) * d[1].dx) / det;
    pied.x = d[0].x + k * d[0].dx;
    pied.y = d[0].y + k * d[0].dy;
    const a = ajouterPoint(t.figure, pied.x + 0.2, pied.y - 0.1);
    const H = a.figure.points.at(-1)!;
    expect(Math.hypot(H.x - pied.x, H.y - pied.y)).toBeLessThan(1e-9);
    expect(gommer(a.figure, 'd').droites).toHaveLength(2);
    expect(gommer(a.figure, 'A').points).toHaveLength(2);
  });
});

describe('angles définis par trois points (6e, G5)', () => {
  it('lit l’angle AOB de 0 à 180° et construit un angle donné au rapporteur', async () => {
    const { tracerAngle, poserInstrument } = await import('../../src/lab-engine/models/geometrie/actions');
    const { lireInstrument } = await import('../../src/lab-engine/models/geometrie/moteur');
    const f0 = { points: [{ id: 'O', nom: 'O', x: 3, y: 8, fixe: true }, { id: 'A', nom: 'A', x: 7, y: 8, fixe: true }], droites: [], cercles: [], instrument: null, outilsUtilises: [], compteur: 0 };
    const r = tracerAngle(f0, 'O', 'A', 125);
    const B = r.figure.points.find((p) => p.id === r.id)!;
    expect(B.y).toBeLessThan(8); // au-dessus de [OA) : sens direct à l'écran
    expect(Math.hypot(B.x - 3, B.y - 8)).toBeCloseTo(4, 9);
    expect(r.figure.droites[0].outil).toBe('rapporteur');
    const l = lireInstrument(poserInstrument(r.figure, { type: 'angle3', a: 'A', o: 'O', b: r.id! }));
    expect(l?.valeur).toBe(125);
    expect(l?.objets).toBe(`angle AO${B.nom}`);
    expect(tracerAngle(f0, 'O', 'A', 0).id).toBeNull();
  });
});
