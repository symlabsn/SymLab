// SVT 4e, L8 : Comment éviter la grossesse ? Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(8, 'Comment éviter la grossesse ?', 'Choisir le bon moment pour un enfant', {
  objectifs: ['Expliquer les avantages de l’abstinence.', 'Distinguer les principales méthodes contraceptives et dire où elles agissent.', 'Comparer leurs avantages et leurs inconvénients.', 'Savoir où trouver de l’aide et une information sûre.'],
  prerequis: ['Le cycle et l’ovulation (leçon 6).', 'La fécondation et la nidation (leçon 7).'],
  cours: [
    section('1. Pourquoi éviter une grossesse non désirée ?', `Une grossesse trop tôt est **dangereuse** : avant 18 ans, le corps n’a pas toujours fini de grandir. Le risque d’accouchement difficile, d’hypertension, de fistule et de bébé trop petit est plus grand. Elle interrompt aussi souvent la scolarité.

Des grossesses trop rapprochées fatiguent la mère. **Espacer les naissances** d’au moins deux ans protège sa santé et celle des enfants : c’est un but du **planning familial**.

Un rapport sexuel demande toujours l’accord libre des deux personnes. Personne n’a le droit d’en imposer un.`),
    section('2. L’abstinence', `L’**abstinence** consiste à ne pas avoir de rapport sexuel. C’est la **seule méthode sûre à 100 %** contre la grossesse. Elle protège aussi des infections sexuellement transmissibles (**IST**), dont le VIH.

Ses avantages : elle est gratuite, sans effet secondaire, et laisse le temps de grandir et de finir ses études. Elle demande de savoir **dire non**, d’éviter les situations à risque et de se faire respecter.`),
    section('3. Les méthodes contraceptives', `La **contraception** est l’ensemble des moyens **provisoires** qui évitent une grossesse. Chaque méthode agit à un endroit précis :

- **empêcher la rencontre** : préservatif masculin ou féminin, diaphragme, spermicides ;
- **bloquer l’ovulation** par des hormones : **pilule** (un comprimé par jour), **piqûre** (tous les trois mois), **implant** (sous la peau, plusieurs années) ;
- **gêner les spermatozoïdes et empêcher la nidation** : dispositif intra-utérin, ou **stérilet** (posé par un soignant, plusieurs années).

La ligature des trompes et la vasectomie ne sont pas provisoires : ce sont des **stérilisations**.

Les méthodes « du calendrier » et « de la température » cherchent le jour de l’ovulation. Elles sont **peu sûres**, surtout chez les jeunes filles, dont les cycles sont irréguliers.`),
    section('4. Comparer et choisir', `Aucune méthode, sauf l’abstinence, n’est sûre à 100 %. L’efficacité dépend surtout du **bon usage** : une pilule oubliée ne protège plus bien.

| Méthode | Avantage | Inconvénient |
|---|---|---|
| Préservatif | protège **aussi des IST** | à utiliser à chaque fois, peut se déchirer |
| Pilule | très efficace si elle est bien prise | à ne pas oublier ; ne protège pas des IST |
| Implant, stérilet | très efficaces, longue durée | pose par un soignant ; ne protègent pas des IST |
| Calendrier | gratuit | peu sûr |

Le choix se fait avec un **soignant** : infirmier, sage-femme, médecin. Au Sénégal, on trouve de l’information dans les postes et centres de santé et dans les centres conseil pour adolescents. En cas de rapport non protégé, il faut consulter **très vite** : une contraception d’urgence existe, et un traitement peut limiter le risque de VIH s’il est pris dans les premiers jours.`),
  ],
  essentiel: [
    retenir('definition', 'Abstinence', 'Ne pas avoir de rapport sexuel : seule méthode sûre à 100 % contre la grossesse et les IST transmises par rapport sexuel.'),
    retenir('definition', 'Contraception', 'Ensemble des moyens provisoires qui évitent une grossesse.'),
    retenir('propriete', 'Double protection', 'Le préservatif est la seule méthode contraceptive qui protège aussi des IST.'),
  ],
  visualisations: [
    tri('Où agit la méthode ?', 'Associe chaque méthode à son action principale.', [['rencontre', 'Empêche la rencontre'], ['ovulation', 'Bloque l’ovulation'], ['uterus', 'Agit dans l’utérus']], [
      ['Le préservatif', 'rencontre', 'Il retient le sperme.'],
      ['La pilule', 'ovulation', 'Ses hormones empêchent la libération de l’ovule.'],
      ['Le stérilet au cuivre', 'uterus', 'Il gêne les spermatozoïdes et empêche la nidation.'],
      ['L’implant', 'ovulation', 'Il libère une hormone pendant plusieurs années.'],
      ['Le diaphragme', 'rencontre', 'Il ferme l’entrée de l’utérus.'],
      ['La piqûre trimestrielle', 'ovulation', 'L’hormone agit pendant trois mois.'],
    ]),
    tri('Protège-t-elle aussi des IST ?', 'Range chaque moyen.', [['oui', 'Protège aussi des IST'], ['non', 'Ne protège pas des IST']], [
      ['L’abstinence', 'oui', 'Sans rapport, pas de transmission sexuelle.'],
      ['Le préservatif', 'oui', 'Il empêche le contact avec les liquides du corps.'],
      ['La pilule', 'non', 'Elle bloque l’ovulation, pas les microbes.'],
      ['Le stérilet', 'non', 'Il ne forme pas de barrière contre les microbes.'],
      ['L’implant', 'non', 'Il n’agit que sur l’ovulation.'],
    ]),
  ],
  exemples: [
    exemple('Lire un nombre d’efficacité', 'Pour une méthode, on compte 7 grossesses pour 100 femmes en un an (nombre d’exemple). Combien de grossesses attend-on pour 300 femmes en un an ?', ['300 femmes, c’est 3 fois 100 femmes.', '7 × 3 = 21.'], 'On attend environ 21 grossesses : une méthode efficace n’est pas sûre à 100 %.'),
    exemple('Choisir selon la situation', 'Un couple marié a un bébé de deux mois et veut attendre trois ans avant le prochain. Quelles méthodes un soignant peut-il proposer ?', ['Le couple cherche une méthode efficace et de longue durée.', 'L’implant et le stérilet durent plusieurs années et s’enlèvent quand on le souhaite.'], 'Le soignant examine la santé de la mère et propose, par exemple, un implant ou un stérilet.'),
  ],
  exercices: [
    choix(1, 'Quelle est la seule méthode sûre à 100 % ?', ['la pilule', 'le préservatif', 'l’abstinence', 'le calendrier'], 2, 'Sans rapport sexuel, aucune grossesse n’est possible.'),
    choix(1, 'Quelle méthode contraceptive protège aussi des IST ?', ['l’implant', 'le préservatif', 'la pilule'], 1, 'Le **préservatif** forme une barrière.'),
    nombre(2, 'Une boîte de pilules contient 21 comprimés, puis on fait 7 jours de pause. Combien de jours couvre une boîte ?', 28, 'jours', '21 + 7 = 28.', 'Une boîte couvre **28 jours**, la durée d’un cycle moyen.'),
    libre(2, 'Pourquoi la méthode du calendrier est-elle peu sûre pour une adolescente ?', 'Les cycles d’une adolescente sont souvent irréguliers : on ne peut pas prévoir le jour de l’ovulation.', 'De plus, les spermatozoïdes vivent plusieurs jours dans le corps de la femme.'),
    libre(3, 'Un ami affirme : « Lors d’un premier rapport, on ne peut pas tomber enceinte. » Réponds avec tes connaissances sur le cycle.', 'C’est **faux**. Dès que les ovaires fonctionnent, un ovule peut être libéré, même avant les premières règles visibles.', 'Si un rapport a lieu dans les jours proches de l’ovulation, la fécondation est possible, que ce soit le premier ou non.'),
  ],
  questions: [
    qr('Pourquoi une grossesse précoce est-elle risquée ?', 'Le bassin et le corps de la jeune fille n’ont pas fini de grandir : l’accouchement est plus difficile et la santé de la mère et du bébé est menacée.'),
    qr('Pourquoi dit-on que la contraception concerne aussi les garçons ?', 'Il faut deux personnes pour une grossesse : chacun est responsable, et le garçon peut utiliser un préservatif ou choisir l’abstinence.'),
  ],
  activite: {
    type: 'analyse',
    titre: 'Où agit chaque méthode ?',
    objectif: 'Relier une méthode à une étape : ovulation, fécondation ou nidation.',
    consignes: ['Dans l’atelier 3D, place chaque méthode sur le modèle et observe ce qui est arrêté.', 'Lis la courbe de température et trouve l’ovulation.', 'Compare l’efficacité des méthodes.', 'Associe une réponse à chaque situation.'],
    questions: [qr('Quel est le point commun entre la pilule et l’implant ?', 'Ils contiennent des hormones qui bloquent l’ovulation.'), qr('Pourquoi consulter un soignant ?', 'Certaines méthodes ne conviennent pas à toutes les personnes et leur bon usage s’apprend.')],
  },
  fiche: {
    type: 'investigation',
    titre: 'Investigation : préparer un exposé sur l’abstinence et la contraception',
    duree: '2 × 55 min',
    objectifs: ['Rechercher une information sûre.', 'Présenter les avantages et les inconvénients de plusieurs méthodes.'],
    prerequis: ['Ovulation, fécondation, nidation (leçons 6 et 7).'],
    problematique: 'Comment informer ses camarades sans rumeur ni jugement ?',
    hypotheses: ['Certaines idées répandues sur la grossesse sont fausses.', 'Un soignant donne une information plus sûre que les rumeurs.'],
    materiel: { virtuel: ['Atelier 3D « Choisir le bon moment pour un enfant ».'], reel: ['Affiches et documents d’un poste de santé', 'Feuille d’exposé, feutres', 'Boîte à questions anonymes'] },
    securite: ['Les questions personnelles restent anonymes et ne sont pas commentées en classe.', 'On ne prend jamais un médicament ou une pilule sans avis d’un soignant.', 'Un élève en difficulté peut parler à un adulte de confiance ou au centre conseil pour adolescents.'],
    protocole: ['Recueillir des questions anonymes dans la boîte.', 'Chercher les réponses dans le cours, l’atelier et auprès d’un soignant.', 'Classer les méthodes selon l’étape où elles agissent.', 'Remplir le tableau des avantages et des inconvénients.', 'Présenter l’exposé et corriger deux idées fausses.'],
    tableau: tableau('Comparaison des méthodes', ['Méthode', 'Où agit-elle ?', 'Avantage', 'Inconvénient', 'Protège des IST ?'], ['Abstinence', 'Préservatif', 'Pilule', 'Implant', 'Stérilet', 'Calendrier'], ['Abstinence et préservatif protègent des IST ; les autres non.', 'Pilule et implant bloquent l’ovulation ; le stérilet agit dans l’utérus.', 'Le calendrier est peu sûr.']),
    observations: ['Note la source de chaque information.', 'Note les questions restées sans réponse, pour le soignant.'],
    questions: [qr('Comment reconnaître une source sûre ?', 'Elle vient d’un soignant, d’un service de santé ou d’un manuel, et on peut la vérifier.'), qr('Quelle idée fausse as-tu corrigée ?', 'Par exemple : « on ne peut pas tomber enceinte au premier rapport ».')],
    conclusion: 'L’abstinence est la seule méthode sûre à 100 %. Les autres méthodes agissent sur l’ovulation, la fécondation ou la nidation. Le préservatif protège aussi des IST. Un soignant aide à choisir.',
    criteres: ['Les informations sont exactes et leurs sources citées.', 'La présentation est respectueuse.', 'Au moins deux idées fausses sont corrigées.'],
  },
  quiz: [
    quiz('La pilule agit en :', ['tuant les microbes', 'bloquant l’ovulation', 'fermant le vagin'], 1, 'Ses hormones empêchent la libération de l’ovule.'),
    quiz('Espacer les naissances sert surtout à :', ['protéger la santé de la mère et des enfants', 'éviter les vaccins', 'raccourcir la grossesse'], 0, 'Le corps de la mère a le temps de récupérer.'),
    quiz('La ligature des trompes est :', ['provisoire', 'une stérilisation', 'une IST'], 1, 'Elle est presque toujours définitive.'),
  ],
});
