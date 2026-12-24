import { describe, expect, it } from 'vitest';
import { EAU_CORPS, FILTRE_JOUR, PATIENTS, PLASMA, PROFILS, REPRISE_MAX, SANG_JOUR, TRAJET, UREE_JOUR, ajouter, bilanEau, bloquer, changerReins, conclure, doser, injecter, proposer, reglerEau, reinDepart, suivreSonde, teinteUrine, tic, traceur, trajetJuste, tremper, tube, ureeSang, verifierTrajet, type Patient } from '@/lab-engine/models/rein/modele';
import { jouer } from './outils-4e';

describe('rein (SVT 3e, L6)', () => {
  it('traceur : du sang au rein, puis à la vessie ; moitié moins avec un uretère bouché', () => {
    expect(traceur(-1, false)).toMatchObject({ sang: 0, rein: 0, vessie: 0 });
    const [a, b] = [traceur(1, false), traceur(15, false)];
    expect(a.sang).toBeGreaterThan(0.7);
    expect(a.vessie).toBe(0);
    expect(b.sang).toBeLessThan(0.06);
    expect(b.vessie).toBe(1);
    expect(traceur(15, true).vessie).toBe(0.5);
  });
  it('trajet : quatre organes, dans l’ordre', () => {
    let m = reinDepart();
    expect(verifierTrajet(m).refus).not.toBe('');
    for (const o of TRAJET) m = ajouter(m, o);
    expect(trajetJuste(m)).toBe(false);
    expect(trajetJuste(verifierTrajet(m))).toBe(true);
    m = ajouter(ajouter(m, 'rein'), 'rein');
    expect(trajetJuste(verifierTrajet(m))).toBe(false);
  });
  it('néphron : filtrat identique au plasma sans protéines, urine conforme aux valeurs du cours', () => {
    const [d, f] = [tube('sain', 0), tube('sain', 1)];
    expect(d.V).toBe(FILTRE_JOUR);
    expect(d.cGlucose).toBeCloseTo(PLASMA.glucose, 9);
    expect(d.cSels).toBeCloseTo(PLASMA.sels, 9);
    expect(d.cUree).toBeCloseTo(PLASMA.uree, 9);
    expect(d.proteines).toBe(0);
    expect(f.V).toBe(1.5);
    expect(f.glucose).toBe(0);
    expect(f.cUree).toBeCloseTo(20, 9);
    expect(f.cSels).toBeCloseTo(10, 9);
    expect(f.uree).toBe(UREE_JOUR);
    // Le volume ne fait que diminuer le long du tube.
    for (let i = 1; i <= 100; i++) expect(tube('sain', i / 100).V).toBeLessThanOrEqual(tube('sain', (i - 1) / 100).V);
  });
  it('seuil du glucose : 1,8 g/L ; diabète et filtre abîmé', () => {
    expect(REPRISE_MAX / FILTRE_JOUR).toBeCloseTo(1.8, 9);
    expect(tube('diabete', 1).glucose).toBe(FILTRE_JOUR * PROFILS.diabete.glucose - REPRISE_MAX);
    expect(tube('diabete', 1).cGlucose).toBeCloseTo(PATIENTS.modou.urine[0], 9);
    expect(tube('filtre', 1).cProteines).toBeCloseTo(PATIENTS.khady.urine[1], 9);
  });
  it('patients : dosage avant conclusion, erreurs comptées, urée rejetée cohérente', () => {
    for (const [id, p] of Object.entries(PATIENTS)) {
      expect(p.urine[2] * p.V).toBeCloseTo(30, 0);
      let m = reinDepart('analyse', { patient: id as Patient });
      expect(conclure(m).refus).not.toBe('');
      m = doser(tremper(m));
      expect(tremper(m).refus).not.toBe('');
      expect(conclure(proposer(m, p.avis)).rates).toBe(0);
      expect(conclure(proposer(m, p.avis === 'sain' ? 'diabete' : 'sain')).rates).toBe(1);
    }
    expect(PATIENTS.fatou.plasma[0]).toBeLessThan(1.8);
  });
  it('bilan de l’eau : entrées = sorties tant que l’urine dépasse le minimum', () => {
    const b = bilanEau({ boisson: 1.5, sueur: 0.4, reins: 'sains', jours: 7 });
    expect(b.urine).toBeCloseTo(1.5, 9);
    expect(b.eau).toBeCloseTo(EAU_CORPS, 9);
    const c = bilanEau({ boisson: 1, sueur: 3, reins: 'sains', jours: 1 });
    expect(c.urine).toBe(0.7);
    expect(c.eau).toBeLessThan(EAU_CORPS);
    expect(teinteUrine(c.cUree)).toBeGreaterThan(teinteUrine(b.cUree));
    expect(reglerEau(reinDepart('equilibre'), { boisson: 99 }).boisson).toBe(6);
  });
  it('urée du sang : stable, en hausse, ou en dents de scie', () => {
    expect(ureeSang('sains', 7)).toBe(PLASMA.uree);
    expect(ureeSang('panne', 5)).toBeCloseTo(0.3 + (5 * 30) / 42, 9);
    expect(ureeSang('dialyse', 2)).toBeLessThan(ureeSang('dialyse', 1.99));
    for (let j = 0; j <= 7; j += 0.1) expect(ureeSang('dialyse', j)).toBeLessThan(2.4);
    expect(SANG_JOUR).toBeCloseTo(1.2 * 60 * 24, 9);
  });
  it('l’horloge s’arrête seule', () => {
    let m = injecter(reinDepart());
    for (let i = 0; i < 400; i++) m = tic(m, 0.05);
    expect(m.t).toBe(15);
    expect(m.marche).toBe(false);
    expect(bloquer(m).t).toBe(-1);
    let n = suivreSonde(reinDepart('nephron'));
    for (let i = 0; i < 400; i++) n = tic(n, 0.05);
    expect(n.s).toBe(1);
    expect(changerReins(reinDepart('equilibre', { jours: 4 }), 'panne').jours).toBe(0);
  });
});

const POSTE = { suivreAppareil(j: Awaited<ReturnType<typeof jouer>>, calcul: boolean) { if (calcul) j.a.bloquer(); j.a.injecter(); j.a.minute(13); } };
describe('atelier rein-3e', () => {
  it('protocole complet', async () => {
    const j = await jouer('rein-3e');
    j.voirTout();
    POSTE.suivreAppareil(j, false);
    for (const o of TRAJET) j.a.ajouter(o);
    j.a.verifier();
    j.mesurer();
    POSTE.suivreAppareil(j, true);
    j.mesurer();
    j.a.poste('nephron');
    for (const s of [0, 0.5, 1]) { j.a.sonder(s); j.mesurer(); }
    j.a.profil('diabete');
    j.mesurer();
    j.a.poste('analyse');
    for (const p of ['awa', 'modou', 'khady'] as const) { j.a.patient(p); j.a.tremper(); j.a.doser(); j.a.proposer(PATIENTS[p].avis); j.a.conclure(); }
    j.mesurer();
    j.a.poste('equilibre');
    j.mesurer();
    j.a.eau({ boisson: 3 });
    j.mesurer();
    j.a.reins('panne');
    j.a.jour(4);
    j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('trois défis', async () => {
    let j = await jouer('rein-3e');
    let d = j.defi('dernier-sucre');
    j.a.sonder(0.21); j.mesurer();
    expect(d().ok).toBe(true);
    j = await jouer('rein-3e');
    d = j.defi('sans-faute');
    for (const p of Object.keys(PATIENTS) as Patient[]) { j.a.patient(p); j.a.doser(); j.a.proposer(PATIENTS[p].avis); j.a.conclure(); }
    j.mesurer();
    expect(d().ok).toBe(true);
    j = await jouer('rein-3e');
    d = j.defi('canicule');
    j.a.eau({ sueur: 3, boisson: 3 }); j.mesurer();
    expect(d().ok).toBe(false);
    j.a.eau({ boisson: 4.5 }); j.mesurer();
    expect(d().ok).toBe(true);
  });
});
