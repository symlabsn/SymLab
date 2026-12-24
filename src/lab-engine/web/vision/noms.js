// Matériel de l'atelier « Voir net » : nom affiché et sélection.
export const NOMS = {
  'oeil-boeuf': 'Œil de bœuf',
  'trousse-dissection': 'Ciseaux et pinces',
  'loupe-journal': 'Cristallin posé sur un journal',
  'oeil-coupe': 'Œil agrandi, ouvert',
  'livre-rail': 'Téléphone sur le rail',
  'oeil-vivant': 'Œil vu de face',
  'patient-vue': 'Patient',
  'verres-correcteurs': 'Verres correcteurs',
  'vue-patient': 'Ce que voit le patient',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
