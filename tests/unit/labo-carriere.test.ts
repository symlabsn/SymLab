import { describe, expect, it } from 'vitest';
import { carriere5e as EXP } from '../../src/lab-engine/experiences/carriere-5e';
import * as S from '../../src/lab-engine/models/carriere/modele';
import { moteurCarriere, resoudreCarriere } from '../../src/lab-engine/models/carriere/moteur';
import { etape, faible, legendesVisibles, tonnes } from '../../src/lab-engine/web/carriere/affichage.js';

const debut = S.carriereInitiale;
const plan = (x: Partial<S.Plan> = {}): S.Plan => ({ site: 'plateau', extraction: 300, profondeur: 30, mesures: [], ...x });
const TOUTES = S.MESURES.map((m) => m.id);
const PARTIES = Array.from({ length: 32 }, (_, b) => TOUTES.filter((_m, i) => (b >> i) & 1));
const SOINS = ['foret', 'eau', 'champs'] as const;

describe('carrière : usages', () => {
  it('cinq roches, cinq objets différents', () => {
    expect(new Set(S.ROCHES.map((r) => r.objet)).size).toBe(5);
    expect(S.ROCHES.map((r) => r.objet).sort()).toEqual(S.OBJETS.map((o) => o.id).sort());
    const s = S.ROCHES.reduce((x, r) => S.associer(S.choisirRoche(x, r.id), r.objet), debut());
    expect(S.usagesJustes(s)).toBe(5);
    expect(S.usagesJustes(S.associer(debut(), 'engrais'))).toBe(0);
  });
});

describe('carrière : exploitation', () => {
  it('le volume creusé redonne le tonnage extrait', () => {
    for (const q of S.SITES)
      for (const profondeur of [12, 20, 35]) {
        const b = S.exploiter(plan({ site: q.id, profondeur, extraction: 200 }), 7);
        expect((b.cote ** 2 * (profondeur - q.sterile) * S.DENSITE) / 1000).toBeCloseTo(b.extrait, 6);
      }
    expect(S.exploiter(plan(), 20)).toMatchObject({ extrait: 6000, epuise: false });
  });
  it('la carrière ne dépasse jamais la surface autorisée', () => {
    const b = S.exploiter(plan({ extraction: 500, profondeur: 10 }), 20);
    expect(b.epuise).toBe(true);
    expect(b.cote).toBeCloseTo(S.COTE_MAX);
  });
  it('avant l’ouverture : ni poussière, ni pompage, ni boue', () => {
    expect(S.exploiter(plan({ profondeur: 35 }), 0)).toMatchObject({ extrait: 0, poussiere: 0, baissePuits: 0, boue: false, bruit: 40 });
  });
  it('chaque précaution a son effet, et son coût', () => {
    const sans = S.exploiter(plan({ site: 'village', profondeur: 15 }), 20);
    const avec = (m: S.Mesure) => S.exploiter(plan({ site: 'village', profondeur: 15, mesures: [m] }), 20);
    expect(avec('arrosage').poussiere).toBeLessThan(sans.poussiere);
    expect(avec('ecran').bruit).toBeCloseTo(sans.bruit - 7);
    expect([sans.boue, avec('decantation').boue]).toEqual([true, false]);
    expect(avec('recyclage').recycle).toBe(1200);
    for (const m of TOUTES) expect(avec(m).cout).toBeGreaterThan(sans.cout);
  });
  it('sous la nappe, le puits baisse, surtout s’il est proche', () => {
    expect(S.exploiter(plan({ profondeur: 30 }), 20).baissePuits).toBe(0);
    const [a, c] = (['village', 'plateau'] as const).map((id) => S.exploiter(plan({ site: id, profondeur: S.site(id).nappe + 5 }), 20));
    expect(a.sousNappe).toBe(c.sousNappe);
    expect(a.baissePuits).toBeGreaterThan(c.baissePuits);
  });
  it('c’est dans les champs que l’on perd le plus de terres', () => {
    const p = S.SITES.map((q) => S.exploiter(plan({ site: q.id }), 20).champsPerdus);
    expect(Math.max(...p)).toBe(p[1]);
  });
});

describe('carrière : remise en état et notes', () => {
  it('la terre gardée aide les plantes ; un trou abandonné reste nu et dangereux', () => {
    for (const a of S.AVENIRS) expect(S.remettre(plan({ mesures: ['terre'] }), 20, a.id, 20).vegetation).toBeGreaterThan(S.remettre(plan(), 20, a.id, 20).vegetation);
    expect(S.remettre(plan(), 20, 'abandon', 20)).toMatchObject({ danger: true, comble: 0 });
    expect(S.remettre(plan(), 20, 'abandon', 20).vegetation).toBeLessThan(15);
    expect(S.remettre(plan(), 20, 'eau', 20).eau).toBeGreaterThan(100);
    expect(S.remettre(plan(), 20, 'foret', 0)).toMatchObject({ vegetation: 0, eau: 0 });
  });
  it('des plans raisonnés existent sur A et C, jamais en abandonnant le trou', () => {
    const trouve = (site: S.IdSite, avenirs: readonly S.Avenir[]) => {
      for (let extraction = 100; extraction <= 500; extraction += 20) for (let profondeur = 10; profondeur <= 35; profondeur++) for (const mesures of PARTIES) for (const a of avenirs) if (S.raisonne(S.noter({ site, extraction, profondeur, mesures }, a))) return true;
      return false;
    };
    expect(trouve('plateau', SOINS)).toBe(true);
    expect(trouve('village', SOINS)).toBe(true);
    expect(trouve('champs', SOINS)).toBe(false);
    expect(trouve('plateau', ['abandon'])).toBe(false);
  });
  it('le conseil porte sur le premier critère trop faible', () => {
    expect(faible(S.noter(plan(), 'abandon'))?.id).toBe('avenir');
    expect(faible(S.noter({ site: 'plateau', extraction: 200, profondeur: 25, mesures: ['decantation', 'recyclage'] }, 'eau'))).toBeUndefined();
  });
});

describe('carrière : expérience', () => {
  const etat = (...m: S.Carriere[]) => ({ montage: m.at(-1), mesures: m.map((x, i) => ({ n: i + 1, donnees: moteurCarriere.mesurer(x, resoudreCarriere(x)) })) }) as never;
  const defi = (id: string, x: Partial<S.Carriere>) => EXP.defis.find((d) => d.id === id)!.reussi(etat({ ...debut(), poste: 'carriere', ans: 20, ...x })).ok;
  it('les défis ont une solution et refusent un essai vide', () => {
    for (const d of EXP.defis) expect(d.reussi(etat(debut())).ok).toBe(false);
    expect(defi('moins-de-terre', { site: 'plateau', extraction: 240, profondeur: 30, mesures: ['recyclage'] })).toBe(true);
    expect(defi('moins-de-terre', { site: 'plateau', extraction: 300, profondeur: 30 })).toBe(false);
    expect(defi('moins-de-terre', { site: 'plateau', extraction: 240, profondeur: 35, mesures: ['recyclage'] })).toBe(false);
    expect(defi('bon-voisin', { site: 'village', extraction: 200, profondeur: 30, mesures: ['arrosage', 'ecran', 'recyclage'] })).toBe(true);
    expect(defi('bon-voisin', { site: 'plateau', extraction: 300, profondeur: 30, mesures: ['arrosage', 'ecran'] })).toBe(false);
    expect(defi('quatre-partout', { site: 'plateau', extraction: 200, profondeur: 25, mesures: ['decantation', 'recyclage'], avenir: 'eau' })).toBe(true);
    expect(defi('quatre-partout', { site: 'plateau', extraction: 300, profondeur: 30, mesures: [...TOUTES], avenir: 'eau' })).toBe(false);
  });
  it('le poste « après » suit une carrière de 20 ans ; les réglages restent dans leurs bornes', () => {
    expect(S.changerPoste(debut(), 'apres').ans).toBe(20);
    expect(S.changerExtraction(debut(), 9000).extraction).toBe(500);
    expect(S.changerProfondeur(debut(), 1).profondeur).toBe(10);
    expect(S.choisirAvenir({ ...debut(), apres: 12 }, 'eau').apres).toBe(0);
    expect(S.basculerMesure(S.basculerMesure(debut(), 'terre'), 'arrosage').mesures).toEqual(['arrosage', 'terre']);
  });
  it('les phrases suivent la carrière', () => {
    const e = (p: Partial<S.Plan>, ans: number) => etape(ans, S.exploiter(plan(p), ans));
    expect(e({}, 0)).toMatch(/Rien/);
    expect(e({ profondeur: 35 }, 5)).toMatch(/sous la nappe/);
    expect(e({}, 5)).toMatch(/boueuse/);
    expect(e({ mesures: ['decantation'] }, 5)).toMatch(/claire/);
    expect([tonnes(3600), tonnes(300), tonnes(0)]).toEqual(['3,6 millions de t', '300 000 t', '0 t']);
    expect(legendesVisibles(debut())).toEqual([]);
    expect(legendesVisibles({ ...debut(), poste: 'carriere' })).toHaveLength(4);
  });
});
