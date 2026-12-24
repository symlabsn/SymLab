// SVT 4e, L6 : La puberté et le rôle des organes génitaux. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(6, 'La puberté et le rôle des organes génitaux', 'La puberté et le cycle', {
  objectifs: ['Identifier les transformations du corps à la puberté.', 'Comparer l’organisation des appareils reproducteurs.', 'Déduire le rôle des testicules et des ovaires d’expériences d’ablation.', 'Repérer les phases du cycle chez la femme.'],
  prerequis: ['Le transport des hormones par le sang (leçon 4).', 'La reproduction des animaux (5e).'],
  cours: [
    section('1. Les transformations de la puberté', `La **puberté** est la période où le corps d’un enfant devient capable de procréer. Elle commence en général entre **8 et 13 ans** chez les filles, entre **9 et 14 ans** chez les garçons. Chacun a son rythme : être en avance ou en retard sur ses camarades est normal.

- **Chez les deux** : croissance rapide, poils au pubis et aux aisselles, transpiration, boutons, changements d’humeur.
- **Chez la fille** : développement des seins, élargissement des hanches, **premières règles**.
- **Chez le garçon** : voix plus grave, barbe, épaules plus larges, **premières éjaculations**.

Les organes génitaux présents à la naissance sont les caractères sexuels **primaires**. Ceux qui apparaissent à la puberté (seins, barbe, voix…) sont les caractères sexuels **secondaires**.`),
    section('2. Les organes de la reproduction', `**Chez l’homme** : deux **testicules** dans les bourses, les canaux déférents, les vésicules séminales et la prostate, l’urètre, le pénis. Le **sperme** contient les spermatozoïdes et le liquide des glandes.

**Chez la femme** : deux **ovaires**, deux **trompes**, l’**utérus** et son col, le **vagin**, la vulve. La paroi intérieure de l’utérus est la **muqueuse utérine**.

Les deux appareils ont la même organisation : deux glandes qui produisent les cellules reproductrices, ou **gamètes**, puis des conduits, puis un organe d’union.`),
    section('3. Le double rôle des testicules et des ovaires', `**Premier rôle : produire les gamètes.** Les testicules fabriquent des **spermatozoïdes** en continu, à partir de la puberté. Les ovaires libèrent en général **un ovule par cycle**, de la puberté à la ménopause, vers 50 ans.

**Second rôle : produire des hormones.** Des expériences chez l’animal le montrent :
- un jeune mâle privé de ses testicules (**ablation**) ne développe pas ses caractères sexuels secondaires ;
- si on lui greffe un testicule sous la peau ou si on lui injecte un extrait de testicule, ces caractères apparaissent.

Le testicule agit donc à distance, par une substance portée par le **sang** : une **hormone**, la **testostérone**. De même, les ovaires produisent des œstrogènes et de la progestérone.`),
    section('4. Le cycle de la femme', `Le **cycle** commence le **premier jour des règles**. Il dure environ **28 jours**, mais souvent entre 21 et 35 jours.

1. **Règles** (3 à 7 jours) : la muqueuse de l’utérus se détache, avec un peu de sang.
2. **Avant l’ovulation** : un follicule mûrit dans un ovaire ; la muqueuse s’épaissit à nouveau.
3. **Ovulation** : l’ovule est libéré, environ **14 jours avant les règles suivantes**.
4. **Après l’ovulation** : le follicule vide devient le **corps jaune** ; la muqueuse est prête à accueillir un embryon.

Sans grossesse, le corps jaune disparaît et un nouveau cycle commence. Les règles sont un phénomène **normal** : elles demandent une bonne hygiène, pas d’être mise à l’écart. Des douleurs très fortes ou des règles très abondantes se signalent à un soignant.`),
  ],
  essentiel: [
    retenir('definition', 'Puberté', 'Période où le corps se transforme et devient capable de procréer.'),
    retenir('propriete', 'Double rôle des glandes', 'Les testicules et les ovaires produisent des gamètes et des hormones.'),
    retenir('propriete', 'Ovulation', 'Elle a lieu environ 14 jours avant les règles suivantes : son jour change avec la durée du cycle.'),
  ],
  visualisations: [
    ordre('Un cycle de 28 jours', 'Remets les événements dans l’ordre, à partir du premier jour du cycle.', ['Règles', 'Un follicule mûrit, la muqueuse s’épaissit', 'Ovulation', 'Le corps jaune se forme', 'Le corps jaune disparaît'], true),
    tri('Chez qui ?', 'Range chaque transformation de la puberté.', [['fille', 'Chez la fille'], ['garcon', 'Chez le garçon'], ['deux', 'Chez les deux']], [
      ['La voix devient grave', 'garcon', 'Le larynx grandit sous l’effet de la testostérone.'],
      ['Les seins se développent', 'fille', 'Les hormones des ovaires agissent.'],
      ['La croissance s’accélère', 'deux', 'Chez les filles, elle commence souvent plus tôt.'],
      ['Des poils poussent aux aisselles', 'deux', 'C’est un caractère sexuel secondaire commun.'],
      ['Les premières règles arrivent', 'fille', 'Le premier cycle commence.'],
      ['La barbe pousse', 'garcon', 'C’est un caractère sexuel secondaire.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter une expérience d’ablation', 'On retire les testicules d’un jeune coq : sa crête reste petite et il ne chante pas. On lui injecte ensuite, régulièrement, un extrait de testicule : sa crête grandit et il chante. Que conclure ?', ['Sans testicules, les caractères du mâle n’apparaissent pas : les testicules sont nécessaires.', 'L’extrait suffit à les faire apparaître : c’est une substance qui agit, pas l’organe lui-même.', 'L’extrait est transporté par le sang jusqu’à la crête.'], 'Les testicules produisent une hormone, portée par le sang, qui commande les caractères sexuels secondaires.'),
    exemple('Situer l’ovulation', 'Un cycle dure 32 jours. À quel jour, environ, a eu lieu l’ovulation ?', ['L’ovulation a lieu environ 14 jours avant les règles suivantes.', '32 − 14 = 18.'], 'Elle a eu lieu vers le 18e jour. Avec un cycle de 28 jours, ce serait vers le 14e jour.'),
  ],
  exercices: [
    choix(1, 'Quel organe produit les ovules ?', ['l’utérus', 'l’ovaire', 'la trompe', 'le vagin'], 1, 'Les **ovaires** libèrent les ovules.'),
    choix(1, 'Le premier jour du cycle est :', ['le jour de l’ovulation', 'le premier jour des règles', 'le dernier jour des règles'], 1, 'Par convention, on compte à partir du **premier jour des règles**.'),
    nombre(2, 'Un cycle régulier dure 30 jours. Vers quel jour du cycle a lieu l’ovulation ?', 16, null, '30 − 14 = 16.', 'L’ovulation a lieu vers le **16e jour**. Ce calcul ne sert pas à éviter une grossesse : un cycle peut changer.'),
    libre(2, 'Compare le fonctionnement des testicules et des ovaires : à partir de quand, et à quel rythme, produisent-ils des gamètes ?', 'Les deux fonctionnent à partir de la puberté.', 'Les testicules produisent des spermatozoïdes en continu, par millions. Les ovaires libèrent en général un ovule par cycle, jusqu’à la ménopause.'),
    libre(3, 'On retire les deux ovaires d’une souris adulte : ses cycles s’arrêtent et la muqueuse de son utérus reste mince. On greffe un ovaire sous la peau de son dos : la muqueuse s’épaissit à nouveau. Que montre cette greffe, faite loin de l’utérus ?', 'L’ovaire agit sur l’utérus même s’il n’est plus à sa place : aucun conduit ne les relie.', 'Il agit donc par le **sang**, grâce à des **hormones**.'),
  ],
  questions: [
    qr('Mariama, 13 ans, n’a pas encore ses règles et s’inquiète. Que peut-on lui dire ?', 'L’âge de la puberté varie d’une personne à l’autre. Les premières règles arrivent souvent entre 10 et 15 ans. Elle peut en parler à un adulte de confiance ou à un soignant.'),
    qr('Pourquoi la muqueuse de l’utérus s’épaissit-elle à chaque cycle ?', 'Elle se prépare à accueillir et à nourrir un embryon.'),
  ],
  activite: {
    type: 'analyse',
    titre: 'Trouver le rôle caché des testicules et des ovaires',
    objectif: 'Raisonner à partir d’expériences d’ablation et de greffe.',
    consignes: ['Dans l’atelier 3D, compare le corps avant et après la puberté.', 'Nomme les organes sur les modèles.', 'Lance les expériences d’ablation, de greffe et d’injection, puis conclus.', 'Fais avancer le cycle jour par jour et repère l’ovulation.'],
    questions: [qr('Quelle expérience prouve qu’une substance circule dans le sang ?', 'La greffe loin de la place habituelle, ou l’injection d’un extrait.'), qr('Que devient la muqueuse à la fin d’un cycle sans grossesse ?', 'Elle se détache : ce sont les règles.')],
  },
  fiche: {
    type: 'analyse',
    titre: 'Analyse : ablation, greffe et cycle',
    objectifs: ['Interpréter des expériences avec un témoin.', 'Lire un schéma du cycle.'],
    prerequis: ['Les organes reproducteurs (cours, partie 2).'],
    problematique: 'Qu’est-ce qui commande les changements du corps à la puberté ?',
    materiel: { virtuel: ['Atelier 3D « La puberté et le cycle » : silhouettes, organes, expériences, cycle jour par jour.'], reel: ['Schémas à légender', 'Tableau des résultats d’expériences distribué par le professeur'] },
    securite: ['On parle des organes avec leurs vrais noms, sans moquerie.', 'Chacun est libre de ne pas parler de lui-même ; les questions personnelles se posent en privé.', 'Aucune expérience n’est faite sur un animal en classe.'],
    protocole: ['Lire le résultat chez l’animal témoin, non opéré.', 'Comparer avec l’animal qui a subi l’ablation.', 'Comparer avec l’animal opéré puis greffé ou injecté.', 'Écrire une conclusion pour chaque comparaison.', 'Placer sur une frise de 28 jours les règles, l’ovulation et l’épaisseur de la muqueuse.'],
    tableau: tableau('Résultats des expériences', ['Animal', 'Gamètes', 'Caractères sexuels secondaires', 'Conclusion'], ['Témoin', 'Ablation des glandes', 'Ablation puis greffe sous la peau', 'Ablation puis injection d’extrait'], ['Témoin : gamètes et caractères présents.', 'Ablation : ni gamètes, ni caractères.', 'Greffe et injection : les caractères apparaissent, mais l’animal reste stérile.']),
    observations: ['Souligne ce qui change d’un animal à l’autre.', 'Note le jour de l’ovulation sur ta frise.'],
    questions: [qr('Pourquoi l’animal injecté reste-t-il stérile ?', 'L’extrait contient l’hormone, mais ne fabrique pas de gamètes.'), qr('Pourquoi a-t-on besoin de l’animal témoin ?', 'Pour savoir à quoi ressemble un développement normal.')],
    conclusion: 'Les testicules et les ovaires produisent des gamètes et des hormones. Ces hormones, portées par le sang, déclenchent les changements de la puberté et règlent le cycle.',
    criteres: ['Chaque conclusion s’appuie sur une comparaison.', 'La frise du cycle est juste et légendée.'],
  },
  quiz: [
    quiz('La testostérone est :', ['un gamète', 'une hormone', 'un os'], 1, 'Elle est produite par les testicules et portée par le sang.'),
    quiz('Un caractère sexuel secondaire est par exemple :', ['la barbe', 'les ovaires à la naissance', 'la couleur des yeux'], 0, 'Il apparaît à la puberté.'),
    quiz('Les règles sont :', ['une maladie', 'le départ de la muqueuse utérine', 'l’arrivée de l’ovule'], 1, 'C’est un phénomène normal du cycle, quand il n’y a pas de grossesse.'),
  ],
});
