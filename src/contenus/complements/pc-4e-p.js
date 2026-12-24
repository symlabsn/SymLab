// Compléments des chapitres P1 à P8 de Physique-chimie 4e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_PC_4E_P = {
  'pc-4e:P1': {
    cours: [
      methode(5, `**Méthode pour décider : physique ou chimique ?**
1. Nommer les substances présentes **avant**.
2. Nommer les substances présentes **après**.
3. Comparer : si ce sont les mêmes, le phénomène est physique ; si une substance nouvelle est apparue, il est chimique.

**Méthode pour lire une courbe de changement d’état** : on repère les parties où la température monte et le **palier** où elle ne bouge plus. Le palier est la durée du changement d’état : la matière reçoit de la chaleur, mais sa température reste fixe. Pour l’eau pure, sous la pression normale, la fusion se fait à 0 °C et l’ébullition à 100 °C.

**Erreurs fréquentes** :
- confondre **fusion** et **dissolution** : le sucre se dissout dans le thé, il ne fond pas ; il faudrait le chauffer seul ;
- croire que la « fumée » blanche au-dessus d’une marmite est de la vapeur : la vapeur d’eau est invisible, on voit des gouttelettes d’eau liquide ;
- croire que l’eau doit bouillir pour s’évaporer : une flaque sèche bien au-dessous de 100 °C ;
- penser que la masse diminue quand un solide fond : seul le volume change.`),
    ],
    exemples: [
      {
        titre: 'Le canari qui sue',
        enonce: 'Un canari en terre rempli d’eau est posé à l’ombre, dans un courant d’air. Sa paroi est humide et l’eau est fraîche. Pourquoi ?',
        etapes: [
          'La terre cuite est poreuse : un peu d’eau traverse la paroi et arrive à l’extérieur.',
          'Cette eau s’évapore. C’est un changement d’état de liquide à gaz, donc un phénomène physique.',
          'Pour s’évaporer, l’eau prend de la chaleur à la paroi et à l’eau du canari, qui se refroidit.',
          'Le vent emporte la vapeur : l’évaporation va plus vite et l’eau est plus fraîche.',
        ],
        conclusion: 'L’**évaporation** à la surface du canari refroidit l’eau. Aucune substance nouvelle n’apparaît.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Le givre se forme directement à partir de la vapeur d’eau, sans passer par l’eau liquide. Le passage inverse, du solide au gaz, s’appelle :',
        reponse: { type: 'choix', options: ['la fusion', 'la sublimation', 'l’ébullition', 'la solidification'], correct: 1 },
        corrige: ['Du solide au gaz sans passer par le liquide, c’est la **sublimation**.'],
      },
      {
        niveau: 2,
        enonce: 'On fait fondre 80 g de glace dans une casserole, puis l’eau bout. On arrête quand il reste 62 g d’eau liquide. Quelle masse de vapeur (en g) est partie dans l’air ?',
        reponse: { type: 'nombre', valeur: 18, unite: 'g' },
        corrige: ['La masse se conserve : la glace a donné 80 g d’eau.', 'Vapeur partie : 80 − 62 = **18 g**.'],
      },
      {
        niveau: 2,
        enonce: 'On chauffe un solide pur. Sa température monte, reste à 80 °C pendant 6 minutes, puis monte encore. Que se passe-t-il pendant ces 6 minutes ?',
        reponse: { type: 'choix', options: ['le chauffage est en panne', 'le solide fond', 'le liquide bout', 'une réaction chimique a lieu'], correct: 1 },
        corrige: ['Un palier de température montre un changement d’état d’un corps pur.', 'On partait d’un solide : à 80 °C, il **fond**.'],
      },
      {
        niveau: 3,
        enonce: 'Une vendeuse prépare du gingembre (« gnamakoudji ») : elle râpe le gingembre, le presse avec de l’eau, filtre, ajoute du sucre et met au congélateur. Un reste oublié au soleil mousse et sent l’alcool le lendemain. Classe les étapes en phénomènes physiques et chimiques, avec une justification.',
        reponse: { type: 'libre' },
        indice: 'Pour chaque étape, demande-toi si une substance nouvelle apparaît.',
        corrige: ['Râper, presser, filtrer, dissoudre le sucre et congeler sont des phénomènes **physiques** : les substances restent les mêmes.', 'La boisson qui mousse et sent l’alcool subit une fermentation : du gaz et de l’alcool apparaissent. C’est un phénomène **chimique**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi des gouttes d’eau apparaissent-elles sur une bouteille sortie du réfrigérateur ?', reponse: 'La vapeur d’eau invisible de l’air se refroidit au contact du verre et redevient liquide : c’est une liquéfaction.' },
      { question: 'Dans une expérience, pourquoi ne change-t-on qu’un facteur à la fois ?', reponse: 'Pour être sûr que c’est bien ce facteur qui explique la différence observée.' },
    ],
    quiz: [
      { question: 'La surface libre d’un liquide au repos est :', options: ['parallèle au fond du récipient', 'plane et horizontale', 'toujours bombée', 'inclinée comme le récipient'], correct: 1, explication: 'Elle reste horizontale même si on penche le récipient.' },
      { question: 'L’eau d’une flaque disparaît au soleil. C’est :', options: ['une ébullition', 'une évaporation', 'une fusion', 'une réaction chimique'], correct: 1, explication: 'La vaporisation est lente et se fait à la surface.' },
    ],
  },
  'pc-4e:P2': {
    cours: [
      methode(4, `**Méthode pour convertir** : écrire le préfixe comme une puissance de dix, puis multiplier.
- 3,5 km : kilo signifie 10³, donc 3,5 × 1 000 = 3 500 m ;
- 40 mg : milli signifie 10⁻³, donc 40 × 0,001 = 0,04 g.

**Méthode pour l’écriture scientifique** : on place la virgule après le premier chiffre différent de zéro, puis on compte de combien de rangs elle a bougé. Vers la gauche, l’exposant est positif ; vers la droite, il est négatif.

**Méthode pour mesurer un tout petit objet** : on en empile plusieurs identiques, on mesure l’ensemble, puis on divise. L’erreur de lecture est elle aussi divisée.

**Erreurs fréquentes** :
- commencer la mesure au bord de la règle au lieu du **zéro** ;
- lire en biais : c’est l’erreur de parallaxe ;
- garder dans la moyenne une valeur visiblement fausse ;
- convertir une aire ou un volume comme une longueur : 1 m³ vaut 1 000 L, soit 1 000 000 cm³ ;
- donner un résultat plus précis que l’instrument.`),
    ],
    exemples: [
      {
        titre: 'L’épaisseur d’une feuille',
        enonce: 'Une ramette de 500 feuilles a une épaisseur de 5,0 cm. Quelle est l’épaisseur d’une feuille, en millimètres et en écriture scientifique, en mètres ?',
        etapes: [
          'On convertit : 5,0 cm, c’est 50 mm.',
          'On divise par le nombre de feuilles : 50 ÷ 500 = 0,1 mm.',
          'En mètres : 0,1 × 0,001 = 0,0001 m.',
          'La virgule avance de quatre rangs vers la droite : l’exposant est −4.',
        ],
        conclusion: 'Une feuille a une épaisseur de **0,1 mm**, soit **1 × 10⁻⁴ m**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'La distance de Dakar à Thiès est d’environ 70 km. Combien de mètres cela fait-il ?',
        reponse: { type: 'nombre', valeur: 70000, unite: 'm' },
        corrige: ['1 km vaut 1 000 m.', '70 × 1 000 = **70 000 m**.'],
      },
      {
        niveau: 2,
        enonce: 'Dix oscillations d’un pendule durent 15,2 s. Quelle est la durée d’une oscillation, en secondes ?',
        reponse: { type: 'nombre', valeur: 1.52, unite: 's' },
        corrige: ['On divise la durée totale par le nombre d’oscillations.', '15,2 ÷ 10 = **1,52 s**.'],
      },
      {
        niveau: 2,
        enonce: 'Quatre groupes mesurent la masse du même caillou : 48 g, 49 g, 84 g et 50 g. Une valeur est manifestement fausse. Quelle est la moyenne des autres, en grammes ?',
        reponse: { type: 'nombre', valeur: 49, unite: 'g' },
        indice: 'Quelle valeur est très loin des autres ?',
        corrige: ['84 g est très éloigné : les chiffres de 48 ont sans doute été inversés. On écarte cette valeur.', '48 + 49 + 50 = 147 et 147 ÷ 3 = **49 g**.'],
      },
      {
        niveau: 3,
        enonce: 'Un robinet mal fermé laisse tomber une goutte de 0,05 mL chaque seconde. Quel volume d’eau est perdu en une journée, en litres ?',
        reponse: { type: 'nombre', valeur: 4.32, unite: 'L' },
        indice: 'Combien de secondes y a-t-il dans 24 h ?',
        corrige: ['Une journée dure 24 × 3 600 = 86 400 s.', 'Volume perdu : 86 400 × 0,05 = 4 320 mL.', '4 320 ÷ 1 000 = **4,32 L**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi mesure-t-on dix oscillations plutôt qu’une seule ?', reponse: 'Le temps de réaction de la main fait une erreur fixe. En divisant par dix, on divise aussi cette erreur.' },
      { question: 'Quelle différence y a-t-il entre une grandeur et une unité ?', reponse: 'La grandeur est ce que l’on mesure, par exemple une longueur. L’unité est ce qui sert de référence, par exemple le mètre.' },
    ],
    quiz: [
      { question: 'L’écriture scientifique de 45 000 est :', options: ['45 × 10³', '4,5 × 10⁴', '0,45 × 10⁵', '4,5 × 10⁻⁴'], correct: 1, explication: 'Un seul chiffre non nul avant la virgule, et la virgule a reculé de quatre rangs.' },
      { question: 'Pour mesurer 7 mL de liquide avec précision, on choisit :', options: ['un bécher de 250 mL', 'une éprouvette graduée de 10 mL', 'un seau', 'une bouteille de 1 L'], correct: 1, explication: 'On prend l’instrument gradué dont la capacité est juste au-dessus du volume à mesurer.' },
    ],
  },
  'pc-4e:P3': {
    cours: [
      methode(4, `**Méthode pour identifier une substance** :
1. mesurer la masse m avec une balance ;
2. mesurer le volume V : par une formule si la forme est simple, par déplacement d’eau sinon ;
3. calculer ρ = m ÷ V ;
4. comparer avec un tableau de valeurs.

**Méthode pour choisir la bonne formule** : on part toujours de ρ = m ÷ V. Si on cherche la masse, m = ρ × V ; si on cherche le volume, V = m ÷ ρ. On vérifie les unités : des g/cm³ avec des grammes et des centimètres cubes.

**Un coup d’œil pour contrôler** : au-dessus de 1 g/cm³, l’objet coule dans l’eau ; au-dessous, il flotte.

**Erreurs fréquentes** :
- oublier de retirer la masse du récipient vide ;
- prendre le volume **final** de l’éprouvette au lieu de la différence ;
- croire qu’un gros objet a une masse volumique plus grande : elle ne dépend que de la substance ;
- donner une unité à la densité : elle n’en a pas ;
- dire « le fer est plus lourd que le bois » : 1 kg de fer et 1 kg de bois ont la même masse, pas le même volume.`),
    ],
    exemples: [
      {
        titre: 'Le miel du vendeur',
        enonce: 'Un pot vide a une masse de 180 g. Rempli de 500 mL de miel, il pèse 890 g. Le vendeur assure que son miel est pur. Un miel pur a une masse volumique voisine de 1,42 g/cm³. Que conclure ?',
        etapes: [
          'Masse du miel : 890 − 180 = 710 g.',
          'Volume : 500 mL, c’est 500 cm³.',
          'ρ = 710 ÷ 500 = 1,42 g/cm³.',
          'Si on avait ajouté de l’eau, la valeur serait plus petite et se rapprocherait de 1.',
        ],
        conclusion: 'La mesure donne **1,42 g/cm³** : rien n’indique que le miel a été coupé avec de l’eau.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un caillou fait monter le niveau d’une éprouvette de 40 mL à 65 mL. Quel est son volume, en cm³ ?',
        reponse: { type: 'nombre', valeur: 25, unite: 'cm³' },
        corrige: ['Volume du caillou : 65 − 40 = 25 mL.', '1 mL vaut 1 cm³ : le volume est **25 cm³**.'],
      },
      {
        niveau: 2,
        enonce: 'Quel volume, en cm³, occupe un bloc de cuivre de 448 g ? Donnée : ρ(cuivre) = 8,96 g/cm³.',
        reponse: { type: 'nombre', valeur: 50, unite: 'cm³' },
        corrige: ['V = m ÷ ρ.', '448 ÷ 8,96 = **50 cm³**.'],
      },
      {
        niveau: 2,
        enonce: 'On verse dans un verre du sirop (d = 1,3), de l’huile (d = 0,92) et de l’eau, sans mélanger. Dans quel ordre se rangent-ils, du bas vers le haut ?',
        reponse: { type: 'choix', options: ['huile, eau, sirop', 'sirop, eau, huile', 'eau, sirop, huile', 'sirop, huile, eau'], correct: 1 },
        corrige: ['Le liquide le plus dense va au fond.', '1,3 > 1 > 0,92 : **sirop, eau, huile**.'],
      },
      {
        niveau: 3,
        enonce: 'Un bidon plastique peut contenir 20 L. Il est vide et pèse 1 kg. Peut-on transporter ce bidon plein d’huile d’arachide sur un porte-bagages limité à 20 kg ? Donnée : ρ(huile) = 0,92 kg/L. Donne la masse totale, en kg.',
        reponse: { type: 'nombre', valeur: 19.4, unite: 'kg' },
        corrige: ['Masse d’huile : 0,92 × 20 = 18,4 kg.', 'Masse totale : 18,4 + 1 = **19,4 kg**.', 'C’est moins de 20 kg : c’est possible. Avec de l’eau, on aurait 21 kg, et ce serait trop.'],
      },
    ],
    questions: [
      { question: 'On coupe un bloc de fer en deux. Que devient sa masse volumique ?', reponse: 'Elle ne change pas : la masse et le volume sont tous les deux divisés par deux.' },
      { question: 'Pourquoi flotte-t-on plus facilement dans le lac Rose que dans un puits ?', reponse: 'L’eau du lac est très salée, donc plus dense que l’eau douce : elle porte mieux le corps.' },
    ],
    quiz: [
      { question: 'Un objet de masse 30 g et de volume 40 cm³, posé dans l’eau :', options: ['coule', 'flotte', 'se dissout', 'reste au milieu'], correct: 1, explication: '30 ÷ 40 = 0,75 : c’est plus petit que 1, il flotte.' },
      { question: 'La densité de l’aluminium est 2,7. Sa masse volumique est :', options: ['2,7 g/cm³', '2,7 kg/m³', '27 g/cm³', '0,27 g/cm³'], correct: 0, explication: 'En g/cm³, la masse volumique a la même valeur que la densité, soit 2 700 kg/m³.' },
    ],
  },
  'pc-4e:P4': {
    cours: [
      methode(5, `**Méthode pour calculer un poids** :
1. écrire la masse en **kilogrammes** (diviser les grammes par 1 000) ;
2. choisir la valeur de g du lieu ;
3. appliquer P = m × g et donner le résultat en newtons.
Pour retrouver une masse : m = P ÷ g.

**Méthode pour dessiner le poids** : marquer le centre de gravité G, choisir une échelle, calculer la longueur de la flèche, tracer la flèche verticale vers le bas à partir de G.

**Méthode pour vérifier une proportionnalité** : calculer P ÷ m pour chaque mesure. Si les quotients sont presque égaux, P est proportionnel à m et le graphique est une droite qui passe par l’origine.

**Erreurs fréquentes** :
- garder la masse en grammes dans P = m × g ;
- exprimer un poids en kilogrammes ;
- croire que la masse change sur la Lune ;
- dessiner la flèche perpendiculaire au sol en pente : le poids reste **vertical** ;
- dépasser le calibre du dynamomètre.`),
    ],
    exemples: [
      {
        titre: 'Le sac de l’élève',
        enonce: 'Le cartable d’Adama contient 3 livres de 400 g, 4 cahiers de 150 g et une trousse de 200 g. Le sac vide pèse 500 g. Quel est le poids total du cartable ? On prend g = 9,8 N/kg.',
        etapes: [
          'Livres : 3 × 400 = 1 200 g. Cahiers : 4 × 150 = 600 g.',
          'Masse totale : 1 200 + 600 + 200 + 500 = 2 500 g.',
          'En kilogrammes : 2 500 ÷ 1 000 = 2,5 kg.',
          'P = m × g, soit 2,5 × 9,8 = 24,5 N.',
        ],
        conclusion: 'Le poids du cartable est **24,5 N**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Avec quel instrument mesure-t-on directement un poids ?',
        reponse: { type: 'choix', options: ['une balance', 'un dynamomètre', 'une éprouvette', 'un fil à plomb'], correct: 1 },
        corrige: ['Le **dynamomètre** mesure un poids, en newtons. La balance donne une masse.'],
      },
      {
        niveau: 2,
        enonce: 'Un robot a une masse de 900 kg. Quel est son poids sur Mars, en newtons ? On prend g = 3,7 N/kg.',
        reponse: { type: 'nombre', valeur: 3330, unite: 'N' },
        corrige: ['P = m × g.', '900 × 3,7 = **3 330 N**.'],
      },
      {
        niveau: 2,
        enonce: 'On représente un poids de 35 N à l’échelle 1 cm pour 5 N. Quelle est la longueur de la flèche, en cm ?',
        reponse: { type: 'nombre', valeur: 7, unite: 'cm' },
        corrige: ['Il faut autant de centimètres que de fois 5 N dans 35 N.', '35 ÷ 5 = **7 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'Dans un lieu inconnu, un dynamomètre indique 8 N pour un objet de 5 kg. Quelle est l’intensité de la pesanteur, en N/kg ? De quel astre s’agit-il probablement ?',
        reponse: { type: 'nombre', valeur: 1.6, unite: 'N/kg' },
        corrige: ['g = P ÷ m.', '8 ÷ 5 = **1,6 N/kg**.', 'C’est la valeur de la **Lune**.'],
      },
    ],
    questions: [
      { question: 'Comment vérifie-t-on qu’un mur est vertical ?', reponse: 'Avec un fil à plomb : le poids du plomb tend le fil suivant la verticale du lieu.' },
      { question: 'Pourquoi dit-on que le poids est une action à distance ?', reponse: 'La Terre attire l’objet même quand elle ne le touche pas, par exemple pendant qu’il tombe.' },
    ],
    quiz: [
      { question: 'Un sac de ciment de 50 kg a, avec g = 9,8 N/kg, un poids de :', options: ['50 N', '490 N', '5,1 N', '59,8 N'], correct: 1, explication: '50 × 9,8 = 490.' },
      { question: 'Le graphique du poids en fonction de la masse, dans un même lieu, est :', options: ['une courbe qui redescend', 'une droite qui passe par l’origine', 'une droite horizontale', 'un cercle'], correct: 1, explication: 'P et m sont proportionnels.' },
    ],
  },
  'pc-4e:P5': {
    cours: [
      methode(7, `**Méthode pour brancher les appareils de mesure** :
- **ampèremètre** : ouvrir le circuit, insérer l’appareil dans la boucle, choisir le plus grand calibre, puis diminuer ;
- **voltmètre** : ne rien ouvrir, poser les deux fils de part et d’autre du dipôle.

**Méthode pour appliquer les lois** : se demander d’abord « série ou dérivation ? ».

| | Intensité | Tension |
|---|---|---|
| En série | partout la même | les tensions s’ajoutent |
| En dérivation | les intensités s’ajoutent | partout la même |

**Méthode pour chercher une panne** : vérifier la pile, puis chaque lampe, puis chaque fil, en changeant un seul élément à la fois.

**Erreurs fréquentes** :
- brancher un ampèremètre aux bornes de la pile : c’est un **court-circuit**, l’appareil peut être détruit ;
- croire que le courant est « usé » par la première lampe : en série, l’intensité est la même avant et après ;
- oublier de convertir les milliampères en ampères avant d’ajouter ;
- dire que la tension « traverse » une lampe : c’est le courant qui la traverse, la tension existe entre ses bornes.`),
    ],
    exemples: [
      {
        titre: 'Une guirlande de fête',
        enonce: 'Une guirlande contient 5 lampes identiques en série sur un générateur de 12 V. L’intensité est 100 mA. Quelle est la tension aux bornes de chaque lampe ? Quelle est l’intensité dans la dernière lampe, en ampères ?',
        etapes: [
          'En série, les tensions s’ajoutent et les lampes sont identiques.',
          'Tension d’une lampe : 12 ÷ 5 = 2,4 V.',
          'En série, l’intensité est la même partout : 100 mA dans la dernière lampe aussi.',
          'Conversion : 100 ÷ 1 000 = 0,1 A.',
        ],
        conclusion: 'Chaque lampe a une tension de **2,4 V** et une intensité de **0,1 A**. Si une seule lampe grille, toute la guirlande s’éteint.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Lequel de ces objets laisse passer le courant ?',
        reponse: { type: 'choix', options: ['une règle en plastique', 'une clé en fer', 'une gomme', 'un bâton de bois sec'], correct: 1 },
        corrige: ['Les métaux sont des conducteurs : **la clé en fer** laisse passer le courant.'],
      },
      {
        niveau: 2,
        enonce: 'Trois appareils sont branchés en dérivation. Ils sont traversés par 0,4 A, 250 mA et 0,15 A. Quelle est l’intensité dans la branche principale, en ampères ?',
        reponse: { type: 'nombre', valeur: 0.8, unite: 'A' },
        indice: 'Convertis d’abord 250 mA.',
        corrige: ['250 mA, c’est 0,25 A.', 'En dérivation, les intensités s’ajoutent : 0,4 + 0,25 + 0,15 = **0,8 A**.'],
      },
      {
        niveau: 2,
        enonce: 'Une lampe et un moteur sont en série avec une pile de 9 V. Le voltmètre indique 3,5 V aux bornes de la lampe. Quelle est la tension aux bornes du moteur, en volts ?',
        reponse: { type: 'nombre', valeur: 5.5, unite: 'V' },
        corrige: ['En série, les tensions s’ajoutent.', '9 − 3,5 = **5,5 V**.'],
      },
      {
        niveau: 3,
        enonce: 'Dans une maison, on branche sur la même multiprise un fer à repasser (5 A), un réfrigérateur (1,2 A) et une bouilloire (8 A). La multiprise porte l’indication « 10 A maximum ». Calcule l’intensité totale, en ampères, et dis ce qui risque d’arriver.',
        reponse: { type: 'nombre', valeur: 14.2, unite: 'A' },
        corrige: ['Les appareils sont en dérivation : 5 + 1,2 + 8 = **14,2 A**.', 'C’est plus que 10 A. Les fils de la multiprise chauffent et peuvent prendre feu. Il faut débrancher un appareil.'],
      },
    ],
    questions: [
      { question: 'Pourquoi un oiseau peut-il se poser sur un seul fil électrique sans danger ?', reponse: 'Ses deux pattes sont sur le même fil : il n’y a presque pas de tension entre elles, donc presque pas de courant dans son corps. Toucher deux fils ou un fil et le sol serait mortel.' },
      { question: 'Comment savoir dans quel sens circule le courant avec une DEL ?', reponse: 'La DEL ne s’allume que si le courant la traverse dans le sens de la flèche de son symbole. On la retourne si elle reste éteinte.' },
    ],
    quiz: [
      { question: 'On dévisse une lampe d’un montage en dérivation. L’autre lampe :', options: ['s’éteint', 'brille encore', 'grille', 'brille deux fois plus'], correct: 1, explication: 'Sa branche reste une boucle fermée avec le générateur.' },
      { question: 'Dans un circuit en série, l’ampèremètre lit 0,2 A avant la lampe. Après la lampe, il lit :', options: ['0,1 A', '0,2 A', '0 A', '0,4 A'], correct: 1, explication: 'L’intensité est la même en tout point d’un circuit en série.' },
    ],
  },
  'pc-4e:P6': {
    cours: [
      methode(4, `**Méthode pour classer une source** : imaginer l’objet seul dans une pièce totalement noire. S’il reste visible, il **produit** sa lumière : c’est une source primaire. S’il disparaît, il ne faisait que **renvoyer** la lumière : c’est une source secondaire.

**Méthode pour expliquer « je vois un objet »** : suivre la lumière, toujours dans le même sens : de la source, vers l’objet, puis vers l’œil. Trois conditions : une source, un objet éclairé et rien d’opaque entre l’objet et l’œil.

**Méthode pour comparer des éclairements** : on place le capteur à la même distance, dans la même direction, et on ne change qu’une chose à la fois. Quand on s’éloigne d’une petite lampe, l’éclairement baisse très vite.

**Erreurs fréquentes** :
- croire que l’œil envoie de la lumière : il la **reçoit** ;
- classer la Lune ou un miroir parmi les sources primaires ;
- penser qu’un tissu noir est éclairant parce qu’on le voit : on le distingue des objets plus clairs autour de lui ;
- croire que des lunettes de soleil ordinaires protègent pendant une éclipse.`),
    ],
    exemples: [
      {
        titre: 'Le gilet du cycliste',
        enonce: 'La nuit, Cheikh roule avec un gilet jaune à bandes argentées. Un automobiliste le voit de loin dans ses phares. Quand les phares sont éteints, le gilet est invisible. Le gilet est-il une source primaire ?',
        etapes: [
          'Sans phares, dans le noir, le gilet ne se voit pas : il ne produit pas de lumière.',
          'Avec les phares, les bandes renvoient la lumière vers l’automobiliste.',
          'Le trajet est : phare, gilet, œil du conducteur.',
        ],
        conclusion: 'Le gilet est une **source secondaire**. Pour être vu sans phares, Cheikh a besoin d’une lampe, source primaire.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Une lampe de poche allumée éclaire un livre dans le noir. Quel est le bon trajet de la lumière quand on voit le livre ?',
        reponse: { type: 'choix', options: ['œil, livre, lampe', 'lampe, livre, œil', 'lampe, œil, livre', 'livre, lampe, œil'], correct: 1 },
        corrige: ['La lumière part de la source, touche l’objet, puis arrive à l’œil : **lampe, livre, œil**.'],
      },
      {
        niveau: 1,
        enonce: 'Lequel de ces objets n’est **pas** un récepteur de lumière ?',
        reponse: { type: 'choix', options: ['un panneau solaire', 'le capteur d’un téléphone', 'une ampoule allumée', 'une feuille de manguier'], correct: 2 },
        corrige: ['L’**ampoule allumée** produit de la lumière : c’est une source. Les autres réagissent à la lumière reçue.'],
      },
      {
        niveau: 2,
        enonce: 'Une lampe fournit 400 lux à 1 m. Quand on double la distance, l’éclairement est divisé par 4. Quel éclairement lit-on à 2 m, en lux ?',
        reponse: { type: 'nombre', valeur: 100, unite: 'lux' },
        corrige: ['De 1 m à 2 m, la distance double : l’éclairement est divisé par 4.', '400 ÷ 4 = **100 lux**.'],
      },
      {
        niveau: 2,
        enonce: 'Pour lire sans se fatiguer, on conseille environ 300 lux. Cite deux façons d’augmenter l’éclairement d’un cahier sans acheter une nouvelle lampe.',
        reponse: { type: 'libre' },
        corrige: ['On peut **rapprocher** la lampe du cahier.', 'On peut nettoyer la lampe, s’installer près d’une fenêtre, ou choisir une table et un mur clairs qui renvoient la lumière.'],
      },
      {
        niveau: 3,
        enonce: 'Un détective trouve dans une grotte sans lumière un squelette de poisson blanc brillant. Son ami dit : « Il brille, il produit donc de la lumière. » Propose une expérience pour trancher et dis ce que tu attends dans chaque cas.',
        reponse: { type: 'libre' },
        indice: 'Que se passe-t-il si toutes les lampes sont éteintes ?',
        corrige: ['On éteint toutes les lampes et on attend quelques minutes dans le noir complet.', 'Si le squelette reste visible, il émet sa propre lumière. S’il devient invisible, il ne faisait que renvoyer celle des lampes : c’est une source secondaire.'],
      },
    ],
    questions: [
      { question: 'Un écran de téléphone allumé est-il une source primaire ou secondaire ?', reponse: 'Primaire : il reste visible dans le noir, car il produit sa lumière. Éteint, il devient une source secondaire.' },
      { question: 'Pourquoi un film photographique ou une peau peuvent-ils être abîmés par la lumière ?', reponse: 'Ce sont des récepteurs : la lumière reçue y provoque une transformation chimique, comme un coup de soleil.' },
    ],
    quiz: [
      { question: 'Dans une pièce totalement noire, on voit :', options: ['les objets blancs', 'les miroirs', 'seulement les sources primaires', 'les yeux d’un chat'], correct: 2, explication: 'Les autres objets n’ont aucune lumière à renvoyer, même les yeux d’un chat.' },
      { question: 'Une étoile qui brille dans le ciel est :', options: ['une source primaire', 'une source secondaire', 'un récepteur', 'un miroir'], correct: 0, explication: 'Comme le Soleil, elle produit sa lumière. Une planète, elle, renvoie celle du Soleil.' },
    ],
  },
  'pc-4e:P7': {
    cours: [
      methode(5, `**Méthode pour tracer une ombre** (source ponctuelle) :
1. placer la source S, l’objet opaque et l’écran ;
2. tracer les deux rayons qui frôlent les bords de l’objet ;
3. les prolonger jusqu’à l’écran : entre les deux, c’est l’**ombre portée**.

**Méthode pour calculer la taille d’une ombre** : c’est une situation de Thalès.
diamètre de l’ombre = diamètre de l’objet × (distance source-écran ÷ distance source-objet).

**Méthode avec une source étendue** : tracer les rayons issus des **deux bords** de la source. Les points qui ne reçoivent rien sont dans l’ombre, ceux qui voient une partie de la source sont dans la **pénombre**.

**Méthode pour les éclipses** : nommer l’astre du **milieu**.
- Lune au milieu : la Lune cache le Soleil, c’est une éclipse de Soleil, à la nouvelle lune ;
- Terre au milieu : la Lune passe dans l’ombre de la Terre, c’est une éclipse de Lune, à la pleine lune.

**Erreurs fréquentes** :
- mesurer la distance objet-écran au lieu de la distance **source**-écran ;
- croire qu’il y a une éclipse chaque mois : l’orbite de la Lune est inclinée ;
- confondre les phases de la Lune avec l’ombre de la Terre ;
- regarder une éclipse de Soleil sans lunettes spéciales : la brûlure de l’œil est sans douleur et définitive.`),
    ],
    exemples: [
      {
        titre: 'La lumière du Soleil est en retard',
        enonce: 'Le Soleil est à 150 000 000 km de la Terre. La lumière parcourt 300 000 km par seconde. Combien de temps met-elle pour arriver ?',
        etapes: [
          'Durée = distance ÷ vitesse.',
          '150 000 000 ÷ 300 000 = 500 s.',
          'En minutes : 500 s, c’est 8 min et 20 s, car 8 × 60 = 480 et 500 − 480 = 20.',
        ],
        conclusion: 'La lumière met **500 s**, soit environ **8 min 20 s**. Nous voyons le Soleil tel qu’il était huit minutes plus tôt.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Pendant une éclipse de Lune, quel est l’ordre des astres ?',
        reponse: { type: 'choix', options: ['Soleil, Lune, Terre', 'Soleil, Terre, Lune', 'Terre, Soleil, Lune', 'Lune, Soleil, Terre'], correct: 1 },
        corrige: ['La Terre est au milieu et fait de l’ombre à la Lune : **Soleil, Terre, Lune**.'],
      },
      {
        niveau: 2,
        enonce: 'Une balle de 6 cm de diamètre est à 30 cm d’une petite lampe. L’écran est à 90 cm de la lampe. Quel est le diamètre de l’ombre, en cm ?',
        reponse: { type: 'nombre', valeur: 18, unite: 'cm' },
        corrige: ['L’écran est 90 ÷ 30 = 3 fois plus loin que la balle.', 'Diamètre de l’ombre : 6 × 3 = **18 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Que devient l’ombre d’un objet sur un mur quand on éloigne l’objet de la lampe, sans bouger ni la lampe ni le mur ?',
        reponse: { type: 'choix', options: ['elle grandit', 'elle rétrécit', 'elle ne change pas', 'elle disparaît aussitôt'], correct: 1 },
        corrige: ['La distance source-objet augmente, le quotient diminue : l’ombre **rétrécit** et se rapproche de la taille de l’objet.'],
      },
      {
        niveau: 3,
        enonce: 'À midi, un bâton de 1 m fait une ombre de 0,4 m. Au même moment, l’ombre d’un minaret mesure 14 m. Quelle est la hauteur du minaret, en mètres ?',
        reponse: { type: 'nombre', valeur: 35, unite: 'm' },
        indice: 'Les rayons du Soleil sont parallèles : hauteur et ombre sont proportionnelles.',
        corrige: ['Hauteur ÷ ombre : 1 ÷ 0,4 = 2,5.', '14 × 2,5 = **35 m**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi voit-on des rayons de lumière dans une pièce poussiéreuse ?', reponse: 'Chaque grain de poussière renvoie un peu de lumière vers l’œil. Sans poussière, le faisceau est invisible de côté.' },
      { question: 'Pourquoi l’ombre d’un arbre tourne-t-elle au cours de la journée ?', reponse: 'Vu de la Terre, le Soleil change de direction dans le ciel ; l’ombre est toujours du côté opposé.' },
    ],
    quiz: [
      { question: 'Une vitre propre est un milieu :', options: ['transparent', 'translucide', 'opaque', 'noir'], correct: 0, explication: 'On voit nettement à travers.' },
      { question: 'Pour regarder une éclipse de Soleil, on utilise :', options: ['des lunettes de soleil', 'des lunettes spéciales certifiées', 'une radiographie', 'un verre fumé'], correct: 1, explication: 'Les autres objets laissent passer des rayons dangereux pour la rétine.' },
    ],
  },
  'pc-4e:P8': {
    cours: [
      methode(5, `**Méthode pour tracer un rayon réfléchi** :
1. marquer le point d’incidence I et tracer la **normale**, perpendiculaire au miroir en I ;
2. mesurer l’angle i entre le rayon incident et la normale ;
3. reporter le même angle de l’autre côté de la normale.

**Méthode pour placer une image** : tracer la perpendiculaire au miroir passant par l’objet et reporter la même distance derrière. L’image est le symétrique de l’objet.

**Méthode pour prévoir une réfraction** :
- de l’air vers l’eau ou le verre, le rayon se **rapproche** de la normale ;
- de l’eau ou du verre vers l’air, il s’en **éloigne** ;
- s’il arrive suivant la normale, il n’est pas dévié.

**Erreurs fréquentes** :
- mesurer l’angle avec la **surface** : si l’énoncé donne cet angle, on calcule 90° moins l’angle ;
- placer l’image **sur** le miroir : elle est derrière ;
- oublier que la distance objet-image vaut **deux fois** la distance objet-miroir ;
- croire qu’une piscine a la profondeur que l’on voit : elle est plus profonde.`),
    ],
    exemples: [
      {
        titre: 'Le pêcheur au harpon',
        enonce: 'Depuis sa pirogue, un pêcheur voit un poisson dans l’eau claire. S’il vise exactement l’endroit où il voit le poisson, il le manque. Pourquoi ? Où faut-il viser ?',
        etapes: [
          'La lumière va du poisson vers l’œil : elle passe de l’eau à l’air.',
          'En sortant de l’eau, le rayon s’éloigne de la normale : il est dévié.',
          'L’œil prolonge le rayon en ligne droite et voit une image du poisson plus haute que le vrai poisson.',
        ],
        conclusion: 'Le poisson est **plus profond** qu’il ne paraît : il faut viser **au-dessous** de l’image.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un rayon arrive perpendiculairement à un miroir plan. Que vaut l’angle d’incidence, en degrés ?',
        reponse: { type: 'nombre', valeur: 0, unite: '°' },
        corrige: ['Le rayon est confondu avec la normale : l’angle est **0°**. Il revient sur lui-même.'],
      },
      {
        niveau: 2,
        enonce: 'L’angle entre le rayon incident et le rayon réfléchi vaut 76°. Quel est l’angle d’incidence, en degrés ?',
        reponse: { type: 'nombre', valeur: 38, unite: '°' },
        corrige: ['L’angle d’incidence et l’angle de réflexion sont égaux : chacun est la moitié.', '76 ÷ 2 = **38°**.'],
      },
      {
        niveau: 2,
        enonce: 'Fatou est à 3 m d’un miroir plan. Elle avance de 1 m vers le miroir. Quelle est maintenant la distance entre elle et son image, en mètres ?',
        reponse: { type: 'nombre', valeur: 4, unite: 'm' },
        corrige: ['Nouvelle distance au miroir : 3 − 1 = 2 m.', 'L’image est à la même distance derrière : 2 + 2 = **4 m**.'],
      },
      {
        niveau: 3,
        enonce: 'Le mot AMBULANCE est écrit à l’envers sur l’avant de certains véhicules de secours. Explique pourquoi, en utilisant la symétrie.',
        reponse: { type: 'libre' },
        indice: 'Où le conducteur de devant voit-il l’ambulance ?',
        corrige: ['Le conducteur de devant voit l’ambulance dans son rétroviseur, qui est un miroir plan.', 'Le miroir donne l’image symétrique : la gauche et la droite du mot sont échangées. Un mot déjà inversé redevient lisible.'],
      },
    ],
    questions: [
      { question: 'Pourquoi une feuille blanche ne donne-t-elle pas d’image alors qu’elle renvoie la lumière ?', reponse: 'Sa surface est rugueuse : elle renvoie la lumière dans toutes les directions. Un miroir, lisse, la renvoie dans une seule.' },
      { question: 'Pourquoi une piscine paraît-elle moins profonde qu’elle ne l’est ?', reponse: 'Les rayons venant du fond sont déviés en sortant de l’eau. L’œil les prolonge en ligne droite et voit le fond plus haut.' },
    ],
    quiz: [
      { question: 'Un rayon fait un angle de 60° avec la surface d’un miroir. L’angle de réflexion vaut :', options: ['60°', '30°', '120°', '90°'], correct: 1, explication: 'L’angle avec la normale est 90 − 60 = 30, et la réflexion conserve cet angle.' },
      { question: 'Du verre vers l’air, un rayon incliné :', options: ['se rapproche de la normale', 's’éloigne de la normale', 'n’est pas dévié', 's’arrête'], correct: 1, explication: 'C’est le trajet inverse de l’air vers le verre.' },
    ],
  },
};
export default COMPLEMENTS_PC_4E_P;
