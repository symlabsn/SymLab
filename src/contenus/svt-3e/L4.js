// SVT 3e, L4 : Phénomènes énergétiques accompagnant la respiration. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(4, 'Phénomènes énergétiques accompagnant la respiration', 'L’énergie pendant l’effort', {
  objectifs: [
    'Décrire les changements de l’organisme pendant un effort, à partir de mesures.',
    'Comparer le sang qui entre dans un muscle et le sang qui en sort, au repos et en activité.',
    'Relier la consommation de dioxygène et de glucose à la libération d’énergie dans les cellules.',
    'Citer les formes que prend l’énergie libérée : mouvement et chaleur.',
    'Construire le schéma fonctionnel d’un organe qui libère de l’énergie.',
  ],
  prerequis: ['Le sang transporte le dioxygène, le dioxyde de carbone et les nutriments (4e).', 'La digestion transforme les aliments en nutriments, dont le glucose.', 'Lire un tableau et construire un graphique.'],
  cours: [
    section('1. Après la course', `Au collège de Kaolack, Aïda termine un tour de terrain. Elle est essoufflée, son cœur bat très fort, son visage est chaud et elle transpire. Pourtant, avant la course, tout était calme.

Mesurons ce qui a changé.

| | Au repos | Après la course |
|---|---|---|
| **Respirations par minute** | 16 | 40 |
| **Air à chaque respiration** | 0,5 L | 2 L |
| **Battements du cœur par minute** | 70 | 166 |
| **Température du corps** | 37,0 °C | 38,2 °C |

**J’observe** : la respiration est plus rapide **et** plus profonde, le cœur bat plus vite, et le corps s’est réchauffé.

**Je calcule l’air respiré en une minute.**
- Au repos : 16 × 0,5 = **8 L**.
- Pendant la course : 40 × 2 = **80 L**, soit dix fois plus.

**Je me pose des questions.** À quoi sert tout cet air ? D’où vient l’énergie des muscles ? Pourquoi le corps chauffe-t-il ?`),
    section('2. L’effort augmente la consommation de dioxygène', `Un élève entraîné de 60 kg marche, puis court sur un tapis roulant. Un masque mesure les gaz qu’il échange.

| Vitesse (km/h) | Dioxygène consommé (L/min) | Cœur (battements/min) |
|---|---|---|
| 0 (repos) | 0,3 | 70 |
| 5 (marche) | 0,8 | 94 |
| 8 (course lente) | 1,9 | 147 |
| 10 (course) | 2,3 | 166 |
| 12 (course rapide) | 2,7 | 186 |

**J’interprète.** Plus l’effort est intense, plus l’organisme consomme de dioxygène. La respiration apporte ce dioxygène au sang. Le cœur envoie ce sang plus vite vers les muscles. Les deux travaillent **ensemble**.

**Au repos, la consommation n’est pas nulle.** Même endormi, le corps a besoin d’énergie : le cœur bat, le cerveau travaille, la température reste à 37 °C, les cellules se réparent.

**Il y a une limite.** Au-delà d’une certaine vitesse, le cœur et les poumons ne peuvent pas fournir plus de dioxygène. Le coureur s’essouffle et doit ralentir.

**En altitude**, chaque litre d’air contient moins de dioxygène. Pour la même vitesse, le cœur et la respiration accélèrent davantage. Après quelques semaines, l’organisme fabrique plus de **globules rouges** : le sang transporte mieux le dioxygène.`),
    section('3. Le muscle prend et rejette', `Pour savoir ce que devient le dioxygène, on analyse le sang **avant** et **après** un muscle. L’**artère** apporte le sang, la **veine** l’emporte. Voici les quantités dans **100 mL de sang**.

| | Artère | Veine, muscle au repos | Veine, muscle en plein effort |
|---|---|---|---|
| **Dioxygène** | 20 mL | 15 mL | 4 mL |
| **Dioxyde de carbone** | 48 mL | 52 mL | 62 mL |
| **Glucose** | 90 mg | 87 mg | 80 mg |

**Je compare.** Dans la veine, il y a **moins** de dioxygène, **moins** de glucose, et **plus** de dioxyde de carbone.

> Un muscle **prend** du dioxygène et du glucose dans le sang. Il **rejette** du dioxyde de carbone.

Le muscle vivant respire donc, même au repos. Pendant l’effort, il prend plus de dioxygène et de glucose **dans chaque goutte** de sang.

**Et ce n’est pas tout.** Pendant l’effort, le muscle reçoit aussi beaucoup plus de sang : 300 mL par minute au lieu de 10 mL dans notre exemple.
- Au repos : 20 − 15 = 5 mL de dioxygène pour 100 mL de sang. Pour 10 mL de sang, cela fait **0,5 mL par minute**.
- En plein effort : 20 − 4 = 16 mL pour 100 mL de sang. Pour 300 mL, cela fait 16 × 3 = **48 mL par minute**.

La consommation du muscle est presque **cent fois** plus grande.`),
    section('4. Dans la cellule : l’oxydation du glucose', `Le muscle est fait de cellules très longues, les **fibres musculaires**. Le glucose et le dioxygène passent du sang dans ces cellules. Là, ils réagissent ensemble.

> **glucose + dioxygène → dioxyde de carbone + eau + énergie**

Cette réaction est une **oxydation**. Elle a lieu dans de petits organes de la cellule, les **mitochondries**.

**Une réaction bien réglée.** Pour oxyder **une** molécule de glucose, il faut **six** molécules de dioxygène. Il se forme six molécules de dioxyde de carbone et six molécules d’eau.
- Sans dioxygène, le glucose reste intact et la cellule manque d’énergie.
- Sans glucose, le dioxygène ne sert à rien.

**Une combustion sans flamme.** Quand le bois brûle, il utilise aussi du dioxygène et rejette du dioxyde de carbone, de l’eau et de la chaleur. Dans la cellule, la réaction est **lente**, par petites étapes, à 37 °C. L’énergie est libérée peu à peu, et la cellule peut s’en servir.

**Que deviennent les déchets ?** Le dioxyde de carbone passe dans le sang, puis dans les poumons, et sort dans l’air expiré. L’eau rejoint l’eau du corps. Une partie sort par la sueur, l’urine et l’air expiré.

**D’autres carburants.** Les cellules oxydent aussi des **graisses**, surtout pendant les efforts longs et tranquilles.`),
    section('5. À quoi sert l’énergie libérée ?', `**L’unité.** On mesure l’énergie en **joules** (J) ou en **kilojoules** (kJ). Sur les étiquettes, on trouve aussi la kilocalorie (kcal) : 1 kcal vaut environ 4,2 kJ.

**Deux repères**
- Un gramme de glucose oxydé libère environ **16 kJ**.
- Un litre de dioxygène consommé correspond à environ **20 kJ**.

**Dans un muscle**, l’énergie libérée prend deux formes.

| Forme | Part de l’énergie | Effet |
|---|---|---|
| **Mouvement** | environ un quart | les fibres se raccourcissent, le muscle tire sur les os |
| **Chaleur** | environ trois quarts | le corps se réchauffe |

C’est pour cela que l’on a chaud quand on court. La **sueur** s’évapore sur la peau et emporte cette chaleur. Il faut donc **boire** pendant et après l’effort.

**Dans tout le corps**, l’énergie sert à :
- **bouger** : muscles, cœur, muscles de la respiration ;
- **maintenir la température** du corps à 37 °C ;
- **fabriquer et réparer** des cellules, donc **grandir** ;
- **faire travailler** le cerveau et tous les organes.`),
    section('6. La chaleur de la vie : une expérience avec témoin', `Les autres êtres vivants libèrent-ils aussi de la chaleur ? Prenons des graines de **niébé** qui germent.

**L’expérience**
1. Dans un flacon isolant A, on met des graines **germées**, vivantes.
2. Dans un flacon isolant B, identique, on met la **même quantité** de graines germées, mais tuées par l’eau bouillante, puis refroidies. C’est le **témoin**.
3. On place un thermomètre dans chaque flacon et on attend 48 heures.

| Durée | Flacon A (vivantes) | Flacon B (mortes) |
|---|---|---|
| 0 h | 25,0 °C | 25,0 °C |
| 24 h | 35,1 °C | 25,0 °C |
| 48 h | 37,4 °C | 25,0 °C |

On fait passer l’air de chaque flacon dans de l’**eau de chaux**. Celle du flacon A devient **blanche** : il contient beaucoup de dioxyde de carbone. Celle du flacon B reste limpide.

**J’interprète.** Une seule chose change entre les deux flacons : la **vie** des graines. La chaleur et le dioxyde de carbone viennent donc de la respiration des graines vivantes.

**Au grenier.** Des grains de mil ou d’arachide stockés **humides** se mettent à respirer davantage, avec les moisissures. Le tas chauffe et la récolte s’abîme. C’est pourquoi il faut bien **sécher** les grains avant de les ranger.`),
    section('7. Le schéma fonctionnel d’un organe', `Un **schéma fonctionnel** montre, avec des boîtes et des flèches, ce qui **entre** dans un organe, ce qui s’y **passe** et ce qui en **sort**.

**Pour un muscle**
1. **Entrent**, par l’artère : le dioxygène (venu des poumons) et le glucose (venu de la digestion).
2. **Dans les cellules** : oxydation du glucose, énergie libérée.
3. **Sortent**, par la veine : le dioxyde de carbone et l’eau.
4. **Résultat** : mouvement et chaleur.

**Tout l’organisme coopère.**

| Appareil | Son rôle dans la production d’énergie |
|---|---|
| **Digestif** | fournit le glucose et les autres nutriments |
| **Respiratoire** | fournit le dioxygène et élimine le dioxyde de carbone |
| **Circulatoire** | transporte tout, d’un organe à l’autre |
| **Urinaire** | élimine l’eau en trop et d’autres déchets |

Quand l’effort augmente, les deux appareils les plus visibles, la respiration et la circulation, accélèrent **en même temps**.

**Et sans assez de dioxygène ?** Certaines cellules savent libérer un peu d’énergie sans dioxygène : c’est la **fermentation**, étudiée dans la leçon suivante. Elle libère beaucoup moins d’énergie que la respiration.`),
    section('8. Méthode et erreurs fréquentes', `**Calculer ce que prend un organe**
1. Lis les quantités dans l’artère et dans la veine, pour le même volume de sang.
2. Fais la **différence** : ce qui manque dans la veine a été pris, ce qui est en plus a été rejeté.
3. Multiplie par le volume de sang reçu, en vérifiant les **unités**.

**Comparer deux graphiques**
1. Vérifie que l’axe horizontal est le même.
2. Décris chaque courbe : elle monte, elle descend, elle reste stable.
3. Conclus : si les deux grandeurs varient dans le même sens, cherche le **lien** entre elles.

**À ne pas confondre**
- **Respirer** avec ses poumons (faire entrer et sortir l’air) et la **respiration des cellules** (oxyder le glucose).
- **Dioxygène** (utilisé) et **dioxyde de carbone** (rejeté).
- **Artère** et **veine** : pour un muscle, l’artère apporte le sang riche en dioxygène.
- L’air expiré contient encore du dioxygène : l’organisme n’en prend qu’une partie.
- Les poumons ne fabriquent pas l’énergie : elle est libérée **dans chaque cellule**.
- Le dioxygène n’est pas une énergie. Il **permet** de libérer celle du glucose.`),
  ],
  essentiel: [
    retenir('propriete', 'Pendant l’effort', 'La consommation de dioxygène augmente. La respiration devient plus rapide et plus profonde, le cœur bat plus vite et le corps chauffe.'),
    retenir('propriete', 'Un organe qui travaille', 'Le sang qui sort d’un muscle contient moins de dioxygène et de glucose, et plus de dioxyde de carbone, que le sang qui y entre. L’écart grandit avec l’activité.'),
    retenir('definition', 'Oxydation du glucose', 'Dans les cellules, le glucose réagit avec le dioxygène. Il se forme du dioxyde de carbone et de l’eau, et de l’énergie est libérée.'),
    retenir('propriete', 'L’énergie libérée', 'Dans un muscle, environ un quart devient mouvement et trois quarts deviennent chaleur. L’énergie sert aussi à garder 37 °C, à grandir et à réparer les cellules.'),
    retenir('propriete', 'Tous les êtres vivants', 'Les cellules vivantes libèrent de l’énergie en permanence, même au repos. Des graines qui germent chauffent, des graines mortes ne chauffent pas.'),
  ],
  visualisations: [
    labo('journee-energie', 'L’énergie de ta journée', 'Règle tes heures de sommeil, de marche et de sport. Combien d’énergie ton corps libère-t-il en 24 heures ?'),
    labo('retour-calme', 'Le cœur après l’effort', 'Choisis un effort, puis avance dans le temps. Qui retrouve son calme le plus vite, l’élève entraîné ou l’élève non entraîné ?'),
    ordre('Du repas au mouvement', 'Range les étapes qui permettent à un muscle de travailler.', ['Les aliments sont digérés en nutriments', 'Le glucose passe dans le sang', 'Le sang apporte glucose et dioxygène au muscle', 'Le glucose est oxydé dans les fibres', 'L’énergie est libérée', 'Le muscle se contracte et chauffe']),
    tri('Pris ou rejeté par le muscle ?', 'Classe chaque élément : le muscle le prend dans le sang, le rejette dans le sang, ou ni l’un ni l’autre.', [['p', 'Pris'], ['r', 'Rejeté'], ['n', 'Ni l’un ni l’autre']], [
      ['Dioxygène', 'p', 'Il sert à oxyder le glucose.'],
      ['Glucose', 'p', 'C’est le carburant du muscle.'],
      ['Dioxyde de carbone', 'r', 'C’est un déchet de l’oxydation.'],
      ['Chaleur', 'r', 'Le sang l’emporte vers la peau.'],
      ['Diazote', 'n', 'Il y en a autant dans l’artère que dans la veine : les cellules ne l’utilisent pas.'],
      ['Eau formée par l’oxydation', 'r', 'Elle rejoint l’eau du corps.'],
    ]),
  ],
  exemples: [
    exemple('Lire une analyse de sang', 'Dans 100 mL de sang, on trouve 20 mL de dioxygène à l’entrée d’un muscle et 9 mL à la sortie. Le muscle reçoit 100 mL de sang par minute. Combien de dioxygène prend-il en 5 minutes ?', ['Pour 100 mL de sang, le muscle prend la différence : 20 − 9 = 11 mL.', 'Il reçoit 100 mL de sang par minute : il prend donc 11 mL de dioxygène par minute.', 'En 5 minutes : 11 × 5 = 55 mL.'], 'Le muscle prend 55 mL de dioxygène en 5 minutes.'),
    exemple('De l’air respiré à l’énergie', 'Pendant une course, Ibrahima consomme 2,3 L de dioxygène par minute. Un litre de dioxygène correspond à 20 kJ. Quelle énergie son corps libère-t-il en 10 minutes, et quelle part devient chaleur, si les trois quarts sont de la chaleur ?', ['Énergie par minute : 2,3 × 20 = 46 kJ.', 'En 10 minutes : 46 × 10 = 460 kJ.', 'Trois quarts en chaleur : 460 × 0,75 = 345 kJ.'], 'Son corps libère 460 kJ, dont 345 kJ de chaleur : c’est pourquoi il transpire.'),
    exemple('Critiquer une expérience', 'Awa met des graines germées dans un flacon isolant et des cailloux dans un autre. Le premier chauffe. Elle conclut : « La chaleur vient de la vie des graines. » Son témoin est-il bon ?', ['On cherche ce qui change entre les deux flacons : la vie, mais aussi la matière. Un caillou n’est pas une graine.', 'La chaleur pourrait venir de la matière des graines, et non de leur vie.', 'Il faut un témoin qui ne diffère que par une chose : des graines germées, puis tuées.'], 'Son résultat est juste, mais son témoin ne permet pas de conclure. Avec des graines tuées, la preuve serait complète.'),
  ],
  exercices: [
    choix(1, 'Pendant un effort, le cœur et la respiration accélèrent pour :', ['refroidir les poumons', 'apporter plus de dioxygène aux muscles', 'fabriquer du glucose'], 1, 'Les muscles ont besoin de plus de **dioxygène** pour libérer plus d’énergie.'),
    choix(1, 'Le sang qui sort d’un muscle en activité est :', ['plus riche en dioxygène', 'plus riche en glucose', 'plus riche en dioxyde de carbone'], 2, 'Le muscle a rejeté du **dioxyde de carbone** et pris du dioxygène et du glucose.'),
    choix(1, 'L’énergie de l’organisme est libérée :', ['dans les poumons', 'dans toutes les cellules', 'dans l’estomac'], 1, 'Les poumons apportent le dioxygène, mais l’oxydation a lieu **dans chaque cellule**.'),
    libre(1, 'Recopie et complète avec : chaleur, dioxyde de carbone, dioxygène, eau, énergie, glucose. « Dans la cellule, le … est oxydé par le … . Il se forme du … et de l’… . Cette réaction libère de l’… , dont une grande partie devient … . »', 'Dans la cellule, le **glucose** est oxydé par le **dioxygène**. Il se forme du **dioxyde de carbone** et de l’**eau**. Cette réaction libère de l’**énergie**, dont une grande partie devient **chaleur**.'),
    libre(1, 'Vrai ou faux ? Corrige les phrases fausses. a) Un muscle au repos ne consomme pas de dioxygène. b) Un muscle actif prend plus de glucose qu’un muscle au repos. c) L’oxydation du glucose produit du dioxygène. d) Une graine qui germe libère de la chaleur.', 'a) **Faux** : il en consomme peu, mais il en consomme toujours.', 'b) **Vrai**.', 'c) **Faux** : elle **utilise** du dioxygène et produit du dioxyde de carbone et de l’eau.', 'd) **Vrai**.'),
    nombre(2, 'Un élève respire 20 fois par minute et fait entrer 1,1 L d’air à chaque fois. Quel volume d’air respire-t-il en une minute ?', 22, 'L', '20 × 1,1 = **22 L** par minute.'),
    nombre(2, 'Un gramme de glucose oxydé libère 16 kJ. Pour monter un escalier, une élève libère 80 kJ. Quelle masse de glucose a-t-elle oxydée, si elle n’utilise que du glucose ?', 5, 'g', 'On cherche combien de fois 16 kJ tiennent dans 80 kJ.', '80 ÷ 16 = **5 g** de glucose.'),
    libre(2, 'Construis une phrase correcte avec chaque groupe de mots. a) muscle, énergie, mouvement, chaleur. b) sang, poumons, dioxygène, cellules. c) sueur, chaleur, effort, eau.', 'Exemples de réponses :', 'a) Le **muscle** transforme l’**énergie** libérée en **mouvement** et en **chaleur**.', 'b) Le **sang** transporte le **dioxygène** des **poumons** jusqu’aux **cellules**.', 'c) Pendant l’**effort**, la **sueur** emporte la **chaleur** du corps, et il faut boire de l’**eau** pour la remplacer.'),
    libre(2, 'Voici la consommation de dioxygène d’un cycliste, en litres par minute, selon sa vitesse. 0 km/h : 0,3. 10 km/h : 0,8. 20 km/h : 1,5. 30 km/h : 3,0. a) Quel graphique tracerais-tu ? Précise les axes. b) Comment évolue la consommation ? c) Quand la vitesse passe de 10 à 30 km/h, par combien la consommation est-elle multipliée ? d) Que peux-tu dire de sa respiration à 30 km/h ?', 'a) La vitesse sur l’axe **horizontal** (km/h), le dioxygène consommé sur l’axe **vertical** (L/min).', 'b) Elle **augmente** avec la vitesse, et de plus en plus vite.', 'c) 3,0 ÷ 0,8 = 3,75 : elle est presque **quatre fois** plus grande, alors que la vitesse est seulement trois fois plus grande.', 'd) Elle est rapide et profonde, car l’organisme a besoin de beaucoup plus de dioxygène.'),
    libre(3, 'Un footballeur de Dakar arrive à La Paz, en Bolivie, à 3 600 m d’altitude. Dès le premier jour, il s’essouffle vite et son cœur bat plus vite que d’habitude. Trois semaines plus tard, il joue presque normalement, et l’analyse de son sang montre plus de globules rouges. a) Pourquoi s’essouffle-t-il le premier jour ? b) À quoi sert l’accélération de son cœur ? c) Explique le rôle des globules rouges supplémentaires. d) Que conseilles-tu à une équipe qui doit jouer en altitude ?', 'a) L’air contient **moins de dioxygène** par litre : ses muscles en reçoivent moins et libèrent moins d’énergie.', 'b) Le sang passe **plus souvent** dans les poumons et dans les muscles : cela compense une partie du manque.', 'c) Ils transportent le dioxygène. Plus nombreux, ils en apportent **davantage** dans chaque litre de sang.', 'd) Arriver **plusieurs semaines** avant le match, pour laisser à l’organisme le temps de s’adapter.'),
    libre(3, 'On place un petit muscle frais de grenouille dans une enceinte fermée, avec un appareil qui mesure les gaz. Au départ, l’air contient 21 % de dioxygène et 0,04 % de dioxyde de carbone. Après deux heures, il contient 19 % de dioxygène et 1,6 % de dioxyde de carbone. a) Que s’est-il passé dans l’enceinte ? b) Que montre cette expérience, alors que le muscle n’est plus dans l’animal ? c) Propose un témoin. d) Que se passerait-il si le muscle avait été cuit ?', 'a) Le dioxygène a **diminué** et le dioxyde de carbone a **augmenté**.', 'b) Le muscle **respire** par lui-même : ses cellules restent vivantes pendant un certain temps.', 'c) La même enceinte **sans muscle**, ou avec un muscle tué, pendant la même durée.', 'd) Rien ne changerait : des cellules mortes ne respirent plus.'),
    libre(3, 'Fatou prépare un cross de 5 km. Elle hésite entre trois repas, deux heures avant la course : a) un verre d’eau seulement ; b) du riz, un peu de poisson et de l’eau ; c) un grand plat très gras. Choisis et justifie, puis explique ce qu’elle doit faire pendant et après la course.', '**Choix b.** Le riz contient de l’amidon, que la digestion transforme en **glucose**, le carburant du muscle.', 'Avec le repas a, ses réserves seraient plus vite épuisées. Avec le repas c, la digestion est **longue** et peut la gêner.', 'Pendant et après la course, elle doit **boire** pour remplacer la sueur, puis ralentir peu à peu au lieu de s’arrêter d’un coup.'),
  ],
  questions: [
    qr('Pourquoi reste-t-on essoufflé après avoir arrêté de courir ?', 'L’organisme continue à consommer beaucoup de dioxygène pendant quelques minutes. Il refait ses réserves et élimine le dioxyde de carbone et la chaleur en trop.'),
    qr('Pourquoi frissonne-t-on quand on a froid ?', 'Les muscles se contractent très vite, sans faire de mouvement utile. Presque toute l’énergie devient chaleur, ce qui réchauffe le corps.'),
    qr('Le cerveau consomme-t-il aussi de l’énergie ?', 'Oui, beaucoup : environ un cinquième de l’énergie d’un corps au repos, alors qu’il pèse à peine plus d’un kilogramme. Il utilise surtout du glucose. C’est une bonne raison de prendre un petit déjeuner avant l’école.'),
    qr('Les plantes respirent-elles comme nous ?', 'Oui. Leurs cellules oxydent du glucose, jour et nuit. En plus, à la lumière, les feuilles fabriquent ce glucose : c’est la photosynthèse.'),
  ],
  activite: {
    type: 'tp',
    titre: 'L’énergie pendant l’effort',
    objectif: 'Mesurer les effets de la course, analyser le sang d’un muscle, libérer l’énergie du glucose dans une fibre et prouver que des graines vivantes chauffent.',
    consignes: ['Poste 1 : fais courir l’élève à quatre vitesses, note les relevés, puis recommence en altitude.', 'Poste 2 : prélève du sang avant et après le muscle, au repos et en plein effort.', 'Poste 3 : apporte à la fibre le bon nombre de molécules et lance l’oxydation.', 'Poste 4 : choisis le contenu des deux flacons pour avoir un vrai témoin, puis attends 48 heures.'],
    questions: [qr('Pourquoi la consommation du muscle augmente-t-elle autant pendant l’effort ?', 'Il prend plus de dioxygène dans chaque volume de sang, et il reçoit beaucoup plus de sang par minute. Les deux effets se multiplient.'), qr('Que reste-t-il dans la fibre si l’on apporte deux glucoses et six dioxygènes ?', 'Un glucose : il n’y a assez de dioxygène que pour en oxyder un seul.')],
  },
  fiche: {
    titre: 'TP : mon pouls et ma respiration avant et après l’effort',
    objectifs: ['Mesurer un pouls et une fréquence respiratoire.', 'Construire et comparer deux courbes.', 'Relier les résultats aux besoins des muscles.'],
    prerequis: ['Savoir utiliser un chronomètre.', 'Savoir que le pouls donne le rythme du cœur.'],
    problematique: 'Comment le cœur et la respiration réagissent-ils à un effort, et combien de temps mettent-ils à retrouver leur calme ?',
    hypotheses: ['Le cœur et la respiration accélèrent en même temps.', 'Seul le cœur accélère.', 'Le retour au calme prend quelques minutes.'],
    materiel: { virtuel: ['Atelier 3D « L’énergie pendant l’effort » : épreuve sur tapis roulant, sang du muscle, fibre, graines.'], reel: ['Un chronomètre ou une montre avec une trotteuse, par groupe', 'Une feuille de papier millimétré, un crayon, une règle', 'De l’eau potable'] },
    securite: ['Un élève malade, asthmatique, qui a un problème de cœur ou une dispense de sport ne fait pas l’effort : il prend les mesures.', 'Faire l’exercice à l’ombre, jamais aux heures les plus chaudes.', 'S’arrêter tout de suite en cas de douleur, de vertige ou de gêne pour respirer, et prévenir le professeur.'],
    protocole: ['Former des groupes de trois : un sportif, un élève qui compte, un élève qui chronomètre et note.', 'Le sportif reste assis 5 minutes. Poser deux doigts sur l’intérieur de son poignet, sous le pouce.', 'Compter les battements pendant 15 secondes, puis multiplier par 4. Compter aussi les respirations pendant 30 secondes, puis multiplier par 2.', 'Le sportif fait 30 flexions de jambes en 45 secondes, à un rythme régulier.', 'Mesurer le pouls et la respiration juste après l’effort, puis toutes les deux minutes, pendant 6 minutes.', 'Noter les résultats dans le tableau et tracer les deux courbes sur le même graphique.', 'Changer les rôles si le temps le permet, puis comparer deux élèves sans se moquer : chaque corps est différent.'],
    tableau: tableau('Pouls et respiration, par minute', ['Moment', 'Battements comptés', 'Pouls par minute', 'Respirations par minute'], ['Au repos', 'Juste après', '2 min après', '4 min après', '6 min après'], ['Exemple au repos : 18 battements en 15 s, soit 72 par minute, et 16 respirations par minute.', 'Exemple juste après : 33 battements en 15 s, soit 132 par minute, et 30 respirations par minute.']),
    observations: ['Le pouls et la respiration augmentent tous les deux juste après l’effort.', 'Ils redescendent vite au début, puis plus lentement.'],
    questions: [qr('Pourquoi multiplie-t-on par 4 le nombre de battements comptés en 15 secondes ?', 'Une minute contient 4 fois 15 secondes. Compter peu de temps est plus précis juste après l’effort, car le pouls change vite.'), qr('Pourquoi un élève entraîné retrouve-t-il plus vite son pouls de repos ?', 'Son cœur envoie plus de sang à chaque battement : ses muscles reçoivent assez de dioxygène avec moins de battements.')],
    conclusion: 'Pendant l’effort, le cœur et la respiration accélèrent ensemble pour apporter plus de dioxygène et de glucose aux muscles. Après l’effort, ils ralentissent peu à peu : l’organisme a encore besoin de dioxygène pendant quelques minutes.',
    criteres: ['Les calculs par minute sont justes.', 'Les deux courbes ont un titre, des axes et des unités.', 'La conclusion relie le cœur, la respiration et les muscles.'],
  },
  quiz: [
    quiz('Dans la cellule, le glucose est oxydé grâce :', ['au diazote', 'au dioxygène', 'au dioxyde de carbone'], 1, 'Le dioxygène vient de l’air, par les poumons et le sang.'),
    quiz('Dans un muscle, la plus grande partie de l’énergie libérée devient :', ['chaleur', 'mouvement', 'lumière'], 0, 'Environ trois quarts, contre un quart pour le mouvement.'),
    quiz('Pour oxyder deux molécules de glucose, il faut :', ['deux molécules de dioxygène', 'six molécules de dioxygène', 'douze molécules de dioxygène'], 2, 'Il en faut six pour chaque glucose : 2 × 6 = 12.'),
    quiz('Le sang arrive au muscle par :', ['une artère', 'une veine', 'un nerf'], 0, 'L’artère apporte le dioxygène et le glucose, la veine emporte le dioxyde de carbone.'),
    quiz('Des graines germées chauffent dans un flacon isolant parce qu’elles :', ['reçoivent du soleil', 'respirent', 'sont mouillées'], 1, 'Des graines tuées, mouillées elles aussi, ne chauffent pas.'),
  ],
});
