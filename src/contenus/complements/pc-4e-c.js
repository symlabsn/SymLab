// Compléments des chapitres C1 à C4 de Physique-chimie 4e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_PC_4E_C = {
  'pc-4e:C1': {
    cours: [
      methode(5, `**Méthode pour choisir une séparation** : se demander ce qui distingue les constituants.

| Mélange | Ce qui diffère | Technique |
|---|---|---|
| solide non dissous et liquide | taille des grains | décantation, puis filtration |
| deux liquides non miscibles | densité | ampoule à décanter |
| solide dissous dans un liquide | l’un se vaporise, l’autre non | évaporation ou distillation |
| fer et autre poudre | attraction par l’aimant | tri magnétique |

**Méthode pour reconnaître un corps pur** : on le chauffe et on suit la température. Un **palier** net pendant tout le changement d’état indique un corps pur ; une température qui continue de monter indique un mélange.

**Méthode pour l’électrolyse** : repérer les bornes. Du côté − on recueille le dihydrogène, en volume **double** ; du côté + on recueille le dioxygène.

**Erreurs fréquentes** :
- croire qu’un liquide limpide est pur : une eau salée filtrée est limpide et reste un mélange ;
- penser que le filtre retient le sel dissous ;
- confondre dioxygène et dihydrogène : le premier rallume une bûchette incandescente, le second « aboie » avec une flamme ;
- goûter un produit pour l’identifier : c’est interdit au laboratoire.`),
    ],
    exemples: [
      {
        titre: 'Les marais salants du Saloum',
        enonce: 'Dans le delta du Saloum, l’eau d’un bassin contient 60 g de sel par litre. Un bassin contient 5 000 L. Quelle masse de sel récolte-t-on si toute l’eau s’évapore ? Où va l’eau ?',
        etapes: [
          'Masse de sel : 60 × 5 000 = 300 000 g.',
          'En kilogrammes : 300 000 ÷ 1 000 = 300 kg.',
          'L’eau passe dans l’air à l’état de vapeur : on ne la récupère pas.',
        ],
        conclusion: 'On récolte **300 kg** de sel. Pour garder aussi l’eau, il faudrait une **distillation**, qui refroidit la vapeur.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'De l’huile est tombée dans de l’eau. Quel matériel convient pour les séparer ?',
        reponse: { type: 'choix', options: ['un papier filtre', 'une ampoule à décanter', 'un aimant', 'un thermomètre'], correct: 1 },
        corrige: ['L’eau et l’huile ne se mélangent pas et n’ont pas la même densité : on utilise une **ampoule à décanter**.'],
      },
      {
        niveau: 2,
        enonce: 'On évapore 250 mL d’eau de mer et on recueille 8,75 g de sel. Quelle masse de sel, en grammes, contient un litre de cette eau ?',
        reponse: { type: 'nombre', valeur: 35, unite: 'g' },
        corrige: ['1 L contient 4 fois 250 mL.', '8,75 × 4 = **35 g**.'],
      },
      {
        niveau: 2,
        enonce: 'Lors d’une électrolyse de l’eau, on recueille en tout 36 mL de gaz. Quel est le volume de dihydrogène, en mL ?',
        reponse: { type: 'nombre', valeur: 24, unite: 'mL' },
        indice: 'Il y a deux parts de dihydrogène pour une part de dioxygène.',
        corrige: ['Trois parts font 36 mL : une part vaut 36 ÷ 3 = 12 mL.', 'Le dihydrogène fait deux parts : 2 × 12 = **24 mL**.'],
      },
      {
        niveau: 3,
        enonce: 'Un mélange contient du sable, du sel et de la limaille de fer. Rédige un protocole pour récupérer les trois solides séparés et secs.',
        reponse: { type: 'libre' },
        indice: 'Commence par celui que l’on peut retirer sans eau.',
        corrige: ['On passe un aimant enveloppé d’un papier : il emporte la **limaille de fer**.', 'On ajoute de l’eau et on agite : le sel se dissout, pas le sable. On filtre : le **sable** reste dans le filtre, on le sèche.', 'On évapore l’eau du filtrat : il reste le **sel**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi les premières gouttes d’une distillation sont-elles de l’eau et non du sel ?', reponse: 'L’eau se vaporise à 100 °C alors que le sel reste solide jusqu’à une température bien plus haute : seule l’eau passe dans le réfrigérant.' },
      { question: 'L’eau de javel, l’eau minérale et l’eau distillée sont-elles des corps purs ?', reponse: 'Seule l’eau distillée l’est. Les deux autres contiennent des substances dissoutes.' },
    ],
    quiz: [
      { question: 'L’air est :', options: ['un corps pur simple', 'un corps pur composé', 'un mélange homogène', 'un mélange hétérogène'], correct: 2, explication: 'Il contient surtout du diazote et du dioxygène, que l’on ne distingue pas à l’œil.' },
      { question: 'Le gaz qui rallume une bûchette incandescente est :', options: ['le dihydrogène', 'le dioxygène', 'le dioxyde de carbone', 'le diazote'], correct: 1, explication: 'C’est le test du dioxygène.' },
    ],
  },
  'pc-4e:C2': {
    cours: [
      methode(5, `**Méthode pour lire une formule** :
1. chaque symbole commence par une **majuscule** : Co est le cobalt, CO contient du carbone et de l’oxygène ;
2. l’**indice** écrit en bas à droite compte les atomes qui le précèdent ; l’indice 1 ne s’écrit pas ;
3. un indice après une parenthèse multiplie tout ce qu’elle contient : Ca(OH)₂ contient 1 Ca, 2 O et 2 H ;
4. un nombre **devant** la formule compte les molécules.

**Méthode pour écrire la formule d’un solide ionique** : chercher combien d’ions de chaque sorte rendent la charge totale **nulle**, puis écrire l’ion positif en premier. Avec Ca²⁺ et Cl⁻, il faut 1 ion pour 2 ions : CaCl₂.

**Méthode pour distinguer simple et composé** : compter les sortes d’atomes. Une seule sorte : corps pur simple. Plusieurs : corps pur composé.

**Erreurs fréquentes** :
- confondre 2 O (deux atomes séparés) et O₂ (une molécule) ;
- écrire les symboles en majuscules : le chlore est Cl, pas CL ;
- croire que les atomes grossissent ou fondent quand on chauffe : ce sont les particules qui bougent plus vite et s’écartent ;
- parler de « molécule de sel » : le sel est un empilement d’ions.`),
    ],
    exemples: [
      {
        titre: 'L’engrais des champs',
        enonce: 'L’urée est un engrais très utilisé pour le mil et le riz. Sa formule est CH₄N₂O. Combien d’atomes contient une molécule ? Quels éléments ? Est-ce un corps simple ?',
        etapes: [
          'Carbone : 1 atome. Hydrogène : 4 atomes. Azote : 2 atomes. Oxygène : 1 atome.',
          'Total : 1 + 4 + 2 + 1 = 8 atomes.',
          'Il y a quatre éléments différents.',
        ],
        conclusion: 'Une molécule d’urée contient **8 atomes** de quatre éléments : c’est un **corps pur composé**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Dans quel état les particules sont-elles très éloignées les unes des autres et en mouvement rapide ?',
        reponse: { type: 'choix', options: ['solide', 'liquide', 'gazeux', 'aucun'], correct: 2 },
        corrige: ['C’est l’état **gazeux**. C’est pourquoi un gaz se comprime facilement.'],
      },
      {
        niveau: 2,
        enonce: 'Combien d’atomes d’hydrogène y a-t-il dans 5 molécules de butane C₄H₁₀ ?',
        reponse: { type: 'nombre', valeur: 50 },
        corrige: ['Une molécule contient 10 atomes d’hydrogène.', '5 × 10 = **50** atomes.'],
      },
      {
        niveau: 2,
        enonce: 'L’oxyde d’aluminium est formé d’ions Al³⁺ et O²⁻. Quelle est sa formule ?',
        reponse: { type: 'choix', options: ['AlO', 'Al₂O₃', 'Al₃O₂', 'AlO₃'], correct: 1 },
        indice: 'Cherche un nombre de charges multiple de 3 et de 2.',
        corrige: ['2 ions Al³⁺ apportent 2 × 3 = 6 charges positives.', '3 ions O²⁻ apportent 3 × 2 = 6 charges négatives.', 'La formule est **Al₂O₃**.'],
      },
      {
        niveau: 3,
        enonce: 'Une goutte d’eau contient environ 1,7 × 10²¹ molécules. On les partage entre 8 milliards de personnes, soit 8 × 10⁹. Chacun reçoit-il plutôt mille, un million ou deux cents milliards de molécules ? Justifie.',
        reponse: { type: 'choix', options: ['environ mille', 'environ un million', 'environ deux cents milliards'], correct: 2 },
        corrige: ['On divise : 1,7 × 10²¹ ÷ (8 × 10⁹), c’est environ 0,21 × 10¹².', 'Cela fait environ 2,1 × 10¹¹, soit **deux cents milliards** de molécules par personne.'],
      },
    ],
    questions: [
      { question: 'Pourquoi peut-on comprimer l’air d’une seringue et pas l’eau ?', reponse: 'Dans l’air, les molécules sont très écartées : on peut les rapprocher. Dans l’eau, elles se touchent déjà.' },
      { question: 'Un atome est-il chargé ?', reponse: 'Non, un atome est neutre. Il devient un ion s’il perd ou gagne un ou plusieurs électrons.' },
    ],
    quiz: [
      { question: 'La molécule de diazote N₂ contient :', options: ['deux atomes identiques', 'deux éléments', 'un seul atome', 'deux molécules'], correct: 0, explication: 'Deux atomes d’azote liés : c’est un corps pur simple.' },
      { question: 'Le solide formé d’ions Mg²⁺ et Cl⁻ a pour formule :', options: ['MgCl', 'Mg₂Cl', 'MgCl₂', 'Mg₂Cl₂'], correct: 2, explication: 'Il faut deux charges négatives pour compenser 2+.' },
    ],
  },
  'pc-4e:C3': {
    cours: [
      methode(6, `**Méthode pour calculer une masse molaire** :
1. compter les atomes de chaque sorte dans la formule ;
2. multiplier chaque nombre par la masse molaire de l’atome ;
3. additionner.
Exemple : M(CaCO₃) se calcule par 40 + 12 + 3 × 16 = 100 g/mol.

**Quelle formule utiliser ?**

| On connaît | On cherche | Formule |
|---|---|---|
| m et M | n | n = m ÷ M |
| n et M | m | m = n × M |
| n et Vm (gaz) | V | V = n × Vm |
| V et Vm (gaz) | n | n = V ÷ Vm |

**Méthode pour les chaînes de calcul** : on passe toujours par la **quantité de matière** n. Pour aller d’une masse de gaz à un volume : m, puis n, puis V.

**Erreurs fréquentes** :
- laisser la masse en kilogrammes : M est en g/mol, il faut des **grammes** ;
- utiliser le volume molaire des gaz pour un liquide ou un solide ;
- prendre 22,4 L/mol à 20 °C : cette valeur est celle de 0 °C ;
- oublier l’indice : dans H₂O, l’hydrogène compte deux fois ;
- croire qu’une mole de chaque corps a la même masse.`),
    ],
    exemples: [
      {
        titre: 'La bouteille de gaz de la cuisine',
        enonce: 'Une petite bouteille contient 2,9 kg de butane C₄H₁₀. Quel volume de gaz donne-t-elle à 20 °C ? On prend Vm = 24 L/mol.',
        etapes: [
          'M(C₄H₁₀) : 4 × 12 + 10 × 1 = 58 g/mol.',
          'Masse en grammes : 2,9 × 1 000 = 2 900 g.',
          'n = m ÷ M, soit 2 900 ÷ 58 = 50 mol.',
          'V = n × Vm, soit 50 × 24 = 1 200 L.',
        ],
        conclusion: 'La bouteille donne **1 200 L** de gaz, assez pour remplir une petite pièce près du sol. Une fuite est donc très dangereuse.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule la masse molaire de l’ammoniac NH₃, en g/mol. Données : N = 14 ; H = 1.',
        reponse: { type: 'nombre', valeur: 17, unite: 'g/mol' },
        corrige: ['14 + 3 × 1 = **17 g/mol**.'],
      },
      {
        niveau: 2,
        enonce: 'Quelle quantité de matière, en mol, y a-t-il dans 28 g de fer ? M(Fe) = 56 g/mol.',
        reponse: { type: 'nombre', valeur: 0.5, unite: 'mol' },
        corrige: ['n = m ÷ M.', '28 ÷ 56 = **0,5 mol**.'],
      },
      {
        niveau: 2,
        enonce: 'Quel gaz monte dans l’air quand on le lâche ?',
        reponse: { type: 'choix', options: ['le dioxyde de carbone CO₂ (M = 44 g/mol)', 'le butane C₄H₁₀ (M = 58 g/mol)', 'l’hélium He (M = 4 g/mol)', 'le dioxygène O₂ (M = 32 g/mol)'], correct: 2 },
        corrige: ['Un gaz monte si sa masse molaire est plus petite que 29 g/mol.', 'Seul l’**hélium** convient : 4 est plus petit que 29.'],
      },
      {
        niveau: 3,
        enonce: 'Un morceau de sucre pèse 6 g. La masse molaire du saccharose est 342 g/mol. Combien de molécules contient-il ? Donne le nombre qui multiplie 10²², arrondi au dixième.',
        reponse: { type: 'nombre', valeur: 1.1, tolerance: 0.06 },
        indice: 'Calcule d’abord n, puis multiplie par 6,02 × 10²³.',
        corrige: ['n = 6 ÷ 342, soit environ 0,0175 mol.', '0,0175 × 6,02 × 10²³, c’est environ 0,106 × 10²³.', 'Soit environ **1,1 × 10²² molécules**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi compte-t-on les atomes par moles et non un par un ?', reponse: 'Ils sont bien trop nombreux : une pincée en contient des milliards de milliards. Peser est plus simple que compter.' },
      { question: 'Une mole de dihydrogène et une mole de dioxygène ont-elles le même volume, dans les mêmes conditions ? La même masse ?', reponse: 'Le même volume, oui. La masse, non : 2 g pour le dihydrogène et 32 g pour le dioxygène.' },
    ],
    quiz: [
      { question: 'À 0 °C et sous la pression normale, 3 mol de gaz occupent :', options: ['22,4 L', '67,2 L', '7,5 L', '72 L'], correct: 1, explication: '3 × 22,4 = 67,2.' },
      { question: 'La masse de 2 mol d’eau est :', options: ['9 g', '18 g', '20 g', '36 g'], correct: 3, explication: '2 × 18 = 36.' },
    ],
  },
  'pc-4e:C4': {
    cours: [
      methode(7, `**Méthode pour équilibrer une équation** :
1. écrire les bonnes formules, sans plus jamais les modifier ;
2. équilibrer d’abord les atomes qui n’apparaissent que dans un corps de chaque côté ;
3. finir par l’oxygène de O₂ ;
4. recompter tous les atomes ;
5. simplifier si tous les coefficients ont un diviseur commun.

**Méthode pour un problème de masses** :
1. écrire l’équation équilibrée ;
2. calculer les masses qui correspondent aux coefficients ;
3. utiliser la proportionnalité ;
4. vérifier avec la conservation de la masse.

**Méthode pour trouver le réactif en excès** : choisir un réactif, calculer la masse nécessaire de l’autre, comparer à la masse disponible.

**Erreurs fréquentes** :
- changer un indice pour équilibrer : H₂O₂ n’est pas de l’eau ;
- écrire « O » au lieu de O₂ pour le dioxygène ;
- croire que la masse disparaît quand un gaz s’échappe ou qu’un bois brûle ;
- additionner la masse du réactif en excès dans celle du produit ;
- croire que l’odeur prévient du monoxyde de carbone : il n’en a aucune.`),
    ],
    exemples: [
      {
        titre: 'Le gaz de cuisine brûle',
        enonce: 'Équilibre la combustion du propane : C₃H₈ + O₂ → CO₂ + H₂O.',
        etapes: [
          'Carbone : 3 à gauche, donc 3 CO₂ à droite.',
          'Hydrogène : 8 à gauche, donc 4 H₂O à droite, car 4 × 2 = 8.',
          'Oxygène à droite : 3 × 2 + 4 × 1 = 10 atomes, donc 5 O₂ à gauche.',
        ],
        conclusion: '**C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O**. La combustion demande beaucoup de dioxygène : il faut aérer la cuisine.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Lequel de ces phénomènes est une réaction chimique ?',
        reponse: { type: 'choix', options: ['le beurre de karité qui fond', 'un clou qui rouille', 'le sel qui se dissout', 'l’eau qui gèle'], correct: 1 },
        corrige: ['La rouille est une substance nouvelle : **le clou qui rouille** subit une réaction chimique.'],
      },
      {
        niveau: 2,
        enonce: '2,4 g de magnésium brûlent dans le dioxygène et donnent 4 g d’oxyde de magnésium. Quelle masse de dioxygène a réagi, en grammes ?',
        reponse: { type: 'nombre', valeur: 1.6, unite: 'g' },
        corrige: ['La masse se conserve : masse du produit = masse des réactifs.', '4 − 2,4 = **1,6 g** de dioxygène.'],
      },
      {
        niveau: 2,
        enonce: 'Quel coefficient faut-il devant NH₃ pour équilibrer N₂ + 3 H₂ → … NH₃ ?',
        reponse: { type: 'nombre', valeur: 2 },
        corrige: ['À gauche : 2 atomes N et 6 atomes H.', 'Avec 2 NH₃ : 2 atomes N et 2 × 3 = 6 atomes H.', 'Le coefficient est **2**.'],
      },
      {
        niveau: 3,
        enonce: 'On brûle 6 kg de charbon de bois, supposé fait de carbone pur, avec assez d’air. Quelle masse de dioxyde de carbone part dans l’air, en kg ? Données : C = 12 g/mol ; CO₂ = 44 g/mol.',
        reponse: { type: 'nombre', valeur: 22, unite: 'kg' },
        indice: '12 g de carbone donnent 44 g de dioxyde de carbone.',
        corrige: ['C + O₂ → CO₂ : 12 g de carbone donnent 44 g de CO₂, donc 12 kg donnent 44 kg.', '6 kg, c’est la moitié : 44 ÷ 2 = **22 kg**.', 'La différence, 22 − 6 = 16 kg, est la masse du dioxygène pris à l’air.'],
      },
    ],
    questions: [
      { question: 'Un morceau de bois qui brûle devient très léger. La masse s’est-elle conservée ?', reponse: 'Oui. Les gaz formés sont partis dans l’air. Si on pesait tout, dioxygène et gaz compris, la masse serait la même.' },
      { question: 'Que faut-il faire si une personne se sent mal près d’un fourneau dans une pièce fermée ?', reponse: 'Ouvrir en grand, sortir la personne à l’air libre, éteindre ou éloigner le fourneau et appeler les secours.' },
    ],
    quiz: [
      { question: 'Dans l’équation 2 H₂ + O₂ → 2 H₂O, le nombre d’atomes d’hydrogène à droite est :', options: ['2', '3', '4', '6'], correct: 2, explication: 'Deux molécules contiennent chacune 2 atomes : 2 × 2 = 4.' },
      { question: 'On chauffe 7 g de fer et 6 g de soufre. Il reste :', options: ['2 g de soufre', '2 g de fer', 'rien', '1 g de fer'], correct: 0, explication: '7 g de fer consomment 4 g de soufre ; 6 − 4 = 2.' },
    ],
  },
};
export default COMPLEMENTS_PC_4E_C;
