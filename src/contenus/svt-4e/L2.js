// SVT 4e, L2 : Digestion et absorption intestinale. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(2, 'Digestion et absorption intestinale chez l’espèce humaine', 'Du plat de riz au sang', {
  objectifs: ['Expliquer l’importance de la mastication.', 'Interpréter des expériences de digestion : action, conditions et spécificité des enzymes.', 'Définir la simplification moléculaire et l’absorption intestinale.', 'Relier des troubles digestifs à de mauvais comportements alimentaires.'],
  prerequis: ['Les nutriments et leurs tests (5e, leçon 4).', 'Le trajet des aliments dans le tube digestif.'],
  cours: [
    section('1. Le trajet des aliments et l’action mécanique', `Les aliments suivent le **tube digestif** : bouche, œsophage, estomac, intestin grêle, gros intestin, rectum, anus. Des **glandes** y versent des sucs : glandes salivaires, estomac, foie (bile), pancréas, intestin.

L’action **mécanique** réduit les aliments en petits morceaux :
- les dents **broient** et la salive mouille : on obtient le **bol alimentaire** ;
- l’estomac **brasse** : on obtient une bouillie, le **chyme**.

Mâcher longtemps est utile : de petits morceaux offrent une plus grande surface aux sucs digestifs.`),
    section('2. L’action chimique : les enzymes', `Les sucs digestifs contiennent des **enzymes**. Une enzyme est une substance qui accélère la coupure des grosses molécules.

Une enzyme :
- est **spécifique** : l’amylase coupe l’amidon, la pepsine coupe les protides, la lipase coupe les lipides ;
- agit surtout vers **37 °C** ; le froid la ralentit, l’ébullition la **détruit** ;
- a besoin d’un milieu convenable : la pepsine de l’estomac agit en milieu **acide**, les enzymes de l’intestin en milieu presque neutre ou un peu basique.

La **bile** ne contient pas d’enzyme. Elle disperse les graisses en fines gouttelettes : c’est l’**émulsion**, qui aide la lipase.`),
    section('3. La simplification moléculaire', `Les grosses molécules deviennent de petites molécules solubles, les **nutriments** :

- **amidon** → maltose → **glucose** ;
- **protides** → polypeptides → **acides aminés** ;
- **lipides** → **acides gras** et **glycérol**.

L’eau, les sels minéraux et les vitamines sont déjà petits : ils ne sont pas digérés. La **cellulose** des végétaux (les fibres) n’est pas digérée par nos enzymes, mais elle facilite le transit.`),
    section('4. L’absorption et l’hygiène de la digestion', `L’**absorption intestinale** est le passage des nutriments de l’intestin grêle vers le **sang** et la **lymphe**. La paroi est faite de plis couverts de **villosités**, elles-mêmes couvertes de microvillosités. Cette paroi est très fine, très étendue (environ 200 m² selon les manuels) et riche en vaisseaux.

Le glucose, les acides aminés, l’eau et les sels minéraux passent dans le sang. Les produits des graisses passent surtout dans la lymphe. Les restes vont dans le gros intestin, qui reprend de l’eau, puis sont rejetés.

Des troubles viennent souvent de mauvaises habitudes : caries, indigestion après un repas trop gras, **constipation** par manque de fibres et d’eau, **diarrhée** due à des aliments ou à une eau souillés. On les évite en mâchant bien, en mangeant à heures régulières des repas variés, en buvant de l’eau potable et en se lavant les mains.`),
  ],
  essentiel: [
    retenir('definition', 'Digestion', 'Transformation des aliments en nutriments solubles par des actions mécaniques et chimiques.'),
    retenir('definition', 'Enzyme', 'Substance d’un suc digestif qui accélère la coupure d’un type de molécule, surtout vers 37 °C.'),
    retenir('definition', 'Absorption intestinale', 'Passage des nutriments de l’intestin grêle vers le sang et la lymphe.'),
  ],
  visualisations: [
    ordre('Le voyage du repas', 'Remets les organes traversés dans l’ordre.', ['Bouche', 'Œsophage', 'Estomac', 'Intestin grêle', 'Gros intestin', 'Anus']),
    tri('Que devient-il ?', 'Range chaque constituant selon ce qu’il devient.', [['digere', 'Coupé par des enzymes'], ['direct', 'Absorbé sans être coupé'], ['rejete', 'Rejeté']], [
      ['L’amidon du riz', 'digere', 'Il devient du maltose, puis du glucose.'],
      ['L’eau', 'direct', 'Ses molécules sont déjà très petites.'],
      ['Les protides du poisson', 'digere', 'Ils deviennent des acides aminés.'],
      ['La cellulose du chou', 'rejete', 'Aucune de nos enzymes ne la coupe.'],
      ['L’huile', 'digere', 'La bile la disperse, puis la lipase la coupe.'],
      ['Le sel', 'direct', 'Les sels minéraux dissous passent dans le sang.'],
      ['La vitamine C de l’orange', 'direct', 'Les vitamines sont assez petites pour passer.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter une expérience in vitro', 'Trois tubes contiennent de l’empois d’amidon. A : salive, 37 °C. B : eau, 37 °C. C : salive bouillie, 37 °C. Après 15 minutes, l’eau iodée bleuit B et C, mais pas A. Conclus.', ['A et B diffèrent par la salive : c’est elle qui fait disparaître l’amidon.', 'A et C diffèrent par l’ébullition de la salive : la chaleur a détruit la substance active.', 'La liqueur de Fehling donne un précipité rouge brique dans A : un sucre, le maltose, est apparu.'], 'La salive contient une enzyme, l’amylase, qui transforme l’amidon en maltose. L’ébullition la détruit.'),
    exemple('Pourquoi mâcher ?', 'Un cube de viande de 2 cm de côté est coupé en 8 petits cubes de 1 cm de côté. Compare les surfaces.', ['Un cube a 6 faces. Grand cube : 6 × 2 × 2 = 24 cm².', 'Huit petits cubes : 8 × 6 × 1 = 48 cm².'], 'La surface a doublé pour la même quantité de viande : les enzymes travaillent sur plus de places à la fois.'),
  ],
  exercices: [
    choix(1, 'Quel suc digestif commence la digestion de l’amidon ?', ['la bile', 'la salive', 'le suc gastrique'], 1, 'La **salive** contient l’amylase salivaire.'),
    choix(1, 'Les protides sont transformés à la fin de la digestion en :', ['glucose', 'acides gras', 'acides aminés', 'maltose'], 2, 'Les protides donnent des **acides aminés**.'),
    libre(2, 'Une élève dit : « La bile digère les graisses. » Corrige sa phrase.', 'La bile n’a pas d’enzyme : elle **émulsionne** les graisses, c’est-à-dire qu’elle les disperse en gouttelettes.', 'C’est la **lipase** qui les coupe ensuite.'),
    nombre(2, 'La surface d’un intestin grêle est de 200 m². Un terrain de volley mesure 18 m sur 9 m. Quelle est la surface du terrain, en m² ?', 162, 'm²', '18 × 9 = 162.', 'La surface d’absorption de 200 m² dépasse donc celle d’un terrain de volley.'),
    libre(3, 'On met du blanc d’œuf cuit dans quatre tubes à 37 °C : A, eau ; B, pepsine seule ; C, pepsine et acide ; D, pepsine bouillie et acide. Le blanc d’œuf ne disparaît que dans C. Que montrent les comparaisons B et C, puis C et D ?', 'B et C : la pepsine n’agit que si le milieu est **acide**, comme dans l’estomac.', 'C et D : l’ébullition **détruit** la pepsine.', 'Le tube A est le témoin : le blanc d’œuf ne disparaît pas tout seul.'),
  ],
  questions: [
    qr('Pourquoi la digestion est-elle nécessaire ?', 'Les grosses molécules ne peuvent pas traverser la paroi de l’intestin. Coupées en nutriments, elles passent dans le sang.'),
    qr('Pourquoi les fibres sont-elles utiles alors qu’elles ne sont pas digérées ?', 'Elles font avancer les restes dans l’intestin et évitent la constipation.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Digérer de l’amidon dans un tube',
    objectif: 'Montrer l’action de l’amylase salivaire et l’effet de la température.',
    consignes: ['Dans l’atelier 3D, prépare les tubes au bain-marie et fais les tests à l’eau iodée et à la liqueur de Fehling.', 'Change une seule condition à la fois : enzyme, température, salive bouillie.', 'Suis ensuite un repas dans le tube digestif et observe une villosité.'],
    questions: [qr('Pourquoi place-t-on un tube sans salive ?', 'C’est le témoin : il montre que l’amidon ne disparaît pas tout seul.'), qr('Pourquoi 37 °C ?', 'C’est la température du corps, où les enzymes digestives sont très actives.')],
  },
  fiche: {
    titre: 'TP : digestion de l’amidon par la salive',
    objectifs: ['Réaliser une digestion in vitro avec un témoin.', 'Interpréter les tests à l’eau iodée et à la liqueur de Fehling.'],
    prerequis: ['Tests de l’amidon et du glucose (5e, leçon 4).'],
    problematique: 'Que devient l’amidon du pain quand on le mâche longtemps ?',
    hypotheses: ['La salive transforme l’amidon en un sucre.', 'La chaleur forte détruit la substance active de la salive.'],
    materiel: { virtuel: ['Atelier 3D « Du plat de riz au sang » : bain-marie, tubes, réactifs, tube digestif, villosité.'], reel: ['Empois d’amidon à 1 %, salive de l’élève qui manipule, eau distillée', 'Bain-marie à 37 °C, tubes, eau iodée, liqueur de Fehling, pince en bois'] },
    securite: ['Chaque élève n’utilise que sa propre salive ; les tubes sont désinfectés à la fin.', 'Lunettes pour le test de Fehling, qui se fait avec le professeur.', 'L’eau iodée tache la peau et les vêtements.'],
    protocole: ['Verser la même quantité d’empois d’amidon dans trois tubes A, B et C.', 'Ajouter dans A de la salive, dans B de l’eau, dans C de la salive bouillie.', 'Placer les tubes au bain-marie à 37 °C pendant 15 minutes.', 'Prélever une goutte de chaque tube et faire le test à l’eau iodée.', 'Avec le reste, faire le test de Fehling à chaud.'],
    tableau: tableau('Résultats des tests après 15 minutes', ['Tube', 'Eau iodée', 'Liqueur de Fehling', 'Amidon présent ?', 'Sucre présent ?'], ['A : salive', 'B : eau', 'C : salive bouillie'], ['A : eau iodée brun-jaune, Fehling rouge brique ; plus d’amidon, un sucre est apparu.', 'B et C : eau iodée bleu-noir, Fehling bleue ; l’amidon est resté.']),
    observations: ['Note la couleur de chaque test.', 'Note le temps au bout duquel l’eau iodée ne bleuit plus dans A.'],
    questions: [qr('Quelle comparaison prouve le rôle de la salive ?', 'A et B : la seule différence est la salive.'), qr('Que montre le tube C ?', 'L’ébullition a détruit l’enzyme de la salive.')],
    conclusion: 'La salive contient une enzyme, l’amylase, qui transforme l’amidon en un sucre, le maltose, à 37 °C. Une forte chaleur la détruit.',
    criteres: ['Un seul facteur change entre deux tubes comparés.', 'Le tableau est complet.', 'La conclusion nomme l’enzyme et le produit formé.'],
  },
  quiz: [
    quiz('Une enzyme bouillie :', ['agit plus vite', 'ne fonctionne plus', 'digère tout'], 1, 'La forte chaleur la détruit.'),
    quiz('L’absorption intestinale se fait surtout dans :', ['l’estomac', 'l’intestin grêle', 'le gros intestin'], 1, 'Ses villosités offrent une très grande surface.'),
    quiz('La bile est fabriquée par :', ['le foie', 'le pancréas', 'l’estomac'], 0, 'Le foie la fabrique et la vésicule biliaire la garde en réserve.'),
  ],
});
