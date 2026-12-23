import { describe, expect, it } from 'vitest';
import { SITUATIONS, chargementDepart, dedans, ecrireDemi, ecrireIneq, enfoncement, essayer, intersection, solutions, vraie } from '../../src/lab-engine/models/inequations/modele';
import { jouer } from './outils-4e';

describe('modèle inéquations', () => {
  it('écrit et résout chaque inéquation', () => {
    const t = Object.fromEntries(SITUATIONS.map((s) => [s.id, s.ineqs.map((q) => `${ecrireIneq(q)} → ${ecrireDemi(solutions(q))}`)]));
    expect(t.pirogue).toEqual(['50x + 250 ≤ 650 → x ≤ 8', '500x − 2 000 ≥ 500 → x ≥ 5']);
    expect(t.negatif).toEqual(['−3x ≤ 12 → x ≥ −4']);
    expect(t.fraction).toEqual(['1 − 4x < 2x − 8 → x > 3/2']);
    expect(t.systeme).toEqual(['2x + 3 ≥ −5 → x ≥ −4', '4 − x > 1 → x < 3']);
    expect(t.budget).toEqual(['350x + 800 ≤ 5 000 → x ≤ 12', 'x > 8 → x > 8']);
  });
  it('les solutions calculées sont exactement les nombres qui rendent l’inégalité vraie', () => {
    for (const s of SITUATIONS) for (const q of s.ineqs) for (let x = -20; x <= 20; x += 0.25) expect(dedans(solutions(q), x), `${ecrireIneq(q)} en ${x}`).toBe(vraie(q, x));
  });
  it('parties communes', () => {
    const c = Object.fromEntries(SITUATIONS.map((s) => [s.id, intersection(s.ineqs.map(solutions)).texte]));
    expect(c).toMatchObject({ pirogue: '[5 ; 8]', systeme: '[−4 ; 3[', vide: 'aucun nombre', budget: ']8 ; 12]', simple: ']−∞ ; 3[' });
  });
  it('charge et essais bornés', () => {
    expect(enfoncement(600)).toBe(10);
    expect(essayer(chargementDepart(), 99).x).toBe(14);
    expect(essayer(chargementDepart('simple'), 2.3).x).toBe(2.5);
  });
});

const resoudre = (j: Awaited<ReturnType<typeof jouer>>, l: [number, number, 'g' | 'd', boolean][]) =>
  l.forEach(([n, d, cote, inclus], k) => {
    j.a.ruban(k);
    j.a.ecrireBorne(n, d);
    j.a.cote(cote);
    if (j.m().poses[k].demi.inclus !== inclus) j.a.crochet(k);
    j.a.verifier();
    expect(j.m().poses[k].juste, j.message()).toBe(true);
  });

describe('atelier pirogue-inequations-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('pirogue-inequations-4e');
    j.voirTout();
    for (let k = 0; k < 8; k++) j.a.pas(1);
    expect(j.r().surcharge).toBe(true);
    expect(j.message()).toContain('faux');
    j.a.pas(-3);
    j.a.verifier();
    expect(j.message()).toContain('Pose d’abord');
    j.a.ecrireBorne(9, 1);
    j.a.verifier();
    expect(j.message()).toContain('borne ne convient pas');
    resoudre(j, [[8, 1, 'g', true], [5, 1, 'd', true]]);
    expect(j.r().commun.texte).toBe('[5 ; 8]');
    j.mesurer();
    j.a.retourner();
    j.a.situation('negatif');
    j.a.ecrireBorne(-4, 1);
    j.a.cote('g');
    j.a.verifier();
    expect(j.message()).toContain('change de sens');
    resoudre(j, [[-4, 1, 'd', true]]);
    j.a.situation('systeme');
    resoudre(j, [[-4, 1, 'd', true], [3, 1, 'g', false]]);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('pirogue-inequations-4e');
    let juge = j.defi('budget');
    resoudre(j, [[12, 1, 'g', true], [8, 1, 'd', false]]);
    j.a.verdict('aucun');
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.verdict('oui');
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('vide');
    resoudre(j, [[5, 1, 'd', false], [2, 1, 'g', true]]);
    j.a.verdict('aucun');
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('fraction');
    resoudre(j, [[3, 2, 'd', false]]);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});
