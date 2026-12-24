// SVT 4e, L13 : Les séismes et la structure du globe terrestre. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(13, 'Les séismes et la structure du globe terrestre', 'D’où viennent les séismes, et que nous apprennent-ils ?', {
  objectifs: ['Expliquer l’origine d’un séisme : faille, foyer, épicentre.', 'Distinguer intensité et magnitude et utiliser une échelle d’intensité.', 'Expliquer le sismographe et reconnaître les ondes P, S et L.', 'Utiliser la vitesse des ondes pour décrire la structure du globe.', 'Localiser les zones sismiques et citer des moyens de protection.'],
  prerequis: ['Les plaques et les volcans (leçon 11).', 'Vitesse = distance ÷ durée.', 'États solide et liquide.'],
  cours: [
    section('1. L’origine d’un séisme', `Un **séisme**, ou tremblement de terre, est une secousse brutale du sol.

Les plaques se déplacent de quelques centimètres par an. Les roches de leurs bords se déforment et accumulent de l’énergie, comme une règle que l’on plie. Un jour, elles **cassent** le long d’une **faille** et glissent d’un coup.

- Le **foyer** est le point de départ de la rupture, en profondeur.
- L’**épicentre** est le point de la surface à la verticale du foyer.

Après la secousse principale, de plus petites secousses se produisent : les **répliques**. Un séisme sous la mer peut provoquer un **tsunami**.`),
    section('2. Intensité et magnitude', `- La **magnitude** mesure l’**énergie libérée** au foyer. On la calcule à partir des enregistrements. Il n’y a **qu’une magnitude par séisme**. Un degré de plus correspond à environ **30 fois** plus d’énergie.
- L’**intensité** décrit les **effets** ressentis et les dégâts dans un lieu, de **I** à **XII** sur l’échelle **MSK**. Elle **change d’un lieu à l’autre** : elle diminue quand on s’éloigne de l’épicentre, et dépend du sol et des constructions.

| Intensité | Effets |
|---|---|
| I à III | presque rien, à peine senti |
| IV à V | objets qui tremblent, dormeurs réveillés |
| VI à VII | murs fissurés, enduits qui tombent |
| VIII à IX | maisons fragiles détruites, béton fissuré |
| X à XII | la plupart des bâtiments effondrés |`),
    section('3. Les ondes sismiques', `La rupture envoie des vibrations dans toutes les directions : les **ondes sismiques**. Un **sismographe** les enregistre : une lourde masse suspendue reste presque immobile pendant que le sol et le papier bougent. Le tracé est un **sismogramme**.

- **Ondes P** (premières) : les plus rapides. Elles **compriment et étirent** les roches. Elles traversent les solides **et** les liquides.
- **Ondes S** (secondes) : plus lentes. Elles **secouent de côté**. Elles ne traversent **que les solides**.
- **Ondes L** : elles suivent la surface, arrivent en dernier et font souvent le plus de dégâts.

Plus l’écart entre P et S est grand, plus l’épicentre est loin. Avec **trois stations**, on trouve l’épicentre.`),
    section('4. La structure du globe, les zones à risque et la protection', `La vitesse des ondes change avec la profondeur. Un **saut** brusque de vitesse marque une limite entre deux couches : une **discontinuité**.

- **Croûte** : environ 30 km sous les continents, 7 km sous les océans.
- **Manteau** : jusqu’à **2 900 km**, solide.
- **Noyau externe** : de 2 900 à **5 150 km**, **liquide**, car les ondes S n’y passent pas.
- **Noyau interne** : jusqu’au centre, à **6 370 km**, solide.

La croûte et le haut du manteau forment la **lithosphère**, rigide (environ 100 km). Elle est découpée en plaques posées sur l’**asthénosphère**, solide mais déformable.

Les séismes sont fréquents **au bord des plaques** : tour du Pacifique, Himalaya, Méditerranée. Le Sénégal, loin des bords, est peu touché.

**Se protéger** : construire **parasismique** ; pendant la secousse, s’abriter sous une table solide, loin des vitres, ou s’éloigner des murs si l’on est dehors ; après, sortir calmement, couper le gaz, s’attendre à des répliques ; près de la mer, monter sur une hauteur.`),
  ],
  essentiel: [
    retenir('definition', 'Foyer et épicentre', 'Foyer : départ de la rupture, en profondeur. Épicentre : point de la surface à sa verticale.'),
    retenir('propriete', 'Magnitude et intensité', 'La magnitude mesure l’énergie (une seule valeur) ; l’intensité décrit les effets (elle varie selon le lieu).'),
    retenir('propriete', 'Ondes S', 'Elles ne traversent pas les liquides : c’est la preuve que le noyau externe est liquide.'),
  ],
  visualisations: [
    ordre('Du centre à la surface', 'Range les couches du globe en partant du centre.', ['Noyau interne', 'Noyau externe', 'Manteau inférieur', 'Asthénosphère', 'Lithosphère']),
    tri('Quelle onde ?', 'Associe chaque propriété à une onde sismique.', [['p', 'Ondes P'], ['s', 'Ondes S'], ['l', 'Ondes L']], [
      ['Arrive la première', 'p', 'P comme premières : ce sont les plus rapides.'],
      ['Ne traverse pas les liquides', 's', 'Un liquide ne résiste pas à une secousse de côté.'],
      ['Se déplace le long de la surface', 'l', 'Elle fait souvent le plus de dégâts.'],
      ['Comprime et étire les roches', 'p', 'Comme un ressort que l’on pousse.'],
      ['Arrive en deuxième', 's', 'S comme secondes.'],
    ]),
  ],
  exemples: [
    exemple('Trouver une distance', 'Une onde P avance à 6 km/s et une onde S à 3,5 km/s. Une station est à 210 km de l’épicentre. Calcule les temps d’arrivée et leur écart.', ['Onde P : 210 ÷ 6 = 35 s.', 'Onde S : 210 ÷ 3,5 = 60 s.', 'Écart : 60 − 35 = 25 s.'], 'L’onde S arrive 25 s après l’onde P. À une distance double, l’écart serait double.'),
    exemple('Estimer une intensité', 'Un journal raconte : « À l’épicentre, les maisons en terre se sont effondrées et des immeubles sont fissurés. À 100 km, des murs ont des fissures. » Donne deux intensités.', ['Maisons fragiles détruites, béton fissuré : VIII à IX.', 'Murs fissurés : VI à VII.'], 'L’intensité passe de VIII à IX à l’épicentre à VI à VII à 100 km. La magnitude, elle, est la même.'),
  ],
  exercices: [
    choix(1, 'Le point de départ de la rupture, en profondeur, s’appelle :', ['l’épicentre', 'le foyer', 'le cratère'], 1, 'C’est le **foyer** ; l’épicentre est en surface.'),
    choix(1, 'Quelles ondes arrivent les premières à une station ?', ['les ondes P', 'les ondes S', 'les ondes L'], 0, 'Les ondes **P** sont les plus rapides.'),
    nombre(2, 'Une onde S se déplace à 3,5 km/s. Combien de secondes met-elle pour parcourir 140 km ?', 40, 's', '140 ÷ 3,5 = 40.', 'Elle met **40 s**.'),
    libre(2, 'Un journaliste annonce : « Le séisme avait une magnitude de 6 à l’épicentre et de 4 dans la ville voisine. » Corrige la phrase.', 'Un séisme n’a qu’**une** magnitude.', 'C’est l’**intensité** qui diminue avec la distance. On peut dire : « Séisme de magnitude 6 ; intensité VIII à l’épicentre et V dans la ville voisine » (valeurs d’exemple).'),
    libre(3, 'Imagine une planète où les ondes S arrivent partout, même de l’autre côté du globe. Que peut-on dire de son noyau ? Compare avec la Terre.', 'Les ondes S ont traversé toute la planète : il n’y a pas de couche **liquide** complète à l’intérieur.', 'Sur Terre, elles sont arrêtées à 2 900 km par le noyau externe liquide.'),
  ],
  questions: [
    qr('Pourquoi deux séismes de même magnitude peuvent-ils faire des dégâts très différents ?', 'La profondeur du foyer, la distance des villes, le sol et la solidité des constructions changent l’intensité.'),
    qr('Peut-on prévoir la date d’un séisme ?', 'Non. On connaît les zones à risque, mais pas le jour ni l’heure. On se protège donc à l’avance.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Chercher un épicentre et explorer le globe',
    objectif: 'Lire des sismogrammes, puis utiliser les ondes pour trouver les couches de la Terre.',
    consignes: ['Dans l’atelier 3D, pousse les roches jusqu’à la rupture.', 'Enregistre les ondes dans trois stations et nomme-les.', 'Compare les ondes P et S dans un solide et un liquide.', 'Estime l’intensité dans trois villes.', 'Déplace la sonde dans le globe et note les limites.'],
    questions: [qr('Pourquoi faut-il trois stations ?', 'Chaque station donne un cercle ; deux cercles se coupent en deux points, le troisième choisit le bon.'), qr('À quelle profondeur les ondes S disparaissent-elles ?', 'À environ 2 900 km, à l’entrée du noyau externe.')],
  },
  fiche: {
    titre: 'TP : modéliser les ondes et situer un épicentre',
    objectifs: ['Modéliser une onde P et une onde S avec un ressort.', 'Situer un épicentre avec trois cercles.'],
    prerequis: ['Ondes P et S (cours, partie 3).', 'Tracer un cercle avec une échelle.'],
    problematique: 'Comment retrouve-t-on le lieu d’un séisme sans y être ?',
    hypotheses: ['L’écart entre les ondes P et S dépend de la distance.', 'Trois stations suffisent à trouver l’épicentre.'],
    materiel: { virtuel: ['Atelier 3D « D’où viennent les séismes, et que nous apprennent-ils ? » : faille, sismographe, ondes, villes, globe, carte.'], reel: ['Un long ressort souple ou une corde', 'Compas, règle, carte simplifiée au dos de la fiche'] },
    securite: ['Tenir fermement les deux bouts du ressort : lâché, il peut blesser.', 'Dégager les tables et rester à distance pendant le mouvement.'],
    protocole: ['À deux, tendre le ressort sur le sol.', 'Pousser puis tirer un bout dans le sens du ressort : c’est une onde P.', 'Secouer un bout sur le côté : c’est une onde S.', 'Dans l’atelier, relever la distance de l’épicentre pour les trois stations.', 'Sur la carte, tracer les trois cercles et marquer leur point commun.'],
    tableau: tableau('Distance de l’épicentre', ['Station', 'Écart S − P (s)', 'Distance (km)', 'Rayon sur la carte (cm)'], ['Nord', 'Est', 'Sud'], ['Plus l’écart est grand, plus la distance est grande.', 'Avec 8,4 km par seconde d’écart, un écart de 25 s donne 210 km.', 'Les trois cercles se coupent à l’épicentre.']),
    observations: ['Décris le mouvement d’une spire dans chaque cas.', 'Note l’ordre d’arrivée des ondes.'],
    questions: [qr('Pourquoi la masse du sismographe est-elle lourde ?', 'Lourde et suspendue, elle reste presque immobile quand le sol bouge : c’est le papier qui se déplace.'), qr('Que se passerait-il avec deux stations seulement ?', 'Il resterait deux points possibles.')],
    conclusion: 'L’écart entre l’arrivée des ondes P et S donne la distance de l’épicentre. Trois stations permettent de le situer. Le trajet des ondes renseigne aussi sur l’intérieur de la Terre.',
    criteres: ['Les cercles respectent l’échelle.', 'Les ondes P et S sont bien distinguées.'],
  },
  quiz: [
    quiz('L’intensité d’un séisme :', ['est la même partout', 'varie selon le lieu', 'se mesure en mètres'], 1, 'Elle décrit les effets dans un lieu donné.'),
    quiz('Le noyau externe de la Terre est :', ['solide', 'liquide', 'gazeux'], 1, 'Les ondes S ne le traversent pas.'),
    quiz('Pendant un séisme, à l’intérieur, il faut :', ['courir dans l’escalier', 's’abriter sous une table solide', 'se mettre à la fenêtre'], 1, 'On se protège des objets et des morceaux qui tombent.'),
  ],
});
