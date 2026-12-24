// Physique-chimie 3e, P1 : Lentilles minces (types de lentilles, foyers, vergence, construction d'images,
// loupe, œil et correction de la vue). Contenu original SymLab ; notions vérifiées dans le fascicule ADEM 3e,
// sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const P1 = {
  ref: 'pc-3e:P1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une lentille convergente et une lentille divergente, et décrire leur action sur la lumière.',
    'Définir le centre optique, l’axe optique, les foyers et la distance focale ; calculer une vergence.',
    'Construire l’image d’un objet donnée par une lentille mince et en donner les caractéristiques.',
    'Expliquer le rôle du cristallin et choisir la lentille qui corrige la myopie, l’hypermétropie ou la presbytie.',
  ],
  prerequis: ['Propagation rectiligne de la lumière, rayon et faisceau lumineux (4e, P6).', 'Réfraction de la lumière (4e, P8).', 'Inverse d’un nombre, conversions de longueurs, proportionnalité.'],
  cours: [
    {
      titre: '1. Deux familles de lentilles',
      texte: `Une **lentille** est un bloc transparent, en verre ou en plastique, limité par deux faces dont l’une au moins est courbe. La lumière est **réfractée** en entrant dans la lentille et une seconde fois en sortant.

On reconnaît les deux familles **au toucher** et **à leur effet** :

| | Lentille convergente | Lentille divergente |
|---|---|---|
| Bords | **minces** (centre épais) | **épais** (centre mince) |
| Faisceau parallèle | il se **rassemble** en un point | il s’**ouvre** |
| Texte regardé de près | il paraît **plus grand** | il paraît **plus petit** |
| Symbole | double flèche, pointes vers l’extérieur | double flèche, pointes rentrantes |

Une loupe, l’objectif d’un téléphone et les verres d’un grand-père qui lit sont convergents. Les verres d’un élève myope sont divergents.

Une lentille est dite **mince** quand son épaisseur est petite devant ses autres dimensions. Dans ce chapitre, on la dessine comme un simple trait.`,
    },
    {
      titre: '2. Axe, centre optique et foyers',
      texte: `**Centre optique $O$** : c’est le centre de la lentille mince. **Un rayon qui passe par $O$ n’est pas dévié.**

**Axe optique principal** : c’est la droite perpendiculaire à la lentille qui passe par $O$.

**Foyer image $F'$** : un faisceau **parallèle à l’axe** ressort de la lentille en passant par $F'$ (lentille convergente) ou en **semblant venir** de $F'$ (lentille divergente).

- Lentille convergente : $F'$ est **après** la lentille. On peut le recevoir sur un écran : c’est un point très lumineux et très chaud au soleil.
- Lentille divergente : $F'$ est **avant** la lentille. On ne peut pas le recevoir sur un écran.

**Foyer objet $F$** : c’est le symétrique de $F'$ par rapport à $O$. Un rayon qui passe par $F$ ressort **parallèle à l’axe**.

**Danger.** Ne regarde jamais le Soleil à travers une lentille, et ne laisse pas une loupe au soleil : au foyer, le papier et l’herbe sèche prennent feu.`,
    },
    {
      titre: '3. Distance focale et vergence',
      texte: `La **distance focale** $f'$ est la distance entre le centre optique et le foyer image : $f' = OF'$. Elle s’exprime en **mètres** dans le Système international.

Plus $f'$ est petite, plus la lentille dévie la lumière. On mesure cette capacité par la **vergence** $C$, l’inverse de la distance focale :

$$C = \\dfrac{1}{f'}$$

$C$ s’exprime en **dioptries** (symbole **δ**) quand $f'$ est en **mètres**.

- Lentille **convergente** : $C$ est **positive**.
- Lentille **divergente** : $C$ est **négative**.

Exemple : une loupe de distance focale 20 cm. On convertit : 20 cm = 0,20 m. Sa vergence vaut 1 ÷ 0,20 = 5, soit **5 δ**.

Inversement, $f' = \\dfrac{1}{C}$ : un verre de vergence 4 δ a une distance focale de 1 ÷ 4 = 0,25 m, soit 25 cm.`,
    },
    {
      titre: '4. Construire une image avec une lentille convergente',
      texte: `On représente l’objet par une flèche $AB$ perpendiculaire à l’axe, avec $A$ sur l’axe. Pour trouver l’image $B'$ du point $B$, on trace **deux** des trois rayons particuliers :

1. le rayon **parallèle à l’axe** ressort en passant par $F'$ ;
2. le rayon qui passe par **$O$** continue **tout droit** ;
3. le rayon qui passe par **$F$** ressort **parallèle à l’axe**.

Les rayons se coupent en $B'$. L’image $A'$ de $A$ est sur l’axe, à la verticale de $B'$.

**Le grandissement** compare les tailles : $\\gamma = \\dfrac{A'B'}{AB}$. Les triangles $OAB$ et $OA'B'$ donnent aussi $\\dfrac{A'B'}{AB} = \\dfrac{OA'}{OA}$.

Les **caractéristiques** d’une image sont : sa **nature** (réelle ou virtuelle), son **sens** (droite ou renversée), sa **position** ($OA'$) et sa **taille** ($A'B'$).`,
    },
    {
      titre: '5. L’image change avec la place de l’objet',
      texte: `Avec une lentille **convergente**, tout dépend de la distance $OA$ entre l’objet et la lentille.

| Place de l’objet | Image | Utilisation |
|---|---|---|
| très loin | réelle, renversée, très petite, au foyer | longue-vue, œil |
| au-delà de $2f'$ | réelle, renversée, **plus petite** | appareil photo |
| à $2f'$ | réelle, renversée, **de même taille**, à $2f'$ | photocopieuse |
| entre $2f'$ et $f'$ | réelle, renversée, **plus grande** | vidéoprojecteur |
| au foyer $F$ | à l’infini : pas d’image sur un écran | phare, lampe torche |
| entre $F$ et la lentille | **virtuelle**, **droite**, plus grande | **loupe** |

Une image **réelle** peut être reçue sur un écran. Une image **virtuelle** ne se forme pas sur un écran : on la voit seulement en regardant **à travers** la lentille.

**À retenir :** quand l’objet se rapproche du foyer, l’image réelle s’éloigne et grandit.`,
    },
    {
      titre: '6. L’image donnée par une lentille divergente',
      texte: `On utilise les mêmes règles, mais les foyers ont changé de côté : $F'$ est du côté de l’objet.

1. Le rayon parallèle à l’axe ressort **comme s’il venait de $F'$** : on trace son prolongement en pointillés.
2. Le rayon qui passe par $O$ continue tout droit.

Les rayons sortants ne se coupent pas : ce sont leurs **prolongements** qui se coupent, du côté de l’objet.

L’image d’un objet réel est **toujours virtuelle, droite et plus petite** que l’objet. C’est pourquoi les yeux d’une personne qui porte de forts verres de myope paraissent plus petits.`,
    },
    {
      titre: '7. L’œil et les lunettes',
      texte: `Dans l’œil, le **cristallin** (aidé par la cornée) joue le rôle d’une lentille convergente et la **rétine** celui de l’écran. On voit **net** quand l’image se forme **sur la rétine**.

Pour regarder de près, le cristallin se bombe : sa vergence augmente. C’est l’**accommodation**.

| Défaut | Ce que la personne remarque | Où se forme l’image | Correction |
|---|---|---|---|
| **Myopie** | voit mal **de loin** | **avant** la rétine | verres **divergents** |
| **Hypermétropie** | voit mal de près, se fatigue | **derrière** la rétine | verres **convergents** |
| **Presbytie** (vers 45 ans) | doit **éloigner** son livre | derrière la rétine, de près | verres **convergents** pour lire |

La presbytie n’est pas une maladie : avec l’âge, le cristallin devient moins souple et accommode moins.

Seul un professionnel de santé mesure la vue et prescrit des lunettes. Un élève qui plisse les yeux ou qui copie sur son voisin pour lire le tableau devrait faire contrôler sa vue.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour construire une image** :
- choisir une échelle et placer l’axe, la lentille, $O$, $F$ et $F'$ à la bonne distance ;
- placer l’objet $AB$, puis tracer à la règle le rayon parallèle à l’axe et le rayon passant par $O$ ;
- marquer le sens de la lumière par une flèche sur chaque rayon et les prolongements en pointillés ;
- mesurer $OA'$ et $A'B'$, puis revenir aux vraies longueurs avec l’échelle.

**Méthode pour calculer une vergence** : convertir la distance focale en mètres, prendre l’inverse, mettre le signe − si la lentille est divergente.

**Erreurs fréquentes** :
- laisser $f'$ en centimètres : pour $f'$ = 20 cm, la vergence n’est pas 0,05 δ mais 5 δ ;
- dévier le rayon qui passe par $O$ : il va tout droit ;
- confondre $F$ et $F'$ : pour une lentille convergente, $F'$ est du côté où la lumière sort ;
- croire que cacher la moitié de la lentille supprime la moitié de l’image : l’image reste entière, mais elle est moins lumineuse ;
- dire que la loupe donne une image renversée : dans l’usage normal, l’objet est entre le foyer et la lentille et l’image est droite.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Deux familles', texte: 'Bords **minces** : lentille **convergente**, elle rassemble la lumière. Bords **épais** : lentille **divergente**, elle l’écarte.' },
    { type: 'formule', titre: 'Vergence', texte: "$C = \\dfrac{1}{f'}$ avec $f'$ en mètres et $C$ en dioptries (δ). $C$ est négative pour une lentille divergente." },
    { type: 'methode', titre: 'Rayons particuliers', texte: "Parallèle à l’axe → passe par $F'$. Par $O$ → tout droit. Par $F$ → ressort parallèle à l’axe." },
    { type: 'propriete', titre: 'Grandissement', texte: "$\\gamma = \\dfrac{A'B'}{AB} = \\dfrac{OA'}{OA}$. Plus l’objet est proche du foyer, plus l’image réelle est grande et éloignée." },
    { type: 'propriete', titre: 'Corriger la vue', texte: '**Myopie** : verres divergents. **Hypermétropie** et **presbytie** : verres convergents.' },
  ],
  visualisations: [
    {
      widget: 'labo-3e',
      titre: 'Construire l’image d’un objet',
      consigne: 'Rapproche l’objet du foyer, puis passe entre le foyer et la lentille. Que devient l’image ? Recommence avec une lentille divergente.',
      props: { mode: 'lentille', f0: 3, d0: 9 },
    },
    {
      widget: 'labo-3e',
      titre: 'Un œil, un défaut, un verre',
      consigne: 'Pour chaque personne, cherche ce qui est flou sans verre, puis le verre qui ramène l’image sur la rétine.',
      props: { mode: 'oeil' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer une vergence',
      enonce: 'Un opticien dispose de trois lentilles : la première est convergente de distance focale 50 cm, la deuxième convergente de distance focale 8 cm, la troisième divergente de distance focale 25 cm. Calcule leurs vergences. Laquelle dévie le plus la lumière ?',
      etapes: [
        'On convertit en mètres : 50 cm = 0,50 m ; 8 cm = 0,08 m ; 25 cm = 0,25 m.',
        'Première lentille : 1 ÷ 0,50 = 2, donc C = 2 δ.',
        'Deuxième lentille : 1 ÷ 0,08 = 12,5, donc C = 12,5 δ.',
        'Troisième lentille : 1 ÷ 0,25 = 4 ; elle est divergente, donc C = −4 δ.',
      ],
      conclusion: 'Les vergences sont **2 δ**, **12,5 δ** et **−4 δ**. La deuxième lentille dévie le plus la lumière.',
    },
    {
      titre: 'Exploiter une construction',
      enonce: 'Un objet AB de 4 cm est placé à 30 cm d’une lentille convergente de distance focale 10 cm. La construction à l’échelle donne une image réelle à 15 cm de la lentille. Quelles sont la taille et les caractéristiques de l’image ?',
      etapes: [
        'Le grandissement vaut OA′ ÷ OA, c’est-à-dire 15 ÷ 30 = 0,5.',
        'La taille de l’image : A′B′ = 0,5 × 4 = 2 cm.',
        'L’objet est à plus de 2 distances focales (20 cm) : l’image est réelle, renversée et plus petite.',
      ],
      conclusion: 'L’image est **réelle, renversée, haute de 2 cm, à 15 cm** de la lentille.',
    },
    {
      titre: 'Reconnaître un défaut de l’œil',
      enonce: 'Bineta lit son livre sans difficulté mais ne reconnaît ses camarades que lorsqu’ils sont tout près. Son grand frère lit l’heure à l’horloge de la mosquée mais éloigne son téléphone pour lire un message. Quels défauts ont-ils et quels verres leur faut-il ?',
      etapes: [
        'Bineta voit net de près et flou de loin : l’image des objets éloignés se forme avant la rétine. C’est une myopie.',
        'Son grand frère voit net de loin et flou de près : l’image des objets proches se formerait derrière la rétine. C’est une hypermétropie ; après 45 ans, on penserait à une presbytie.',
        'Une image trop en avant demande une lentille qui écarte les rayons ; une image trop en arrière, une lentille qui les rassemble.',
      ],
      conclusion: 'Bineta a besoin de verres **divergents**, son frère de verres **convergents**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Au toucher, une lentille est plus épaisse au centre qu’au bord. De quel type est-elle ?',
      reponse: { type: 'choix', options: ['convergente', 'divergente', 'on ne peut pas savoir'], correct: 0 },
      corrige: ['Les bords sont minces : la lentille est **convergente**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est l’unité de la vergence ?',
      reponse: { type: 'texte', attendu: ['dioptrie', 'dioptries', 'la dioptrie', 'δ'] },
      corrige: ['La vergence s’exprime en **dioptries** (δ).'],
    },
    {
      niveau: 1,
      enonce: 'Une lentille convergente a une distance focale de 10 cm. Calcule sa vergence, en dioptries.',
      reponse: { type: 'nombre', valeur: 10 },
      corrige: ['10 cm = 0,10 m.', '1 ÷ 0,10 = 10.', 'C = **10 δ**.'],
    },
    {
      niveau: 1,
      enonce: 'Un rayon arrive sur la lentille en passant par le centre optique O. Que fait-il ?',
      reponse: { type: 'choix', options: ['Il passe par F′', 'Il continue tout droit', 'Il ressort parallèle à l’axe', 'Il est arrêté'], correct: 1 },
      corrige: ['Un rayon qui passe par le centre optique **n’est pas dévié**.'],
    },
    {
      niveau: 2,
      enonce: 'Un verre de lunettes a une vergence de 2,5 δ. Quelle est sa distance focale, en centimètres ?',
      reponse: { type: 'nombre', valeur: 40 },
      corrige: ['f′ = 1 ÷ C, soit 1 ÷ 2,5 = 0,4 m.', '0,4 m, c’est **40 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Le verre droit d’Ousmane est divergent, de distance focale 50 cm. Quelle est sa vergence, en dioptries (avec son signe) ?',
      reponse: { type: 'nombre', valeur: -2 },
      corrige: ['50 cm = 0,50 m et 1 ÷ 0,50 = 2.', 'La lentille est divergente : la vergence est négative.', 'C = **−2 δ**.'],
    },
    {
      niveau: 2,
      enonce: 'Un objet de 3 cm donne sur un écran une image de 12 cm. L’objet est à 25 cm de la lentille. À quelle distance de la lentille est l’écran, en centimètres ?',
      reponse: { type: 'nombre', valeur: 100 },
      corrige: ['Le grandissement vaut 12 ÷ 3 = 4.', 'OA′ est donc 4 fois plus grande que OA : 4 × 25 = 100.', 'L’écran est à **100 cm** de la lentille.'],
    },
    {
      niveau: 2,
      enonce: 'On veut utiliser une lentille convergente de distance focale 6 cm comme loupe. À quelle distance peut-on placer le timbre ?',
      reponse: { type: 'choix', options: ['à 4 cm', 'à 6 cm', 'à 9 cm', 'à 12 cm'], correct: 0 },
      corrige: ['Une loupe donne une image virtuelle, droite et agrandie : l’objet doit être **entre le foyer et la lentille**, donc à moins de 6 cm.', 'Seul **4 cm** convient.'],
    },
    {
      niveau: 2,
      enonce: 'Sur l’ordonnance de Khady, on lit : œil droit −1,75 δ ; œil gauche −2 δ. Quel défaut est corrigé ?',
      reponse: { type: 'choix', options: ['la myopie', 'l’hypermétropie', 'la presbytie'], correct: 0 },
      corrige: ['Les vergences sont négatives : les verres sont divergents.', 'Des verres divergents corrigent la **myopie**.'],
    },
    {
      niveau: 3,
      enonce: 'Un objet AB de 2 cm est à 6 cm d’une lentille convergente de distance focale 4 cm. Fais la construction à l’échelle 1. À quelle distance de la lentille se forme l’image, en centimètres ?',
      reponse: { type: 'nombre', valeur: 12 },
      indice: 'Trace le rayon parallèle à l’axe et le rayon qui passe par O : ils se coupent assez loin de la lentille.',
      corrige: ['Le rayon parallèle à l’axe ressort par F′ ; le rayon passant par O va tout droit.', 'Ils se coupent à 12 cm de la lentille, 4 cm sous l’axe.', 'L’image est à **12 cm**, réelle, renversée ; elle mesure 4 cm, car 12 ÷ 6 = 2 et 2 × 2 = 4.'],
    },
    {
      niveau: 3,
      enonce: 'En cours, tu disposes d’une lentille convergente, d’une règle et d’une feuille blanche. Décris une expérience simple pour trouver sa distance focale sans aucun danger pour les yeux.',
      reponse: { type: 'libre' },
      indice: 'Une fenêtre ou un arbre éloigné envoie des rayons presque parallèles.',
      corrige: ['On se place dans la classe, dos au fond, et on dirige la lentille vers une fenêtre éloignée (jamais vers le Soleil).', 'On déplace la feuille derrière la lentille jusqu’à voir l’image nette et renversée de la fenêtre.', 'Comme l’objet est très loin, l’image est au foyer : la distance entre la lentille et la feuille, mesurée à la règle, est la distance focale.'],
    },
    {
      niveau: 3,
      enonce: 'Le grand-père de Fallou a 60 ans. Avec ses lunettes, il lit très bien, mais il les enlève pour regarder passer les pirogues. Explique pourquoi.',
      reponse: { type: 'libre' },
      corrige: ['Il est presbyte : son cristallin accommode peu. Pour lire, un verre convergent remplace l’effort que le cristallin ne fait plus.', 'De loin, son œil n’a pas besoin d’aide : l’image se forme déjà sur la rétine.', 'Avec le verre convergent, la lumière venue de loin convergerait trop tôt, avant la rétine : il verrait flou.'],
    },
  ],
  questions: [
    { question: 'Comment distinguer, sans les toucher, une lentille convergente d’une lentille divergente ?', reponse: 'On regarde un texte tout proche à travers la lentille : s’il paraît plus grand, la lentille est convergente ; s’il paraît plus petit, elle est divergente.' },
    { question: 'Pourquoi reçoit-on l’image d’un objet très éloigné au foyer image ?', reponse: 'Les rayons venus d’un point très éloigné arrivent presque parallèles ; une lentille convergente les rassemble dans le plan du foyer image.' },
    { question: 'Quelle différence y a-t-il entre une image réelle et une image virtuelle ?', reponse: 'L’image réelle se forme là où les rayons se coupent vraiment : un écran la reçoit. L’image virtuelle est à l’intersection de leurs prolongements : on ne la voit qu’à travers la lentille.' },
    { question: 'L’image formée sur la rétine est renversée. Pourquoi ne voit-on pas le monde à l’envers ?', reponse: 'La rétine transforme la lumière en messages nerveux ; c’est le cerveau qui interprète ces messages et nous fait percevoir les objets à l’endroit.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Où est l’image ?',
    objectif: 'Chercher l’image nette pour plusieurs positions de l’objet et décrire comment elle change.',
    consignes: [
      'Ouvre l’atelier « De la loupe aux lunettes » (partie Simulation 3D et TP) en mode guidé, au poste « Foyer ».',
      'Mesure la distance focale de la lentille L₁ avec le faisceau parallèle.',
      'Au poste « Image », place l’objet à 60 cm, 40 cm, puis 30 cm de la lentille ; cherche chaque fois l’image nette et relève sa position et sa taille.',
      'Place l’objet à 12 cm, retire ton regard de l’écran et regarde dans la lentille.',
    ],
    questions: [
      { question: 'Comment évoluent la position et la taille de l’image quand l’objet se rapproche ?', reponse: 'L’image s’éloigne de la lentille et grandit : 30 cm et 3 cm, puis 40 cm et 6 cm, puis 60 cm et 12 cm.' },
      { question: 'Que se passe-t-il quand l’objet est plus près que le foyer ?', reponse: 'L’écran ne reçoit plus d’image ; à travers la lentille, on voit une image droite et agrandie.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : l’image donnée par une lentille convergente',
    duree: '55 min',
    objectifs: ['Mesurer la distance focale d’une lentille convergente.', 'Déterminer expérimentalement la position et la taille d’une image.'],
    prerequis: ['Foyer image et distance focale (cours, parties 2 et 3).', 'Image réelle et grandissement (cours, partie 4).'],
    problematique: 'Comment la position et la taille de l’image changent-elles quand on déplace l’objet devant une lentille convergente ?',
    hypotheses: ['Plus l’objet est proche de la lentille, plus l’image est grande.', 'L’image se forme toujours au même endroit, au foyer.'],
    materiel: {
      virtuel: ['Atelier « De la loupe aux lunettes » : banc gradué, lampe à faisceau parallèle, lettre lumineuse de 6 cm, lentilles L₁, L₂ et L₃, écran filmé.'],
      reel: ['Une lentille convergente (loupe) sur un support', 'Une bougie ou une lettre découpée devant une lampe', 'Une feuille de carton blanc', 'Un mètre ruban et une règle'],
    },
    securite: ['Ne jamais regarder le Soleil ni une lampe puissante à travers la lentille.', 'Tenir la bougie loin du papier et des cheveux ; l’éteindre après chaque mesure.', 'Ranger la lentille à l’abri du soleil : elle peut allumer un feu.'],
    protocole: [
      'Avec le faisceau parallèle (ou une fenêtre éloignée), déplacer l’écran jusqu’à obtenir le point ou l’image la plus petite ; mesurer la distance lentille-écran : c’est f′.',
      'Placer l’objet à une distance OA égale à trois fois f′ ; déplacer l’écran jusqu’à l’image nette ; mesurer OA′ et la hauteur A′B′.',
      'Recommencer pour OA égale à deux fois f′, puis à une fois et demie f′.',
      'Placer l’objet entre le foyer et la lentille ; chercher une image sur l’écran, puis regarder à travers la lentille.',
    ],
    tableau: {
      titre: 'Position et taille de l’image (objet de 6 cm, lentille L₁)',
      colonnes: [{ nom: 'OA (cm)' }, { nom: 'OA′ (cm)' }, { nom: 'A′B′ (cm)' }, { nom: 'A′B′ ÷ AB' }, { nom: 'OA′ ÷ OA' }],
      lignes: [
        ['60', '', '', '', ''],
        ['40', '', '', '', ''],
        ['30', '', '', '', ''],
      ],
      attendu: ['Avec L₁ : f′ = 20 cm ; images à 30 cm, 40 cm et 60 cm, hautes de 3 cm, 6 cm et 12 cm.', 'Les deux dernières colonnes sont égales : 0,5 ; 1 ; 2.'],
    },
    observations: ['Note si l’image est droite ou renversée.', 'Note comment change sa luminosité quand elle grandit.'],
    questions: [
      { question: 'Compare les deux dernières colonnes du tableau. Que remarques-tu ?', reponse: 'Les deux quotients sont égaux : le grandissement vaut A′B′ ÷ AB et aussi OA′ ÷ OA.' },
      { question: 'Pour quelle position l’image a-t-elle la même taille que l’objet ?', reponse: 'Quand l’objet est à deux distances focales de la lentille ; l’image est alors aussi à deux distances focales.' },
      { question: 'Tes hypothèses sont-elles vérifiées ?', reponse: 'La première l’est, tant que l’objet reste au-delà du foyer. La seconde est fausse : l’image se déplace quand l’objet se déplace ; elle n’est au foyer que pour un objet très éloigné.' },
    ],
    conclusion: 'Une lentille convergente donne d’un objet placé au-delà du foyer une image réelle et renversée. Quand l’objet se rapproche du foyer, l’image s’éloigne et grandit. Entre le foyer et la lentille, il n’y a plus d’image sur l’écran : la lentille sert de loupe.',
    criteres: ['Mise au point soignée : l’image est la plus nette possible avant chaque mesure.', 'Distances mesurées depuis la lentille, avec leur unité.', 'Conclusion qui répond à la problématique.'],
    sources: sourcesAtelier('Lentilles minces', 'De la loupe aux lunettes', 'lentilles-minces'),
  },
  quiz: [
    { question: 'Une lentille dont les bords sont plus épais que le centre est…', options: ['convergente', 'divergente', 'une loupe', 'un miroir'], correct: 1, explication: 'Bords épais : lentille divergente.' },
    { question: 'Une lentille de distance focale 25 cm a une vergence de…', options: ['0,04 δ', '25 δ', '4 δ', '2,5 δ'], correct: 2, explication: '25 cm = 0,25 m et 1 ÷ 0,25 = 4.' },
    { question: 'Un rayon parallèle à l’axe d’une lentille convergente ressort…', options: ['en passant par F′', 'en passant par F', 'tout droit', 'en passant par O'], correct: 0, explication: 'C’est la définition du foyer image F′.' },
    { question: 'L’objet est entre le foyer et une lentille convergente. L’image est…', options: ['réelle et renversée', 'virtuelle, droite et plus grande', 'virtuelle et plus petite', 'de même taille'], correct: 1, explication: 'C’est le principe de la loupe.' },
    { question: 'Un œil myope se corrige avec…', options: ['un verre convergent', 'un verre divergent', 'une vitre plane', 'un verre teinté'], correct: 1, explication: 'L’image se forme avant la rétine : le verre divergent la recule.' },
  ],
  references: references('Lentilles minces'),
};

export default P1;
