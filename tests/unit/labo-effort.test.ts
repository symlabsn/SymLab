import { describe, expect, it } from 'vitest';
import {
  ALTITUDES, ARTERE, COEUR_MAX, DUREE_GRAINES, LISTE_ACTIVITES, LISTE_ALTITUDES, LISTE_CONTENUS, TEMPERATURE_SALLE, accelerer, apporterGlucose, apporterO2, attendre, besoin, bonTemoin, bouger, changerPoste, comparees, echanges, effort,
  effortDepart, monter, noter, nouveauxFlacons, oxyder, placerHeure, prelever, ralentir, reactions, regler, remplir, sang, temperature, testerAir, tic, vitesseTenue, type Contenu, type Energie,
} from '../../src/lab-engine/models/effort/modele';
import { moteurEffort } from '../../src/lab-engine/models/effort/moteur';
import { coeurApres, journee } from '../../src/components/svt/labo3e/effort';
import { jouer } from './outils-4e';

const passer = (m: Energie, s = 30) => { for (let i = 0; i < s * 10 && m.marche; i++) m = tic(m, 0.1); return m; };
const fois = (m: Energie, n: number, f: (x: Energie) => Energie) => { for (let i = 0; i < n; i++) m = f(m); return m; };
type Jeu = Awaited<ReturnType<typeof jouer>>;
const attendreJeu = (j: Jeu, s: number) => { for (let i = 0; i < s * 10; i++) j.a.tic(0.1); };
const comparer = (j: Jeu, a: string) => { j.a.activite(a); j.a.prelever('artere'); j.a.prelever('veine'); };
describe('l’énergie pendant l’effort (SVT 3e, L4)', () => {
  it('effort : le repos consomme déjà, puis tout augmente avec la vitesse', () => {
    expect(effort(0, 0)).toMatchObject({ O2: 0.3, coeur: 70, frequence: 16, volume: 0.5, energie: 6, mouvement: 0 });
    for (let v = 0; v < 13; v++) for (const k of ['O2', 'coeur', 'ventilation', 'energie', 'chaleur'] as const) expect(effort(v + 1, 0)[k]).toBeGreaterThanOrEqual(effort(v, 0)[k]);
    expect(effort(10, 0)).toMatchObject({ O2: 2.3, coeur: 166, frequence: 40, volume: 2, energie: 46 });
    for (let v = 0; v <= 13; v++) { const e = effort(v, 0); expect(e.mouvement + e.chaleur).toBe(e.energie); expect(e.chaleur).toBeGreaterThan(e.mouvement); expect(e.coeur).toBeLessThanOrEqual(COEUR_MAX); }
  });
  it('altitude : même besoin, cœur plus rapide, vitesse maximale plus faible', () => {
    expect(LISTE_ALTITUDES.map(vitesseTenue)).toEqual([13, 11, 8]);
    for (const v of [4, 6, 8]) { const l = LISTE_ALTITUDES.map((a) => effort(v, a)); expect(new Set(l.map((e) => e.O2)).size).toBe(1); expect(l[1].coeur).toBeGreaterThan(l[0].coeur); expect(l[2].coeur).toBeGreaterThan(l[1].coeur); expect(l[2].ventilation).toBeGreaterThan(l[0].ventilation); }
    expect(effort(14, 0).possible).toBe(false); expect(besoin(14)).toBeGreaterThan(ALTITUDES[0].maxi);
  });
  it('relevés : triés, sans doublon, vitesse impossible refusée', () => {
    let m = noter(regler(effortDepart(), 10)); m = noter(regler(m, 5));
    expect(m.releves.map((x) => x.v)).toEqual([5, 10]);
    expect(noter(m).refus).toContain('déjà notée');
    expect(noter(regler(m, 14)).refus).toContain('ne tient pas');
    expect(noter(monter(m, 3000)).releves).toHaveLength(3);
    expect([ralentir(effortDepart()).refus, accelerer(regler(m, 14)).refus].every((x) => x.length > 10)).toBe(true);
  });
  it('sang : le muscle prend dioxygène et glucose, rejette du dioxyde de carbone', () => {
    for (const a of LISTE_ACTIVITES) { const v = sang(a, 'veine'); expect(sang(a, 'artere')).toEqual(ARTERE); expect(v.O2).toBeLessThan(ARTERE.O2); expect(v.glucose).toBeLessThan(ARTERE.glucose); expect(v.CO2).toBeGreaterThan(ARTERE.CO2); }
    expect(LISTE_ACTIVITES.map((a) => echanges(a))).toEqual([{ O2: 0.5, glucose: 0.3, CO2: 0.4 }, { O2: 11, glucose: 6, CO2: 9 }, { O2: 48, glucose: 30, CO2: 42 }]);
    let m = prelever(effortDepart('muscle'), 'artere'); expect(comparees(m)).toEqual([]);
    m = prelever(m, 'veine'); m = prelever(m, 'veine'); expect([comparees(m), m.dosages.length]).toEqual([['repos'], 2]);
    m = prelever(bouger(m, 'intense'), 'veine'); expect(comparees(m)).toEqual(['repos']);
  });
  it('fibre : six dioxygènes pour un glucose, atomes conservés', () => {
    expect([reactions(2, 12), reactions(2, 11), reactions(1, 24), reactions(0, 6)]).toEqual([2, 1, 1, 0]);
    let m = effortDepart('fibre');
    expect(oxyder(m).refus).toContain('vide'); expect(oxyder(apporterO2(m)).refus).toContain('pas de glucose');
    m = apporterO2(apporterGlucose(m)); expect(oxyder(m).refus).toContain('manque du dioxygène');
    m = passer(oxyder(apporterO2(m)));
    expect([m.g, m.o, m.brulees, m.gaspille, m.marche]).toEqual([0, 0, 1, false, false]);
    const r = moteurEffort.resoudre(m).resultat; expect([r.CO2f, r.eau]).toEqual([6, 6]);
    // C6H12O6 + 6 O2 → 6 CO2 + 6 H2O : carbone, hydrogène, oxygène.
    expect([6, 12, 6 + 6 * 2]).toEqual([r.CO2f, r.eau * 2, r.CO2f * 2 + r.eau]);
    m = passer(oxyder(fois(apporterGlucose(apporterGlucose(m)), 2, apporterO2))); expect([m.g, m.o, m.brulees, m.gaspille]).toEqual([1, 0, 2, true]);
    expect(fois(effortDepart('fibre'), 5, apporterGlucose).refus).toContain('assez de glucose');
  });
  it('graines : seules les graines vivantes chauffent, un seul bon témoin', () => {
    expect([0, 24, 48].map((h) => temperature('germees', h))).toEqual([25, 35.1, 37.4]);
    for (const h of [0, 24, 48]) expect(temperature('bouillies', h)).toBe(TEMPERATURE_SALLE);
    expect(temperature('seches', 48)).toBeLessThan(25.5);
    const bons = LISTE_CONTENUS.flatMap((A) => LISTE_CONTENUS.filter((B) => bonTemoin(A, B)).map((B) => `${A}-${B}`)); expect(bons).toEqual(['germees-bouillies', 'bouillies-germees']);
    let m = effortDepart('graines'); expect(attendre(m).refus).toContain('deux flacons');
    m = remplir(remplir(m, 'A', 'germees'), 'B', 'bouillies'); expect(testerAir(m).refus).toContain('douze heures');
    m = passer(attendre(m)); expect([m.h, m.marche, m.essais]).toEqual([DUREE_GRAINES, false, [{ A: 'germees', B: 'bouillies' }]]);
    expect(remplir(m, 'A', 'seches').refus).toContain('a commencé');
    const r = moteurEffort.resoudre(testerAir(m)).resultat; expect([r.TA, r.TB, r.temoin]).toEqual([37.4, 25, true]); expect(r.trouble).toEqual({ A: true, B: false });
    expect(placerHeure(m, 48).essais).toHaveLength(1); expect(nouveauxFlacons(m)).toMatchObject({ A: null, B: null, h: 0, chaux: false });
  });
  it('messages : jamais vides, sans tiret long ni erreur d’affichage', () => {
    const l: Energie[] = [];
    for (const alt of LISTE_ALTITUDES) for (let v = 0; v <= 14; v += 2) l.push(effortDepart('effort', { v, alt }));
    for (const activite of LISTE_ACTIVITES) { let m = effortDepart('muscle', { activite }); l.push(m); m = prelever(m, 'artere'); l.push(m); l.push(prelever(m, 'veine')); }
    for (const [g, o] of [[0, 0], [1, 0], [0, 6], [1, 3], [1, 6], [3, 18]]) l.push(effortDepart('fibre', { g, o }), effortDepart('fibre', { g, o, brulees: 2 }));
    for (const A of [null, ...LISTE_CONTENUS] as (Contenu | null)[]) for (const B of [null, ...LISTE_CONTENUS] as (Contenu | null)[]) for (const h of [0, 12, 48]) if (!h || (A && B)) l.push(effortDepart('graines', { A, B, h, chaux: h > 0 }));
    for (const m of l) { const t = moteurEffort.resoudre(m).resultat.message; expect(t.length).toBeGreaterThan(20); expect(t).not.toMatch(/undefined|NaN|null|—/); expect(t).toMatch(/[.?…!]$/); expect(t[0]).toBe(t[0].toUpperCase()); }
  });
  it('changer de poste garde les résultats et arrête le temps', () => {
    const m = changerPoste(oxyder(fois(apporterGlucose(effortDepart('fibre', { releves: [{ v: 5, alt: 0 }] })), 2, apporterO2)), 'muscle');
    expect([m.marche, m.lot, m.g, m.o, m.releves.length]).toEqual([false, 0, 1, 6, 1]);
  });
  it('petits labos : énergie d’une journée et retour au calme', () => {
    const l = journee(9, 1, 0.5); expect(l.reduce((t, x) => t + x.h, 0)).toBe(24);
    const total = l.reduce((t, x) => t + x.kJ, 0); expect(total).toBeGreaterThan(8000); expect(total).toBeLessThan(12000);
    expect(l.every((x) => x.kJ > 0)).toBe(true); expect(journee(9, 4, 2).every((x) => x.h >= 0)).toBe(true);
    for (const q of ['marche', 'course', 'sprint'] as const) for (const t of [0, 1, 3, 6]) expect(coeurApres('entraine', q, t)).toBeLessThan(coeurApres('non', q, t));
    expect(coeurApres('entraine', 'course', 10)).toBeCloseTo(60, 0);
  });
  it('parcours guidé complet', async () => {
    const j = await jouer('energie-effort-3e');
    j.voirTout();
    for (const v of [0, 5, 8, 10]) { j.a.vitesse(v); j.a.noter(); } j.mesurer();
    j.a.altitude(3000); for (const v of [5, 8, 10]) { j.a.vitesse(v); j.a.noter(); } j.mesurer();
    j.a.poste('muscle'); comparer(j, 'repos'); j.mesurer(); comparer(j, 'leger'); comparer(j, 'intense'); j.mesurer();
    j.a.poste('fibre'); for (let i = 0; i < 2; i++) { j.a.glucose(); j.a.dioxygene(); j.a.dioxygene(); } j.a.oxyder(); attendreJeu(j, 6); j.mesurer();
    j.a.poste('graines'); j.a.remplir('A', 'germees'); j.a.remplir('B', 'bouillies'); j.a.attendre(); attendreJeu(j, 10); j.a.testerAir(); j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('défi : la limite en altitude', async () => {
    const j = await jouer('energie-effort-3e'); const d = j.defi('limite-altitude');
    j.a.altitude(4500); j.a.vitesse(6); j.a.noter(); j.mesurer(); expect(d().ok).toBe(false);
    j.a.vitesse(8); j.a.noter(); j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : trois glucoses, aucun reste', async () => {
    const j = await jouer('energie-effort-3e'); const d = j.defi('sans-reste'); j.a.poste('fibre');
    for (let i = 0; i < 3; i++) j.a.glucose(); for (let i = 0; i < 5; i++) j.a.dioxygene(); j.a.oxyder(); attendreJeu(j, 6); j.mesurer(); expect(d().ok).toBe(false);
    j.a.vider(); for (let i = 0; i < 3; i++) j.a.glucose(); for (let i = 0; i < 6; i++) j.a.dioxygene(); j.a.oxyder(); attendreJeu(j, 6); j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : trois régimes du muscle', async () => {
    const j = await jouer('energie-effort-3e'); const d = j.defi('trois-regimes'); j.a.poste('muscle');
    comparer(j, 'repos'); comparer(j, 'intense'); j.mesurer(); expect(d().ok).toBe(false);
    comparer(j, 'leger'); j.mesurer(); expect(d().ok).toBe(true);
  });
});
