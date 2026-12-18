// Ailes repliées et queue fermée du pigeon biset posé (voir pigeon.js) : couvertures en rangs
// (petites et moyennes, grandes), tertiaires et secondaires, rémiges primaires qui croisent sur
// la queue, rectrices serrées. Chaque rang déborde un peu du précédent : on voit l'étagement des
// plumes. Deux barres noires (pointe des grandes couvertures et des secondaires), bout de queue
// noir. Visible seulement quand l'oiseau est posé ou marche ; en vol, les plumes séparées prennent
// le relais.
import { cone, ellipsoide, groupe, plan } from './sdf.js';
import { lisse } from '../bruit.js';
import { COTES, formes as corps, tronc } from './pigeon.js';

/** Axe normal (vers l'extérieur) d'une plaque d'aile inclinée de `a` vers le dos. */
const normale = (s, a) => [0, Math.sin(a), Math.cos(a) * s];

/**
 * Couche de plumes qui épouse le flanc : le tronc gonflé de `t`, coupé par la région (vue de
 * côté : ellipse de centre c et de demi-axes r) ; chaque couche déborde un peu de la précédente.
 */
function couche(s, t, c, r, rot, meta) {
  const region = ellipsoide([c[0], c[1], 0.046 * s], [r[0], r[1], 0.036], { rot: [0, 0, rot], op: '&', k: 0.0016 });
  return groupe([groupe(tronc(), { decalage: t }), region], { os: 'corps', k: 0.0006, ...meta });
}

function aile(s) {
  return [
    // Secondaires et tertiaires (seconde barre noire), sous les couvertures.
    couche(s, 0.0034, [-0.031, 0.011], [0.053, 0.0235], -0.06, { matiere: 'remige' }),
    // Grandes couvertures (première barre à leur pointe).
    couche(s, 0.0048, [-0.0015, 0.0135], [0.046, 0.0235], -0.05, { matiere: 'couverture' }),
    // Petites et moyennes couvertures, épaule.
    couche(s, 0.006, [0.017, 0.018], [0.032, 0.0205], -0.03, { matiere: 'couverture' }),
    // Rémiges primaires : lames étagées qui sortent sous les tertiaires et croisent sur la queue.
    ...[0, 1, 2, 3].map((i) =>
      cone(
        [-0.05 - i * 0.004, 0.0075 + i * 0.0005, 0.0262 * s],
        [-0.154 + i * 0.0085, 0.0102 + i * 0.0005, (0.0072 + i * 0.0015) * s],
        0.0105 - i * 0.0008,
        0.0052 - i * 0.0004,
        { os: 'corps', aplat: [normale(s, 0.95 + i * 0.05), 0.3], matiere: 'primaire', k: i ? 0.001 : 0.0015 },
      ),
    ),
  ];
}

function formes() {
  const q = (e) => ({ os: 'queue', matiere: 'rectrice', ...e });
  return [
    // Queue fermée : rectrices serrées, sus-caudales sur la base.
    cone([-0.072, 0.0068, 0], [-0.171, 0.0035, 0], 0.0125, 0.0195, q({ aplat: [[0, 1, 0], 0.16], k: 0.003 })),
    ellipsoide([-0.092, 0.0094, 0], [0.03, 0.0052, 0.0158], q({ matiere: 'couverture', k: 0.004 })),
    plan([-0.187, 0, 0], [-1, 0, 0], { op: '&', k: 0.004 }),
    COTES.map(([s]) => aile(s)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const COUVERTURE = hex('#a3aab4');
const REMIGE = hex('#99a0aa');
const PRIMAIRE = hex('#565c65');
const POINTE = hex('#2d3036');
const BARRE = hex('#1d1f24');
const RECTRICE = hex('#7c838d');
const BORD = hex('#5e646c');

function couleur([x, y, z], mat) {
  let c = COUVERTURE;
  c = mix(c, REMIGE, (mat.remige ?? 0) * 0.9);
  // Deux barres noires en travers de l'aile repliée (pointes des grandes couvertures, puis des
  // secondaires) ; bord frangé par les pointes de plumes.
  const u = x - 0.3 * (y - 0.01) + 0.0012 * Math.sin(y * 1400 + z * 300);
  const barre = (a, b) => lisse(a - 0.002, a, u) * (1 - lisse(b, b + 0.002, u));
  const aile = (1 - (mat.primaire ?? 0)) * (1 - (mat.rectrice ?? 0)) * lisse(0.012, 0.018, Math.abs(z));
  c = mix(c, BARRE, Math.max(barre(-0.046, -0.037), barre(-0.07, -0.059)) * 0.95 * aile);
  if (mat.primaire) c = mix(c, mix(PRIMAIRE, POINTE, lisse(-0.095, -0.145, x)), mat.primaire);
  if (mat.rectrice) {
    // Rectrices grises, large bande noire avant le bout, liseré plus clair au bout.
    let r = mix(RECTRICE, BARRE, lisse(-0.152, -0.157, x) * (1 - lisse(-0.178, -0.182, x)));
    r = mix(r, BORD, lisse(-0.181, -0.186, x));
    c = mix(c, r, mat.rectrice);
  }
  const g = 0.03 * Math.sin(x * 1100 + z * 400) * Math.sin(y * 900);
  return c.map((v) => v * (1 + g));
}

const PLIS = {
  nom: 'pigeon-plis',
  pas: 0.6,
  triangles: 16000,
  erreur: 0.0006,
  os: ['corps', 'queue'],
  matieres: ['couverture', 'remige', 'primaire', 'rectrice'],
  occlusion: { pas: 0.003, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.003 },
  formes,
  occulteurs: corps,
  enfoui: 0.0005,
  couleur,
};
export default PLIS;
