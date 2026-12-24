/**
 * Physique-chimie 4e, chapitre C2 « Structure de la matière ». Atelier : zoom jusqu'à l'atome, trois
 * états vus de près, molécules à assembler, solides ioniques.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { matiereDepart, type Matiere } from '../models/matiere/modele';
import { moteurMatiere, type MesureMatiere } from '../models/matiere/moteur';

type S = { montage: Matiere; mesures: { n: number; donnees: MesureMatiere }[]; vus: string[] };
const releve = (s: S, f: (d: MesureMatiere) => boolean) => donnees(s).some(f);

export const matiere4e = atelier4e({
  id: 'structure-matiere-4e',
  moteur: moteurMatiere,
  dossier: 'matiere',
  chapitre: 'pc-4e:C2',
  titre: 'Au cœur de la matière',
  duree: 60,
  problematique: 'L’eau d’un verre paraît lisse et continue. Que verrait-on si on pouvait zoomer dix milliards de fois ?',
  objectifs: ['Donner l’ordre de grandeur du diamètre d’un atome.', 'Décrire un solide, un liquide et un gaz avec le modèle des particules.', 'Assembler une molécule à partir de sa formule.', 'Écrire la formule d’un solide ionique neutre.'],
  competences: ['Modéliser', 'Changer d’échelle', 'Utiliser un langage symbolique', 'Raisonner'],
  prerequis: ['Puissances de dix.', 'Corps purs simples et composés.'],
  materiel: [
    ['verre-zoom', 'Le point de départ du voyage : un verre d’eau.'],
    ['echelle-dix', 'Change l’échelle : 10 fois plus petit à chaque pas.'],
    ['boite-particules', '64 particules dans une boîte transparente.'],
    ['regulateur-temp', 'Règle la température de la boîte.'],
    ['piston-boite', 'Appuie sur le contenu de la boîte.'],
    ['boules-atomes', 'Six sortes d’atomes, chacune avec sa couleur.'],
    ['socle-molecule', 'Reçoit les atomes et montre la molécule.'],
    ['bacs-ions', 'Des ions positifs et des ions négatifs.'],
    ['compteur-charge', 'Additionne les charges des ions posés.'],
    ['cristal-sel', 'Un morceau de sel agrandi des millions de fois.'],
  ],
  securite: ['Ce sont des modèles : aucun produit n’est manipulé.', 'Dans la réalité, le dichlore et le monoxyde de carbone sont des gaz très dangereux.'],
  hypothese: ['On zoome sur de l’eau pure, dix fois, puis cent fois, puis des milliards de fois. On finit par voir…', ['des molécules séparées', 'toujours de l’eau continue', 'de toutes petites gouttes']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('verre-zoom', 'echelle-dix', 'boite-particules', 'regulateur-temp', 'piston-boite', 'boules-atomes', 'socle-molecule', 'bacs-ions', 'compteur-charge', 'cristal-sel')],
    ['zoom', 'Voyage jusqu’à l’atome', 'Zoome pas à pas jusqu’à l’atome. Indique dans les réglages l’ordre de grandeur de son diamètre, puis enregistre.', 'La règle blanche en bas de la vue donne l’échelle.', (s) => releve(s, (d) => d.visites.length === 10 && d.atome === -10)],
    ['etats', 'Trois états, mêmes particules', 'À la boîte, décris les particules de la glace, de l’eau liquide et de la vapeur d’eau, puis enregistre.', 'Change la température : au-dessous de 0 °C, entre 0 et 100 °C, au-dessus de 100 °C.', (s) => releve(s, (d) => d.decrits.length === 3)],
    ['piston', 'Peut-on tasser les particules ?', 'Appuie sur le piston dans les trois états, puis enregistre.', 'Regarde s’il reste de la place entre les particules.', (s) => releve(s, (d) => d.essaisPiston.length === 3)],
    ['molecules', 'De la formule à la molécule', 'Assemble au moins cinq molécules différentes, dont l’eau et le dioxyde de carbone, puis enregistre.', 'H₂O : deux hydrogènes et un oxygène.', (s) => releve(s, (d) => d.faites.length >= 5 && d.faites.includes('eau') && d.faites.includes('dioxyde-carbone'))],
    ['classer', 'Simple ou composé ?', 'Classe au moins quatre des molécules assemblées, puis enregistre.', 'Un seul élément dans la formule : corps pur simple.', (s) => releve(s, (d) => d.classees.length >= 4)],
    ['ions', 'Un solide sans charge', 'Fais deux solides neutres : l’un avec Na⁺ et Cl⁻, l’autre avec Cu²⁺ et Cl⁻. Enregistre.', 'Le compteur de charge doit afficher 0.', (s) => releve(s, (d) => ['NaCl', 'CuCl₂'].every((f) => d.neutres.some((n) => n.formule === f)))],
  ],
  questions: [
    qChoix('q1', 'Le diamètre d’un atome est de l’ordre de…', ['10⁻³ m', '10⁻⁶ m', '10⁻¹⁰ m'], 2, 'Un dixième de milliardième de mètre.'),
    qChoix('q2', 'Dans un gaz, les particules sont…', ['serrées et rangées', 'serrées et désordonnées', 'très éloignées les unes des autres'], 2, 'C’est pourquoi un gaz se comprime.'),
    qNombre('q3', 'Combien d’atomes contient une molécule d’éthanol C₂H₆O ?', 9, '', '2 + 6 + 1 = 9.'),
    qChoix('q4', 'Lequel est un corps pur simple ?', ['CO₂', 'O₃', 'H₂O'], 1, 'L’ozone contient un seul élément, l’oxygène.'),
    qNombre('q5', 'Combien d’ions Cl⁻ faut-il pour un ion Al³⁺ dans un solide neutre ?', 3, '', '3 charges positives demandent 3 charges négatives : AlCl₃.'),
    qChoix('q6', 'Quand la glace fond, ses molécules…', ['deviennent liquides', 'restent les mêmes, moins bien rangées', 'se cassent'], 1, 'Un changement d’état ne change pas les molécules.'),
  ],
  conclusion: 'La matière est faite de particules très petites, toujours en mouvement. Un atome a un diamètre d’environ 10⁻¹⁰ m. Dans un solide, les particules sont serrées et rangées ; dans un liquide, serrées et désordonnées ; dans un gaz, très éloignées les unes des autres : seul le gaz se comprime facilement. Une molécule est un groupe d’atomes liés, décrit par sa formule. Un corps pur simple contient un seul élément, un corps pur composé en contient plusieurs. Un ion porte une charge électrique ; un solide ionique contient autant de charges positives que négatives.',
  defis: [
    defi<S>('bouteille', 'Le gaz de la cuisine', 'Assemble la molécule de butane, C₄H₁₀, puis enregistre.', (s) => releve(s, (d) => d.poste === 'molecules' && d.assemblee === 'butane'), 'Bravo : 14 atomes. C’est la molécule du gaz des bouteilles de cuisine.', 'Combien de boules noires, combien de boules blanches ?'),
    defi<S>('neuf', 'Neuf ions', 'Fais un solide neutre avec l’ion cuivre II et l’ion chlorure, en posant exactement neuf ions. Enregistre.', (s) => releve(s, (d) => d.poste === 'ions' && d.neutres.some((n) => n.formule === 'CuCl₂' && n.ions === 9)), 'Bravo : 3 ions Cu²⁺ et 6 ions Cl⁻. La formule reste CuCl₂.', 'Il faut deux ions Cl⁻ pour chaque ion Cu²⁺.'),
    defi<S>('serre', 'Le gaz le plus serré', 'Réduis la vapeur d’eau à 40 % de son volume de départ, puis enregistre.', (s) => releve(s, (d) => d.poste === 'etats' && d.etat === 'gaz' && Math.abs(d.V - 0.4) < 0.01), 'Bravo : les particules frappent les parois plus souvent, la pression est 2,5 fois plus grande.', 'Il faut d’abord un gaz : quelle température choisir ?'),
  ],
  limites: ['Les boules, leurs couleurs et les bâtonnets sont des modèles : un atome n’a pas de couleur.', 'Dans la vapeur d’eau réelle, les molécules sont encore plus éloignées : environ dix fois leur taille.', 'Une vraie boîte de cette taille contiendrait un nombre immense de molécules, pas 64.', 'Dans la vraie glace, les molécules forment un réseau avec des vides ; ici l’empilement est simplifié.', 'L’assemblage ne représente pas une réaction chimique : il montre seulement la composition.'],
  pistes: ['Reviens en arrière dans le zoom : à partir de quelle étape l’eau paraît-elle continue ?', 'Fais fondre le solide puis refroidis : retrouves-tu le rangement ?', 'Compare la forme de H₂O et celle de CO₂.', 'Cherche la formule du solide fait avec Fe³⁺ et OH⁻.'],
  exercices: [
    ['Rangée d’atomes', 'Combien d’atomes de diamètre 10⁻¹⁰ m faut-il aligner pour faire 1 cm ?', '1 cm, c’est 10⁻² m. Le nombre est 10⁻² ÷ 10⁻¹⁰, soit 10⁸ : cent millions d’atomes.'],
    ['Seringue bouchée', 'On bouche une seringue pleine d’air et on pousse : le piston avance. Avec de l’eau, il ne bouge presque pas. Explique.', 'Dans l’air, les molécules sont éloignées : on peut les rapprocher. Dans l’eau liquide, elles se touchent déjà.'],
    ['Oxyde inconnu', 'Une molécule contient un atome de soufre et trois atomes d’oxygène. Écris sa formule. Est-ce un corps pur simple ?', 'Sa formule est SO₃. Elle contient deux éléments : c’est un corps pur composé.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, `${d.visites.length} sur 10`, `${d.decrits.length} sur 3`, d.faites.length, d.neutres.map((x) => x.formule).filter((f, i, l) => l.indexOf(f) === i).join(', ') || '—']);
    return tableau(['n°', 'Situation', 'Échelles vues', 'États décrits', 'Molécules', 'Solides neutres'], lignes, []);
  },
  montage: (_m, d) => (d === 'bouteille' ? matiereDepart({ poste: 'molecules' }) : d === 'neuf' ? matiereDepart({ poste: 'ions', cation: 'Cu' }) : d === 'serre' ? matiereDepart({ poste: 'etats' }) : matiereDepart()),
});
