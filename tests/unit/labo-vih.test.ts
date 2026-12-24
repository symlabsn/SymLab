import { describe, expect, it } from 'vitest';
import {
  COPIES, DUREE, ETAPES, FIN_CYCLE, INDETECTABLE, LISTE_BARRIERES, LISTE_CELLULES, LISTE_PERSONNES, LISTE_SITUATIONS, LISTE_VOIES, MINUTES, RISQUEES, SEUIL_SIDA, SITUATIONS, anneeSida, anticorpsVisibles, arreter, attendu, avancer, changerPoste, choisirCellule, choisirPersonne,
  choisirRdv, classer, commencer, cycleEntier, deposerSang, etat, evolution, lire, minimumT4, nouveauSuivi, phase, placerAn, proteger, recepteur, regarder, situationSuivante, statut, statuts, suivre, tic, transmet, utilisees, verserTampon, vihDepart, type Lecture, type Personne, type Situation, type Vih,
} from '../../src/lab-engine/models/vih/modele';
import { charge, moteurVih, quand } from '../../src/lab-engine/models/vih/moteur';
import { tauxVih } from '../../src/components/svt/labo3e/vih';
import { jouer } from './outils-4e';

const passer = (m: Vih, s = 30) => { for (let i = 0; i < s * 10 && m.marche; i++) m = tic(m, 0.1); return m; };
const tester = (m: Vih, l: Lecture) => lire(passer(verserTampon(deposerSang(m))), l);
type Jeu = Awaited<ReturnType<typeof jouer>>;
const attendre = (j: Jeu, s: number) => { for (let i = 0; i < s * 10; i++) j.a.tic(0.1); };
const cassette = (j: Jeu, l: Lecture) => { j.a.sang(); j.a.tampon(); attendre(j, 6); j.a.lire(l); };
const ranger = (j: Jeu) => { for (const s of LISTE_SITUATIONS) { j.a.regarder(s); j.a.classer(SITUATIONS[s].voie); if (SITUATIONS[s].barriere) j.a.proteger(SITUATIONS[s].barriere); } };
describe('le VIH et nos défenses (SVT 3e, L11)', () => {
  it('cellules : seul le lymphocyte T4 porte le bon récepteur', () => {
    expect(LISTE_CELLULES.filter(recepteur)).toEqual(['T4']);
    let m = passer(avancer(vihDepart()));
    expect([m.x, m.essais]).toEqual([1, ['rouge']]);
    expect(avancer(m).refus).toContain('aucun récepteur');
    m = passer(cycleEntier(choisirCellule(m, 'B')));
    expect([m.x, m.cycles]).toEqual([1, 0]);
  });
  it('cycle : six étapes, une à la fois ou d’un seul trait', () => {
    expect([ETAPES.length, FIN_CYCLE, COPIES]).toEqual([6, 5, 12]);
    let m = choisirCellule(vihDepart(), 'T4');
    for (let i = 1; i <= 5; i++) { m = passer(avancer(m)); expect(moteurVih.resoudre(m).resultat.etape).toBe(i); }
    expect(m.cycles).toBe(1);
    expect(avancer(m).refus).toContain('terminé');
    expect(passer(cycleEntier(choisirCellule(m, 'T4'))).cycles).toBe(2);
  });
  it('évolution sans traitement : trois phases, sida après plusieurs années', () => {
    const a = anneeSida(null, null)!;
    expect(a).toBeGreaterThan(6); expect(a).toBeLessThan(11);
    const l = evolution(null);
    expect(l[0]).toEqual({ T: 1000, V: 0, A: 0 });
    // Pic de virus dans les premières semaines, puis baisse, puis remontée.
    expect(etat(null, null, 0.12).V).toBeGreaterThan(10 * etat(null, null, 1).V);
    expect(etat(null, null, DUREE).V).toBeGreaterThan(5 * etat(null, null, 2).V);
    for (let t = 1; t < DUREE; t++) expect(etat(null, null, t + 1).T).toBeLessThan(etat(null, null, t).T);
    expect(etat(null, null, 12).A).toBeLessThan(0.3 * etat(null, null, 4).A);
    expect([phase(0.1, 900), phase(3, 540), phase(9, 120)]).toEqual(['primo', 'muette', 'sida']);
  });
  it('traitement : virus indétectable, T4 en hausse, retour du virus à l’arrêt', () => {
    expect(etat(2, null, 3).V).toBeLessThan(INDETECTABLE);
    expect(transmet(etat(2, null, 3).V, 3)).toBe(false);
    expect(transmet(etat(null, null, 3).V, 3)).toBe(true);
    expect(etat(2, null, 12).T).toBeGreaterThan(900);
    expect(anneeSida(2, null)).toBeNull();
    expect(etat(2, 5, 6).V).toBeGreaterThan(1000);
    expect(etat(2, 5, 12).T).toBeLessThan(etat(2, null, 12).T);
    // Plus le traitement est précoce, plus le minimum de T4 est haut.
    const m = [1, 3, 5, 7, 9].map((d) => minimumT4(d, null));
    for (let i = 1; i < m.length; i++) expect(m[i]).toBeLessThan(m[i - 1]);
    expect(m[1]).toBeGreaterThanOrEqual(500); expect(m[2]).toBeLessThan(500);
    expect(m[4]).toBeLessThan(SEUIL_SIDA);
  });
  it('suivi : ordre des gestes, pas de retour en arrière, fiches', () => {
    let m = vihDepart('evolution');
    expect(commencer(m).refus).toContain('quelques semaines');
    m = commencer(placerAn(m, 3));
    expect(placerAn(m, 1).t).toBe(3);
    expect(commencer(m).refus).toContain('déjà en cours');
    m = placerAn(m, 12);
    expect(m.suivis).toEqual([{ debut: 3, arret: null, sida: null, mini: Math.round(minimumT4(3, null)) }]);
    m = passer(suivre(nouveauSuivi(m)), 60);
    expect([m.t, m.marche, m.suivis.length]).toEqual([12, false, 2]);
    expect(m.suivis[1].sida).toBe(anneeSida(null, null));
    m = arreter(placerAn(commencer(placerAn(nouveauSuivi(m), 2)), 5));
    expect([m.debut, m.arret]).toEqual([2, 5]);
    expect(arreter(m).refus).not.toBe('');
  });
  it('dépistage : anticorps, bande de contrôle, second rendez-vous', () => {
    expect(LISTE_PERSONNES.map((p) => anticorpsVisibles(p, 0))).toEqual([true, false, false, false]);
    expect(LISTE_PERSONNES.map((p) => anticorpsVisibles(p, 1))).toEqual([true, false, true, false]);
    expect([attendu('p4', 0, 0), attendu('p4', 0, 1)]).toEqual(['nul', 'negatif']);
    let m = vihDepart('depistage');
    expect(verserTampon(m).refus).toContain('goutte');
    expect(lire(m, 'positif').refus).toContain('Fais d’abord');
    m = verserTampon(deposerSang(m));
    expect(lire(m, 'positif').refus).toContain('Trop tôt');
    m = passer(m);
    expect(m.mn).toBe(MINUTES);
    expect(lire(m, 'negatif').refus).toContain('Relis');
    m = lire(m, 'positif');
    expect([statut(m, 'p1'), utilisees(m), m.sang]).toEqual(['positif', 1, false]);
    m = tester(choisirPersonne(m, 'p3'), 'negatif');
    expect(statut(m, 'p3')).toBeNull();
    m = tester(choisirRdv(m, 1), 'positif');
    m = tester(choisirPersonne(m, 'p2'), 'negatif');
    m = tester(choisirPersonne(m, 'p4'), 'nul');
    expect(statuts(m)).toEqual(['p1', 'p2', 'p3']);
    m = tester(m, 'negatif');
    expect([statuts(m).length, utilisees(m)]).toEqual([4, 6]);
  });
  it('situations : cinq risques, quatre idées fausses, une protection chacune', () => {
    expect([LISTE_SITUATIONS.length, RISQUEES.length]).toEqual([9, 5]);
    for (const s of LISTE_SITUATIONS) {
      expect(SITUATIONS[s].voie === 'aucun').toBe(SITUATIONS[s].barriere === null);
      expect(SITUATIONS[s].pourquoi).toMatch(/^[A-ZÀ-Ý].*\.$/);
    }
    expect(new Set(RISQUEES.map((s) => SITUATIONS[s].barriere)).size).toBe(LISTE_BARRIERES.length);
    let m = vihDepart('situations');
    expect(proteger(m, 'neuf').refus).toContain('Classe d’abord');
    m = classer(m, 'aucun');
    expect([m.rates, m.classes.aiguille]).toEqual([1, undefined]);
    m = classer(m, 'sang');
    expect(classer(m, 'sang').refus).toContain('déjà classée');
    m = proteger(m, 'suivi');
    expect(m.rates).toBe(2);
    m = proteger(m, 'neuf');
    expect(m.barrieres.aiguille).toBe('neuf');
    m = classer(regarder(m, 'moustique'), 'aucun');
    expect(proteger(m, 'neuf').refus).toContain('aucun risque');
    let v = m.vue as Situation; for (let i = 0; i < 9; i++) v = situationSuivante({ ...m, vue: v }).vue;
    expect(v).toBe('moustique');
  });
  it('messages : jamais vides, sans tiret long ni erreur d’affichage', () => {
    const l: Vih[] = [];
    for (const c of LISTE_CELLULES) for (let x = 0; x <= 5; x++) l.push(vihDepart('cellule', { cellule: c, x: recepteur(c) ? x : Math.min(1, x) }));
    for (const [d, a] of [[null, null], [2, null], [9, null], [2, 5]] as [number | null, number | null][]) for (const t of [0, 0.04, 0.2, 0.6, 3, 6, 9, 12]) if (d === null || t >= (a ?? d)) l.push(vihDepart('evolution', { debut: d, arret: a, t }));
    for (const p of LISTE_PERSONNES) for (const x of [{}, { rdv: 1 }, { sang: true }, { sang: true, tampon: true, mn: 4 }, { sang: true, tampon: true, mn: 15 }]) l.push(vihDepart('depistage', { personne: p as Personne, ...x }));
    for (const s of LISTE_SITUATIONS) { l.push(vihDepart('situations', { vue: s })); l.push(classer(vihDepart('situations', { vue: s }), SITUATIONS[s].voie)); }
    for (const m of l) { const t = moteurVih.resoudre(m).resultat.message; expect(t.length).toBeGreaterThan(20); expect(t).not.toMatch(/undefined|NaN|null|—/); expect(t).toMatch(/[.?…!]$/); expect(t[0]).toBe(t[0].toUpperCase()); }
    expect([charge(12), charge(23456), quand(0.1), quand(0.5), quand(3.4)]).toEqual(['moins de 50', expect.stringMatching(/^23.000$/), 'semaine 5', 'mois 6', 'année 3,4']);
  });
  it('changer de poste garde les résultats et arrête le temps', () => {
    const m = changerPoste(suivre(vihDepart('evolution', { cycles: 2 })), 'depistage');
    expect([m.marche, m.cycles, m.poste]).toEqual([false, 2, 'depistage']);
  });
  it('petit labo : les anticorps deviennent visibles vers la quatrième semaine', () => {
    expect(tauxVih(10)).toBeLessThan(2); expect(tauxVih(28)).toBeGreaterThan(5); expect(tauxVih(90)).toBeGreaterThan(99);
  });
  it('parcours guidé complet', async () => {
    const j = await jouer('vih-immunite-3e');
    j.voirTout();
    for (const c of LISTE_CELLULES) { j.a.cellule(c); j.a.avancer(); attendre(j, 3); }
    j.a.cellule('T4'); j.a.cycle(); attendre(j, 12); j.mesurer();
    j.a.poste('evolution'); j.a.an(12); j.a.nouveau(); j.a.an(2); j.a.commencer(); j.a.an(12); j.mesurer();
    j.a.poste('depistage'); cassette(j, 'positif'); j.a.personne('p2'); cassette(j, 'negatif'); j.a.personne('p3'); j.a.rdv(1); cassette(j, 'positif'); j.a.personne('p4'); cassette(j, 'nul'); cassette(j, 'negatif'); j.mesurer();
    j.a.poste('situations'); ranger(j); j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('défi : garder plus de 500 T4', async () => {
    const j = await jouer('vih-immunite-3e'); const d = j.defi('garder-500');
    j.a.an(5); j.a.commencer(); j.a.an(12); j.mesurer(); expect(d().ok).toBe(false);
    j.a.nouveau(); j.a.an(3); j.a.commencer(); j.a.an(12); j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : quatre personnes avec cinq cassettes', async () => {
    const j = await jouer('vih-immunite-3e'); const d = j.defi('cinq-cassettes');
    cassette(j, 'positif'); j.a.personne('p2'); cassette(j, 'negatif'); j.a.personne('p4'); cassette(j, 'nul'); cassette(j, 'negatif'); j.mesurer(); expect(d().ok).toBe(false);
    j.a.personne('p3'); j.a.rdv(1); cassette(j, 'positif'); j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : aucune idée fausse', async () => {
    const j = await jouer('vih-immunite-3e'); const d = j.defi('sans-faute');
    j.a.classer(LISTE_VOIES[3]); ranger(j); j.mesurer(); expect(d().ok).toBe(false);
    j.a.nouveauTri(); ranger(j); j.mesurer(); expect(d().ok).toBe(true);
  });
});
