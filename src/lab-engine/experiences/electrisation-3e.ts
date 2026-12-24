/**
 * Physique-chimie 3e, chapitre P5 « Électrisation par frottement, le courant électrique ». Atelier : frotter une
 * baguette, comparer attraction et répulsion, relier deux électroscopes, tester des solutions. Contenu original.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { SOLUTIONS, electroDepart, type Electro, type Poste, type Solution } from '../models/electrisation/modele';
import { moteurElectrisation, type MesureElectro } from '../models/electrisation/moteur';

type S = { montage: Electro; mesures: { n: number; donnees: MesureElectro }[]; vus: string[] };
const note = (s: S, f: (d: MesureElectro) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const electrisation3e = atelier3e({
  id: 'electrisation-3e',
  moteur: moteurElectrisation,
  dossier: 'electrisation',
  chapitre: 'pc-3e:P5',
  titre: 'Des charges en mouvement',
  duree: 60,
  problematique: 'Une règle frottée attire des bouts de papier ; un fil relié à une pile allume une lampe. Qu’est-ce qui se déplace dans les deux cas ?',
  objectifs: ['Électriser une baguette par frottement et expliquer le transfert d’électrons.', 'Montrer qu’il existe deux sortes de charges, qui s’attirent ou se repoussent.', 'Distinguer un conducteur d’un isolant.', 'Donner la nature du courant dans un métal et dans une solution.'],
  competences: ['Observer et décrire un effet à distance', 'Raisonner par comparaison', 'Exploiter une mesure d’intensité'],
  prerequis: ['Atome : noyau positif et électrons négatifs (4e).', 'Circuit, intensité du courant, ampèremètre (4e).', 'Force : attraction, répulsion, actions réciproques (P3).'],
  materiel: [
    ['baguettes-essai', 'Ébonite, tuyau de PVC, verre et acier.'],
    ['chiffons-essai', 'Un carré de laine et un carré de soie, bien secs.'],
    ['confettis-papier', 'Quarante bouts de papier très légers.'],
    ['etrier-fil', 'Il laisse la baguette suspendue tourner librement.'],
    ['electroscopes-paire', 'Deux feuilles d’or qui s’écartent quand elles portent des charges.'],
    ['barreaux-essai', 'Cuivre, acier, verre, bois sec et PVC.'],
    ['cuve-electrodes', 'Deux électrodes de graphite, une pile, une DEL et un ampèremètre.'],
    ['solutions-essai', 'Eau distillée, sucrée, salée, eau du robinet, jus de citron, huile.'],
    ['loupe-charges', 'Vue agrandie des charges : + en rouge, − en bleu.'],
  ],
  securite: ['N’utilise que des piles : jamais la prise du secteur, même pour « tester » de l’eau.', 'Par temps d’orage, ne t’abrite pas sous un arbre isolé.', 'Range l’huile et les solutions loin des appareils électriques.'],
  hypothese: ['On frotte une baguette d’ébonite avec de la laine. À ton avis…', ['le frottement fabrique des charges', 'des électrons passent de la laine à l’ébonite', 'des charges positives passent de l’ébonite à la laine']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('baguettes-essai', 'chiffons-essai', 'confettis-papier', 'etrier-fil', 'electroscopes-paire', 'barreaux-essai', 'cuve-electrodes', 'solutions-essai', 'loupe-charges')],
    ['negative', 'Frotte l’ébonite', 'Frotte l’ébonite avec la laine, approche-la des confettis, puis enregistre.', 'Boutons « Frotter » (plusieurs fois) et « Approcher des confettis ».', (s) => note(s, (d) => d.poste === 'frotter' && d.Q <= -20 && d.colles > 0)],
    ['positive', 'Frotte le verre', 'Frotte le verre avec la soie jusqu’à au moins 20 nC, puis enregistre.', 'Compare les charges de la baguette et du chiffon.', (s) => note(s, (d) => d.poste === 'frotter' && d.Q >= 20)],
    ['repulsion', 'Deux charges de même signe', 'Au poste des baguettes suspendues, enregistre une répulsion.', 'Choisis deux baguettes de la même matière.', (s) => note(s, (d) => d.poste === 'interaction' && d.suspendue !== 'mystere' && d.effet === 'repulsion')],
    ['attraction', 'Deux charges de signes contraires', 'Change une seule des deux baguettes et enregistre une attraction.', 'Ébonite et verre.', (s) => note(s, (d) => d.poste === 'interaction' && d.suspendue !== 'mystere' && d.effet === 'attraction')],
    ['conducteurs', 'Conducteur ou isolant ?', 'Charge l’électroscope de gauche et enregistre avec un barreau conducteur, puis avec un barreau isolant.', 'Regarde les feuilles de l’électroscope de droite.', (s) => note(s, (d) => d.poste === 'electroscope' && d.apport !== 0 && d.conducteur) && note(s, (d) => d.poste === 'electroscope' && d.apport !== 0 && !d.conducteur && d.barreau !== 'aucun')],
    ['solutions', 'Le courant dans une solution', 'Circuit fermé, enregistre une solution qui conduit et une solution qui ne conduit pas.', 'La DEL et l’ampèremètre te renseignent.', (s) => note(s, (d) => d.poste === 'solutions' && d.ferme && d.I > 0) && note(s, (d) => d.poste === 'solutions' && d.ferme && d.I === 0)],
  ],
  questions: [
    qChoix('q1', 'Une baguette porte une charge négative. Elle a…', ['gagné des électrons', 'perdu des électrons', 'gagné des protons'], 0, 'Seuls les électrons se déplacent ; un excès d’électrons donne une charge négative.'),
    qChoix('q2', 'Deux objets chargés se repoussent. Leurs charges sont…', ['de signes contraires', 'de même signe', 'forcément positives'], 1, 'Deux charges de même signe se repoussent, deux charges de signes contraires s’attirent.'),
    qNombre('q3', 'Un courant de 0,12 A circule pendant 50 s. Quelle quantité d’électricité traverse le circuit, en coulombs ?', 6, 'C', 'Q = I × t = 0,12 × 50 = 6.', 0.05),
    qChoix('q4', 'Dans un fil de cuivre, le courant électrique est un déplacement…', ['de protons', 'd’ions positifs et négatifs', 'd’électrons'], 2, 'Dans un métal, ce sont les électrons libres qui se déplacent.'),
    qChoix('q5', 'L’eau salée conduit le courant parce qu’elle contient…', ['des molécules de sucre', 'des ions qui peuvent se déplacer', 'des électrons libres'], 1, 'Dans une solution, les porteurs de charges sont les ions Na⁺ et Cl⁻.'),
  ],
  conclusion: 'Frotter deux corps fait passer des électrons de l’un à l’autre. Celui qui gagne des électrons devient négatif, celui qui en perd devient positif ; les deux charges sont égales et opposées. Deux charges de même signe se repoussent, deux charges de signes contraires s’attirent. Dans un isolant, les charges restent là où elles sont apparues ; dans un conducteur, elles se déplacent. Le courant électrique est un déplacement d’ensemble de charges : des électrons dans les métaux, des ions dans les solutions. La quantité d’électricité transportée vaut Q = I × t, en coulombs.',
  defis: [
    defi<S>('confettis', 'Le lever de confettis', 'Avec une baguette chargée positivement, soulève au moins 30 confettis. Enregistre.', (s) => note(s, (d) => d.poste === 'frotter' && d.Q > 0 && d.colles >= 30), 'Bravo : bon chiffon, air sec et assez de frottements.', 'Choisis la baguette qui cède des électrons, et le chiffon qui convient le mieux.'),
    defi<S>('mystere', 'La baguette mystère', 'Trouve le signe de la baguette mystère : enregistre son interaction avec les deux autres baguettes, choisis ta réponse, puis enregistre encore.', (s) => note(s, (d) => d.suspendue === 'mystere' && d.poste === 'interaction' && d.approchee === 'verre') && note(s, (d) => d.suspendue === 'mystere' && d.poste === 'interaction' && d.approchee === 'ebonite') && s.mesures.at(-1)?.donnees.reponse === '+', 'Bravo : elle repousse le verre positif et attire l’ébonite négative, elle est donc positive.', 'Elle a le même signe que la baguette qu’elle repousse.'),
    defi<S>('coulombs', 'Trois coulombs', 'Avec l’eau salée, règle la durée pour faire passer exactement 3 C. Enregistre.', (s) => note(s, (d) => d.poste === 'solutions' && d.solution === 'salee' && d.ferme && Math.abs(d.coulombs - 3) < 0.01), 'Bravo : t = Q ÷ I, 3 ÷ 0,02 = 150 s.', 'Lis l’intensité en ampères, puis calcule t = Q ÷ I.'),
  ],
  limites: ['Les charges dessinées sont symboliques : la baguette porte en réalité des centaines de milliards d’électrons en excès ou en défaut.', 'La charge obtenue dépend beaucoup de l’état des surfaces et de l’humidité ; les valeurs affichées sont des ordres de grandeur.', 'La force entre les baguettes est calculée comme si la charge était au bout frotté.', 'L’intensité dans une solution dépend aussi de sa concentration, des électrodes et de la pile ; on les garde identiques.', 'Les ions sont dessinés beaucoup plus gros et plus rapides qu’en réalité.'],
  pistes: ['Frotte un stylo en plastique dans tes cheveux secs et approche-le d’un filet d’eau très fin.', 'Pourquoi l’harmattan rend-il ces expériences plus faciles que l’hivernage ?', 'Cherche comment un paratonnerre protège un bâtiment.'],
  exercices: [
    ['Le pull', 'En enlevant un pull de laine dans le noir, on voit de petites étincelles. Explique.', 'Le frottement a chargé le pull et le tee-shirt ; quand la charge est assez grande, elle passe d’un coup à travers l’air : c’est une étincelle, un tout petit éclair.'],
    ['Le bilan', 'Une baguette de verre frottée avec de la soie porte +16 nC. Quelle est la charge de la soie ? Combien d’électrons sont passés ?', 'La soie porte −16 nC. 16 × 10⁻⁹ ÷ (1,6 × 10⁻¹⁹) donne 10¹¹ électrons, soit cent milliards.'],
    ['La batterie', 'Une batterie de téléphone fournit 0,5 A pendant 2 h. Quelle quantité d’électricité a-t-elle donnée ?', '2 h, c’est 7 200 s ; 0,5 × 7 200 = 3 600 C, ou 1 Ah.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Mesure', 'Conclusion'],
      s.mesures.map(({ n, donnees: d }) => [
        n,
        d.texte.split(' : ')[0],
        d.poste === 'frotter' ? `${fr(d.Q, 1)} nC` : d.poste === 'interaction' ? `${fr(d.F, 2)} mN` : d.poste === 'electroscope' ? `gauche ${d.gauche ? 'écarté' : 'fermé'}, droite ${d.droite ? 'écarté' : 'fermé'}` : `${fr(d.I * 1000)} mA`,
        d.poste === 'frotter' ? (d.Q === 0 ? 'neutre' : d.Q < 0 ? 'a gagné des électrons' : 'a perdu des électrons') : d.poste === 'interaction' ? (d.effet === 'repulsion' ? 'même signe' : 'signes contraires') : d.poste === 'electroscope' ? (d.barreau === 'aucun' || !d.apport ? '-' : d.conducteur ? 'conducteur' : 'isolant') : !d.ferme ? 'circuit ouvert' : SOLUTIONS[d.solution as Solution].I ? 'conductrice' : 'isolante',
      ]),
      s.mesures.some((m) => m.donnees.poste === 'solutions' && m.donnees.I > 0) ? ['Les solutions qui conduisent contiennent des ions.'] : [],
    ),
  montage: (mode, d) => (d === 'confettis' ? electroDepart('frotter') : d === 'mystere' ? electroDepart('interaction', { suspendue: 'mystere' }) : d === 'coulombs' ? electroDepart('solutions', { duree: 100 }) : electroDepart((['frotter', 'interaction', 'electroscope', 'solutions'].includes(mode as string) ? mode : 'frotter') as Poste)),
});
