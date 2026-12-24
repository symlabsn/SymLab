/**
 * SVT 4e, leçon L1 « Les ressources naturelles et leur gestion durable ». Atelier : carte des ressources du
 * Sénégal, gestion d'un stock de poissons et d'un gisement, énergie d'un village.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { ressourcesDepart, type Ressources } from '../models/ressources/modele';
import { moteurRessources, type MesureRessources } from '../models/ressources/moteur';

type S = { montage: Ressources; mesures: { n: number; donnees: MesureRessources }[]; vus: string[] };
const releve = (s: S, f: (d: MesureRessources) => boolean) => donnees(s).some(f);
const peche = (d: MesureRessources) => d.poste === 'gestion' && d.exploitee === 'poissons';
const mine = (d: MesureRessources) => d.poste === 'gestion' && d.exploitee === 'gisement';

export const ressources4e = atelier4e({
  id: 'ressources-naturelles-4e',
  moteur: moteurRessources,
  dossier: 'ressources-naturelles',
  chapitre: 'svt-4e:L1',
  titre: 'Prélever sans épuiser',
  duree: 60,
  problematique: 'Le Sénégal a du poisson, du vent, de l’or, du gaz… Peut-on tout prélever sans jamais manquer ?',
  objectifs: ['Localiser et classer des ressources naturelles.', 'Distinguer ressource renouvelable et non renouvelable.', 'Gérer un stock de poissons sans l’épuiser.', 'Comparer des sources d’énergie pour un village.'],
  competences: ['Classer', 'Exploiter un graphique', 'Modéliser', 'Argumenter'],
  prerequis: ['L’environnement et le cadre de vie (SVT 5e).'],
  materiel: [
    ['carte-relief', 'Carte du Sénégal en relief.'],
    ['pions-ressources', 'Douze ressources à classer.'],
    ['zone-peche', 'Zone de pêche au thiof, vue en coupe.'],
    ['gisement-coupe', 'Gisement de phosphates, vu en coupe.'],
    ['ecran-stock', 'Trace le stock année après année.'],
    ['village-besoins', 'Village qui consomme 60 kWh par jour.'],
    ['panneaux-solaires', 'Produisent le jour.'],
    ['eoliennes-village', 'Produisent quand il y a du vent.'],
    ['batterie-village', 'Garde l’énergie pour la nuit.'],
    ['groupe-electrogene', 'Brûle du gazole.'],
    ['compteur-energie', 'Compare production et besoin.'],
  ],
  securite: ['Ne t’approche jamais d’une carrière ou d’une mine sans adulte : les bords s’éboulent.', 'Un groupe électrogène ne tourne jamais à l’intérieur : ses gaz sont mortels.'],
  hypothese: ['Vingt pirogues pêchent chaque année dans une zone qui en supporte dix. Au bout de vingt ans, le stock de poissons…', ['ne change pas', 'baisse beaucoup', 'augmente']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('carte-relief', 'pions-ressources', 'zone-peche', 'gisement-coupe', 'ecran-stock', 'village-besoins', 'panneaux-solaires', 'eoliennes-village', 'batterie-village', 'groupe-electrogene', 'compteur-energie')],
    ['classer', 'Classe les ressources', 'Sur la carte, classe au moins dix ressources correctement, puis enregistre.', 'La nature en refait-elle à l’échelle d’une vie humaine ?', (s) => releve(s, (d) => d.poste === 'carte' && d.justes >= 10)],
    ['surpeche', 'Trop de pirogues', 'Laisse pêcher 20 pirogues ou plus pendant au moins dix ans, puis enregistre.', 'Avance par cinq ans et observe le banc de poissons.', (s) => releve(s, (d) => peche(d) && d.annee >= 10 && d.pirogues >= 20 && d.stock < 350)],
    ['durable', 'Une pêche durable', 'Recommence et trouve un nombre de pirogues qui garde au moins 500 t pendant vingt ans, avec au moins 8 pirogues. Enregistre.', 'La prise ne doit pas dépasser le renouvellement.', (s) => releve(s, (d) => peche(d) && d.annee >= 20 && d.pirogues >= 8 && d.stock >= 500)],
    ['gisement', 'Une ressource qui s’épuise', 'Passe au gisement et fais passer les années jusqu’à l’épuisement, puis enregistre.', '600 divisé par l’extraction annuelle donne le nombre d’années.', (s) => releve(s, (d) => mine(d) && d.reserve <= 0)],
    ['recycler', 'Faire durer', 'Recommence avec du recyclage pour que la réserve ne soit pas vide au bout de vingt ans. Enregistre.', 'Plus on recycle, moins on extrait.', (s) => releve(s, (d) => mine(d) && d.annee >= 20 && d.reserve > 0 && d.recyclage > 0)],
    ['energie', 'Éclairer le village', 'Alimente le village sans coupure avec moins de 5 L de gazole par jour, puis enregistre.', 'Associe panneaux, éoliennes et batterie.', (s) => releve(s, (d) => d.poste === 'energie' && !d.jour.coupures && d.jour.litres < 5)],
  ],
  questions: [
    qChoix('q1', 'Une ressource est renouvelable quand…', ['elle ne coûte rien', 'la nature la reconstitue à l’échelle d’une vie humaine', 'elle se trouve partout'], 1, 'Le vent, l’eau, la forêt et les poissons se renouvellent ; le pétrole demande des millions d’années.'),
    qChoix('q2', 'Quelle liste ne contient que des ressources non renouvelables ?', ['or, fer, pétrole', 'or, vent, gaz', 'poissons, forêt, phosphates'], 0, 'Le vent, les poissons et la forêt se renouvellent.'),
    qChoix('q3', 'Le stock de poissons baisse quand…', ['la prise dépasse le renouvellement', 'on respecte le repos biologique', 'on utilise de grandes mailles'], 0, 'Une ressource renouvelable peut s’épuiser si l’on prélève trop.'),
    qNombre('q4', 'Un gisement contient 600 milliers de tonnes. On extrait 40 milliers de tonnes par an. Combien d’années dure-t-il ?', 15, 'ans', '600 : 40 = 15.'),
    qChoix('q5', 'La nuit, les panneaux solaires ne produisent rien. Pour éclairer le village sans gazole, il faut…', ['ajouter seulement des panneaux', 'stocker l’énergie ou utiliser le vent', 'supprimer la batterie'], 1, 'La batterie garde l’énergie du jour.'),
    qChoix('q6', 'Le développement durable, c’est répondre à nos besoins…', ['le plus vite possible', 'sans empêcher les générations futures de répondre aux leurs', 'sans jamais rien prélever'], 1, 'On prélève, mais avec mesure.'),
  ],
  conclusion: 'Les ressources naturelles sont l’eau, le sol, les êtres vivants, les minerais et les sources d’énergie. Certaines sont renouvelables, comme l’eau, le vent, le soleil, la forêt et les poissons. D’autres ne le sont pas à l’échelle humaine : pétrole, gaz, or, fer, phosphates. Une ressource renouvelable s’épuise aussi quand on prélève plus vite qu’elle ne se reconstitue. La gestion durable consiste à prélever avec mesure, à respecter les périodes de reproduction, à économiser, à recycler et à développer les énergies renouvelables.',
  defis: [
    defi<S>('record', 'Pêcher longtemps, pêcher bien', 'En vingt ans, pêche au moins 2 400 t au total en gardant un stock d’au moins 450 t. Enregistre.', (s) => releve(s, (d) => peche(d) && d.annee >= 20 && d.stock >= 450 && d.prises.reduce((x, y) => x + y, 0) >= 2400), 'Bravo : le stock est resté proche de sa meilleure productivité.', 'Le renouvellement est le plus fort quand le stock vaut la moitié du maximum. Pense au repos biologique.'),
    defi<S>('interieur', 'Loin du vent', 'À l’intérieur du pays, alimente le village sans coupure et sans une goutte de gazole. Enregistre.', (s) => releve(s, (d) => d.poste === 'energie' && d.lieu === 'interieur' && !d.jour.coupures && d.jour.litres < 0.01), 'Bravo : là où le vent est faible, le soleil et une bonne batterie font le travail.', 'Il faut beaucoup de panneaux et de quoi passer la nuit.'),
    defi<S>('douze', 'Douze sur douze', 'Classe correctement les douze ressources, puis enregistre.', (s) => releve(s, (d) => d.justes === 12), 'Bravo : toutes les ressources sont classées.', 'Cherche le pion orange.'),
  ],
  limites: ['Une ressource est placée à un seul endroit de la carte ; elle existe souvent ailleurs aussi.', 'Le stock de thiofs suit une loi simple avec des nombres inventés : ce ne sont pas les vraies quantités du Sénégal.', 'Le gisement a une taille inventée ; en vrai, une partie du minerai reste impossible à extraire.', 'La journée d’énergie est une journée claire et ventée comme la moyenne : il faut prévoir une réserve pour les autres jours.', 'Les nombres de panneaux, les rendements et la consommation sont arrondis.'],
  pistes: ['Active les petites mailles avec 10 pirogues : que devient le stock ?', 'Laisse un stock effondré sans aucune pirogue : combien d’années pour revenir ?', 'Combien d’années dure le gisement avec 80 % de recyclage ?', 'Déplace le village vers l’intérieur : que faut-il changer ?'],
  exercices: [
    ['Durée d’un gisement', 'Une mine contient 900 milliers de tonnes de minerai. On extrait 45 milliers de tonnes par an. Combien d’années durera-t-elle ? Et si l’on extrait moitié moins ?', '900 : 45 = 20 ans. Avec 22,5 milliers de tonnes par an, elle dure 40 ans.'],
    ['Pêche', 'Une zone produit 110 t de poissons par an par reproduction. Chaque pirogue prend 11 t par an. Combien de pirogues au plus pour garder le stock ?', '110 : 11 = 10 pirogues au plus.'],
    ['Convaincre', 'Un pêcheur dit : « Si je ne prends pas ces petits poissons, un autre les prendra. » Réponds-lui en trois phrases.', 'Les petits poissons n’ont pas encore pondu : les prendre, c’est supprimer la génération suivante. Au bout de quelques années, toutes les pirogues rentrent vides. C’est pourquoi il faut une règle commune : taille minimale, mailles assez grandes et repos biologique pour tous.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    const p = donnees(s).filter((d) => peche(d) && d.annee >= 10);
    p.slice(0, 4).forEach((d) => notes.push(`${d.pirogues} pirogues pendant ${d.annee} ans : ${fr(d.prises.reduce((x, y) => x + y, 0), 0)} t pêchées en tout, stock final ${fr(d.stock, 0)} t.`));
    donnees(s).filter((d) => d.poste === 'energie').slice(0, 3).forEach((d) => notes.push(`Énergie : ${fr(d.jour.partRenouvelable, 0)} % de renouvelable, ${fr(d.jour.co2, 0)} kg de CO₂ par jour.`));
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'record' ? ressourcesDepart({ poste: 'gestion' }) : d === 'interieur' ? ressourcesDepart({ poste: 'energie', lieu: 'interieur' }) : ressourcesDepart()),
});
