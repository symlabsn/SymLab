// Kits d'interface du laboratoire, un par moteur de simulation.
import kitCircuit from './circuit';
import kitGeometrie from './geometrie';
import kitAmidon from './amidon';
import kitPave from './pave';
import kitGlobe from './globe';
import kitAires from './aires';
import kitBlocs from './blocs';
import kitDroite from './droite';
import kitProduit from './produit';
import kitPartage from './partage';
import kitRemplissage from './remplissage';
import kitCalcul from './calcul';
import kitRepere from './repere';
import kitMilieu from './milieu';
import kitChoix from './choix';
import kitClassification from './classification';
import kitReseau from './reseau';
import kitCulture from './culture';
import kitMembres from './membres';
import kitAnatomie from './anatomie';
import kitCellules from './cellules';
import kitGermination from './germination';
import kitQuartier from './quartier';
import kitErosion from './erosion';

export const KITS = { [kitCircuit.moteur.id]: kitCircuit, [kitGeometrie.moteur.id]: kitGeometrie, [kitAmidon.moteur.id]: kitAmidon, [kitPave.moteur.id]: kitPave, [kitGlobe.moteur.id]: kitGlobe, [kitAires.moteur.id]: kitAires, [kitBlocs.moteur.id]: kitBlocs, [kitDroite.moteur.id]: kitDroite, [kitProduit.moteur.id]: kitProduit, [kitPartage.moteur.id]: kitPartage, [kitRemplissage.moteur.id]: kitRemplissage, [kitCalcul.moteur.id]: kitCalcul, [kitRepere.moteur.id]: kitRepere, [kitMilieu.moteur.id]: kitMilieu, [kitChoix.moteur.id]: kitChoix, [kitClassification.moteur.id]: kitClassification, [kitReseau.moteur.id]: kitReseau, [kitCulture.moteur.id]: kitCulture, [kitMembres.moteur.id]: kitMembres, [kitAnatomie.moteur.id]: kitAnatomie, [kitCellules.moteur.id]: kitCellules, [kitGermination.moteur.id]: kitGermination, [kitQuartier.moteur.id]: kitQuartier, [kitErosion.moteur.id]: kitErosion };
