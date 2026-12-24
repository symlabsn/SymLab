/** Catalogue des expériences du SymLab Virtual Lab Engine. Chacune est reliée à un chapitre. */
import { EXPERIENCES_3E } from './registre-3e';
import { EXPERIENCES_4E } from './registre-4e';
import { loiOhm3e } from './loi-ohm-3e';
import { perpendiculaires6e } from './perpendiculaires-6e';
import { amidon6e } from './amidon-6e';
import { cercle6e } from './cercle-6e';
import { symetrie6e } from './symetrie-6e';
import { angles6e } from './angles-6e';
import { polygones6e } from './polygones-6e';
import { alignement6e } from './alignement-6e';
import { pave6e } from './pave-6e';
import { globe6e } from './globe-6e';
import { aires6e } from './aires-6e';
import { decimaux6e } from './decimaux-6e';
import { addition6e } from './addition-6e';
import { soustraction6e } from './soustraction-6e';
import { rangement6e } from './rangement-6e';
import { relatifs6e } from './relatifs-6e';
import { multiplication6e } from './multiplication-6e';
import { division6e } from './division-6e';
import { proportionnalite6e } from './proportionnalite-6e';
import { calcul6e } from './calcul-6e';
import { repere6e } from './repere-6e';
import { milieu6e } from './milieu-6e';
import { choix6e } from './choix-6e';
import { collection6e } from './collection-6e';
import { reseau6e } from './reseau-6e';
import { culture6e } from './culture-6e';
import { membres6e } from './membres-6e';
import { anatomie6e } from './anatomie-6e';
import { cellules6e } from './cellules-6e';
import { germination6e } from './germination-6e';
import { ascaridiase6e, cholera6e, paludisme6e } from './sante-6e';
import { erosion6e } from './erosion-6e';
import { FIGURES_5E } from './figures-5e';
import { puissancesGrandeurs5e } from './puissances-grandeurs-5e';
import { puissances5e } from './puissances-5e';
import { diviseurs5e } from './diviseurs-5e';
import { fractions5e } from './fractions-5e';
import { trajet5e } from './trajet-5e';
import { sauts5e } from './sauts-5e';
import { graphique5e } from './graphique-5e';
import { carriere5e } from './carriere-5e';
import { rochesSedimentaires5e } from './roches-sedimentaires-5e';
import { geneseSol5e } from './genese-sol-5e';
import { sols5e } from './sols-5e';
import { cycleFougere5e } from './cycle-fougere-5e';
import { reproductionFleurs5e } from './reproduction-fleurs-5e';
import { reproductionAnimaux5e } from './reproduction-animaux-5e';
import { respirationAnimaux5e } from './respiration-animaux-5e';
import { nutrition5e } from './nutrition-5e';
import { regimes5e } from './regimes-5e';
import { bassin5e } from './bassin-5e';
import { cadre5e } from './cadre-5e';
import { angles5e } from './angles-5e';
import { prisme5e } from './prisme-5e';

// Les expériences ont des modèles différents : le catalogue les range sans distinguer leurs types.
export const EXPERIENCES: Record<string, any> = { [loiOhm3e.id]: loiOhm3e, [perpendiculaires6e.id]: perpendiculaires6e, [amidon6e.id]: amidon6e, [cercle6e.id]: cercle6e, [symetrie6e.id]: symetrie6e, [angles6e.id]: angles6e, [polygones6e.id]: polygones6e, [alignement6e.id]: alignement6e, [pave6e.id]: pave6e, [globe6e.id]: globe6e, [aires6e.id]: aires6e, [decimaux6e.id]: decimaux6e, [addition6e.id]: addition6e, [soustraction6e.id]: soustraction6e, [rangement6e.id]: rangement6e, [relatifs6e.id]: relatifs6e, [multiplication6e.id]: multiplication6e, [division6e.id]: division6e, [proportionnalite6e.id]: proportionnalite6e, [calcul6e.id]: calcul6e, [repere6e.id]: repere6e, [milieu6e.id]: milieu6e, [choix6e.id]: choix6e, [collection6e.id]: collection6e, [reseau6e.id]: reseau6e, [culture6e.id]: culture6e, [membres6e.id]: membres6e, [anatomie6e.id]: anatomie6e, [cellules6e.id]: cellules6e, [germination6e.id]: germination6e, [paludisme6e.id]: paludisme6e, [ascaridiase6e.id]: ascaridiase6e, [cholera6e.id]: cholera6e, [erosion6e.id]: erosion6e, [puissancesGrandeurs5e.id]: puissancesGrandeurs5e, [puissances5e.id]: puissances5e, [diviseurs5e.id]: diviseurs5e, [fractions5e.id]: fractions5e, [trajet5e.id]: trajet5e, [sauts5e.id]: sauts5e, [graphique5e.id]: graphique5e, [angles5e.id]: angles5e, [prisme5e.id]: prisme5e, [cadre5e.id]: cadre5e, [bassin5e.id]: bassin5e, [regimes5e.id]: regimes5e, [nutrition5e.id]: nutrition5e, [respirationAnimaux5e.id]: respirationAnimaux5e, [reproductionAnimaux5e.id]: reproductionAnimaux5e, [reproductionFleurs5e.id]: reproductionFleurs5e, [cycleFougere5e.id]: cycleFougere5e, [sols5e.id]: sols5e, [geneseSol5e.id]: geneseSol5e, [rochesSedimentaires5e.id]: rochesSedimentaires5e, [carriere5e.id]: carriere5e, ...Object.fromEntries([...FIGURES_5E, ...EXPERIENCES_4E, ...EXPERIENCES_3E].map((e) => [e.id, e])) };

export const experienceDe = (id: string) => EXPERIENCES[id] ?? null;

/** Expériences reliées à un chapitre (« pc-3e:P6 »). */
export const experiencesDuChapitre = (ref: string) => Object.values(EXPERIENCES).filter((e) => e.chapitre === ref);
