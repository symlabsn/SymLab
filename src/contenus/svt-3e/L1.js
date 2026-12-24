// SVT 3e, L1 : Le fonctionnement du système nerveux. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(1, 'Le fonctionnement du système nerveux', 'Du stimulus à la réponse', {
  objectifs: [
    'Distinguer un acte volontaire et un réflexe.',
    'Relier un stimulus, un récepteur, un organe des sens et une réponse.',
    'Interpréter des expériences pour trouver les éléments de l’arc réflexe et le sens du message nerveux.',
    'Localiser des aires sensitives et motrices du cerveau à partir de lésions et de stimulations.',
    'Citer des comportements qui protègent le système nerveux.',
  ],
  prerequis: ['Les cinq sens et leurs organes.', 'Un muscle se contracte et tire sur un os.', 'Tissu, organe, cellule (6e et 4e).'],
  cours: [
    section('1. Réagir à son environnement', `Un klaxon retentit : tu tournes la tête. Une épine te pique : ton pied se lève. Dans les deux cas, un changement autour de toi, le **stimulus**, a provoqué une **réponse**.

**Acte volontaire** : tu décides. Lever le doigt, écrire, tirer dans un ballon. On peut le retarder, le changer ou y renoncer.

**Réflexe** : la réponse part sans décision. Retirer la main d’une marmite brûlante, éternuer, fermer les paupières devant un insecte. Elle est **rapide**, **involontaire** et **toujours la même** pour un même stimulus.

Certains réflexes existent dès la naissance : ce sont des **réflexes innés**, comme la tétée du nourrisson. D’autres viennent avec l’expérience : ce sont des **réflexes acquis**, comme saliver en voyant une mangue verte au sel et au piment.`),
    section('2. Du stimulus au récepteur', `Chaque organe des sens contient des **récepteurs** : des cellules sensibles à un seul type de stimulus.

| Sens | Stimulus | Organe | Récepteurs placés dans |
|---|---|---|---|
| Vue | lumière | œil | la rétine |
| Audition | son | oreille | l’oreille interne |
| Toucher | contact, chaleur, froid, douleur | peau | le derme et l’épiderme |
| Goût | substances dissoutes | langue | les papilles |
| Odorat | substances de l’air | nez | le haut des fosses nasales |

Quand le stimulus est assez fort, le récepteur fait naître un **message nerveux**. Ce message est de nature électrique et chimique. Le récepteur traduit donc la lumière, le son ou la pression en un langage que le système nerveux comprend.`),
    section('3. Les organes du système nerveux', `- L’**encéphale**, dans le crâne : cerveau, cervelet et tronc cérébral.
- La **moelle épinière**, dans la colonne vertébrale.
- Les **nerfs**, qui relient ces centres à tous les organes.

L’encéphale et la moelle épinière sont les **centres nerveux** : ils reçoivent les messages, les traitent et envoient des ordres. Les nerfs sont des **conducteurs**.

Un nerf est un paquet de milliers de **fibres nerveuses**, comme un câble qui contient de nombreux fils. Chaque fibre est le long prolongement d’une cellule nerveuse, le **neurone**.

Dans un nerf, le message avance vite, souvent de 30 à 100 mètres par seconde dans les grosses fibres. À 50 m/s, il parcourt un mètre en 20 millisecondes.`),
    section('4. Message sensitif et message moteur', `| | Message sensitif | Message moteur |
|---|---|---|
| Va de | récepteur | centre nerveux |
| Vers | centre nerveux | effecteur |
| Il porte | une information | un ordre |

L’**effecteur** est l’organe qui répond : un muscle ou une glande.

La plupart des nerfs sont **mixtes** : ils contiennent des fibres sensitives et des fibres motrices côte à côte. Près de la moelle épinière, elles se séparent :
- la **racine dorsale** (postérieure) porte un petit renflement, le ganglion : elle amène les messages **sensitifs** ;
- la **racine ventrale** (antérieure) fait sortir les messages **moteurs**.

Dans chaque fibre du corps, le message ne circule que dans un seul sens.`),
    section('5. L’arc réflexe', `Des chercheurs ont étudié le retrait de la patte d’une grenouille dont le cerveau était mis hors service. Voici ce que l’atelier reconstitue :

| Changement | Pincement de la patte gauche | Conclusion |
|---|---|---|
| aucun | la patte se plie | le cerveau n’est pas nécessaire |
| peau endormie à l’éther | rien | la peau contient les récepteurs |
| nerf gauche coupé | rien | le nerf conduit le message |
| moelle épinière détruite | rien | la moelle est le centre nerveux |

Avec le nerf coupé, on excite chaque bout. Côté patte, les muscles se contractent : des fibres **motrices** vont vers le muscle. Côté moelle, l’autre patte répond : des fibres **sensitives** vont vers la moelle.

On appelle **arc réflexe** le trajet du message dans un réflexe :

**récepteur → fibres sensitives → moelle épinière → fibres motrices → effecteur.**

Si un seul des cinq éléments manque, le réflexe disparaît. Le cerveau est averti, mais après : on lève le pied avant de sentir la douleur.`),
    section('6. L’acte volontaire et les aires du cerveau', `Pour tirer dans un ballon, le message part de la rétine et suit le nerf optique jusqu’au **cerveau**. Le cerveau analyse et décide. L’ordre descend dans la moelle épinière, sort par un nerf et contracte les muscles.

La surface plissée du cerveau s’appelle le **cortex**. Des malades et des expériences ont permis d’en dresser la carte :
- une **lésion** de l’aire motrice de la main paralyse la main, alors que ses muscles et ses nerfs sont sains ;
- une petite **stimulation** électrique de la même aire fait bouger la main ;
- l’**imagerie** montre les zones actives quand la personne lit, écoute ou parle.

**Aires motrices** : en avant du sillon central ; elles commandent les mouvements. **Aires sensitives** : la sensibilité de la peau juste en arrière de ce sillon, la vue tout à l’arrière, l’audition sur le côté.

Les trajets se croisent : l’hémisphère **gauche** commande et ressent la moitié **droite** du corps.`),
    section('7. Comparer et protéger', `| | Réflexe inné | Acte volontaire |
|---|---|---|
| Stimulus | nécessaire | pas toujours nécessaire |
| Centre | moelle épinière ou tronc cérébral | cortex du cerveau |
| Réponse | rapide, prévisible | plus lente, peut changer |
| Points communs | message nerveux, nerfs, effecteurs | message nerveux, nerfs, effecteurs |

**Protéger son système nerveux** :
- dormir assez : environ 8 à 10 heures par nuit pour un adolescent ;
- refuser l’alcool, le tabac, le cannabis et les autres drogues : ils ralentissent ou dérèglent les messages, et rendent dépendant ;
- ne pas prendre de médicament sans avis médical ;
- porter un casque à moto, attacher sa ceinture : une moelle épinière coupée ne se répare pas ;
- éviter le bruit trop fort et les longues heures d’écran.

La fatigue, l’alcool et le téléphone allongent le **temps de réaction** : à 50 km/h, une seconde de retard fait parcourir environ 14 mètres de plus.`),
    section('8. Méthode et erreurs fréquentes', `**Interpréter une expérience** : 1) dire ce qui change par rapport au témoin ; 2) comparer les résultats ; 3) conclure sur le rôle de l’élément qu’on a supprimé.

**Tracer un schéma fonctionnel** : une case par organe, dans l’ordre du trajet ; une flèche bleue pour le message sensitif, une flèche rouge pour le message moteur ; un titre.

**À ne pas confondre**
- « Le muscle reçoit la douleur » : non, le récepteur est dans la peau ; le muscle est l’effecteur.
- « Le cerveau commande tous les mouvements » : non, le retrait du pied est commandé par la moelle épinière.
- « L’œil voit » : l’œil reçoit la lumière, c’est le cerveau qui voit.
- « L’hémisphère gauche commande le côté gauche » : non, les trajets se croisent.
- Un **nerf** n’est pas un **neurone** : le nerf est un organe fait de milliers de fibres.`),
  ],
  essentiel: [
    retenir('definition', 'Récepteur, centre, effecteur', 'Le récepteur capte le stimulus, le centre nerveux traite le message, l’effecteur répond.'),
    retenir('propriete', 'Deux messages', 'Le message sensitif va du récepteur au centre nerveux ; le message moteur va du centre à l’effecteur.'),
    retenir('definition', 'Arc réflexe', 'Récepteur, fibres sensitives, moelle épinière, fibres motrices, effecteur.'),
    retenir('propriete', 'Réflexe ou acte volontaire', 'Le réflexe est rapide, involontaire et prévisible ; l’acte volontaire est décidé par le cerveau.'),
    retenir('propriete', 'Aires du cerveau', 'Les aires motrices commandent les mouvements, les aires sensitives reçoivent les sensations ; chaque hémisphère s’occupe de la moitié opposée du corps.'),
  ],
  visualisations: [
    labo('reaction', 'Mesure ton temps de réaction', 'Fais cinq essais reposé, puis cinq essais pendant qu’un camarade te parle. Compare les moyennes.'),
    labo('freinage', 'La chèvre sur la route', 'Trouve la vitesse la plus grande qui permet d’éviter la chèvre pour un conducteur reposé, puis pour un conducteur qui a bu.'),
    ordre('Le pied et l’épine', 'Remets dans l’ordre le trajet du message pendant le réflexe.', ['Les récepteurs de la peau sont excités', 'Les fibres sensitives conduisent le message', 'La moelle épinière traite le message', 'Les fibres motrices conduisent l’ordre', 'Les muscles de la cuisse se contractent']),
    tri('Réflexe ou acte volontaire ?', 'Classe chaque comportement.', [['reflexe', 'Réflexe'], ['volontaire', 'Acte volontaire']], [
      ['Éternuer dans la poussière', 'reflexe', 'On ne le décide pas.'],
      ['Lever le doigt pour répondre', 'volontaire', 'On peut choisir de ne pas le faire.'],
      ['La pupille se ferme en plein soleil', 'reflexe', 'L’iris réagit seul à la lumière.'],
      ['Retirer la main d’une marmite brûlante', 'reflexe', 'La main part avant la douleur.'],
      ['Plonger pour arrêter un penalty', 'volontaire', 'Le gardien analyse et décide, même si c’est très rapide.'],
      ['Saliver devant un plat que l’on aime', 'reflexe', 'C’est un réflexe acquis : il vient de l’expérience.'],
    ]),
  ],
  exemples: [
    exemple('Suivre le message', 'Fatou touche un fer à repasser brûlant et retire la main. Donne le trajet du message nerveux.', ['Stimulus : la chaleur. Récepteurs : dans la peau de la main.', 'Le message sensitif suit les fibres sensitives du nerf jusqu’à la moelle épinière.', 'La moelle envoie un message moteur par les fibres motrices du nerf.', 'Effecteur : les muscles du bras se contractent.'], 'Peau, nerf (fibres sensitives), moelle épinière, nerf (fibres motrices), muscles du bras : c’est un arc réflexe.'),
    exemple('Trouver l’organe malade', 'Après un accident, M. Diop ne sent plus et ne bouge plus ses deux jambes. Ses muscles, ses nerfs et son cerveau sont sains. Où est la lésion ?', ['Les deux jambes sont touchées, pour la sensibilité et pour le mouvement.', 'Les messages sensitifs n’arrivent plus au cerveau, les ordres n’arrivent plus aux jambes.', 'L’organe par lequel passent tous ces messages est la moelle épinière.'], 'La moelle épinière est coupée ou écrasée au niveau du dos : c’est une paraplégie.'),
    exemple('Calculer une distance de réaction', 'Une moto roule à 54 km/h. Le conducteur réagit en 1 s. Quelle distance parcourt-elle avant qu’il ne freine ?', ['54 km/h : on divise par 3,6. 54 ÷ 3,6 = 15 m/s.', 'Distance pendant 1 s : 15 × 1 = 15 m.'], 'La moto avance de 15 m avant même de commencer à freiner. Avec un temps de réaction de 2 s, ce serait 30 m.'),
  ],
  exercices: [
    choix(1, 'Le message moteur va :', ['du récepteur au centre nerveux', 'du centre nerveux à l’effecteur', 'de l’effecteur au récepteur'], 1, 'Il porte l’**ordre** donné par le centre nerveux jusqu’au muscle ou à la glande.'),
    choix(1, 'Dans le réflexe de retrait du pied, le centre nerveux est :', ['la moelle épinière', 'le cerveau', 'le muscle'], 0, 'La **moelle épinière** commande la réponse sans attendre le cerveau.'),
    choix(1, 'Quelle liste ne contient que des effecteurs ?', ['rétine, peau, muscle', 'muscle, glande salivaire, iris', 'langue, oreille, muscle'], 1, 'L’iris est un petit muscle, la glande salivaire fabrique la salive : ils **répondent**.', 'La rétine, la peau, l’oreille et la langue portent des récepteurs.'),
    nombre(1, 'Un message nerveux parcourt 1 m à 50 m/s. Combien de millisecondes met-il ?', 20, 'ms', '1 ÷ 50 = 0,02 s.', '0,02 s, c’est **20 ms**.'),
    libre(1, 'Donne le stimulus, l’organe des sens et le récepteur pour : a) entendre l’appel du muezzin ; b) sentir l’odeur du thiéboudienne.', 'a) Stimulus : le son ; organe : l’oreille ; récepteurs : dans l’oreille interne.', 'b) Stimulus : des substances de l’air ; organe : le nez ; récepteurs : en haut des fosses nasales.'),
    choix(2, 'Une lésion de l’aire de la vue rend aveugle une personne dont les yeux sont sains. On en déduit que :', ['l’œil ne sert à rien', 'c’est le cerveau qui interprète les messages venus des yeux', 'le nerf optique est coupé'], 1, 'L’œil capte la lumière et envoie un message ; l’**image se forme dans le cerveau**.'),
    libre(2, 'Le nerf de la patte gauche d’une grenouille est coupé. On excite le bout relié à la patte : la patte se plie. Que montre ce résultat ?', 'Le nerf contient des fibres qui conduisent le message vers les muscles : des **fibres motrices**.', 'Les muscles sont en bon état, et ils n’ont pas besoin du centre nerveux pour se contracter si on excite leur nerf.'),
    nombre(2, 'Une voiture roule à 72 km/h, soit 20 m/s. Le conducteur, qui a bu, réagit en 1,5 s. Quelle distance parcourt-il avant de freiner ?', 30, 'm', '20 × 1,5 = 30.', 'La voiture parcourt **30 m** sans freiner ; reposé, avec 1 s, il aurait parcouru 20 m.'),
    libre(2, 'Compare un réflexe inné et un acte volontaire : donne deux points communs et trois différences.', 'Points communs : des messages nerveux circulent dans des nerfs ; un effecteur répond.', 'Différences : le réflexe est involontaire, plus rapide et toujours identique ; son centre est la moelle épinière ou le tronc cérébral, et non le cortex.'),
    libre(3, 'On stimule un point du cortex de l’hémisphère droit d’un patient éveillé pendant une opération : sa main gauche bouge. Explique, puis prévois l’effet d’une lésion au même endroit.', 'Ce point appartient à l’aire motrice de la main. Chaque hémisphère commande la moitié opposée du corps : le droit commande la main gauche.', 'Une lésion au même endroit empêcherait le patient de bouger la main gauche, mais il sentirait encore qu’on la touche.'),
    libre(3, 'Sur une grenouille au cerveau hors service, on pince la patte droite : elle se plie. On détruit la moelle épinière : elle ne se plie plus. On excite alors directement le nerf : elle se plie. Tire une conclusion de chaque essai.', 'Essai 1 : le cerveau n’est pas nécessaire à ce réflexe.', 'Essai 2 : la moelle épinière est le centre nerveux indispensable.', 'Essai 3 : le nerf et le muscle fonctionnent encore ; seul le centre manque.'),
    libre(3, 'Un chauffeur de car rapide dit : « Un verre d’alcool ne change rien, je freine toujours aussi vite. » Réponds-lui avec deux arguments scientifiques et propose une règle.', 'L’alcool ralentit le traitement du message par le cerveau : le temps de réaction augmente.', 'Pendant ce temps le véhicule garde sa vitesse, donc la distance d’arrêt augmente ; à 72 km/h, une demi-seconde de plus fait 10 m.', 'Règle : ne jamais conduire après avoir bu, même un seul verre.'),
  ],
  questions: [
    qr('Pourquoi levons-nous le pied avant d’avoir mal ?', 'La moelle épinière commande le mouvement dès l’arrivée du message. Le message qui donne la douleur doit encore monter jusqu’au cerveau et y être traité.'),
    qr('À quoi servent les réflexes ?', 'La plupart protègent le corps : ils évitent une brûlure, une chute ou un choc dans l’œil sans perdre de temps à réfléchir.'),
    qr('Que se passe-t-il si un nerf est coupé au poignet ?', 'La zone reliée à ce nerf ne sent plus et ses muscles ne bougent plus. Un nerf peut repousser lentement s’il est bien recousu ; la moelle épinière, non.'),
    qr('Pourquoi peut-on retenir un éternuement un instant ?', 'Le cerveau reçoit aussi l’information et peut freiner certains réflexes, mais il ne les déclenche pas.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Du stimulus à la réponse',
    objectif: 'Suivre un message nerveux, trouver les organes nécessaires à un réflexe et explorer les aires du cerveau.',
    consignes: ['Poste 1 : déroule le film de l’épine puis celui du ballon, et trace les deux trajets.', 'Poste 2 : pince la patte de la grenouille témoin, puis supprime un seul élément à chaque essai.', 'Poste 3 : stimule des aires du cerveau, lance l’imagerie, puis trouve la zone abîmée d’un patient.'],
    questions: [qr('Pourquoi garder une grenouille témoin ?', 'Pour être sûr que la réponse change à cause de l’élément supprimé, et pas pour une autre raison.'), qr('Quel trajet est le plus long : l’épine ou le ballon ?', 'Celui du ballon : il passe par le cerveau, qui analyse et décide.')],
  },
  fiche: {
    titre: 'TP : du stimulus à la réponse',
    objectifs: ['Établir le trajet du message dans un réflexe.', 'Interpréter des expériences de suppression et de stimulation.', 'Localiser des aires du cerveau.'],
    prerequis: ['Récepteur, nerf, centre nerveux, effecteur (cours, parties 2 à 4).'],
    problematique: 'Quels organes faut-il pour qu’un stimulus provoque une réponse ?',
    hypotheses: ['Le cerveau commande tous les mouvements.', 'La moelle épinière peut commander certains mouvements seule.'],
    materiel: { virtuel: ['Atelier 3D « Du stimulus à la réponse » : élève transparent, grenouille, stimulateur, maquette du cerveau, imagerie.'], reel: ['Une chaise haute, une règle, un chronomètre ou un téléphone', 'Une lampe de poche faible pour observer la pupille'] },
    securite: ['Aucune expérience sur un animal vivant en classe.', 'Pour la pupille, utiliser une lampe faible et jamais le Soleil ni un laser.', 'Pour le réflexe du genou, frapper doucement avec le bord de la main.'],
    protocole: ['Au poste 1, avancer le film image par image et noter le temps de chaque étape.', 'Tracer le trajet du réflexe, puis celui de l’acte volontaire.', 'Au poste 2, faire l’essai témoin.', 'Endormir la peau, puis couper le nerf, puis détruire la moelle, en repartant chaque fois d’une grenouille intacte.', 'Exciter les deux bouts du nerf coupé et noter quelle patte bouge.', 'Au poste 3, stimuler une aire motrice et une aire sensitive, puis comparer avec une lésion.', 'En vrai : règle lâchée entre les doigts d’un camarade, noter la distance de chute avant qu’il ne la rattrape.'],
    tableau: tableau('Expériences sur la patte gauche', ['Condition', 'Patte pincée', 'Réponse', 'Conclusion'], ['Témoin', 'Peau endormie', 'Nerf coupé', 'Moelle détruite'], ['Témoin : la patte se plie, le cerveau n’est pas nécessaire.', 'Peau endormie : rien, les récepteurs sont dans la peau.', 'Nerf coupé : rien, le nerf conduit le message.', 'Moelle détruite : rien, la moelle est le centre nerveux.']),
    observations: ['Note le temps où le pied est levé et le temps où l’élève a mal.', 'Note le côté du corps qui réagit quand on stimule l’hémisphère gauche.'],
    questions: [qr('Pourquoi ne supprime-t-on qu’un élément à la fois ?', 'Sinon on ne saurait pas lequel explique la disparition de la réponse.'), qr('Une aire motrice est détruite : le muscle est-il malade ?', 'Non : il ne reçoit plus d’ordre volontaire, mais il peut encore se contracter par réflexe.')],
    conclusion: 'Un réflexe a besoin d’un récepteur, de fibres sensitives, d’un centre nerveux, de fibres motrices et d’un effecteur. Dans un acte volontaire, le cortex du cerveau analyse et décide ; il est organisé en aires sensitives et motrices.',
    criteres: ['Chaque conclusion compare un essai au témoin.', 'Le schéma fonctionnel est fléché dans le bon sens, avec deux couleurs.', 'Les organes sont nommés avec leur rôle.'],
  },
  quiz: [
    quiz('Le récepteur du réflexe provoqué par une épine est dans :', ['la peau', 'le muscle', 'la moelle épinière'], 0, 'La pointe excite des récepteurs de la peau.'),
    quiz('Un nerf mixte contient :', ['du sang et des fibres', 'des fibres sensitives et des fibres motrices', 'seulement des fibres motrices'], 1, 'Les deux sortes de fibres sont côte à côte et se séparent près de la moelle.'),
    quiz('On stimule l’aire motrice de la main, dans l’hémisphère gauche. Que se passe-t-il ?', ['la main gauche bouge', 'la main droite bouge', 'le sujet voit des éclairs'], 1, 'L’hémisphère gauche commande la moitié droite du corps.'),
    quiz('Un acte volontaire est commandé par :', ['le cortex du cerveau', 'la moelle épinière seule', 'les récepteurs'], 0, 'Le cerveau analyse, décide et envoie l’ordre.'),
    quiz('L’alcool est dangereux au volant parce qu’il :', ['raccourcit le temps de réaction', 'allonge le temps de réaction', 'améliore la vue'], 1, 'Le cerveau traite les messages plus lentement : la voiture va plus loin avant de freiner.'),
  ],
});
