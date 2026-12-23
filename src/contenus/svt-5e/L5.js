// SVT 5e, L5 : La respiration chez les animaux, adaptation aux différents milieux.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L5 = {
  ref: 'svt-5e:L5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Citer des animaux qui respirent le dioxygène de l’air et identifier leurs organes respiratoires.',
    'Citer des animaux qui respirent le dioxygène dissous dans l’eau et identifier leurs organes respiratoires.',
    'Expliquer les adaptations à la respiration aérienne et à la respiration aquatique.',
  ],
  prerequis: ['Les êtres vivants et leur milieu (SVT 6e).', 'Les régimes alimentaires (leçon 3).'],
  cours: [
    {
      titre: '1. Respirer, c’est échanger des gaz',
      texte: `Tous les animaux **respirent** : ils prélèvent du **dioxygène** dans leur milieu et y rejettent du **dioxyde de carbone**.

L’air que nous expirons contient moins de dioxygène et beaucoup plus de dioxyde de carbone que l’air que nous inspirons :

| | Air inspiré | Air expiré |
|---|---|---|
| Dioxygène | environ 21 % | environ 16 % |
| Dioxyde de carbone | environ 0,04 % | environ 4 % |

On met le dioxyde de carbone en évidence avec l’**eau de chaux**, qui se **trouble**, ou avec le **bleu de bromothymol** (BBT), qui devient **jaune**.`,
    },
    {
      titre: '2. La respiration aérienne',
      texte: `Les animaux terrestres respirent le dioxygène de l’**air**, avec différents organes :
- des **poumons** : mammifères (Homme, chèvre), oiseaux, reptiles, amphibiens adultes comme le crapaud ;
- des **trachées** : insectes (criquet). L’air entre par de petits orifices sur les côtés du corps, les **stigmates**, puis circule dans des tubes ramifiés qui l’apportent directement aux organes ;
- la **peau** : le ver de terre respire par sa peau fine, qui doit rester humide.

**Adaptations** : les poumons sont à l’intérieur du corps, à l’abri du dessèchement ; leur surface d’échange est immense (des millions de petits sacs, les alvéoles), leur paroi est très fine et très riche en vaisseaux sanguins.`,
    },
    {
      titre: '3. La respiration aquatique',
      texte: `Les animaux aquatiques respirent le dioxygène **dissous dans l’eau**. Un litre d’eau en contient beaucoup moins qu’un litre d’air (environ trente fois moins), et d’autant moins que l’eau est chaude.

- Les **poissons** respirent avec des **branchies**. L’eau entre par la bouche, passe sur les branchies, puis sort par les ouïes, sous l’opercule. Les branchies sont faites de nombreux **filaments** rouges, très fins et très riches en sang.
- Les têtards, les crabes et les huîtres ont aussi des branchies.

**Adaptations** : une grande surface d’échange (de nombreux filaments), une paroi très fine, beaucoup de vaisseaux sanguins et un **courant d’eau** permanent sur les branchies.

Hors de l’eau, les filaments des branchies se collent et se dessèchent : le poisson meurt **asphyxié**. À l’inverse, le dauphin, mammifère marin, a des poumons : il doit remonter respirer l’air à la surface.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Respiration', texte: 'Échange de gaz entre l’animal et son milieu : prélèvement de dioxygène et rejet de dioxyde de carbone.' },
    { type: 'propriete', titre: 'Organes respiratoires', texte: 'Poumons, trachées ou peau en milieu aérien ; branchies (ou peau) en milieu aquatique.' },
    { type: 'methode', titre: 'Mettre en évidence le dioxyde de carbone', texte: 'L’eau de chaux se trouble et le BBT devient jaune en présence de dioxyde de carbone.' },
  ],
  visualisations: [
    {
      widget: 'test-co2',
      titre: 'Air inspiré et air expiré',
      consigne: 'Fais avancer le temps : quel tube d’eau de chaux se trouble le premier ?',
      props: { montages: ['air-ambiant', 'air-expire'] },
    },
    {
      widget: 'test-co2',
      titre: 'Les animaux rejettent du dioxyde de carbone',
      consigne: 'Compare chaque bocal avec animaux à son témoin sans animal.',
      props: { montages: ['bocal-criquets', 'bocal-temoin', 'eau-poisson', 'eau-temoin'] },
    },
    {
      widget: 'tri-categories',
      titre: 'Quel organe respiratoire ?',
      consigne: 'Range chaque animal selon son organe respiratoire principal.',
      props: {
        categories: [
          { id: 'poumons', nom: 'Poumons' },
          { id: 'branchies', nom: 'Branchies' },
          { id: 'trachees', nom: 'Trachées' },
          { id: 'peau', nom: 'Peau' },
        ],
        elements: [
          { id: 'chevre', nom: 'La chèvre', categorie: 'poumons', explication: 'Mammifère terrestre : poumons.' },
          { id: 'tilapia', nom: 'Le tilapia', categorie: 'branchies', explication: 'Poisson : branchies sous l’opercule.' },
          { id: 'criquet', nom: 'Le criquet', categorie: 'trachees', explication: 'Insecte : stigmates et trachées.' },
          { id: 'ver', nom: 'Le ver de terre', categorie: 'peau', explication: 'Respiration par la peau, qui doit rester humide.' },
          { id: 'dauphin', nom: 'Le dauphin', categorie: 'poumons', explication: 'Mammifère marin : il remonte respirer l’air.' },
          { id: 'crabe', nom: 'Le crabe', categorie: 'branchies', explication: 'Ses branchies sont cachées sous sa carapace.' },
          { id: 'pigeon', nom: 'Le pigeon', categorie: 'poumons', explication: 'Oiseau : poumons, complétés par des sacs aériens.' },
          { id: 'tetard', nom: 'Le têtard', categorie: 'branchies', explication: 'La larve de la grenouille vit dans l’eau et respire par des branchies.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Interpréter l’expérience de l’eau de chaux',
      enonce: 'On souffle doucement dans un tube d’eau de chaux avec une paille : elle se trouble en moins d’une minute. Avec une pompe, l’air de la salle ne la trouble qu’au bout d’un temps beaucoup plus long. Que conclure ?',
      etapes: ['L’eau de chaux se trouble en présence de dioxyde de carbone.', 'L’air expiré la trouble beaucoup plus vite : il contient beaucoup plus de dioxyde de carbone que l’air de la salle.'],
      conclusion: 'Nous rejetons du dioxyde de carbone en respirant.',
    },
    {
      titre: 'Pourquoi les poissons meurent dans une mare qui chauffe',
      enonce: 'En saison chaude, l’eau d’une petite mare se réchauffe et des poissons viennent « boire l’air » à la surface, puis meurent. Explique.',
      etapes: ['L’eau chaude contient moins de dioxygène dissous.', 'Les branchies ne trouvent plus assez de dioxygène : les poissons s’asphyxient.'],
      conclusion: 'La quantité de dioxygène dissous limite la vie aquatique.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Les insectes respirent grâce à :',
      reponse: { type: 'choix', options: ['des poumons', 'des branchies', 'des trachées', 'des nageoires'], correct: 2 },
      corrige: ['Les insectes respirent par des **trachées**, ouvertes sur l’extérieur par les stigmates.'],
    },
    {
      niveau: 1,
      enonce: 'Quel liquide se trouble en présence de dioxyde de carbone ?',
      reponse: { type: 'texte', attendu: ['eau de chaux', 'l’eau de chaux', 'l eau de chaux'] },
      corrige: ['C’est l’**eau de chaux**.'],
    },
    {
      niveau: 2,
      enonce: 'D’après le tableau du cours, combien de fois plus de dioxyde de carbone l’air expiré contient-il par rapport à l’air inspiré ?',
      reponse: { type: 'nombre', valeur: 100 },
      corrige: ['4 : 0,04 = 100 : l’air expiré en contient environ **100 fois** plus.'],
    },
    {
      niveau: 2,
      enonce: 'Cite trois caractères des branchies qui facilitent la respiration dans l’eau.',
      reponse: { type: 'libre' },
      corrige: ['Une grande surface (nombreux filaments), une paroi très fine, une forte irrigation sanguine, et un courant d’eau permanent.'],
    },
    {
      niveau: 3,
      enonce: 'Les larves de moustique vivent dans l’eau mais respirent l’air par un petit tube qu’elles tiennent à la surface. Explique pourquoi verser un film d’huile sur une eau stagnante tue ces larves.',
      reponse: { type: 'libre' },
      indice: 'Que se passe-t-il pour le tube respiratoire quand la surface est couverte d’huile ?',
      corrige: ['Le film d’huile empêche le tube respiratoire de la larve d’atteindre l’air : elle ne peut plus respirer et meurt asphyxiée.', 'C’est une façon de lutter contre les moustiques, donc contre le paludisme (à faire avec précaution pour ne pas polluer).'],
    },
  ],
  questions: [
    { question: 'Pourquoi le ver de terre sort-il du sol après une forte pluie, et pourquoi meurt-il au soleil ?', reponse: 'Le sol gorgé d’eau manque d’air ; au soleil, sa peau se dessèche et ne peut plus servir à respirer.' },
    { question: 'Pourquoi dit-on que les poumons sont adaptés au milieu aérien ?', reponse: 'Ils sont à l’intérieur du corps, à l’abri du dessèchement, avec une immense surface d’échange fine et très irriguée.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Mettre en évidence le dioxyde de carbone rejeté',
    objectif: 'Montrer que l’Homme et les animaux rejettent du dioxyde de carbone, en comparant chaque montage à un témoin.',
    consignes: [
      'Dans la partie 6, compare l’air expiré et l’air de la salle, puis les bocaux avec animaux et leurs témoins.',
      'Note le temps au bout duquel chaque réactif change.',
      'Remplis le tableau de la fiche et conclus.',
      'Range ensuite chaque animal selon son organe respiratoire.',
    ],
    questions: [
      { question: 'Pourquoi le bocal sans animal est-il nécessaire ?', reponse: 'C’est le témoin : il montre que le trouble ne vient ni de l’air du bocal ni du réactif, mais des animaux.' },
      { question: 'Le BBT de l’aquarium avec un poisson devient jaune. Que montre ce résultat ?', reponse: 'Le poisson rejette du dioxyde de carbone dans l’eau : il respire.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'TP : les animaux rejettent du dioxyde de carbone',
    duree: '55 min (plus quelques heures d’attente pour le bocal)',
    objectifs: ['Mettre en évidence le dioxyde de carbone de l’air expiré.', 'Montrer qu’un animal enfermé rejette du dioxyde de carbone, grâce à un témoin.'],
    prerequis: ['La respiration (cours, partie 1).', 'Le rôle d’un témoin.'],
    problematique: 'Comment montrer que nous et les animaux rejetons du dioxyde de carbone ?',
    hypotheses: ['L’air expiré contient plus de dioxyde de carbone que l’air de la salle.', 'Des criquets enfermés dans un bocal rejettent du dioxyde de carbone.'],
    materiel: {
      virtuel: ['Eau de chaux et BBT (partie 6) : air expiré, air de la salle, bocaux avec et sans animaux.'],
      reel: ['Eau de chaux filtrée (préparée par le professeur), tubes à essai, pailles neuves', 'Une poire ou une petite pompe', 'Deux bocaux fermés, deux godets, quelques criquets nourris de feuilles'],
    },
    securite: [
      'Souffler doucement dans la paille et ne jamais aspirer : l’eau de chaux ne doit pas aller dans la bouche.',
      'Une paille neuve par élève.',
      'Respecter les animaux : ne pas les laisser plus de quelques heures dans le bocal, puis les relâcher.',
    ],
    protocole: [
      'Verser la même quantité d’eau de chaux dans deux tubes.',
      'Souffler doucement avec une paille dans le premier tube ; envoyer l’air de la salle avec la pompe dans le second, au même rythme.',
      'Noter le temps au bout duquel chaque tube se trouble.',
      'Placer un godet d’eau de chaux dans deux bocaux ; mettre les criquets dans le premier seulement ; fermer les deux.',
      'Observer les godets après quelques heures.',
    ],
    tableau: {
      titre: 'Résultats',
      colonnes: [{ nom: 'Montage' }, { nom: 'Témoin ?' }, { nom: 'Aspect de l’eau de chaux' }, { nom: 'Temps' }, { nom: 'Conclusion' }],
      lignes: [
        ['Air expiré (paille)', 'non', '', '', ''],
        ['Air de la salle (pompe)', 'oui', '', '', ''],
        ['Bocal avec criquets', 'non', '', '', ''],
        ['Bocal sans animal', 'oui', '', '', ''],
      ],
      attendu: [
        'Air expiré : troublée en moins d’une minute ; air de la salle : encore limpide après plusieurs minutes.',
        'Bocal avec criquets : troublée après quelques heures ; bocal sans animal : limpide.',
      ],
    },
    observations: ['Dessine les deux tubes après l’expérience et colorie le tube troublé.', 'Note le nombre de souffles nécessaires pour troubler l’eau de chaux.'],
    questions: [
      { question: 'Que montre la comparaison entre l’air expiré et l’air de la salle ?', reponse: 'L’air expiré trouble l’eau de chaux beaucoup plus vite : il contient beaucoup plus de dioxyde de carbone.', indices: ['Les deux airs passent au même rythme : seule leur composition change.'] },
      { question: 'Pourquoi compare-t-on le bocal avec criquets à un bocal sans animal ?', reponse: 'Pour montrer que le dioxyde de carbone vient des criquets, et non de l’air ou du réactif.' },
      { question: 'Comment montrer qu’un poisson respire, sans le sortir de l’eau ?', reponse: 'Ajouter du BBT dans l’eau, avec un aquarium témoin sans poisson : l’eau du poisson devient jaune.' },
    ],
    conclusion: 'L’Homme et les animaux rejettent du dioxyde de carbone en respirant : l’eau de chaux se trouble (ou le BBT jaunit) avec l’air expiré ou en présence d’animaux, mais pas dans les témoins.',
    criteres: ['Les deux montages ont chacun leur témoin.', 'Les résultats sont notés avec les temps.', 'La conclusion s’appuie sur la comparaison avec le témoin.'],
    sources: sourcesFiche('La respiration chez les animaux : adaptation aux différents milieux', 'eau de chaux et BBT (etatReactif)'),
  },
  quiz: [
    { question: 'L’air expiré contient environ :', options: ['21 % de dioxyde de carbone', '4 % de dioxyde de carbone', '0,04 % de dioxygène', '50 % de dioxygène'], correct: 1, explication: 'Environ 4 % de dioxyde de carbone, contre 0,04 % dans l’air inspiré.' },
    { question: 'Le dauphin respire :', options: ['avec des branchies', 'avec des poumons', 'par la peau seulement', 'avec des trachées'], correct: 1, explication: 'C’est un mammifère : il respire l’air à la surface.' },
    { question: 'Les branchies d’un poisson hors de l’eau :', options: ['respirent mieux', 'se collent et se dessèchent', 'deviennent des poumons', 'restent inchangées'], correct: 1, explication: 'La surface d’échange s’effondre : le poisson s’asphyxie.' },
  ],
  references: references('La respiration chez les animaux : adaptation aux différents milieux', 'vie'),
};

export default L5;
