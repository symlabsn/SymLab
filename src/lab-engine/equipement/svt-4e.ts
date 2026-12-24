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
];

export const EQUIPEMENTS_SVT_4E = equiper('svt', GROUPES);
