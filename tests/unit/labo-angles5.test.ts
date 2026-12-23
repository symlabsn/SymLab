import { describe, expect, it } from 'vitest';
import * as A from '../../src/lab-engine/models/angles/modele';
import { angle } from '../../src/lab-engine/models/figures/modele';

describe('modèle angles et droites', () => {
  const a = { ...A.anglesDepart(), aimant: false, station: 'secante' as const };
  it('les huit mesures sont celles des secteurs dessinés', () => {
    for (const [d1, d2, s] of [[0, 15, 60], [-12, 7, 101], [20, 20, 50]]) {
      const x = { ...a, d1, d2, s };
      for (let n = 1; n <= 8; n++) {
        const { o, debut, ouverture } = A.secteur(x, n);
        expect(angle(A.vers(o, debut, 3), o, A.vers(o, debut + ouverture, 3))).toBeCloseTo(A.mesureAngle(x, n), 8);
        expect(ouverture).toBeGreaterThan(0);
      }
      const { A: P, B } = A.intersections(x);
      expect(P.y - B.y).toBeCloseTo(A.ECART, 9);
    }
  });
  it('relations : internes entre les droites, alternes de part et d’autre de la sécante', () => {
    const x = { ...a, d1: 0, d2: 0, s: 70 };
    // Milieu de chaque secteur : au-dessus ou au-dessous des droites, à gauche ou à droite de (s).
    const place = (n: number) => {
      const { o, debut, ouverture } = A.secteur(x, n);
      const p = A.vers(o, debut + ouverture / 2, 1);
      const interne = p.y < 3 && p.y > -3;
      const droite = p.x * Math.sin((70 * Math.PI) / 180) - p.y * Math.cos((70 * Math.PI) / 180) > 0;
      return { interne, droite };
    };
    for (let i = 1; i <= 4; i++)
      for (let j = 5; j <= 8; j++) {
        const [p, q] = [place(i), place(j)];
        const r = A.relationDe(i, j);
        const attendu = p.droite !== q.droite && p.interne && q.interne ? 'alternes-internes' : p.droite !== q.droite && !p.interne && !q.interne ? 'alternes-externes' : p.droite === q.droite && p.interne !== q.interne ? 'correspondants' : 'autre';
        expect(r, `${i}-${j}`).toBe(attendu);
      }
    expect(A.relationDe(1, 3)).toBe('opposes');
    expect(A.relationDe(5, 6)).toBe('supplementaires');
  });
  it('égalités : opposés toujours, correspondants et alternes seulement si parallèles', () => {
    for (let d2 = -25; d2 <= 25; d2 += 1) {
      const x = { ...a, d1: 10, d2, s: 72 };
      for (let i = 1; i <= 8; i++)
        for (let j = i + 1; j <= 8; j++) {
          const r = A.relationDe(i, j);
          const eg = A.mesureAngle(x, i) === A.mesureAngle(x, j);
          if (r === 'opposes') expect(eg).toBe(true);
          if (r === 'supplementaires') expect(A.mesureAngle(x, i) + A.mesureAngle(x, j)).toBe(180);
          if (['correspondants', 'alternes-internes', 'alternes-externes'].includes(r)) expect(eg).toBe(d2 === 10);
        }
    }
  });
  it('gestes : ordre des demi-droites, bornes, calage', () => {
    let x = A.anglesDepart();
    x = A.tournerRayon(x, 1, 93);
    expect(x.rayons).toEqual([0, 95, 110]);
    x = A.tournerRayon(x, 1, 170);
    expect(x.rayons[1]).toBe(105);
    expect(A.tournerRayon(x, 2, -175).rayons[2]).toBe(180);
    expect(A.tournerDroite(x, 'd2', 187).d2).toBe(5);
    expect(A.tournerSecante(x, -90).s).toBe(90);
    x = A.choisirAngle(A.choisirAngle(x, 1), 2);
    expect(x.paire).toEqual([1, 2]);
    x = A.choisirAngle(x, 5); // paire complète : on en commence une autre
    expect(x.paire).toEqual([5]);
    expect(A.choisirAngle(x, 5).paire).toEqual([]);
    expect(A.nommer({ ...x, paire: [1, 5] }, 'correspondants')).toMatchObject({ juste: true, angles: { trouvees: ['correspondants'] } });
    expect(A.nommer({ ...x, paire: [1, 5] }, 'opposes').juste).toBe(false);
  });
});
