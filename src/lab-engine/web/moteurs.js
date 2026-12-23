// Moteurs de simulation (sans interface) : pour reconstruire une session hors de la paillasse
// (fiche de TP, rapports).
import { moteurCircuit } from '@/lab-engine/models/circuit/moteur';
import { moteurGeometrie } from '@/lab-engine/models/geometrie/moteur';
import { moteurAmidon } from '@/lab-engine/models/amidon/moteur';
import { moteurPave } from '@/lab-engine/models/pave/moteur';
import { moteurGlobe } from '@/lab-engine/models/globe/moteur';
import { moteurAires } from '@/lab-engine/models/aires/moteur';
import { moteurBlocs } from '@/lab-engine/models/blocs/moteur';
import { moteurDroite } from '@/lab-engine/models/droite/moteur';
import { moteurProduit } from '@/lab-engine/models/produit/moteur';
import { moteurPartage } from '@/lab-engine/models/partage/moteur';
import { moteurRemplissage } from '@/lab-engine/models/remplissage/moteur';
import { moteurCalcul } from '@/lab-engine/models/calcul/moteur';
import { moteurRepere } from '@/lab-engine/models/repere/moteur';
import { moteurMilieu } from '@/lab-engine/models/milieu/moteur';
import { moteurChoix } from '@/lab-engine/models/choix/moteur';
import { moteurClassification } from '@/lab-engine/models/classification/moteur';
import { moteurReseau } from '@/lab-engine/models/reseau/moteur';
import { moteurCulture } from '@/lab-engine/models/culture/moteur';
import { moteurMembres } from '@/lab-engine/models/membres/moteur';
import { moteurAnatomie } from '@/lab-engine/models/anatomie/moteur';
import { moteurCellules } from '@/lab-engine/models/cellules/moteur';
import { moteurGermination } from '@/lab-engine/models/germination/moteur';
import { moteurQuartier } from '@/lab-engine/models/quartier/moteur';
import { moteurErosion } from '@/lab-engine/models/erosion/moteur';
import { moteurFigures } from '@/lab-engine/models/figures/moteur';
import { moteurDiviseurs } from '@/lab-engine/models/diviseurs/moteur';
import { moteurFractions } from '@/lab-engine/models/fractions/moteur';
import { moteurTrajet } from '@/lab-engine/models/trajet/moteur';
import { moteurSauts } from '@/lab-engine/models/sauts/moteur';
import { moteurCadre } from '@/lab-engine/models/cadre/moteur';
import { moteurBassin } from '@/lab-engine/models/bassin/moteur';
import { moteurGraphique } from '@/lab-engine/models/graphique/moteur';
import { moteurPuissances } from '@/lab-engine/models/puissances/moteur';
import { moteurAngles } from '@/lab-engine/models/angles/moteur';
import { moteurPrisme } from '@/lab-engine/models/prisme/moteur';

export const MOTEURS = { [moteurCircuit.id]: moteurCircuit, [moteurGeometrie.id]: moteurGeometrie, [moteurAmidon.id]: moteurAmidon, [moteurPave.id]: moteurPave, [moteurGlobe.id]: moteurGlobe, [moteurAires.id]: moteurAires, [moteurBlocs.id]: moteurBlocs, [moteurDroite.id]: moteurDroite, [moteurProduit.id]: moteurProduit, [moteurPartage.id]: moteurPartage, [moteurRemplissage.id]: moteurRemplissage, [moteurCalcul.id]: moteurCalcul, [moteurRepere.id]: moteurRepere, [moteurMilieu.id]: moteurMilieu, [moteurChoix.id]: moteurChoix, [moteurClassification.id]: moteurClassification, [moteurReseau.id]: moteurReseau, [moteurCulture.id]: moteurCulture, [moteurMembres.id]: moteurMembres, [moteurAnatomie.id]: moteurAnatomie, [moteurCellules.id]: moteurCellules, [moteurGermination.id]: moteurGermination, [moteurQuartier.id]: moteurQuartier, [moteurErosion.id]: moteurErosion, [moteurFigures.id]: moteurFigures, [moteurDiviseurs.id]: moteurDiviseurs, [moteurFractions.id]: moteurFractions, [moteurTrajet.id]: moteurTrajet, [moteurSauts.id]: moteurSauts, [moteurGraphique.id]: moteurGraphique, [moteurBassin.id]: moteurBassin, [moteurCadre.id]: moteurCadre, [moteurPuissances.id]: moteurPuissances, [moteurAngles.id]: moteurAngles, [moteurPrisme.id]: moteurPrisme };
