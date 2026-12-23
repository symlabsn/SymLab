/**
 * Fiches des parties du corps de l'atelier d'anatomie animale : nom, système (grande fonction),
 * rôle en une ligne, explication pour un élève de 6e. Les identifiants sont ceux des sculptures
 * (web/svt3d/sculpture/anatomie). Une fiche commune sert à plusieurs animaux ; chaque animal
 * précise ce qui lui est propre. Contenu original SymLab, à relire par un professeur de SVT.
 */
export type IdAnimal = 'cheval' | 'poule' | 'pigeon' | 'tilapia' | 'grenouille';
export type Couche = 'entier' | 'transparent' | 'squelette' | 'muscles' | 'organes';
export type CoucheFiche = 'entier' | 'squelette' | 'muscles' | 'organes';
export type Systeme = 'respirer' | 'circuler' | 'digerer' | 'eliminer' | 'commander' | 'bouger' | 'reproduire' | 'proteger' | 'sentir';

export const NOM_SYSTEME: Record<Systeme, string> = {
  respirer: 'Respirer',
  circuler: 'Faire circuler le sang',
  digerer: 'Se nourrir et digérer',
  eliminer: 'Éliminer les déchets',
  commander: 'Commander le corps',
  bouger: 'Se tenir et se déplacer',
  reproduire: 'Se reproduire',
  proteger: 'Protéger le corps',
  sentir: 'Percevoir le milieu',
};

/** [nom, système, rôle en une ligne, explication] */
type F = [string, Systeme, string, string];
type Table = Record<string, F>;

// ——— Fiches communes ——————————————————————————————————————————————————————————————————————

const OS: Table = {
  crane: ['Crâne', 'proteger', 'protège le cerveau', 'Boîte osseuse qui entoure et protège le cerveau ; elle porte aussi les yeux et la mâchoire supérieure.'],
  mandibule: ['Mâchoire inférieure', 'digerer', 'ouvre et ferme la bouche', 'Seul os mobile de la tête : il s’articule avec le crâne et bouge pour saisir ou mâcher la nourriture.'],
  dents: ['Dents', 'digerer', 'coupent et broient', 'Les dents préparent les aliments avant qu’ils soient avalés.'],
  cervicales: ['Vertèbres du cou', 'bouger', 'portent et orientent la tête', 'Les vertèbres du cou s’articulent entre elles : la tête peut se lever, s’abaisser et tourner.'],
  colonne: ['Colonne vertébrale', 'bouger', 'axe du squelette', 'File de petits os, les vertèbres. Elle soutient le corps et protège la moelle épinière. Tous les animaux qui en ont une sont des vertébrés.'],
  sacrum: ['Sacrum', 'bouger', 'relie le dos au bassin', 'Vertèbres soudées entre elles et fixées au bassin : la poussée des membres arrière passe au reste du corps.'],
  caudales: ['Vertèbres de la queue', 'bouger', 'soutiennent la queue', 'Petites vertèbres qui terminent la colonne vertébrale.'],
  cotes: ['Côtes', 'proteger', 'protègent le cœur et les organes', 'Arcs osseux fixés à la colonne vertébrale. Ils forment une cage solide autour des organes.'],
  sternum: ['Sternum', 'proteger', 'ferme la cage des côtes', 'Os placé sous la poitrine ; les côtes s’y rattachent.'],
  omoplate: ['Omoplate', 'bouger', 'attache le membre antérieur', 'Os plat de l’épaule : il relie le membre antérieur au tronc par des muscles.'],
  humerus: ['Humérus', 'bouger', 'os du bras', 'Premier segment du membre antérieur, entre l’épaule et le coude.'],
  radius: ['Radius et cubitus', 'bouger', 'os de l’avant-bras', 'Deuxième segment du membre antérieur, entre le coude et le poignet.'],
  bassin: ['Bassin', 'bouger', 'attache les membres arrière', 'Ceinture osseuse où s’emboîtent les deux fémurs.'],
  femur: ['Fémur', 'bouger', 'os de la cuisse', 'Premier segment du membre postérieur, entre la hanche et le genou ; de gros muscles s’y attachent.'],
  tibia: ['Tibia', 'bouger', 'os de la jambe', 'Deuxième segment du membre postérieur, entre le genou et la cheville.'],
  tarse: ['Os du pied', 'bouger', 'prolonge la jambe', 'Troisième segment du membre postérieur, entre la cheville et les doigts.'],
  doigts: ['Doigts', 'bouger', 'prennent appui', 'Petits os articulés qui touchent le sol ou un support.'],
};
const ORG: Table = {
  cerveau: ['Cerveau', 'commander', 'commande tout le corps', 'Il reçoit les informations des yeux, des oreilles et de la peau, puis envoie des ordres aux muscles par les nerfs.'],
  moelle: ['Moelle épinière', 'commander', 'conduit les messages nerveux', 'Cordon placé dans la colonne vertébrale : il relie le cerveau au reste du corps.'],
  trachee: ['Trachée', 'respirer', 'conduit l’air', 'Tube maintenu ouvert par des anneaux. L’air y passe entre la gorge et les poumons.'],
  poumons: ['Poumons', 'respirer', 'échangent les gaz avec l’air', 'Dans les poumons, le dioxygène de l’air passe dans le sang et le dioxyde de carbone en sort.'],
  coeur: ['Cœur', 'circuler', 'pompe le sang', 'Muscle creux qui se contracte sans arrêt. Chaque battement pousse le sang dans tout le corps.'],
  vaisseaux: ['Grosses artères', 'circuler', 'conduisent le sang depuis le cœur', 'Tubes élastiques qui distribuent aux organes le sang envoyé par le cœur.'],
  oesophage: ['Œsophage', 'digerer', 'conduit les aliments', 'Tube souple et musclé qui pousse les aliments de la bouche vers l’estomac.'],
  estomac: ['Estomac', 'digerer', 'commence la digestion', 'Poche qui brasse les aliments et les mélange à un suc acide.'],
  foie: ['Foie', 'digerer', 'fabrique la bile, fait des réserves', 'Gros organe brun-rouge. Il produit la bile, met des sucres en réserve et nettoie le sang.'],
  bile: ['Vésicule biliaire', 'digerer', 'garde la bile', 'Petite poche verte où la bile du foie attend le prochain repas. La bile aide à digérer les graisses.'],
  grele: ['Intestin grêle', 'digerer', 'absorbe les nutriments', 'Long tube replié. Les aliments finissent d’y être digérés et les nutriments passent dans le sang.'],
  intestin: ['Intestin', 'digerer', 'absorbe les nutriments', 'Long tube replié où les nutriments passent dans le sang.'],
  caecum: ['Cæcums', 'digerer', 'digèrent les fibres', 'Culs-de-sac de l’intestin où des microbes utiles digèrent les restes de végétaux.'],
  rectum: ['Rectum', 'eliminer', 'garde les excréments', 'Fin du tube digestif, juste avant la sortie.'],
  reins: ['Reins', 'eliminer', 'filtrent le sang', 'Deux organes placés contre le dos. Ils retirent les déchets du sang.'],
  vessie: ['Vessie', 'eliminer', 'garde l’urine', 'Poche élastique où l’urine s’accumule avant d’être rejetée.'],
};
const MUS: Table = {
  tete: ['Tête', 'sentir', 'porte la bouche et les organes des sens', 'La peau de la tête est laissée en place sur cet écorché.'],
  cou: ['Muscles du cou', 'bouger', 'lèvent et tournent la tête', 'Ils relient la tête au tronc et la déplacent dans toutes les directions.'],
  pectoral: ['Muscles pectoraux', 'bouger', 'tirent le membre antérieur', 'Ils relient la poitrine au membre antérieur.'],
  bras: ['Muscles du bras', 'bouger', 'plient et tendent le coude', 'Ils travaillent par deux : quand l’un se raccourcit, l’autre s’allonge.'],
  'avant-bras': ['Muscles de l’avant-bras', 'bouger', 'commandent le bout du membre', 'Leurs tendons vont jusqu’aux os de la main.'],
  dos: ['Muscles du dos', 'bouger', 'tiennent la colonne', 'Allongés de chaque côté de la colonne vertébrale, ils la redressent et la stabilisent.'],
  abdominaux: ['Muscles du ventre', 'proteger', 'soutiennent les organes', 'Paroi musclée qui porte les organes du ventre et aide à souffler l’air.'],
  cuisse: ['Muscles de la cuisse', 'bouger', 'poussent la patte', 'Gros muscles qui étendent et plient la patte arrière.'],
  mollet: ['Muscles du mollet', 'bouger', 'tendent le pied', 'Leur long tendon passe derrière la cheville et tire le pied vers l’arrière.'],
  patte: ['Patte', 'bouger', 'prend appui', 'Il n’y a presque pas de muscles ici : des tendons actionnent les doigts à distance.'],
  queue: ['Muscles de la queue', 'bouger', 'orientent la queue', 'Ils lèvent, baissent et tournent la queue.'],
  fessiers: ['Muscles fessiers', 'bouger', 'poussent vers l’avant', 'Muscles puissants de la hanche.'],
  gorge: ['Muscles de la gorge', 'respirer', 'abaissent le plancher de la bouche', 'Ils servent à avaler et à respirer.'],
};

// ——— Chaque animal ————————————————————————————————————————————————————————————————————————

/** Pour chaque couche : identifiants dans l'ordre des légendes, avec la fiche propre si besoin. */
type Entree = string | [string, F];
type FichesAnimal = Record<CoucheFiche, Entree[]>;

const OEIL: F = ['Œil', 'sentir', 'voir', 'Organe de la vue : la lumière entre par la pupille, le trou sombre au centre.'];

const CHEVAL: FichesAnimal = {
  entier: [
    ['naseaux', ['Naseaux', 'respirer', 'laissent entrer l’air', 'Les deux narines du cheval. Il ne respire que par le nez : elles s’ouvrent largement au galop.']],
    ['oeil', ['Œil', 'sentir', 'voir presque tout autour', 'Placés sur les côtés de la tête, les yeux surveillent presque tout l’horizon : utile pour un animal chassé par des prédateurs.']],
    ['oreille', ['Oreille', 'sentir', 'entendre', 'Le pavillon mobile s’oriente vers le bruit.']],
    ['criniere', ['Crinière', 'proteger', 'protège l’encolure', 'Longs poils. Le corps entier est couvert de poils : le cheval est un mammifère.']],
    ['encolure', ['Encolure', 'bouger', 'porte la tête', 'Long cou musclé : le cheval peut brouter l’herbe sans plier les pattes.']],
    ['garrot', ['Garrot', 'bouger', 'point le plus haut du dos', 'Bosse entre les épaules. C’est là qu’on mesure la hauteur d’un cheval.']],
    ['epaule', ['Épaule', 'bouger', 'lance le membre avant', 'Elle n’est tenue au tronc que par des muscles, qui amortissent les chocs de la course.']],
    ['croupe', ['Croupe', 'bouger', 'pousse le cheval', 'Partie arrière très musclée : c’est le moteur du galop.']],
    ['genou', ['Genou (poignet)', 'bouger', 'plie le membre avant', 'On l’appelle genou, mais ses os sont ceux de notre poignet.']],
    ['jarret', ['Jarret (cheville)', 'bouger', 'détend le membre arrière', 'C’est la cheville du cheval : son talon est loin du sol.']],
    ['sabot', ['Sabot', 'bouger', 'touche le sol', 'Ongle épais qui entoure le bout d’un seul doigt. Le cheval court sur la pointe de ses ongles : il est onguligrade.']],
  ],
  squelette: [
    'crane',
    ['mandibule', ['Mâchoire inférieure', 'digerer', 'broie l’herbe', 'Elle glisse de côté pour écraser l’herbe entre les grosses dents du fond.']],
    ['dents', ['Dents', 'digerer', 'coupent puis broient l’herbe', 'Les incisives coupent l’herbe, les molaires plates la broient. Elles poussent longtemps car l’herbe les use.']],
    'cervicales',
    ['omoplate', ['Omoplate', 'bouger', 'attache le membre avant', 'Grand os plat, tenu seulement par des muscles : le cheval n’a pas de clavicule.']],
    'colonne',
    'cotes',
    'sacrum',
    'bassin',
    'femur',
    'humerus',
    ['radius', ['Radius et cubitus', 'bouger', 'os de l’avant-bras', 'Les deux os sont soudés : le membre bouge surtout d’avant en arrière, sans se tordre pendant la course.']],
    ['carpe', ['Carpe', 'bouger', 'poignet du cheval', 'Rangées de petits os qui amortissent les chocs. C’est ce qu’on appelle le genou du cheval.']],
    ['canon', ['Canon', 'bouger', 'allonge le membre', 'Un seul grand os de la main ou du pied, long et mince : le membre est plus long et plus léger.']],
    ['doigt', ['Doigt unique', 'bouger', 'porte le sabot', 'Trois phalanges d’un seul doigt. La dernière est dans le sabot.']],
    ['rotule', ['Rotule', 'bouger', 'guide le tendon du genou', 'Petit os placé devant le vrai genou du cheval, tout en haut du membre arrière.']],
    'tibia',
    ['tarse', ['Tarse', 'bouger', 'cheville du cheval', 'Os du jarret. L’os qui dépasse à l’arrière est le talon.']],
    'sternum',
    ['cartilages', ['Cartilages des côtes', 'proteger', 'rendent la cage souple', 'Bouts souples des côtes : la poitrine peut se gonfler à chaque inspiration.']],
    'caudales',
  ],
  muscles: [
    ['masseter', ['Masséter', 'digerer', 'ferme la mâchoire', 'Muscle large de la joue, très fort chez un herbivore qui mâche des heures chaque jour.']],
    ['nuque', ['Muscles de la nuque', 'bouger', 'lèvent la tête', 'Ils tiennent la tête lourde au bout du long cou.']],
    'cou',
    ['trapeze', ['Trapèze', 'bouger', 'soulève l’épaule', 'Muscle plat qui relie le garrot à l’omoplate.']],
    ['epaule', ['Muscles de l’épaule', 'bouger', 'avancent le membre', 'Ils portent le membre vers l’avant à chaque foulée.']],
    ['triceps', ['Triceps', 'bouger', 'tend le coude', 'Gros muscle à l’arrière du bras : il raidit le membre quand le sabot touche le sol.']],
    ['dorsal', ['Grand dorsal', 'bouger', 'tire le membre vers l’arrière', 'Large muscle du dos : il fait avancer le corps quand le sabot est posé.']],
    ['fessiers', ['Fessiers', 'bouger', 'propulsent le cheval', 'Les plus gros muscles du cheval : ils poussent le corps vers l’avant au galop.']],
    ['ischio', ['Muscles arrière de la cuisse', 'bouger', 'poussent au galop', 'Ils tirent le membre vers l’arrière et donnent la poussée.']],
    ['quadriceps', ['Quadriceps', 'bouger', 'tend le genou', 'Muscle de l’avant de la cuisse.']],
    'abdominaux',
    ['tendons', ['Tendons', 'bouger', 'relient les muscles aux os', 'Cordes blanches très solides. Sous le genou, il n’y a plus de muscles, seulement des tendons : le bas de la patte reste léger.']],
    ['pectoraux', ['Pectoraux', 'bouger', 'tiennent le membre avant', 'Ils relient la poitrine au haut du membre avant.']],
    ['dentele', ['Dentelé', 'bouger', 'porte le tronc', 'Muscle en éventail : il suspend la poitrine entre les deux épaules.']],
    ['extenseurs', ['Extenseurs', 'bouger', 'tendent le bas du membre', 'Muscles de l’avant-bras qui avancent le sabot.']],
    ['flechisseurs', ['Fléchisseurs', 'bouger', 'plient le bas du membre', 'Muscles à l’arrière de l’avant-bras qui replient le sabot.']],
    ['mollet', ['Muscles du mollet', 'bouger', 'détendent le jarret', 'Leur tendon s’attache au talon : c’est le tendon d’Achille.']],
    ['jambier', ['Jambier', 'bouger', 'plie le jarret', 'Muscle de l’avant de la jambe.']],
    'queue',
    ['fascia', ['Enveloppe de la cuisse', 'proteger', 'enveloppe les muscles', 'Feuille blanche et résistante qui maintient les muscles serrés.']],
    ['museau', ['Muscles du museau', 'digerer', 'remuent les lèvres', 'Les lèvres très mobiles trient l’herbe.']],
    ['crane', ['Os du front', 'proteger', 'protège le cerveau', 'Ici, l’os est juste sous la peau.']],
    ['os-canon', ['Os canon', 'bouger', 'allonge le membre', 'Os visible entre les tendons.']],
    ['pied', ['Pied', 'bouger', 'touche le sol', 'Le sabot et sa couronne sont laissés en place.']],
    ['ischio2', ['Muscles intérieurs de la cuisse', 'bouger', 'serrent la cuisse', 'Ils ramènent le membre vers l’autre.']],
  ],
  organes: [
    'cerveau',
    'trachee',
    ['poumons', ['Poumons', 'respirer', 'échangent les gaz avec l’air', 'Deux grands poumons spongieux dans la cage des côtes. Au galop, le cheval respire à chaque foulée.']],
    ['coeur', ['Cœur', 'circuler', 'pompe le sang', 'Environ 4 kg, quatre cavités. Il bat lentement au repos et cinq fois plus vite au galop.']],
    ['diaphragme', ['Diaphragme', 'respirer', 'fait entrer l’air', 'Grand muscle en dôme entre la poitrine et le ventre. Quand il s’abaisse, l’air entre. Seuls les mammifères en ont un.']],
    ['estomac', ['Estomac', 'digerer', 'commence la digestion', 'Il est petit pour un si grand animal : le cheval mange peu à la fois, mais presque toute la journée.']],
    'foie',
    'grele',
    ['caecum', ['Cæcum', 'digerer', 'digère les fibres de l’herbe', 'Énorme poche où des milliards de microbes digèrent les fibres de l’herbe.']],
    ['colon', ['Gros côlon', 'digerer', 'digère les fibres, absorbe l’eau', 'Très gros tube replié. Avec le cæcum, il occupe la plus grande partie du ventre : c’est l’adaptation d’un herbivore.']],
    'reins',
    'vessie',
    ['rate', ['Rate', 'circuler', 'garde du sang en réserve', 'Pendant l’effort, elle se contracte et envoie des globules rouges de réserve dans le sang.']],
    ['arteres', ['Artères', 'circuler', 'portent le sang du cœur aux organes', 'Dessinées en rouge, elles partent du cœur.']],
    ['veines', ['Veines', 'circuler', 'ramènent le sang au cœur', 'Dessinées en bleu : c’est une couleur de schéma, le sang des veines est rouge sombre.']],
    'oesophage',
    'rectum',
    'moelle',
  ],
};

const oiseauOs = (vol: boolean): Entree[] => [
  ['crane', ['Crâne', 'proteger', 'protège le cerveau', 'Crâne très léger, aux os fins, avec un bec sans dents.']],
  ['mandibule', ['Bec inférieur', 'digerer', 'saisit la nourriture', 'Il est recouvert de corne, comme nos ongles. Les oiseaux n’ont pas de dents.']],
  ['cervicales', ['Vertèbres du cou', 'bouger', 'plient le cou en S', 'Elles sont bien plus nombreuses que chez nous : l’oiseau atteint tout son corps avec son bec.']],
  ['fourchette', ['Fourchette', 'bouger', 'fait ressort entre les ailes', 'Les deux clavicules soudées en V. Elle s’écarte et se resserre à chaque battement d’ailes.']],
  ['sternum', vol ? ['Bréchet', 'bouger', 'attache les muscles du vol', 'Grande lame osseuse sous la poitrine. Plus elle est haute, plus les muscles du vol sont gros : chez le pigeon, elle est très développée.'] : ['Bréchet', 'bouger', 'attache les muscles des ailes', 'Lame osseuse sous la poitrine. Les gros muscles blancs du poulet s’y attachent.']],
  ['coracoide', ['Os coracoïde', 'bouger', 'cale l’épaule', 'Os solide qui empêche la poitrine de s’écraser quand les ailes s’abaissent.']],
  ['humerus', ['Humérus', 'bouger', 'os du bras de l’aile', vol ? 'Premier os de l’aile. Il est creux et rempli d’air : il est très léger.' : 'Premier os de l’aile, entre l’épaule et le coude.']],
  ['radius', ['Radius et cubitus', 'bouger', 'avant-bras de l’aile', 'Deux os. Les grandes plumes du milieu de l’aile s’attachent sur le cubitus.']],
  ['main', ['Os de la main', 'bouger', 'portent les grandes plumes', 'Les os de la main sont soudés et ne gardent que trois petits doigts. L’aile est bien un membre antérieur transformé.']],
  'colonne',
  ['bassin', ['Bassin', 'bouger', 'soude le dos et les pattes', 'Grand os soudé aux vertèbres : le dos est rigide.']],
  ['femur', ['Fémur', 'bouger', 'os de la cuisse', 'Court et caché sous les plumes : on ne voit pas la cuisse de l’oiseau vivant.']],
  'tibia',
  ['tarse', ['Tarse', 'bouger', 'bas de la patte', 'Os du pied, long et soudé. Ce qui ressemble à un genou plié à l’envers est la cheville.']],
  ['doigts', ['Doigts', 'bouger', vol ? 'serrent la branche' : 'grattent le sol', 'Trois doigts en avant et un en arrière, terminés par une griffe.']],
  ['cotes', ['Côtes', 'proteger', 'protègent les organes', 'Des crochets osseux relient chaque côte à la suivante et renforcent la cage.']],
  'omoplate',
  ['caudales', ['Vertèbres de la queue', 'bouger', 'portent les plumes de la queue', 'Les dernières sont soudées en un petit os relevé, le croupion.']],
  ['orbite', ['Anneau de l’œil', 'proteger', 'protège l’œil', 'Cercle de petites plaques osseuses autour du gros œil.']],
];
const oiseauOrg = (vol: boolean): Entree[] => [
  'cerveau',
  ['trachee', ['Trachée', 'respirer', 'conduit l’air', 'Tube à anneaux. Tout en bas se trouve la syrinx, l’organe du chant des oiseaux.']],
  ['jabot', ['Jabot', 'digerer', 'garde les graines', vol ? 'Poche du cou où les graines ramollissent. Le pigeon y produit un « lait » dont il nourrit ses petits.' : 'Poche du cou où les graines s’accumulent et ramollissent avant la digestion.']],
  ['poumons', ['Poumons', 'respirer', 'échangent les gaz avec l’air', 'Petits et fixés contre les côtes. L’air les traverse toujours dans le même sens, grâce aux sacs aériens.']],
  ['sacs', ['Sacs aériens', 'respirer', 'soufflent l’air dans les poumons', 'Poches d’air transparentes. Elles rendent la respiration très efficace et allègent le corps.']],
  ['coeur', ['Cœur', 'circuler', 'pompe le sang', vol ? 'Quatre cavités. Il est gros pour la taille du pigeon et bat six fois plus vite en vol qu’au repos.' : 'Quatre cavités, comme le nôtre, mais il bat environ quatre fois plus vite.']],
  ['proventricule', ['Estomac à suc', 'digerer', 'arrose les aliments de suc acide', 'Premier estomac : il produit le suc qui digère.']],
  ['gesier', ['Gésier', 'digerer', 'broie les graines', 'Deuxième estomac, très musclé. L’oiseau avale des petits cailloux qui écrasent les graines : ils remplacent les dents.']],
  'foie',
  'grele',
  ['pancreas', ['Pancréas', 'digerer', 'fabrique un suc digestif', 'Ruban clair logé dans la première boucle de l’intestin.']],
  'caecum',
  ['reins', ['Reins', 'eliminer', 'filtrent le sang', 'Logés dans le bassin. L’oiseau n’a pas de vessie : son urine est une pâte blanche.']],
  ['cloaque', ['Cloaque', 'eliminer', 'sortie unique du corps', 'Les excréments, l’urine et les œufs sortent par le même orifice.']],
  'vaisseaux',
  'oesophage',
];
const oiseauMus = (vol: boolean): Entree[] => [
  ['pectoral', ['Muscles pectoraux', 'bouger', 'abaissent les ailes', vol ? 'Les muscles du vol. Ce sont de loin les plus gros du pigeon ; ils sont rouge sombre car ils travaillent longtemps.' : 'Ils abaissent les ailes. La poule vole mal : elle les utilise surtout pour monter se percher.']],
  'cou',
  'bras',
  'avant-bras',
  ['os-main', ['Tendons de la main', 'bouger', 'étalent les plumes', 'Ils ouvrent et ferment le bout de l’aile.']],
  ['dos', ['Dos', 'bouger', 'reste rigide', 'Le dos est couvert d’une feuille blanche : les vertèbres sont soudées, il y a peu de muscles.']],
  ['abdominaux', ['Muscles du ventre', 'respirer', 'soufflent l’air', 'Ils appuient sur les sacs aériens pour faire sortir l’air.']],
  ['cuisse', ['Muscles de la cuisse', 'bouger', vol ? 'lancent le décollage' : 'font marcher et courir', vol ? 'Le pigeon saute d’un coup de pattes avant de battre des ailes.' : 'Très développés : la poule marche et gratte le sol toute la journée.']],
  'mollet',
  'patte',
  ['queue', ['Muscles de la queue', 'bouger', 'orientent les plumes de la queue', 'La queue sert de gouvernail et de frein.']],
  ['tete', ['Tête', 'sentir', 'porte le bec et les yeux', 'La peau de la tête est laissée en place sur cet écorché.']],
];

const POULE: FichesAnimal = {
  entier: [
    ['bec', ['Bec', 'digerer', 'alimentation', 'Il picore les graines, les herbes et les insectes. L’oiseau n’a pas de dents.']],
    ['crete', ['Crête', 'proteger', 'refroidit le corps', 'Peau rouge pleine de sang : elle laisse partir la chaleur. La poule ne transpire pas.']],
    ['barbillon', ['Barbillons', 'proteger', 'refroidissent le corps', 'Deux lambeaux de peau rouge sous le bec, qui aident aussi à perdre de la chaleur.']],
    ['oeil', OEIL],
    ['aile', ['Aile', 'bouger', 'équilibre et vol court', 'Membre antérieur couvert de plumes. La poule vole mal : elle bat des ailes pour se percher ou fuir.']],
    ['plumes-queue', ['Plumes de la queue', 'bouger', 'équilibre', 'Longues plumes noires à reflets verts.']],
    ['patte', ['Patte', 'bouger', 'marche et gratte', 'Couverte d’écailles, comme la peau des reptiles.']],
    ['griffe', ['Griffes', 'bouger', 'grattent le sol', 'Elles déterrent les graines, les vers et les insectes.']],
  ],
  squelette: oiseauOs(false),
  muscles: oiseauMus(false),
  organes: [
    ...oiseauOrg(false),
    ['ovaire', ['Ovaire', 'reproduire', 'fabrique les jaunes d’œuf', 'Grappe de jaunes de toutes les tailles. Le plus gros se détache le premier.']],
    ['oviducte', ['Oviducte', 'reproduire', 'habille le jaune', 'Long tube où le jaune reçoit le blanc, puis la coquille, en un jour environ.']],
    ['oeuf', ['Œuf', 'reproduire', 'prêt à être pondu', 'La coquille est finie. La poule est ovipare : elle pond des œufs.']],
  ],
};
const PIGEON: FichesAnimal = {
  entier: [
    ['bec', ['Bec', 'digerer', 'picore les graines', 'Court et fin. Le pigeon peut boire en aspirant, le bec dans l’eau, sans lever la tête.']],
    ['oeil', ['Œil', 'sentir', 'voir loin', 'Grands yeux sur les côtés : utiles pour retrouver sa route et repérer un rapace.']],
    ['cou-irise', ['Plumes du cou', 'reproduire', 'attirent un partenaire', 'Leurs reflets verts et violets changent avec la lumière. Le mâle les gonfle pendant la parade.']],
    ['aile', ['Aile', 'bouger', 'fait voler', 'Membre antérieur transformé. Ses grandes plumes poussent l’air vers le bas et vers l’arrière.']],
    ['plumes-queue', ['Plumes de la queue', 'bouger', 'gouvernail et frein', 'Le pigeon les étale en éventail pour freiner avant de se poser.']],
    ['patte', ['Patte', 'bouger', 'marche', 'Rouge et couverte d’écailles.']],
    ['griffe', ['Griffes', 'bouger', 's’accrochent', 'Elles s’accrochent aux rochers et aux rebords des murs.']],
  ],
  squelette: oiseauOs(true),
  muscles: oiseauMus(true),
  organes: oiseauOrg(true),
};

const TILAPIA: FichesAnimal = {
  entier: [
    ['bouche', ['Bouche', 'digerer', 'aspire la nourriture', 'Elle s’avance pour aspirer les algues et les petits animaux. L’eau qui sert à respirer entre aussi par là.']],
    ['narine', ['Narine', 'sentir', 'sent les odeurs de l’eau', 'Petite poche qui ne sert pas à respirer.']],
    ['oeil', ['Œil', 'sentir', 'voir dans l’eau', 'Il n’a pas de paupières : l’eau le garde toujours humide.']],
    ['opercule', ['Opercule', 'respirer', 'couvre les branchies', 'Volet osseux. Il s’ouvre et se ferme pour faire sortir l’eau qui a traversé les branchies.']],
    ['ligne-laterale', ['Ligne latérale', 'sentir', 'sent les mouvements de l’eau', 'Rangée de petits trous sensibles. Le poisson sent ainsi un courant, un obstacle ou un voisin, même dans l’eau trouble.']],
    ['ecailles', ['Écailles', 'proteger', 'protègent le corps', 'Petites plaques qui se recouvrent comme des tuiles, couvertes de mucus glissant.']],
  ],
  squelette: [
    'crane',
    ['machoires', ['Mâchoires', 'digerer', 'avancent la bouche', 'Elles se déplient vers l’avant pour aspirer la nourriture.']],
    ['opercule', ['Os de l’opercule', 'respirer', 'protège les branchies', 'Plaques osseuses minces qui couvrent les branchies.']],
    ['colonne', ['Colonne vertébrale', 'bouger', 'fait onduler le corps', 'Une trentaine de vertèbres aux longues épines. Elle plie de gauche à droite quand le poisson nage.']],
    'cotes',
    ['rayons', ['Rayons des nageoires', 'bouger', 'tendent les nageoires', 'Baguettes fines. À l’avant de la dorsale, ce sont des épines dures et piquantes. Il n’y a ni bras ni main.']],
    ['ceinture', ['Ceinture des nageoires', 'bouger', 'attache les nageoires paires', 'Arc osseux derrière les branchies. Il porte les nageoires pectorales.']],
    ['dents', ['Dents', 'digerer', 'râpent les algues', 'Très petites et nombreuses, en brosse.']],
  ],
  muscles: [
    ['flancs', ['Muscles des flancs', 'bouger', 'font onduler le corps', 'Feuillets en forme de W, séparés par de fines cloisons. Ils se contractent l’un après l’autre, d’un côté puis de l’autre. C’est la chair que l’on mange.']],
    ['machoire', ['Muscle de la mâchoire', 'digerer', 'ferme la bouche', 'Muscle épais de la joue : il serre les mâchoires quand le tilapia broute les algues.']],
    ['ventre', ['Muscles du ventre', 'proteger', 'soutiennent les organes', 'Bande de muscles sous le ventre.']],
    ['nageoires', ['Muscles de la pectorale', 'bouger', 'orientent la nageoire', 'Petits muscles qui font tourner la nageoire pour freiner et virer.']],
    ['gorge', ['Muscles de la gorge', 'respirer', 'pompent l’eau', 'Ils ouvrent la bouche et poussent l’eau vers les branchies.']],
    ['opercule', ['Opercule', 'respirer', 'couvre les branchies', 'Volet osseux, sans muscle au milieu.']],
    'tete',
  ],
  organes: [
    ['branchies', ['Branchies', 'respirer', 'échangent les gaz avec l’eau', 'Filaments rouges, pleins de sang. L’eau entre par la bouche, passe entre eux et leur donne son dioxygène. Hors de l’eau, ils se collent et le poisson étouffe.']],
    ['coeur', ['Cœur', 'circuler', 'pousse le sang vers les branchies', 'Petit, avec deux cavités seulement, juste derrière les branchies. Plus l’eau est chaude, plus il bat vite.']],
    'foie',
    'bile',
    ['estomac', ['Estomac', 'digerer', 'commence la digestion', 'Petite poche très acide qui casse les algues.']],
    ['intestin', ['Intestin', 'digerer', 'digère les algues', 'Très long et enroulé en spirale : il mesure plusieurs fois la longueur du poisson. C’est l’intestin d’un mangeur de végétaux.']],
    ['vessie-gazeuse', ['Vessie gazeuse', 'bouger', 'fait flotter le poisson', 'Poche de gaz blanche. Le poisson règle son volume pour rester à la profondeur voulue sans nager.']],
    ['reins', ['Reins', 'eliminer', 'filtrent le sang', 'Longue bande sombre sous la colonne. Ils rejettent l’eau qui entre sans cesse dans un poisson d’eau douce.']],
    ['gonades', ['Glandes reproductrices', 'reproduire', 'fabriquent les œufs ou la laitance', 'Chez le tilapia du Nil, la femelle garde ensuite les œufs dans sa bouche.']],
    'cerveau',
    'moelle',
    ['aorte', ['Aorte', 'circuler', 'porte le sang aux organes', 'Elle part des branchies, où le sang s’est chargé en dioxygène, et longe la colonne.']],
  ],
};

const GRENOUILLE: FichesAnimal = {
  entier: [
    ['museau', ['Museau et narines', 'respirer', 'laissent entrer l’air', 'Placées tout en haut du museau : la grenouille respire en ne laissant dépasser que le bout de la tête.']],
    ['oeil', ['Œil', 'sentir', 'repère les proies', 'Gros yeux saillants qui voient presque tout autour. Ils s’enfoncent dans la tête et aident à avaler.']],
    ['tympan', ['Tympan', 'sentir', 'entendre', 'Disque de peau derrière l’œil : c’est l’oreille de la grenouille, sans pavillon.']],
    ['gorge', ['Gorge', 'respirer', 'pousse l’air dans les poumons', 'Elle monte et descend sans arrêt. La grenouille n’a pas de côtes pour gonfler sa poitrine : elle avale l’air.']],
    ['peau', ['Peau nue et humide', 'respirer', 'respire aussi', 'Fine et toujours humide : une partie du dioxygène passe directement à travers elle. Elle ne doit jamais sécher.']],
    ['patte-avant', ['Patte avant', 'bouger', 'amortit l’arrivée du saut', 'Courte, avec quatre doigts.']],
    ['patte-arriere', ['Patte arrière', 'bouger', 'saut et nage', 'Très longue, pliée en Z comme un ressort. En se dépliant d’un coup, elle lance le corps.']],
    ['palmure', ['Palmure', 'bouger', 'pousse l’eau', 'Peau tendue entre les cinq doigts du pied : une rame pour nager.']],
  ],
  squelette: [
    ['crane', ['Crâne', 'proteger', 'large et plat', 'Très léger, avec d’immenses trous pour les yeux.']],
    'mandibule',
    ['colonne', ['Colonne vertébrale', 'bouger', 'courte et rigide', 'Neuf vertèbres seulement, sans côtes. Une colonne courte résiste mieux au choc du saut.']],
    ['urostyle', ['Urostyle', 'bouger', 'remplace la queue', 'Longue baguette formée par les vertèbres de la queue du têtard, soudées entre elles.']],
    ['bassin', ['Bassin', 'bouger', 'transmet la poussée du saut', 'Deux os très longs qui vont des hanches jusqu’à la colonne.']],
    'femur',
    ['tibia', ['Os de la jambe', 'bouger', 'allonge le ressort', 'Tibia et péroné soudés en un seul os solide, aussi long que la cuisse.']],
    ['tarse', ['Os de la cheville', 'bouger', 'ajoutent un segment', 'Deux os très allongés : la patte a un segment de plus, donc un saut plus long.']],
    ['orteils', ['Doigts du pied', 'bouger', 'tendent la palmure', 'Cinq longs doigts écartés, reliés par la palmure qui pousse l’eau.']],
    'omoplate',
    'humerus',
    ['radius', ['Os de l’avant-bras', 'bouger', 'amortit l’arrivée', 'Radius et cubitus soudés : ils résistent au choc quand la grenouille retombe.']],
    ['doigts', ['Doigts de la main', 'bouger', 'prennent appui', 'Quatre doigts courts : ils reçoivent le choc quand la grenouille retombe.']],
  ],
  muscles: [
    ['cuisse', ['Muscles de la cuisse', 'bouger', 'lancent le saut', 'Énormes par rapport au corps : ils déplient la patte en une fraction de seconde.']],
    ['mollet', ['Muscles du mollet', 'bouger', 'poussent le pied', 'Leur tendon s’étire puis se détend comme un élastique, ce qui allonge le saut.']],
    'fessiers',
    'dos',
    'abdominaux',
    ['pectoral', ['Muscles pectoraux', 'bouger', 'amortissent l’arrivée', 'Ils freinent le corps quand les pattes avant touchent le sol.']],
    'bras',
    'avant-bras',
    ['machoire', ['Muscle de la mâchoire', 'digerer', 'ferme la bouche', 'Il referme vite la grande bouche sur la proie.']],
    ['gorge', ['Muscles de la gorge', 'respirer', 'poussent l’air', 'Ils soulèvent le plancher de la bouche et poussent l’air dans les poumons.']],
    ['pied', ['Tendons du pied', 'bouger', 'tirent les doigts', 'Ils transmettent la force du mollet aux doigts.']],
    'patte',
    'tete',
  ],
  organes: [
    'cerveau',
    ['langue', ['Langue', 'digerer', 'attrape les insectes', 'Collante et attachée à l’avant de la bouche : elle se déplie vers l’extérieur et ramène la proie.']],
    ['poumons', ['Poumons', 'respirer', 'échangent les gaz avec l’air', 'Deux ballons roses, simples et élastiques. La peau humide complète leur travail.']],
    ['coeur', ['Cœur', 'circuler', 'pompe le sang', 'Trois cavités seulement. La grenouille a la température de son milieu : au frais, son cœur ralentit.']],
    'foie',
    'bile',
    'estomac',
    ['intestin', ['Intestin', 'digerer', 'absorbe les nutriments', 'Court : la grenouille mange des animaux, plus faciles à digérer que l’herbe. Celui du têtard, qui mange des algues, est très long.']],
    ['corps-gras', ['Corps gras', 'digerer', 'réserve d’énergie', 'Franges jaunes. Elles nourrissent la grenouille pendant la saison sèche, quand elle ne mange pas.']],
    'reins',
    ['vessie', ['Vessie', 'eliminer', 'garde l’eau', 'Elle sert aussi de réserve d’eau pendant la saison sèche.']],
    ['vaisseaux', ['Grosses artères', 'circuler', 'distribuent le sang', 'Deux crosses partent du cœur et se rejoignent sous la colonne.']],
    'rectum',
    'moelle',
  ],
};

const COMMUNES: Record<CoucheFiche, Table> = { entier: {}, squelette: OS, muscles: MUS, organes: ORG };

export interface Partie {
  id: string;
  nom: string;
  systeme: Systeme;
  role: string;
  texte: string;
}
const lire = (t: FichesAnimal): Record<CoucheFiche, Partie[]> => {
  const o = {} as Record<CoucheFiche, Partie[]>;
  for (const c of ['entier', 'squelette', 'muscles', 'organes'] as CoucheFiche[])
    o[c] = t[c].map((e) => {
      const [id, f] = typeof e === 'string' ? [e, COMMUNES[c][e]] : e;
      if (!f) throw new Error(`Fiche manquante : ${c} ${id}`);
      return { id, nom: f[0], systeme: f[1], role: f[2], texte: f[3] };
    });
  return o;
};
export const PARTIES: Record<IdAnimal, Record<CoucheFiche, Partie[]>> = { cheval: lire(CHEVAL), poule: lire(POULE), pigeon: lire(PIGEON), tilapia: lire(TILAPIA), grenouille: lire(GRENOUILLE) };
