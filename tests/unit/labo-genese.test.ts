import { describe, expect, it } from 'vitest';
import { geneseSol5e } from '../../src/lab-engine/experiences/genese-sol-5e';
import * as S from '../../src/lab-engine/models/genese/modele';
import { moteurGenese, resoudreGenese } from '../../src/lab-engine/models/genese/moteur';
import { etape, legendesVisibles } from '../../src/lab-engine/web/genese/affichage.js';

const debut = S.geneseInitiale;
const T = (ans: number) => S.former(S.TEMOIN, ans);

describe('genèse : la roche', () => {
  it('sans agent rien ne bouge ; les parts font toujours 100 %', () => {
    expect(S.alteration([], 2000)).toMatchObject({ blocs: 100, sable: 0, argile: 0, fissures: 0 });
    for (const a of [['chaleur'], ['eau'], ['racines'], ['chaleur', 'eau', 'racines']] as S.Agent[][])
      for (const t of [0, 300, 1000, 2000]) {
        const r = S.alteration(a, t);
        expect(r.blocs + r.sable + r.argile).toBeCloseTo(100);
      }
  });
  it('seule l’eau donne de l’argile, et les trois agents réunis vont plus vite', () => {
    expect(S.alteration(['chaleur', 'racines'], 2000).argile).toBe(0);
    expect(S.alteration(['eau'], 2000).argile).toBeGreaterThan(5);
    const seuls = (['chaleur', 'eau', 'racines'] as S.Agent[]).map((a) => 100 - S.alteration([a], 500).blocs);
    expect(100 - S.alteration(['chaleur', 'eau', 'racines'], 500).blocs).toBeGreaterThan(Math.max(...seuls) * 2);
  });
});

describe('genèse : la litière', () => {
  it('plus il y a d’êtres vivants, plus vite les feuilles disparaissent', () => {
    const [l, f, s] = S.SACS.map((x) => S.masseRestante(x, 8, 60));
    expect(Math.round(l)).toBe(8);
    expect(f).toBeGreaterThan(l + 4);
    expect(s).toBeGreaterThan(19);
    expect(S.effetHumidite(60)).toBeCloseTo(1);
    expect(S.effetHumidite(0)).toBeLessThan(0.1);
    expect(S.effetHumidite(100)).toBeLessThan(0.6);
  });
  it('changer l’humidité recommence l’essai', () => {
    expect(S.changerHumidite(S.changerSemaines(debut(), 10), 20)).toMatchObject({ semaines: 0, humidite: 20 });
  });
});

describe('genèse : le sol', () => {
  it('le sol s’épaissit de moins en moins vite, les couches se suivent sans trou', () => {
    const e = S.INSTANTS.map((t) => T(t).epaisseur);
    e.slice(1).forEach((x, i) => expect(x).toBeGreaterThan(e[i]));
    expect(e[11] - e[0]).toBeGreaterThan(e[13] - e[11]);
    for (const t of S.INSTANTS) {
      const c = T(t).couches;
      expect(c[0].de).toBe(0);
      expect(c.at(-1)).toMatchObject({ id: 'mere', a: S.PROFONDEUR });
      c.slice(1).forEach((x, i) => expect(x.de).toBeCloseTo(c[i].a));
    }
  });
  it('un centimètre demande un à plusieurs siècles, l’accumulation arrive tard', () => {
    const vitesse = 10000 / T(10000).epaisseur;
    expect(vitesse).toBeGreaterThan(100);
    expect(vitesse).toBeLessThan(400);
    const ids = (t: number) => T(t).couches.map((c) => c.id);
    expect(ids(1000)).not.toContain('accumulation');
    expect(ids(10000)).toEqual(expect.arrayContaining(['litiere', 'humifere', 'accumulation', 'alteree', 'mere']));
    expect(ids(0)).toEqual(['mere']);
  });
  it('moins de pluie, moins de plantes ou plus de pente : sol plus mince', () => {
    const f = (x: Partial<S.Milieu>) => S.former({ ...S.TEMOIN, ...x }, 10000);
    expect(f({ pluie: 200 }).epaisseur).toBeLessThan(T(10000).epaisseur - 15);
    expect(f({ vegetation: 0 }).couches.map((c) => c.id)).not.toContain('humifere');
    expect(f({ pente: 30 }).epaisseur).toBeLessThan(T(10000).epaisseur - 10);
    expect(f({ pente: 30, vegetation: 0 }).epaisseur).toBeLessThan(1);
  });
  it('on ne note que les couches présentes', () => {
    const g = { ...debut(), poste: 'temps' as const };
    expect(S.toucherHorizon(g, 'accumulation').vus).toEqual([]);
    expect(S.toucherHorizon(S.changerTemps(g, 11), 'accumulation').vus).toEqual(['accumulation']);
    expect(legendesVisibles(S.changerTemps(g, 11)).length).toBeGreaterThanOrEqual(5);
    expect(new Set(S.INSTANTS.map(etape)).size).toBe(6);
  });
});

describe('genèse : le champ', () => {
  it('chaque pratique réduit la perte ; 1 cm perdu vaut 2 siècles', () => {
    const nu = S.cultiver([], 50);
    expect(nu.perdu).toBeCloseTo(15);
    expect(nu.siecles).toBeCloseTo(30);
    for (const p of S.PRATIQUES) {
      const c = S.cultiver([p.id], 50);
      expect(c.perdu).toBeLessThan(nu.perdu);
      expect(c.humus).toBeGreaterThanOrEqual(nu.humus);
    }
    expect(S.cultiver([], 1000).epaisseur).toBe(0);
  });
});

describe('genèse : expérience', () => {
  const etat = (...m: S.Genese[]) => ({ montage: m.at(-1), mesures: m.map((x, i) => ({ n: i + 1, donnees: moteurGenese.mesurer(x, resoudreGenese(x)) })) }) as never;
  const defi = (id: string) => geneseSol5e.defis.find((d) => d.id === id)!;
  const essai = (x: Partial<S.Milieu>, t = 11) => S.changerTemps(S.changerMilieu(S.changerPoste(debut(), 'facteurs'), x), t);
  const champ = (p: S.Pratique[], n = 100) => S.changerAnnees(p.reduce(S.basculerPratique, S.changerPoste(debut(), 'proteger')), n);
  it('le bilan se complète', () => {
    const f = S.LIGNES.reduce((x, l) => S.noterTableau(x, l, S.FACTEURS[l].reponse), debut());
    expect(S.tableauJuste(debut())).toBe(false);
    expect(S.tableauJuste(f)).toBe(true);
  });
  it('les trois défis ont une solution et refusent un essai vide', () => {
    for (const d of geneseSol5e.defis) expect(d.reussi(etat(debut())).ok).toBe(false);
    const p = [100, 200, 300, 400, 500, 600, 700].filter((pluie) => defi('cinquante-centimetres').reussi(etat(essai({ pluie }))).ok);
    expect(p).toEqual([400]);
    expect(defi('pente-forte').reussi(etat(essai({ pente: 30, vegetation: 100 }))).ok).toBe(true);
    expect(defi('pente-forte').reussi(etat(essai({ pente: 30 }))).ok).toBe(false);
    const tous = S.PRATIQUES.map((x) => x.id);
    const bons = tous.map((x) => tous.filter((y) => y !== x)).filter((l) => defi('champ-siecle').reussi(etat(champ(l))).ok);
    expect(bons).toEqual([['paille', 'cordons', 'compost']]);
  });
  it('les réponses numériques suivent le modèle', () => {
    expect(Math.round(100 * (1 - Math.round(S.masseRestante(S.SACS[0], 8, 60)) / 20))).toBe(60);
    expect(S.cultiver([], 1).perdu).toBeCloseTo(0.3);
  });
});
