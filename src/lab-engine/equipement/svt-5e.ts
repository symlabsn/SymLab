/**
 * Matériel des ateliers de SVT 5e, une ligne par objet, regroupé par atelier (dossier de la vue).
 * Ajouté au catalogue général dans catalogue.ts.
 */
import type { Equipement } from './catalogue';

/** id, nom, nom court, description, fonction, limites, mode d'emploi. */
type Ligne = [string, string, string, string, string, string, string[]];
const GROUPES: { dossier: string; modele: string; categorie: string; lignes: Ligne[] }[] = [
  {
    dossier: 'cadre',
    modele: 'cadre-de-vie',
    categorie: 'SVT · cadre de vie',
    lignes: [
      ['maquettes-cadre', 'Maquettes des trois milieux', 'Maquettes', 'Un quartier de ville avec une zone basse, un village avec ses champs, une forêt autour d’une mare.', 'Observer et comparer un milieu urbain, un milieu rural et un milieu naturel.', 'Lieux inventés ; une unité de la maquette vaut environ 8 m.', ['Change de lieu avec les boutons Ville, Village et Forêt.', '« Au sol » te place à hauteur des habitants, « Vu du ciel » donne le plan.']],
      ['grille-cadre', 'Grille d’observation', 'Grille', 'Huit critères : propreté, eau potable, évacuation des eaux, végétation, air, calme, école et santé, vie sauvage.', 'Juger un cadre de vie avec les mêmes règles partout.', 'Trois niveaux : bon, moyen, mauvais ; les limites sont écrites sous chaque critère.', ['Touche une épingle, lis la valeur et la règle, puis choisis le niveau.', 'La flèche passe au critère suivant.']],
      ['boite-amenagements', 'Boîte d’aménagements', 'Aménager', 'Collecte des ordures, borne-fontaine, canal, école et poste de santé, route, plantations ; et deux dégradations : dépôt d’ordures, coupe de bois.', 'Changer un lieu et observer les conséquences.', 'Chaque élément se pose ou se retire ; trois plantations de six arbres au plus par lieu.', ['Pose un seul élément à la fois pour voir son effet.', 'Les effets se voient surtout quand les mois passent.']],
      ['calendrier-cadre', 'Calendrier et pluviomètre', 'Calendrier', 'Calendrier qui commence en mai, avec la hauteur de pluie de chaque mois.', 'Suivre un lieu pendant la saison sèche et l’hivernage.', 'Trois ans au plus ; pluies d’exemple, de juin à octobre.', ['« Un mois passe » avance d’un mois.', '« Aller en août » mène au cœur de l’hivernage.']],
    ],
  },
  {
    dossier: 'bassin',
    modele: 'bassin-versant',
    categorie: 'SVT · pollutions',
    lignes: [
      ['maquette-bassin', 'Bassin versant virtuel', 'Bassin versant', 'Une rivière de 20 km, des collines à la lagune : champ, village, quartier, atelier de batteries, dépôt sauvage, école.', 'Suivre un polluant de sa source jusqu’aux milieux qui le reçoivent.', 'Lieu inventé ; les points colorés sont des traceurs ajoutés pour rendre visibles des polluants invisibles.', ['Touche une source pour ouvrir ou fermer son rejet.', 'Laisse passer les heures : la pollution descend avec l’eau.']],
      ['flacons-prelevement', 'Flacons de prélèvement', 'Flacons', 'Flacons propres et étiquetés, un par station.', 'Prélever l’eau à un endroit et à une heure notés.', 'Un seul échantillon à la fois sur la table.', ['Choisis une station numérotée.', '« Prélever ici » remplit le flacon et ouvre la table d’analyse.']],
      ['mallette-analyse', 'Mallette d’analyse de l’eau', 'Analyses', 'Bandelettes à nitrates, boîte de Petri, sonde à dioxygène, réactif du plomb, tamis à plastiques.', 'Mesurer cinq polluants ou signes de pollution et les comparer à des limites.', 'La boîte de Petri demande en réalité 24 heures à l’étuve.', ['Touche un matériel entouré de jaune.', 'Lis la valeur et la règle, puis dis si la limite est respectée.']],
      ['barrieres-pollution', 'Protections de la rivière', 'Protections', 'Bande de roseaux, station d’épuration, bassin et filtre, collecte et tri des ordures.', 'Retenir ou traiter un polluant avant qu’il n’atteigne l’eau ou l’air.', 'Une protection n’agit que sur sa source, et ne retient pas toujours tout.', ['Associe chaque protection à sa source.', 'Attends que l’eau propre arrive avant de prélever.']],
    ],
  },
];

export const EQUIPEMENTS_SVT_5E: Equipement[] = GROUPES.flatMap(({ dossier, modele, categorie, lignes }) =>
  lignes.map(([id, nom, nomCourt, description, fonction, limites, utilisation]) => ({
    id,
    nom,
    nomCourt,
    domaine: 'svt' as const,
    categorie,
    description,
    fonction,
    proprietes: [],
    unites: [],
    limites,
    interactions: ['régler', 'observer'],
    etats: [],
    comportement: `Calculé par le modèle « ${modele} » (src/lab-engine/models/${dossier}).`,
    utilisation,
    securite: [],
    visuel: { vue3d: `src/lab-engine/web/${dossier}/Scene3D.jsx`, vue2d: `src/lab-engine/web/${dossier}/Vue2D.jsx` },
    modele,
  })),
);
