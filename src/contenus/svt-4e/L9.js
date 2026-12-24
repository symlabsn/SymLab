// SVT 4e, L9 : La transmission des caractères héréditaires. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(9, 'La transmission des caractères héréditaires', 'D’où viennent nos ressemblances ?', {
  objectifs: ['Distinguer un caractère héréditaire d’un caractère non héréditaire.', 'Suivre un caractère dans un arbre généalogique.', 'Expliquer le rôle du noyau et des chromosomes.', 'Comparer les caryotypes d’un homme et d’une femme.', 'Définir la notion de gène.'],
  prerequis: ['La cellule et son noyau.', 'La fécondation (leçon 7).'],
  cours: [
    section('1. Ressemblances et différences', `Les membres d’une famille ont un « air de famille », mais chacun est **unique**.

Un **caractère** est une particularité d’un individu : forme du nez, groupe sanguin, taille, cicatrice…

- Un caractère **héréditaire** est transmis par les parents : couleur des yeux, groupe sanguin, drépanocytose.
- Un caractère **non héréditaire** vient des conditions de vie : une cicatrice, une langue parlée, une peau bronzée, des muscles développés par le sport.

Certains caractères dépendent des deux : la **taille** dépend de l’hérédité et de l’alimentation.`),
    section('2. L’arbre généalogique', `Un **arbre généalogique** représente les membres d’une famille sur plusieurs générations. Les hommes sont des **carrés**, les femmes des **ronds**. Un trait horizontal relie les parents ; un trait vertical mène aux enfants. On **colorie** ceux qui portent le caractère étudié.

Un caractère peut **sauter une génération** : deux parents qui ne le montrent pas peuvent avoir un enfant qui le montre. Les parents le portaient donc sans que cela se voie. On les appelle des **porteurs**.`),
    section('3. L’information est dans le noyau', `**Expérience de transfert de noyau** : on retire le noyau de l’ovule d’un animal A au pelage blanc. On le remplace par le noyau d’une cellule d’un animal B au pelage noir. On place l’embryon dans l’utérus d’une troisième femelle C, tachetée. Le petit est **noir**, comme B.

Il ne ressemble ni à A, qui a donné le cytoplasme, ni à C, qui l’a porté. L’**information héréditaire** est donc dans le **noyau**.

Quand une cellule se divise, on voit dans le noyau des filaments : les **chromosomes**. L’espèce humaine en a **46**, soit **23 paires**. Leur photo rangée par paires est un **caryotype**.`),
    section('4. Chromosomes sexuels et gènes', `22 paires sont semblables chez l’homme et la femme. La 23e paire détermine le sexe : **XX** chez la femme, **XY** chez l’homme.

Les gamètes n’ont que **23 chromosomes**, un de chaque paire. L’ovule porte toujours X. Le spermatozoïde porte X ou Y : c’est lui qui détermine le sexe de l’enfant, **au hasard**, avec une chance sur deux. La mère n’y est pour rien, le père non plus ne choisit pas.

À la fécondation, 23 + 23 = 46 : l’enfant reçoit la moitié de ses chromosomes de chaque parent.

Un **gène** est un morceau de chromosome qui porte l’information d’un caractère. Un nombre anormal de chromosomes modifie le développement : dans la **trisomie 21**, il y a trois chromosomes 21 au lieu de deux.`),
  ],
  essentiel: [
    retenir('definition', 'Caractère héréditaire', 'Caractère transmis des parents aux enfants par l’information du noyau des gamètes.'),
    retenir('propriete', 'Chromosomes humains', '46 chromosomes, soit 23 paires ; XX chez la femme, XY chez l’homme.'),
    retenir('definition', 'Gène', 'Portion de chromosome qui porte l’information d’un caractère.'),
  ],
  visualisations: [
    tri('Héréditaire ou non ?', 'Range chaque caractère.', [['oui', 'Héréditaire'], ['non', 'Non héréditaire'], ['deux', 'Les deux jouent']], [
      ['Le groupe sanguin', 'oui', 'Il ne change pas avec les conditions de vie.'],
      ['Une cicatrice au genou', 'non', 'Elle vient d’un accident.'],
      ['La taille à l’âge adulte', 'deux', 'Elle dépend des parents et de l’alimentation pendant la croissance.'],
      ['Parler wolof', 'non', 'Une langue s’apprend.'],
      ['La drépanocytose', 'oui', 'Elle est transmise par les deux parents.'],
      ['La couleur naturelle des yeux', 'oui', 'Elle dépend de gènes.'],
      ['La masse du corps', 'deux', 'Elle dépend de l’hérédité, de l’alimentation et de l’activité.'],
    ]),
    ordre('Du plus grand au plus petit', 'Range ces éléments du plus grand au plus petit.', ['Corps humain', 'Organe', 'Cellule', 'Noyau', 'Chromosome', 'Gène']),
  ],
  exemples: [
    exemple('Lire un arbre généalogique', 'Modou et Fatou ne sont pas drépanocytaires. Leur fils Ibou l’est. Comment est-ce possible, si la maladie est héréditaire ?', ['Ibou a reçu l’information de la maladie : elle vient de ses parents.', 'Ses parents ne sont pas malades, mais ils portent cette information sans qu’elle se voie.'], 'Modou et Fatou sont des porteurs sains. Un test avant le mariage permet de le savoir.'),
    exemple('Fille ou garçon ?', 'Montre qu’à chaque grossesse, il y a une chance sur deux d’avoir une fille.', ['L’ovule apporte toujours un X.', 'La moitié des spermatozoïdes portent X : l’enfant sera XX, une fille.', 'L’autre moitié portent Y : l’enfant sera XY, un garçon.'], 'Il y a une chance sur deux à chaque naissance, quels que soient les enfants déjà nés.'),
  ],
  exercices: [
    choix(1, 'Combien de chromosomes contient une cellule de la peau humaine ?', ['23', '46', '92'], 1, 'Elle contient **46 chromosomes**, soit 23 paires.'),
    choix(1, 'Un caryotype contient une paire XY. Il appartient à :', ['un homme', 'une femme', 'on ne peut pas savoir'], 0, 'XY : c’est un **homme**.'),
    nombre(2, 'Combien de chromosomes contient un ovule humain ?', 23, 'chromosomes', 'Un gamète ne porte qu’un chromosome de chaque paire : 46 ÷ 2 = 23.'),
    libre(2, 'Dans l’expérience de transfert de noyau, pourquoi choisit-on trois animaux de pelages différents ?', 'Pour savoir de qui vient l’information : le petit ressemble à un seul des trois.', 'Il a le pelage de l’animal qui a donné le **noyau**.'),
    libre(3, 'Un homme reproche à sa femme de n’avoir que des filles. Explique-lui, avec les chromosomes, pourquoi ce reproche n’a pas de sens.', 'L’ovule porte toujours un chromosome X.', 'C’est le spermatozoïde, X ou Y, qui détermine le sexe, au **hasard**. Ni la femme ni l’homme ne le choisissent.'),
  ],
  questions: [
    qr('Pourquoi un enfant ressemble-t-il à ses deux parents ?', 'Il reçoit la moitié de ses chromosomes de son père et l’autre moitié de sa mère.'),
    qr('Pourquoi deux frères ne sont-ils pas identiques ?', 'Chaque gamète reçoit au hasard un chromosome de chaque paire : les combinaisons sont différentes.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Construire un arbre et ranger un caryotype',
    objectif: 'Suivre un caractère et reconnaître les chromosomes sexuels.',
    consignes: ['Dans l’atelier 3D, classe les caractères de la famille.', 'Colorie l’arbre généalogique et repère un saut de génération.', 'Réalise le transfert de noyau et conclus.', 'Range les chromosomes par paires et lis le sexe.'],
    questions: [qr('Que prouve le transfert de noyau ?', 'L’information héréditaire est dans le noyau.'), qr('Comment range-t-on un caryotype ?', 'Par paires, selon la taille, la place du centre et les bandes.')],
  },
  fiche: {
    titre: 'TP : ranger un caryotype',
    objectifs: ['Apparier des chromosomes selon leur taille et leurs bandes.', 'Déterminer le sexe à partir d’un caryotype.'],
    prerequis: ['Chromosomes et noyau (cours, partie 3).'],
    problematique: 'Que nous apprennent les chromosomes d’une cellule sur une personne ?',
    hypotheses: ['Les chromosomes vont par deux.', 'Une paire est différente chez l’homme et chez la femme.'],
    materiel: { virtuel: ['Atelier 3D « D’où viennent nos ressemblances ? » : famille, arbre, transfert de noyau, caryotype, gène.'], reel: ['Photocopie de chromosomes à découper', 'Ciseaux, colle, feuille numérotée de 1 à 23'] },
    securite: ['Ciseaux : couper assis, les passer par le manche.', 'Les familles étudiées sont inventées ; personne n’est obligé de parler de la sienne.'],
    protocole: ['Compter les chromosomes de la photocopie.', 'Les découper et les ranger du plus grand au plus petit.', 'Former les paires : même taille, mêmes bandes, centre à la même place.', 'Coller les paires et repérer la 23e.', 'Conclure sur le nombre de chromosomes et le sexe.'],
    tableau: tableau('Comparaison des caryotypes', ['Caryotype', 'Nombre de chromosomes', '23e paire', 'Conclusion'], ['Personne 1', 'Personne 2', 'Personne 3'], ['Personne 1 : 46, XX, femme.', 'Personne 2 : 46, XY, homme.', 'Personne 3 : 47, trois chromosomes 21, trisomie 21.']),
    observations: ['Note la différence de taille entre X et Y.', 'Note les paires difficiles à former.'],
    questions: [qr('Peut-on lire la couleur des yeux sur un caryotype ?', 'Non : les gènes sont trop petits pour être vus ; on ne voit que les chromosomes.'), qr('Pourquoi choisit-on une cellule en division ?', 'Les chromosomes sont alors épais et visibles.')],
    conclusion: 'Une cellule humaine contient 46 chromosomes, rangés en 23 paires. La 23e paire est XX chez la femme et XY chez l’homme. Un chromosome en plus se voit sur le caryotype.',
    criteres: ['Les paires sont bien formées et numérotées.', 'Le sexe est justifié par la 23e paire.'],
  },
  quiz: [
    quiz('L’information héréditaire se trouve dans :', ['la membrane', 'le cytoplasme', 'le noyau'], 2, 'Elle est portée par les chromosomes du noyau.'),
    quiz('Le sexe de l’enfant dépend :', ['du spermatozoïde', 'de l’ovule', 'de l’alimentation de la mère'], 0, 'Le spermatozoïde porte X ou Y.'),
    quiz('Un gène est :', ['une cellule', 'un morceau de chromosome', 'une maladie'], 1, 'Il porte l’information d’un caractère.'),
  ],
});
