// SVT 4e, L12 : La formation des roches magmatiques. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(12, 'La formation des roches magmatiques', 'Pourquoi le granite a-t-il de gros grains ?', {
  objectifs: ['Décrire la structure d’une roche volcanique et d’une roche plutonique à l’œil nu et à la loupe.', 'Reconnaître les textures grenue, microlitique et vitreuse.', 'Expliquer la taille des cristaux par la vitesse de refroidissement.', 'Mettre en relation l’expérience du soufre et la formation des roches.'],
  prerequis: ['Magma, lave et chambre magmatique (leçon 11).', 'Solidification et cristallisation.', 'Utiliser une loupe et un microscope.'],
  cours: [
    section('1. Deux familles de roches magmatiques', `Une **roche magmatique** se forme quand un **magma refroidit** et devient solide.

- Les roches **volcaniques** se forment **en surface**, à partir de la lave : **basalte** (sombre), andésite, rhyolite (claire), obsidienne (verre).
- Les roches **plutoniques** se forment **en profondeur**, sans sortir : **granite** (clair), **gabbro** (sombre), diorite.

Au Sénégal, on trouve du basalte à Dakar et à Diack, et du granite au sud-est, dans la région de Kédougou.`),
    section('2. Structure et texture', `La **structure** se décrit à l’œil nu ou à la loupe ; la **texture** se décrit au microscope, sur une **lame mince** (0,03 mm d’épaisseur), traversée par la lumière.

- **Texture grenue** : toute la roche est faite de **gros cristaux** qui se touchent. Exemple : granite.
- **Texture microlitique** : quelques grands cristaux, les **phénocristaux**, et de fines baguettes, les **microlites**, dans du **verre**. Exemple : basalte.
- **Texture vitreuse** : presque **que du verre**, sans cristal visible. Exemple : obsidienne.

Le granite contient trois minéraux principaux : le **quartz** (gris, comme du verre), les **feldspaths** (blancs ou roses) et le **mica** noir ou blanc, en paillettes brillantes.`),
    section('3. L’expérience du soufre', `On fait fondre du soufre, puis on le refroidit de deux façons :
- versé dans l’**eau froide**, il durcit tout de suite : **pas de cristaux** ou des cristaux invisibles ;
- refroidi **lentement** à l’air, il forme de **grandes aiguilles**.

Pour grandir, un cristal a besoin de **temps**. On en tire une règle : **plus le refroidissement est lent, plus les cristaux sont grands**.`),
    section('4. L’histoire du magma, et la fin du granite', `- **En profondeur**, les roches autour gardent la chaleur : le magma refroidit en des milliers ou des millions d’années. Tous les cristaux grandissent : texture **grenue**.
- **En deux temps** : dans la chambre magmatique, quelques grands cristaux naissent (**phénocristaux**) ; pendant la montée et en surface, le reste refroidit vite et donne **microlites** et **verre** : texture **microlitique**.
- **D’un seul coup**, par exemple au contact de l’eau : texture **vitreuse**.

Une roche plutonique apparaît en surface quand l’**érosion** a enlevé les roches du dessus. Alors, l’eau de pluie l’**altère** : les feldspaths et les micas deviennent de l’argile, le quartz reste. Le granite se défait en un sable grossier, l’**arène granitique**.`),
  ],
  essentiel: [
    retenir('definition', 'Roche magmatique', 'Roche formée par le refroidissement d’un magma.'),
    retenir('propriete', 'Vitesse et cristaux', 'Refroidissement lent : grands cristaux. Refroidissement rapide : petits cristaux ou verre.'),
    retenir('definition', 'Microlite', 'Cristal très petit, en baguette, formé pendant un refroidissement rapide.'),
  ],
  visualisations: [
    tri('Volcanique ou plutonique ?', 'Range chaque roche ou indice.', [['volcanique', 'Volcanique'], ['plutonique', 'Plutonique']], [
      ['Le basalte', 'volcanique', 'Il vient d’une lave refroidie en surface.'],
      ['Le granite', 'plutonique', 'Il s’est formé en profondeur.'],
      ['Texture grenue', 'plutonique', 'Les cristaux ont eu le temps de grandir.'],
      ['Présence de verre', 'volcanique', 'Le refroidissement a été très rapide.'],
      ['Le gabbro', 'plutonique', 'C’est une roche sombre à gros cristaux.'],
      ['L’obsidienne', 'volcanique', 'C’est un verre naturel.'],
    ]),
    ordre('L’histoire d’un basalte', 'Remets les étapes dans l’ordre.', ['Des roches fondent en profondeur', 'Le magma séjourne dans la chambre magmatique', 'Des phénocristaux grandissent lentement', 'Le magma monte et sort', 'Les microlites et le verre se forment vite']),
  ],
  exemples: [
    exemple('Reconnaître une texture', 'Une lame mince montre deux grands cristaux entourés de fines baguettes et de verre. Nomme la texture et raconte l’histoire de la roche.', ['Grands cristaux, baguettes et verre : c’est la texture microlitique.', 'Les grands cristaux sont nés lentement en profondeur.', 'Les baguettes et le verre se sont formés vite, en surface.'], 'C’est une roche volcanique, comme un basalte, refroidie en deux temps.'),
    exemple('Vitesse de croissance', 'Un cristal grandit de 0,003 mm par an (nombre d’exemple). Quelle taille gagne-t-il en 1 000 ans ?', ['On multiplie la croissance annuelle par la durée.', '0,003 × 1 000 = 3.'], 'Il gagne 3 mm : les gros grains d’un granite demandent beaucoup de temps.'),
  ],
  exercices: [
    choix(1, 'Quelle roche a une texture grenue ?', ['le basalte', 'l’obsidienne', 'le granite'], 2, 'Le **granite** est fait de gros cristaux qui se touchent.'),
    choix(1, 'Le soufre fondu versé dans l’eau froide donne :', ['de grandes aiguilles', 'une masse sans cristaux visibles', 'du granite'], 1, 'Il refroidit trop vite pour cristalliser.'),
    nombre(2, 'Une lame mince a une épaisseur de 0,03 mm. Combien de lames empilées font 3 mm ?', 100, 'lames', '3 ÷ 0,03 = 100.', 'Il faut **100 lames** : elles sont si fines que la lumière les traverse.'),
    libre(2, 'Le granite et la rhyolite viennent d’un magma de même composition. Pourquoi n’ont-ils pas le même aspect ?', 'Ils n’ont pas refroidi à la même **vitesse**.', 'Le granite a refroidi lentement en profondeur : gros cristaux. La rhyolite a refroidi vite en surface : microlites et verre.'),
    libre(3, 'On trouve du granite au sommet d’une colline. Un élève conclut : « Il y avait un volcan ici. » Corrige-le et explique comment ce granite est arrivé en surface.', 'Le granite est plutonique : il s’est formé en **profondeur**, il n’est pas sorti par un volcan.', 'Les roches qui le couvraient ont été enlevées par l’**érosion** pendant des millions d’années, et le terrain a pu se soulever.'),
  ],
  questions: [
    qr('Pourquoi le bord d’une coulée contient-il plus de verre que son centre ?', 'Le bord touche l’air ou le sol froid : il refroidit plus vite que le centre.'),
    qr('Pourquoi observe-t-on une lame mince et pas un gros morceau au microscope ?', 'La lumière doit traverser la roche ; un gros morceau est opaque.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Refroidir du soufre, observer des roches',
    objectif: 'Relier la taille des cristaux à la vitesse de refroidissement.',
    consignes: ['Dans l’atelier 3D, refroidis le soufre dans l’eau et à l’air.', 'Décris les échantillons à l’œil nu et à la loupe.', 'Observe leurs lames minces au microscope.', 'Règle le séjour du magma en profondeur et regarde la roche obtenue.'],
    questions: [qr('Quel réglage donne un granite ?', 'Un très long séjour en profondeur, sans sortie.'), qr('Quel réglage donne une obsidienne ?', 'Une sortie immédiate et un refroidissement brutal.')],
  },
  fiche: {
    titre: 'TP : textures de roches magmatiques',
    objectifs: ['Observer et dessiner trois textures.', 'Déduire l’histoire d’une roche de sa texture.'],
    prerequis: ['Structure et texture (cours, partie 2).'],
    problematique: 'Comment la taille des cristaux raconte-t-elle l’histoire d’une roche ?',
    hypotheses: ['Un refroidissement lent donne de grands cristaux.', 'Un refroidissement rapide donne du verre ou de petits cristaux.'],
    materiel: { virtuel: ['Atelier 3D « Pourquoi le granite a-t-il de gros grains ? » : soufre, échantillons, lames minces, chambre magmatique.'], reel: ['Échantillons de granite et de basalte, loupe', 'Photos de lames minces', 'Sucre ou alun pour faire des cristaux sans danger'] },
    securite: ['L’expérience du soufre fondu est faite par le professeur, sous hotte ou dehors : ses vapeurs sont toxiques et il brûle.', 'Ne pas casser les roches sans lunettes.'],
    protocole: ['Observer le granite à l’œil nu, puis à la loupe ; repérer trois minéraux.', 'Observer le basalte de la même façon.', 'Comparer avec les lames minces.', 'Dessiner chaque texture dans un cercle, avec des légendes.', 'Dissoudre de l’alun dans l’eau chaude, puis refroidir une moitié vite et l’autre lentement ; comparer les cristaux.'],
    tableau: tableau('Observation des roches', ['Roche', 'Couleur', 'Cristaux visibles à l’œil nu ?', 'Texture', 'Lieu de formation'], ['Granite', 'Basalte', 'Obsidienne'], ['Granite : clair, cristaux partout, grenue, profondeur.', 'Basalte : sombre, rares cristaux, microlitique, surface.', 'Obsidienne : noire et brillante, aucun cristal, vitreuse, surface.']),
    observations: ['Mesure le plus grand cristal de chaque échantillon.', 'Note l’éclat de chaque minéral.'],
    questions: [qr('Pourquoi voit-on des phénocristaux dans le basalte ?', 'Ils ont grandi lentement dans la chambre magmatique, avant l’éruption.'), qr('Que montre l’expérience de l’alun ?', 'Comme pour le soufre, un refroidissement lent donne de plus grands cristaux.')],
    conclusion: 'La taille des cristaux dépend de la vitesse de refroidissement. Lent, en profondeur : texture grenue. En deux temps : texture microlitique. Brutal : texture vitreuse.',
    criteres: ['Les dessins sont légendés.', 'Chaque texture est reliée à une vitesse de refroidissement.'],
  },
  quiz: [
    quiz('Une roche plutonique se forme :', ['en profondeur', 'dans la mer', 'au sommet d’un volcan'], 0, 'Le magma refroidit lentement sans sortir.'),
    quiz('La texture de l’obsidienne est :', ['grenue', 'microlitique', 'vitreuse'], 2, 'Elle est faite de verre.'),
    quiz('Quand le granite s’altère, le minéral qui résiste le mieux est :', ['le quartz', 'le feldspath', 'le mica noir'], 0, 'Le quartz forme le sable de l’arène.'),
  ],
});
