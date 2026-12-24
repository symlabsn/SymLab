// SVT 3e, L15 : La chronologie en géologie. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(15, 'La chronologie en géologie', 'Lire l’âge des roches', {
  objectifs: [
    'Énoncer et utiliser les principes de la chronologie relative : superposition, recoupement, identité paléontologique.',
    'Remettre dans l’ordre les événements visibles sur une coupe géologique.',
    'Expliquer ce qu’est la période d’un élément radioactif.',
    'Calculer un âge au carbone 14 dans un cas simple.',
    'Citer les grandes ères et les grands événements de l’histoire de la Terre et de la vie.',
  ],
  prerequis: ['Dépôt des sédiments, couches et fossiles (5e).', 'Plis, failles et chaînes de montagnes (L12).', 'Granite, basalte et roches métamorphiques (4e, L13).'],
  cours: [
    section('1. Deux façons de donner un âge', `La **chronologie** est l’étude de l’ordre et de la date des événements.

Imagine une famille. On peut dire : « Awa est née avant Modou ». On peut aussi dire : « Awa est née en 1998 ». En géologie, c’est pareil.

| | Chronologie **relative** | Chronologie **absolue** |
|---|---|---|
| Question | Qui est le plus vieux ? | Quel âge exact ? |
| Réponse | un **ordre** : avant, après | un **nombre** d’années |
| Méthode | observer les couches et les fossiles | mesurer des atomes radioactifs |
| Unité | aucune | l’année, ou le **million d’années (Ma)** |

Les deux méthodes se complètent : la première range les événements, la seconde leur donne une date.`),
    section('2. Le principe de superposition', `Les sédiments se déposent au fond de l’eau, à plat, **les uns sur les autres**. Pour qu’une couche se dépose, il faut que celle du dessous existe déjà.

**Principe de superposition** : une couche est **plus récente que celle qu’elle recouvre**, et plus ancienne que celle qui la recouvre.

**Exemple.** Dans un puits, on traverse d’abord un sable, puis un calcaire, puis une argile. L’argile est la plus ancienne, le sable est le plus récent.

**Attention.** Ce principe n’est vrai que si les couches n’ont **pas été renversées**. Dans une chaîne de montagnes, un grand pli peut retourner des couches : la plus ancienne se retrouve alors au-dessus.`),
    section('3. Le principe de recoupement', `Pour couper un pain, il faut d’abord avoir un pain. De même, une cassure ne peut couper qu’une roche qui existe déjà.

**Principe de recoupement** : un événement géologique est **plus récent que ce qu’il coupe ou déforme**.

| Événement | Ce qu’il touche | Conclusion |
|---|---|---|
| une **faille** | elle coupe et décale des couches | elle est plus récente que ces couches |
| un **pli** | il déforme des couches | il est plus récent que ces couches |
| un **granite** ou un **filon** | il traverse des roches et les cuit | il est plus récent que ces roches |
| une **surface d’érosion** | elle tranche des couches, des plis, des failles | elle est plus récente que tout ce qu’elle tranche |

**Un bon indice : la cuisson.** Autour d’un granite, les roches déjà présentes ont été cuites. Une couche posée sur le granite et **non cuite** s’est déposée après lui.`),
    section('4. Les fossiles, des repères', `Un **fossile** est le reste ou la trace d’un être vivant conservé dans une roche. Les espèces apparaissent, puis disparaissent, et ne reviennent jamais.

**Principe d’identité paléontologique** : deux couches qui contiennent les **mêmes fossiles stratigraphiques** ont le **même âge**, même si elles sont éloignées et faites de roches différentes.

**Un bon fossile stratigraphique** a trois qualités :
1. l’espèce a vécu **peu de temps** à l’échelle géologique ;
2. elle a vécu dans de **vastes régions** ;
3. ses fossiles sont **nombreux** et faciles à reconnaître.

| Fossile | Quand ? | Bon repère ? |
|---|---|---|
| Trilobites | Paléozoïque | oui |
| Ammonites | Mésozoïque | oui |
| Nummulites | début du Cénozoïque | oui |
| Cœlacanthe | depuis 400 Ma, encore vivant | non |

Le **cœlacanthe** est un poisson que l’on croyait disparu avec les dinosaures. En 1938, des pêcheurs en ont ramené un vivant, au large de l’Afrique du Sud. On le surnomme « fossile vivant ».

Les fossiles racontent aussi la dérive des continents. Le **mésosaure**, petit reptile d’eau, n’est connu qu’en Afrique et en Amérique du Sud : il vivait là quand ces continents étaient encore réunis.`),
    section('5. La radioactivité, une horloge', `Certains atomes sont instables : un jour, ils se transforment tout seuls en un autre atome, en émettant un rayonnement. On dit qu’ils sont **radioactifs**.

- On ne peut pas prévoir **quand** un atome précis va se transformer : c’est le hasard.
- Mais pour un très grand nombre d’atomes, la **moitié** se transforme toujours pendant la même durée.

**La période radioactive** (ou demi-vie) est la durée au bout de laquelle la **moitié** des atomes radioactifs s’est transformée.

| Nombre de périodes | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Part restante | 100 % | 50 % | 25 % | 12,5 % | 6,25 % |

Ni la chaleur, ni la pression, ni l’eau ne changent cette durée. C’est donc une excellente horloge.`),
    section('6. Dater au carbone 14, et bien plus loin', `**Le carbone 14.** Tous les êtres vivants en contiennent un peu, car ils mangent et échangent du carbone avec l’air. À leur mort, ils n’en reçoivent plus : le carbone 14 diminue de moitié tous les **5 730 ans**.

**Méthode** : on mesure la part de carbone 14 qui reste, on en déduit le nombre de périodes, puis on multiplie par 5 730 ans.

**Limite.** Après 50 000 ans environ, il en reste trop peu. Le carbone 14 sert à dater du bois, du charbon, des os, des coquillages récents. Il ne sert **pas** à dater un dinosaure.

**Pour les roches anciennes**, on utilise d’autres atomes, à période bien plus longue :

| Atome radioactif | Période | Ce qu’on date |
|---|---|---|
| carbone 14 | 5 730 ans | restes d’êtres vivants, jusqu’à 50 000 ans |
| potassium 40 | 1,25 milliard d’années | roches volcaniques |
| uranium 238 | 4,47 milliards d’années | très vieilles roches magmatiques |

On date surtout des **roches magmatiques**. Une couche sédimentaire est alors datée par **encadrement** : si elle se trouve entre deux cendres volcaniques de 88 Ma et de 92 Ma, elle a entre 88 et 92 Ma.

C’est ainsi que l’on connaît l’âge de la Terre : environ **4,56 milliards d’années**.`),
    section('7. L’échelle des temps géologiques', `Les géologues ont découpé l’histoire de la Terre en grandes parties. Les limites correspondent à de **grandes crises** : beaucoup d’espèces y disparaissent en même temps.

| Partie | Dates | Grands événements |
|---|---|---|
| **Précambrien** | 4 600 à 540 Ma | formation de la Terre, premières bactéries (3 500 Ma), oxygène dans l’air (2 400 Ma) |
| **Paléozoïque** (ère primaire) | 540 à 252 Ma | animaux à coquille, trilobites, premiers poissons, premières forêts ; la Pangée se forme |
| **Mésozoïque** (ère secondaire) | 252 à 66 Ma | dinosaures, ammonites, premiers oiseaux ; l’Atlantique s’ouvre |
| **Cénozoïque** (ères tertiaire et quaternaire) | 66 Ma à aujourd’hui | mammifères, nummulites, Himalaya ; premiers humains en Afrique |

**Au Sénégal, trois âges très différents**
- Les roches de la région de **Kédougou** sont parmi les plus anciennes du pays : plus de 2 000 Ma, au Précambrien.
- Les falaises de **Popenguine** et du cap de Naze datent de la fin du Mésozoïque, il y a environ 70 Ma.
- Les roches volcaniques des **Mamelles**, à Dakar, datent du Quaternaire, la période la plus récente.

**L’être humain est très récent.** Toumaï, découvert au Tchad, a environ 7 Ma. Notre espèce, *Homo sapiens*, a environ 300 000 ans. Si l’histoire de la Terre durait un an, notre espèce apparaîtrait le 31 décembre, vers 23 h 25.`),
    section('8. Méthode et erreurs fréquentes', `**Raconter une coupe géologique**
1. Repère les couches et range-les, de la plus ancienne (en bas) à la plus récente.
2. Pour chaque faille, pli, granite ou filon, demande-toi : qu’est-ce qu’il **coupe** ? qu’est-ce qui **ne** l’est **pas** ?
3. Place l’événement **après** ce qu’il coupe et **avant** ce qu’il ne coupe pas.
4. Écris la liste, en citant chaque fois le **principe** utilisé.

**Calculer un âge au carbone 14**
1. Pars de 100 % et divise par 2 jusqu’à la part mesurée.
2. Compte les divisions : c’est le nombre de périodes.
3. Multiplie par 5 730 ans.

**À ne pas confondre**
- **Même roche** et **même âge** : deux calcaires peuvent avoir des âges très différents. Seuls les fossiles ou une datation permettent de conclure.
- **Relative** et **absolue** : la première donne un ordre, la seconde un nombre d’années.
- Après **deux** périodes, il ne reste pas zéro atome, mais **un quart**.`),
  ],
  essentiel: [
    retenir('propriete', 'Superposition', 'Une couche est plus récente que celle qu’elle recouvre, si les couches n’ont pas été renversées.'),
    retenir('propriete', 'Recoupement', 'Une faille, un pli, un granite, une érosion sont plus récents que ce qu’ils coupent ou déforment.'),
    retenir('propriete', 'Identité paléontologique', 'Deux couches qui contiennent les mêmes fossiles stratigraphiques ont le même âge.'),
    retenir('definition', 'Période radioactive', 'Durée au bout de laquelle la moitié des atomes radioactifs s’est transformée : 5 730 ans pour le carbone 14.'),
    retenir('definition', 'Ères géologiques', 'Précambrien, Paléozoïque (dès 540 Ma), Mésozoïque (dès 252 Ma), Cénozoïque (dès 66 Ma). La Terre a 4,56 milliards d’années.'),
  ],
  visualisations: [
    labo('avant', 'Qui est arrivé en premier ?', 'Choisis une situation, puis touche l’élément le plus ancien. Le principe utilisé s’affiche.'),
    labo('moitie', 'La moitié, puis la moitié', 'Fais avancer le temps et lis la part d’atomes restants. Change d’atome : la durée change, pas la courbe.'),
    ordre('De la Terre à nous', 'Range ces événements du plus ancien au plus récent.', ['Formation de la Terre', 'Premières bactéries', 'Premiers trilobites', 'Premières forêts', 'Premiers dinosaures', 'Disparition des dinosaures', 'Premiers Homo sapiens']),
    tri('Relative ou absolue ?', 'Classe chaque phrase selon la chronologie utilisée.', [['rel', 'Relative'], ['abs', 'Absolue']], [
      ['Le grès recouvre l’argile : il est plus récent', 'rel', 'On donne un ordre, grâce à la superposition.'],
      ['Ce charbon de bois a 11 460 ans', 'abs', 'On donne un nombre d’années, grâce au carbone 14.'],
      ['La faille coupe le calcaire : elle est plus récente', 'rel', 'C’est le principe de recoupement.'],
      ['Ce granite a 2 100 millions d’années', 'abs', 'L’âge est mesuré avec l’uranium.'],
      ['Ces deux couches à ammonites ont le même âge', 'rel', 'C’est l’identité paléontologique : aucun nombre d’années.'],
      ['La cendre volcanique a 90 millions d’années', 'abs', 'L’âge est mesuré avec le potassium 40.'],
      ['Le filon traverse les plis : il est plus récent', 'rel', 'On compare deux événements.'],
    ]),
  ],
  exemples: [
    exemple('Raconter une coupe', 'Trois couches A, B et C sont empilées, A en bas. Une faille F coupe A, B et C. Une couche D recouvre le tout et n’est pas coupée. Donne l’ordre des événements.', ['Superposition : A est plus ancienne que B, et B plus ancienne que C.', 'Recoupement : F coupe C, donc F est plus récente que C.', 'D n’est pas coupée : elle s’est déposée après F.'], 'Ordre : **A, B, C, faille F, D**.'),
    exemple('Dater un charbon', 'Dans un ancien foyer, un charbon de bois ne contient plus que 25 % de son carbone 14. Quel est son âge ?', ['100 % → 50 % → 25 % : la part a été divisée deux fois par 2.', 'Deux périodes ont donc passé.', '2 × 5 730 = 11 460.'], 'Le charbon a environ **11 460 ans**. Les personnes qui ont allumé ce feu vivaient à la préhistoire.'),
    exemple('Comparer deux forages', 'Un forage près de Thiès traverse un calcaire à nummulites. Un autre, à 60 km, traverse une argile à nummulites de la même espèce. Que peut-on dire de ces deux couches ?', ['Les roches sont différentes : cela ne dit rien sur l’âge.', 'Les nummulites sont de bons fossiles stratigraphiques : elles ont vécu peu de temps et dans de vastes régions.'], 'Les deux couches ont le **même âge** : c’est le principe d’identité paléontologique. À cette époque, la mer déposait du calcaire à un endroit et de la boue à l’autre.'),
  ],
  exercices: [
    choix(1, 'Dans un empilement de couches non renversées, la plus récente est :', ['en bas', 'en haut', 'la plus dure'], 1, 'Les sédiments se déposent les uns **sur** les autres.'),
    choix(1, 'Une faille qui coupe trois couches est :', ['plus ancienne qu’elles', 'du même âge', 'plus récente qu’elles'], 2, 'C’est le **principe de recoupement**.'),
    choix(1, 'L’ère des dinosaures et des ammonites est :', ['le Précambrien', 'le Mésozoïque', 'le Cénozoïque'], 1, 'Le **Mésozoïque**, ou ère secondaire, va de 252 à 66 millions d’années.'),
    libre(1, 'Définis : chronologie relative, chronologie absolue, fossile stratigraphique.', '**Chronologie relative** : elle range les événements les uns par rapport aux autres, sans donner de date.', '**Chronologie absolue** : elle donne un âge en années, par exemple grâce à la radioactivité.', '**Fossile stratigraphique** : fossile d’une espèce qui a vécu peu de temps et dans de vastes régions. Il permet de dater une couche.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) Deux calcaires ont forcément le même âge. b) Un granite qui a cuit une argile est plus récent qu’elle. c) Après deux périodes, il ne reste plus d’atomes radioactifs. d) Le carbone 14 permet de dater un os de 3 000 ans.', 'a) Faux : la nature de la roche ne donne pas l’âge. Il faut des **fossiles** ou une mesure.', 'b) Vrai : l’argile était déjà là.', 'c) Faux : il en reste **un quart**.', 'd) Vrai : 3 000 ans, c’est bien moins que 50 000 ans.'),
    nombre(2, 'Un échantillon contient 8 000 atomes radioactifs. Combien en reste-t-il en moyenne après trois périodes ?', 1000, 'atomes', '8 000 ÷ 2 = 4 000 ; 4 000 ÷ 2 = 2 000 ; 2 000 ÷ 2 = **1 000**.'),
    nombre(2, 'Un morceau de bois ne contient plus que 12,5 % de son carbone 14. Quel est son âge, en années ?', 17190, 'ans', '100 → 50 → 25 → 12,5 : **trois** périodes.', '3 × 5 730 = **17 190** ans.'),
    nombre(2, 'On représente l’histoire de la Terre sur une corde : 1 cm vaut 1 million d’années. À combien de mètres d’aujourd’hui place-t-on la fin des trilobites, il y a 252 millions d’années ?', 2.52, 'm', '252 millions d’années correspondent à 252 cm.', '252 cm = **2,52** m.'),
    choix(2, 'Pourquoi le cœlacanthe est-il un mauvais fossile stratigraphique ?', ['il est trop petit', 'ce groupe existe depuis très longtemps', 'il vit en mer'], 1, 'Ce groupe de poissons vit depuis environ **400 millions d’années** : le trouver dans une couche ne donne pas de date précise.'),
    libre(3, 'Une coupe montre : des couches A, B et C plissées ; une surface d’érosion S qui tranche les plis ; une couche D horizontale posée sur S ; un filon de basalte V qui traverse tout, y compris D. Raconte l’histoire dans l’ordre et cite le principe utilisé à chaque étape.', '1. Dépôt de **A, puis B, puis C** : superposition.', '2. **Plissement** : il déforme A, B et C, donc il est plus récent (recoupement).', '3. **Érosion S** : elle tranche les plis (recoupement).', '4. Dépôt de **D** sur S : superposition. D n’est pas plissée.', '5. **Filon V** : il traverse D, il est donc le plus récent (recoupement).'),
    libre(3, 'Une couche à ammonites se trouve entre deux cendres volcaniques. La cendre du dessous a 95 millions d’années, celle du dessus 91 millions d’années. Que sais-tu de l’âge de la couche ? Pourquoi ne l’a-t-on pas datée directement ?', 'Superposition : la couche est plus récente que la cendre du dessous et plus ancienne que celle du dessus. Elle a donc **entre 91 et 95 millions d’années**.', 'Une roche sédimentaire est faite de grains arrachés à des roches plus vieilles : dater ces grains donnerait l’âge des roches d’origine, pas celui du dépôt.', 'On combine ici chronologie **relative** et **absolue**.'),
    libre(3, 'Les fossiles de mésosaures, vieux d’environ 280 millions d’années, ne se trouvent qu’au sud de l’Afrique et en Amérique du Sud. Cet animal ne pouvait pas traverser un océan. Comment l’expliques-tu ?', 'Il y a 280 millions d’années, l’Afrique et l’Amérique du Sud étaient **réunies** : les mésosaures vivaient dans les mêmes eaux.', 'L’océan Atlantique s’est ouvert plus tard, au Mésozoïque, et a séparé les couches qui contiennent leurs fossiles.', 'C’est un argument de la **dérive des continents**, étudiée dans la leçon 12.'),
  ],
  questions: [
    qr('Comment sait-on que la période du carbone 14 n’a pas changé ?', 'On a daté au carbone 14 des bois dont on connaît l’âge en comptant les cernes des arbres. Les deux résultats concordent, après une petite correction.'),
    qr('Peut-on dater directement une couche de grès ?', 'Difficilement. Ses grains sont plus vieux que le dépôt. On date plutôt une roche volcanique placée juste au-dessous ou juste au-dessus.'),
    qr('Pourquoi les noms des ères se terminent-ils par « zoïque » ?', 'Du grec zôon, « animal ». Paléozoïque : animaux anciens ; Mésozoïque : du milieu ; Cénozoïque : récents.'),
    qr('Que s’est-il passé il y a 66 millions d’années ?', 'Un gros astéroïde a frappé la Terre, au moment où de grandes éruptions avaient lieu en Inde. Les dinosaures ont disparu, sauf les oiseaux, ainsi que les ammonites et beaucoup d’autres espèces.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Lire l’âge des roches',
    objectif: 'Reconstituer l’histoire d’un terrain, relier des couches éloignées et dater des échantillons.',
    consignes: ['Poste 1 : range les événements d’une coupe, vérifie, puis regarde le film.', 'Poste 2 : fouille deux falaises et relie les couches de même âge.', 'Poste 3 : compte les atomes restants à chaque période, puis date un charbon et un os.', 'Poste 4 : place les grands événements sur une corde de 46 m.'],
    questions: [qr('Comment sais-tu que la faille de la première coupe est plus ancienne que la couche D ?', 'La faille coupe A, B et C, mais elle s’arrête sous D. La couche D s’est donc déposée après.'), qr('Pourquoi deux élèves qui lancent la même expérience de hasard ne trouvent-ils pas exactement la moitié ?', 'Chaque atome se transforme au hasard. Avec peu d’atomes, on s’écarte un peu de la moitié. Avec des milliards d’atomes, l’écart devient invisible.')],
  },
  fiche: {
    titre: 'TP : une horloge avec des pièces de monnaie',
    objectifs: ['Modéliser la désintégration radioactive.', 'Tracer une courbe.', 'Utiliser la courbe pour trouver un âge.'],
    prerequis: ['Savoir ce qu’est une période radioactive.', 'Savoir placer des points sur un graphique.'],
    problematique: 'Comment le hasard peut-il donner une horloge fiable ?',
    hypotheses: ['Toutes les pièces disparaissent en même temps.', 'Environ la moitié des pièces disparaît à chaque lancer.', 'Le nombre de pièces enlevées est toujours le même.'],
    materiel: { virtuel: ['Atelier 3D « Lire l’âge des roches » : bloc de terrain, falaises à fossiles, cuve de 400 atomes, corde du temps.'], reel: ['100 pièces de monnaie identiques, ou 100 jetons marqués d’un côté', 'Une boîte avec un couvercle', 'Une feuille de papier millimétré', 'Un crayon et une règle'] },
    securite: ['Compter les pièces avant et après la séance.', 'Se laver les mains après avoir manipulé des pièces.'],
    protocole: ['Mettre les 100 pièces dans la boîte et la secouer.', 'Verser les pièces sur la table : ce lancer représente une période.', 'Retirer toutes les pièces tombées sur « pile » : ces atomes se sont transformés.', 'Compter et noter les pièces restantes.', 'Recommencer avec les pièces restantes, jusqu’à six lancers.', 'Tracer le nombre de pièces restantes selon le numéro du lancer.', 'Réunir les résultats de tous les groupes et tracer la courbe de la classe.'],
    tableau: tableau('Pièces restantes', ['Lancer', 'Pièces restantes (mon groupe)', 'Moyenne de la classe', 'Valeur attendue'], ['0', '1', '2', '3', '4', '5', '6'], ['0 : 100 pièces.', '1 : environ 50.', '2 : environ 25.', '3 : environ 12.', '4 : environ 6.', '5 : environ 3.', '6 : 1 ou 2.', 'La moyenne de la classe est plus proche des valeurs attendues que chaque groupe seul.']),
    observations: ['Note si une même pièce aurait pu être prévue à l’avance.', 'Compare ta courbe à celle du groupe voisin.'],
    questions: [qr('Un groupe a caché son numéro de lancer : il lui reste 13 pièces. À quel lancer est-il ?', 'Environ au troisième : 100 → 50 → 25 → 12 ou 13. C’est ainsi que l’on date un échantillon.'), qr('Cite une limite de ce modèle.', 'Il n’y a que 100 pièces, donc le hasard se voit beaucoup. Et un lancer dure quelques secondes, alors qu’une période dure des milliers ou des milliards d’années.')],
    conclusion: 'On ne peut pas prévoir quelle pièce va tomber sur « pile », mais on sait que la moitié environ disparaît à chaque lancer. Les atomes radioactifs font de même : la moitié se transforme à chaque période. En mesurant la part restante, on retrouve le temps écoulé.',
    criteres: ['Le tableau est complet.', 'La courbe descend de moins en moins vite et ses axes sont légendés.', 'Le lien entre lancer et période est expliqué.'],
  },
  quiz: [
    quiz('Le principe de superposition dit qu’une couche est :', ['plus récente que celle qu’elle recouvre', 'plus ancienne que celle qu’elle recouvre', 'du même âge que ses voisines'], 0, 'La couche du dessous était déjà là.'),
    quiz('Un granite traverse et cuit un calcaire. Lequel est le plus ancien ?', ['le granite', 'le calcaire', 'on ne peut pas savoir'], 1, 'Le calcaire existait déjà : c’est le principe de recoupement.'),
    quiz('Après une période radioactive, il reste :', ['rien', 'un quart des atomes', 'la moitié des atomes'], 2, 'C’est la définition de la période.'),
    quiz('La Terre a environ :', ['4,56 millions d’années', '4,56 milliards d’années', '66 millions d’années'], 1, 'Soit 4 560 millions d’années.'),
    quiz('Deux couches éloignées ont le même âge si elles contiennent :', ['les mêmes fossiles stratigraphiques', 'des grains de même taille', 'des roches de même couleur'], 0, 'C’est le principe d’identité paléontologique.'),
  ],
});
