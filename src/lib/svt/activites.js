// Calculs des activités de SVT sans matériel (tri, mise en ordre, clé de détermination).
// Fonctions pures, testées dans tests/unit/svt-activites.test.js.

/** Mélange déterministe (même graine, même ordre) : l'élève ne voit jamais l'ordre attendu. */
export function melanger(liste, graine = 1) {
  const r = [...liste];
  let x = (graine * 9301 + 49297) % 233280;
  for (let i = r.length - 1; i > 0; i -= 1) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  if (r.length > 1 && r.every((v, i) => v === liste[i])) r.push(r.shift());
  return r;
}

/** Tri : { justes, total, faux: [id] } ; un élément non placé compte faux. */
export function verifierTri(elements, placement) {
  const faux = elements.filter((e) => placement[e.id] !== e.categorie).map((e) => e.id);
  return { justes: elements.length - faux.length, total: elements.length, faux };
}

/** Mise en ordre : positions justes (indices) et réussite complète. */
export function verifierOrdre(ordre, attendu) {
  const justes = ordre.map((v, i) => v === attendu[i]);
  return { justes, reussi: justes.every(Boolean), nombre: justes.filter(Boolean).length };
}

/** Déplace l'élément d'indice i d'un cran (sens −1 ou +1) ; renvoie une nouvelle liste. */
export function deplacer(liste, i, sens) {
  const j = i + sens;
  if (j < 0 || j >= liste.length) return liste;
  const r = [...liste];
  [r[i], r[j]] = [r[j], r[i]];
  return r;
}

/**
 * Clé de détermination : un nœud est { question, oui, non } ou { groupe }.
 * `parcourir(cle, reponses)` suit les réponses (true = oui) et renvoie le chemin parcouru
 * et le nœud atteint.
 */
export function parcourir(cle, reponses) {
  let n = cle;
  const chemin = [];
  for (const r of reponses) {
    if (!n || n.groupe) break;
    chemin.push({ question: n.question, reponse: r });
    n = r ? n.oui : n.non;
  }
  return { chemin, noeud: n };
}

/** Groupes atteignables par une clé (pour vérifier qu'elle est complète). */
export function groupesDe(cle) {
  if (!cle) return [];
  if (cle.groupe) return [cle.groupe];
  return [...groupesDe(cle.oui), ...groupesDe(cle.non)];
}
