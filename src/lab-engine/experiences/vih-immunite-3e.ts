/**
 * SVT 3e, leçon L11 « Dysfonctionnement du système immunitaire : cas de l'infection au VIH/sida ». Atelier : cycle du virus,
 * évolution sur douze ans avec ou sans traitement, test de dépistage, situations et prévention. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { LISTE_CELLULES, LISTE_PERSONNES, LISTE_SITUATIONS, RISQUEES, vihDepart, type Poste, type Vih } from '../models/vih/modele';
import { moteurVih, type MesureVih } from '../models/vih/moteur';

type S = { montage: Vih; mesures: { n: number; donnees: MesureVih }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);

export const vihImmunite3e = atelier3e({
  id: 'vih-immunite-3e',
  moteur: moteurVih,
  dossier: 'vih',
  chapitre: 'svt-3e:L11',
  titre: 'Le VIH et nos défenses',
  duree: 60,
  problematique: 'Un virus s’attaque aux cellules qui dirigent nos défenses. Que se passe-t-il dans l’organisme, comment le savoir, et comment s’en protéger ?',
  objectifs: ['Expliquer pourquoi le VIH affaiblit tout le système immunitaire.', 'Relier l’évolution des virus, des lymphocytes T4 et des anticorps.', 'Interpréter un test de dépistage et parler de séropositivité avec justesse.', 'Distinguer les situations à risque et les situations sans risque, et choisir une protection.'],
  competences: ['Lire trois courbes à la fois', 'Interpréter un test avec un témoin', 'Argumenter contre une idée fausse'],
  prerequis: ['Lymphocytes T et B, anticorps (L7 et L8).', 'Un virus a besoin d’une cellule pour se multiplier (L5).'],
  materiel: [
    ['maquette-vih', 'Une maquette géante du virus.'],
    ['lymphocyte-t4', 'Un lymphocyte T4 et ses récepteurs.'],
    ['cellules-temoins', 'Trois autres cellules, pour comparer.'],
    ['ecran-suivi', 'Un écran qui trace les virus, les T4 et les anticorps.'],
    ['boite-traitement', 'Une boîte de traitement antirétroviral.'],
    ['cassette-test', 'Une cassette de test rapide.'],
    ['minuteur-test', 'Un minuteur de quinze minutes.'],
    ['presentoir-situations', 'Neuf objets qui représentent des situations de la vie.'],
    ['affiche-protections', 'Quatre affiches de prévention.'],
  ],
  securite: ['Tout est virtuel : aucun prélèvement de sang n’a lieu en classe.', 'Un vrai test se fait avec un soignant, qui garde le secret du résultat.', 'On parle des personnes avec respect : une maladie n’est jamais une faute ni une insulte.'],
  hypothese: ['Une personne infectée par le VIH depuis deux ans n’a aucun signe de maladie. Peut-elle transmettre le virus ?', ['non, puisqu’elle n’est pas malade', 'oui, tant qu’elle n’a pas de traitement efficace', 'seulement en toussant']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('maquette-vih', 'lymphocyte-t4', 'cellules-temoins', 'ecran-suivi', 'boite-traitement', 'cassette-test', 'minuteur-test', 'presentoir-situations', 'affiche-protections')],
    ['cible', 'Trouve la cible du virus', 'Fais approcher le virus des quatre cellules. Sur laquelle se fixe-t-il ? Enregistre.', 'Regarde la forme des boutons du virus et celle des récepteurs.', (s) => notes(s, 'cellule').some((d) => LISTE_CELLULES.every((c) => d.essais.includes(c)))],
    ['cycle', 'Suis le cycle du virus', 'Avec le lymphocyte T4, va jusqu’à la dernière étape. Enregistre.', 'Approche, fixation, entrée, copie, sortie, destruction.', (s) => notes(s, 'cellule').some((d) => d.cycles > 0)],
    ['sans', 'Suis douze ans sans traitement', 'Laisse passer douze ans sans traitement et enregistre. En quelle année le sida apparaît-il ?', 'Regarde le moment où les T4 passent sous 200 par mm³.', (s) => notes(s, 'evolution').some((d) => d.suivis.some((x) => x.debut === null))],
    ['avec', 'Compare avec un traitement', 'Nouveau suivi : commence le traitement avant la quatrième année et va jusqu’au bout. Enregistre.', 'Compare les trois courbes avec celles de l’essai précédent.', (s) => notes(s, 'evolution').some((d) => d.suivis.some((x) => x.debut !== null && x.debut < 4 && x.arret === null))],
    ['depistage', 'Fais les tests de dépistage', 'Trouve le résultat sûr des quatre personnes. Enregistre.', 'Une cassette sans bande C n’est pas valable. Un risque récent demande un second rendez-vous.', (s) => notes(s, 'depistage').some((d) => d.statuts.length === LISTE_PERSONNES.length)],
    ['situations', 'Trie les situations', 'Classe les neuf situations, puis trouve la protection des cinq situations à risque. Enregistre.', 'Le virus passe seulement par le sang, les rapports sexuels, et de la mère à l’enfant.', (s) => notes(s, 'situations').some((d) => d.classes === LISTE_SITUATIONS.length && d.barrieres === RISQUEES.length)],
  ],
  questions: [
    qChoix('q1', 'Pourquoi le VIH affaiblit-il toutes les défenses ?', ['Il bouche les vaisseaux sanguins', 'Il détruit les lymphocytes T4, qui commandent les autres cellules', 'Il détruit les globules rouges'], 1, 'Sans l’ordre des T4, les lymphocytes B et les lymphocytes T tueurs travaillent mal.'),
    qChoix('q2', 'Une personne séropositive est une personne :', ['qui a le sida', 'dont le sang contient des anticorps anti-VIH', 'qui est guérie'], 1, 'Elle est infectée, mais elle peut n’avoir aucun signe pendant des années.'),
    qChoix('q3', 'Le test est négatif dix jours après une prise de risque. On conclut :', ['qu’il n’y a pas d’infection', 'qu’il faut refaire le test plus tard', 'que le test est abîmé'], 1, 'Les anticorps ne sont pas encore assez nombreux.'),
    qNombre('q4', 'Une personne a 650 T4 par mm³. Sans traitement, elle en perd environ 60 par an. Au bout de combien d’années descend-elle à 200 T4 par mm³ ?', 7.5, 'ans', '650 − 200 = 450 T4 à perdre, et 450 ÷ 60 = 7,5 ans.', 0.1),
    qChoix('q5', 'Partager le repas d’une personne séropositive est :', ['sans aucun risque', 'dangereux', 'dangereux si on utilise le même verre'], 0, 'La salive ne transmet pas le virus.'),
  ],
  conclusion: 'Le VIH est un virus qui se fixe sur les lymphocytes T4, y entre, s’y fait copier, puis les détruit. Après quelques semaines, l’organisme fabrique des anticorps anti-VIH : la personne devient séropositive, sans être malade. Sans traitement, les T4 diminuent pendant des années. Quand il en reste moins de 200 par mm³, des maladies opportunistes apparaissent : c’est le sida. Le traitement ne guérit pas, mais il bloque la copie du virus. Pris tous les jours, il permet de vivre normalement et de ne plus transmettre le virus. Le VIH se transmet par le sang, par les rapports sexuels non protégés, et de la mère à l’enfant. Il ne se transmet pas par la vie de tous les jours. Chacun peut se protéger, se faire dépister, et soutenir ceux qui vivent avec le virus.',
  defis: [
    defi<S>('garder-500', 'Garder plus de 500 T4', 'Commence le traitement au bon moment pour que les T4 ne descendent jamais sous 500 par mm³ en douze ans. Enregistre.', (s) => notes(s, 'evolution').some((d) => d.suivis.some((x) => x.debut !== null && x.mini >= 500)), 'Bravo : plus le dépistage est précoce, mieux les défenses sont protégées.', 'Commence le traitement plus tôt, et ne l’arrête pas.'),
    defi<S>('cinq-cassettes', 'Quatre personnes, cinq cassettes', 'Trouve le résultat sûr des quatre personnes avec cinq cassettes seulement. Enregistre.', (s) => notes(s, 'depistage').some((d) => d.statuts.length === 4 && d.cassettes === 5), 'Bravo : tu as choisi le bon moment pour tester la personne 3.', 'Pour la personne 3, un test fait aujourd’hui est-il utile ?'),
    defi<S>('sans-faute', 'Aucune idée fausse', 'Classe les neuf situations et trouve les cinq protections sans aucune erreur. Enregistre.', (s) => notes(s, 'situations').some((d) => d.classes === 9 && d.barrieres === 5 && d.rates === 0), 'Bravo : tu sais séparer les vrais risques des idées fausses.', 'Vide le présentoir et recommence en lisant bien chaque situation.'),
  ],
  limites: ['Les courbes montrent une évolution moyenne. D’une personne à l’autre, la durée sans signe va de quelques années à plus de dix ans.', 'Dans la scène, une cellule produit douze virus. En réalité, elle peut en produire des centaines ou des milliers.', 'Le virus, les anticorps et la cellule ne sont pas à la même échelle : un T4 est environ cent fois plus large qu’un virus.', 'Un seul test positif ne suffit jamais : un laboratoire le confirme par un autre test.', 'Le VIH infecte aussi d’autres cellules qui portent le même récepteur, comme certains macrophages.'],
  pistes: ['Pourquoi est-il si difficile de fabriquer un vaccin contre un virus qui change très vite ?', 'Prépare avec ton groupe un exposé de cinq minutes contre une idée fausse sur le VIH.', 'Où peut-on faire un test gratuit et confidentiel près de chez toi ? Demande au poste de santé.'],
  exercices: [
    ['Séropositif ou malade ?', 'Explique la différence entre une personne séropositive et une personne malade du sida.', 'Séropositive : elle a des anticorps anti-VIH, souvent sans aucun signe. Malade du sida : ses T4 sont devenus trop peu nombreux et des maladies opportunistes apparaissent.'],
    ['Deux courbes liées', 'Quand le nombre de virus augmente, le nombre de T4 diminue. Pourquoi ?', 'Chaque virus copié sort d’un T4 qui finit par mourir. Plus il y a de virus, plus il y a de T4 détruits.'],
    ['Le moustique', 'Un camarade dit : « Un moustique m’a piqué après avoir piqué une personne séropositive. » Que lui réponds-tu ?', 'Il ne risque rien : le virus ne se multiplie pas dans le moustique, et celui-ci n’injecte pas le sang de la personne précédente.'],
  ],
  analyse: (s) => {
    const nom = { cellule: 'virus et cellules', evolution: 'évolution', depistage: 'dépistage', situations: 'situations' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (notes(s, 'cellule').some((d) => d.essais.includes('T4') && d.essais.length > 1)) c.push('Le virus se fixe seulement sur le lymphocyte T4, qui porte un récepteur à sa forme.');
    const v = notes(s, 'evolution').at(-1)?.suivis ?? []; const [sans, avec] = [v.find((x) => x.debut === null), v.filter((x) => x.debut !== null && x.arret === null).at(-1)];
    if (sans) c.push(`Sans traitement, le sida apparaît vers l’année ${sans.sida?.toFixed(0)}.`);
    if (sans && avec) c.push(`Avec un traitement continu, le nombre de T4 ne descend pas sous ${avec.mini} par mm³.`);
    const t = notes(s, 'depistage').at(-1);
    if (t && t.statuts.length === 4) c.push('Deux personnes sont séropositives. Rien ne le montrait de l’extérieur : seul le test permet de le savoir.');
    const w = notes(s, 'situations').at(-1);
    if (w && w.classes === 9) c.push('Quatre situations sur neuf sont sans aucun risque : ce sont celles de la vie de tous les jours.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'garder-500' ? vihDepart('evolution') : d === 'cinq-cassettes' ? vihDepart('depistage') : d === 'sans-faute' ? vihDepart('situations') : vihDepart((['cellule', 'evolution', 'depistage', 'situations'].includes(mode as string) ? mode : 'cellule') as Poste)),
});
