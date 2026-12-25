// Fiches des chapitres du lycée : la page a un cours, des exemples, des exercices corrigés et un quiz.
// Les simulations viendront plus tard (décision du porteur du projet, 25 décembre 2026).
// `extra` : fiches écrites avant cette décision, gardées telles quelles.
export const fichesRedigees = (codes, extra = {}) => ({
  ...extra,
  ...Object.fromEntries(codes.map((code) => [code, { statut: 'interactive_draft', contenu: true, ...extra[code] }])),
});
