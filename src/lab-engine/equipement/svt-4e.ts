/** Matériel des ateliers de SVT de 4e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
  {
    dossier: 'ressources',
    modele: 'ressources-naturelles',
    categorie: 'Ressources naturelles',
    lignes: [
      ['carte-relief', 'Carte du Sénégal en relief', 'Carte', 'Maquette du pays entre la mer et ses voisins, avec les fleuves et quelques villes.', 'Situer les ressources naturelles.', 'Le relief est très exagéré.', ['Tourne et zoome ', 'Repère la côte, le fleuve et le sud-est']],
      ['pions-ressources', 'Douze ressources miniatures', 'Ressources', 'Goutte, thiofs, arbres, panneau, éolienne, pépites, minerais, plateforme, méthanier, sel et marbre.', 'Représenter les ressources du pays.', 'Un seul lieu par ressource.', ['Touche une miniature ', 'Choisis sa nature, puis renouvelable ou non']],
      ['zone-peche', 'Zone de pêche vue en coupe', 'Zone de pêche', 'Bloc de mer transparent avec un banc de thiofs et des pirogues.', 'Montrer l’effet de la pêche sur un stock vivant.', 'Quantités inventées ; une seule espèce.', ['Règle le nombre de pirogues ', 'Fais passer les années']],
      ['gisement-coupe', 'Gisement vu en coupe', 'Gisement', 'Bloc de terrain avec une couche claire de phosphates, creusé en gradins.', 'Montrer une ressource qui ne se reforme pas.', 'Réserve inventée de 600 milliers de tonnes.', ['Règle le besoin et le recyclage ', 'Fais passer les années'], ['Ne jamais s’approcher du bord d’une mine']],
      ['ecran-stock', 'Écran de suivi du stock', 'Écran', 'Courbe du stock ou de la réserve pendant vingt ans.', 'Comparer deux façons de gérer.', 'Un point par an.', ['Lis le stock à la dernière année ', 'Compare la pente des courbes']],
      ['village-besoins', 'Village à alimenter', 'Village', 'Trois maisons et deux lampadaires, qui demandent 60 kWh par jour.', 'Donner un besoin d’énergie réaliste.', 'Besoin arrondi, le même chaque jour.', ['Avance l’heure ', 'Regarde si les lampes s’allument la nuit']],
      ['panneaux-solaires', 'Panneaux solaires', 'Panneaux', 'Panneaux inclinés ; chacun donne environ 2 kWh par journée claire.', 'Transformer la lumière en électricité.', 'Rien la nuit, moins sous les nuages.', ['Ajoute-les par quatre ', 'Regarde la courbe jaune'], ['Ne jamais ouvrir un boîtier électrique']],
      ['eoliennes-village', 'Petites éoliennes', 'Éoliennes', 'Machines de 3 kW dont les pales tournent avec le vent.', 'Transformer le vent en électricité.', 'Vent moyen, plus fort sur la côte.', ['Ajoute-les une par une ', 'Compare la côte et l’intérieur']],
      ['batterie-village', 'Batterie', 'Batterie', 'Armoire qui stocke l’électricité ; la barre verte montre la charge.', 'Garder l’énergie du jour pour la nuit.', 'Pertes négligées.', ['Augmente sa capacité ', 'Observe la charge à 19 h et à 6 h']],
      ['groupe-electrogene', 'Groupe électrogène', 'Groupe', 'Moteur à gazole qui entraîne une génératrice.', 'Produire de l’électricité quand le reste ne suffit pas.', '0,35 L de gazole par kWh.', ['Autorise-le ou arrête-le ', 'Lis le gazole brûlé'], ['Toujours dehors : ses gaz sont mortels']],
      ['compteur-energie', 'Tableau de bord de l’énergie', 'Compteur', 'Écran qui trace heure par heure le besoin et les productions.', 'Comparer production et besoin.', 'Journée moyenne.', ['Repère les heures où le besoin dépasse la production ', 'La barre verte montre l’heure']],
    ],
  },
  {
    dossier: 'digestion',
    modele: 'digestion-absorption',
    categorie: 'Nutrition',
    lignes: [
      ['assiette-repas', 'Assiette de thiéboudienne', 'Assiette', 'Riz, poisson, carotte et tomate dans une assiette.', 'Apporter amidon, protides, lipides, fibres et vitamines.', 'Portion simplifiée.', ['Regarde ce que contient le repas ', 'Choisis de mâcher ou non']],
      ['corps-digestif', 'Corps transparent et tube digestif', 'Corps', 'Silhouette transparente avec œsophage, estomac, foie et intestins.', 'Suivre le trajet du repas.', 'Organes simplifiés.', ['Avance étape par étape ', 'L’organe traversé s’éclaire']],
      ['loupe-molecules', 'Loupe sur les molécules', 'Loupe', 'Chaînes d’amidon et de protides, graisses, fibres et enzymes.', 'Montrer la simplification moléculaire.', 'Taille et nombre des molécules très simplifiés.', ['Suis une seule famille pour mieux voir']],
      ['tubes-bains', 'Tubes à essai et leurs bains', 'Tubes', 'Tubes placés dans la glace, à 37 °C ou dans l’eau bouillante.', 'Reproduire la digestion hors du corps.', 'Bains supposés à température constante.', ['Touche un tube pour lire son contenu ', 'Lance le chronomètre'], ['L’eau bouillante brûle']],
      ['enzymes-digestives', 'Enzymes digestives et bile', 'Enzymes', 'Amylase, pepsine et bile en flacons.', 'Découper les aliments ; la bile disperse les graisses.', 'Doses non précisées.', ['Change l’enzyme du tube choisi dans les réglages']],
      ['eau-iodee-digestion', 'Eau iodée', 'Eau iodée', 'Réactif jaune brun.', 'Révéler l’amidon par une couleur bleu-noir.', 'Ne dit pas combien il en reste.', ['Teste une goutte de chaque tube'], ['Tache la peau et les vêtements']],
      ['liqueur-fehling-dig', 'Liqueur de Fehling', 'Fehling', 'Réactif bleu qui donne un dépôt rouge brique à chaud.', 'Révéler le maltose et le glucose.', 'Doit être chauffée ; le chauffage n’est pas montré.', ['Teste après une heure'], ['Corrosive : lunettes et gants']],
      ['tableau-tubes', 'Tableau des tubes', 'Tableau', 'Écran qui rappelle le contenu, le bain et l’aspect de chaque tube.', 'Comparer deux tubes qui diffèrent d’une seule chose.', 'Aspect décrit en quelques mots.', ['Cherche les deux tubes à comparer']],
      ['paroi-intestin', 'Paroi de l’intestin grêle', 'Paroi', 'Tube ouvert, puis plis, villosités et microvillosités.', 'Montrer la grande surface d’échange.', 'Chaque image a sa propre échelle.', ['Zoome trois fois ', 'Lis la surface']],
      ['nutriments-paroi', 'Nutriments qui traversent la paroi', 'Nutriments', 'Glucose en bleu, acides aminés en rouge, graisses en jaune.', 'Montrer l’absorption vers le sang et la lymphe.', 'Nombre de particules sans valeur.', ['Fais passer un repas ', 'Observe la voie de chaque couleur']],
      ['dosage-sang', 'Écran de la surface et du sang', 'Écran', 'Surface de la paroi, puis nutriments du sang après le repas.', 'Relier la surface et l’absorption.', 'Ordres de grandeur.', ['Compare avant et après le repas']],
    ],
  },
  {
    dossier: 'sang',
    modele: 'sang-composition',
    categorie: 'Nutrition',
    lignes: [
      ['vaisseau-ouvert', 'Petit vaisseau ouvert', 'Vaisseau', 'Tube de paroi rose, ouvert devant, où coulent les cellules du sang.', 'Voir le sang en mouvement.', 'Très agrandi et ralenti ; paroi simplifiée.', ['Change de patient ', 'Observe la forme et le nombre des cellules']],
      ['robinet-o2', 'Réglage du dioxygène', 'Dioxygène', 'Commande qui diminue le dioxygène du sang, comme en altitude.', 'Montrer la déformation des hématies drépanocytaires.', 'Deux niveaux seulement.', ['Choisis le patient C ', 'Diminue le dioxygène']],
      ['microscope-sang', 'Microscope optique', 'Microscope', 'Microscope à trois objectifs utilisables ici.', 'Agrandir le frottis de 100 à 1 000 fois.', 'Le ×100 demande une goutte d’huile.', ['Choisis un objectif ', 'Règle la mise au point'], ['Se porte à deux mains']],
      ['lames-frottis', 'Lames de frottis colorées', 'Lames', 'Quatre gouttes de sang étalées, séchées et colorées.', 'Observer les cellules une par une.', 'Globules blancs plus nombreux qu’en vrai.', ['Touche une lame pour la poser ', 'Déplace-la pour chercher'], ['Jamais de sang frais en classe']],
      ['oculaire-frottis', 'Vue dans l’oculaire', 'Oculaire', 'Grand disque qui montre ce que l’œil voit.', 'Reconnaître les cellules du sang.', 'Couleurs du colorant, pas du sang vivant.', ['Touche une cellule ', 'Lis son nom et son rôle']],
      ['tube-sedimentation', 'Tube avec anticoagulant', 'Sédimentation', 'Sang qui reste liquide ; les cellules tombent lentement.', 'Séparer le plasma et les cellules.', 'Chute plus lente ou plus rapide selon les personnes.', ['Laisse passer les heures ', 'Lis la hauteur du plasma']],
      ['tube-coagulation', 'Tube sans anticoagulant', 'Coagulation', 'Sang qui prend en gelée, puis laisse sortir un liquide jaune.', 'Montrer le caillot et le sérum.', 'Durées arrondies.', ['Compare avec l’autre tube']],
      ['cube-sang', 'Millimètre cube de sang', 'Cube', 'Cube transparent d’un millimètre de côté, très agrandi, rempli de cellules.', 'Comparer un patient et un témoin.', 'Chaque objet représente beaucoup de cellules.', ['Compare les deux cubes ', 'Cherche ce qui manque ou ce qui est en trop']],
      ['fiche-analyse', 'Fiche d’analyse de sang', 'Analyse', 'Écran avec les nombres de cellules et les zones normales en vert.', 'Conclure à partir de valeurs.', 'Patients inventés ; ne remplace pas un médecin.', ['Repère ce qui sort de la zone verte ', 'Choisis une conclusion']],
    ],
  },
  {
    dossier: 'circulation',
    modele: 'circulation-sang',
    categorie: 'Nutrition',
    lignes: [
      ['coeur-ouvert', 'Cœur humain ouvert', 'Cœur', 'Cœur coupé de face, avec ses quatre cavités, sa cloison et ses valvules.', 'Voir le cœur se remplir et se vider.', 'Gros vaisseaux un peu écartés ; battement ralenti.', ['Touche une partie pour la nommer ', 'Fige un temps du battement']],
      ['circuit-double', 'Panneau du double circuit', 'Double circuit', 'Cœur, poumons, cerveau, intestin et muscle reliés par des tubes transparents.', 'Suivre la petite et la grande circulation.', 'Trois organes seulement ; longueurs réduites.', ['Repère les tubes rouges et bleus ', 'Touche l’étape suivante']],
      ['goutte-sang', 'Goutte de sang suivie', 'Goutte', 'Goutte brillante, bleue ou rouge selon son dioxygène.', 'Décrire un trajet complet.', 'Couleurs de code.', ['Fais-la avancer ', 'Regarde où elle change de couleur']],
      ['capillaire-ouvert', 'Capillaire ouvert', 'Capillaire', 'Vaisseau très fin où les hématies passent presque une à une.', 'Montrer le lieu des échanges.', 'Agrandi environ dix mille fois.', ['Suis les molécules qui traversent la paroi']],
      ['tissu-echange', 'Cellules d’un organe', 'Organe', 'Fibres de muscle, alvéoles du poumon ou villosités de l’intestin.', 'Comparer ce que chaque organe prend et donne.', 'Cellules simplifiées.', ['Change d’organe ', 'Compare le sens des flèches']],
      ['ecran-teneurs', 'Écran des teneurs du sang', 'Teneurs', 'Barres de dioxygène, de dioxyde de carbone et de glucose, avant et après l’organe.', 'Prouver les échanges par des mesures.', 'Valeurs arrondies pour 100 mL de sang.', ['Lis ce qui entre ', 'Lis ce qui sort ', 'Calcule la différence']],
      ['tapis-course', 'Tapis de course', 'Tapis', 'Tapis roulant où l’élève se repose, marche ou court.', 'Changer l’effort du corps.', 'Trois efforts seulement.', ['Choisis un effort ', 'Prends le pouls'], ['S’arrêter si on a mal ou la tête qui tourne']],
      ['colonnes-debit', 'Colonnes de débit', 'Débits', 'Sept tubes gradués remplis du sang reçu en une minute par chaque organe.', 'Comparer le partage du sang.', 'Valeurs arrondies d’un adulte.', ['Compare repos et effort ', 'Cherche l’organe dont le débit ne change pas']],
    ],
  },
];

export const EQUIPEMENTS_SVT_4E = equiper('svt', GROUPES);
