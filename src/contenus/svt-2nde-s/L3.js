// SVT Seconde S, L3 : les sols. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L3', {
  source: programme('Seconde S', 'leçon 3'),
  objectifs: T`
Expliquer la formation d’un sol à partir de la roche mère.
Décrire un profil de sol et ses horizons.
Mesurer et interpréter les propriétés d’un sol : texture, porosité, rétention d’eau, pH.
Reconnaître les principaux types de sols du Sénégal.
Expliquer les causes de la dégradation des sols et proposer des mesures de conservation.`,
  prerequis: T`
Rôle des décomposeurs (leçon L2).
Notion de pH (chimie, chapitre C9).
Pourcentages et masse volumique.`,
  cours: T`
## 1. Qu’est-ce qu’un sol ?
**Définition.** Le **sol** est la couche superficielle, meuble et vivante de l’écorce terrestre. Il résulte de l’altération de la **roche mère** et de l’incorporation de **matière organique**.

Il se forme très lentement : quelques centimètres en un siècle ou plus sous climat favorable. À l’échelle d’une vie humaine, c’est une ressource **presque non renouvelable**.

**Rôles du sol** : support et réserve d’eau et de sels minéraux pour les plantes, habitat d’une faune immense, filtre pour l’eau des nappes, réserve de carbone, matériau de construction (banco).

## 2. La formation du sol
Elle suit trois étapes, qui se déroulent ensemble :

1. **Altération de la roche mère.**
   - *Désagrégation physique* : les écarts de température font éclater la roche ; l’eau, le vent et les racines la fragmentent.
   - *Altération chimique* : l’eau chargée de $\text{CO}_2$ transforme les minéraux. Les feldspaths deviennent de l’**argile**.
2. **Incorporation de matière organique.** Les débris végétaux et animaux sont fragmentés par la faune du sol, puis transformés par les microbes. Une partie se **minéralise** (sels minéraux, $\text{CO}_2$, eau) ; une autre donne l’**humus**, matière sombre et stable.
3. **Différenciation en horizons.** L’eau de pluie entraîne vers le bas des argiles et des sels : c’est le **lessivage**. Ils s’accumulent plus bas. En saison sèche, l’évaporation peut les faire remonter.

**Facteurs de la formation** : le climat, la roche mère, le relief, les êtres vivants et le **temps**.

## 3. Le profil d’un sol
Une tranchée verticale montre des couches horizontales, les **horizons**. L’ensemble est le **profil** du sol.

[[profil]]

- **O** : litière, débris végétaux peu décomposés.
- **A** : horizon humifère, sombre, riche en racines et en êtres vivants.
- **E** : horizon lessivé, clair, appauvri (il peut manquer).
- **B** : horizon d’accumulation d’argile, de fer ou de calcaire.
- **C** : roche mère altérée.
- **R** : roche mère intacte.

## 4. Les constituants et les propriétés
Un sol contient des solides (**minéraux** et **matière organique**), une phase liquide (la **solution du sol**) et une phase gazeuse (l’**air du sol**).

### Texture
C’est la proportion des particules minérales, classées selon leur taille :

| Particule | Diamètre |
|---|---|
| Sables | de 0,05 à 2 mm |
| Limons | de 0,002 à 0,05 mm |
| Argiles | moins de 0,002 mm |

- **Sol sableux** : léger, facile à travailler, perméable, mais il retient mal l’eau et les sels.
- **Sol argileux** : il retient bien l’eau et les sels, mais il est lourd, colle quand il est mouillé et se fendille quand il sèche.
- **Sol limoneux** : fertile, mais il forme une croûte sous la pluie.
- **Sol équilibré** (terre franche) : environ 20 % d’argile, 40 % de limon et 40 % de sable.

Au toucher, l’argile humide se modèle en boudin puis en anneau ; le sable gratte et ne se modèle pas.

### Structure et complexe argilo-humique
La **structure** est la façon dont les particules s’assemblent. L’argile et l’humus, chargés négativement, s’associent grâce aux ions calcium : c’est le **complexe argilo-humique**. Il cimente les grains en **grumeaux** et **retient les cations nutritifs** ($\text{K}^+$, $\text{Ca}^{2+}$, $\text{NH}_4^+$). Une structure grumeleuse laisse circuler l’air, l’eau et les racines.

[[complexe]]

### Porosité et rétention d’eau
La **porosité** est la part du volume du sol occupée par les vides :

$$\text{porosité} = \frac{\text{volume des vides}}{\text{volume total}} \times 100$$

La **capacité de rétention** est la quantité d’eau que le sol garde après l’écoulement de l’excès :

$$\text{capacité de rétention} = \frac{\text{masse d’eau retenue}}{\text{masse de sol sec}} \times 100$$

[[retention]]

**Expérience.** On verse 100 mL d’eau sur 100 g de sol sec placé dans un entonnoir, et on mesure le volume recueilli dessous : le reste est retenu.

L’eau trop fortement liée à l’argile n’est pas utilisable par les racines. La plante se fane au **point de flétrissement**. L’**eau utile** est la différence entre la capacité de rétention et l’eau au point de flétrissement.

### pH
La plupart des cultures préfèrent un pH compris entre 6 et 7. Un sol trop acide libère de l’aluminium toxique ; un sol trop basique bloque le fer.

## 5. Les êtres vivants du sol
Un gramme de sol fertile contient des centaines de millions de bactéries. Les **vers de terre** et les **termites** creusent des galeries, mélangent et aèrent le sol. Les champignons et les bactéries décomposent la litière. Un sol sans vie n’est plus fertile.

## 6. Les principaux sols du Sénégal
| Sol | Localisation | Caractères | Usages |
|---|---|---|---|
| Ferrugineux tropical sableux, ou **dior** | bassin arachidier | moins de 5 % d’argile, pauvre en humus | arachide, mil |
| **Deck** | bas-fonds et dépressions du bassin arachidier | plus argileux, retient mieux l’eau | sorgho, maraîchage |
| Ferrallitique | Basse Casamance | rouge, profond, lessivé, acide | arbres fruitiers, forêt |
| Hydromorphe, **hollaldé** | vallée du fleuve Sénégal | argileux, gorgé d’eau après la crue | riz, sorgho de décrue |
| Halomorphe, **tanne** | Saloum, Casamance, delta | salé, souvent acide | presque nu, sel |
| Brun subaride | Ferlo | peu épais, pauvre en humus | pâturage |
| Sol de **niaye** | littoral nord | sableux et riche en humus dans les creux | maraîchage |

## 7. La dégradation des sols
- **Érosion hydrique** : la pluie frappe le sol nu, l’eau ruisselle et emporte la terre, en nappe, puis en rigoles et en **ravines**.
- **Érosion éolienne** : en saison sèche, le vent emporte les particules fines des sols dénudés du nord et du centre.
- **Salinisation** : intrusion de la mer, sécheresse et irrigation sans drainage. L’eau s’évapore, le sel reste. Elle touche environ un million d’hectares au Sénégal selon plusieurs estimations.
- **Acidification** et **épuisement** : cultures répétées sans apport de matière organique.
- **Compactage** par le piétinement et les engins ; **pollution** par les pesticides et les déchets.

Causes humaines principales : déboisement, surpâturage, feux de brousse, monoculture, abandon de la jachère.

## 8. Conserver et restaurer
[[conservation]]

| Problème | Mesures |
|---|---|
| Érosion hydrique | cultures en courbes de niveau, cordons pierreux, bandes enherbées, terrasses |
| Érosion éolienne | brise-vent (filao, eucalyptus), fixation des dunes, chaumes laissés au champ |
| Épuisement | fumier, compost, rotation mil et arachide, jachère, association avec le kadd (*Faidherbia albida*) |
| Salinisation | digues anti-sel, drainage, apport de gypse ou de coquilles d’arachide, plantes tolérantes |
| Acidification | chaux, phosphate, coquilles d’huîtres broyées |

Le **kadd** perd ses feuilles en saison des pluies : il ne fait pas d’ombre aux cultures et les enrichit en azote. C’est un arbre précieux du système agricole sérère.

## 9. Erreurs fréquentes
- Confondre **texture** (taille des particules) et **structure** (leur assemblage).
- Croire qu’un sol argileux est toujours meilleur : sans humus ni calcium, il devient compact.
- Appeler « terre » la roche mère altérée.
- Penser qu’il suffit d’ajouter de l’engrais minéral pour restaurer un sol : sans matière organique, les sels sont lessivés.`,
  figures: {
    profil: { titre: 'Profil d’un sol évolué et ses horizons.', vue: [0, 15, 0, 13], l: 430, objets: [['rect', 1, 0, 6, 1.8, { f: 'g', c: 'n' }], ['rect', 1, 1.8, 6, 2.2, { f: '#E7D3B1', c: 'n' }], ['rect', 1, 4, 6, 2.8, { f: '#D9A273', c: 'n' }], ['rect', 1, 6.8, 6, 1.4, { f: '#F2E3CC', c: 'n' }], ['rect', 1, 8.2, 6, 2.3, { f: '#8C6A4F', c: 'n' }], ['rect', 1, 10.5, 6, 0.6, { f: '#6D7F45', c: 'n' }], ...[1.8, 2.4, 3.2, 4.1, 4.9, 5.8, 6.4].flatMap((x) => [['seg', x, 11.1, x - 0.15, 12.2, { c: 'v' }], ['seg', x, 11.1, x + 0.2, 12.3, { c: 'v' }], ['seg', x, 10.5, x + 0.1, 8.9, { c: '#F2E3CC', e: 1.2 }]]), ...[[1.8, 2.6], [3.2, 3], [4.6, 2.4], [5.9, 3.1], [2.6, 3.5], [5.2, 3.5]].map(([x, y]) => ['ell', x, y, 0.38, 0.24, { f: 'g', c: 'g' }]), ...[['O', 'litière', 10.8], ['A', 'horizon humifère', 9.3], ['E', 'horizon lessivé', 7.5], ['B', 'horizon d’accumulation', 5.4], ['C', 'roche mère altérée', 2.9], ['R', 'roche mère', 0.9]].flatMap(([a, b, y]) => [['txt', 7.6, y, a, { s: 14, c: 'b' }], ['txt', 8.3, y, b, { s: 12, a: 'start' }]])] },
    complexe: { titre: 'Le complexe argilo-humique, chargé négativement, retient les cations et les échange avec la racine.', vue: [0, 18, 0, 8.4], l: 480, objets: [['ell', 6, 4.2, 3.6, 1.9, { f: 'o', c: 'o' }], ['txt', 6, 4.7, 'argile + humus', { s: 13 }], ...[[3.4, 5], [3.4, 3.3], [4.8, 5.6], [7, 5.6], [4.8, 2.7], [7, 2.7], [8.8, 5], [8.8, 3.4]].map(([x, y]) => ['txt', x, y, '−', { s: 15, c: 'r' }]), ['txt', 1.6, 5.2, 'K^+', { c: 'b', s: 13 }], ['txt', 1.7, 3, 'Ca^{2+}', { c: 'b', s: 13 }], ['txt', 4.8, 7, 'NH_4^+', { c: 'b', s: 13 }], ['txt', 7.6, 7, 'Mg^{2+}', { c: 'b', s: 13 }], ['txt', 6, 1.4, 'H^+', { c: 'b', s: 13 }], ['txt', 10.8, 5.6, 'K^+', { c: 'b', s: 13 }], ['rect', 14, 0.4, 2.6, 7.6, { f: 'j', c: 'o', nom: 'racine', s: 12 }], ['vec', 11.6, 5.6, 13.8, 5.6, '', { c: 'v' }], ['vec', 13.8, 3, 10, 3, 'H^+', { c: 'r', s: 13 }]] },
    retention: { titre: 'Capacité de rétention de trois sols (valeurs moyennes, en % de la masse sèche).', vue: [0, 10, 0, 50], l: 400, h: 230, axes: { x: ' ', y: 'eau retenue (%)', py: 10 }, objets: [['rect', 1, 0, 2, 12, { f: 'j', c: 'o' }], ['rect', 4, 0, 2, 25, { f: 'o', c: 'o' }], ['rect', 7, 0, 2, 40, { f: '#D9A273', c: 'o' }], ['txt', 2, 15, '12', { s: 12 }], ['txt', 5, 28, '25', { s: 12 }], ['txt', 8, 43, '40', { s: 12 }], ['txt', 2, 6, 'sableux', { s: 12 }], ['txt', 5, 6, 'limoneux', { s: 12 }], ['txt', 8, 6, 'argileux', { s: 12 }]] },
    conservation: { titre: 'Les cordons pierreux suivent les courbes de niveau et ralentissent l’eau ; le brise-vent freine le vent.', vue: [0, 20, 0, 9], l: 500, objets: [['poly', [[0.4, 6.6], [14, 2], [19.6, 2], [19.6, 0.2], [0.4, 0.2]], { f: 'o', c: 'o' }], ...[[4, 5.4], [7.6, 4.2], [11.2, 3]].flatMap(([x, y]) => [['ell', x, y + 0.25, 0.42, 0.3, { f: 'g' }], ['ell', x + 0.55, y + 0.1, 0.36, 0.28, { f: 'g' }], ['ell', x + 0.25, y + 0.6, 0.34, 0.25, { f: 'g' }], ['vec', x - 2.6, y + 1.6, x - 0.7, y + 0.95, '', { c: 'b' }], ...[-0.9, -1.3, -1.7].flatMap((d) => [['seg', x + d, y - d * 0.33, x + d, y - d * 0.33 + 0.7, { c: 'v' }]])]), ...[16, 17, 18].flatMap((x) => [['seg', x, 2, x, 4, { c: 'o', e: 3 }], ['poly', [[x - 0.55, 3.4], [x + 0.55, 3.4], [x, 7.2]], { f: 'v', c: 'v' }]]), ['vec', 19.6, 7.8, 18.4, 7.8, '', { c: 'g' }], ['txt', 17, 8.4, 'brise-vent', { s: 12 }], ['txt', 8.6, 7.4, 'ruissellement freiné', { s: 12, c: 'b' }], ['txt', 7.4, 1.6, 'cordons pierreux', { s: 12 }]] },
  },
  essentiel: [
    ['d', 'Sol', 'Couche superficielle, meuble et vivante, issue de l’altération de la roche mère et de la matière organique.'],
    ['v', 'Horizons', 'O litière, A humifère, E lessivé, B accumulation, C roche altérée, R roche mère.'],
    ['p', 'Texture et structure', 'Texture : proportion de sables, limons et argiles. Structure : assemblage des particules, en grumeaux dans un bon sol.'],
    ['p', 'Complexe argilo-humique', 'Association de l’argile et de l’humus ; il retient l’eau et les cations nutritifs.'],
    ['r', 'Conservation', 'Couvrir le sol, ralentir l’eau et le vent, rendre de la matière organique, drainer les sols irrigués.'],
  ],
  exemples: [
    X('Déterminer une texture', T`On tamise et on sépare 200 g de terre sèche : 156 g de sable, 30 g de limon et 14 g d’argile. Donner la texture en pourcentages et prévoir le comportement du sol.`,
      T`Sable : $\dfrac{156}{200} \times 100 = 78\ \%$. ¶ Limon : $\dfrac{30}{200} \times 100 = 15\ \%$. ¶ Argile : $\dfrac{14}{200} \times 100 = 7\ \%$.`,
      'Sol sableux : facile à travailler et bien aéré, mais il retient peu l’eau et les sels. Il lui faut de la matière organique.'),
    X('Mesurer la capacité de rétention', T`On verse 100 mL d’eau sur 80 g de sol sec. On recueille 72 mL. Calculer la capacité de rétention (1 mL d’eau pèse 1 g).`,
      T`Eau retenue : $100 - 72 = 28$ mL, soit 28 g. ¶ $\dfrac{28}{80} \times 100 = 35\ \%$.`,
      'Ce sol retient 35 % de sa masse en eau : il est plutôt argileux.'),
    X('Estimer une perte de terre', T`Une parcelle nue d’un hectare perd en moyenne 2 mm d’épaisseur de sol par an. La masse volumique du sol est de 1 400 kg/m³. Calculer la masse perdue. En combien d’années l’horizon A, épais de 20 cm, disparaît-il ?`,
      T`Volume : $10000 \times 0{,}002 = 20$ m³. ¶ Masse : $20 \times 1400 = 28000$ kg, soit 28 t. ¶ Durée : $\dfrac{200}{2} = 100$ ans.`,
      'La parcelle perd 28 tonnes par an et l’horizon fertile disparaît en un siècle, alors qu’il a fallu des millénaires pour le former.'),
  ],
  exercices: [
    C(1, 'L’horizon sombre, riche en humus, est l’horizon :', T`A ¶ B ¶ C ¶ R`, 0, 'C’est l’horizon humifère, juste sous la litière.'),
    C(1, 'Les particules de moins de 0,002 mm sont :', T`des sables ¶ des limons ¶ des argiles ¶ des graviers`, 2, 'Ce sont les plus fines.'),
    N(1, 'Un échantillon de 250 cm³ de sol contient 110 cm³ de vides. Calculer sa porosité, en pourcentage.', 44, T`$\dfrac{110}{250} \times 100 = 44\ \%$.`, { unite: '%', calc: () => 44 }),
    C(1, 'Le sol dior du bassin arachidier est surtout :', T`argileux ¶ sableux ¶ salé ¶ gorgé d’eau`, 1, 'Il contient moins de 5 % d’argile.'),
    N(2, 'On verse 200 mL d’eau sur 150 g de sol sec et on recueille 170 mL. Calculer la capacité de rétention, en pourcentage.', 20, T`Eau retenue : 30 g. ¶ $\dfrac{30}{150} \times 100 = 20\ \%$.`, { unite: '%', calc: () => 20 }),
    L(2, T`On verse la même quantité d’eau sur trois colonnes de 100 g de sol.

| Sol | Eau recueillie (mL sur 100) | Durée d’écoulement |
|---|---|---|
| 1 | 88 | 40 s |
| 2 | 73 | 6 min |
| 3 | 58 | 45 min |

1. Calculer la capacité de rétention de chaque sol.
2. Associer chaque colonne à un sol : argileux, limoneux, sableux.
3. Quel sol choisir pour l’arachide ? pour le riz ? Justifier.`,
      T`1 : **12 %** ; 2 : **27 %** ; 3 : **42 %**. ¶ 1 **sableux**, 2 **limoneux**, 3 **argileux**. ¶ L’**arachide** préfère le sol 1, léger : les gousses s’enfoncent et l’arrachage est facile. Le **riz** préfère le sol 3, qui garde l’eau en surface.`),
    L(2, T`On fait passer sur de la terre argileuse une solution d’éosine (rouge, à ions négatifs) et une solution de bleu de méthylène (bleu, à ions positifs). Le liquide recueilli est rouge dans le premier cas, incolore dans le second.

1. Interpréter ces résultats.
2. Quel constituant du sol est responsable ?
3. Pourquoi les ions nitrate sont-ils facilement entraînés par la pluie, et pas les ions potassium ?`,
      T`Les ions **positifs** sont retenus, les ions **négatifs** passent. ¶ Le **complexe argilo-humique**, chargé négativement. ¶ $\text{NO}_3^-$ est négatif : il est repoussé et **lessivé** vers la nappe. $\text{K}^+$ est positif : il est **retenu**.`),
    N(2, 'Un sol d’un hectare a un horizon A de 25 cm d’épaisseur, de masse volumique 1 300 kg/m³, qui contient 1,2 % de matière organique. Quelle masse de matière organique contient-il, en tonnes ?', 39, T`Volume : $10000 \times 0{,}25 = 2500$ m³ ; masse : $2500 \times 1{,}3 = 3250$ t. ¶ $3250 \times 0{,}012 = 39$ t.`, { unite: 't', calc: () => 2500 * 1.3 * 0.012, tol: 1e-9 }),
    L(2, T`Un paysan du Saloum remarque que l’herbe ne pousse plus dans la partie basse de son champ. Une croûte blanche se forme en saison sèche.

1. Quel est le phénomène ? D’où vient la croûte ?
2. Pourquoi est-elle plus visible en saison sèche ?
3. Proposer trois mesures, en expliquant leur action.`,
      T`C’est la **salinisation** : la nappe ou la marée apporte de l’eau salée ; l’eau s’évapore et laisse des **cristaux de sel**. ¶ L’évaporation est forte et la pluie ne vient plus **dissoudre et entraîner** le sel. ¶ Une **digue anti-sel** bloque l’eau de mer et retient l’eau de pluie, qui dessale le sol ; le **paillage** limite l’évaporation ; des **plantes tolérantes** (tamarix, certaines variétés de riz) recolonisent la zone.`),
    N(2, 'On apporte 5 t de fumier par hectare. Le fumier contient 0,6 % d’azote. Quelle masse d’azote apporte-t-on, en kilogrammes par hectare ?', 30, T`$5000 \times 0{,}006 = 30$ kg/ha.`, { unite: 'kg/ha', calc: () => 5000 * 0.006, tol: 1e-9 }),
    L(3, T`**Comparer quatre parcelles.** On mesure la terre emportée par la pluie pendant une saison sur des parcelles de même pente.

| Parcelle | Terre perdue (t/ha) | Ruissellement (% de la pluie) |
|---|---|---|
| Forêt | 0,1 | 1 |
| Jachère herbeuse | 0,8 | 5 |
| Mil avec cordons pierreux | 3,2 | 12 |
| Mil sans aménagement | 13 | 28 |

1. Quel est le facteur qui protège le mieux le sol ? Comment agit-il ?
2. Par combien les cordons pierreux divisent-ils la perte de terre ?
3. La pluie de la saison est de 700 mm. Calculer le volume d’eau qui s’infiltre ou s’évapore, par hectare, dans les deux parcelles de mil. Quelle est la différence ?
4. Rédiger en trois phrases un conseil destiné aux agriculteurs.`,
      T`La **couverture végétale** : les feuilles brisent les gouttes, la litière retient l’eau, les racines fixent la terre. ¶ $\dfrac{13}{3{,}2} \approx$ **4 fois**. ¶ 700 mm correspondent à 7 000 m³ par hectare. Avec cordons : $0{,}88 \times 7000 = 6160$ m³ ; sans : $0{,}72 \times 7000 = 5040$ m³. La différence est de **1 120 m³** d’eau gagnée. ¶ Placer les cordons **en suivant les courbes de niveau**. Laisser les tiges de mil au sol après la récolte. Planter ou garder des arbres comme le kadd.`),
    L(3, T`**L’eau utile.** Pour un sol sableux, la capacité de rétention est de 10 % et le point de flétrissement de 3 % ; pour un sol argileux, 38 % et 20 %. Les racines explorent 50 cm de profondeur. Masse volumique : 1 500 kg/m³ pour le sol sableux, 1 300 kg/m³ pour le sol argileux.

1. Calculer la masse de sol explorée sous 1 m² dans chaque cas.
2. Calculer la masse d’eau utile, en kilogrammes par m².
3. Le mil consomme 5 kg d’eau par m² et par jour. Combien de jours peut-il tenir sans pluie dans chaque sol ?
4. Un apport de compost fait passer la capacité de rétention du sol sableux à 13 %, sans changer le point de flétrissement. Combien de jours gagne-t-on ?`,
      T`Sableux : $0{,}5 \times 1500 =$ **750 kg** ; argileux : $0{,}5 \times 1300 =$ **650 kg**. ¶ Sableux : $750 \times 0{,}07 =$ **52,5 kg/m²** ; argileux : $650 \times 0{,}18 =$ **117 kg/m²**. ¶ $\dfrac{52{,}5}{5} =$ **10,5 jours** et $\dfrac{117}{5} =$ **23,4 jours**. ¶ $750 \times 0{,}10 = 75$ kg, soit 15 jours : on gagne **4,5 jours**, ce qui peut sauver une récolte pendant une pause des pluies.`),
  ],
  questions: [
    V('Pourquoi dit-on que le sol est vivant ?', 'Il abrite une quantité énorme de bactéries, de champignons et de petits animaux, sans lesquels la matière organique ne serait pas recyclée.'),
    V('Pourquoi laisse-t-on parfois un champ en jachère ?', 'La végétation spontanée protège le sol, y ramène de la matière organique et reconstitue ses réserves.'),
    V('Pourquoi l’arrosage peut-il saler un sol, même avec une eau peu salée ?', 'L’eau s’évapore et ses sels restent. Année après année, ils s’accumulent si l’on ne draine pas.'),
    V('Quelle est la différence entre fumier et engrais minéral ?', 'L’engrais apporte vite des sels minéraux. Le fumier en apporte lentement et nourrit aussi la structure et la vie du sol.'),
  ],
  quiz: [
    Q('Le sol provient :', T`uniquement de la roche ¶ de l’altération de la roche mère et de la matière organique ¶ uniquement des plantes ¶ des sédiments marins`, 1, 'Ce sont ses deux origines.'),
    Q('L’humus est :', T`une roche ¶ de la matière organique transformée et stable ¶ un sel minéral ¶ une argile`, 1, 'Il donne au sol sa couleur sombre.'),
    Q('Un sol qui laisse passer l’eau très vite est :', T`argileux ¶ sableux ¶ limoneux ¶ salé`, 1, 'Ses pores sont larges.'),
    Q('Une digue anti-sel sert à :', T`arrêter le vent ¶ bloquer l’eau de mer et retenir la pluie ¶ enrichir le sol en azote ¶ augmenter le pH`, 1, 'La pluie retenue dessale peu à peu le sol.'),
    Q('Le kadd est utile aux cultures parce qu’il :', T`fait beaucoup d’ombre en hivernage ¶ perd ses feuilles en saison des pluies et enrichit le sol ¶ produit du sel ¶ pousse très vite`, 1, 'Il ne gêne pas la lumière et apporte de l’azote.'),
  ],
});
