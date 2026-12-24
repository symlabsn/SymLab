// SVT 3e, L2 : Étude de la vision. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(2, 'Étude de la vision', 'Voir net, de loin et de près', {
  objectifs: [
    'Décrire les parties de l’œil et donner leur rôle.',
    'Expliquer comment l’image se forme sur la rétine et ce qui se passe pendant l’accommodation.',
    'Décrire la position de l’image dans un œil myope, hypermétrope, presbyte ou astigmate.',
    'Expliquer comment un verre corrige chaque défaut.',
    'Protéger ses yeux.',
  ],
  prerequis: ['Récepteur, nerf, centre nerveux (L1).', 'Lentilles convergentes et divergentes (physique, P1).'],
  cours: [
    section('1. Les organes de la vision', `Pour voir, il faut trois choses : de la **lumière**, un **œil** qui la reçoit et un **cerveau** qui interprète.

Trajet complet : objet éclairé → œil → **rétine** → **nerf optique** → aire de la vue, à l’arrière du cerveau.

Si un seul maillon manque, on ne voit pas. Une personne dont l’aire de la vue est détruite est aveugle, même avec deux yeux parfaits.

**Autour de l’œil** : l’orbite osseuse, les paupières, les cils et les sourcils protègent ; les larmes nettoient et humidifient ; six petits muscles orientent le globe.`),
    section('2. L’intérieur de l’œil', `Le globe de l’œil a environ 2,4 cm de diamètre. Sa paroi a trois membranes, de l’extérieur vers l’intérieur :

| Membrane | Rôle | À l’avant |
|---|---|---|
| **Sclérotique** | enveloppe blanche et solide | devient la **cornée**, transparente |
| **Choroïde** | nourrit l’œil et arrête la lumière | devient l’**iris**, percé de la **pupille** |
| **Rétine** | sensible à la lumière | s’arrête avant l’iris |

La lumière traverse quatre **milieux transparents**, dans cet ordre :

**cornée → humeur aqueuse → cristallin → humeur vitrée**, puis elle atteint la rétine.

L’humeur aqueuse est liquide comme de l’eau. L’humeur vitrée est une gelée. Le **cristallin** est une lentille convergente souple, tenue par de fins ligaments attachés à un muscle en anneau, le **muscle ciliaire**.`),
    section('3. L’image sur la rétine', `La cornée et le cristallin font converger la lumière : ils se comportent ensemble comme une **lentille convergente**. La vision est **nette** quand l’image se forme exactement **sur la rétine**.

Cette image est **renversée** et très petite. Le cerveau la remet à l’endroit : nous n’en avons pas conscience.

Les cellules sensibles de la rétine changent la lumière en **message nerveux** :
- les **cônes** voient les couleurs et les détails, en pleine lumière ; ils sont surtout au centre, dans la **tache jaune** ;
- les **bâtonnets** voient en gris, dans la pénombre.

Au départ du nerf optique, il n’y a aucune cellule sensible : c’est le **point aveugle**.`),
    section('4. L’iris règle la lumière', `La **pupille** est un trou dans l’iris. Les muscles de l’iris changent son diamètre, par réflexe :
- en plein soleil, elle se ferme jusqu’à environ 2 mm : la rétine est protégée ;
- dans l’obscurité, elle s’ouvre jusqu’à environ 8 mm : plus de lumière entre.

De 2 mm à 8 mm, le diamètre est multiplié par 4 : 8 ÷ 2 = 4. La surface du trou est multipliée par 16 : 4 × 4 = 16. L’œil reçoit alors 16 fois plus de lumière.

La pupille ne fait pas la mise au point : elle règle seulement la quantité de lumière.`),
    section('5. L’accommodation', `**Objet lointain** : la lumière arrive presque parallèle. Le cristallin est **aplati**, le muscle ciliaire est au repos. L’image est sur la rétine.

**Objet proche** : la lumière arrive écartée. Avec le même cristallin, l’image se formerait **derrière** la rétine. Le muscle ciliaire se contracte, le cristallin **se bombe** et devient plus convergent : l’image revient sur la rétine.

Cette déformation du cristallin s’appelle l’**accommodation**. C’est un réflexe, mais c’est un effort : lire longtemps de près fatigue.

**Une limite** : trop près, le cristallin ne peut plus se bomber assez. La plus petite distance de vision nette augmente avec l’âge :

| Âge (ans) | 10 | 20 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|
| Distance minimale (cm), environ | 7 | 10 | 14 | 22 | 50 | 100 |`),
    section('6. Les défauts de la vue', `| Défaut | Cause | Où est l’image ? | Gêne |
|---|---|---|---|
| **Myopie** | œil trop long, trop convergent | **avant** la rétine, de loin | voit mal de loin |
| **Hypermétropie** | œil trop court, pas assez convergent | **derrière** la rétine, de près | voit mal de près, maux de tête |
| **Presbytie** | cristallin moins souple avec l’âge | **derrière** la rétine, de près | éloigne son livre |
| **Astigmatisme** | cornée courbée inégalement | en deux endroits selon le sens des traits | traits flous dans un sens |

La presbytie n’est pas une maladie : elle arrive à tout le monde, vers 40 à 45 ans.

La **cataracte** est différente : le cristallin devient opaque, comme une vitre blanchie. On l’opère en remplaçant le cristallin par une petite lentille artificielle.`),
    section('7. Corriger et protéger', `**Corriger, c’est ramener l’image sur la rétine.**
- Myopie : verre **divergent**, mince au centre. Il écarte la lumière et **recule** l’image.
- Hypermétropie : verre **convergent**, épais au centre. Il **avance** l’image.
- Presbytie : verre **convergent**, seulement pour voir de près.
- Astigmatisme : verre **cylindrique**, qui agit dans un seul sens.

**Protéger ses yeux**
- ne jamais regarder le Soleil, un arc à souder ou un laser ;
- lire et écrire avec assez de lumière, à 30 ou 40 cm de la page ;
- regarder au loin quelques instants toutes les 20 minutes devant un écran ;
- se laver les mains et le visage, ne pas partager sa serviette : la conjonctivite et le trachome sont contagieux ;
- manger des aliments riches en vitamine A (mangue, papaye, carotte, feuilles vertes, foie, huile de palme rouge) ;
- ne mettre dans l’œil aucun produit sans avis médical, et consulter dès que la vue baisse.`),
    section('8. Méthode et erreurs fréquentes', `**Trouver un défaut à partir d’un schéma** : 1) l’objet est-il loin ou près ? 2) L’image est-elle avant, sur ou derrière la rétine ? 3) Avant, l’œil converge trop : myopie. Derrière, il ne converge pas assez : hypermétropie ou presbytie. 4) Choisir le verre qui fait l’effet contraire.

**Un moyen de retenir** : l’œil **my**ope est trop **long** et voit mal de **loin**.

**À ne pas confondre**
- L’**iris** est coloré ; la **pupille** est un trou, noir parce que l’intérieur de l’œil est sombre.
- L’**iris** règle la lumière, le **cristallin** fait la mise au point.
- Presbyte et hypermétrope voient mal de près, mais pour deux raisons différentes : l’un a un cristallin raide, l’autre un œil trop court.
- Le **point aveugle** n’est pas une maladie : tout le monde en a un dans chaque œil.`),
  ],
  essentiel: [
    retenir('propriete', 'Trajet de la lumière', 'Cornée, humeur aqueuse, cristallin, humeur vitrée, puis rétine.'),
    retenir('propriete', 'Vision nette', 'L’image doit se former exactement sur la rétine ; le nerf optique conduit ensuite le message au cerveau.'),
    retenir('definition', 'Accommodation', 'Le cristallin se bombe pour garder l’image sur la rétine quand l’objet est proche.'),
    retenir('propriete', 'Pupille', 'Elle se ferme à la lumière et s’ouvre dans l’obscurité.'),
    retenir('propriete', 'Corrections', 'Myopie : verre divergent. Hypermétropie et presbytie : verre convergent. Astigmatisme : verre cylindrique.'),
  ],
  visualisations: [
    labo('point-aveugle', 'Trouve ton point aveugle', 'Ferme l’œil gauche, fixe la croix avec l’œil droit à environ 30 cm de l’écran, puis éloigne lentement le ballon.'),
    labo('oeil', 'Où se forme l’image ?', 'Change la longueur de l’œil et la distance de l’objet, puis choisis le verre qui ramène l’image sur la rétine.'),
    ordre('Le trajet de la lumière', 'Remets dans l’ordre ce que la lumière traverse, de l’extérieur vers le cerveau.', ['Cornée', 'Humeur aqueuse', 'Pupille, au centre de l’iris', 'Cristallin', 'Humeur vitrée', 'Rétine', 'Nerf optique']),
    tri('Quel défaut de la vue ?', 'Associe chaque phrase au défaut qui correspond.', [['myopie', 'Myopie'], ['hyper', 'Hypermétropie'], ['presby', 'Presbytie'], ['astig', 'Astigmatisme']], [
      ['Œil trop long', 'myopie', 'L’image des objets lointains se forme avant la rétine.'],
      ['Œil trop court', 'hyper', 'L’image des objets proches se forme derrière la rétine.'],
      ['Le cristallin perd sa souplesse avec l’âge', 'presby', 'Il ne se bombe plus assez de près.'],
      ['Corrigé par un verre divergent', 'myopie', 'Le verre divergent recule l’image.'],
      ['Corrigé par un verre cylindrique', 'astig', 'Il agit dans un seul sens.'],
      ['« Je tiens mon journal à bout de bras »', 'presby', 'La distance minimale de vision nette a augmenté.'],
      ['Les traits verticaux sont nets, les horizontaux sont flous', 'astig', 'La cornée n’a pas la même courbure dans tous les sens.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter un schéma', 'Sur un schéma, la lumière d’un arbre lointain converge 1 mm avant la rétine. Quel est le défaut, et comment le corriger ?', ['L’objet est lointain : le cristallin est au repos.', 'L’image est avant la rétine : l’œil converge trop, ou il est trop long. C’est une myopie.', 'Il faut reculer l’image, donc écarter un peu la lumière avant l’œil.'], 'L’œil est myope. Un verre divergent ramène l’image sur la rétine.'),
    exemple('Lire une courbe d’âge', 'À 20 ans, la distance minimale de vision nette est de 10 cm ; à 50 ans, elle est de 50 cm. Explique la différence.', ['De près, l’œil doit accommoder : le cristallin se bombe.', 'Avec l’âge, le cristallin perd sa souplesse et se bombe moins.', 'L’objet doit donc être plus loin pour que l’image reste sur la rétine.'], 'La distance est 5 fois plus grande : 50 ÷ 10 = 5. C’est la presbytie ; un verre convergent aide à lire de près.'),
    exemple('Relier un accident à un organe', 'Après un choc à la tête, un homme ne voit plus de l’œil droit. Le médecin trouve un œil droit intact, et l’œil gauche voit bien. Quel organe est sans doute abîmé ?', ['L’œil droit est sain : la lumière arrive bien sur la rétine.', 'L’œil gauche voit : l’aire de la vue du cerveau fonctionne.', 'Il reste le conducteur qui relie l’œil droit au cerveau.'], 'Le nerf optique droit est coupé ou écrasé : le message nerveux n’arrive plus au cerveau.'),
  ],
  exercices: [
    choix(1, 'La membrane sensible à la lumière est :', ['la sclérotique', 'la choroïde', 'la rétine'], 2, 'La **rétine** contient les cellules sensibles, cônes et bâtonnets.'),
    choix(1, 'La mise au point est faite par :', ['la pupille', 'le cristallin', 'la sclérotique'], 1, 'Le **cristallin** se bombe ou s’aplatit ; la pupille règle seulement la quantité de lumière.'),
    choix(1, 'Quand on passe de l’ombre au plein soleil, la pupille :', ['s’ouvre', 'se ferme', 'ne change pas'], 1, 'Elle **se ferme**, par réflexe, pour protéger la rétine.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) L’œil est un organe des sens. b) La pupille est un disque noir. c) L’humeur vitrée est transparente. d) Le nerf optique fabrique les images.', 'a) Vrai.', 'b) Faux : la pupille est un **trou** dans l’iris.', 'c) Vrai : la lumière la traverse.', 'd) Faux : le nerf optique **conduit** le message ; c’est le cerveau qui voit.'),
    libre(1, 'Cite les quatre milieux transparents de l’œil dans l’ordre où la lumière les traverse.', 'La cornée, l’humeur aqueuse, le cristallin, l’humeur vitrée.'),
    choix(2, 'Un objet se rapproche de l’œil. Pour garder l’image nette, le cristallin doit :', ['s’aplatir', 'se bomber', 'reculer'], 1, 'La lumière arrive plus écartée : le cristallin **se bombe** pour devenir plus convergent.'),
    nombre(2, 'La pupille passe de 2 mm à 6 mm de diamètre. Par combien la surface du trou est-elle multipliée ?', 9, null, '6 ÷ 2 = 3 : le diamètre est multiplié par 3.', 'La surface est multipliée par 3 × 3 = **9**.'),
    libre(2, 'Dans une classe, Awa est myope, Ousmane est hypermétrope, et aucun n’a de lunettes. Où les placer ? Que faire ensuite ?', 'Awa voit net de près : on la place **devant**, près du tableau.', 'Ousmane voit mieux de loin : on le place vers le **fond**.', 'On prévient les familles : tous deux ont besoin d’une consultation et de verres adaptés.'),
    libre(2, 'Un enseignant de 54 ans tient sa feuille à bout de bras pour la lire. Nomme son trouble, explique-le et donne sa correction.', 'C’est la **presbytie** : son cristallin a perdu sa souplesse et ne se bombe plus assez.', 'En éloignant la feuille, il demande moins d’effort à son œil.', 'Des verres **convergents**, à porter seulement pour lire. On ne guérit pas de la presbytie, mais on la corrige très bien.'),
    libre(3, 'Deux verres sont posés sur un livre. Le verre A grossit les lettres ; le verre B les rend plus petites. Lequel convient à un myope ? Justifie.', 'Le verre A grossit : il est **convergent**. Le verre B rapetisse : il est **divergent**.', 'L’œil myope converge trop : il lui faut le verre **B**, qui écarte la lumière et recule l’image jusqu’à la rétine.'),
    libre(3, 'Un œil de bœuf est ouvert. On remplace le cristallin par une bille de verre rigide de même forme. Que verrait l’animal de loin et de près ?', 'De loin, l’image se formerait bien sur la rétine : la vision serait nette.', 'De près, la bille ne peut pas se bomber : il n’y a plus d’accommodation, l’image se formerait derrière la rétine et serait floue.', 'C’est ce qui arrive après une opération de la cataracte : il faut souvent des lunettes pour lire.'),
    libre(3, 'Dans une rue sombre, tu ne distingues pas la couleur d’un boubou, mais tu vois sa forme. Explique avec les mots pupille, cônes et bâtonnets.', 'La **pupille** s’ouvre au maximum, mais il y a trop peu de lumière pour les **cônes**, qui voient les couleurs.', 'Les **bâtonnets**, plus sensibles, travaillent seuls : ils donnent une image en gris.'),
  ],
  questions: [
    qr('Pourquoi la pupille est-elle noire ?', 'C’est un trou : la lumière qui entre est absorbée par le fond sombre de l’œil et ressort très peu.'),
    qr('Pourquoi ne remarque-t-on pas son point aveugle ?', 'L’autre œil voit cette zone, et le cerveau complète l’image.'),
    qr('Les lunettes abîment-elles les yeux ?', 'Non. Des verres adaptés soulagent l’œil. Ce sont les lunettes d’une autre personne, mal adaptées, qui fatiguent.'),
    qr('Pourquoi les yeux de la chèvre ou du chat brillent-ils la nuit ?', 'Derrière leur rétine, une couche brillante renvoie la lumière : ils la reçoivent deux fois et voient mieux dans la pénombre. Le bœuf en a une aussi, on la voit pendant la dissection.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Voir net, de loin et de près',
    objectif: 'Ouvrir un œil, faire la mise au point, puis corriger la vue de plusieurs personnes.',
    consignes: ['Poste 1 : fais les sept gestes de la dissection et touche chaque pièce.', 'Poste 2 : regarde le baobab, puis le téléphone ; règle le cristallin ; change l’âge et la lumière.', 'Poste 3 : reçois les patients, fais les trois tests, propose un diagnostic et un verre.'],
    questions: [qr('Que montre le cristallin posé sur le journal ?', 'Il grossit les lettres : c’est une lentille convergente.'), qr('Pourquoi tester de loin et de près ?', 'Un même patient peut voir net dans un cas et flou dans l’autre : c’est ce qui sépare la myopie des autres défauts.')],
  },
  fiche: {
    titre: 'TP : dissection de l’œil et mise au point',
    objectifs: ['Reconnaître les parties de l’œil.', 'Montrer le rôle du cristallin.', 'Relier un défaut à un verre correcteur.'],
    prerequis: ['Lentille convergente et divergente.', 'Rôle d’un récepteur et d’un nerf.'],
    problematique: 'Comment une image nette se forme-t-elle au fond de l’œil ?',
    hypotheses: ['La pupille fait la mise au point.', 'Le cristallin change de forme.', 'La rétine se déplace.'],
    materiel: { virtuel: ['Atelier 3D « Voir net, de loin et de près » : œil de bœuf, œil agrandi, rail, patients, verres.'], reel: ['Un œil de bœuf ou de mouton frais, acheté chez le boucher', 'Bac, ciseaux à bouts ronds, pince, gants, papier journal', 'Une loupe, une bougie et une feuille blanche'] },
    securite: ['Gants et lavage des mains au savon ; un seul élève coupe à la fois.', 'Emballer et jeter les restes, puis nettoyer la table à l’eau de Javel diluée.', 'Ne jamais regarder le Soleil avec une loupe.'],
    protocole: ['Ôter la graisse et repérer le nerf optique.', 'Découper la cornée et observer le liquide qui s’écoule.', 'Retirer l’iris, puis le cristallin ; poser le cristallin sur une page de journal.', 'Couper le globe en deux et vider l’humeur vitrée.', 'Soulever la rétine et chercher le point où elle reste accrochée.', 'Avec la loupe, former sur la feuille l’image de la bougie ; noter son sens.', 'Dans l’atelier, régler le cristallin de loin puis à 25 cm, et comparer trois patients.'],
    tableau: tableau('Les parties de l’œil', ['Partie', 'Aspect', 'Transparente ?', 'Rôle'], ['Cornée', 'Iris', 'Cristallin', 'Humeur vitrée', 'Rétine'], ['Cornée : bombée, transparente, laisse entrer la lumière.', 'Iris : anneau coloré, opaque, règle la lumière.', 'Cristallin : lentille souple, transparente, fait la mise au point.', 'Humeur vitrée : gelée transparente, garde la forme du globe.', 'Rétine : voile rosé, crée le message nerveux.']),
    observations: ['Compare la taille des lettres sous le cristallin et à côté.', 'Note la forme de la pupille du bœuf et compare avec la tienne.'],
    questions: [qr('Pourquoi l’image de la bougie est-elle renversée ?', 'Les rayons se croisent dans la lentille : le haut arrive en bas. C’est pareil sur la rétine.'), qr('Pourquoi la rétine reste-t-elle accrochée en un point ?', 'C’est là que ses fibres se rassemblent pour former le nerf optique.')],
    conclusion: 'La lumière traverse les milieux transparents et forme une image renversée sur la rétine. Le cristallin fait la mise au point en changeant de forme. Quand l’image se forme avant ou derrière la rétine, un verre bien choisi l’y ramène.',
    criteres: ['Les gestes sont faits dans l’ordre et avec soin.', 'Le dessin a un titre et des légendes.', 'Chaque verre est justifié par la position de l’image.'],
  },
  quiz: [
    quiz('Dans un œil myope, l’image d’un objet lointain se forme :', ['sur la rétine', 'avant la rétine', 'derrière la rétine'], 1, 'L’œil est trop long, ou trop convergent.'),
    quiz('L’accommodation est une déformation :', ['de la cornée', 'du cristallin', 'de la rétine'], 1, 'Le cristallin se bombe pour voir de près.'),
    quiz('La presbytie est due :', ['à un microbe', 'au vieillissement du cristallin', 'à un œil trop long'], 1, 'Le cristallin perd sa souplesse avec l’âge.'),
    quiz('Le point aveugle est la zone :', ['où part le nerf optique', 'la plus sensible aux couleurs', 'percée au centre de l’iris'], 0, 'Il n’y a pas de cellules sensibles à cet endroit.'),
    quiz('Un verre qui corrige l’hypermétropie est :', ['divergent', 'convergent', 'plat'], 1, 'Il avance l’image, qui se formait derrière la rétine.'),
  ],
});
