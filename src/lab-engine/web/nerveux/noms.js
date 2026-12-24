// Noms affichés sur le matériel de l'atelier « système nerveux ».
export const NOMS = {
  'eleve-nerveux': 'Élève transparent',
  'stimuli-nerveux': 'Épine et ballon',
  'coupe-moelle': 'Coupe de la moelle épinière',
  'grenouille-spinale': 'Grenouille sans cerveau actif',
  'pince-ether': 'Pince et coton d’éther',
  'stimulateur-nerf': 'Stimulateur électrique',
  'maquette-cerveau': 'Cerveau, hémisphère gauche',
  'electrode-cortex': 'Électrode fine',
  'imageur-cerveau': 'Écran d’imagerie',
};
export const prises = (actions, sel) => (id, props) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...props });
export const SENSITIF = '#2f8dff';
export const MOTEUR = '#ff4a2b';
export const CENTRE = '#ffc02e';
