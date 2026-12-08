// La cellule et la division cellulaire (SVT 6e, L7).

export const TYPES_CELLULE = {
  animale: 'Cellule animale (joue)',
  vegetale: 'Cellule végétale (feuille)',
};

/** Éléments observables au microscope, avec leur rôle (niveau 6e). */
export const ORGANITES = [
  { id: 'membrane', nom: 'Membrane cytoplasmique', role: 'Fine enveloppe qui limite la cellule et laisse passer certaines substances.', dans: ['animale', 'vegetale'] },
  { id: 'cytoplasme', nom: 'Cytoplasme', role: 'Liquide gélatineux où se déroulent les activités de la cellule.', dans: ['animale', 'vegetale'] },
  { id: 'noyau', nom: 'Noyau', role: 'Commande la vie de la cellule ; il se divise lors de la division cellulaire.', dans: ['animale', 'vegetale'] },
  { id: 'paroi', nom: 'Paroi cellulosique', role: 'Enveloppe rigide qui donne sa forme à la cellule végétale.', dans: ['vegetale'] },
  { id: 'vacuole', nom: 'Vacuole', role: 'Grande poche remplie d’eau et de substances dissoutes.', dans: ['vegetale'] },
  { id: 'chloroplaste', nom: 'Chloroplastes', role: 'Grains verts qui contiennent la chlorophylle : ils fabriquent la matière organique à la lumière.', dans: ['vegetale'] },
];

export const organitesDe = (type) => ORGANITES.filter((o) => o.dans.includes(type));

/** Ce qui distingue la cellule végétale de la cellule animale. */
export const differences = () => ORGANITES.filter((o) => o.dans.length === 1).map((o) => o.id);

/** Étapes de la division d'une cellule, selon l'avancement p ∈ [0 ; 1]. */
export const ETAPES_DIVISION = [
  { des: 0, nom: 'Cellule mère', texte: 'Une cellule avec un seul noyau.' },
  { des: 0.25, nom: 'Le noyau se divise', texte: 'Le noyau s’allonge puis se sépare en deux noyaux identiques.' },
  { des: 0.55, nom: 'La cellule se partage', texte: 'Le cytoplasme s’étrangle (ou une nouvelle paroi se forme chez la plante).' },
  { des: 0.9, nom: 'Deux cellules filles', texte: 'Deux cellules identiques à la cellule mère, plus petites, qui vont grandir.' },
];

export function etapeDivision(p) {
  const x = Math.min(1, Math.max(0, Number(p) || 0));
  let e = ETAPES_DIVISION[0];
  for (const s of ETAPES_DIVISION) if (x >= s.des) e = s;
  return { ...e, index: ETAPES_DIVISION.indexOf(e), noyaux: x >= 0.25 + 0.15 ? 2 : 1 };
}

/** Nombre de cellules après n divisions successives d'une cellule : 2ⁿ. */
export const cellulesApres = (n) => 2 ** Math.max(0, Math.floor(n));

/** Nombre de divisions nécessaires pour atteindre au moins `cible` cellules. */
export const divisionsPour = (cible) => Math.max(0, Math.ceil(Math.log2(Math.max(1, cible))));
