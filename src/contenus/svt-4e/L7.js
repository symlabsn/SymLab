// SVT 4e, L7 : De la fécondation à la naissance. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(7, 'De la fécondation à la naissance', 'Neuf mois pour naître', {
  objectifs: ['Déduire la nécessité de l’union d’un ovule et d’un spermatozoïde.', 'Décrire le trajet des spermatozoïdes et situer la nidation.', 'Reconnaître les signes du début de la grossesse.', 'Tracer la croissance du fœtus et décrire les étapes de l’accouchement.'],
  prerequis: ['Les organes reproducteurs et le cycle (leçon 6).', 'Le transport par le sang (leçon 4).', 'Tracer une courbe.'],
  cours: [
    section('1. La fécondation', `Lors d’un rapport sexuel, le sperme est déposé dans le vagin. Les **spermatozoïdes** traversent le col, l’**utérus**, puis remontent dans les **trompes**. Sur des centaines de millions, quelques centaines seulement arrivent près de l’ovule.

La **fécondation** est l’union d’**un ovule** et d’**un seul spermatozoïde**. Elle a lieu dans une trompe. Leurs noyaux se réunissent et forment une cellule unique : la **cellule-œuf**.

Des expériences avec des animaux le montrent : des ovules seuls ne donnent rien, des spermatozoïdes seuls non plus. Il faut les deux.`),
    section('2. De la trompe à l’utérus : la nidation', `La cellule-œuf se divise en 2, 4, 8 cellules, tout en descendant vers l’utérus. Vers le **septième jour**, l’embryon se fixe dans la muqueuse utérine : c’est la **nidation**. La grossesse commence.

Premiers signes : **arrêt des règles**, nausées, seins tendus, fatigue. Seuls un **test de grossesse** ou un soignant peuvent la confirmer.

La future mère doit être suivie dès le début : au moins **huit contacts** avec un soignant sont recommandés par l’Organisation mondiale de la santé, en plus des vaccins et d’une alimentation variée.`),
    section('3. Le développement avant la naissance', `Pendant les **deux premiers mois**, on parle d’**embryon** : les organes se mettent en place. Ensuite, on parle de **fœtus** : il grandit et ses organes se perfectionnent. À la naissance, il mesure environ **50 cm** et pèse environ **3,3 kg**.

Il baigne dans le **liquide amniotique**, dans la **poche des eaux**, qui le protège des chocs. Le **cordon ombilical** le relie au **placenta**.

Au niveau du placenta, les deux sangs sont très proches mais **ne se mélangent pas** :
- de la mère vers le fœtus : dioxygène, eau, nutriments, anticorps ;
- du fœtus vers la mère : dioxyde de carbone, urée.

L’**alcool**, les produits du **tabac**, certains médicaments et certains microbes traversent aussi le placenta et peuvent faire du mal au bébé.`),
    section('4. L’accouchement', `Après environ **neuf mois**, l’accouchement se fait en trois étapes :
1. le **travail** : l’utérus se contracte de plus en plus souvent, le col s’ouvre, la poche des eaux se rompt ;
2. l’**expulsion** : le bébé sort, le plus souvent la tête en premier ; on coupe le cordon et il respire seul ;
3. la **délivrance** : le placenta sort à son tour.

Accoucher dans une **structure de santé** protège la mère et l’enfant. Parfois, une opération, la **césarienne**, est nécessaire. Le **lait maternel**, seul pendant les six premiers mois, est le meilleur aliment du bébé.`),
  ],
  essentiel: [
    retenir('definition', 'Fécondation', 'Union d’un ovule et d’un spermatozoïde, qui donne une cellule-œuf.'),
    retenir('definition', 'Nidation', 'Fixation de l’embryon dans la muqueuse de l’utérus, environ sept jours après la fécondation.'),
    retenir('propriete', 'Rôle du placenta', 'Il permet les échanges entre la mère et le fœtus sans mélanger leurs sangs.'),
  ],
  visualisations: [
    ordre('De la rencontre à la naissance', 'Remets les étapes dans l’ordre.', ['Ovulation', 'Fécondation dans la trompe', 'Premières divisions de la cellule-œuf', 'Nidation dans l’utérus', 'Mise en place des organes de l’embryon', 'Croissance du fœtus', 'Accouchement']),
    tri('Que laisse passer le placenta ?', 'Indique le sens du passage.', [['vers', 'De la mère vers le fœtus'], ['depuis', 'Du fœtus vers la mère'], ['non', 'Ne passe pas']], [
      ['Le dioxygène', 'vers', 'Le fœtus ne respire pas encore avec ses poumons.'],
      ['Le glucose', 'vers', 'C’est un nutriment.'],
      ['L’urée', 'depuis', 'C’est un déchet que les reins de la mère éliminent.'],
      ['Le dioxyde de carbone', 'depuis', 'Il est rejeté par les poumons de la mère.'],
      ['Les globules rouges de la mère', 'non', 'Les deux sangs ne se mélangent pas.'],
      ['L’alcool', 'vers', 'Il traverse le placenta et peut abîmer le cerveau du bébé.'],
    ]),
  ],
  exemples: [
    exemple('Exploiter une expérience', 'On met des ovules de grenouille dans trois récipients. A : ovules seuls. B : ovules et sperme. C : ovules et sperme filtré, sans spermatozoïdes. Des têtards n’apparaissent que dans B. Conclus.', ['A montre que l’ovule seul ne se développe pas.', 'C diffère de B par l’absence de spermatozoïdes : le liquide seul ne suffit pas.'], 'Il faut un ovule et un spermatozoïde pour former un œuf qui se développe.'),
    exemple('Prévoir la date de la naissance', 'La naissance a lieu en moyenne 280 jours après le premier jour des dernières règles. Combien de semaines cela fait-il ?', ['Une semaine compte 7 jours.', '280 ÷ 7 = 40.'], 'Cela fait 40 semaines. Compté depuis la fécondation, environ deux semaines de moins, donc 38 semaines : les neuf mois.'),
  ],
  exercices: [
    choix(1, 'Où a lieu la fécondation ?', ['dans l’ovaire', 'dans une trompe', 'dans le vagin', 'dans le placenta'], 1, 'L’ovule et les spermatozoïdes se rencontrent dans une **trompe**.'),
    choix(1, 'L’embryon devient un fœtus :', ['à la fin du deuxième mois', 'à la naissance', 'au moment de la nidation'], 0, 'Ses organes sont alors en place.'),
    nombre(2, 'Un fœtus mesure 25 cm à cinq mois et 50 cm à neuf mois (valeurs arrondies). De combien de centimètres a-t-il grandi en moyenne chaque mois ?', 6.25, 'cm', 'Il a grandi de 50 − 25 = 25 cm en 9 − 5 = 4 mois.', '25 ÷ 4 = 6,25 : environ **6 cm par mois**.'),
    libre(2, 'Pourquoi une femme enceinte ne doit-elle ni boire d’alcool ni fumer ?', 'Les substances de l’alcool et du tabac **traversent le placenta**.', 'Elles gênent la croissance du bébé et peuvent abîmer ses organes, surtout le cerveau.'),
    libre(3, 'Des jumeaux peuvent venir d’une seule cellule-œuf qui se partage en deux, ou de deux ovules fécondés par deux spermatozoïdes. Dans quel cas les jumeaux se ressemblent-ils le plus ? Peuvent-ils être fille et garçon ?', 'Dans le premier cas, ils ont la même information héréditaire : ce sont de « vrais » jumeaux, de même sexe et très ressemblants.', 'Dans le second cas, ils se ressemblent comme deux frères et sœurs ; ils peuvent être fille et garçon.'),
  ],
  questions: [
    qr('Pourquoi les règles s’arrêtent-elles pendant la grossesse ?', 'La muqueuse ne se détache pas : elle porte l’embryon et le nourrit.'),
    qr('Pourquoi conseille-t-on de nombreuses consultations pendant la grossesse ?', 'Elles permettent de surveiller la santé de la mère et la croissance du bébé, et de prévenir les complications.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Tracer la croissance d’un fœtus',
    objectif: 'Suivre le développement avant la naissance et le représenter par une courbe.',
    consignes: ['Dans l’atelier 3D, fais les expériences de fécondation avec leur témoin.', 'Suis l’embryon jusqu’à la nidation.', 'Relève la taille et la masse mois par mois, puis trace la courbe.', 'Observe les échanges au niveau du placenta.'],
    questions: [qr('Quand la masse augmente-t-elle le plus vite ?', 'Pendant les derniers mois.'), qr('Quel organe remplace les poumons du fœtus ?', 'Le placenta, où le sang du fœtus prend du dioxygène.')],
  },
  fiche: {
    titre: 'TP : courbe de croissance du fœtus',
    objectifs: ['Tracer une courbe à partir d’un tableau.', 'Décrire une évolution avec des nombres.'],
    prerequis: ['Embryon et fœtus (cours, partie 3).', 'Choisir une échelle.'],
    problematique: 'Le fœtus grandit-il au même rythme pendant toute la grossesse ?',
    hypotheses: ['La taille augmente régulièrement.', 'La masse augmente surtout à la fin.'],
    materiel: { virtuel: ['Atelier 3D « Neuf mois pour naître » : fécondation, trajet de l’embryon, croissance, placenta, naissance.'], reel: ['Papier millimétré, règle, crayons de deux couleurs'] },
    securite: ['On travaille sur des valeurs moyennes : chaque bébé est différent.', 'Le sujet se traite avec respect ; chacun garde pour lui ce qui est personnel.'],
    protocole: ['Relever dans l’atelier la taille et la masse à 2, 3, 4, 5, 6, 7, 8 et 9 mois.', 'Tracer les axes : temps en mois en bas, taille en cm à gauche.', 'Placer les points et les relier à main levée.', 'Recommencer avec la masse, d’une autre couleur.', 'Comparer la forme des deux courbes.'],
    tableau: tableau('Croissance avant la naissance', ['Âge (mois)', 'Taille (cm)', 'Masse (g)'], ['2', '3', '4', '5', '6', '7', '8', '9'], ['La taille passe de quelques centimètres à environ 50 cm.', 'La masse reste faible au début, puis atteint environ 3 300 g à 9 mois.']),
    observations: ['Note l’âge où la masse dépasse 1 kg.', 'Compare la pente des deux courbes.'],
    questions: [qr('Pourquoi un bébé né à six mois a-t-il besoin de soins spéciaux ?', 'Ses organes, surtout ses poumons, ne sont pas encore prêts et sa masse est faible.'), qr('Que représente chaque point de la courbe ?', 'La taille ou la masse moyenne du fœtus à un âge donné.')],
    conclusion: 'La taille du fœtus augmente assez régulièrement ; sa masse augmente surtout pendant les derniers mois. À la naissance, il mesure environ 50 cm et pèse environ 3,3 kg.',
    criteres: ['Les axes ont un nom, une unité et une échelle régulière.', 'La description cite des valeurs du tableau.'],
  },
  quiz: [
    quiz('La nidation est :', ['la sortie du bébé', 'la fixation de l’embryon dans l’utérus', 'la libération de l’ovule'], 1, 'Elle a lieu environ sept jours après la fécondation.'),
    quiz('Combien de spermatozoïdes entrent dans l’ovule lors d’une fécondation ?', ['un seul', 'cent', 'des millions'], 0, 'Après l’entrée du premier, l’ovule bloque les autres.'),
    quiz('La délivrance est la sortie :', ['de la tête', 'du placenta', 'du liquide amniotique'], 1, 'C’est la dernière étape de l’accouchement.'),
  ],
});
