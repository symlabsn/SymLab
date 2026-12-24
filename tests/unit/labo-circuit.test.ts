// Tests de référence du modèle de circuit du SymLab Virtual Lab Engine (lot « labo virtuel »).
// Chaque valeur attendue est calculée à la main dans le commentaire du test.
import { describe, expect, it } from 'vitest';
import { anneaux, intensiteLampe, resistanceLampe, resistanceReelle, type Circuit, type Composant } from '@/lab-engine/models/circuit/modele';
import { affichage, resoudre, resoudreAvecEvenements } from '@/lab-engine/models/circuit/solveur';
import { auxBornes, boucleSerie } from '@/lab-engine/models/circuit/topologie';
import { ajouter, basculer, regler, relier, supprimer } from '@/lab-engine/models/circuit/actions';
import { courantsFils } from '@/lab-engine/models/circuit/courants';
import { loiOhm3e } from '@/lab-engine/experiences/loi-ohm-3e';
import { mesurer } from '@/lab-engine/models/circuit/mesure';
import { droiteOrigine, tendance } from '@/lab-engine/core/graphes';
import { grandeur, lireNombre, nombreFr } from '@/lab-engine/core/unites';

const comp = (id: string, type: Composant['type'], p: Partial<Composant> = {}): Composant => ({ id, type, etiquette: id, x: 0, z: 0, rot: 0, ...p });
let n = 0;
const fil = (a: string, b: string) => {
  const [ca, ba] = a.split(':');
  const [cb, bb] = b.split(':');
  n += 1;
  return { id: `F${n}`, de: { c: ca, b: ba }, a: { c: cb, b: bb }, couleur: 'rouge' as const };
};

/** Générateur G1, interrupteur K1, résistor R1, ampèremètre M1 (A–COM) en série ; voltmètre M2 aux bornes de R1. */
function montageOhm(E = 6, R = 100, ferme = true, calibreA = 0.2): Circuit {
  return {
    composants: [
      comp('G1', 'generateur', { E }),
      comp('K1', 'interrupteur', { ferme }),
      comp('R1', 'resistor', { R }),
      comp('M1', 'multimetre', { mode: 'A', calibre: calibreA }),
      comp('M2', 'multimetre', { mode: 'V', calibre: 20 }),
    ],
    fils: [fil('G1:+', 'K1:a'), fil('K1:b', 'M1:A'), fil('M1:COM', 'R1:a'), fil('R1:b', 'G1:-'), fil('M2:V', 'R1:a'), fil('M2:COM', 'R1:b')],
  };
}

describe('Composants', () => {
  it('code des couleurs à quatre anneaux', () => {
    expect(anneaux(47)).toEqual(['jaune', 'violet', 'noir', 'or']);
    expect(anneaux(220)).toEqual(['rouge', 'rouge', 'marron', 'or']);
    expect(anneaux(10)).toEqual(['marron', 'noir', 'noir', 'or']);
    expect(anneaux(1000)).toEqual(['marron', 'noir', 'rouge', 'or']);
  });

  it('chaque résistance réelle reste dans la tolérance de 5 %', () => {
    for (const R of [10, 22, 33, 47, 68, 100, 150, 220, 330, 470, 680, 1000]) {
      expect(Math.abs(resistanceReelle(R) / R - 1)).toBeLessThanOrEqual(0.05);
    }
    expect(resistanceReelle(100)).toBeCloseTo(101.3, 6);
  });

  it('lampe 6 V ; 0,3 A : 20 Ω à chaud, 2 Ω à froid, résistance croissante avec U', () => {
    expect(resistanceLampe(6)).toBeCloseTo(20, 9);
    expect(intensiteLampe(6)).toBeCloseTo(0.3, 9);
    expect(resistanceLampe(0)).toBe(2);
    expect(resistanceLampe(3)).toBeLessThan(resistanceLampe(4.5));
  });
});

describe('Écran du multimètre (2 000 points)', () => {
  it('résolution et unité selon le calibre', () => {
    expect(affichage('A', 0.2, 0.05865)).toMatchObject({ texte: '58.7', unite: 'mA', depassement: false });
    expect(affichage('A', 10, 0.2996)).toMatchObject({ texte: '0.30', unite: 'A' });
    expect(affichage('V', 2, -1.2345)).toMatchObject({ texte: '-1.235', unite: 'V' });
    expect(affichage('OHM', 2000, 218.4)).toMatchObject({ texte: '0.218', unite: 'kΩ' });
  });

  it('dépassement du calibre : l’écran affiche 1', () => {
    expect(affichage('V', 2, 6)).toMatchObject({ texte: '1', depassement: true, lue: null });
    expect(affichage('OHM', 200, Infinity)).toMatchObject({ texte: '1', depassement: true });
  });
});

describe('Loi d’Ohm : montage série avec ampèremètre et voltmètre', () => {
  it('les mesures dépendent de E et de R (U = R × I)', () => {
    // R1 réelle 101,3 Ω ; shunt 1 Ω ; voltmètre 10 MΩ en parallèle : R1 ∥ 10 MΩ ≈ 101,299 Ω.
    // I = 6 ÷ (101,299 + 1 + 0,001) ≈ 0,05865 A ; U = 101,299 × I ≈ 5,941 V.
    const r = resoudre(montageOhm());
    expect(r.lectures.M1.texte).toBe('58.7');
    expect(r.lectures.M2.texte).toBe('5.94');
    expect(r.dipoles.R1.U / r.dipoles.R1.I).toBeCloseTo(101.3, 6);
    const r2 = resoudre(montageOhm(12, 220));
    // I = 12 ÷ (218,394 + 1,001) ≈ 0,0547 A.
    expect(r2.lectures.M1.texte).toBe('54.7');
  });

  it('ouvrir l’interrupteur coupe réellement le courant', () => {
    const r = resoudre(montageOhm(6, 100, false));
    expect(Math.abs(r.dipoles.R1.I)).toBeLessThan(1e-9);
    expect(r.lectures.M1.texte).toBe('0.0');
    expect(r.diagnostics.map((d) => d.code)).toContain('circuit-ouvert');
  });

  it('les mesures relevées donnent un point (U ; I) du dipôle et la droite passe par l’origine', () => {
    const points = [2, 4, 6, 8, 10].map((E) => {
      const c = montageOhm(E);
      const m = mesurer(c, resoudre(c));
      expect(m.dipole?.id).toBe('R1');
      return { x: m.I as number, y: m.U as number };
    });
    const t = tendance(points);
    expect(t.tendance).toBe('proportionnelle');
    expect(droiteOrigine(points)?.a).toBeGreaterThan(99);
    expect(droiteOrigine(points)?.a).toBeLessThan(103);
  });

  it('la structure du montage est reconnue : boucle série et voltmètre aux bornes de R1', () => {
    const c = montageOhm();
    expect(boucleSerie(c)?.sort()).toEqual(['G1', 'K1', 'M1', 'R1']);
    expect(auxBornes(c, 'M2', 'R1')).toBe(true);
    expect(auxBornes(c, 'M2', 'K1')).toBe(false);
  });
});

describe('Lampe', () => {
  it('lampe seule sous 6 V : 0,30 A sur le calibre 10 A', () => {
    const c: Circuit = {
      composants: [comp('G1', 'generateur', { E: 6 }), comp('L1', 'lampe'), comp('M1', 'multimetre', { mode: 'A', calibre: 10 })],
      fils: [fil('G1:+', 'M1:A'), fil('M1:COM', 'L1:a'), fil('L1:b', 'G1:-')],
    };
    const r = resoudre(c);
    expect(r.lectures.M1.texte).toBe('0.30');
    expect(r.lampes.L1.etat).toBe('normale');
  });

  it('la lampe grille au-delà de 7,2 V', () => {
    const c: Circuit = { composants: [comp('G1', 'generateur', { E: 9 }), comp('L1', 'lampe')], fils: [fil('G1:+', 'L1:a'), fil('L1:b', 'G1:-')] };
    const { circuit, resultat, evenements } = resoudreAvecEvenements(c);
    expect(evenements).toEqual([{ type: 'lampe-grillee', id: 'L1' }]);
    expect(circuit.composants.find((x) => x.id === 'L1')?.grillee).toBe(true);
    expect(resultat.dipoles.L1.I).toBe(0);
  });

  it('défi : 10 Ω en série sur 9 V font briller la lampe normalement (U ≈ 6 V)', () => {
    const c: Circuit = {
      composants: [comp('G1', 'generateur', { E: 9 }), comp('R1', 'resistor', { R: 10 }), comp('L1', 'lampe')],
      fils: [fil('G1:+', 'R1:a'), fil('R1:b', 'L1:a'), fil('L1:b', 'G1:-')],
    };
    const r = resoudre(c);
    expect(r.dipoles.L1.U).toBeGreaterThan(5.7);
    expect(r.dipoles.L1.U).toBeLessThan(6.3);
  });

  it('la caractéristique de la lampe n’est pas une droite', () => {
    const points = [1, 2, 3, 4, 5, 6].map((E) => {
      const c: Circuit = { composants: [comp('G1', 'generateur', { E }), comp('L1', 'lampe')], fils: [fil('G1:+', 'L1:a'), fil('L1:b', 'G1:-')] };
      const r = resoudre(c);
      return { x: r.dipoles.L1.I, y: r.dipoles.L1.U };
    });
    expect(tendance(points).tendance).toBe('non-lineaire');
  });
});

describe('Erreurs de montage, traitées comme au laboratoire', () => {
  it('court-circuit du générateur : limitation à 1 A', () => {
    const c: Circuit = { composants: [comp('G1', 'generateur', { E: 6 })], fils: [fil('G1:+', 'G1:-')] };
    const r = resoudre(c);
    expect(r.generateurs.G1.mode).toBe('CC');
    expect(r.diagnostics.map((d) => d.code)).toContain('court-circuit-generateur');
  });

  it('court-circuit par un fil : pas de faux message « ampèremètre en dérivation »', () => {
    // Un fil relie + et − de G1 : la boucle K1–M1–R1 n'a plus de source, l'ampèremètre et R1
    // y sont seuls, donc en série. Seul le court-circuit du générateur est signalé.
    const c = montageOhm(6, 100, true);
    c.fils.push(fil('G1:+', 'G1:-'));
    const codes = resoudre(c).diagnostics.map((d) => d.code);
    expect(codes).toContain('court-circuit-generateur');
    expect(codes).not.toContain('amperemetre-derivation');
  });

  it('ampèremètre en dérivation sur le résistor, puis fusible fondu', () => {
    const c: Circuit = {
      composants: [comp('G1', 'generateur', { E: 6 }), comp('R1', 'resistor', { R: 100 }), comp('M1', 'multimetre', { mode: 'A', calibre: 0.2 })],
      fils: [fil('G1:+', 'R1:a'), fil('R1:b', 'G1:-'), fil('M1:A', 'R1:a'), fil('M1:COM', 'R1:b')],
    };
    const r = resoudre(c);
    expect(r.diagnostics.map((d) => d.code)).toContain('amperemetre-derivation');
    const apres = resoudreAvecEvenements(c);
    expect(apres.evenements).toContainEqual({ type: 'fusible-fondu', id: 'M1' });
    expect(apres.resultat.diagnostics.map((d) => d.code)).toContain('fusible-fondu');
  });

  it('voltmètre en série : presque aucun courant', () => {
    const c: Circuit = {
      composants: [comp('G1', 'generateur', { E: 6 }), comp('R1', 'resistor', { R: 100 }), comp('M2', 'multimetre', { mode: 'V', calibre: 20 })],
      fils: [fil('G1:+', 'M2:V'), fil('M2:COM', 'R1:a'), fil('R1:b', 'G1:-')],
    };
    const r = resoudre(c);
    expect(r.lectures.M2.texte).toBe('6.00');
    expect(r.diagnostics.map((d) => d.code)).toContain('voltmetre-serie');
  });

  it('ohmmètre : mesure d’un dipôle isolé, refus sous tension', () => {
    const isole: Circuit = {
      composants: [comp('R1', 'resistor', { R: 220 }), comp('M3', 'multimetre', { mode: 'OHM', calibre: 2000 })],
      fils: [fil('M3:V', 'R1:a'), fil('M3:COM', 'R1:b')],
    };
    expect(resoudre(isole).lectures.M3.texte).toBe('0.218');
    const ouvert: Circuit = { composants: [comp('M3', 'multimetre', { mode: 'OHM', calibre: 2000 })], fils: [] };
    expect(resoudre(ouvert).lectures.M3.texte).toBe('1');
    const c = montageOhm();
    c.composants = c.composants.map((x) => (x.id === 'M2' ? { ...x, mode: 'OHM' as const, calibre: 2000 } : x));
    const r = resoudre(c);
    expect(r.lectures.M2.texte).toBe('Err');
    expect(r.diagnostics.map((d) => d.code)).toContain('ohmmetre-sous-tension');
  });

  it('calibre trop petit : 1 à l’écran et conseil', () => {
    const c = montageOhm();
    c.composants = c.composants.map((x) => (x.id === 'M2' ? { ...x, calibre: 2 } : x));
    const r = resoudre(c);
    expect(r.lectures.M2.texte).toBe('1');
    expect(r.diagnostics.map((d) => d.code)).toContain('calibre-depasse');
  });
});

describe('Manipulations (fonctions pures)', () => {
  it('ajouter, relier, basculer, régler, supprimer', () => {
    let c: Circuit = { composants: [], fils: [] };
    ({ circuit: c } = ajouter(c, 'generateur'));
    ({ circuit: c } = ajouter(c, 'resistor'));
    ({ circuit: c } = ajouter(c, 'interrupteur'));
    expect(c.composants.map((x) => x.id)).toEqual(['G1', 'R1', 'K1']);
    expect(new Set(c.composants.map((x) => `${x.x},${x.z}`)).size).toBe(3);
    ({ circuit: c } = relier(c, { c: 'G1', b: '+' }, { c: 'K1', b: 'a' }, 'rouge'));
    ({ circuit: c } = relier(c, { c: 'K1', b: 'b' }, { c: 'R1', b: 'a' }, 'rouge'));
    ({ circuit: c } = relier(c, { c: 'R1', b: 'b' }, { c: 'G1', b: '-' }, 'noir'));
    expect(relier(c, { c: 'R1', b: 'b' }, { c: 'G1', b: '-' }, 'noir').id).toBeNull();
    expect(Math.abs(resoudre(c).dipoles.R1.I)).toBeLessThan(1e-9);
    c = basculer(c, 'K1');
    expect(resoudre(c).dipoles.R1.I).toBeCloseTo(6 / 101.301, 6);
    c = regler(c, 'G1', { E: 15 });
    expect(c.composants[0].E).toBe(12);
    c = regler(c, 'R1', { R: 470 });
    expect(c.composants[1].R).toBe(470);
    c = supprimer(c, 'K1');
    expect(c.fils).toHaveLength(1);
  });
});

describe('Nombres à la française', () => {
  it('virgule décimale, préfixes, saisie', () => {
    expect(nombreFr(1234.5, 1)).toBe('1 234,5');
    expect(grandeur(0.0592, 'A')).toBe('59,2 mA');
    expect(grandeur(2200, 'Ω')).toBe('2,20 kΩ');
    expect(lireNombre('2,5')).toBe(2.5);
    expect(lireNombre('abc')).toBeNull();
  });
});

describe('Courant dans les fils (flèches de la paillasse 3D)', () => {
  it('suit le courant dans le bon sens et respecte la loi des nœuds', () => {
    const c = montageOhm(6);
    const r = resoudre(c);
    const I = courantsFils(c, r);
    const [k, a, rr, retour, v] = c.fils.map((f) => I[f.id]);
    // Même courant dans toute la boucle, du + vers le −.
    for (const x of [k, a, rr, retour]) expect(x).toBeCloseTo(r.dipoles.R1.I, 5);
    expect(k).toBeGreaterThan(0.05);
    expect(Math.abs(v)).toBeLessThan(1e-5);
    const ouvert = montageOhm(6, 100, false);
    for (const x of Object.values(courantsFils(ouvert, resoudre(ouvert)))) expect(Math.abs(x)).toBeLessThan(1e-5);
  });
  it('partage le courant entre deux branches', () => {
    const c: Circuit = {
      composants: [comp('G1', 'generateur', { E: 6 }), comp('R1', 'resistor', { R: 100 }), comp('R2', 'resistor', { R: 220 })],
      fils: [fil('R1:a', 'G1:+'), fil('R1:a', 'R2:a'), fil('R2:b', 'R1:b'), fil('R1:b', 'G1:-')],
    };
    const r = resoudre(c);
    const I = c.fils.map((f) => courantsFils(c, r)[f.id]);
    expect(I[0]).toBeCloseTo(-(r.dipoles.R1.I + r.dipoles.R2.I), 6);
    expect(I[1]).toBeCloseTo(r.dipoles.R2.I, 6);
    expect(I[3]).toBeCloseTo(r.generateurs.G1.I, 4);
  });
});

describe('Défi « diviseur de tension »', () => {
  it('se réussit avec R1 proche du double de R2', () => {
    const defi = loiOhm3e.defis.find((d) => d.id === 'diviseur');
    const depart = loiOhm3e.montageInitial('defi', 'diviseur', 1);
    const essai = (R1: number, R2: number) => {
      const c: Circuit = {
        composants: depart.composants.map((x) => (x.id === 'R1' ? { ...x, R: R1 } : x.id === 'R2' ? { ...x, R: R2 } : x.id === 'K1' ? { ...x, ferme: true } : x.id === 'M1' ? { ...x, mode: 'V', calibre: 20 } : x)),
        fils: [fil('G1:+', 'K1:a'), fil('K1:b', 'R1:a'), fil('R1:b', 'R2:a'), fil('R2:b', 'G1:-'), fil('M1:V', 'R2:a'), fil('M1:COM', 'R2:b')],
      };
      return defi?.reussi({ montage: c, resultat: resoudre(c) } as never).ok;
    };
    expect(essai(100, 100)).toBe(false);
    expect(essai(150, 100)).toBe(false);
    expect(essai(470, 100)).toBe(false);
    expect(essai(100, 47)).toBe(true);
    expect(essai(680, 330)).toBe(true);
  });
});
