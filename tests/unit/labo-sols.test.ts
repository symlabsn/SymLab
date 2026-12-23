import { describe, expect, it } from 'vitest';
import { sols5e } from '../../src/lab-engine/experiences/sols-5e';
import * as S from '../../src/lab-engine/models/sols/modele';
import { ECHANTILLONS, moteurSols, resoudreSols } from '../../src/lab-engine/models/sols/moteur';
import { DETAILS, LEGENDES_TEXTURE } from '../../src/lab-engine/web/sols/affichage.js';

const debut = S.solsInitiaux;
const comp = (id: S.IdSol) => S.SOLS[id].composition;

describe('sols : profils', () => {
  it('les couches se suivent sans trou jusqu’à 1,50 m, l’humus diminue avec la profondeur', () => {
    for (const s of Object.values(S.SOLS)) {
      expect(s.horizons[0].de).toBe(0);
      expect(s.horizons.at(-1)!.a).toBe(S.PROFONDEUR);
      s.horizons.slice(1).forEach((h, i) => {
        expect(h.de).toBe(s.horizons[i].a);
        expect(h.humus).toBeLessThan(s.horizons[i].humus);
      });
      expect(s.composition.sable + s.composition.limon + s.composition.argile).toBe(100);
    }
  });
  it('on ne touche que les couches du bloc choisi', () => {
    expect(S.toucherHorizon(debut(), 'niayes-1').vus).toEqual([]);
    const f = S.toucherHorizon(S.toucherHorizon(debut(), 'dior-1'), 'dior-1');
    expect(f.vus).toEqual(['dior-1']);
    expect(S.vusDuSol(f, 'dior')).toBe(1);
  });
});

describe('sols : bocaux', () => {
  it('les sables, puis les limons, puis les argiles se déposent', () => {
    const b = (i: number) => S.bocal(comp('hollalde'), S.INSTANTS_BOCAL[i].t);
    expect(b(0)).toMatchObject({ sable: 0, limon: 0, argile: 0 });
    expect(b(1).sable).toBeCloseTo(4);
    expect(b(1).limon).toBeLessThan(0.1);
    expect(b(4).limon).toBeCloseTo(12.8);
    expect(b(4).argile).toBeLessThan(1);
    expect(b(7)).toMatchObject({ trouble: 0 });
    for (const id of S.IDS_SOLS) {
      const f = S.bocal(comp(id), 172800);
      expect(f.sable + f.limon + f.argile).toBeCloseTo(S.DEPOT_TOTAL);
    }
    for (let i = 1; i < 8; i++) expect(b(i).trouble).toBeLessThanOrEqual(b(i - 1).trouble);
  });
});

describe('sols : texture', () => {
  it('l’argile fait tenir la terre', () => {
    const t = (argile: number) => S.toucher({ sable: 100 - argile, limon: 0, argile, humus: 0 });
    expect([0, 9, 10, 20, 34, 35, 80].map(t)).toEqual(['coule', 'coule', 'boule', 'casse', 'casse', 'anneau', 'anneau']);
    expect(S.IDS_SOLS.map((id) => S.nomTexture(comp(id)))).toEqual(['sableux', 'argileux', 'sableux et humifère']);
  });
  it('le mélange fait toujours 100 %', () => {
    const f = S.changerMelange(S.changerMelange(debut(), { sable: 90 }), { argile: 40 });
    expect(f.melange).toMatchObject({ sable: 60, argile: 40, limon: 0 });
    expect(S.changerMelange(f, { humus: 50 }).melange.humus).toBe(10);
  });
});

describe('sols : infiltration', () => {
  it('l’eau se conserve et le classement des sols est respecté', () => {
    for (const id of S.IDS_SOLS)
      for (const t of S.INSTANTS_EAU) {
        const c = S.colonne(comp(id), t);
        expect(c.surface + c.terre + c.becher).toBeCloseTo(S.EAU_VERSEE);
        expect(Math.min(c.surface, c.terre, c.becher)).toBeGreaterThanOrEqual(0);
      }
    const a = (id: S.IdSol) => S.colonne(comp(id), 10).becher;
    expect(a('dior')).toBeGreaterThan(180);
    expect(a('niayes')).toBeGreaterThan(0);
    expect(a('niayes')).toBeLessThan(20);
    expect(S.colonne(comp('hollalde'), 60).becher).toBe(0);
    expect(S.colonne(comp('hollalde'), 300).finie).toBe(true);
    expect(S.retenue(comp('dior'))).toBeLessThan(S.retenue(comp('niayes')));
  });
  it('sans eau versée, le temps n’avance pas ; changer la terre vide la colonne', () => {
    expect(S.changerTemps(debut(), 5).temps).toBe(0);
    const f = S.changerTemps(S.verser(debut()), 9);
    expect(S.minutes(f)).toBe(12);
    expect(S.changerMelange(f, { sable: 10 })).toMatchObject({ verse: false, temps: 0 });
  });
});

describe('sols : tableau et expérience', () => {
  const etat = (...m: S.Sols[]) => ({ montage: m.at(-1), mesures: m.map((x, i) => ({ n: i + 1, donnees: moteurSols.mesurer(x, resoudreSols(x)) })) }) as never;
  const defi = (id: string) => sols5e.defis.find((d) => d.id === id)!;
  const mel = (sable: number, argile: number, humus: number) => S.changerMelange(S.changerMelange(debut(), { sable }), { argile, humus });
  const eau = (f: S.Sols, min: number) => S.changerTemps(S.verser(S.changerPoste(f, 'eau')), S.INSTANTS_EAU.indexOf(min));
  it('le tableau se complète', () => {
    const f = S.LIGNES.reduce((x, l) => S.IDS_SOLS.reduce((y, q) => S.noterTableau(y, l, q, S.TABLEAU[l].reponse[q]), x), debut());
    expect(S.tableauJuste(debut())).toBe(false);
    expect(S.tableauJuste(f)).toBe(true);
    expect(S.tableauJuste(S.noterTableau(f, 'passe', 'dior', 2))).toBe(false);
  });
  it('les trois défis ont une solution et refusent un essai vide', () => {
    for (const d of sols5e.defis) expect(d.reussi(etat(debut())).ok).toBe(false);
    expect(defi('maraicher').reussi(etat(eau(mel(90, 5, 10), 15))).ok).toBe(true);
    expect(defi('maraicher').reussi(etat(eau(mel(30, 60, 2), 15))).ok).toBe(false);
    expect(defi('cent-millilitres').reussi(etat(eau(mel(80, 17, 7), 30))).ok).toBe(true);
    expect(defi('cent-millilitres').reussi(etat(eau(mel(90, 5, 0), 30))).ok).toBe(false);
    const b = (f: S.Sols, i: number) => S.changerInstant(S.changerPoste(f, 'bocal'), i);
    expect(defi('bocal-mystere').reussi(etat(b(mel(50, 25, 2), 7))).ok).toBe(true);
    expect(defi('bocal-mystere').reussi(etat(b(mel(50, 25, 2), 4))).ok).toBe(false);
  });
  it('les réponses numériques suivent le modèle', () => {
    expect(Math.round(S.EAU_VERSEE - S.retenue(comp('dior')))).toBe(188);
    expect(S.bocal(comp('niayes'), 172800).sable).toBeCloseTo(28);
    expect(ECHANTILLONS).toHaveLength(4);
  });
  it('chaque légende a un nom et une explication', () => {
    for (const l of [...Object.values(DETAILS).flat(), ...LEGENDES_TEXTURE, ...S.HORIZONS] as { nom: string; texte: string }[]) expect(l.nom.length * l.texte.length).toBeGreaterThan(50);
  });
});
