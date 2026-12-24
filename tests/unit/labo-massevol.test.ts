import { describe, expect, it } from 'vitest';
import { COUCHES, LACHERS, SOLIDES, TABLE, arret, enfoncer, masseDe, massevolDepart, niveau, placerObjet, prendre, versable } from '../../src/lab-engine/models/massevol/modele';
import { jouer } from './outils-4e';

const fmt = (x: number, d = 2) => x.toFixed(d).replace('.', ',');
describe('modèle masse volumique', () => {
  it('chaque objet a la masse volumique de sa matière, et un volume lisible', () => {
    for (const s of SOLIDES) {
      expect(Number.isInteger(s.V)).toBe(true);
      expect(masseDe(s) / s.V).toBeCloseTo(s.rho, 1);
      if (s.matiere) expect(TABLE.find((t) => t.id === s.matiere)!.rho).toBe(s.rho);
      else expect(TABLE.every((t) => Math.abs(t.rho - s.rho) > 1)).toBe(true);
    }
  });
  it('un objet qui flotte déplace sa masse d’eau, puis son volume une fois enfoncé', () => {
    let m = placerObjet(prendre(massevolDepart(), 'bouchon'), 'eprouvette');
    expect(niveau(m)).toBe(56);
    expect(m.plonges).toEqual([]);
    m = enfoncer(m);
    expect(niveau(m)).toBe(75);
    expect(m.plonges).toEqual(['bouchon']);
    expect(niveau(placerObjet(prendre(m, 'ecrou'), 'eprouvette'))).toBe(60);
  });
  it('place des objets dans la colonne', () => {
    expect(LACHERS.map((l) => arret(l.rho, COUCHES))).toEqual(['fond', 'sirop', 'eau', 'huile', 'alcool']);
    expect(arret(0.95, ['huile'])).toBe('fond');
    expect(versable(massevolDepart({ colonne: ['eau'] }), 'alcool')).toBe(false);
    expect(versable(massevolDepart({ colonne: ['eau', 'huile'] }), 'alcool')).toBe(true);
    expect(versable(massevolDepart({ colonne: ['alcool'] }), 'eau')).toBe(false);
  });
});
const mesurerObjet = (j: any, id: string, matiere: string | null) => {
  const s = SOLIDES.find((x) => x.id === id)!;
  j.a.prendre(id);
  j.a.peser();
  j.a.plonger();
  if (s.rho < 1) j.a.enfoncer();
  expect(j.a.calculer(String(j.r().niveau - 50), fmt(masseDe(s) / s.V))).toBe(true);
  j.a.nommer(matiere ?? 'aucune');
  expect(j.m().solides[id].matiereJuste).toBe(true);
};
describe('atelier masse-volumique-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('masse-volumique-4e');
    j.voirTout();
    expect(j.m().poste).toBe('colonne');
    j.a.prendre('cylindre');
    expect(j.a.calculer('16', '2,7')).toBe(false);
    j.a.peser();
    j.a.pres();
    j.a.plonger();
    expect(j.a.calculer('66', '2,7')).toBe(false);
    expect(j.message()).toContain('50 mL');
    for (const id of ['cylindre', 'ecrou', 'barreau', 'bille', 'bracelet', 'bouchon', 'olive']) mesurerObjet(j, id, SOLIDES.find((s) => s.id === id)!.matiere);
    j.mesurer();
    j.affichage();
    for (const [l, rho] of [['huile', '0,92'], ['alcool', '0,79']]) {
      j.a.liquide(l);
      j.a.tarer();
      expect(j.message()).toContain('bécher');
      j.a.becher();
      j.a.verser();
      expect(j.message()).toContain('oublié');
      expect(j.a.rhoLiquide(fmt(j.r().balance / 50))).toBe(false);
      j.a.becher();
      j.a.becher();
      j.a.tarer();
      j.a.verser();
      expect(j.a.rhoLiquide(rho)).toBe(true);
    }
    j.mesurer();
    j.affichage();
    j.a.verserCouche('eau');
    j.a.verserCouche('alcool');
    expect(j.message()).toContain('huile');
    for (const c of ['huile', 'alcool', 'sirop']) j.a.verserCouche(c);
    j.mesurer();
    j.a.lacher();
    expect(j.message()).toContain('prévision');
    for (const l of LACHERS) {
      j.a.choisirLacher(l.id);
      j.a.prevoir(l.id === 'vis' ? 'sirop' : arret(l.rho, COUCHES));
      j.a.lacher();
    }
    expect(j.r().previsionsJustes).toBe(4);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('masse-volumique-4e');
    let juge = j.defi('couronne');
    mesurerObjet(j, 'couronne', null);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('liquide-x');
    j.a.becher();
    j.a.tarer();
    j.a.verser();
    j.a.nommerX('glycerine');
    expect(j.m().nomX).toBe(null);
    expect(j.a.rhoLiquide('1,26')).toBe(true);
    j.a.nommerX('glycerine');
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('cinq-sur-cinq');
    for (const c of COUCHES) j.a.verserCouche(c);
    for (const l of LACHERS) {
      j.a.choisirLacher(l.id);
      j.a.prevoir(arret(l.rho, COUCHES));
      j.a.lacher();
    }
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});
