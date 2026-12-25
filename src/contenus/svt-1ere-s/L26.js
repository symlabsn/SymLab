// SVT Première S, L26 : séismes, volcans et montagnes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L26', {
  source: programme('Première S2', 'thème 9, conséquences de la tectonique des plaques'),
  objectifs: T`
Expliquer l’origine d’un séisme et distinguer magnitude et intensité.
Relier le type d’éruption à la nature du magma et au contexte.
Décrire la formation d’une chaîne de subduction et d’une chaîne de collision.
Proposer des mesures de prévention des risques.`,
  prerequis: T`
Tectonique des plaques (leçon L25).
Ondes sismiques (leçon L24).
Roches magmatiques et métamorphiques (leçons L19 et L21).`,
  cours: T`
## 1. Les séismes
**Origine.** Les plaques bougent, mais les roches bloquées de part et d’autre d’une **faille** se déforment et accumulent de l’énergie. Quand la résistance est dépassée, elles **cassent** ou glissent d’un coup : l’énergie est libérée en chaleur et en **ondes**.

| | Magnitude | Intensité |
|---|---|---|
| Mesure | énergie libérée au foyer | effets en un lieu (dégâts, ressenti) |
| Échelle | magnitude de moment (Richter à l’origine) | de I à XII |
| Valeur | **une seule** par séisme | **varie** selon le lieu |

Augmenter la magnitude de **1** multiplie l’énergie par environ **32** (l’amplitude des ondes par 10) ; de **2**, par 1 000.

**Répartition.** Les séismes sont alignés sur les frontières de plaques. Dans une subduction, leur profondeur augmente vers l’intérieur du continent, jusqu’à 700 km : ils dessinent la plaque plongeante (**plan de Wadati-Benioff**).

[[benioff]]

**Tsunami** : série de vagues provoquée par un déplacement brutal du fond de la mer.

## 2. Les volcans
| | Éruption **effusive** | Éruption **explosive** |
|---|---|---|
| Magma | fluide, basaltique, pauvre en gaz | visqueux, riche en silice et en gaz |
| Produits | **coulées**, fontaines de lave | cendres, bombes, **nuées ardentes**, dômes |
| Forme | cône aplati, fissures | cône élevé, cratère d’explosion |
| Contexte | **dorsales**, points chauds, rifts | zones de **subduction** |
| Danger | biens | **vies humaines** |

**Pourquoi des volcans au-dessus d’une subduction ?** La plaque plongeante se transforme et **libère de l’eau**. Cette eau abaisse la température de fusion de la péridotite située au-dessus : du magma se forme, monte, et s’enrichit en silice (**andésite**).

[[fusion]]

## 3. La formation des montagnes
**a) Chaînes de subduction** (Andes) : relief, volcans, granites, plis et failles inverses au bord du continent.

**b) Chaînes de collision** (Himalaya, Alpes). Quand l’océan est entièrement fermé, les deux continents, trop légers pour plonger profondément, s’affrontent.

[[collision]]

**Indices de terrain** :

- **plis, failles inverses, chevauchements et nappes** : raccourcissement ;
- croûte **épaissie** (jusqu’à 70 km) ;
- roches **métamorphiques** et granites d’anatexie ;
- **ophiolites** : morceaux de l’ancien fond océanique coincés entre les continents (la **suture**).

**c) Destruction.** Dès sa naissance, la montagne s’érode. Allégée, la croûte remonte : c’est l’**isostasie**. Les roches profondes arrivent en surface ; la chaîne des **Mauritanides**, à l’est du Sénégal, est le reste d’une montagne très ancienne.

## 4. Risque et prévention
$$\text{risque} = \text{aléa} \times \text{enjeux} \times \text{vulnérabilité}$$

- **aléa** : probabilité du phénomène ;
- **enjeux** : personnes et biens exposés.

**Séismes** : on ne sait pas les **prédire** à court terme. On construit de façon **parasismique**, on informe, on s’entraîne. Pendant la secousse : s’abriter sous un meuble solide, loin des vitres ; ensuite, sortir et s’éloigner des murs ; au bord de la mer, gagner une hauteur.

**Volcans** : la surveillance est plus efficace (petits séismes, gonflement, gaz, température) ; elle permet d’**évacuer**.

**Au Sénégal**, l’aléa sismique est faible. Les principaux risques naturels sont les inondations, l’érosion côtière et la sécheresse.

## 5. Erreurs fréquentes
- Dire qu’un séisme a « une intensité de 7,2 sur l’échelle de Richter » : c’est une magnitude.
- Croire que la lave est le plus grand danger : ce sont les nuées ardentes, les coulées de boue et les gaz.
- Penser que la croûte continentale plonge comme la croûte océanique.`,
  figures: {
    benioff: { titre: 'Foyers des séismes sous une marge en subduction.', vue: [-1.6, 15.4, -8, 2.2], l: 480, h: 270, objets: [['poly', [[0, 0], [5, 0], [5, 0.15], [4.6, 0.35], [15, 0.35], [15, -7.4], [0, -7.4]], { f: '#ffedd5', c: '#ffedd5' }], ['poly', [[0, 0], [5, -0.2], [12.4, -7], [11.7, -7.4], [4.6, -1.3], [0, -1]], { f: '#a8a29e', c: 'n' }], ['poly', [[5.1, -0.1], [6, 0.3], [9, 0.45], [9.5, 1.2], [9.7, 1.2], [10.2, 0.45], [15, 0.4], [15, -1.4], [6.4, -1.4]], { f: '#d6b88a', c: 'n' }], ['poly', [[0, 0.3], [5.9, 0.3], [5.1, -0.1], [0, 0]], { f: '#93c5fd', c: '#2563eb' }], ...[[5.6, -0.8], [6.1, -1.3], [6.9, -1.9], [7.4, -2.6], [8.2, -3.2], [8.8, -3.9], [9.7, -4.6], [10.4, -5.4], [11.3, -6.2], [6.5, -0.7], [7.8, -0.8], [11.9, -6.8]].map(([x, y]) => ['cer', x, y, 0.13, { f: 'r', c: '#7f1d1d' }]), ...[[0, 0], [-1.43, 100], [-4.29, 300], [-7.14, 500]].map(([y, t]) => ['txt', -0.2, y - 0.1, String(t), { s: 11, a: 'end' }]), ['txt', -0.4, 1, 'profondeur (km)', { s: 12, a: 'start' }], ['txt', 9.6, 1.7, 'volcan', { s: 13 }], ['txt', 5.2, 0.85, 'fosse', { s: 13 }], ['txt', 3.6, -4.4, 'plaque plongeante', { s: 13 }], ['seg', 5.4, -4, 7.4, -3.2, { c: 'g' }], ['txt', 13, -3.6, 'manteau', { s: 13 }]] },
    fusion: { titre: 'L’eau libérée par la plaque plongeante provoque la fusion du manteau.', vue: [-0.6, 17, -5.6, 3], l: 460, h: 230, objets: [['poly', [[0, 0], [5, -0.3], [11, -5], [9.8, -5.4], [4.4, -1.6], [0, -1.2]], { f: '#a8a29e', c: 'n' }], ['poly', [[5.2, -0.2], [6, 0.2], [9.2, 0.4], [10, 1.6], [10.4, 1.6], [11.2, 0.4], [16.6, 0.3], [16.6, -1.2], [6.4, -1.2]], { f: '#d6b88a', c: 'n' }], ['ell', 10.2, -2.6, 1.3, 0.6, { f: '#ef4444', c: '#b91c1c' }], ['poly', [[10, -2], [10.1, 1.6], [10.3, 1.6], [10.4, -2]], { f: '#ef4444', c: '#ef4444' }], ...[[8, -3, 8.9, -2.2], [8.7, -3.6, 9.4, -2.9], [9.4, -4.1, 9.9, -3.4]].map(([a, b, c, d]) => ['vec', a, b, c, d, '', { c: 'b' }]), ['txt', 7.2, -2, 'eau', { s: 14, c: 'b' }], ['txt', 14.2, -2.7, 'fusion partielle', { s: 13, c: 'r' }], ['txt', 14, 1.4, 'andésite, éruptions explosives', { s: 11 }], ['txt', 3, -3.2, 'plaque océanique', { s: 13 }]] },
    collision: { titre: 'De la fermeture d’un océan à la collision.', vue: [-0.6, 18.6, -3.8, 3.6], l: 520, objets: [['poly', [[0, 1], [2.6, 1], [3, 0.2], [3, -0.6], [0, -0.6]], { f: '#d6b88a', c: 'n' }], ['poly', [[3, 0.2], [5.4, 0.2], [7, -1.8], [6.5, -2.2], [5, -0.3], [3, -0.4]], { f: '#78716c', c: 'n' }], ['poly', [[5.5, 0.4], [6, 1], [8, 1], [8, -0.6], [6.3, -0.6]], { f: '#e7b98a', c: 'n' }], ['poly', [[2.6, 1], [6, 1], [5.4, 0.2], [3, 0.2]], { f: '#93c5fd', c: '#2563eb' }], ['vec', 1, 1.9, 2.6, 1.9, '', { c: 'b' }], ['vec', 7.4, 1.9, 5.8, 1.9, '', { c: 'b' }], ['txt', 4, -3, 'l’océan se ferme', { s: 13 }], ['vec', 8.5, 0, 9.7, 0, '', { c: 'g', e: 3 }], ['poly', [[10, 1], [12, 1.1], [13, 2], [13.6, 1.7], [14.2, 2.7], [13.4, -0.4], [12.6, -1.6], [10, -0.6]], { f: '#d6b88a', c: 'n' }], ['poly', [[14.2, 2.7], [15, 1.8], [15.6, 2.1], [16.4, 1.1], [18, 1], [18, -0.6], [15.6, -1.9], [13.8, -2.4], [12.8, -1.8], [13.5, -0.4]], { f: '#e7b98a', c: 'n' }], ['poly', [[14.05, 2.4], [14.3, 2.3], [13.75, 0.2], [13.5, 0.2]], { f: '#166534', c: '#14532d' }], ['seg', 13.9, 1.2, 12, 2.7, { c: 'g' }], ['txt', 11.6, 3, 'ophiolites', { s: 13, c: 'v' }], ['txt', 14.2, -3, 'collision : croûte épaissie', { s: 13 }]] },
  },
  essentiel: [
    ['d', 'Séisme', 'Libération brutale d’énergie le long d’une faille.'],
    ['p', 'Magnitude et intensité', 'Magnitude : énergie, une seule valeur. Intensité : effets, variables selon le lieu.'],
    ['p', 'Volcanisme', 'Effusif : basalte fluide. Explosif : magma visqueux, riche en gaz, zones de subduction.'],
    ['p', 'Montagnes', 'Subduction (Andes) ou collision (Himalaya) : raccourcissement et épaississement.'],
    ['f', 'Risque', 'Aléa × enjeux × vulnérabilité.'],
  ],
  exemples: [
    X('Comparer deux séismes', T`Un séisme a une magnitude de 8, un autre de 6. Comparer les énergies libérées.`,
      T`Écart de magnitude : 2. ¶ Chaque unité multiplie l’énergie par $10^{1{,}5} \approx 32$. ¶ $10^{1{,}5 \times 2} = 10^{3} = 1000$.`,
      'Le premier a libéré 1 000 fois plus d’énergie.'),
    X('Pendage d’une plaque plongeante', T`À 150 km de la fosse, les foyers sont à 100 km de profondeur ; à 450 km, à 300 km. Quel est l’angle de plongement ?`,
      T`$\tan\alpha = \dfrac{300}{450} \approx 0{,}667$. ¶ On vérifie : $\dfrac{100}{150} \approx 0{,}667$. ¶ $\alpha \approx 34°$.`,
      'La plaque plonge d’environ 34°.'),
    X('Reconnaître une ancienne collision', T`Dans une chaîne, on trouve des basaltes en coussins et des gabbros à 3 000 m d’altitude, entre deux ensembles de roches continentales plissées. Que faut-il en conclure ?`,
      T`Les basaltes en coussins se forment sous l’eau, au fond d’un océan. ¶ Gabbros et basaltes forment une croûte océanique : ce sont des ophiolites. ¶ Elles se trouvent entre deux continents.`,
      'Un océan séparait les deux ensembles ; il s’est fermé, puis les continents sont entrés en collision.'),
  ],
  exercices: [
    C(1, 'L’énergie libérée par un séisme est mesurée par :', 'l’intensité ¶ la magnitude ¶ le nombre de victimes ¶ la durée', 1, 'Une seule valeur par séisme.'),
    C(1, 'Les volcans explosifs se trouvent surtout :', 'sur les dorsales ¶ au-dessus des subductions ¶ au milieu des déserts ¶ au centre des plaques', 1, 'Magma visqueux et riche en gaz.'),
    C(1, 'L’Himalaya s’est formé par :', 'divergence ¶ collision ¶ coulissage ¶ érosion', 1, 'L’Inde a rencontré l’Asie il y a environ 50 Ma.'),
    C(1, 'Pendant un séisme, dans un bâtiment, il faut :', 'courir dans l’escalier ¶ s’abriter sous un meuble solide ¶ se mettre à la fenêtre ¶ prendre l’ascenseur', 1, 'On sort seulement après la secousse.'),
    N(1, 'Un séisme de magnitude 7 libère environ 32 fois plus d’énergie qu’un séisme de magnitude 6. Combien de fois plus qu’un séisme de magnitude 5, environ ? (utiliser 32 × 32)', 1024, T`$32 \times 32 = 1024$, soit environ 1 000.`, { tol: 25, calc: () => 32 * 32 }),
    L(2, T`Deux séismes de magnitude 7 ont eu lieu, l’un sous une grande ville à 10 km de profondeur, l’autre dans un désert à 400 km de profondeur.

1. Les intensités maximales sont-elles égales ? Pourquoi ?
2. Dans quel contexte se trouve probablement le second ?
3. Comparer le risque dans les deux cas à l’aide de la formule du cours.`,
      T`Non : le premier est **proche** de la surface et touche des constructions ; l’intensité dépend de la distance, du sol et des bâtiments. ¶ Dans une **subduction** : seuls ces contextes donnent des foyers aussi profonds. ¶ L’aléa peut être comparable, mais dans le désert les **enjeux** sont presque nuls : le risque est bien plus grand en ville, surtout si les bâtiments sont fragiles.`),
    N(2, 'Une chaîne a une croûte de 60 km d’épaisseur et 200 km de large. Avant la collision, cette même croûte avait 30 km d’épaisseur. Quelle largeur, en km, occupait-elle ? (volume conservé, longueur constante)', 400, T`$60 \times 200 = 30 \times \ell$, donc $\ell = \dfrac{12\,000}{30} = 400$ km : le raccourcissement est de 200 km.`, { unite: 'km', calc: () => (60 * 200) / 30 }),
    L(2, T`On compare deux volcans.

| | Volcan 1 | Volcan 2 |
|---|---|---|
| SiO₂ de la lave | 49 % | 63 % |
| Température | 1 180 °C | 900 °C |
| Eau dans le magma | 0,5 % | 4 % |
| Produits | coulées de 20 km | cendres jusqu’à 25 km d’altitude |

1. Donner le type d’éruption de chacun et l’expliquer.
2. Proposer un contexte géodynamique.
3. Quelles mesures prendre autour du volcan 2 ?`,
      T`1 : **effusif** (lave chaude, fluide, peu de gaz). 2 : **explosif** (lave visqueuse ; l’eau se transforme en vapeur et fragmente le magma). ¶ 1 : **point chaud** ou dorsale. 2 : **subduction**. ¶ **Surveillance** (séismes, gaz, déformations), carte des zones dangereuses, plan d’**évacuation**, information et exercices.`),
    N(2, 'Un tsunami se déplace à 200 m/s en mer profonde. Combien de minutes met-il pour parcourir 600 km ?', 50, T`$\dfrac{600\,000}{200} = 3000$ s, soit 50 min.`, { unite: 'min', calc: () => 600000 / 200 / 60 }),
    L(2, T`Sur une coupe de montagne, on voit une couche de calcaire jurassique reposer sur une couche de grès crétacé, séparées par une surface de cassure presque horizontale.

1. Quel principe de datation semble contredit ?
2. Comment expliquer cette disposition ? Donner le nom de la structure.
3. Que peut-on en déduire sur les forces en jeu ?`,
      T`La **superposition** : le Jurassique est plus ancien que le Crétacé, et il est au-dessus. ¶ Le calcaire a glissé sur le grès le long d’une faille inverse presque plate : **chevauchement** ; si le déplacement est grand, **nappe de charriage**. ¶ La région a été **comprimée** et raccourcie.`),
    N(3, 'Une montagne de 5 000 m est érodée de 1 mm par an, mais la croûte remonte de 80 % de l’épaisseur enlevée. En combien de millions d’années son altitude s’annule-t-elle ?', 25, T`Baisse réelle : 20 % de 1 mm, soit 0,2 mm par an. ¶ $\dfrac{5\,000\,000}{0{,}2} = 25\,000\,000$ ans, soit 25 Ma. Il faut enlever 25 km de roches : voilà pourquoi des roches profondes arrivent en surface.`, { unite: 'Ma', calc: () => 5e6 / 0.2 / 1e6, tol: 1e-6 }),
    L(3, T`**Un arc volcanique.** Le long d’un profil perpendiculaire à une fosse océanique, on relève :

| Distance à la fosse (km) | 0 | 60 | 120 | 180 | 240 | 300 |
|---|---|---|---|---|---|---|
| Profondeur moyenne des foyers (km) | 10 | 40 | 80 | 120 | 160 | 200 |
| Flux de chaleur (mW/m²) | 35 | 30 | 60 | 120 | 90 | 60 |

1. Représenter les foyers et tracer la plaque plongeante. Calculer son pendage entre 60 et 300 km.
2. Où se trouvent les volcans ? À quelle profondeur est la plaque à cet endroit ?
3. Expliquer le faible flux près de la fosse et le fort flux à 180 km.
4. Décrire en quatre étapes la formation du magma.
5. Que deviendra cette région si un continent porté par la plaque arrive à la fosse ?`,
      T`$\tan\alpha = \dfrac{200 - 40}{300 - 60} = \dfrac{160}{240} \approx 0{,}667$ : pendage d’environ **34°**. ¶ Vers **180 km**, où le flux est maximal ; la plaque est à **120 km**. ¶ Près de la fosse, une plaque **froide** plonge ; à 180 km, du **magma** chaud monte. ¶ La plaque s’enfonce et se transforme ; elle **libère de l’eau** ; la péridotite hydratée **fond partiellement** ; le magma monte, se différencie et donne des andésites. ¶ Le continent, trop léger, bloquera la subduction : **collision**, plis, chevauchements, croûte épaissie ; les volcans s’éteindront.`),
  ],
  questions: [
    V('Peut-il y avoir un séisme au Sénégal ?', 'C’est rare et l’aléa est faible, car le pays est loin des frontières de plaques. De petites secousses liées à d’anciennes failles restent possibles.'),
    V('Pourquoi des répliques suivent-elles un grand séisme ?', 'Les roches autour de la faille se réajustent : d’autres petites ruptures se produisent.'),
    V('Les volcans ont-ils des aspects utiles ?', 'Oui : sols fertiles, énergie géothermique, matériaux, minerais et tourisme.'),
    V('Pourquoi trouve-t-on des fossiles marins au sommet de l’Himalaya ?', 'Des sédiments déposés dans l’océan disparu ont été plissés et soulevés pendant la collision.'),
  ],
  quiz: [
    Q('Les séismes les plus profonds se produisent :', 'sous les dorsales ¶ dans les subductions ¶ sous les déserts ¶ dans les rifts', 1, 'Jusqu’à 700 km.'),
    Q('La lave andésitique est typique :', 'des dorsales ¶ des zones de subduction ¶ des points chauds océaniques ¶ des plaines', 1, 'Son nom vient des Andes.'),
    Q('Des ophiolites sont :', 'des fossiles ¶ des restes de lithosphère océanique ¶ des dépôts de lagune ¶ des météorites', 1, 'Elles marquent la suture entre deux continents.'),
    Q('Une nuée ardente est :', 'une pluie d’orage ¶ un mélange brûlant de gaz, de cendres et de blocs ¶ une coulée fluide ¶ un tsunami', 1, 'Elle dévale les pentes à grande vitesse.'),
    Q('Une norme parasismique diminue :', 'l’aléa ¶ la vulnérabilité ¶ la magnitude ¶ le nombre de séismes', 1, 'On ne peut pas agir sur l’aléa.'),
    Q('La croûte des grandes chaînes de collision est :', 'amincie ¶ épaissie ¶ absente ¶ océanique', 1, 'Jusqu’à 70 km sous l’Himalaya.'),
  ],
  controles: [['32', () => [10 ** 1.5, 32, 0.5]], ['34°', () => [(Math.atan(2 / 3) * 180) / Math.PI, 34, 0.5]]],
});
