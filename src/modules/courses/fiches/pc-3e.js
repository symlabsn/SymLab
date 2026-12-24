// Fiches des chapitres de physique-chimie 3e (programme « pc-3e » du référentiel).
// 10 décembre 2026 : seul P6 « Résistance électrique » a une page V2 (src/contenus/pc-3e),
// reliée à l'expérience de référence du laboratoire virtuel (loi d'Ohm). Brouillon non relu.
// Les autres chapitres restent « not_started » : leur ancien cours reste lisible.
const ancien = (chapitre) => ({ cours: 'pc-3e', chapitre });

const FICHES = {
  P6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('phys-3e-06'), simulations: ['resistance-ohm-3e'] },
  P1: { statut: 'interactive_draft', contenu: true },
  P2: { statut: 'interactive_draft', contenu: true },
  P3: { statut: 'interactive_draft', contenu: true },
  P4: { statut: 'interactive_draft', contenu: true },
  P5: { statut: 'interactive_draft', contenu: true },
  P7: { statut: 'interactive_draft', contenu: true },
  C1: { statut: 'interactive_draft', contenu: true },
  C2: { statut: 'interactive_draft', contenu: true },
  C3: { statut: 'interactive_draft', contenu: true },
  C4: { statut: 'interactive_draft', contenu: true },
};

export default FICHES;
