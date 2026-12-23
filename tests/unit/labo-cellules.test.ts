import { describe, expect, it } from 'vitest';
import * as C from '../../src/lab-engine/models/cellules/modele';
import { moteurCellules, resoudreCellules } from '../../src/lab-engine/models/cellules/moteur';

/** Lame posée et bien réglée à un objectif (huile au ×100). */
const regle = (p: C.Preparation, o: C.Objectif) => {
  let m = C.regler(C.objectif(C.placer(C.microscopeDepart(), p), o), C.CIBLE[o]);
  if (o === 100) m = C.huiler(m);
  return m;
};

describe('modèle microscope optique', () => {
  it('champ et mise au point', () => {
    expect(C.OBJECTIFS.map((o) => C.champ(o))).toEqual([4500, 1800, 450, 180]);
    expect(C.cellulesSurDiametre(10)).toBe(6);
    let m = C.regler(C.placer(C.microscopeDepart(), 'oignon'), 30);
    expect(C.nette(m)).toBe(false);
    m = C.tourner(m, 20);
    expect(C.nette(m)).toBe(true);
    m = C.objectif(m, 40);
    expect(C.nette(m)).toBe(false);
    expect(C.nette(C.tourner(m, 7))).toBe(true);
  });
  it('×100 : réservé aux préparations minces, net seulement dans l’huile', () => {
    expect(C.objectif(C.placer(C.microscopeDepart(), 'oignon'), 100).objectif).toBe(4);
    const sec = C.regler(C.objectif(C.placer(C.microscopeDepart(), 'bacteries'), 100), C.CIBLE[100]);
    expect(C.nette(sec)).toBe(false);
    expect(resoudreCellules(sec).diagnostics.map((d) => d.code)).toContain('huile');
    expect(C.nette(C.huiler(sec))).toBe(true);
    expect(C.huiler(C.placer(C.microscopeDepart(), 'joue')).huile).toBe(false);
  });
  it('lumière : trop faible ou trop forte, l’image n’est pas exploitable', () => {
    const m = regle('oignon', 10);
    expect(C.exposition(m)).toBe('bonne');
    expect(C.exposition(C.eclairer(m, 5))).toBe('sombre');
    expect(C.nette(C.eclairer(m, 5))).toBe(false);
    expect(C.exposition(C.eclairer(C.objectif(m, 4), 100))).toBe('eblouissante');
    // À lampe égale, l'image s'assombrit quand on grossit.
    expect(C.eclairement(regle('sang', 100))).toBeLessThan(C.eclairement(regle('sang', 40)));
  });
  it('chaque lame : structures visibles à un objectif permis, réglage net possible', () => {
    for (const p of C.PREPARATIONS) {
      const max = C.FICHE_PREPARATION[p].max as C.Objectif;
      expect(C.nette(regle(p, max)), p).toBe(true);
      for (const s of C.STRUCTURES_LAME[p]) expect(s.des, `${p} ${s.id}`).toBeLessThanOrEqual(max);
    }
  });
  it('objets stables d’un objectif à l’autre et quand on fait glisser la lame', () => {
    const a = C.objets('levure', 1, 75);
    expect(C.objets('levure', 1, 225).filter((o) => Math.abs(o.x) <= 75 && Math.abs(o.y) <= 75)).toEqual(a);
    expect(C.objets('levure', 2, 75)).not.toEqual(a);
    const o = a.find((q) => Math.abs(q.x) < 60 && Math.abs(q.y) < 60)!;
    expect(C.objets('levure', 1, 75, 10, 0).some((q) => Math.abs(q.x + 10 - o.x) < 1e-6 && Math.abs(q.y - o.y) < 1e-6)).toBe(true);
    const v = C.compteVrai(regle('levure', 40))!;
    expect(v.individus).toBeGreaterThan(4);
    expect(v.individus).toBeLessThan(20);
    expect(v.division).toBeLessThanOrEqual(v.individus);
    expect(C.compteVrai(regle('paramecie', 10))!.individus).toBeGreaterThan(2);
    const r = C.centrer(regle('racine', 40), 25, 0);
    expect(r.cx % 18).toBe(0);
    expect(C.compteVrai(r)!.individus).toBe(25);
  });
  it('identifier : seulement dans une image nette, une seule fois', () => {
    const flou = C.objectif(C.placer(C.microscopeDepart(), 'oignon'), 40);
    expect(C.identifier(C.regler(flou, 20), 'paroi').identifiees.oignon ?? []).toEqual([]);
    let m = C.colorer(regle('oignon', 40));
    for (const s of C.STRUCTURES_LAME.oignon) m = C.identifier(C.identifier(m, s.id), s.id);
    expect(m.identifiees.oignon).toHaveLength(C.STRUCTURES_LAME.oignon.length);
    expect(C.toutIdentifie(m, 'oignon')).toBe(true);
    // Changer de lame ne fait pas perdre ce qui est trouvé.
    expect(C.toutIdentifie(C.placer(m, 'joue'), 'oignon')).toBe(true);
  });
  it('photos : réglages gardés, légendes et commentaire, huit au plus', () => {
    expect(C.photographier(C.microscopeDepart()).captures).toHaveLength(0);
    let m = C.photographier(regle('sang', 100));
    m = C.legender(m, 1, 0.5, 0.4, '  Globule rouge ');
    m = C.legender(m, 1, 0.5, 0.4, '   ');
    m = C.commenter(m, 1, 'Pas de noyau.');
    m = C.placer(m, 'oignon');
    expect(m.captures[0]).toMatchObject({ n: 1, prep: 'sang', objectif: 100, huile: true, commentaire: 'Pas de noyau.', legendes: [{ x: 0.5, y: 0.4, texte: 'Globule rouge' }] });
    expect(C.nette(m.captures[0])).toBe(true);
    expect(C.retirerLegende(m, 1, 0).captures[0].legendes).toHaveLength(0);
    for (let i = 0; i < 9; i++) m = C.photographier(m);
    expect(m.captures).toHaveLength(C.CAPTURES_MAX);
    expect(new Set(m.captures.map((c) => c.n)).size).toBe(C.CAPTURES_MAX);
    // Une photo reste légère : rien que des réglages.
    expect(JSON.stringify(m.captures).length).toBeLessThan(3000);
  });
  it('mesure : taille par le diamètre, comptes effacés quand on change', () => {
    const m = C.colorer(C.noter(regle('oignon', 10), 'compteDiametre', 6));
    const r = moteurCellules.mesurer(m, resoudreCellules(m));
    expect(r.taille).toBe(300);
    expect(r.grossissement).toBe(100);
    expect(r.nette).toBe(true);
    expect(r.colorant).toBe(true);
    expect(C.objectif(m, 40).compteDiametre).toBeNull();
    expect(C.placer(m, 'levure').colorant).toBe(false);
    expect(C.placer(m, 'sang').colorant).toBe(true);
  });
  it('maquettes : étiquettes justes et division', () => {
    let m = C.microscopeDepart();
    for (const q of ['vegetale', 'animale'] as const) for (const s of C.STRUCTURES[q]) m = C.annoter(m, q, s, s);
    expect(resoudreCellules(m).annotations).toMatchObject({ vegetale: 5, animale: 3, total: 8 });
    m = C.annoter(m, 'vegetale', 'vacuole', 'chloroplaste');
    expect(resoudreCellules(m).diagnostics.map((d) => d.code)).toContain('etiquette');
    m = C.etapeDivision(C.etapeDivision(m, 5), 2);
    expect([m.maquette, m.etape, m.etapeMax]).toEqual(['division', 2, 5]);
    expect(C.etapeDivision(m, 99).etape).toBe(C.ETAPES_DIVISION.length - 1);
  });
});
