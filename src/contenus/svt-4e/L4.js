// SVT 4e, L4 : La circulation et le rôle du sang. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(4, 'La circulation et le rôle du sang', 'Voyage au cœur du sang', {
  objectifs: ['Repérer les organes de l’appareil circulatoire : cœur, artères, veines, capillaires.', 'Expliquer le fonctionnement du cœur.', 'Décrire le trajet du sang dans la petite et la grande circulation.', 'Donner les rôles du sang.'],
  prerequis: ['La composition du sang (leçon 3).', 'L’absorption intestinale (leçon 2).', 'Les échanges de gaz dans les poumons (5e).'],
  cours: [
    section('1. Les organes de la circulation', `- Le **cœur** est un muscle creux, gros comme le poing. Une cloison sépare le côté droit du côté gauche. Chaque côté a une **oreillette** en haut et un **ventricule** en bas.
- Les **artères** emportent le sang **du cœur vers les organes**. Leur paroi est épaisse et élastique.
- Les **veines** ramènent le sang **des organes vers le cœur**. Leur paroi est plus mince ; beaucoup contiennent des valvules qui empêchent le sang de redescendre.
- Les **capillaires** sont des vaisseaux très fins qui relient les artères aux veines. Leur paroi très mince laisse passer les échanges.`),
    section('2. Un battement de cœur', `Au repos, le cœur bat environ **70 fois par minute**. Chaque battement a trois temps :
1. les **oreillettes se contractent** et finissent de remplir les ventricules ;
2. les **ventricules se contractent** et chassent le sang dans les artères ;
3. le cœur **se relâche** et se remplit à nouveau.

Les **valvules** s’ouvrent dans un seul sens : le sang ne revient pas en arrière. Leur fermeture fait le bruit « poum-tac ». Le ventricule gauche a une paroi plus épaisse, car il envoie le sang dans tout le corps.`),
    section('3. Le trajet du sang : deux circulations', `**Petite circulation**, ou circulation pulmonaire : ventricule **droit** → artère pulmonaire → **poumons** → veines pulmonaires → oreillette **gauche**. Le sang prend du dioxygène et laisse du dioxyde de carbone.

**Grande circulation**, ou circulation générale : ventricule **gauche** → aorte → **organes** → veines caves → oreillette **droite**. Le sang donne du dioxygène et prend du dioxyde de carbone.

Pour faire un tour complet, le sang passe donc **deux fois** par le cœur. Le sang riche en dioxygène est rouge vif ; le sang pauvre en dioxygène est rouge sombre. Le bleu des schémas est un code.`),
    section('4. Les rôles du sang', `- **Transport des gaz** : dioxygène des poumons vers les organes, dioxyde de carbone des organes vers les poumons.
- **Transport des nutriments** : de l’intestin grêle vers tous les organes.
- **Transport des déchets** : l’urée va jusqu’aux reins, qui la rejettent dans l’urine.
- **Transport des hormones**, qui commandent certains organes à distance.
- **Défense** contre les microbes, par les leucocytes.
- **Répartition de la chaleur** dans le corps.

À l’effort, le cœur bat plus vite et envoie plus de sang vers les muscles.`),
  ],
  essentiel: [
    retenir('definition', 'Artère et veine', 'Une artère part du cœur ; une veine revient au cœur.'),
    retenir('propriete', 'Double circulation', 'Côté droit vers les poumons, côté gauche vers les autres organes : le sang passe deux fois par le cœur à chaque tour.'),
    retenir('formule', 'Débit du cœur', 'Débit (L/min) = volume chassé à chaque battement (L) × nombre de battements par minute.'),
  ],
  visualisations: [
    ordre('Un tour complet', 'Pars du ventricule droit et remets le trajet dans l’ordre.', ['Ventricule droit', 'Artère pulmonaire', 'Poumons', 'Veines pulmonaires', 'Oreillette gauche', 'Ventricule gauche', 'Aorte', 'Organes', 'Veines caves', 'Oreillette droite'], true),
    tri('Artère, veine ou capillaire ?', 'Associe chaque description à un type de vaisseau.', [['artere', 'Artère'], ['veine', 'Veine'], ['capillaire', 'Capillaire']], [
      ['Paroi épaisse et élastique', 'artere', 'Elle résiste à la pression du cœur.'],
      ['Contient des valvules', 'veine', 'Elles empêchent le sang de redescendre dans les jambes.'],
      ['Vaisseau très fin, lieu des échanges', 'capillaire', 'Sa paroi n’a qu’une couche de cellules.'],
      ['L’aorte', 'artere', 'Elle part du ventricule gauche.'],
      ['La veine cave', 'veine', 'Elle arrive à l’oreillette droite.'],
      ['On y sent le pouls', 'artere', 'La paroi se gonfle à chaque battement.'],
    ]),
  ],
  exemples: [
    exemple('Calculer le débit du cœur', 'Au repos, un cœur chasse 70 mL de sang par battement et bat 70 fois par minute. Calcule son débit en litres par minute.', ['En une minute : 70 × 70 = 4 900 mL.', '4 900 ÷ 1 000 = 4,9 L.'], 'Le débit est d’environ 5 L/min : en une minute, tout le sang du corps passe dans le cœur.'),
    exemple('Suivre une molécule de glucose', 'Une molécule de glucose entre dans le sang au niveau de l’intestin. Quel trajet fait-elle pour nourrir un muscle de la jambe ?', ['Veine de l’intestin, foie, veine cave, oreillette et ventricule droits.', 'Artère pulmonaire, poumons, veines pulmonaires.', 'Oreillette et ventricule gauches, aorte, artère de la jambe, capillaires du muscle.'], 'Le glucose traverse le cœur deux fois et passe par les poumons avant d’arriver au muscle.'),
  ],
  exercices: [
    choix(1, 'Quel vaisseau part du ventricule gauche ?', ['l’artère pulmonaire', 'la veine cave', 'l’aorte', 'la veine pulmonaire'], 2, 'L’**aorte** distribue le sang à tous les organes.'),
    choix(1, 'Les échanges entre le sang et les organes se font dans :', ['les artères', 'les capillaires', 'les veines'], 1, 'La paroi très fine des **capillaires** laisse passer les gaz et les nutriments.'),
    nombre(2, 'Un cœur bat 75 fois par minute. Combien de fois bat-il en une heure ?', 4500, 'battements', '75 × 60 = 4 500.', 'Le cœur bat **4 500 fois** par heure, sans jamais se reposer longtemps.'),
    libre(2, 'Une élève dit : « Toutes les artères contiennent du sang riche en dioxygène. » Trouve le vaisseau qui prouve le contraire.', 'L’**artère pulmonaire** part du cœur droit, donc c’est une artère, mais elle contient du sang pauvre en dioxygène.', 'Une artère se reconnaît à son sens (elle part du cœur), pas à la couleur du sang.'),
    libre(3, 'Un bébé naît avec un trou dans la cloison qui sépare les deux ventricules. Quelle conséquence peut-on prévoir pour ses organes ?', 'Le sang riche et le sang pauvre en dioxygène se mélangent en partie.', 'Les organes reçoivent moins de dioxygène, ou le cœur doit travailler davantage : le bébé se fatigue vite. Cette malformation peut s’opérer.'),
  ],
  questions: [
    qr('Pourquoi la paroi du ventricule gauche est-elle plus épaisse que celle du ventricule droit ?', 'Le ventricule gauche envoie le sang dans tout le corps ; le droit seulement vers les poumons, tout proches.'),
    qr('Que se passerait-il si une valvule fermait mal ?', 'Une partie du sang reviendrait en arrière et le cœur se fatiguerait davantage.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Mesurer son pouls au repos et à l’effort',
    objectif: 'Montrer que le cœur s’adapte à l’effort.',
    consignes: ['Dans l’atelier 3D, ouvre le cœur et suis une goutte de sang.', 'Compare les débits au repos et à l’effort.', 'Mesure ensuite ton propre pouls, au repos puis après un effort.'],
    questions: [qr('Où sens-tu ton pouls ?', 'Au poignet ou au cou, là où une artère passe près de la peau.'), qr('Pourquoi le pouls ralentit-il après quelques minutes de repos ?', 'Les muscles ont besoin de moins de dioxygène.')],
  },
  fiche: {
    titre: 'TP : le pouls au repos et après l’effort',
    objectifs: ['Mesurer une fréquence cardiaque.', 'Représenter son évolution pendant et après un effort.'],
    prerequis: ['Le rôle du cœur et des artères (cours, parties 1 et 2).'],
    problematique: 'Comment le cœur répond-il aux besoins des muscles pendant un effort ?',
    hypotheses: ['Le cœur bat plus vite pendant l’effort.', 'Il revient à son rythme de repos en quelques minutes.'],
    materiel: { virtuel: ['Atelier 3D « Voyage au cœur du sang » : cœur ouvert, circulation, échanges.'], reel: ['Une montre ou un chronomètre', 'Une feuille quadrillée'] },
    securite: ['Un élève malade du cœur, asthmatique ou drépanocytaire ne fait pas l’effort : il chronomètre.', 'S’arrêter tout de suite en cas de vertige ou de douleur.'],
    protocole: ['Assis au calme, poser deux doigts sur le poignet et compter les battements pendant 15 secondes.', 'Multiplier par 4 pour obtenir le nombre de battements par minute.', 'Faire 30 flexions, puis mesurer tout de suite.', 'Mesurer à nouveau après 1, 2, 3 et 5 minutes de repos.', 'Tracer la courbe de la fréquence en fonction du temps.'],
    tableau: tableau('Fréquence cardiaque', ['Moment', 'Battements en 15 s', 'Battements par minute'], ['Repos', 'Juste après l’effort', 'Après 1 min', 'Après 2 min', 'Après 3 min', 'Après 5 min'], ['Au repos : souvent entre 60 et 100 battements par minute.', 'Après l’effort : nettement plus, puis retour progressif au repos.']),
    observations: ['Compare ta courbe à celle d’un camarade.', 'Note aussi ce que fait ta respiration.'],
    questions: [qr('Pourquoi la fréquence augmente-t-elle ?', 'Les muscles consomment plus de dioxygène et de glucose : le cœur leur envoie plus de sang.'), qr('Pourquoi ne pas mesurer avec le pouce ?', 'Le pouce a son propre pouls : on risque de le compter à la place de l’autre.')],
    conclusion: 'À l’effort, le cœur bat plus vite et envoie plus de sang aux muscles, qui reçoivent plus de dioxygène et de nutriments. Au repos, il revient peu à peu à son rythme habituel.',
    criteres: ['Les mesures sont bien converties en battements par minute.', 'La courbe a un titre, des axes nommés et des unités.'],
  },
  quiz: [
    quiz('Une veine est un vaisseau qui :', ['part du cœur', 'revient au cœur', 'contient toujours du sang bleu'], 1, 'Le bleu des schémas est seulement un code.'),
    quiz('La petite circulation passe par :', ['les poumons', 'le cerveau', 'les reins'], 0, 'C’est la circulation pulmonaire.'),
    quiz('Les valvules du cœur servent à :', ['fabriquer du sang', 'empêcher le sang de revenir en arrière', 'réchauffer le sang'], 1, 'Elles ne s’ouvrent que dans un sens.'),
  ],
});
