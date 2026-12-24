// SVT 4e, L5 : Pression artérielle et maladies cardiovasculaires. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(5, 'Pression artérielle et maladies cardiovasculaires', 'La tension sous surveillance', {
  objectifs: ['Définir la pression artérielle et expliquer ses deux valeurs.', 'Identifier des variations normales de la tension.', 'Distinguer les signes et les causes de maladies cardiovasculaires.', 'Citer des moyens de prévention.'],
  prerequis: ['Le cœur, les artères et les veines (leçon 4).', 'La valeur énergétique des aliments (5e, leçon 4).'],
  cours: [
    section('1. La pression artérielle et ses deux valeurs', `La **pression artérielle**, ou **tension**, est la force que le sang exerce sur la paroi des artères.

Elle monte et descend à chaque battement :
- la valeur **maximale**, ou pression **systolique**, quand les ventricules se contractent ;
- la valeur **minimale**, ou pression **diastolique**, quand le cœur se relâche.

On la note par exemple **12 / 8** : 12 cmHg au maximum, 8 cmHg au minimum. Un médecin écrit aussi 120 / 80 mmHg : c’est la même chose, car 1 cm = 10 mm.

On la mesure avec un **tensiomètre** : un brassard gonflé arrête le sang dans l’artère du bras, puis on le dégonfle doucement en écoutant ou en laissant l’appareil détecter le retour du sang.`),
    section('2. Des variations normales', `La tension change toute la journée, sans maladie :
- elle **monte** avec l’effort, l’émotion, la douleur, le café ou le froid ;
- elle **baisse** pendant le sommeil et le repos ;
- elle **augmente avec l’âge**, car les artères deviennent moins souples.

C’est pourquoi on la mesure **au repos**, assis depuis quelques minutes, et plusieurs fois.

Chez l’adulte au repos, on parle d’**hypertension** quand elle atteint ou dépasse 14 / 9 à plusieurs mesures. Quand elle est très basse et provoque des malaises, on parle d’**hypotension**.`),
    section('3. Les maladies du cœur et des vaisseaux', `- **Hypertension** : souvent **sans signe**, parfois maux de tête, vertiges, bourdonnements. Elle fatigue le cœur et abîme les artères, les reins et les yeux.
- **Artériosclérose** : des dépôts gras, avec du **cholestérol**, épaississent et durcissent la paroi des artères. Le passage se rétrécit.
- **Thrombose** : un **caillot** bouche un vaisseau.
- **Infarctus du myocarde** : une artère du cœur est bouchée ; une partie du muscle ne reçoit plus de dioxygène et meurt. Signe : forte douleur dans la poitrine.
- **Accident vasculaire cérébral (AVC)** : une artère du cerveau se bouche ou se rompt. Signes : visage déformé, bras faible, parole difficile.

Une douleur dans la poitrine ou un signe d’AVC est une **urgence** : on appelle tout de suite les secours.`),
    section('4. Prévenir', `Certains risques ne dépendent pas de nous : l’âge, l’hérédité. D’autres dépendent de nos habitudes :
- **manger moins salé** et moins gras : attention aux bouillons en cube et aux fritures ;
- manger des fruits, des légumes et du poisson ;
- **bouger** chaque jour ;
- **ne pas fumer** : le tabac abîme les artères ;
- éviter l’alcool et le **surpoids** ;
- dormir assez ;
- faire **mesurer sa tension** régulièrement et suivre son traitement jusqu’au bout si le médecin en a donné un.`),
  ],
  essentiel: [
    retenir('definition', 'Pression artérielle', 'Force exercée par le sang sur la paroi des artères ; elle a une valeur maximale et une valeur minimale.'),
    retenir('propriete', 'Repère', 'Chez l’adulte au repos : environ 12 / 8 cmHg ; hypertension à partir de 14 / 9, à confirmer par plusieurs mesures.'),
    retenir('definition', 'Infarctus', 'Mort d’une partie du muscle du cœur, privée de dioxygène par une artère bouchée.'),
  ],
  visualisations: [
    tri('Protège ou abîme les artères ?', 'Range chaque habitude.', [['protege', 'Protège'], ['abime', 'Abîme']], [
      ['Marcher 30 minutes par jour', 'protege', 'L’activité renforce le cœur et réduit le surpoids.'],
      ['Fumer', 'abime', 'Le tabac abîme la paroi des artères et favorise les caillots.'],
      ['Ajouter deux bouillons cubes au plat', 'abime', 'Ils contiennent beaucoup de sel, qui fait monter la tension.'],
      ['Manger des fruits et des légumes', 'protege', 'Ils apportent des fibres et peu de graisses.'],
      ['Faire contrôler sa tension', 'protege', 'L’hypertension est souvent sans signe : seule la mesure la révèle.'],
      ['Manger des fritures chaque jour', 'abime', 'L’excès de graisses favorise les dépôts dans les artères.'],
    ]),
    tri('Quelle maladie ?', 'Associe chaque description à une maladie.', [['hyper', 'Hypertension'], ['arterio', 'Artériosclérose'], ['infarctus', 'Infarctus'], ['avc', 'AVC']], [
      ['Tension de 17 / 10 au repos, plusieurs fois', 'hyper', 'Elle dépasse 14 / 9 à chaque mesure.'],
      ['Dépôts de cholestérol dans la paroi', 'arterio', 'Le passage du sang se rétrécit.'],
      ['Une artère du cœur se bouche', 'infarctus', 'Une partie du muscle du cœur meurt.'],
      ['Une artère du cerveau se bouche', 'avc', 'La parole ou un côté du corps peuvent être touchés.'],
      ['Forte douleur dans la poitrine', 'infarctus', 'C’est une urgence médicale.'],
    ]),
  ],
  exemples: [
    exemple('Lire une tension', 'Le tensiomètre affiche 135 / 85 mmHg chez un adulte au repos. Écris cette tension en cmHg et commente-la.', ['On divise par 10 : 135 ÷ 10 = 13,5 et 85 ÷ 10 = 8,5.', 'La tension est de 13,5 / 8,5.', 'Elle est au-dessous de 14 / 9.'], 'Ce n’est pas une hypertension, mais elle est un peu élevée : on la contrôle régulièrement et on surveille ses habitudes.'),
    exemple('Comparer trois mesures', 'M. Diop mesure sa tension : 12 / 8 au réveil, 16 / 9 juste après avoir couru, 12 / 8 après dix minutes de repos. Est-il malade ?', ['La mesure élevée suit un effort.', 'Au repos, la tension est normale.'], 'Non : c’est une variation normale. On juge une tension au repos.'),
  ],
  exercices: [
    choix(1, 'Dans « 12 / 8 », le nombre 12 est mesuré quand :', ['le cœur se relâche', 'les ventricules se contractent', 'on dort'], 1, 'C’est la pression **maximale**, pendant la contraction des ventricules.'),
    choix(1, 'Quel appareil mesure la tension ?', ['le thermomètre', 'le tensiomètre', 'le microscope'], 1, 'Le **tensiomètre** possède un brassard gonflable.'),
    nombre(2, 'Une tension est notée 150 / 95 mmHg. Quelle est sa valeur maximale en cmHg ?', 15, 'cmHg', '150 ÷ 10 = 15.', 'La valeur maximale est de **15 cmHg**, donc au-dessus du repère de 14.'),
    libre(2, 'Pourquoi dit-on que l’hypertension est une maladie silencieuse ?', 'Elle ne provoque souvent aucun signe pendant des années.', 'Pendant ce temps, elle abîme le cœur, les artères et les reins : il faut donc la mesurer.'),
    libre(3, 'Une artère du cœur a un diamètre intérieur de 4 mm. Un dépôt réduit ce diamètre à 2 mm. L’aire du passage est-elle divisée par 2 ? Explique ce que cela change à l’effort.', 'L’aire dépend du carré du diamètre : 4 × 4 = 16 et 2 × 2 = 4, donc elle est divisée par 4.', 'À l’effort, le muscle du cœur a besoin de plus de dioxygène, mais l’artère ne laisse pas passer assez de sang : une douleur peut apparaître.'),
  ],
  questions: [
    qr('Pourquoi la tension est-elle plus forte dans une artère que dans une veine ?', 'L’artère reçoit directement le sang chassé par le cœur ; la pression baisse ensuite dans les capillaires puis dans les veines.'),
    qr('Pourquoi un malade doit-il continuer son traitement même s’il se sent bien ?', 'L’hypertension est souvent sans signe : sans traitement, elle remonte et continue d’abîmer les organes.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Mesurer la tension et suivre une artère',
    objectif: 'Lire une tension dans plusieurs situations et relier des habitudes à l’état des artères.',
    consignes: ['Dans l’atelier 3D, mesure la tension de la personne au repos, après l’effort et pendant le sommeil.', 'Compare une artère et une veine.', 'Règle des habitudes de vie et observe l’artère au bout de plusieurs années.', 'Donne un conseil à chaque patient.'],
    questions: [qr('Dans quelle situation la tension est-elle la plus basse ?', 'Pendant le sommeil.'), qr('Quel ensemble d’habitudes garde l’artère la plus ouverte ?', 'Peu de sel et de graisses, pas de tabac, une activité régulière.')],
  },
  fiche: {
    titre: 'TP : la tension dans plusieurs situations',
    objectifs: ['Mesurer et noter une tension.', 'Distinguer une variation normale d’une tension anormale.'],
    prerequis: ['Pression maximale et minimale (cours, partie 1).'],
    problematique: 'Une tension élevée veut-elle toujours dire que l’on est malade ?',
    hypotheses: ['La tension monte à l’effort puis redescend.', 'Une tension qui reste élevée au repos signale une maladie.'],
    materiel: { virtuel: ['Atelier 3D « La tension sous surveillance » : tensiomètre, artère et veine, artère au fil des années, patients.'], reel: ['Tensiomètre automatique, si l’école en possède un, utilisé avec le professeur ou l’infirmier'] },
    securite: ['Ne pas laisser le brassard gonflé longtemps.', 'Une mesure en classe n’est pas un diagnostic ; un résultat étonnant se montre à un soignant, en privé.'],
    protocole: ['Asseoir la personne cinq minutes, le bras posé à la hauteur du cœur.', 'Placer le brassard, lancer la mesure et noter les deux valeurs.', 'Recommencer juste après un effort.', 'Recommencer après dix minutes de repos.', 'Comparer chaque mesure au repère 14 / 9.'],
    tableau: tableau('Tension selon la situation', ['Situation', 'Maximale (cmHg)', 'Minimale (cmHg)', 'Commentaire'], ['Repos', 'Après l’effort', 'Après 10 min de repos', 'Sommeil (atelier)'], ['La maximale monte nettement à l’effort, la minimale change peu.', 'Elle revient à sa valeur de repos ; elle est plus basse pendant le sommeil.']),
    observations: ['Note l’écart entre les deux valeurs.', 'Note la position de la personne.'],
    questions: [qr('Pourquoi attendre cinq minutes avant la première mesure ?', 'Un effort ou une émotion fait monter la tension : il faut la valeur de repos.'), qr('Une seule mesure de 15 / 9 suffit-elle pour parler d’hypertension ?', 'Non : il faut plusieurs mesures au repos, faites par un soignant.')],
    conclusion: 'La tension varie normalement avec l’activité. On parle d’hypertension quand elle reste au moins à 14 / 9 au repos, à plusieurs mesures. Une vie active et une alimentation peu salée la préviennent.',
    criteres: ['Les deux valeurs et l’unité sont notées.', 'La conclusion distingue effort et repos.'],
  },
  quiz: [
    quiz('La pression minimale correspond :', ['au relâchement du cœur', 'à la contraction des ventricules', 'à la digestion'], 0, 'Le cœur se remplit, la pression baisse dans les artères.'),
    quiz('L’infarctus est dû à :', ['un microbe', 'une artère du cœur bouchée', 'un manque d’eau'], 1, 'Le muscle du cœur manque de dioxygène.'),
    quiz('Pour prévenir l’hypertension, on conseille de :', ['manger moins salé', 'manger plus gras', 'éviter toute activité'], 0, 'L’excès de sel fait monter la tension.'),
  ],
});
