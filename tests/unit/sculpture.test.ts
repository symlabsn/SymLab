// Animaux sculptés : champs de distance (formes de base, unions douces) et fichiers de maillage
// générés (public/modeles/animaux), qui doivent correspondre aux squelettes d'animation.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cone, ellipsoide, groupe, scene, smin } from '../../src/lab-engine/web/svt3d/sculpture/sdf.js';
import cheval, { AV, AR } from '../../src/lab-engine/web/svt3d/sculpture/cheval.js';
import mouton from '../../src/lab-engine/web/svt3d/sculpture/mouton.js';
import pigeon from '../../src/lab-engine/web/svt3d/sculpture/pigeon.js';
import pigeonPlis from '../../src/lab-engine/web/svt3d/sculpture/pigeon-plis.js';
import pigeonAile from '../../src/lab-engine/web/svt3d/sculpture/pigeon-aile.js';
import tilapia, { osDe } from '../../src/lab-engine/web/svt3d/sculpture/tilapia.js';
import poule, { OS_POULE } from '../../src/lab-engine/web/svt3d/sculpture/poule.js';
import vache, * as V from '../../src/lab-engine/web/svt3d/sculpture/vache.js';
import lion, * as L from '../../src/lab-engine/web/svt3d/sculpture/lion.js';
import { TRAJETS } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/trajets.js';
import epervier, { BRANCHE, OS_EPERVIER } from '../../src/lab-engine/web/svt3d/sculpture/epervier.js';
import souris, { OS_SOURIS } from '../../src/lab-engine/web/svt3d/sculpture/souris.js';
import vipere, { CHAINE, LONGUEUR, rayon } from '../../src/lab-engine/web/svt3d/sculpture/vipere.js';
import lezard, { OS_LEZARD, SQUELETTE_MARGOUILLAT } from '../../src/lab-engine/web/svt3d/sculpture/lezard.js';
import grenouille, { OS_GRENOUILLE, SQUELETTE_GRENOUILLE } from '../../src/lab-engine/web/svt3d/sculpture/grenouille.js';
import cloporte, { ANNEAUX, OS_CLOPORTE, anneau } from '../../src/lab-engine/web/svt3d/sculpture/cloporte.js';
import criquet, { OS_CRIQUET, SAUTEUSE } from '../../src/lab-engine/web/svt3d/sculpture/criquet.js';
import araignee, { OS_ARAIGNEE, PATTES, YEUX, articulations } from '../../src/lab-engine/web/svt3d/sculpture/araignee.js';
import escargot, { APEX, OS_ESCARGOT, OUVERTURE, estCoquille } from '../../src/lab-engine/web/svt3d/sculpture/escargot.js';
import ver, { CHAINE_VER, X0_VER, LONG_VER, Y_VER, rayonVer } from '../../src/lab-engine/web/svt3d/sculpture/ver.js';
import tetard from '../../src/lab-engine/web/svt3d/sculpture/tetard.js';
import tisserin, { OS_TISSERIN } from '../../src/lab-engine/web/svt3d/sculpture/tisserin.js';
import { SQUELETTE_ROUSSETTE, SQUELETTE_TISSERIN } from '../../src/lab-engine/web/svt3d/sculpture/squelettes-collection.js';
import roussette, { OS_ROUSSETTE, articulations as doigts } from '../../src/lab-engine/web/svt3d/sculpture/roussette.js';
import moustique, { OS_MOUSTIQUE } from '../../src/lab-engine/web/svt3d/sculpture/moustique.js';
import larve, { OS_LARVE } from '../../src/lab-engine/web/svt3d/sculpture/larve.js';
import nymphe, { OS_NYMPHE } from '../../src/lab-engine/web/svt3d/sculpture/nymphe.js';
import femme from '../../src/lab-engine/web/svt3d/sculpture/femme.js';
import coq from '../../src/lab-engine/web/svt3d/sculpture/coq.js';
import taureau from '../../src/lab-engine/web/svt3d/sculpture/taureau.js';
import veau from '../../src/lab-engine/web/svt3d/sculpture/veau.js';
import foetusVeau from '../../src/lab-engine/web/svt3d/sculpture/foetus-veau.js';
import poussin from '../../src/lab-engine/web/svt3d/sculpture/poussin.js';
import poussinReplie from '../../src/lab-engine/web/svt3d/sculpture/poussin-replie.js';
import embryonPoulet from '../../src/lab-engine/web/svt3d/sculpture/embryon-poulet.js';
import embryon from '../../src/lab-engine/web/svt3d/sculpture/embryon.js';
import souimanga from '../../src/lab-engine/web/svt3d/sculpture/souimanga.js';
import criquetFemelle from '../../src/lab-engine/web/svt3d/sculpture/criquet-femelle.js';
import criquetPonte from '../../src/lab-engine/web/svt3d/sculpture/criquet-ponte.js';
import criquetLarve1 from '../../src/lab-engine/web/svt3d/sculpture/criquet-larve1.js';
import criquetLarve5 from '../../src/lab-engine/web/svt3d/sculpture/criquet-larve5.js';
import { LEGERS } from '../../src/lab-engine/web/svt3d/sculpture/legers.js';
import femmeLoin from '../../src/lab-engine/web/svt3d/sculpture/femme-loin.js';
import homme from '../../src/lab-engine/web/svt3d/sculpture/homme.js';
import hommeLoin from '../../src/lab-engine/web/svt3d/sculpture/homme-loin.js';
import enfant from '../../src/lab-engine/web/svt3d/sculpture/enfant.js';
import enfantLoin from '../../src/lab-engine/web/svt3d/sculpture/enfant-loin.js';

type Squelette = { vertebres: [number[][], number, number]; crane: [number[], number[]]; os: [number[][], number][] };
/** Tous les points d'appui du squelette de radiographie (vertèbres, crâne, os). */
const pointsSquelette = (sq: Squelette) => [...sq.vertebres[0], sq.crane[0], ...sq.os.flatMap(([p]) => p)] as [number, number, number][];

/** Hauteur du dessus de la forme à la verticale de (x, z). */
function dessus(s: { d: (x: number, y: number, z: number) => number }, x: number, z: number, depuis = 1) {
  let y = depuis;
  while (s.d(x, y, z) > 0 && y > -1) y -= 0.0005;
  return y;
}

function entete(nom: string) {
  const b = readFileSync(`public/modeles/animaux/${nom}.bin`);
  expect(b.subarray(0, 4).toString()).toBe('SYMA');
  const l = b.readUInt32LE(8);
  return JSON.parse(b.subarray(12, 12 + l).toString());
}

describe('sculpture par champs de distance', () => {
  it('ellipsoïde : nulle sur la surface, négative dedans, positive dehors', () => {
    const e = ellipsoide([1, 2, 3], [0.3, 0.2, 0.1]);
    expect(e.d(1.3, 2, 3)).toBeCloseTo(0, 6);
    expect(e.d(1, 2.2, 3)).toBeCloseTo(0, 6);
    expect(e.d(1, 2, 3)).toBeLessThan(0);
    expect(e.d(2, 2, 3)).toBeCloseTo(0.7, 2);
  });
  it('cône arrondi : distance exacte aux deux bouts et sur le côté', () => {
    const c = cone([0, 0, 0], [1, 0, 0], 0.2, 0.1);
    expect(c.d(-0.5, 0, 0)).toBeCloseTo(0.3, 6);
    expect(c.d(1.4, 0, 0)).toBeCloseTo(0.3, 6);
    expect(c.d(0.5, 0.15, 0)).toBeCloseTo(0, 2);
  });
  it('union douce : jamais au-dessus du minimum, égale loin du raccord', () => {
    expect(smin(0.3, 0.1, 0.05)).toBeCloseTo(0.1, 9);
    expect(smin(0.1, 0.12, 0.05)).toBeLessThan(0.1);
  });
  it('scène : le saut des formes lointaines ne change pas le résultat (au millimètre)', () => {
    const formes = cheval.formes();
    const s = scene(formes);
    const brut = (x: number, y: number, z: number) => {
      let d = 1e9;
      for (const e of s.elements) {
        const v = e.d(x, y, z);
        d = e.op === '-' ? -smin(-d, v, e.k) : e.op === '&' ? -smin(-d, -v, e.k) : smin(d, v, e.k);
      }
      return d;
    };
    const points: [number, number, number][] = [[0, 1.15, 0], [0.6, 0.3, 0.17], [1.4, 1.6, 0.03], [-0.9, 1.3, 0.1], [0.2, 2.5, 0.5]];
    for (const [x, y, z] of points) expect(s.d(x, y, z)).toBeCloseTo(brut(x, y, z), 3);
  });
  it('groupe : sous-scène gonflée, boîte réduite par une coupe', () => {
    const g = groupe([ellipsoide([0, 0, 0], [0.1, 0.1, 0.1])], { decalage: 0.02 });
    expect(g.d(0.12, 0, 0)).toBeCloseTo(0, 6);
    const coupe = scene([ellipsoide([0, 0, 0], [1, 1, 1]), { ...ellipsoide([0.5, 0, 0], [0.2, 0.2, 0.2]), op: '&', k: 0 }]);
    expect(coupe.boite()[0]).toBeCloseTo(0.3, 6);
    expect(coupe.boite()[3]).toBeCloseTo(0.7, 6);
  });
  it('pigeon : articulations dans la peau, doigts posés, ailes repliées au-dessus du flanc', () => {
    const s = scene(pigeon.formes());
    // Cou, genou, cheville (repère du squelette d'animation).
    for (const [x, y, z] of [[0.058, 0.022, 0], [0.092, 0.056, 0], [0.016, -0.034, 0.015], [-0.004, -0.06, 0.016]]) expect(s.d(x, y, z)).toBeLessThan(0);
    // Doigt médian : dessous au niveau de l'articulation du pied (le sol quand l'oiseau est posé).
    expect(s.d(0.014, -0.0832, 0.016)).toBeLessThan(0);
    expect(s.d(0.014, -0.0856, 0.016)).toBeGreaterThan(0);
    // Bout du bec vers 14 cm devant le corps.
    expect(s.d(0.14, 0.052, 0)).toBeLessThan(0);
    expect(s.d(0.146, 0.052, 0)).toBeGreaterThan(0);
    const plis = scene(pigeonPlis.formes());
    const bord = (sc: ReturnType<typeof scene>, x: number, y: number) => {
      let z = 0.08;
      while (z > 0 && sc.d(x, y, z) > 0) z -= 0.0002;
      return z;
    };
    for (const [x, y] of [[0.0, 0.01], [-0.03, 0.01], [-0.05, 0.005]]) expect(bord(plis, x, y) - bord(s, x, y)).toBeGreaterThan(0.003);
    // Queue fermée : environ 11 cm de rectrices.
    expect(plis.d(-0.18, 0.004, 0)).toBeLessThan(0);
    expect(plis.d(-0.19, 0.004, 0)).toBeGreaterThan(0);
  });
  it('tilapia : chaîne de la queue dans le corps, corps haut et comprimé, lèvres en avant', () => {
    const s = scene(tilapia.formes());
    for (const x of [0.04, 0.02, -0.02, -0.055, -0.085, -0.1]) expect(s.d(x, 0.003, 0)).toBeLessThan(0);
    expect(osDe(0.1)).toBe('tete');
    expect(osDe(-0.09)).toBe('q4');
    let y = 0.1;
    while (s.d(0.02, y, 0) > 0) y -= 0.0005;
    expect(y).toBeGreaterThan(0.058);
    expect(y).toBeLessThan(0.07);
    let z = 0.05;
    while (s.d(0.02, 0.008, z) > 0) z -= 0.0005;
    expect(z).toBeLessThan(0.026);
    // Lèvres au bout du museau, bouche ouverte entre elles.
    expect(s.d(0.152, -0.0094, 0)).toBeLessThan(0);
    expect(s.d(0.151, -0.0126, 0)).toBeGreaterThan(0);
  });
  it('poule : os dans le corps, doigts posés au sol, crête vers 41 cm', () => {
    const s = scene(poule.formes());
    for (const [nom, p] of Object.entries(OS_POULE)) expect(s.d(p[0], p[1], p[2]), nom).toBeLessThan(0);
    // Jarret et tarse dans la peau ; bout du doigt du milieu posé (dans la forme, rien dessous).
    expect(s.d(-0.003, 0.112, 0.046)).toBeLessThan(0);
    expect(s.d(0.004, 0.06, 0.046)).toBeLessThan(0);
    expect(s.d(0.05, 0.003, 0.048)).toBeLessThan(0);
    expect(s.d(0.05, -0.002, 0.048)).toBeGreaterThan(0);
    const crete = dessus(s, 0.145, 0);
    expect(crete).toBeGreaterThan(0.4);
    expect(crete).toBeLessThan(0.43);
  });
  it('épervier : perché, serres enroulées autour de la branche sans la traverser', () => {
    const s = scene(epervier.formes());
    for (const [nom, p] of Object.entries(OS_EPERVIER)) expect(s.d(p[0], p[1], p[2]), nom).toBeLessThan(0);
    const [bx, by, r] = BRANCHE;
    // Le centre de la branche reste libre ; un doigt passe devant elle, le pouce derrière.
    expect(s.d(bx, by, 0.017)).toBeGreaterThan(0);
    expect(s.d(bx + r + 0.0024, by, 0.017)).toBeLessThan(0);
    expect(s.d(bx - (r + 0.0024) * 0.9, by + (r + 0.0024) * 0.42, 0.017 - 0.002)).toBeLessThan(0);
    // Tête vers 24 cm au-dessus de la branche, queue qui pend sous elle.
    const tete = dessus(s, 0.026, 0);
    expect(tete).toBeGreaterThan(0.23);
    expect(tete).toBeLessThan(0.25);
    expect(s.d(-0.044, -0.07, 0)).toBeLessThan(0);
  });
  it.each([
    ['vache', vache, V, 1.3],
    ['lion', lion, L, 1.0],
  ] as const)('%s : os dans le corps, pieds au sol, bouche fendue devant la commissure', (nom, def, m, garrot) => {
    const s = scene(def.formes());
    for (const j of ['corps', 'cou', 'tete', 'machoire'] as const) expect(s.d(...(m.JOINTS[j] as [number, number, number])), j).toBeLessThan(0);
    expect(dessus(s, 0.38, 0, 2)).toBeGreaterThan(garrot - 0.25);
    // Lèvres séparées à l'avant : vide sur la ligne de la bouche, chair au-dessus et en dessous.
    const u = m.BOUCHE.u0 + 0.05;
    const v = m.BOUCHE.v(u);
    const p = (dv: number, z = 0.02) => s.d(...(m.T(u, v + dv, z) as [number, number, number]));
    expect(p(0), 'fente').toBeGreaterThan(0);
    expect(p(0.045), 'lèvre du haut').toBeLessThan(0);
  });
  it('trajets digestifs : chaque organe suit le précédent, sans saut', () => {
    const l = Object.entries(TRAJETS as unknown as Record<string, { trajet: { p: number[]; organe: string }[] }>);
    for (const [nom, { trajet }] of l) {
      const total = trajet.slice(1).reduce((t, x, i) => t + Math.hypot(...x.p.map((q: number, k: number) => q - trajet[i].p[k])), 0);
      trajet.slice(1).forEach((x, i) => expect(Math.hypot(...x.p.map((q: number, k: number) => q - trajet[i].p[k])), `${nom} ${x.organe}`).toBeLessThan(total * 0.2));
    }
  });
  it('souris : os dans le corps, ventre et pieds au ras du sol, longue queue', () => {
    const s = scene(souris.formes());
    for (const [nom, p] of Object.entries(OS_SOURIS)) expect(s.d(p[0], p[1], p[2]), nom).toBeLessThan(0);
    expect(s.d(0.0, 0.0015, 0)).toBeLessThan(0);
    expect(s.d(-0.009, 0.0014, 0.0127)).toBeLessThan(0);
    expect(s.d(-0.115, 0.0017, -0.0021)).toBeLessThan(0);
    const dos = dessus(s, -0.008, 0, 0.1);
    expect(dos).toBeGreaterThan(0.032);
    expect(dos).toBeLessThan(0.038);
  });
  it('vipère : tête large et plate sur un cou étroit, ventre plat, chaîne d’os sur toute la longueur', () => {
    const s = scene(vipere.formes());
    const largeur = (x: number) => {
      let z = 0.06;
      while (s.d(x, 0.009, z) > 0 && z > 0) z -= 0.0002;
      return z;
    };
    expect(largeur(-0.035)).toBeGreaterThan(largeur(-0.075) * 1.4);
    expect(largeur(-0.45)).toBeGreaterThan(largeur(-0.035));
    expect(dessus(s, -0.035, 0, 0.1)).toBeLessThan(0.025);
    // Ventre posé à plat, rien sous le sol.
    expect(s.d(-0.5, 0.003, 0)).toBeLessThan(0);
    expect(s.d(-0.5, -0.0005, 0)).toBeGreaterThan(0);
    expect(rayon(-0.45)).toBeCloseTo(0.036, 3);
    expect(rayon(-0.999)).toBeLessThan(0.004);
    const dernier = CHAINE.x0 - (CHAINE.n - 1) * CHAINE.pas;
    expect(dernier).toBeGreaterThan(-LONGUEUR);
    expect(dernier).toBeLessThan(-LONGUEUR + 0.03);
  });
  it('margouillat : squelette de radiographie dans la peau, pattes posées, très longue queue', () => {
    const s = scene(lezard.formes());
    for (const p of Object.values(OS_LEZARD)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    for (const p of pointsSquelette(SQUELETTE_MARGOUILLAT as Squelette)) expect(s.d(...p)).toBeLessThan(0);
    // Mains et pieds au sol, ventre au-dessus ; museau vers 17 cm, queue jusqu'à −37 cm.
    expect(s.d(0.099, 0.002, 0.059)).toBeLessThan(0);
    expect(s.d(-0.057, 0.002, -0.073)).toBeLessThan(0);
    expect(s.d(0.02, 0.012, 0)).toBeGreaterThan(0);
    expect(s.d(0.17, 0.032, 0)).toBeLessThan(0);
    expect(s.d(0.18, 0.032, 0)).toBeGreaterThan(0);
    expect(s.d(-0.37, 0.007, -0.016)).toBeLessThan(0);
  });
  it('grenouille : assise, squelette dans la peau, orteils palmés au sol, yeux sur le dessus', () => {
    const s = scene(grenouille.formes());
    for (const p of Object.values(OS_GRENOUILLE)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    for (const p of pointsSquelette(SQUELETTE_GRENOUILLE as Squelette)) expect(s.d(...p)).toBeLessThan(0);
    // Pied à plat et palmure entre deux orteils, rien sous le sol.
    expect(s.d(-0.002, 0.0012, 0.047)).toBeLessThan(0);
    expect(s.d(0.0057, 0.0009, 0.0489)).toBeLessThan(0);
    expect(s.d(0.0057, -0.0005, 0.0489)).toBeGreaterThan(0);
    // Bosses des yeux aussi hautes que le milieu du crâne, museau plat qui descend devant.
    const oeil = dessus(s, 0.0222, 0.0098, 0.06);
    expect(oeil).toBeGreaterThan(dessus(s, 0.0222, 0, 0.06) - 0.0006);
    expect(dessus(s, 0.035, 0, 0.06)).toBeLessThan(oeil - 0.003);
  });
  it('cloporte : plaques en tuiles, pattes au sol, os dans le corps', () => {
    const s = scene(cloporte.formes());
    for (const p of Object.values(OS_CLOPORTE)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    expect(ANNEAUX).toHaveLength(14);
    expect(anneau(ANNEAUX[4] + 0.0001)[0]).toBe(3);
    // Le bord arrière d'un anneau est plus haut que l'avant de l'anneau suivant (marche).
    const haut = (x: number) => {
      let y = 0.004;
      while (s.d(x, y, 0) > 0) y -= 0.00001;
      return y;
    };
    expect(haut(ANNEAUX[4] + 0.00015) - haut(ANNEAUX[4] - 0.00004)).toBeGreaterThan(0.00004);
    expect(haut(0)).toBeGreaterThan(0.0024);
    expect(haut(0)).toBeLessThan(0.0032);
    // Un bout de patte touche le sol hors du bord, rien ne passe dessous.
    let pose = false;
    for (let z = 0.0034; z < 0.0048; z += 0.00002) if (s.d(-0.00021, 0.00004, z) < 0) pose = true;
    expect(pose).toBe(true);
    for (let x = -0.007; x < 0.011; x += 0.0005) for (let z = -0.005; z <= 0.005; z += 0.0005) expect(s.d(x, -0.00005, z)).toBeGreaterThan(0);
  });
  it('criquet : os dans le corps, élytres en toit sur le dos, six pattes posées', () => {
    const s = scene(criquet.formes());
    for (const p of Object.values(OS_CRIQUET)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    // Les deux élytres se rejoignent sur la ligne du dos et dépassent le bout de l'abdomen.
    expect(dessus(s, -0.01, 0, 0.03)).toBeGreaterThan(0.013);
    expect(s.d(-0.032, 0.011, 0.0026)).toBeLessThan(0);
    // Tarses posés au sol (pattes avant, intermédiaires, sauteuses), rien dessous.
    for (const sg of [1, -1]) {
      expect(s.d(0.0246, 0.0003, 0.0078 * sg)).toBeLessThan(0);
      expect(s.d(0.0014, 0.0003, 0.0108 * sg)).toBeLessThan(0);
      expect(s.d(SAUTEUSE.tarse[0], 0.0003, SAUTEUSE.tarse[2] * sg)).toBeLessThan(0);
    }
    for (let x = -0.035; x < 0.046; x += 0.001) for (let z = -0.012; z <= 0.012; z += 0.001) expect(s.d(x, -0.0002, z)).toBeGreaterThan(0);
  });
  it('araignée : deux parties reliées, huit yeux, huit pattes aux genoux hauts et tarses posés', () => {
    const s = scene(araignee.formes());
    for (const p of Object.values(OS_ARAIGNEE)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    // Pédicelle étroit entre céphalothorax et abdomen.
    let z = 0.004;
    while (s.d(-0.0016, 0.0058, z) > 0 && z > 0) z -= 0.0001;
    expect(z).toBeLessThan(0.0015);
    for (const [c, r] of YEUX as [number[], number][]) for (const sg of [1, -1]) expect(s.d(c[0], c[1], c[2] * sg)).toBeLessThan(-r * 0.5);
    for (const p of PATTES)
      for (const sg of [1, -1]) {
        const a = articulations(p, sg);
        expect(a[2][1]).toBeGreaterThan(0.011);
        expect(s.d(a[2][0], a[2][1], a[2][2])).toBeLessThan(0);
        expect(s.d(a[5][0], 0.0002, a[5][2])).toBeLessThan(0);
        expect(s.d(a[5][0], -0.0002, a[5][2])).toBeGreaterThan(0);
      }
  });
  it('escargot : os dans la chair, coquille conique pointée vers l’arrière, ouverture contre le pied', () => {
    const s = scene(escargot.formes());
    for (const p of Object.values(OS_ESCARGOT)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    // La pointe est derrière et bien plus haut que l'ouverture ; l'ouverture touche presque le pied.
    expect(APEX[0]).toBeLessThan(OUVERTURE[0] - 0.05);
    expect(APEX[1]).toBeGreaterThan(OUVERTURE[1] + 0.03);
    expect(OUVERTURE[1]).toBeLessThan(0.03);
    expect(estCoquille(APEX[0], APEX[1], APEX[2])).toBe(true);
    expect(estCoquille(0.055, 0.01, 0)).toBe(false);
    // Sole molle écrasée contre le sol : elle ne s'y enfonce pas de plus de 1,5 mm.
    expect(s.d(0.03, 0.002, 0)).toBeLessThan(0);
    for (let x = -0.07; x < 0.08; x += 0.005) expect(s.d(x, -0.0015, 0)).toBeGreaterThan(0);
  });
  it('ver de terre : anneaux sur tout le corps, clitellum renflé, chaîne d’os d’un bout à l’autre', () => {
    const s = scene(ver.formes());
    for (let i = 0; i < CHAINE_VER.n; i++) expect(s.d(CHAINE_VER.x0 - i * CHAINE_VER.pas, Y_VER, 0)).toBeLessThan(0);
    expect(rayonVer(0.265)).toBeGreaterThan(rayonVer(0.5) * 1.1);
    expect(rayonVer(0)).toBe(0);
    expect(rayonVer(1)).toBe(0);
    let sillons = 0;
    for (let u = 0.002; u < 0.998; u += 0.0005) if (rayonVer(u) < rayonVer(u - 0.0005) && rayonVer(u) <= rayonVer(u + 0.0005)) sillons++;
    expect(sillons).toBeGreaterThan(80);
    expect(s.d(X0_VER + 0.002, Y_VER, 0)).toBeGreaterThan(0);
    expect(s.d(X0_VER - LONG_VER - 0.002, Y_VER, 0)).toBeGreaterThan(0);
  });
  it('têtard : sans pattes, queue bordée de nageoires minces', () => {
    const s = scene(tetard.formes());
    expect(s.d(0.0045, 0, 0)).toBeLessThan(0);
    expect(s.d(-0.0185, 0.0055, 0)).toBeLessThan(0);
    expect(s.d(-0.0185, 0.0055, 0.001)).toBeGreaterThan(0);
    // Corps symétrique, sans membre : rien au-delà de 1 cm sur les côtés.
    for (let x = -0.03; x < 0.016; x += 0.001) expect(s.d(x, 0, 0.0105)).toBeGreaterThan(0);
  });
  it('tisserin : squelette dans le plumage, doigts posés, gros bec en avant', () => {
    const s = scene(tisserin.formes());
    for (const p of Object.values(OS_TISSERIN)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    for (const p of pointsSquelette(SQUELETTE_TISSERIN as unknown as Squelette)) expect(s.d(...p)).toBeLessThan(0.0005);
    expect(s.d(0.068, 0.0838, 0)).toBeLessThan(0);
    for (let x = -0.03; x < 0.04; x += 0.002) for (const z of [-0.01, 0.01]) expect(s.d(x, -0.001, z)).toBeGreaterThan(0);
  });
  it('roussette : squelette dans la peau, ailes portées par les doigts, envergure vers 74 cm', () => {
    const s = scene(roussette.formes());
    for (const p of Object.values(OS_ROUSSETTE)) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0);
    for (const p of pointsSquelette(SQUELETTE_ROUSSETTE as unknown as Squelette)) expect(s.d(...p)).toBeLessThan(0.0005);
    for (const sg of [1, -1]) {
      const a = doigts(sg);
      for (const d of [a.D2, a.D3, a.D4, a.D5]) for (const p of d) expect(s.d(p[0], p[1], p[2])).toBeLessThan(0.0002);
      // Le troisième doigt fait le bout de l'aile.
      expect(Math.abs(a.D3[3][2])).toBeCloseTo(0.37, 6);
    }
  });
  it.each([
    ['moustique', moustique, OS_MOUSTIQUE],
    ['larve', larve, OS_LARVE],
    ['nymphe', nymphe, OS_NYMPHE],
  ])('%s d’anophèle : os dans le corps', (_, def, os) => {
    const s = scene(def.formes());
    for (const j of Object.values(os) as number[][]) expect(s.d(j[0], j[1], j[2])).toBeLessThan(0);
  });
  it.each([
    ['femme', femme, 1.66],
    ['homme', homme, 1.75],
    ['enfant', enfant, 1.25],
  ])('%s : articulations dans le corps, pieds au sol, taille attendue', (_, def, H) => {
    const s = scene(def.formes());
    for (const n of ['bassin', 'torse', 'cou', 'tete', 'avbG', 'avbD', 'jambeG', 'jambeD']) {
      const j = (def.articulations as Record<string, number[]>)[n];
      expect(s.d(j[0], j[1], j[2])).toBeLessThan(0);
    }
    const t = dessus(s, def.articulations.tete[0], 0, 2);
    expect(Math.abs(t - H)).toBeLessThan(0.12);
  });
  it('cheval : les articulations des membres sont dans la peau', () => {
    const s = scene(cheval.formes());
    for (const j of [AV.coude, AV.carpe, AV.boulet, AR.grasset, AR.jarret, AR.boulet]) expect(s.d(j[0], j[1], 0.17)).toBeLessThan(0);
    // Sabots posés au sol, garrot vers 1,5 m.
    expect(s.d(0.6, 0.004, 0.17)).toBeLessThan(0);
    expect(s.d(0.6, -0.01, 0.17)).toBeGreaterThan(0);
    let y = 2;
    while (s.d(0.42, y, 0) > 0) y -= 0.002;
    expect(y).toBeGreaterThan(1.46);
    expect(y).toBeLessThan(1.58);
  });
});

describe('fichiers des animaux sculptés', () => {
  it.each([
    ['vache', vache],
    ['lion', lion],
  ])('%s : en-tête, os du squelette et taille raisonnable', (nom, def) => {
    const h = entete(nom);
    expect(h.os).toEqual(def.os);
    expect(h.ni / 3).toBeLessThanOrEqual(def.triangles);
    expect(readFileSync(`public/modeles/animaux/${nom}.bin`).length).toBeLessThan(560 * 1024);
  });
  it.each([
    ['cheval', cheval],
    ['mouton', mouton],
  ])('%s : en-tête, os du squelette et taille raisonnable', (nom, def) => {
    const h = entete(nom);
    expect(h.os).toEqual(def.os);
    expect(h.n).toBeGreaterThan(5000);
    expect(h.ni / 3).toBeLessThanOrEqual(def.triangles);
    expect(h.min[1]).toBeGreaterThanOrEqual(-0.001);
    const taille = readFileSync(`public/modeles/animaux/${nom}.bin`).length;
    expect(taille).toBeLessThan(450 * 1024);
  });
  it.each([
    ['pigeon', pigeon],
    ['pigeon-plis', pigeonPlis],
    ['pigeon-aile', pigeonAile],
    ['tilapia', tilapia],
    ['poule', poule],
    ['epervier', epervier],
    ['souris', souris],
    ['vipere', vipere],
    ['lezard', lezard],
    ['grenouille', grenouille],
    ['cloporte', cloporte],
    ['criquet', criquet],
    ['araignee', araignee],
    ['escargot', escargot],
    ['ver', ver],
    ['tisserin', tisserin],
    ['roussette', roussette],
    ['tetard', tetard],
  ])('%s : en-tête, os du squelette et taille raisonnable', (nom, def) => {
    const h = entete(nom);
    expect(h.os).toEqual(def.os);
    expect(h.n).toBeGreaterThan(3000);
    expect(h.ni / 3).toBeLessThanOrEqual(def.triangles);
    expect(readFileSync(`public/modeles/animaux/${nom}.bin`).length).toBeLessThan(300 * 1024);
  });
  it.each([
    ['coq', coq, 400],
    ['taureau', taureau, 560],
    ['veau', veau, 400],
    ['foetus-veau', foetusVeau, 400],
    ['poussin', poussin, 400],
    ['poussin-replie', poussinReplie, 400],
    ['embryon-poulet', embryonPoulet, 400],
    ['embryon', embryon, 400],
    ['souimanga', souimanga, 300],
    ['criquet-femelle', criquetFemelle, 400],
    ['criquet-ponte', criquetPonte, 400],
    ['criquet-larve1', criquetLarve1, 400],
    ['criquet-larve5', criquetLarve5, 400],
    ['moustique', moustique, 300],
    ['larve', larve, 300],
    ['nymphe', nymphe, 300],
    ['femme', femme, 300],
    ['homme', homme, 300],
    ['enfant', enfant, 300],
    ['femme-loin', femmeLoin, 60],
    ['homme-loin', hommeLoin, 60],
    ['enfant-loin', enfantLoin, 60],
  ])('%s : os du modèle, assez léger pour un téléphone', (nom, def, ko) => {
    const h = entete(nom);
    expect(h.os).toEqual(def.os);
    expect(h.ni / 3).toBeLessThanOrEqual(def.triangles);
    expect(readFileSync(`public/modeles/animaux/${nom}.bin`).length).toBeLessThan(ko * 1024);
  });
  it.each(Object.entries(LEGERS))('%s-leger : mêmes os, bien plus léger que l’original', (nom, triangles) => {
    const h = entete(`${nom}-leger`);
    const complet = entete(nom);
    expect(h.os).toEqual(complet.os);
    expect(h.ni / 3).toBeLessThanOrEqual(triangles);
    expect(h.ni).toBeLessThan(complet.ni * 0.35);
    // Même encombrement à 3 % près : la silhouette est gardée.
    for (let q = 0; q < 3; q++) {
      const l = complet.max[q] - complet.min[q];
      expect(Math.abs(h.max[q] - complet.max[q])).toBeLessThan(l * 0.03);
      expect(Math.abs(h.min[q] - complet.min[q])).toBeLessThan(l * 0.03);
    }
  });
});
