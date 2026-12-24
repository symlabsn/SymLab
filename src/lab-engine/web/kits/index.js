// Kits d'interface du laboratoire, un par moteur de simulation. Chaque kit n'est chargé que pour
// son atelier : l'élève ne télécharge pas le code des autres.
import { CHARGEURS_3E } from './registre-3e';
import { CHARGEURS_4E } from './registre-4e';

const CHARGEURS = {
  'circuit-electrique': () => import('./circuit'),
  'constructions-geometriques': () => import('./geometrie'),
  'amidon-feuille': () => import('./amidon'),
  'pave-droit': () => import('./pave'),
  'globe-terrestre': () => import('./globe'),
  'aires-quadrillage': () => import('./aires'),
  'blocs-decimaux': () => import('./blocs'),
  'droite-graduee': () => import('./droite'),
  'rectangle-produit': () => import('./produit'),
  'partage-decimal': () => import('./partage'),
  'remplissage-bidon': () => import('./remplissage'),
  'arbre-calcul': () => import('./calcul'),
  'repere-plan': () => import('./repere'),
  'inventaire-milieu': () => import('./milieu'),
  'boite-choix': () => import('./choix'),
  'cle-determination': () => import('./classification'),
  'reseau-alimentaire': () => import('./reseau'),
  'bacs-culture': () => import('./culture'),
  'membres-animaux': () => import('./membres'),
  'anatomie-animale': () => import('./anatomie'),
  'microscope-optique': () => import('./cellules'),
  germination: () => import('./germination'),
  'quartier-sante': () => import('./quartier'),
  'maquette-erosion': () => import('./erosion'),
  'figures-mobiles': () => import('./figures'),
  'jetons-diviseurs': () => import('./diviseurs'),
  'bandes-fractions': () => import('./fractions'),
  'trajet-echelle': () => import('./trajet'),
  'sauts-relatifs': () => import('./sauts'),
  'tableau-graphique': () => import('./graphique'),
  'carriere-calcaire': () => import('./carriere'),
  'roches-sedimentaires': () => import('./sediments'),
  'genese-sol': () => import('./genese'),
  'diversite-sols': () => import('./sols'),
  'cycle-fougere': () => import('./fougere'),
  'reproduction-fleur': () => import('./fleur'),
  'reproduction-animale': () => import('./reproduction'),
  'respiration-animale': () => import('./respiration'),
  'nutrition': () => import('./nutrition'),
  'regimes-alimentaires': () => import('./regimes'),
  'bassin-versant': () => import('./bassin'),
  'cadre-de-vie': () => import('./cadre'),
  'puissances-grandeurs': () => import('./puissances'),
  'angles-droites': () => import('./angles'),
  'prisme-droit': () => import('./prisme'),
  ...CHARGEURS_4E,
  ...CHARGEURS_3E,
};

const promesses = new Map();

/** Promesse du kit d'un moteur, partagée ; un échec (réseau coupé) pourra être retenté. */
export function chargerKit(moteur) {
  if (!promesses.has(moteur)) {
    const charger = CHARGEURS[moteur];
    const p = charger ? charger().then((m) => m.default) : Promise.reject(new Error(`kit inconnu : ${moteur}`));
    p.catch(() => promesses.delete(moteur));
    promesses.set(moteur, p);
  }
  return promesses.get(moteur);
}

export const MOTEURS_AVEC_KIT = Object.keys(CHARGEURS);
