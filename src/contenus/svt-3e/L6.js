// SVT 3e, L6 : Le rôle du rein dans l'excrétion urinaire et la régulation du milieu intérieur. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(6, 'Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur', 'Le rein, station d’épuration', {
  objectifs: [
    'Nommer les organes de l’appareil urinaire et le trajet de l’urine.',
    'Comparer la composition du plasma et celle de l’urine chez une personne en bonne santé.',
    'Expliquer les deux étapes de la formation de l’urine : filtration et réabsorption.',
    'Montrer que les reins gardent constante la composition du milieu intérieur.',
    'Reconnaître les signes d’un diabète ou d’un rein malade sur une analyse.',
  ],
  prerequis: ['Composition du sang : cellules et plasma (4e).', 'La circulation du sang (4e).', 'Lire un tableau de valeurs en g/L.'],
  cours: [
    section('1. Un sang toujours propre', `Nos cellules travaillent jour et nuit. Elles prennent dans le sang du glucose et du dioxygène, et y rejettent des **déchets**. Le gaz carbonique part par les poumons. Mais il y a un autre déchet important : l’**urée**, qui vient de la dégradation des **protéines**.

L’urée est fabriquée par le **foie**, puis versée dans le sang. Un adulte en produit environ **30 g par jour**. Pourtant, le plasma n’en contient que **0,3 g par litre**, et cette valeur ne change presque pas.

Il existe donc un organe qui retire l’urée du sang en continu. Où va-t-elle ? On la retrouve dans l’**urine**.

**Rejeter les déchets du corps**, c’est l’**excrétion**. L’excrétion urinaire est le travail des **reins**.`),
    section('2. L’appareil urinaire', `Nous avons **deux reins**, placés à l’arrière du ventre, de chaque côté de la colonne vertébrale. Chacun a la forme d’un haricot, mesure environ 12 cm chez l’adulte et pèse 150 g.

| Organe | Rôle |
|---|---|
| **Reins** | ils **fabriquent** l’urine à partir du sang |
| **Uretères** | ils conduisent l’urine de chaque rein à la vessie |
| **Vessie** | elle **garde** l’urine, de 300 à 500 mL |
| **Urètre** | il conduit l’urine vers l’extérieur |

**Trajet de l’urine** : reins → uretères → vessie → urètre.

**Comment le sait-on ?** On injecte dans le sang un produit que des images rendent visible. Il passe par l’**artère rénale**, entre dans les reins, puis descend jusqu’à la vessie. Si un petit caillou, un **calcul**, bouche un uretère, la vessie ne reçoit plus que l’urine de l’autre rein, et l’urine s’accumule **au-dessus** du calcul. C’est donc bien le rein, et non la vessie, qui fabrique l’urine.`),
    section('3. À l’intérieur du rein', `Coupons un rein dans la longueur. On voit, de l’extérieur vers l’intérieur :

- le **cortex**, brun-rouge et granuleux ;
- la partie interne, faite de **pyramides** rouge foncé et rayées ;
- le **bassinet**, un entonnoir clair qui recueille l’urine et l’envoie dans l’uretère.

Une grosse artère et une grosse veine entrent et sortent du même côté que l’uretère. Les reins reçoivent **1,2 L de sang par minute**, un cinquième de ce que pompe le cœur au repos.

**Au microscope**, chaque rein contient environ **un million** de petits tubes : les **néphrons**, ou tubes urinifères. Un néphron comprend :

1. une **capsule**, qui entoure une pelote de vaisseaux très fins, le **glomérule** ;
2. un long **tube** entouré de vaisseaux ;
3. un **canal collecteur**, commun à plusieurs néphrons, qui mène au bassinet.`),
    section('4. Comparer le plasma et l’urine', `Voici les valeurs moyennes chez une personne en bonne santé, en grammes par litre.

| Substance | Plasma | Urine | Ce que fait le rein |
|---|---|---|---|
| Protéines | 75 | **0** | il les garde dans le sang |
| Glucose | 1 | **0** | il le garde dans le sang |
| Sels minéraux (sodium, chlore) | 7 | **10** | il rejette ce qui est en trop |
| Urée | 0,3 | **20** | il l’élimine et la concentre |

**J’interprète**
- Les substances de l’urine viennent **toutes du plasma** : le rein ne fabrique pas l’urée.
- L’urée est environ 67 fois plus concentrée dans l’urine que dans le plasma : le rein **élimine** ce déchet.
- Le glucose et les protéines sont utiles : ils **restent** dans le sang.

**Hypothèse** : le rein agit comme un **filtre qui choisit**. Mais comment peut-il garder le glucose, qui est une petite molécule comme l’urée ?`),
    section('5. La formation de l’urine', `Elle se fait en deux grandes étapes, dans chaque néphron.

**1. La filtration, dans la capsule**

Le sang arrive sous pression dans le glomérule. L’eau et les **petites molécules** traversent la paroi : sels, glucose, urée. Les **cellules** du sang et les **protéines** sont trop grosses : elles restent dans le vaisseau.

Le liquide obtenu s’appelle l’**urine primitive**. C’est du plasma **sans protéines**. Les deux reins en forment **180 L par jour** !

**2. La réabsorption, dans le tube**

Le long du tube, les substances **utiles** retournent dans le sang :
- **tout le glucose**, dès le premier tube ;
- plus de **99 % de l’eau** ;
- presque tous les **sels**, selon les besoins du corps.

L’urée est peu réabsorbée. Dans de moins en moins d’eau, elle devient de plus en plus concentrée.

> **urine primitive − ce qui est réabsorbé = urine définitive**

180 − 178,5 = 1,5 : il reste environ **1,5 L d’urine par jour**. Le tube y ajoute quelques déchets, comme l’ammoniac : c’est la **sécrétion**.`),
    section('6. Un milieu intérieur constant', `Le sang, la lymphe et le liquide qui baigne nos cellules forment le **milieu intérieur**. Nos cellules ne vivent bien que si sa composition **change très peu**.

Les reins règlent :
- la quantité de **déchets** : l’urée est éliminée à mesure qu’elle est produite ;
- la quantité d’**eau** ;
- la quantité de **sels**.

**Exemple de l’eau.** Une personne boit 1,5 L et ses aliments apportent 1,3 L. Elle perd 0,9 L par le souffle et les selles, et 0,4 L par la sueur. Les reins rejettent le reste :

> 1,5 + 1,3 − 0,9 − 0,4 = 1,5

Ils rejettent 1,5 L d’urine. **Entrées = sorties** : l’eau du corps ne change pas.

| Situation | Urine |
|---|---|
| On boit beaucoup | abondante et **claire** |
| Il fait très chaud, on transpire | peu abondante et **foncée** |

Garder constante la composition du milieu intérieur, c’est la **régulation**.

**Attention** : les reins ne peuvent pas rejeter moins de 0,7 L par jour, car il faut de l’eau pour dissoudre l’urée. Quand il fait chaud, il faut donc **boire souvent**, même sans soif.`),
    section('7. Quand les reins sont malades', `**Le diabète.** Le glucose du plasma dépasse 1,8 g/L. Il y a trop de glucose dans l’urine primitive : les tubes ne peuvent pas tout reprendre. Il en reste dans l’urine, qui devient aussi plus abondante. Ici, le rein est normal : c’est le sang qui est **trop riche en glucose**.

**Un filtre abîmé.** On trouve des **protéines** dans l’urine, qui mousse. Le plasma en contient moins.

**L’insuffisance rénale.** Les reins n’épurent plus assez : l’**urée** s’accumule dans le sang.

| Signe | Interprétation |
|---|---|
| Glucose dans l’urine et trop de glucose dans le plasma | diabète |
| Protéines dans l’urine | filtre du rein abîmé |
| Urée élevée dans le plasma | insuffisance rénale |

**Soigner.** Un **rein artificiel** nettoie le sang pendant quatre heures, trois fois par semaine : c’est la **dialyse**. Une **greffe** de rein peut aussi remplacer l’organe malade. Un seul rein sain suffit pour vivre.

**Protéger ses reins** : boire assez d’eau, manger moins salé, faire surveiller sa tension et sa glycémie, ne pas prendre de médicaments ou de plantes sans avis médical.`),
    section('8. Méthode et erreurs fréquentes', `**Lire un tableau plasma-urine**
1. Prends les substances **une par une**.
2. Compare avec les valeurs d’une personne en bonne santé.
3. Cherche ce qui **ne devrait pas** être dans l’urine : glucose, protéines.
4. Vérifie le **plasma** avant de conclure : trop de glucose, trop d’urée ?
5. Rédige : « On observe… or… donc… »

**À ne pas confondre**
- **Urée** et **urine** : l’urée est une substance dissoute dans l’urine.
- **Uretère** (rein → vessie) et **urètre** (vessie → extérieur).
- **Urine primitive** (180 L par jour) et **urine définitive** (1,5 L par jour).
- La vessie **stocke** l’urine, elle ne la fabrique pas.
- L’eau que l’on boit ne va pas tout droit à la vessie : elle passe d’abord dans le **sang**.`),
  ],
  essentiel: [
    retenir('definition', 'Excrétion urinaire', 'Élimination, par l’urine, des déchets et des substances en trop dans le sang.'),
    retenir('propriete', 'Trajet de l’urine', 'Reins, uretères, vessie, urètre. Les reins la fabriquent, la vessie la garde.'),
    retenir('propriete', 'Filtration', 'Dans la capsule, l’eau et les petites molécules du plasma passent dans le tube. Les cellules et les protéines restent dans le sang.'),
    retenir('propriete', 'Réabsorption', 'Le tube renvoie dans le sang tout le glucose, presque toute l’eau et presque tous les sels.'),
    retenir('propriete', 'Régulation', 'En réglant la quantité d’eau, de sels et de déchets, les reins gardent constant le milieu intérieur.'),
  ],
  visualisations: [
    labo('seuil-glucose', 'Quand le glucose passe dans l’urine', 'Augmente peu à peu le glucose du plasma. À partir de quelle valeur en retrouve-t-on dans l’urine ?'),
    labo('boire-suer', 'Boire, transpirer, uriner', 'Règle la boisson et la sueur d’une journée. Observe le volume et la couleur de l’urine.'),
    ordre('Du sang à la vessie', 'Range les étapes, en suivant une molécule d’urée.', ['Artère rénale', 'Capsule du néphron', 'Tube du néphron', 'Canal collecteur', 'Bassinet', 'Uretère', 'Vessie']),
    tri('Filtré ou non ? Repris ou non ?', 'Classe chaque élément chez une personne en bonne santé.', [['reste', 'Reste dans le vaisseau'], ['repris', 'Filtré, puis repris'], ['rejete', 'Filtré, puis rejeté']], [
      ['Globule rouge', 'reste', 'Il est bien trop gros pour traverser le filtre.'],
      ['Protéines du plasma', 'reste', 'Leurs molécules sont trop grosses.'],
      ['Glucose', 'repris', 'Tout le glucose retourne dans le sang.'],
      ['178,5 L d’eau sur 180', 'repris', 'Plus de 99 % de l’eau est réabsorbée.'],
      ['Sels en trop', 'rejete', 'Le rein garde seulement les sels utiles.'],
      ['Une grande partie de l’urée', 'rejete', 'C’est un déchet : elle est éliminée.'],
    ]),
  ],
  exemples: [
    exemple('Lire une analyse', 'Chez une personne, on mesure 1 g/L de glucose dans le plasma et 0 dans l’urine, 60 g/L de protéines dans le plasma et 1,5 g/L dans l’urine, 0,3 g/L d’urée dans le plasma et 20 g/L dans l’urine. Que peut-on conclure ?', ['Glucose : plasma normal, absent de l’urine. Rien d’anormal.', 'Urée : 0,3 g/L dans le plasma, c’est normal.', 'Protéines : il y en a dans l’urine, or il ne devrait pas y en avoir. Le plasma en contient moins que 65 g/L.'], 'Le filtre du rein laisse passer des protéines : **il est abîmé**.'),
    exemple('Calculer une quantité filtrée', 'Les reins filtrent 180 L de plasma par jour. Ce plasma contient 1 g/L de glucose. Quelle masse de glucose est filtrée ? Quelle masse est réabsorbée ?', ['Masse filtrée : 180 × 1 = 180.', 'L’urine d’une personne en bonne santé ne contient pas de glucose.', 'Tout le glucose filtré a donc été repris.'], '**180 g** de glucose sont filtrés chaque jour, et les **180 g** retournent dans le sang.'),
    exemple('Faire un bilan d’eau', 'Une maçonne boit 4 L d’eau par jour, ses aliments en apportent 1,3 L. Elle perd 0,9 L par le souffle et les selles, et 3 L par la sueur. Quel volume d’urine produit-elle si l’eau de son corps ne change pas ?', ['Entrées : 4 + 1,3 = 5,3.', 'Pertes sans l’urine : 0,9 + 3 = 3,9.', 'Urine : 5,3 − 3,9 = 1,4.'], 'Elle produit **1,4 L d’urine**. Si elle ne buvait que 1,5 L, elle manquerait d’eau.'),
  ],
  exercices: [
    choix(1, 'L’urine est fabriquée par :', ['la vessie', 'les reins', 'le foie'], 1, 'Les reins la fabriquent à partir du **sang**. La vessie la garde.'),
    choix(1, 'Le trajet de l’urine est :', ['rein, uretère, vessie, urètre', 'vessie, uretère, rein, urètre', 'rein, urètre, vessie, uretère'], 0, 'L’**uretère** va du rein à la vessie, l’**urètre** va de la vessie vers l’extérieur.'),
    choix(1, 'L’urine d’une personne en bonne santé ne contient pas :', ['d’urée', 'de sels', 'de glucose'], 2, 'Tout le glucose est **réabsorbé** dans le tube.'),
    libre(1, 'Définis : néphron, urine primitive, réabsorption.', '**Néphron** : petit tube du rein qui fabrique l’urine. Il y en a environ un million par rein.', '**Urine primitive** : liquide filtré dans la capsule, du plasma sans protéines.', '**Réabsorption** : retour dans le sang des substances utiles filtrées.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) L’urée vient de la dégradation du glucose. b) Les protéines du sang traversent le filtre du rein. c) L’urine se forme à partir du plasma. d) La vessie fabrique l’urine.', 'a) Faux : elle vient de la dégradation des **protéines**.', 'b) Faux : elles sont **trop grosses** et restent dans le sang.', 'c) Vrai : par filtration, puis réabsorption.', 'd) Faux : elle la **garde**. Ce sont les reins qui la fabriquent.'),
    nombre(2, 'Le plasma contient 0,3 g/L d’urée et l’urine 18 g/L. Combien de fois l’urée est-elle plus concentrée dans l’urine ?', 60, null, '18 ÷ 0,3 = **60** fois.'),
    nombre(2, 'Les reins filtrent 180 L par jour et produisent 1,2 L d’urine. Combien de litres sont réabsorbés ?', 178.8, 'L', '180 − 1,2 = **178,8** L.'),
    nombre(2, 'Les reins reçoivent 1,2 L de sang par minute. Combien de litres reçoivent-ils en une heure ?', 72, 'L', 'Une heure compte 60 minutes : 1,2 × 60 = **72** L.'),
    libre(2, 'Un calcul bouche l’uretère droit d’un patient. a) Où l’urine s’accumule-t-elle ? b) La vessie reçoit-elle encore de l’urine ? c) Qu’est-ce que cela prouve sur le rôle de la vessie ?', 'a) **Au-dessus du calcul**, dans l’uretère et le bassinet du rein droit, qui gonfle.', 'b) Oui, celle du **rein gauche** seulement.', 'c) La vessie ne fabrique pas l’urine. Sinon, elle se remplirait autant qu’avant.'),
    libre(3, 'Trois personnes ont fait une analyse (en g/L). Alioune : glucose plasma 1,9, urine 2 ; protéines urine 0. Bineta : glucose plasma 1, urine 0 ; protéines urine 0. Coumba : glucose plasma 1, urine 0 ; protéines urine 1,5. Toutes ont 0,3 d’urée dans le plasma. a) Qui est en bonne santé ? b) De quoi souffrent les deux autres ? Justifie.', 'a) **Bineta** : ni glucose ni protéines dans l’urine, urée normale dans le plasma.', 'b) **Alioune** : trop de glucose dans le plasma, plus de 1,8 g/L, et du glucose dans l’urine. C’est un **diabète**.', '**Coumba** : des protéines passent dans l’urine. Le **filtre de ses reins** est abîmé.'),
    libre(3, 'Après un repas, on mesure la glycémie (en g/L) de deux personnes toutes les heures. Sujet A : 1 ; 1,4 ; 1,1 ; 1. Sujet B : 1,4 ; 2,5 ; 2,2 ; 1,8. a) Décris l’évolution chez A et chez B. b) Lequel est probablement diabétique ? c) À quels moments peut-on trouver du glucose dans son urine ?', 'a) Chez A, la glycémie monte à 1,4 g/L, puis revient à **1 g/L** en trois heures. Chez B, elle part de 1,4, monte à 2,5 et reste **élevée**.', 'b) **B** : sa glycémie est trop haute à jeun et redescend lentement.', 'c) Quand elle dépasse 1,8 g/L : à **une heure** et à **deux heures**. Les tubes ne peuvent plus tout reprendre.'),
    libre(3, 'Pendant une panne de rein, une personne ne produit plus d’urine. Son corps contient 42 L d’eau et fabrique 30 g d’urée par jour. a) De combien augmente la concentration d’urée en un jour ? Arrondis au dixième. b) Au départ, elle est de 0,3 g/L. Que vaut-elle environ après cinq jours ? c) Pourquoi ne peut-on pas attendre deux semaines sans soin ?', 'a) 30 ÷ 42 ≈ 0,7 : elle augmente d’environ **0,7 g/L par jour**.', 'b) 5 × 0,7 = 3,5, puis 0,3 + 3,5 = 3,8 : environ **3,8 g/L**, soit plus de dix fois la normale.', 'c) Les déchets, l’eau et les sels s’accumulent. Le milieu intérieur change trop et les cellules ne peuvent plus vivre. Il faut une **dialyse** rapidement.'),
  ],
  questions: [
    qr('Pourquoi l’urine est-elle jaune ?', 'Sa couleur vient d’un pigment produit quand les vieux globules rouges sont détruits. Plus l’urine est concentrée, plus elle est foncée.'),
    qr('Peut-on vivre avec un seul rein ?', 'Oui. Un rein sain augmente son travail et suffit. C’est pourquoi une personne peut donner un rein à un proche.'),
    qr('Pourquoi mange-t-on moins salé quand les reins sont malades ?', 'Le rein élimine mal les sels en trop. Ils retiennent de l’eau dans le corps, et la tension du sang augmente.'),
    qr('Tous les animaux font-ils la même urine ?', 'Non. Les gerbilles du désert ont des anses très longues : leur urine est très concentrée et elles perdent très peu d’eau.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Le rein, station d’épuration',
    objectif: 'Suivre l’urine, du sang à la vessie, et montrer comment les reins gardent constant le milieu intérieur.',
    consignes: ['Poste 1 : injecte un traceur, suis-le dans l’appareil urinaire, puis bouche un uretère.', 'Poste 2 : voyage dans un néphron et prélève à trois endroits ; compare avec une personne diabétique.', 'Poste 3 : analyse le plasma et l’urine de cinq patients et propose une conclusion.', 'Poste 4 : règle la boisson et la sueur, puis observe ce qui se passe quand les reins s’arrêtent.'],
    questions: [qr('Quelle observation montre que la vessie ne fabrique pas l’urine ?', 'Quand un uretère est bouché, la vessie ne reçoit que l’urine de l’autre rein.'), qr('Où le glucose quitte-t-il le tube du néphron ?', 'Dans le premier tube : à la fin de cette partie, il n’y en a plus chez une personne en bonne santé.')],
  },
  fiche: {
    titre: 'TP : observer un rein de mouton et modéliser la filtration',
    objectifs: ['Reconnaître les parties d’un rein sur une coupe.', 'Modéliser la filtration.', 'Critiquer un modèle.'],
    prerequis: ['Savoir utiliser des instruments de dissection avec prudence.', 'Savoir réaliser une filtration.'],
    problematique: 'Comment un organe peut-il retirer les déchets du sang sans perdre les cellules et les protéines ?',
    hypotheses: ['Le rein contient un filtre qui trie selon la taille.', 'Le rein détruit les déchets.', 'Le rein garde les déchets dans ses pyramides.'],
    materiel: { virtuel: ['Atelier 3D « Le rein, station d’épuration » : torse transparent, néphron, analyses, bilan de l’eau.'], reel: ['Un rein de mouton frais, acheté chez le boucher', 'Un plateau, un couteau tenu par le professeur, une pince et une seringue sans aiguille', 'Des gants et un sac poubelle', 'Un entonnoir et un filtre à café', 'De l’eau, du sable fin, du sel et du sucre', 'Deux verres transparents'] },
    securite: ['Le professeur coupe le rein.', 'Porter des gants, puis se laver les mains et nettoyer les tables avec de l’eau de Javel diluée.', 'Ne rien goûter.', 'Jeter le rein dans un sac fermé.'],
    protocole: ['Observer le rein entier : forme, couleur, creux d’où sortent les vaisseaux et l’uretère.', 'Repérer l’uretère et y injecter un peu d’eau colorée avec une seringue sans aiguille : elle arrive dans le bassinet.', 'Le professeur coupe le rein dans la longueur : dessiner la coupe et la légender.', 'Préparer le « faux sang » : un verre d’eau, une cuillerée de sel, une de sucre, une de sable.', 'Verser le mélange dans le filtre à café et recueillir le liquide.', 'Comparer le liquide recueilli et ce qui reste dans le filtre.', 'Laisser s’évaporer un peu de liquide filtré dans une soucoupe au soleil.'],
    tableau: tableau('Le modèle et le vrai rein', ['Élément du modèle', 'Représente', 'Traverse le filtre ?'], ['sable', 'eau', 'sel et sucre', 'filtre à café'], ['Sable : les cellules du sang et les protéines ; il ne traverse pas.', 'Eau : l’eau du plasma ; elle traverse.', 'Sel et sucre : les petites molécules dissoutes ; elles traversent.', 'Filtre à café : la paroi du glomérule.']),
    observations: ['Compare l’aspect du cortex et des pyramides.', 'Après évaporation, un dépôt blanc apparaît dans la soucoupe : le sel et le sucre avaient bien traversé.'],
    questions: [qr('Quelle étape de la formation de l’urine ce modèle montre-t-il ?', 'La filtration seulement.'), qr('Qu’est-ce qui manque au modèle ?', 'La réabsorption : dans le vrai rein, le glucose et presque toute l’eau retournent dans le sang.')],
    conclusion: 'Le rein trie d’abord selon la taille : les petites molécules passent, les cellules et les protéines restent. Ensuite, et le modèle ne le montre pas, le tube reprend ce qui est utile.',
    criteres: ['La coupe est légendée : cortex, pyramides, bassinet, uretère.', 'Le tableau associe chaque élément du modèle au vrai rein.', 'Une limite du modèle est donnée.'],
  },
  quiz: [
    quiz('Dans la capsule, le filtre laisse passer :', ['les globules rouges', 'l’eau, le glucose et l’urée', 'les protéines'], 1, 'Seules les petites molécules traversent.'),
    quiz('Les deux reins filtrent chaque jour environ :', ['1,5 L', '18 L', '180 L'], 2, 'Plus de 99 % retourne dans le sang.'),
    quiz('Du glucose dans l’urine et 2,5 g/L dans le plasma indiquent :', ['un diabète', 'un calcul', 'un filtre abîmé'], 0, 'Les tubes ne peuvent pas reprendre tout ce glucose.'),
    quiz('Il fait chaud et tu bois peu. Ton urine est :', ['claire et abondante', 'foncée et peu abondante', 'absente'], 1, 'Les reins gardent l’eau du corps.'),
    quiz('Garder constante la composition du sang, c’est :', ['la réabsorption', 'la régulation du milieu intérieur', 'la digestion'], 1, 'Les reins y participent en continu.'),
  ],
});
