import { describe, expect, it } from 'vitest';
import {
  ANIMAUX_IDS,
  CHAMPS,
  allureDe,
  allureMax,
  animal,
  atelierDepart,
  casesJustes,
  casesRemplies,
  chronometrer,
  choisirAllure,
  choisirAnimal,
  choisirCouche,
  choisirDistance,
  choisirMilieu,
  cycles,
  kmh,
  longueurMembre,
  parCycle,
  possible,
  rapportMilieux,
  remplir,
  temps,
  type Atelier,
} from '../../src/lab-engine/models/membres/modele';
import { moteurMembres, resoudreMembres, type MesureMembres } from '../../src/lab-engine/models/membres/moteur';
import { membres6e } from '../../src/lab-engine/experiences/membres-6e';

const GALOP = allureDe(animal('cheval'), 'terre', 'galop')!;
const essai = (s: Atelier, id: string, milieu: 'terre' | 'air' | 'eau', allure: string | null, d = 100) => {
  let t = choisirMilieu(choisirAnimal(s, id), milieu);
  t = choisirDistance(choisirAllure(t, allure), d);
  return chronometrer(t);
};
const mesure = (s: Atelier) => moteurMembres.mesurer(s, resoudreMembres(s));
const session = (montage: Atelier, donnees: MesureMembres[], vus: string[] = []) =>
  ({ montage, vus, mesures: donnees.map((d, i) => ({ n: i + 1, donnees: d })) }) as never;

describe('modèle « membres et déplacement » v2 (cheval, pigeon, tilapia)', () => {
  it('valeurs de contrôle : galop du cheval sur 100 m', () => {
    expect(temps(100, GALOP)).toBe(8.3);
    expect(cycles(100, GALOP)).toBe(16.5);
    expect(parCycle(GALOP)).toBe(6.05);
    expect(kmh(12.1)).toBe(43.6);
    expect(longueurMembre(animal('cheval'))).toBe(118);
    expect(longueurMembre(animal('pigeon'))).toBe(16);
    expect(longueurMembre(animal('tilapia'))).toBeNull();
    expect(rapportMilieux()).toBe(833);
  });

  it('chaque animal est le plus rapide dans son milieu ; certains milieux sont impossibles', () => {
    expect(possible(animal('cheval'), 'air')).toBe(false);
    expect(possible(animal('pigeon'), 'eau')).toBe(false);
    expect(possible(animal('tilapia'), 'terre')).toBe(false);
    expect(possible(animal('tilapia'), 'air')).toBe(false);
    expect(allureMax(animal('cheval')).id).toBe('galop');
    expect(allureMax(animal('pigeon')).id).toBe('battu');
    expect(allureMax(animal('tilapia')).id).toBe('rapide');
    // Dans l'eau, le tilapia (nage rapide) dépasse le cheval qui nage.
    const nage = allureDe(animal('cheval'), 'eau', 'nage')!;
    expect(kmh(allureMax(animal('tilapia')).vitesse)).toBeGreaterThan(kmh(nage.vitesse));
    // Sur terre, le pigeon qui marche est bien plus lent qu'en vol.
    expect(allureDe(animal('pigeon'), 'terre', 'marche')!.vitesse).toBeLessThan(allureDe(animal('pigeon'), 'air', 'plane')!.vitesse);
    // Vol plané : pas de battement, pas de distance par cycle.
    expect(parCycle(allureDe(animal('pigeon'), 'air', 'plane')!)).toBeNull();
  });

  it('le temps n’existe qu’après le chronométrage de la configuration exacte', () => {
    const s = choisirAllure(atelierDepart(), 'galop');
    expect(resoudreMembres(s).temps).toBeNull();
    expect(resoudreMembres(s).diagnostics).toEqual([]);
    const t = chronometrer(s);
    expect(resoudreMembres(t).temps).toBe(8.3);
    expect(resoudreMembres(t).cycles).toBe(16.5);
    expect(resoudreMembres(choisirDistance(t, 50)).temps).toBeNull();
    expect(resoudreMembres(choisirAllure(t, 'trot')).temps).toBeNull();
    // Allure impossible ou animal au repos : le chronomètre ne démarre pas.
    expect(chronometrer(atelierDepart()).essai).toBeNull();
    expect(choisirAllure(atelierDepart(), 'battu').allure).toBeNull();
    expect(resoudreMembres(atelierDepart()).diagnostics.map((d) => d.code)).toEqual(['repos']);
    const air = choisirMilieu(atelierDepart(), 'air');
    expect(resoudreMembres(air).possible).toBe(false);
    expect(resoudreMembres(air).diagnostics.map((d) => d.code)).toEqual(['impossible']);
    expect(resoudreMembres(choisirAllure(choisirMilieu(atelierDepart(), 'eau'), 'nage')).diagnostics.map((d) => d.code)).toEqual(['hors-milieu']);
  });

  it('couches observées et tableau d’adaptation', () => {
    let s = choisirCouche(atelierDepart(), 'squelette');
    expect(s.observes.cheval).toEqual(['squelette']);
    s = choisirAnimal(s, 'pigeon');
    expect(s.observes.pigeon).toEqual(['squelette']);
    expect(s.milieu).toBe('air');
    for (const id of ANIMAUX_IDS) for (const c of CHAMPS) s = remplir(s, id, c, animal(id).adaptation[c]);
    expect(casesJustes(s)).toBe(9);
    s = remplir(s, 'tilapia', 'revetement', 'plumes');
    expect(casesJustes(s)).toBe(8);
    expect(casesRemplies(s)).toBe(9);
    expect(remplir(s, 'tilapia', 'revetement', 'inconnu')).toBe(s);
  });

  it('mesure enregistrée : vitesse = distance ÷ temps chronométré', () => {
    const m = mesure(essai(atelierDepart(), 'cheval', 'terre', 'galop'));
    expect(m).toMatchObject({ animal: 'cheval', natif: true, possible: true, temps: 8.3, cycles: 16.5, vitesse: 12.05, kmh: 43.4, parCycle: 6.06 });
    expect(m.texte).toBe('Cheval, galop : 100 m en 8,3 s, soit 43,4 km/h');
    const imp = mesure(choisirMilieu(choisirAnimal(atelierDepart(), 'tilapia'), 'terre'));
    expect(imp.possible).toBe(false);
    expect(imp.texte).toContain('impossible');
    const pigeon = mesure(essai(atelierDepart(), 'pigeon', 'air', 'battu'));
    expect(pigeon.temps).toBe(5.9);
    expect(pigeon.kmh).toBe(61);
  });

  it('protocole guidé, question de vitesse et défis', () => {
    const p = membres6e.protocole;
    const galop = mesure(essai(atelierDepart(), 'cheval', 'terre', 'galop'));
    const vol = mesure(essai(atelierDepart(), 'pigeon', 'air', 'battu'));
    const nage = mesure(essai(atelierDepart(), 'tilapia', 'eau', 'rapide'));
    const chevalEau = mesure(essai(atelierDepart(), 'cheval', 'eau', 'nage'));
    const pigeonEau = mesure(choisirMilieu(choisirAnimal(atelierDepart(), 'pigeon'), 'eau'));
    const etape = (id: string) => p.find((x) => x.id === id)!;
    expect(etape('essais').fait(session(atelierDepart(), [galop, vol]))).toBe(false);
    expect(etape('essais').fait(session(atelierDepart(), [galop, vol, nage]))).toBe(true);
    expect(etape('echanges').fait(session(atelierDepart(), [galop, chevalEau]))).toBe(false);
    expect(etape('echanges').fait(session(atelierDepart(), [chevalEau, pigeonEau]))).toBe(true);
    const q = membres6e.questions.find((x) => x.id === 'vitesse')!;
    expect(q.attendu?.(undefined as never)).toBe(43);
    const defi = (id: string) => membres6e.defis!.find((d) => d.id === id)!;
    expect(defi('foulee').reussi(session(atelierDepart(), [galop])).ok).toBe(true);
    expect(defi('foulee').reussi(session(atelierDepart(), [mesure(essai(atelierDepart(), 'cheval', 'terre', 'trot'))])).ok).toBe(false);
    expect(defi('eau').reussi(session(atelierDepart(), [chevalEau, nage])).ok).toBe(true);
    expect(defi('eau').reussi(session(atelierDepart(), [chevalEau, mesure(essai(atelierDepart(), 'tilapia', 'eau', 'lente'))])).ok).toBe(false);
    const sq = choisirCouche(choisirAnimal(choisirCouche(atelierDepart(), 'squelette'), 'pigeon'), 'squelette');
    expect(defi('aile').reussi(session(sq, [])).ok).toBe(true);
  });

  it('analyse : tableau des essais et interprétation', () => {
    const galop = mesure(essai(atelierDepart(), 'cheval', 'terre', 'galop'));
    const imp = mesure(choisirMilieu(choisirAnimal(atelierDepart(), 'pigeon'), 'eau'));
    const a = membres6e.analyse!(session(atelierDepart(), [galop, imp]));
    expect(a.lignes[0]).toEqual(['1', 'Cheval', 'Terre', 'Galop', '100 m', '8,3 s', '43,4 km/h', '16,5', '6,06 m']);
    expect(a.lignes[1]).toEqual(['2', 'Pigeon biset', 'Eau', 'impossible', '—', '—', '—', '—', '—']);
    expect(a.interpretation.join(' ')).toContain('100 m ÷ 8,3 s = 12,05 m/s, soit 43,4 km/h');
    expect(a.interpretation.join(' ')).toContain('Impossible : pigeon (eau)');
  });
});
