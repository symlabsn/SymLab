import { describe, expect, it } from 'vitest';
import * as C from '@/lab-engine/models/cadre/modele';
import { moteurCadre, resoudreCadre } from '@/lab-engine/models/cadre/moteur';
import { ARBRES, BATIMENTS, REPERES, TAS } from '@/lab-engine/web/cadre/terrains';

const avec = (l: C.Lieu, ...x: C.Element[]) => x.reduce((m, a) => C.basculer(m, a), C.allerLieu(C.cadreDepart(), l));
const b = (m: C.Cadre) => C.bilan(m.lieu, m.etats[m.lieu]);
const aout = (m: C.Cadre) => C.avancer(m, C.jusquAout(m.etats[m.lieu]));

describe('cadre de vie : modèle', () => {
  it('classe les valeurs selon les limites affichées', () => {
    expect([1, 2, 4, 5].map((v) => C.niveau('proprete', v))).toEqual(['bon', 'moyen', 'moyen', 'mauvais']);
    expect([20, 19, 10, 9].map((v) => C.niveau('vegetation', v))).toEqual(['bon', 'moyen', 'moyen', 'mauvais']);
  });
  it('au départ, la forêt a la meilleure note, puis le village, puis la ville', () => {
    const p = C.LIEUX.map((l) => C.bilan(l, C.etatDepart(l)).points);
    expect(p[2]).toBeGreaterThan(p[1]);
    expect(p[1]).toBeGreaterThan(p[0]);
  });
  it('« Aller en août » mène toujours en août, un an plus tard si on y est déjà', () => {
    const m = aout(C.cadreDepart());
    expect(C.moisCalendrier(m.etats.ville)).toBe(7);
    expect(m.etats.ville.mois).toBe(3);
    expect(aout(m).etats.ville.mois).toBe(15);
  });
  it('sans canal la zone basse est inondée ; avec canal et collecte elle reste sèche ; bouché, il n’évacue plus', () => {
    expect(b(aout(avec('ville'))).inonde).toBeGreaterThanOrEqual(40);
    expect(b(aout(avec('ville', 'canal', 'collecte'))).inonde).toBeLessThan(10);
    const m = aout(avec('ville', 'canal'));
    expect(C.canalBouche(m.etats.ville)).toBe(true);
    expect(b(m).inonde).toBeGreaterThan(40);
    expect(resoudreCadre(m).diagnostics.map((d) => d.code)).toContain('canal-bouche');
  });
  it('les jeunes arbres arrosés deviennent adultes en douze mois ; sans eau, un sur trois survit', () => {
    const an = (m: C.Cadre) => C.avancer(C.planter(m), 12);
    expect(b(an(avec('village', 'eau'))).arbres).toBe(C.DONNEES.village.arbres + 6);
    expect(b(an(avec('village'))).arbres).toBe(C.DONNEES.village.arbres + 2);
  });
  it('dégrader la forêt fait baisser les arbres et les oiseaux', () => {
    const m = C.avancer(avec('foret', 'coupe'), 4);
    expect(b(m).arbres).toBe(48 - 16);
    expect(b(m).especes).toBeLessThan(16);
    expect(C.arbresVisibles('foret', m.etats.foret)).toEqual({ debout: 32, adultes: 0, jeunes: [] });
  });
  it('trois aménagements et des arbres donnent au moins 12 points en ville', () => {
    let m = avec('ville', 'collecte', 'canal', 'eau');
    for (let i = 0; i < 4; i++) m = C.planter(m);
    m = C.avancer(m, 12);
    expect(m.etats.ville.plantations).toBe(3);
    expect(b(m).points).toBeGreaterThanOrEqual(12);
  });
  it('la note de l’élève se juge sur la valeur du jour du relevé', () => {
    let m = C.noter(C.cadreDepart(), 'proprete', 'moyen');
    expect(C.noteJuste(m, 'ville', 'proprete')).toBe(true);
    m = C.avancer(m, 4);
    expect(C.noteJuste(m, 'ville', 'proprete')).toBe(true);
    expect(C.noteJuste(C.noter(m, 'proprete', 'bon'), 'ville', 'proprete')).toBe(false);
    // Recommencer remet le lieu en mai, sans effacer les observations déjà notées.
    expect(C.notesJustes(C.recommencer(m), 'ville')).toBe(C.notesJustes(m, 'ville'));
  });
  it('une mesure garde les huit valeurs, les niveaux et le total', () => {
    const m = C.cadreDepart();
    const d = moteurCadre.mesurer(m, moteurCadre.resoudre(m).resultat);
    expect(Object.keys(d.valeurs)).toEqual([...C.CRITERES]);
    expect(d.texte).toContain('mai (année 1)');
  });
});

describe('cadre de vie : maquettes', () => {
  it.each([...C.LIEUX])('%s : arbres, tas et repères en nombre voulu, sur la maquette', (l) => {
    expect(ARBRES[l]).toHaveLength(C.DONNEES[l].arbres + 18);
    expect(TAS[l]).toHaveLength(C.TAS_MAX);
    for (const c of C.CRITERES) expect(REPERES[l][c]).toHaveLength(3);
    for (const [x, z] of [...TAS[l], ...ARBRES[l].map((a: { x: number; z: number }) => [a.x, a.z])]) {
      expect(Math.abs(x)).toBeLessThan(6);
      expect(Math.abs(z)).toBeLessThan(4);
    }
    // Aucun tas dans une maison.
    for (const [x, z] of TAS[l]) for (const [type, bx, bz] of BATIMENTS[l] as [string, number, number][]) if (type === 'maison') expect(Math.abs(x - bx) > 0.3 || Math.abs(z - bz) > 0.25).toBe(true);
  });
});
