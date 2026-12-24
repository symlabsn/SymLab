/**
 * SVT 4e, leçon L9 « La transmission des caractères héréditaires ». Atelier : caractères à classer,
 * famille testée au PTC, transfert de noyau, caryotypes, loterie des naissances. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { CARACTERES, FAMILLE, herediteDepart, type Dossier, type Heredite, type Verdict } from '../models/heredite/modele';
import { moteurHeredite, type MesureHeredite } from '../models/heredite/moteur';

type S = { montage: Heredite; mesures: { n: number; donnees: MesureHeredite }[]; vus: string[] };
const releve = (s: S, f: (d: MesureHeredite) => boolean) => donnees(s).some(f);
const verdict = (s: S, d: Dossier, v: Verdict) => releve(s, (x) => x.verdicts[d] === v);

export const heredite4e = atelier4e({
  id: 'heredite-4e',
  moteur: moteurHeredite,
  dossier: 'heredite',
  chapitre: 'svt-4e:L9',
  titre: 'D’où viennent nos ressemblances ?',
  duree: 60,
  problematique: 'Où se trouve l’information qui fait qu’un enfant ressemble à ses parents ?',
  objectifs: ['Distinguer un caractère héréditaire d’un caractère dû aux conditions de vie.', 'Suivre un caractère dans un arbre généalogique.', 'Prouver que l’information héréditaire est dans le noyau.', 'Lire un caryotype : 23 paires de chromosomes, X et Y.', 'Définir un gène à partir d’un caractère précis.'],
  competences: ['Lire et compléter un arbre généalogique', 'Interpréter une expérience', 'Classer et compter', 'Comparer des proportions'],
  prerequis: ['La cellule et son noyau (classe de 5e).', 'La fécondation (leçon 7).'],
  materiel: [
    ['tableau-caracteres', 'Trois colonnes pour neuf cartes.'],
    ['papier-ptc', 'Papier au goût amer que certains ne sentent pas.'],
    ['cellule-receveuse', 'Elle perd son noyau et garde son cytoplasme.'],
    ['cellule-donneuse', 'Elle donne son noyau.'],
    ['micropipette', 'Aspire et injecte un noyau.'],
    ['cage-naissance', 'La mère porteuse et le petit.'],
    ['planche-caryotype', 'Chromosomes rangés par paires.'],
    ['chromosomes-vrac', 'Cinq chromosomes à remettre en place.'],
    ['cellules-parents', 'Ndèye et Ousmane : deux chromosomes de chaque sorte.'],
    ['plateau-naissances', 'Les enfants nés, un par un.'],
    ['courbes-naissances', 'Part des filles et des enfants sans goût du PTC.'],
  ],
  securite: ['On ne goûte jamais un produit chimique en classe sans l’accord du professeur.', 'Les ressemblances ne suffisent pas pour juger une famille : ne tire pas de conclusion sur un camarade.', 'Une personne qui a la trisomie 21 a les mêmes droits que toi : respecte-la.'],
  hypothese: ['L’information héréditaire se trouve…', ['dans le cytoplasme de la cellule-œuf', 'dans le noyau', 'dans le sang de la mère']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('tableau-caracteres', 'papier-ptc', 'cellule-receveuse', 'cellule-donneuse', 'micropipette', 'cage-naissance', 'planche-caryotype', 'chromosomes-vrac', 'cellules-parents', 'plateau-naissances', 'courbes-naissances')],
    ['classe', 'Classe les caractères', 'Place les neuf cartes, corrige, puis enregistre.', 'Demande-toi : se transmet-il à la naissance ?', (s) => releve(s, (d) => d.classes === CARACTERES.length)],
    ['famille', 'Teste la famille', 'Teste les douze personnes, trouve l’enfant surprenant et enregistre.', 'Il ne sent rien alors que ses deux parents sentent.', (s) => releve(s, (d) => d.surprise && d.testes.length === FAMILLE.length)],
    ['noyau', 'Échange les noyaux', 'Fais le transfert dans les deux sens et enregistre chaque petit.', 'Noyau blanc, puis noyau gris.', (s) => ['blanche', 'grise'].every((n) => releve(s, (d) => d.poste === 'noyau' && d.petit === n))],
    ['caryotype', 'Lis trois caryotypes', 'Range, compte et conclus pour les dossiers A, B et C. Enregistre.', 'Regarde la dernière paire, puis le nombre total.', (s) => verdict(s, 'a', 'homme') && verdict(s, 'b', 'femme') && verdict(s, 'c', 'plus')],
    ['loterie', 'Fais naître 200 enfants', 'Va jusqu’à 200 naissances et enregistre.', 'Compare 10 naissances et 200.', (s) => releve(s, (d) => d.poste === 'loterie' && d.naissances >= 200)],
  ],
  questions: [
    qChoix('q1', 'Lequel est un caractère héréditaire ?', ['une cicatrice', 'le groupe sanguin', 'la langue parlée'], 1, 'Il vient des parents et ne change pas pendant la vie.'),
    qChoix('q2', 'Le petit né après un transfert de noyau ressemble à la souris qui a donné…', ['le noyau', 'le cytoplasme', 'son utérus'], 0, 'L’information héréditaire est dans le noyau.'),
    qNombre('q3', 'Combien de chromosomes compte une cellule humaine habituelle ?', 46, 'chromosomes', '23 paires : 23 × 2 = 46.'),
    qChoix('q4', 'La dernière paire de chromosomes d’un homme est…', ['X X', 'X Y', 'Y Y'], 1, 'Celle d’une femme est X X.'),
    qChoix('q5', 'Un gène est…', ['un morceau de chromosome qui commande un caractère', 'une cellule du sang', 'un caractère visible'], 0, 'Chaque chromosome porte beaucoup de gènes.'),
    qChoix('q6', 'Qui décide du sexe de l’enfant ?', ['le spermatozoïde, qui porte X ou Y', 'l’ovule, qui porte X ou Y', 'la nourriture de la mère'], 0, 'L’ovule porte toujours X.'),
  ],
  conclusion: 'Un caractère héréditaire se transmet des parents aux enfants au moment de la fécondation. D’autres caractères viennent des conditions de vie et ne se transmettent pas. Un caractère peut être transmis sans se voir : il réapparaît alors chez un enfant ou un petit-enfant. Le transfert de noyau montre que l’information héréditaire est dans le noyau, pas dans le cytoplasme. Elle est portée par les chromosomes. Une cellule humaine en contient 46, soit 23 paires : 22 paires semblables chez tous et une paire qui détermine le sexe, X X chez la femme, X Y chez l’homme. Chaque parent donne un chromosome de chaque paire. Un gène est un petit morceau de chromosome qui commande un caractère. Un chromosome en plus ou en moins modifie le développement, comme dans la trisomie 21.',
  defis: [
    defi<S>('dossier', 'Le dossier C', 'Trouve ce qui rend le dossier C différent et enregistre.', (s) => verdict(s, 'c', 'plus'), 'Bravo : trois chromosomes 21, soit 47 au total.', 'Compte les chromosomes case par case.'),
    defi<S>('controle', 'L’expérience témoin', 'Prévois juste, puis mets un noyau gris dans un cytoplasme blanc. Enregistre.', (s) => releve(s, (d) => d.poste === 'noyau' && d.petit === 'grise' && d.prevision === 'grise'), 'Bravo : dans les deux sens, c’est le noyau qui décide.', 'Choisis le noyau, prévois, puis fais les étapes.'),
    defi<S>('hasard', 'Le hasard', 'Enregistre une petite série de 10 naissances et une grande de 100 ou plus.', (s) => releve(s, (d) => d.poste === 'loterie' && d.naissances === 10) && releve(s, (d) => d.poste === 'loterie' && d.naissances >= 100), 'Bravo : plus la série est grande, plus on approche de 50 filles pour 100.', 'Bouton « Dix naissances ».'),
  ],
  limites: ['Le goût du PTC est présenté avec un seul gène et deux versions : la réalité est un peu plus complexe.', 'La famille et les résultats sont inventés.', 'Le transfert de noyau réussit rarement en vrai : ici, il réussit toujours.', 'Les chromosomes ne se voient bien que pendant la division de la cellule ; couleurs et bandes sont simplifiées.'],
  pistes: ['Pourquoi deux frères ne sont-ils pas identiques ?', 'Pourquoi deux vrais jumeaux ont-ils le même caryotype ?', 'Un sportif transmet-il ses muscles à ses enfants ?', 'Construis l’arbre d’une famille de chèvres ou de moutons et suis la couleur du pelage.'],
  exercices: [
    ['Arbre', 'Un homme sent le PTC, sa femme aussi. Ils ont trois enfants : deux sentent, un ne sent pas. Ce caractère « ne pas sentir » vient-il de nulle part ?', 'Non : les deux parents portaient une version cachée. L’enfant l’a reçue deux fois, une de chaque parent.'],
    ['Compter', 'Un ovule humain contient la moitié des chromosomes d’une cellule du corps. Combien ? Combien en contient la cellule-œuf ?', '46 ÷ 2 = 23 dans l’ovule, 23 aussi dans le spermatozoïde. Dans la cellule-œuf : 23 + 23 = 46.'],
    ['Expérience', 'On place le noyau d’une cellule de vache noire dans une cellule-œuf sans noyau de vache rousse, portée par une vache blanche. De quelle couleur sera le veau ? Pourquoi ?', 'Noir : la couleur de la robe dépend du noyau, pas du cytoplasme ni de la mère porteuse.'],
  ],
  analyse: (s) => {
    const notes: string[] = [];
    const l = donnees(s).filter((d) => d.poste === 'loterie' && d.naissances > 0).at(-1);
    if (l) notes.push(`Sur ${l.naissances} naissances, ${fr((100 * l.filles) / l.naissances, 0)} % de filles et ${fr((100 * l.sans) / l.naissances, 0)} % d’enfants qui ne sentent pas le PTC.`);
    return tableau(['n°', 'Situation', 'Résultat'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.valeur]), notes);
  },
  montage: (_m, d) => (d === 'dossier' ? herediteDepart({ poste: 'caryotype', dossier: 'c' }) : d === 'controle' ? herediteDepart({ poste: 'noyau' }) : d === 'hasard' ? herediteDepart({ poste: 'loterie' }) : herediteDepart()),
});
