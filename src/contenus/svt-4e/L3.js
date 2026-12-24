// SVT 4e, L3 : Le sang : composition et maladies. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(3, 'Le sang : composition et maladies', 'Une goutte de sang à la loupe', {
  objectifs: ['Identifier les composants du sang au microscope, dans un sang sédimenté et dans un sang coagulé.', 'Donner le rôle de chaque composant.', 'Reconnaître les signes et les causes de l’anémie, de la drépanocytose et de la leucémie.', 'Comparer une analyse de sang à des valeurs normales.'],
  prerequis: ['La cellule : membrane, cytoplasme, noyau.', 'Utiliser un microscope (6e).'],
  cours: [
    section('1. Ce que contient le sang', `Un adulte a environ **5 litres** de sang. Le sang est un tissu liquide : des cellules baignent dans un liquide jaune, le **plasma**.

- Les **hématies** ou globules rouges : petits disques creusés, **sans noyau**, environ 5 millions par mm³. Leur **hémoglobine** rouge transporte le dioxygène.
- Les **leucocytes** ou globules blancs : cellules avec un **noyau**, de 4 000 à 10 000 par mm³. Ils défendent le corps. On distingue les **polynucléaires** (noyau en plusieurs lobes), les **lymphocytes** (gros noyau rond) et les **monocytes** (noyau en forme de haricot).
- Les **plaquettes** : petits fragments de cellules, de 150 000 à 400 000 par mm³. Elles aident à arrêter les saignements.
- Le **plasma** : surtout de l’eau, avec des nutriments, des sels minéraux, des déchets et des protéines.`),
    section('2. Sédimentation et coagulation', `**Sang avec un anticoagulant** : les cellules, plus lourdes, tombent lentement. On voit un dépôt rouge, une mince couche blanchâtre (leucocytes et plaquettes) et, au-dessus, le **plasma** jaune. C’est la **sédimentation**.

**Sang sans anticoagulant** : en quelques minutes, une protéine du plasma, le **fibrinogène**, forme un filet de fibrine qui emprisonne les cellules. C’est la **coagulation**. Le **caillot** se resserre et laisse sortir un liquide, le **sérum**.

Le sérum est donc un plasma **sans fibrinogène**.`),
    section('3. Trois maladies du sang', `**Anémie** : manque d’hématies ou d’hémoglobine. Signes : fatigue, pâleur, essoufflement, vertiges. Causes : manque de **fer** dans l’alimentation, paludisme, pertes de sang, vers parasites.

**Drépanocytose** : maladie **héréditaire**. L’hémoglobine anormale déforme les hématies en **faucille**. Elles se détruisent vite et bouchent les petits vaisseaux. Signes : crises douloureuses, anémie, jaunisse, infections. Elle n’est **pas contagieuse**.

**Leucémie** : **cancer** du sang. Des leucocytes anormaux se multiplient sans arrêt et gênent la fabrication des autres cellules. Signes : fatigue, fièvre, infections répétées, saignements.`),
    section('4. Lire une analyse et se protéger', `L’**hémogramme** compte les cellules d’un millimètre cube de sang. On compare chaque nombre à l’intervalle normal.

- Peu d’hématies ou d’hémoglobine : **anémie**.
- Hématies en faucille sur le frottis : **drépanocytose**.
- Leucocytes très nombreux et anormaux : on pense à une **leucémie**.

Seul un médecin pose le diagnostic. Pour se protéger : manger des aliments riches en fer (viande, foie, poisson, niébé, feuilles vertes), dormir sous moustiquaire, soigner les vers. Une personne drépanocytaire doit boire beaucoup, éviter le froid et les grands efforts, et être suivie. Avant de fonder une famille, un **test** dit si l’on peut transmettre la maladie. Le **don de sang** sauve des vies.`),
  ],
  essentiel: [
    retenir('propriete', 'Composition du sang', 'Plasma, hématies, leucocytes et plaquettes.'),
    retenir('definition', 'Sérum', 'Liquide jaune qui sort du caillot : un plasma sans fibrinogène.'),
    retenir('definition', 'Drépanocytose', 'Maladie héréditaire et non contagieuse où les hématies prennent une forme de faucille.'),
  ],
  visualisations: [
    tri('À qui ce rôle ?', 'Associe chaque description à un composant du sang.', [['hematie', 'Hématie'], ['leucocyte', 'Leucocyte'], ['plaquette', 'Plaquette'], ['plasma', 'Plasma']], [
      ['Transporte le dioxygène', 'hematie', 'Grâce à l’hémoglobine.'],
      ['Avale des microbes', 'leucocyte', 'Certains globules blancs font la phagocytose.'],
      ['Aide à fermer une plaie', 'plaquette', 'Les plaquettes s’accrochent entre elles et déclenchent la coagulation.'],
      ['Transporte les nutriments et les déchets', 'plasma', 'Ils sont dissous dans l’eau du plasma.'],
      ['N’a pas de noyau et donne sa couleur au sang', 'hematie', 'Son hémoglobine est rouge.'],
      ['A un noyau en plusieurs lobes', 'leucocyte', 'C’est un polynucléaire.'],
      ['Contient le fibrinogène', 'plasma', 'Le fibrinogène forme le filet du caillot.'],
    ]),
    tri('Quelle maladie ?', 'Associe chaque signe à la maladie qui correspond le mieux.', [['anemie', 'Anémie'], ['drepano', 'Drépanocytose'], ['leucemie', 'Leucémie']], [
      ['Hématies en forme de faucille', 'drepano', 'L’hémoglobine anormale déforme les hématies.'],
      ['Alimentation pauvre en fer', 'anemie', 'Sans fer, le corps fabrique trop peu d’hémoglobine.'],
      ['Leucocytes anormaux, vingt fois trop nombreux', 'leucemie', 'Ils se multiplient sans contrôle.'],
      ['Maladie reçue des deux parents', 'drepano', 'Elle est héréditaire.'],
      ['Pâleur et fatigue après de grandes pertes de sang', 'anemie', 'Il manque des hématies.'],
    ]),
  ],
  exemples: [
    exemple('Lire un hémogramme', 'Analyse d’Awa (personnage inventé) : hématies 2,8 millions par mm³, leucocytes 6 500, plaquettes 250 000. Normales chez la femme : hématies de 4 à 5 millions. De quoi peut-elle souffrir ?', ['Leucocytes : entre 4 000 et 10 000, c’est normal.', 'Plaquettes : entre 150 000 et 400 000, c’est normal.', 'Hématies : 2,8 millions, au-dessous de 4 millions, c’est trop peu.'], 'Awa manque d’hématies : c’est une anémie. Le médecin cherche ensuite la cause, par exemple un manque de fer.'),
    exemple('Plasma ou sérum ?', 'Deux tubes de sang sont posés une nuit. Le tube 1 montre un liquide jaune au-dessus d’un dépôt rouge. Le tube 2 montre un caillot dans un liquide jaune. Lequel contenait un anticoagulant ?', ['Dans le tube 1, les cellules sont tombées sans se lier : le sang n’a pas coagulé.', 'Dans le tube 2, un caillot s’est formé.'], 'Le tube 1 contenait l’anticoagulant : son liquide est du plasma. Le liquide du tube 2 est du sérum.'),
  ],
  exercices: [
    choix(1, 'Quelle cellule du sang n’a pas de noyau ?', ['le lymphocyte', 'le monocyte', 'l’hématie'], 2, 'L’**hématie** a perdu son noyau.'),
    choix(1, 'La drépanocytose est une maladie :', ['contagieuse', 'héréditaire', 'due à un microbe'], 1, 'Elle est transmise par les parents avec l’information **héréditaire**.'),
    nombre(2, 'Une analyse compte 5 000 000 d’hématies et 5 000 leucocytes par mm³. Combien y a-t-il d’hématies pour un leucocyte ?', 1000, null, '5 000 000 ÷ 5 000 = 1 000.', 'Il y a **1 000 hématies pour un leucocyte** : sur un frottis, il faut chercher un peu pour voir un globule blanc.'),
    libre(2, 'Explique la différence entre plasma et sérum.', 'Le plasma est le liquide du sang qui n’a pas coagulé.', 'Le sérum sort du caillot : le fibrinogène a servi à former le filet, donc il n’en contient plus.'),
    libre(3, 'Moussa est drépanocytaire. Un camarade refuse de s’asseoir près de lui « pour ne pas l’attraper ». Que réponds-tu ? Donne deux gestes utiles pour Moussa.', 'La drépanocytose n’est pas due à un microbe : elle est héréditaire et ne s’attrape pas.', 'Gestes utiles : boire souvent, se couvrir quand il fait froid, éviter les efforts trop intenses, suivre son traitement.'),
  ],
  questions: [
    qr('Pourquoi une personne anémiée est-elle vite essoufflée ?', 'Elle a moins d’hémoglobine : ses muscles reçoivent moins de dioxygène, donc elle respire plus vite.'),
    qr('Pourquoi une personne atteinte de leucémie a-t-elle souvent des infections, alors qu’elle a beaucoup de leucocytes ?', 'Ces leucocytes sont anormaux : ils ne défendent pas le corps.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Observer un frottis sanguin',
    objectif: 'Reconnaître et dessiner les cellules du sang, puis comparer des analyses.',
    consignes: ['Dans l’atelier 3D, place la lame du sujet sain et règle le microscope.', 'Trouve une hématie, trois sortes de leucocytes et des plaquettes.', 'Observe ensuite les lames des patients et compare leurs analyses.'],
    questions: [qr('À quoi reconnaît-on un leucocyte ?', 'Il est plus gros qu’une hématie et possède un noyau coloré en violet.'), qr('Quelle lame montre des faucilles ?', 'Celle du patient atteint de drépanocytose.')],
  },
  fiche: {
    type: 'observation',
    titre: 'Observation : le frottis sanguin et l’hémogramme',
    objectifs: ['Dessiner les cellules du sang avec une légende.', 'Comparer un résultat à un intervalle normal.'],
    prerequis: ['Mise au point du microscope.', 'Rôle des cellules du sang (cours, partie 1).'],
    problematique: 'Comment une goutte de sang permet-elle de reconnaître une maladie ?',
    materiel: { virtuel: ['Atelier 3D « Une goutte de sang à la loupe » : microscope, quatre lames, tubes de sang, analyses.'], reel: ['Lames de sang déjà préparées du commerce, ou photos de frottis', 'Microscope'] },
    securite: ['On n’utilise jamais de sang frais en classe : il peut transmettre des maladies.', 'Ne jamais échanger une lame de rasoir, une aiguille ou une seringue.'],
    protocole: ['Placer la lame du sujet sain et faire la mise au point au faible grossissement.', 'Passer au fort grossissement et chercher chaque type de cellule.', 'Dessiner une hématie, un polynucléaire, un lymphocyte et des plaquettes, avec les tailles relatives.', 'Observer la lame d’un malade et noter ce qui change.', 'Comparer l’analyse de ce malade aux valeurs normales.'],
    tableau: tableau('Comparaison des quatre lames', ['Lame', 'Forme des hématies', 'Hématies', 'Leucocytes', 'Conclusion'], ['Sujet sain', 'Patient 1', 'Patient 2', 'Patient 3'], ['Sujet sain : disques, nombres normaux.', 'Anémie : hématies trop peu nombreuses.', 'Drépanocytose : hématies en faucille, peu nombreuses.', 'Leucémie : leucocytes anormaux très nombreux.']),
    observations: ['Note la couleur et la forme de chaque cellule.', 'Note quelle cellule est la plus fréquente.'],
    questions: [qr('Pourquoi colore-t-on le frottis ?', 'Les leucocytes sont transparents : le colorant rend leur noyau visible.'), qr('Une seule analyse suffit-elle ?', 'Non : le médecin examine le malade et demande souvent d’autres tests.')],
    conclusion: 'Le sang contient des hématies, des leucocytes, des plaquettes et du plasma. Une forme ou un nombre anormal de cellules aide à reconnaître une anémie, une drépanocytose ou une leucémie.',
    criteres: ['Le dessin est soigné, avec un titre et des légendes.', 'Chaque conclusion cite un nombre ou une forme.'],
  },
  quiz: [
    quiz('Le dioxygène est transporté surtout par :', ['les plaquettes', 'l’hémoglobine des hématies', 'les lymphocytes'], 1, 'L’hémoglobine fixe le dioxygène dans les poumons et le libère dans les organes.'),
    quiz('Le sérum est un plasma sans :', ['eau', 'sels minéraux', 'fibrinogène'], 2, 'Le fibrinogène a formé le filet du caillot.'),
    quiz('La leucémie est :', ['un manque de fer', 'un cancer du sang', 'une infection due à un virus de la peau'], 1, 'Des leucocytes anormaux se multiplient sans contrôle.'),
  ],
});
