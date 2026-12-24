// SVT 4e, L11 : Le volcanisme. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(11, 'Le volcanisme', 'Pourquoi certains volcans explosent-ils ?', {
  objectifs: ['Identifier les signes qui précèdent et accompagnent une éruption.', 'Distinguer éruption effusive et éruption explosive, et les expliquer.', 'Classer les produits rejetés et nommer les parties d’un volcan.', 'Localiser les zones volcaniques du monde.', 'Citer des intérêts et des dangers du volcanisme.'],
  prerequis: ['Les roches et les paysages (5e).', 'Solide, liquide, gaz.'],
  cours: [
    section('1. Un volcan et son éruption', `Un **volcan** est une ouverture de l’écorce terrestre par où sort du **magma**. Le magma est une roche fondue, avec des gaz dissous. Quand il arrive en surface et perd ses gaz, on l’appelle **lave**.

Les parties d’un volcan :
- la **chambre magmatique**, réservoir à quelques kilomètres de profondeur ;
- la **cheminée**, par où monte le magma ;
- le **cratère**, ouverture au sommet ;
- le **cône**, fait de laves et de débris empilés.

**Signes annonciateurs** : petits séismes répétés, sol qui gonfle, sources plus chaudes, gaz plus abondants. Les volcanologues les surveillent pour faire évacuer la population à temps.`),
    section('2. Effusif ou explosif ?', `**Éruption effusive** : le magma est **pauvre en silice**, très chaud (environ 1 100 à 1 200 °C) et **fluide**. Les gaz s’échappent facilement. La lave coule en longues **coulées** ou jaillit en fontaines. Le volcan est large, à pentes douces. Exemples : Kilauea (Hawaï), Fogo (Cap-Vert), souvent.

**Éruption explosive** : le magma est **riche en silice**, moins chaud (environ 700 à 900 °C) et **visqueux**. Il bouche la cheminée et peut former un **dôme**. Les gaz restent prisonniers, la pression monte, puis tout explose : **panache** de cendres et **nuées ardentes**, nuages brûlants qui dévalent les pentes à plus de 100 km/h. Exemple : la montagne Pelée (Martinique, 1902).

Deux causes se combinent donc : la **viscosité** du magma et sa **richesse en gaz**.`),
    section('3. Les produits rejetés', `- **Gazeux** : surtout de la **vapeur d’eau**, puis du dioxyde de carbone et du dioxyde de soufre, à l’odeur piquante.
- **Liquides** : les **laves**.
- **Solides** : projections classées par taille : **cendres** (moins de 2 mm), **lapilli** (de 2 à 64 mm), **bombes** et blocs (plus de 64 mm). La **ponce** est une roche pleine de bulles, si légère qu’elle flotte.

La lave refroidie donne des **roches volcaniques**, comme le basalte.`),
    section('4. Où sont les volcans, et que nous apportent-ils ?', `Les volcans actifs ne sont pas dispersés au hasard. Ils s’alignent surtout **au bord des plaques** : la **ceinture de feu** du Pacifique, les dorsales au milieu des océans, le rift d’Afrique de l’Est. Quelques-uns sont au milieu d’une plaque, sur un **point chaud** : Hawaï, Cap-Vert.

Au Sénégal, il n’y a **plus de volcan actif**. Les **Mamelles** de Dakar sont les restes d’un volcan éteint, et l’on trouve du basalte à Dakar et à Diack.

**Dangers** : coulées, nuées ardentes, cendres qui écrasent les toits et étouffent les cultures, gaz toxiques, coulées de boue, tsunamis.

**Intérêts** : sols très **fertiles**, pierres de construction, chaleur pour produire de l’électricité (**géothermie**), minerais, tourisme.`),
  ],
  essentiel: [
    retenir('definition', 'Magma et lave', 'Le magma est une roche fondue contenant des gaz ; la lave est un magma arrivé en surface et en partie dégazé.'),
    retenir('propriete', 'Type d’éruption', 'Magma fluide : éruption effusive. Magma visqueux et riche en gaz : éruption explosive.'),
    retenir('propriete', 'Répartition', 'Les volcans actifs sont surtout alignés au bord des plaques.'),
  ],
  visualisations: [
    tri('Effusif ou explosif ?', 'Range chaque observation.', [['effusif', 'Effusif'], ['explosif', 'Explosif']], [
      ['Une longue coulée rouge et fluide', 'effusif', 'Le magma fluide s’étale loin.'],
      ['Une nuée ardente', 'explosif', 'Gaz et cendres brûlants dévalent la pente.'],
      ['Un dôme épais dans le cratère', 'explosif', 'La lave est trop visqueuse pour couler.'],
      ['Un volcan très large à pentes douces', 'effusif', 'Il est bâti par des coulées qui vont loin.'],
      ['Un panache de cendres de 20 km', 'explosif', 'Les gaz projettent le magma en miettes.'],
      ['Une fontaine de lave', 'effusif', 'Les gaz sortent facilement d’un magma fluide.'],
    ]),
    tri('Quel produit ?', 'Classe les produits selon leur état à la sortie du volcan.', [['gaz', 'Gazeux'], ['liquide', 'Liquide'], ['solide', 'Solide']], [
      ['La vapeur d’eau', 'gaz', 'C’est le gaz le plus abondant.'],
      ['La lave', 'liquide', 'Elle devient solide en refroidissant.'],
      ['Les cendres', 'solide', 'Ce sont de très petits morceaux de roche et de verre.'],
      ['Le dioxyde de soufre', 'gaz', 'Il a une odeur piquante.'],
      ['Les lapilli', 'solide', 'Leur taille va de 2 à 64 mm.'],
      ['Une bombe volcanique', 'solide', 'Elle durcit en l’air ou en tombant.'],
    ]),
  ],
  exemples: [
    exemple('Expliquer une éruption', 'Deux bouteilles d’eau gazeuse sont secouées. On ouvre la première doucement ; la seconde a un bouchon coincé qui saute d’un coup. À quels types d’éruption ressemblent-elles ?', ['Dans la première, le gaz sort peu à peu : l’eau déborde.', 'Dans la seconde, le gaz est retenu : la pression augmente, puis tout est projeté.'], 'La première ressemble à une éruption effusive, la seconde à une éruption explosive, où un magma visqueux joue le rôle du bouchon.'),
    exemple('Temps pour évacuer', 'Une coulée avance à 2 km/h vers un village situé à 6 km. Une nuée ardente parcourt la même distance à 120 km/h. Compare les temps.', ['Coulée : 6 ÷ 2 = 3 heures.', 'Nuée : 6 ÷ 120 = 0,05 heure.', '0,05 × 60 = 3 minutes.'], 'On a trois heures devant la coulée, trois minutes devant la nuée : il faut évacuer avant l’éruption explosive.'),
  ],
  exercices: [
    choix(1, 'Le réservoir de magma sous un volcan s’appelle :', ['le cratère', 'la cheminée', 'la chambre magmatique', 'le cône'], 2, 'Le magma s’accumule dans la **chambre magmatique**.'),
    choix(1, 'Quel est le gaz volcanique le plus abondant ?', ['la vapeur d’eau', 'le dioxygène', 'le dihydrogène'], 0, 'C’est la **vapeur d’eau**.'),
    nombre(2, 'Une coulée de lave avance de 300 m par heure. Combien de temps met-elle pour atteindre une route située à 1 500 m ?', 5, 'heures', '1 500 ÷ 300 = 5.', 'La coulée met **5 heures**.'),
    libre(2, 'Pourquoi un magma visqueux est-il plus dangereux qu’un magma fluide ?', 'Il bouche la cheminée et retient les gaz.', 'La pression augmente jusqu’à l’**explosion**, qui projette cendres et nuées ardentes très vite et très loin.'),
    libre(3, 'Des géologues étudient un volcan éteint. Ils trouvent une épaisse couche de cendres et de ponces, sans coulée. Décris l’éruption passée et le magma qui l’a causée.', 'Les cendres et les ponces viennent d’une éruption **explosive**.', 'Le magma était visqueux, riche en silice et en gaz : les bulles des ponces en sont la trace.'),
  ],
  questions: [
    qr('Pourquoi des millions de personnes vivent-elles près des volcans ?', 'Les sols volcaniques sont très fertiles, et les éruptions sont parfois séparées par des siècles.'),
    qr('Peut-on prévoir une éruption ?', 'Souvent, quelques heures à quelques semaines avant, grâce aux séismes, au gonflement du sol et aux gaz. On ne peut pas l’empêcher.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Deux maquettes de volcan',
    objectif: 'Montrer l’influence de la viscosité et du gaz sur le type d’éruption.',
    consignes: ['Dans l’atelier 3D, essaie la purée fluide et la purée épaisse, avec et sans gaz.', 'Surveille le volcan : séismes, gonflement, gaz.', 'Provoque une éruption effusive, puis une éruption explosive.', 'Classe les produits et place les volcans sur la carte.'],
    questions: [qr('Quels réglages donnent une explosion ?', 'Un produit épais et beaucoup de gaz.'), qr('Que voit-on quand le produit est fluide ?', 'Il déborde et coule, et le gaz s’échappe en bulles.')],
  },
  fiche: {
    titre: 'TP : fluidité, gaz et type d’éruption',
    objectifs: ['Réaliser deux modèles d’éruption.', 'Relier un modèle à la réalité et dire ses limites.'],
    prerequis: ['Magma, gaz, cheminée (cours, partie 1).'],
    problematique: 'Pourquoi certains volcans coulent-ils et d’autres explosent-ils ?',
    hypotheses: ['Un magma épais retient les gaz et explose.', 'Un magma fluide laisse sortir les gaz et coule.'],
    materiel: { virtuel: ['Atelier 3D « Pourquoi certains volcans explosent-ils ? » : maquettes, volcan, produits, carte.'], reel: ['Purée liquide et purée épaisse, deux tubes ou flacons étroits', 'Bicarbonate de sodium, vinaigre, colorant rouge, plateau'] },
    securite: ['Lunettes de protection ; ne jamais fermer un flacon qui produit du gaz.', 'Ne pas se pencher au-dessus du tube.', 'Ne pas goûter la purée utilisée.'],
    protocole: ['Mettre du bicarbonate au fond des deux tubes.', 'Ajouter la purée liquide dans le premier et la purée épaisse dans le second.', 'Verser la même quantité de vinaigre au fond avec une paille ou une pipette.', 'Observer la sortie du gaz et de la purée.', 'Comparer avec des photos d’éruptions.'],
    tableau: tableau('Résultats', ['Modèle', 'Ce qu’on voit', 'Type d’éruption représenté'], ['Purée liquide + gaz', 'Purée épaisse + gaz', 'Purée liquide sans gaz'], ['Liquide et gaz : la purée déborde et coule, éruption effusive.', 'Épaisse et gaz : la purée est projetée par à-coups, éruption explosive.', 'Sans gaz : rien ne sort.']),
    observations: ['Note la taille des bulles.', 'Note la distance atteinte par les projections.'],
    questions: [qr('Que représente la purée ? et le dioxyde de carbone ?', 'La purée représente le magma, le dioxyde de carbone les gaz du magma.'), qr('Donne deux limites de ce modèle.', 'Il n’est pas chaud et sa taille est très petite ; dans la nature, le gaz est dissous dans le magma.')],
    conclusion: 'Le gaz fait monter le magma. Un magma fluide laisse échapper le gaz : éruption effusive. Un magma visqueux le retient jusqu’à l’explosion : éruption explosive.',
    criteres: ['Un seul facteur change entre deux essais.', 'Les limites du modèle sont données.'],
  },
  quiz: [
    quiz('Un magma riche en silice est :', ['fluide', 'visqueux', 'gazeux'], 1, 'La silice le rend épais.'),
    quiz('Les cendres volcaniques sont :', ['du bois brûlé', 'de très petits morceaux de roche et de verre', 'du sable de plage'], 1, 'Elles viennent de la lave pulvérisée par les gaz.'),
    quiz('Les Mamelles de Dakar sont :', ['un volcan actif', 'un volcan éteint', 'des dunes'], 1, 'Elles ne sont plus en activité depuis des centaines de milliers d’années.'),
  ],
});
