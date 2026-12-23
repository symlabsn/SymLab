import { describe, expect, it } from 'vitest';
import { avancer, germees, germoirDepart, graines, longueurMoyenne, ouvrir, recommencer, regler, voirPartie } from '../../src/lab-engine/models/germination/modele';
import * as J from '../../src/lab-engine/models/germination/jardin';
import { germination6e } from '../../src/lab-engine/experiences/germination-6e';
import { moteurGermination, resoudreGermination } from '../../src/lab-engine/models/germination/moteur';

describe('modèle germination', () => {
  it('le témoin germe, chaque condition manquante l’empêche', () => {
    let g = regler(germoirDepart(), 'B', { eau: 'sec' });
    g = regler(regler(g, 'C', { eau: 'noye' }), 'D', { temperature: 'frigo' });
    g = avancer(g, 6);
    expect(germees(g, 'A')).toBeGreaterThanOrEqual(7);
    expect(germees(g, 'B') + germees(g, 'C') + germees(g, 'D')).toBe(0);
    expect(graines(g, 'C').every((x) => x.gonflee)).toBe(true);
    expect(graines(g, 'B').some((x) => x.gonflee)).toBe(false);
    const morte = avancer(regler(germoirDepart(), 'A', { etat: 'bouillies' }), 6);
    expect(germees(morte, 'A')).toBe(0);
  });
  it('la lumière n’est pas nécessaire ; plantules étiolées plus longues', () => {
    const g = avancer(regler(germoirDepart(), 'B', { lumiere: 'obscurite' }), 7);
    expect(germees(g, 'B')).toBeGreaterThanOrEqual(7);
    expect(longueurMoyenne(g, 'B')).toBeGreaterThan(longueurMoyenne(g, 'A'));
    expect(graines(g, 'B').some((x) => x.verte)).toBe(false);
    expect(graines(g, 'A').some((x) => x.verte)).toBe(true);
  });
  it('réglages verrouillés, graine ouverte, mesure', () => {
    const g = avancer(germoirDepart(), 3);
    expect(regler(g, 'A', { eau: 'sec' })).toBe(g);
    expect(voirPartie(g, 'radicule').partiesVues).toEqual([]);
    expect(voirPartie(ouvrir(g), 'radicule').partiesVues).toEqual(['radicule']);
    expect(recommencer(g).jour).toBe(0);
    const m = moteurGermination.mesurer(g, resoudreGermination(g));
    expect(m.boites).toHaveLength(4);
    expect(m.jour).toBe(3);
  });
});

describe('jardin expérimental', () => {
  const bac = (r: Partial<J.Bac> = {}): J.Bac => ({ depart: 'graine', substrat: 'terre', arrosage: 'regulier', eclairement: 'soleil', ...r });
  it('niébé : levée, fleurs vers 45 jours, gousses mûres vers 62 jours', () => {
    expect(J.plante(bac(), 3).hauteur).toBe(0);
    expect(J.plante(bac(), 3).racines).toBeGreaterThan(0);
    expect(J.plante(bac(), 44).fleurs).toBe(0);
    expect(J.plante(bac(), 45).fleurs).toBeGreaterThan(0);
    expect(J.plante(bac(), 55).stade).toBe('gousses vertes');
    expect(J.plante(bac(), 63).stade).toBe('gousses mûres');
  });
  it('manioc : racines avant les pousses, pas de graine nécessaire', () => {
    const b = bac({ depart: 'bouture' });
    expect(J.plante(b, 7).racines).toBeGreaterThan(0);
    expect(J.plante(b, 7).hauteur).toBe(0);
    expect(J.plante(b, 15).hauteur).toBeGreaterThan(0);
    expect(J.plante(b, 40).feuilles).toBeGreaterThanOrEqual(5);
  });
  it('la croissance ne recule jamais et reste finie, quelles que soient les conditions', () => {
    for (const depart of ['graine', 'bouture'] as const)
      for (const substrat of ['sable', 'terre', 'terreau'] as const)
        for (const arrosage of ['aucun', 'regulier', 'exces'] as const)
          for (const eclairement of ['soleil', 'ombre', 'obscurite'] as const) {
            let avant = { h: 0, r: 0 };
            for (let j = 0; j <= J.JOURS_JARDIN; j++) {
              const p = J.plante({ depart, substrat, arrosage, eclairement }, j);
              expect(p.hauteur).toBeGreaterThanOrEqual(avant.h);
              expect(p.racines).toBeGreaterThanOrEqual(avant.r);
              expect(p.hauteur).toBeLessThan(65);
              if (arrosage !== 'regulier') expect(p.hauteur).toBe(0);
              avant = { h: p.hauteur, r: p.racines };
            }
            if (eclairement === 'obscurite') expect(J.plante({ depart, substrat, arrosage: 'regulier', eclairement }, 45).morte).toBe(true);
          }
  });
  it('le sol compte après les réserves des cotylédons : même taille au jour 6, pas au jour 28', () => {
    expect(J.plante(bac({ substrat: 'sable' }), 6).hauteur).toBe(J.plante(bac(), 6).hauteur);
    expect(J.plante(bac({ substrat: 'sable' }), 28).hauteur).toBeLessThan(J.plante(bac(), 28).hauteur);
    expect(J.plante(bac({ substrat: 'terreau' }), 28).hauteur).toBeGreaterThan(J.plante(bac(), 28).hauteur);
  });
  it('réglages verrouillés, journal sans doublon, récolte, nouvelle culture', () => {
    let g = J.avancerJardin(J.jardinDepart(), 5);
    expect(J.reglerBac(g, '1', { substrat: 'sable' })).toBe(g);
    g = J.noter(J.noter(g));
    expect(g.journal).toHaveLength(3);
    expect(J.recolter(g).recolte).toEqual({});
    g = J.recolter(J.avancerJardin(g, 200));
    expect(g.jour).toBe(J.JOURS_JARDIN);
    expect(g.recolte['1']).toBeGreaterThan(20);
    expect(g.recolte['2']).toBeUndefined();
    const n = J.replanter(g);
    expect([n.jour, n.essai, n.journal.length]).toEqual([0, 2, 3]);
    expect(J.joursNotes(n)).toEqual([]);
  });
  it('étapes du protocole : suivi complet et comparaison d’un seul facteur', () => {
    const etape = (id: string) => germination6e.protocole.find((e) => e.id === id)!;
    const etat = (jardin: J.Jardin) => ({ montage: { ...germoirDepart(), jardin }, vus: [], mesures: [], reponses: {} }) as never;
    let g = J.jardinDepart();
    for (const n of [5, 10, 13]) g = J.noter(J.avancerJardin(g, n));
    expect(etape('jardin').fait!(etat(g))).toBe(false);
    expect(etape('comparer').fait!(etat(g))).toBe(true);
    g = J.noter(J.avancerJardin(g, 17));
    expect(etape('jardin').fait!(etat(g))).toBe(true);
    // Deux conditions différentes : pas de conclusion possible.
    let h = J.reglerBac(J.jardinDepart(), '3', { eclairement: 'ombre' });
    h = J.noter(J.avancerJardin(h, 30));
    expect(etape('comparer').fait!(etat(h))).toBe(false);
  });
});
