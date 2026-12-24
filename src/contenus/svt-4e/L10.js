// SVT 4e, L10 : La contamination par les micro-organismes. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(10, 'La contamination par les micro-organismes', 'Comment les microbes nous contaminent', {
  objectifs: ['Définir un microbe et classer les microbes.', 'Identifier les voies de pénétration et les modes de contagion.', 'Définir la prolifération, la septicémie et la toxémie.', 'Distinguer asepsie et antisepsie.', 'Citer des IST, leurs signes et leur prévention, et les barrières naturelles du corps.'],
  prerequis: ['Utiliser un microscope.', 'Le rôle des leucocytes (leçon 3).', 'La multiplication répétée par 2.'],
  cours: [
    section('1. Les microbes et leur diversité', `Un **microbe**, ou micro-organisme, est trop petit pour être vu à l’œil nu. Il y en a partout : air, eau, sol, peau, intestin.

| Groupe | Description | Exemples de maladies |
|---|---|---|
| **Bactéries** | une cellule sans vrai noyau : coques (rondes), bacilles (bâtonnets) | tuberculose, choléra, tétanos |
| **Protozoaires** | une cellule avec un noyau | paludisme, amibiase |
| **Champignons microscopiques** | levures, moisissures | mycoses, teigne |
| **Virus** | beaucoup plus petits, **pas de cellule** ; vivent aux dépens d’une cellule | grippe, sida, rougeole |

Les microbes **pathogènes** provoquent des maladies. D’autres sont **utiles** : ceux du lait caillé, du pain ou de notre intestin.`),
    section('2. Contamination et contagion', `La **contamination** est l’entrée d’un microbe dans le corps. Les **voies de pénétration** sont : la **peau** blessée ou piquée, les **muqueuses** des voies respiratoires, du tube digestif, des yeux et des organes génitaux.

La **contagion** est le passage d’un microbe d’une personne à une autre :
- **directe** : contact, postillons, rapport sexuel, de la mère à l’enfant ;
- **indirecte** : par l’eau, les aliments, un objet souillé ou un animal **vecteur**, comme l’anophèle femelle du paludisme.

Le corps a des **barrières naturelles** : la peau et la sueur, les cils et le mucus du nez, les larmes, la salive, l’acide de l’estomac, les bonnes bactéries de l’intestin.`),
    section('3. Prolifération, septicémie et toxémie', `Une fois entrés, les microbes se multiplient : c’est la **prolifération**. Une bactérie se divise en deux toutes les **20 à 30 minutes** si la chaleur, l’humidité et la nourriture lui conviennent.

Autour d’une plaie, la peau devient rouge, chaude, gonflée et douloureuse : c’est l’**inflammation**. Des leucocytes avalent les microbes : c’est la **phagocytose**.

Si la défense est débordée :
- **septicémie** : les microbes passent dans le **sang** et se répandent dans tout le corps ;
- **toxémie** : les microbes restent sur place, mais leur poison, la **toxine**, passe dans le sang. C’est le cas du **tétanos** et de la diphtérie.

Ce sont deux urgences.`),
    section('4. Se protéger : asepsie, antisepsie et IST', `À la suite des travaux de **Pasteur**, on distingue :
- l’**asepsie** : on **empêche** les microbes d’arriver (instruments stérilisés, gants, mains lavées) ;
- l’**antisepsie** : on **détruit** les microbes déjà présents sur la peau ou une plaie (alcool, eau de Javel diluée pour les objets, solution antiseptique).

Gestes simples : se laver les mains au savon, boire de l’eau potable, se vacciner, dormir sous moustiquaire, couvrir une plaie propre.

Les **infections sexuellement transmissibles (IST)** : la **gonococcie** (brûlures, écoulement), la **syphilis** (chancre indolore, puis boutons), l’**hépatite B** (fatigue, jaunisse ; un vaccin existe), le **sida** (dû au **VIH**, longtemps sans signe). Prévention : abstinence, fidélité réciproque entre partenaires testés, **préservatif**, dépistage. Le VIH ne se transmet ni en se serrant la main ni en mangeant ensemble.`),
  ],
  essentiel: [
    retenir('definition', 'Contamination et contagion', 'Contamination : entrée du microbe dans le corps. Contagion : passage d’une personne à une autre.'),
    retenir('definition', 'Septicémie et toxémie', 'Septicémie : microbes dans le sang. Toxémie : toxine dans le sang.'),
    retenir('definition', 'Asepsie et antisepsie', 'L’asepsie empêche l’arrivée des microbes ; l’antisepsie les détruit.'),
  ],
  visualisations: [
    tri('Asepsie ou antisepsie ?', 'Range chaque geste.', [['asepsie', 'Asepsie'], ['antisepsie', 'Antisepsie']], [
      ['Stériliser les instruments avant une opération', 'asepsie', 'On empêche les microbes d’arriver.'],
      ['Mettre un antiseptique sur une plaie', 'antisepsie', 'On détruit les microbes déjà là.'],
      ['Porter des gants stériles', 'asepsie', 'Les gants forment une barrière propre.'],
      ['Frotter la peau à l’alcool avant une piqûre', 'antisepsie', 'L’alcool détruit des microbes de la peau.'],
      ['Couvrir une plaie propre avec un pansement stérile', 'asepsie', 'Le pansement empêche l’entrée de nouveaux microbes.'],
    ]),
    ordre('Une plaie mal soignée', 'Remets les événements dans l’ordre.', ['Une épine perce la peau', 'Des bactéries entrent dans la plaie', 'Elles se multiplient', 'La peau devient rouge, chaude et gonflée', 'Les leucocytes sont débordés', 'Les bactéries passent dans le sang : septicémie']),
  ],
  exemples: [
    exemple('Calculer une prolifération', 'Une bactérie entre dans une plaie et se divise toutes les 30 minutes. Combien y en a-t-il après 3 heures ?', ['3 heures, c’est 6 fois 30 minutes : il y a 6 divisions.', 'Le nombre double à chaque fois : 1 × 2 × 2 × 2 × 2 × 2 × 2 = 64.'], 'Il y a 64 bactéries après 3 heures. Au bout de 10 heures, il y en aurait plus d’un million : il faut nettoyer une plaie tout de suite.'),
    exemple('Septicémie ou toxémie ?', 'Deux malades ont une plaie infectée. Chez Aly, on trouve des bactéries dans le sang. Chez Binta, pas de bactérie dans le sang, mais une toxine et des muscles raides. Nomme chaque cas.', ['Aly : les microbes eux-mêmes circulent.', 'Binta : seul le poison circule ; les muscles raides font penser au tétanos.'], 'Aly souffre d’une septicémie, Binta d’une toxémie. Le vaccin protège du tétanos.'),
  ],
  exercices: [
    choix(1, 'Lequel de ces microbes n’est pas une cellule ?', ['la bactérie', 'le virus', 'la levure', 'l’amibe'], 1, 'Le **virus** a besoin d’une cellule pour se multiplier.'),
    choix(1, 'Le paludisme se transmet par :', ['une poignée de main', 'la piqûre d’un moustique', 'l’eau souillée'], 1, 'L’**anophèle femelle** transporte le parasite : c’est un vecteur.'),
    nombre(2, 'Des bactéries doublent toutes les 30 minutes. Il y en a 100 à midi. Combien y en a-t-il à 14 h ?', 1600, 'bactéries', 'De midi à 14 h, il y a 4 périodes de 30 minutes.', '100 × 2 × 2 × 2 × 2 = 1 600.'),
    libre(2, 'Classe ces contagions en directes ou indirectes : postillons d’un malade grippé ; eau d’un puits souillé ; rapport sexuel ; piqûre de moustique.', 'Directes : postillons, rapport sexuel.', 'Indirectes : eau du puits, piqûre de moustique, car il y a un intermédiaire.'),
    libre(3, 'Un élève se blesse le pied avec un clou rouillé dans la cour. Écris, dans l’ordre, les gestes à faire et justifie chacun.', 'Se laver les mains : asepsie, pour ne pas apporter de microbes.', 'Laver la plaie à l’eau propre et au savon, puis appliquer un antiseptique : antisepsie.', 'Couvrir avec un pansement propre, puis aller au poste de santé : le tétanos est possible, il faut vérifier le vaccin.'),
  ],
  questions: [
    qr('Pourquoi conserve-t-on les aliments au réfrigérateur ?', 'Le froid ralentit beaucoup la multiplication des microbes, sans les tuer.'),
    qr('Peut-on manger avec une personne qui vit avec le VIH ?', 'Oui. Le VIH se transmet par le sang, les rapports sexuels non protégés et de la mère à l’enfant, pas par les repas ni les poignées de main.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Suivre une prolifération',
    objectif: 'Observer des microbes, puis relier leur nombre au temps et à la température.',
    consignes: ['Dans l’atelier 3D, observe quatre prélèvements au microscope et classe-les.', 'Place des bactéries à plusieurs températures et compte-les au fil des heures.', 'Suis une plaie propre et une plaie sale.', 'Choisis les gestes d’asepsie et d’antisepsie.'],
    questions: [qr('À quelle température les bactéries se multiplient-elles le plus vite ?', 'Vers 37 °C, la température du corps.'), qr('Le froid tue-t-il les bactéries ?', 'Non : il arrête leur multiplication, qui reprend au chaud.')],
  },
  fiche: {
    titre: 'TP : observer des micro-organismes de l’eau',
    objectifs: ['Préparer une infusion et l’observer au microscope.', 'Décrire et dessiner un micro-organisme.'],
    prerequis: ['Mise au point du microscope.'],
    problematique: 'Une eau qui paraît claire peut-elle contenir des êtres vivants ?',
    hypotheses: ['Une infusion de foin contient des microbes invisibles à l’œil nu.', 'L’eau bouillie puis fermée en contient beaucoup moins.'],
    materiel: { virtuel: ['Atelier 3D « Comment les microbes nous contaminent » : microscope, culture, plaie, gestes de protection.'], reel: ['Foin ou herbe sèche, eau de mare, deux bocaux', 'Microscope, lames, lamelles, compte-gouttes'] },
    securite: ['Ne jamais goûter ni respirer de près une infusion.', 'Se laver les mains au savon à la fin et désinfecter le matériel à l’eau de Javel diluée.', 'On ne cultive pas de microbes venant d’une personne ou d’une plaie.'],
    protocole: ['Mettre du foin dans de l’eau de mare et laisser le bocal ouvert quatre jours à la lumière.', 'Préparer un second bocal avec de l’eau bouillie et le fermer : c’est le témoin.', 'Prélever une goutte de chaque bocal et la placer entre lame et lamelle.', 'Observer au faible puis au fort grossissement.', 'Dessiner un micro-organisme et noter ses mouvements.'],
    tableau: tableau('Observations', ['Prélèvement', 'Organismes visibles ?', 'Forme', 'Mouvement'], ['Infusion de foin', 'Eau bouillie fermée (témoin)'], ['Infusion : nombreux êtres mobiles, par exemple des paramécies en forme de pantoufle.', 'Témoin : presque rien.']),
    observations: ['Note le grossissement utilisé.', 'Note le nombre approximatif d’êtres vus.'],
    questions: [qr('Les paramécies rendent-elles malade ?', 'En général non : tous les microbes ne sont pas pathogènes.'), qr('Pourquoi une eau claire n’est-elle pas toujours potable ?', 'Les microbes sont invisibles à l’œil nu.')],
    conclusion: 'Une eau d’apparence claire peut contenir de nombreux êtres vivants visibles seulement au microscope : ce sont des microbes. Beaucoup sont inoffensifs, certains sont pathogènes.',
    criteres: ['Le dessin a un titre, un grossissement et des légendes.', 'La comparaison avec le témoin est faite.', 'Les règles d’hygiène sont respectées.'],
  },
  quiz: [
    quiz('La toxémie est le passage dans le sang :', ['de microbes', 'd’une toxine', 'de globules blancs'], 1, 'Le microbe reste dans la plaie, son poison circule.'),
    quiz('Stériliser une seringue, c’est de :', ['l’asepsie', 'la contagion', 'la phagocytose'], 0, 'On empêche les microbes d’arriver.'),
    quiz('La phagocytose est faite par :', ['les hématies', 'des leucocytes', 'les plaquettes'], 1, 'Certains globules blancs avalent les microbes.'),
  ],
});
