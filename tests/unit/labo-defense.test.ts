import { describe, expect, it } from 'vitest';
import { DIAMETRE_REPOS, DUREE_GANGLION, LISTE_ORGANES, LISTE_PATIENTS, NORMES, ORGANES, PATIENTS, VOYAGES, bilansJustes, choisirGorge, choisirPatient, cleLot, comptes, conclure, ganglion, lieuDe, mesurerGanglion, moelleVive, placerTemps, reglerCompte, reglerLot, reponse, sang, systemeDepart, tester, tic, trier, triJuste, verifierCompte, verifierTri, voyager, type Bilan } from '../../src/lab-engine/models/defense/modele';
import { cellulesCase, partieEn, surCoupe } from '../../src/lab-engine/web/defense/noms';
import { jouer } from './outils-4e';

const lot = (rayons: boolean, moelle: boolean, thymus: boolean) => ({ rayons, moelle, thymus });
describe('système immunitaire (SVT 3e, L8)', () => {
  it('voyages : la moelle rouge d’abord, le thymus pour les lymphocytes T seulement', () => {
    for (const v of Object.values(VOYAGES)) { expect(v.etapes[0][0]).toBe('moelle'); expect(v.etapes.at(-1)![2]).toBe(1); v.etapes.slice(1).forEach((e, i) => expect(e[1]).toBe(v.etapes[i][2])); }
    expect(Object.entries(VOYAGES).filter(([, v]) => v.etapes.some((e) => e[0] === 'thymus')).map(([k]) => k)).toEqual(['T']);
    expect([lieuDe('B', 0), lieuDe('B', 0.5), lieuDe('B', 1), lieuDe('T', 0.5), lieuDe('phagocyte', 1)]).toEqual(['moelle', 'sang', 'ganglion', 'thymus', 'tissu']);
  });
  it('organes : deux primaires, trois secondaires', () => {
    let m = systemeDepart();
    expect(verifierTri(m).refus).not.toBe('');
    for (const o of LISTE_ORGANES) m = trier(m, o, 'primaire');
    expect(triJuste(verifierTri(m))).toBe(false);
    for (const o of LISTE_ORGANES) m = trier(m, o, ORGANES[o].famille);
    expect(triJuste(m)).toBe(false);
    expect(triJuste(verifierTri(m))).toBe(true);
    expect(LISTE_ORGANES.filter((o) => ORGANES[o].famille === 'primaire').sort()).toEqual(['moelle', 'thymus']);
  });
  it('comptage : dix cases par patient, valeurs du cours, conclusion conforme aux normes', () => {
    expect(comptes('aida')).toEqual({ lymphocytes: 1900, phagocytes: 5100, total: 7000 });
    expect(comptes('cheikh')).toEqual({ lymphocytes: 2100, phagocytes: 13200, total: 15300 });
    for (const p of LISTE_PATIENTS) {
      expect(PATIENTS[p].cases).toHaveLength(10);
      const c = comptes(p); const [l, h] = [NORMES.lymphocytes, NORMES.phagocytes];
      const b: Bilan = c.lymphocytes < l[0] && c.phagocytes < h[0] ? 'moelle' : c.phagocytes > h[1] ? 'bacterie' : c.lymphocytes > l[1] ? 'virus' : 'normal';
      expect(b).toBe(PATIENTS[p].bilan);
    }
  });
  it('image du microscope : autant de cellules que dans le modèle, sans recouvrement', () => {
    for (const p of LISTE_PATIENTS) PATIENTS[p].cases.forEach(([l, h], i) => {
      const c = cellulesCase(p, i) as { x: number; y: number; type: string }[];
      expect(c.filter((q) => q.type === 'lymphocyte')).toHaveLength(l);
      expect(c.filter((q) => q.type !== 'lymphocyte')).toHaveLength(h);
      c.forEach((a, k) => c.slice(k + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(0.15)));
    });
  });
  it('compter : l’élève distingue les deux sortes avant que l’automate continue', () => {
    let m = systemeDepart('comptage');
    expect(verifierCompte(reglerCompte(m, { l: 5, p: 2 })).refus).toContain('confonds');
    expect(verifierCompte(reglerCompte(m, { l: 1, p: 1 })).refus).toContain('Recompte');
    expect(conclure(m, 'normal').refus).not.toBe('');
    m = verifierCompte(reglerCompte(m, { l: 2, p: 5 }));
    expect(m.cases).toBe(1);
    for (let i = 0; i < 60; i++) m = tic(m, 0.1);
    expect([m.cases, m.marche]).toEqual([10, false]);
    expect(conclure(m, 'virus').rates).toBe(1);
    expect(bilansJustes(conclure(m, 'normal'))).toEqual(['aida']);
    expect(choisirPatient(m, 'pape').cases).toBe(0);
  });
  it('greffes : la moelle rouge fabrique tout, le thymus rend les T actifs', () => {
    const [temoin, detruite, greffee, sansT] = [lot(false, false, true), lot(true, false, true), lot(true, true, true), lot(true, true, false)].map((l) => sang(l, 40));
    expect(temoin).toEqual({ phagocytes: 100, B: 100, T: 100 });
    for (const v of Object.values(detruite)) expect(v).toBeLessThan(2);
    for (const v of Object.values(greffee)) expect(v).toBeGreaterThan(99);
    expect(sansT.B).toBeGreaterThan(99);
    expect(sansT.T).toBeLessThan(5);
    expect([temoin, detruite, greffee, sansT].map((s) => reponse(s).defense)).toEqual(['bonne', 'nulle', 'bonne', 'partielle']);
    // Les phagocytes reviennent avant les lymphocytes B, eux-mêmes avant les T.
    const j20 = sang(lot(true, true, true), 20);
    expect(j20.phagocytes).toBeGreaterThan(j20.B);
    expect(j20.B).toBeGreaterThan(j20.T);
    expect(moelleVive(lot(true, false, true), 10)).toBeLessThan(0.05);
  });
  it('greffe : pas de greffe sans moelle détruite, un seul test par jour', () => {
    const m = systemeDepart('greffe');
    expect(reglerLot(m, { moelle: true }).refus).not.toBe('');
    const g = reglerLot(reglerLot(m, { rayons: true }), { moelle: true });
    expect([cleLot(g.lot), g.geste]).toEqual(['RMT', 'greffer']);
    expect(cleLot(reglerLot(g, { rayons: false }).lot)).toBe('--T');
    expect(tester(tester(g)).refus).not.toBe('');
  });
  it('ganglion : il gonfle avec les lymphocytes, au plus fort le jour 7', () => {
    const l = Array.from({ length: DUREE_GANGLION * 10 + 1 }, (_, i) => ganglion(true, i / 10));
    const pic = l.reduce((a, g, i) => (g.diametre > l[a].diametre ? i : a), 0) / 10;
    expect(Math.abs(pic - 7)).toBeLessThan(0.4);
    expect(l[0].diametre).toBeCloseTo(DIAMETRE_REPOS, 2);
    expect(l[70].diametre).toBeGreaterThan(2.3);
    expect(l[70].diametre).toBeLessThan(3);
    for (const g of l) for (const v of [g.microbes, g.macrophages, g.lymphocytes, g.anticorps]) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(1); }
    expect(ganglion(false, 7).diametre).toBe(DIAMETRE_REPOS);
    const m = mesurerGanglion(placerTemps(systemeDepart('ganglion'), 6.6));
    expect([m.t, m.mesuresG]).toEqual([7, [7]]);
    expect(mesurerGanglion(m).refus).not.toBe('');
    expect(choisirGorge(m, false).mesuresG).toEqual([]);
  });
  it('coupe du ganglion : chaque zone est à sa place', () => {
    const en = (a: number, k: number) => { const [x, y] = surCoupe(a, k); return partieEn(x, y); };
    expect([en(2, 0.99), en(2, 0.93), en(0.86, 0.755), en(3.1, 0.3), en(0, 0.6)]).toEqual(['capsule', 'macrophages', 'follicules', 'zoneT', 'macrophages']);
  });
  it('horloge : le voyage s’arrête à l’arrivée et compte comme suivi', () => {
    let m = voyager(systemeDepart());
    for (let i = 0; i < 140; i++) m = tic(m, 0.1);
    expect([m.u, m.marche, m.voyages]).toEqual([1, false, ['T']]);
  });
});
describe('atelier « Les gardiens du corps »', () => {
  it('protocole complet', async () => {
    const j = await jouer('systeme-immunitaire-3e');
    j.voirTout();
    for (const v of ['B', 'T']) { j.a.voyageur(v); j.a.placer(1); }
    j.mesurer();
    for (const o of LISTE_ORGANES) j.a.trier(o, ORGANES[o].famille);
    j.a.verifier(); j.mesurer();
    j.a.poste('comptage');
    for (const p of LISTE_PATIENTS) { const [l, h] = PATIENTS[p].cases[0]; j.a.patient(p); j.a.compte({ l, p: h }); j.a.compter(); for (let i = 0; i < 60; i++) j.a.tic(0.1); j.a.conclure(PATIENTS[p].bilan); j.mesurer(); }
    j.a.poste('greffe'); j.a.jour(30); j.mesurer();
    j.a.lot({ rayons: true }); j.a.jour(30); j.mesurer();
    j.a.lot({ moelle: true }); j.a.jour(30); j.mesurer();
    j.a.poste('ganglion'); j.a.temps(0); j.a.mesurer(); j.a.temps(7); j.a.mesurer(); j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('défi : quatre patients, aucune erreur', async () => {
    const j = await jouer('systeme-immunitaire-3e'); const d = j.defi('sans-erreur');
    for (const p of LISTE_PATIENTS) { const [l, h] = PATIENTS[p].cases[0]; j.a.patient(p); j.a.compte({ l, p: h }); j.a.compter(); for (let i = 0; i < 60; i++) j.a.tic(0.1); j.a.conclure(PATIENTS[p].bilan); }
    j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : des B, mais pas de T', async () => {
    const j = await jouer('systeme-immunitaire-3e'); const d = j.defi('sans-t');
    j.a.lot({ rayons: true }); j.a.lot({ moelle: true }); j.a.jour(35); j.mesurer(); expect(d().ok).toBe(false);
    j.a.lot({ thymus: false }); j.a.jour(35); j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : le jour du plus gros ganglion', async () => {
    const j = await jouer('systeme-immunitaire-3e'); const d = j.defi('plus-gros');
    j.a.temps(4); j.a.mesurer(); j.mesurer(); expect(d().ok).toBe(false);
    j.a.temps(7); j.a.mesurer(); j.mesurer(); expect(d().ok).toBe(true);
  });
});
