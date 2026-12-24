import { describe, expect, it } from 'vitest';
import { CELLULES, DOSSIERS, NORMES, PATIENTS, avis, celluleEn, cellulesDans, chute, partFaucilles, serum, type TypeCellule } from '../../src/lab-engine/models/sang/modele';
import { jouer } from './outils-4e';

describe('modèle du sang', () => {
  it('les dossiers sont lisibles avec les normes', () => {
    const l = (p: 'A' | 'B' | 'C' | 'D') => (Object.keys(NORMES) as (keyof typeof NORMES)[]).map((k) => avis(k, DOSSIERS[p].analyse[k]));
    expect(l('A')).toEqual(['normal', 'normal', 'normal', 'normal']);
    expect(l('B')).toEqual(['trop bas', 'normal', 'normal', 'trop bas']);
    expect(l('D')[1]).toBe('trop haut');
    expect(l('D')[2]).toBe('trop bas');
  });
  it('frottis : mêmes cellules à chaque passage, types cohérents', () => {
    for (const p of PATIENTS) {
      const a = cellulesDans(p, 0, 0, 1200);
      expect(a).toEqual(cellulesDans(p, 0, 0, 1200));
      const n = (t: TypeCellule) => a.filter((c) => c.type === t).length;
      expect(n('faucille') > 0).toBe(p === 'C');
      expect(n('blaste') > 100).toBe(p === 'D');
      for (const t of ['hematie', 'polynucleaire', 'lymphocyte', 'plaquette'] as TypeCellule[]) expect(n(t), `${p} ${t}`).toBeGreaterThan(0);
      const c = a.find((x) => x.type === 'polynucleaire')!;
      expect(celluleEn(p, c.x, c.y)!.type).toBe('polynucleaire');
    }
    expect(cellulesDans('B', 0, 0, 600).filter((c) => c.type === 'hematie').length).toBeLessThan(cellulesDans('A', 0, 0, 600).filter((c) => c.type === 'hematie').length * 0.75);
    expect(Object.keys(CELLULES)).toHaveLength(7);
  });
  it('tubes et vaisseau', () => {
    expect(chute(0)).toBe(0);
    expect(chute(24)).toBeGreaterThan(0.99);
    expect(serum(24)).toBeLessThan(0.55);
    expect(partFaucilles('A', false)).toBe(0);
    expect(partFaucilles('C', false)).toBeGreaterThan(partFaucilles('C', true));
  });
});
describe('atelier sang-composition-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('sang-composition-4e');
    j.voirTout();
    j.a.poste('frottis');
    j.a.toucherCentre();
    expect(j.message()).toContain('flou');
    j.a.nettete();
    j.a.toucherCentre();
    expect(j.message()).toContain('trop petites');
    j.a.objectif(100);
    j.a.nettete();
    for (let i = 0; i < 6; i++) { j.a.chercher(); j.a.toucherCentre(); }
    expect(j.m().trouvees.sort()).toEqual(['hematie', 'lymphocyte', 'monocyte', 'plaquette', 'polynucleaire']);
    j.mesurer();
    j.a.poste('tubes');
    for (let i = 0; i < 3; i++) j.a.attendre();
    expect(j.m().heures).toBe(6);
    j.mesurer();
    j.a.poste('vaisseau');
    j.a.patient('C');
    j.a.oxygene();
    expect(j.message()).toContain('faucille');
    j.mesurer();
    j.a.poste('analyse');
    for (const p of PATIENTS) { j.a.patient(p); if (p !== 'A') expect(j.a.conclure('sain')).toBe(false); expect(j.a.conclure(DOSSIERS[p].maladie)).toBe(true); }
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/);
    const couche = j.defi('couche');
    j.a.patient('D'); j.a.heures(6); j.mesurer();
    expect(couche()).toMatchObject({ ok: true });
    const blancs = j.defi('blancs');
    for (let i = 0; i < 3; i++) { j.a.chercher(); j.a.toucherCentre(); }
    j.mesurer();
    expect(blancs()).toMatchObject({ ok: true });
    for (const p of ['vaisseau', 'frottis', 'tubes', 'analyse']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});
