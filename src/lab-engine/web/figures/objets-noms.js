// Objet réel qui a la même forme que la figure de la planche, et ce que représente 1 cm.
export const OBJETS = {
  parallelogramme: { nom: 'Balançoire de la cour', court: 'Balançoire', echelle: 0.25, unite: '25 cm', phrase: 'Les deux cordes ont la même longueur : le banc reste parallèle à la poutre pendant tout le mouvement.' },
  libre: { nom: 'Balançoire de la cour', court: 'Balançoire', echelle: 0.25, unite: '25 cm', phrase: 'Pour que le banc reste horizontal, il faut un parallélogramme.' },
  trapeze: { nom: 'Digue de la rizière', court: 'Digue', echelle: 0.4, unite: '40 cm', phrase: 'La coupe de la digue est un trapèze : la crête et la base sont parallèles.' },
  rectangle: { nom: 'Enclos à moutons', court: 'Enclos', echelle: 0.6, unite: '60 cm', phrase: 'Le maçon tend deux cordes en diagonale : si elles ont la même longueur, l’enclos est bien rectangulaire.' },
  losange: { nom: 'Cric de voiture', court: 'Cric', echelle: 0.06, unite: '6 cm', phrase: 'Quatre barres égales : quand la vis rapproche deux sommets, les deux autres s’écartent et la voiture monte.' },
  carre: { nom: 'Carrelage de la terrasse', court: 'Carrelage', echelle: 0.07, unite: '7 cm', phrase: 'Des carreaux carrés tous identiques recouvrent la terrasse sans trou ni recouvrement.' },
  triangle: { nom: 'Charpente du toit', court: 'Charpente', echelle: 0.4, unite: '40 cm', phrase: 'Un triangle ne se déforme pas quand ses trois côtés sont fixés : c’est pour cela que les charpentes en sont faites.' },
  symetrie: { nom: 'Tissu wax imprimé', court: 'Tissu', echelle: 0.05, unite: '5 cm', phrase: 'Le motif et son image par demi-tour se répètent : tourne la tête en bas, le tissu est le même.' },
};
