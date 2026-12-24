// SVT 3e, L8 : Le système immunitaire. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(8, 'Le système immunitaire', 'Les gardiens du corps', {
  objectifs: [
    'Citer et situer les organes du système immunitaire.',
    'Distinguer les organes primaires et les organes secondaires.',
    'Déduire le rôle d’un organe à partir d’ablations et de greffes.',
    'Reconnaître les principaux globules blancs et donner leur rôle.',
    'Interpréter une analyse de sang, chez une personne saine et chez une personne infectée.',
  ],
  prerequis: ['La phagocytose, les antigènes et les anticorps (leçon 7).', 'Les cellules du sang (4e).', 'Lire un tableau et comparer des nombres.'],
  cours: [
    section('1. Des indices visibles', `Awa a mal à la gorge depuis deux jours. Elle a de la fièvre. Sous sa mâchoire, elle sent deux boules douloureuses. Le médecin regarde sa gorge : les **amygdales** sont rouges et gonflées. C’est une **angine**.

Les deux boules sont des **ganglions lymphatiques**. D’habitude, ils mesurent moins d’un centimètre et on les sent à peine. Pendant l’infection, ils gonflent.

**Que nous apprennent ces indices ?**
- Certains **organes** réagissent quand un microbe entre dans le corps.
- Ils se trouvent parfois à distance de l’endroit infecté.
- Quand l’infection guérit, ils reprennent leur taille normale.

L’ensemble des organes et des cellules qui défendent le corps s’appelle le **système immunitaire**.

> Un ganglion gonflé n’est pas une maladie : c’est le signe que le corps se défend. S’il reste gros plus de trois semaines, il faut consulter.`),
    section('2. Les organes de défense', `| Organe | Où est-il ? | Son rôle |
|---|---|---|
| **Moelle rouge des os** | dans les os plats (bassin, sternum, côtes) et au bout des os longs | elle **fabrique** tous les globules blancs |
| **Thymus** | derrière le sternum, au-dessus du cœur | les lymphocytes T y deviennent **actifs** |
| **Ganglions lymphatiques** | cou, aisselles, aine, ventre, poitrine | ils **filtrent la lymphe** et retiennent les microbes |
| **Rate** | à gauche, sous les côtes | elle **filtre le sang** |
| **Amygdales** | au fond de la gorge | elles arrêtent les microbes de l’air et des aliments |

La **lymphe** est un liquide clair qui vient des tissus. Elle circule dans de fins vaisseaux, traverse les ganglions, puis rejoint le sang.

Le thymus est gros chez l’enfant. Il diminue à l’âge adulte.

**Attention** : la **moelle rouge** des os n’a rien à voir avec la **moelle épinière**, qui appartient au système nerveux.`),
    section('3. Les cellules de défense', `Les cellules du système immunitaire sont les **globules blancs**, ou **leucocytes**. Au microscope, on les reconnaît à leur noyau, coloré en violet.

| Famille | Cellule | Noyau | Rôle |
|---|---|---|---|
| **Phagocytes** | polynucléaire | en plusieurs lobes | il mange les microbes, le premier sur place |
| **Phagocytes** | monocyte, qui devient **macrophage** dans les tissus | en haricot | il mange les microbes et prévient les lymphocytes |
| **Lymphocytes** | lymphocyte **B** | gros et rond | il fabrique les **anticorps** |
| **Lymphocytes** | lymphocyte **T** | gros et rond | il détruit les cellules infectées et **aide** les autres cellules |

Au microscope, un lymphocyte B et un lymphocyte T se ressemblent. On les distingue par leur **rôle**, et par l’organe où ils deviennent actifs.`),
    section('4. Où naissent les globules blancs ?', `**Des expériences de greffe chez la souris**

| Lot | Traitement | Globules blancs, un mois après |
|---|---|---|
| 1 | aucun (témoin) | nombre normal |
| 2 | moelle rouge détruite par des rayons | presque aucun |
| 3 | moelle rouge détruite, puis **greffe** de moelle | nombre normal |

**J’interprète**
- Lot 2 : sans moelle rouge, les globules blancs disparaissent, et la souris meurt à la première infection.
- Lot 3 : la greffe suffit pour les faire revenir.

**Conclusion** : tous les globules blancs **naissent dans la moelle rouge des os**.

> Chez l’être humain, la greffe de moelle osseuse soigne certaines maladies graves du sang. Le donneur est vivant : sa moelle se reforme en quelques semaines.`),
    section('5. Le rôle du thymus', `**Une expérience d’ablation.** On enlève le thymus d’un souriceau dès sa naissance. C’est une **ablation**.

| Globules blancs du sang | Souris normale | Souris sans thymus |
|---|---|---|
| Phagocytes | normal | normal |
| Lymphocytes B | normal | normal |
| Lymphocytes T | normal | **presque aucun** |

**J’interprète** : seuls les lymphocytes T manquent. Le thymus leur est donc indispensable.

**Et si on greffe de la moelle à une souris sans thymus, dont la moelle a été détruite ?** Les phagocytes et les lymphocytes B reviennent, mais pas les lymphocytes T.

**Conclusion** : les lymphocytes T **naissent** dans la moelle rouge, puis passent par le **thymus**, où ils apprennent à reconnaître ce qui est étranger. Les lymphocytes B font cet apprentissage dans la **moelle rouge**.

Pour retenir : **T** comme **t**hymus.`),
    section('6. Organes primaires et organes secondaires', `| | Organes **primaires** (centraux) | Organes **secondaires** (périphériques) |
|---|---|---|
| Lesquels ? | moelle rouge, thymus | ganglions, rate, amygdales |
| Rôle | les globules blancs y **naissent** et y deviennent **actifs** | les globules blancs y **rencontrent les microbes** et s’y multiplient |

**Le voyage d’un lymphocyte T** : moelle rouge → sang → thymus → sang → ganglion.

**Le voyage d’un lymphocyte B** : moelle rouge → sang → ganglion.

**Dans un ganglion, pendant une angine**
1. La lymphe apporte des **microbes** venus de la gorge.
2. Des **macrophages** les retiennent et les présentent aux lymphocytes.
3. Les lymphocytes qui reconnaissent ce microbe **se multiplient** : le ganglion gonfle.
4. Les lymphocytes B fabriquent des **anticorps**, qui partent dans la lymphe, puis dans le sang.
5. Quand les microbes ont disparu, le ganglion reprend sa taille.`),
    section('7. Lire une analyse de sang', `Pour connaître le nombre de globules blancs, on observe une goutte de sang dans une lame gravée de petites cases. On compte les cellules de plusieurs cases, puis on calcule leur nombre par **millimètre cube** (mm³).

**Une angine due à une bactérie**

| Nombre par mm³ de sang | Lymphocytes | Phagocytes | Total |
|---|---|---|---|
| Personne saine | 1 900 | 5 100 | 7 000 |
| Personne qui a une angine | 2 100 | 13 200 | 15 300 |
| Valeurs normales | 1 500 à 4 000 | 2 000 à 7 500 | 4 000 à 10 000 |

**Je décris** : le total a plus que doublé. Les phagocytes sont passés de 5 100 à 13 200. Les lymphocytes ont très peu changé.

**J’explique** : la moelle rouge fabrique davantage de phagocytes, car ils mangent les bactéries. L’organisme lutte.

**En général**
- Trop de **phagocytes** : l’infection est souvent due à une **bactérie**.
- Trop de **lymphocytes** : elle est souvent due à un **virus**.
- Trop **peu** de globules blancs : le corps se défend mal. Il faut en chercher la cause.

Le médecin ne se fie jamais à un seul nombre : il examine aussi le malade.`),
    section('8. Méthode et erreurs fréquentes', `**Interpréter une ablation ou une greffe**
1. Trouve le **témoin**, l’animal qui n’a pas été traité.
2. Repère **la seule chose** qui change entre deux animaux.
3. Compare les résultats : qu’est-ce qui **disparaît** quand on enlève l’organe ?
4. Regarde si la greffe le fait **revenir**.
5. Conclus : « donc cet organe sert à… ».

**À ne pas confondre**
- **Moelle rouge** (dans les os, elle fabrique le sang) et **moelle épinière** (dans la colonne vertébrale, elle conduit les messages nerveux).
- **Ganglion** (organe) et **lymphocyte** (cellule qui s’y trouve).
- **Naître** et **devenir actif** : le lymphocyte T naît dans la moelle rouge, mais devient actif dans le thymus.
- **Leucocyte** (globule blanc) et **hématie** (globule rouge) : l’hématie transporte le dioxygène, elle ne défend pas le corps.
- Un nombre élevé de globules blancs n’est pas la maladie : c’est la **réponse** de l’organisme.`),
  ],
  essentiel: [
    retenir('definition', 'Système immunitaire', 'Ensemble des organes et des cellules qui défendent l’organisme contre ce qui lui est étranger.'),
    retenir('propriete', 'Organes primaires', 'La moelle rouge des os et le thymus. Tous les globules blancs naissent dans la moelle rouge. Les lymphocytes T deviennent actifs dans le thymus, les lymphocytes B dans la moelle rouge.'),
    retenir('propriete', 'Organes secondaires', 'Les ganglions lymphatiques, la rate et les amygdales. Les globules blancs y rencontrent les microbes et s’y multiplient.'),
    retenir('propriete', 'Cellules de défense', 'Les phagocytes mangent les microbes. Les lymphocytes B fabriquent les anticorps. Les lymphocytes T détruisent les cellules infectées et aident les autres cellules.'),
    retenir('propriete', 'Pendant une infection', 'Les ganglions gonflent et le nombre de globules blancs du sang augmente.'),
  ],
  visualisations: [
    labo('analyse-sang', 'Lire une analyse de sang', 'Règle le nombre de lymphocytes et de phagocytes. Que peut penser le médecin ?'),
    labo('organe-enleve', 'Si un organe manque…', 'Choisis l’organe qui ne fonctionne plus, puis ajoute une greffe. Quels globules blancs restent ?'),
    ordre('Dans un ganglion, pendant une angine', 'Range les étapes.', ['Des bactéries se multiplient dans la gorge', 'La lymphe les apporte dans le ganglion', 'Des macrophages les retiennent', 'Les lymphocytes qui les reconnaissent se multiplient', 'Des anticorps partent vers le sang', 'Le ganglion reprend sa taille normale']),
    tri('Primaire, secondaire ou ailleurs ?', 'Classe chaque organe.', [['primaire', 'Organe primaire'], ['secondaire', 'Organe secondaire'], ['autre', 'Pas un organe immunitaire']], [
      ['Moelle rouge des os', 'primaire', 'Tous les globules blancs y naissent.'],
      ['Thymus', 'primaire', 'Les lymphocytes T y deviennent actifs.'],
      ['Rate', 'secondaire', 'Elle filtre le sang et retient des microbes.'],
      ['Ganglions du cou', 'secondaire', 'Ils filtrent la lymphe venue de la tête et de la gorge.'],
      ['Amygdales', 'secondaire', 'Elles arrêtent des microbes à l’entrée de la gorge.'],
      ['Moelle épinière', 'autre', 'Elle appartient au système nerveux.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter une analyse de sang', 'Avant une angine, Moussa avait 7 000 globules blancs par mm³ de sang, dont 1 900 lymphocytes. Pendant l’angine, il en a 15 300, dont 2 100 lymphocytes. Combien a-t-il de phagocytes dans chaque cas ? Que conclus-tu ?', ['Avant : 7 000 − 1 900 = 5 100 phagocytes par mm³.', 'Pendant : 15 300 − 2 100 = 13 200 phagocytes par mm³.', 'Les lymphocytes changent très peu, les phagocytes ont plus que doublé.'], 'L’organisme fabrique beaucoup de **phagocytes** pour lutter contre la bactérie de l’angine.'),
    exemple('Compter avec une lame gravée', 'Dans 10 cases d’une lame, on voit 68 globules blancs. Une case contient 0,001 mm³ de sang. Combien y a-t-il de globules blancs par mm³ ? Est-ce normal ?', ['Volume des 10 cases : 10 × 0,001 = 0,01 mm³.', 'Dans 1 mm³, il y a 100 fois plus de cellules : 68 × 100 = 6 800.', 'La normale va de 4 000 à 10 000 par mm³.'], 'Il y a **6 800** globules blancs par mm³ : c’est **normal**.'),
    exemple('Trouver le rôle d’un organe', 'On détruit la moelle rouge de deux souris. La souris A reçoit une greffe de moelle, la souris B n’en reçoit pas. Un mois après, seule la souris A a des globules blancs. À quoi sert la moelle rouge ?', ['Une seule chose change entre A et B : la greffe de moelle.', 'Sans moelle rouge, B n’a plus de globules blancs.', 'Avec une moelle greffée, A en a de nouveau.'], 'La **moelle rouge** des os **fabrique** les globules blancs.'),
  ],
  exercices: [
    choix(1, 'Quel organe n’appartient pas au système immunitaire ?', ['la rate', 'la moelle épinière', 'le thymus'], 1, 'La moelle épinière appartient au système **nerveux**. C’est la moelle **rouge des os** qui fabrique les globules blancs.'),
    choix(1, 'Quel est l’intrus : leucocyte, phagocyte, lymphocyte, hématie ?', ['le phagocyte', 'le lymphocyte', 'l’hématie'], 2, 'L’**hématie** est un globule rouge. Les autres mots désignent des globules blancs.'),
    choix(1, 'Les anticorps sont fabriqués par :', ['les lymphocytes B', 'les lymphocytes T', 'les polynucléaires'], 0, 'Les lymphocytes **B** les fabriquent, avec l’aide des lymphocytes T.'),
    libre(1, 'Recopie et complète : « Le système immunitaire comprend des **…(1)…**, les leucocytes, et des **…(2)…**. Parmi eux, on distingue les **…(3)…** (moelle rouge, thymus) et les **…(4)…** (ganglions, rate, amygdales). »', '(1) **cellules** ; (2) **organes** ; (3) **organes primaires** ; (4) **organes secondaires**.'),
    libre(1, 'Cite les organes du système immunitaire, puis donne le rôle des macrophages et celui des lymphocytes.', 'Organes : **moelle rouge des os, thymus, ganglions lymphatiques, rate, amygdales**.', '**Macrophages** : ils mangent les microbes et les présentent aux lymphocytes.', '**Lymphocytes B** : ils fabriquent des anticorps. **Lymphocytes T** : ils détruisent les cellules infectées et aident les autres cellules.'),
    nombre(2, 'Une analyse donne 2 400 lymphocytes et 4 900 phagocytes par mm³ de sang. Quel est le nombre total de globules blancs par mm³ ?', 7300, null, '2 400 + 4 900 = **7 300** par mm³. C’est normal.'),
    nombre(2, 'Dans 10 cases d’une lame, on compte 142 globules blancs. Une cellule vue dans ces 10 cases correspond à 100 cellules par mm³. Combien y a-t-il de globules blancs par mm³ ?', 14200, null, '142 × 100 = **14 200** par mm³. C’est plus que la normale : l’organisme lutte sans doute contre une infection.'),
    nombre(2, 'Au début d’une angine, un ganglion mesure 0,8 cm. Une semaine après, il mesure 2,4 cm. Par combien sa taille a-t-elle été multipliée ?', 3, null, '2,4 ÷ 0,8 = **3**.', 'Les lymphocytes s’y sont multipliés.'),
    choix(2, 'Une personne a 9 800 lymphocytes et 4 200 phagocytes par mm³ de sang. Elle a sans doute :', ['une infection due à une bactérie', 'une infection due à un virus', 'une moelle rouge détruite'], 1, 'Les lymphocytes dépassent 4 000 par mm³, les phagocytes sont normaux : c’est souvent un **virus**.'),
    libre(3, 'On étudie trois souris. A : témoin. B : thymus enlevé à la naissance. C : moelle rouge détruite. On leur injecte un microbe affaibli. A fabrique beaucoup d’anticorps, B très peu, C aucun. a) Quels globules blancs manquent à B ? b) Pourquoi B fabrique-t-elle peu d’anticorps, alors qu’elle a des lymphocytes B ? c) Explique le résultat de C.', 'a) Les **lymphocytes T** : ils deviennent actifs dans le thymus.', 'b) Les lymphocytes B ont besoin de l’**aide** des lymphocytes T.', 'c) Sans moelle rouge, aucun globule blanc n’est fabriqué : ni B, ni T, ni phagocyte.'),
    libre(3, 'Bintou s’est blessée au pied. Deux jours après, la plaie est rouge et elle sent une boule douloureuse à l’aine. Sa gorge est normale. a) Quelle est cette boule ? b) Pourquoi se trouve-t-elle à l’aine et pas au cou ? c) Que doit faire Bintou ?', 'a) Un **ganglion lymphatique** gonflé.', 'b) La lymphe du pied remonte la jambe et traverse d’abord les ganglions de l’**aine**.', 'c) Nettoyer la plaie, la désinfecter et **montrer sa jambe à un soignant** : l’infection commence à s’étendre.'),
    libre(3, 'Un enfant naît sans thymus. a) Quels globules blancs lui manqueront ? b) Contre quel type de microbes sera-t-il surtout mal protégé ? c) Une greffe de moelle osseuse suffirait-elle ? Justifie.', 'a) Les **lymphocytes T**.', 'b) Surtout les **virus**, car les lymphocytes T détruisent les cellules infectées. Il fabriquera aussi peu d’anticorps.', 'c) **Non** : les cellules greffées donneraient des lymphocytes T qui ne pourraient pas devenir actifs, faute de thymus. Il faut lui greffer du thymus.'),
  ],
  questions: [
    qr('Peut-on vivre sans rate ou sans amygdales ?', 'Oui. Les autres organes secondaires prennent le relais. Une personne sans rate est plus fragile face à certaines bactéries : on la vaccine et on la surveille.'),
    qr('Combien le corps fabrique-t-il de globules blancs ?', 'Environ cent milliards par jour. Beaucoup de phagocytes ne vivent que quelques jours : la moelle rouge les remplace sans arrêt.'),
    qr('Donner sa moelle osseuse est-il dangereux ?', 'Non. Le médecin prélève un peu de moelle dans l’os du bassin, sous anesthésie, ou des cellules dans le sang. Rien ne touche à la moelle épinière. La moelle prélevée se reforme en quelques semaines.'),
    qr('Pourquoi le médecin touche-t-il le cou, les aisselles et l’aine ?', 'C’est là que de nombreux ganglions sont proches de la peau. Un ganglion gonflé lui montre de quel côté chercher l’infection.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Les gardiens du corps',
    objectif: 'Situer les organes de défense, compter des globules blancs, puis montrer le rôle de la moelle rouge, du thymus et des ganglions.',
    consignes: ['Poste 1 : suis un lymphocyte B, puis un lymphocyte T, et donne un rôle à chaque organe.', 'Poste 2 : compte la première case du sang d’Aïda et de Cheikh, puis explique chaque analyse.', 'Poste 3 : compare une souris témoin, une souris à la moelle détruite et une souris greffée.', 'Poste 4 : mesure un ganglion au début, puis au milieu d’une angine.'],
    questions: [qr('Quel lot de souris sert de témoin ? Pourquoi est-il nécessaire ?', 'La souris qui n’a reçu aucun traitement. Sans elle, on ne saurait pas quel est le nombre normal de globules blancs.'), qr('Pourquoi les ganglions du cou gonflent-ils pendant une angine, et pas ceux de l’aine ?', 'Les ganglions du cou reçoivent la lymphe qui vient de la gorge : c’est là qu’arrivent les microbes.')],
  },
  fiche: {
    titre: 'TP : compter les globules blancs d’une goutte de « sang »',
    objectifs: ['Estimer un grand nombre de cellules à partir de quelques cases.', 'Distinguer lymphocytes et phagocytes.', 'Comparer un résultat à des valeurs normales.'],
    prerequis: ['Savoir calculer une moyenne.', 'Connaître la forme du noyau des globules blancs.'],
    problematique: 'Comment connaître le nombre de globules blancs du sang sans les compter tous ?',
    hypotheses: ['On compte quelques cases, puis on calcule.', 'Il faut compter toutes les cellules, une par une.', 'On peut le deviner à la couleur du sang.'],
    materiel: { virtuel: ['Atelier 3D « Les gardiens du corps » : organes, comptage, greffe, ganglion.'], reel: ['Une grande feuille quadrillée de 100 cases (10 sur 10), cases de 3 cm', 'Des graines de deux sortes : environ 80 haricots et 200 grains de maïs', 'Un gobelet, une règle, une calculatrice'] },
    securite: ['Aucun prélèvement de sang en classe.', 'Ne pas mettre les graines dans la bouche, le nez ou les oreilles.', 'Ramasser les graines tombées au sol : elles font glisser.'],
    protocole: ['Décider du code : un haricot représente un lymphocyte, un grain de maïs représente un phagocyte.', 'Mélanger les graines dans le gobelet et les verser au hasard sur la feuille quadrillée. Les étaler avec la main.', 'Choisir dix cases au hasard et compter les haricots et les grains de maïs de chaque case.', 'Règle de comptage : une graine posée sur un trait compte pour la case de gauche ou du haut.', 'Additionner les dix cases, puis multiplier par 10 pour estimer le nombre total de graines.', 'Compter toutes les graines et comparer avec l’estimation.', 'Recommencer avec cent grains de maïs de plus : c’est le « sang » d’un malade.'],
    tableau: tableau('Comptage de dix cases', ['Échantillon', 'Haricots (lymphocytes)', 'Maïs (phagocytes)', 'Total estimé'], ['personne saine', 'personne malade'], ['Personne saine : environ 8 haricots et 20 grains de maïs dans dix cases, soit environ 280 graines au total.', 'Personne malade : environ 8 haricots et 30 grains de maïs, soit environ 380 graines. Seul le nombre de « phagocytes » a augmenté.']),
    observations: ['L’estimation est proche du vrai nombre, mais pas égale.', 'Plus on compte de cases, plus l’estimation est bonne.'],
    questions: [qr('Pourquoi choisir les cases au hasard ?', 'Pour ne pas préférer les cases pleines ou les cases vides : le résultat serait faussé.'), qr('Que montre la comparaison des deux échantillons ?', 'Le nombre de phagocytes augmente, celui des lymphocytes ne change pas : c’est le cas d’une infection par une bactérie.')],
    conclusion: 'On estime le nombre de globules blancs en comptant quelques cases, puis en multipliant. La comparaison avec les valeurs normales montre si l’organisme lutte contre une infection.',
    criteres: ['Les cases sont choisies au hasard.', 'Le calcul de l’estimation est écrit.', 'La conclusion compare les deux échantillons.'],
  },
  quiz: [
    quiz('Tous les globules blancs naissent :', ['dans le thymus', 'dans la moelle rouge des os', 'dans les ganglions'], 1, 'La moelle rouge fabrique aussi les globules rouges.'),
    quiz('Les organes primaires du système immunitaire sont :', ['la moelle rouge et le thymus', 'la rate et les ganglions', 'les amygdales et le thymus'], 0, 'Les globules blancs y naissent et y deviennent actifs.'),
    quiz('Un ganglion gonfle pendant une infection, car :', ['il se remplit de pus', 'des lymphocytes s’y multiplient', 'les os grossissent'], 1, 'Seuls les lymphocytes qui reconnaissent le microbe se multiplient.'),
    quiz('Une souris sans thymus n’a presque pas :', ['de phagocytes', 'de lymphocytes B', 'de lymphocytes T'], 2, 'T comme thymus.'),
    quiz('Pendant une angine due à une bactérie, on trouve dans le sang beaucoup plus de :', ['phagocytes', 'globules rouges', 'plaquettes'], 0, 'Ils mangent les bactéries.'),
  ],
});
