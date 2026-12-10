// Géométrie de profil d'un modèle articulé (cm) : points des membres, du corps et de la tête.
// Repère : x vers l'avant de l'animal, y vers le haut, sol en y = 0.
import { animal } from '@/lab-engine/models/membres/modele';

const rad = (d) => (d * Math.PI) / 180;
function chaine(o, longueurs, angles) {
  const pts = [o];
  let [x, y] = o;
  longueurs.forEach((L, i) => {
    x += L * Math.sin(rad(angles[i]));
    y -= L * Math.cos(rad(angles[i]));
    pts.push([x, y]);
  });
  return pts;
}
const bas = (pts) => Math.min(...pts.map((p) => p[1]));

/** Profil de l'animal : membres (points), patte levée, corps, tête, taille. */
export function profil(id, patteLevee = false) {
  const a = animal(id);
  const P = a.posture;
  const levee = [P.posterieur[0] + 20, P.posterieur[1] - 35, P.posterieur[2]];
  let post = chaine([0, 0], a.posterieur, P.posterieur);
  const hanche = [0, -bas(post)];
  post = chaine(hanche, a.posterieur, P.posterieur);
  let ant;
  let epaule;
  if (a.bipede) {
    epaule = [hanche[0], hanche[1] + a.corps.longueur];
    ant = chaine(epaule, a.anterieur, P.anterieur);
  } else {
    const xe = a.corps.longueur * 0.8;
    ant = chaine([xe, 0], a.anterieur, P.anterieur);
    epaule = [xe, -bas(ant)];
    ant = chaine(epaule, a.anterieur, P.anterieur);
  }
  const postLevee = chaine(hanche, a.posterieur, patteLevee ? levee : P.posterieur);
  const r = a.corps.epaisseur / 2;
  const tete = a.bipede ? [epaule[0], epaule[1] + r * 1.1] : [epaule[0] + r * 1.5, epaule[1] + r * 1.1];
  const xs = [...ant, ...post, tete].map((p) => p[0]);
  const ys = [...ant, ...post, tete].map((p) => p[1]);
  return { a, ant, post, postLevee, hanche, epaule, tete, r, xmin: Math.min(...xs) - r, xmax: Math.max(...xs) + r, ymax: Math.max(...ys) + r };
}
