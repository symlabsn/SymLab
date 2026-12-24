/**
 * SVT 4e, leçon L7 « De la fécondation à la naissance ». Atelier : trois boîtes de gamètes, voyage de
 * l'embryon, croissance, échanges dans le placenta, étapes de la naissance. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { HEURES, MOIS, SUBSTANCES, grossesseDepart, type Boite, type Grossesse } from '../models/grossesse/modele';
import { moteurGrossesse, type MesureGrossesse } from '../models/grossesse/moteur';

type S = { montage: Grossesse; mesures: { n: number; donnees: MesureGrossesse }[]; vus: string[] };
const releve = (s: S, f: (d: MesureGrossesse) => boolean) => donnees(s).some(f);
const boite = (s: S, b: Boite) => releve(s, (d) => d.poste === 'rencontre' && d.boite === b && d.heure >= HEURES);

export const grossesse4e = atelier4e({
  id: 'fecondation-naissance-4e',
  moteur: moteurGrossesse,
  dossier: 'grossesse',
  chapitre: 'svt-4e:L7',
  titre: 'Neuf mois pour naître',
  duree: 60,
  problematique: 'Comment deux cellules donnent-elles un bébé, et comment vit-il avant de naître ?',
  objectifs: ['Prouver qu’il faut un ovule et un spermatozoïde pour former un œuf.', 'Suivre l’embryon de la trompe à l’utérus et situer la nidation.', 'Tracer et lire la croissance du bébé avant la naissance.', 'Expliquer le rôle du placenta.', 'Ordonner les étapes de la naissance.'],
  competences: ['Comparer des expériences', 'Suivre une chronologie', 'Lire une courbe de croissance', 'Expliquer des échanges'],
  prerequis: ['Les organes génitaux et le cycle (leçon 6).', 'Le rôle du sang (leçon 4).'],
  materiel: [
    ['boites-culture', 'Trois boîtes : ovules, spermatozoïdes, les deux.'],
    ['loupe-gametes', 'Montre les cellules très grossies.'],
    ['trajet-embryon', 'Appareil féminin ouvert.'],
    ['loupe-embryon', 'L’embryon jour après jour.'],
    ['uterus-grossesse', 'Utérus, placenta, cordon, poche des eaux.'],
    ['courbes-foetus', 'Longueur et masse, mois par mois.'],
    ['sang-mere', 'Il apporte dioxygène et nutriments.'],
    ['barriere-placenta', 'Filtre entre les deux sangs.'],
    ['sang-bebe', 'Il reçoit et rejette.'],
    ['uterus-naissance', 'Utérus et passage ouverts.'],
    ['ecran-naissance', 'Ouverture du col et étapes.'],
  ],
  securite: ['Une femme enceinte doit être suivie au poste de santé dès le début : les visites protègent la mère et l’enfant.', 'Pas d’alcool, pas de tabac, pas de médicament sans avis médical pendant la grossesse.', 'Un accouchement se prépare et se fait avec une sage-femme ou un médecin.'],
  hypothese: ['Le sang de la mère et le sang du bébé…', ['se mélangent dans le placenta', 'restent séparés mais échangent des substances', 'n’ont aucun contact']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('boites-culture', 'loupe-gametes', 'trajet-embryon', 'loupe-embryon', 'uterus-grossesse', 'courbes-foetus', 'sang-mere', 'barriere-placenta', 'sang-bebe', 'uterus-naissance', 'ecran-naissance')],
    ['boites', 'Compare les trois boîtes', 'Laisse passer 36 heures pour chaque boîte et enregistre.', 'Boutons « Boîte A », « B », « C ».', (s) => (['ovules', 'spermatozoides', 'ensemble'] as Boite[]).every((b) => boite(s, b))],
    ['nidation', 'Suis l’embryon', 'Avance jusqu’à la nidation et enregistre.', 'L’embryon se fixe vers le septième jour.', (s) => releve(s, (d) => d.poste === 'voyage' && d.etat === 'nide')],
    ['croissance', 'Relève la croissance', 'Enregistre trois mois différents, dont le neuvième.', 'Un mois de plus à chaque clic.', (s) => new Set(donnees(s).filter((d) => d.poste === 'croissance').map((d) => d.mois)).size >= 3 && releve(s, (d) => d.poste === 'croissance' && d.mois === MOIS)],
    ['placenta', 'Fais parler le placenta', 'Réponds juste pour les huit substances. Enregistre.', 'Regarde les grains après ta réponse.', (s) => releve(s, (d) => d.justes === SUBSTANCES.length)],
    ['naissance', 'Ordonne la naissance', 'Choisis les quatre étapes dans l’ordre. Enregistre à la fin.', 'Tout commence par des contractions.', (s) => releve(s, (d) => d.poste === 'naissance' && d.faites === 4)],
  ],
  questions: [
    qChoix('q1', 'La fécondation est l’union…', ['d’un ovule et d’un spermatozoïde', 'd’un ovule et de plusieurs spermatozoïdes', 'de deux ovules'], 0, 'Un seul spermatozoïde entre dans l’ovule.'),
    qChoix('q2', 'Chez la femme, la fécondation a lieu dans…', ['l’ovaire', 'la trompe', 'le vagin'], 1, 'L’embryon rejoint ensuite l’utérus.'),
    qChoix('q3', 'La nidation, c’est…', ['la fixation de l’embryon dans la muqueuse de l’utérus', 'la sortie du bébé', 'la formation de l’ovule'], 0, 'Elle a lieu vers le septième jour.'),
    qNombre('q4', 'À 3 mois le fœtus mesure 10 cm, à 5 mois 25 cm. De combien de centimètres a-t-il grandi ?', 15, 'cm', '25 − 10 = 15.'),
    qChoix('q5', 'Le premier signe d’une grossesse est souvent…', ['de la fièvre', 'l’arrêt des règles', 'une douleur au bras'], 1, 'Un test ou une visite au poste de santé le confirme.'),
    qChoix('q6', 'Pourquoi l’alcool est-il interdit à une femme enceinte ?', ['Il fait grandir le bébé trop vite', 'Il traverse le placenta et abîme le bébé', 'Il reste dans l’estomac'], 1, 'Il n’existe pas de dose sans danger.'),
  ],
  conclusion: 'La fécondation est l’union d’un ovule et d’un seul spermatozoïde, dans une trompe. La cellule-œuf obtenue se divise en avançant vers l’utérus. Vers le septième jour, l’embryon se fixe dans la muqueuse : c’est la nidation, et les règles s’arrêtent. L’embryon baigne dans la poche des eaux, ou amnios. À la fin du deuxième mois, tous ses organes sont ébauchés : on l’appelle ensuite fœtus. Il grandit jusqu’à environ 50 cm et 3,3 kg. Le placenta lui apporte le dioxygène et les nutriments de la mère et reprend le dioxyde de carbone et l’urée, sans mélange des deux sangs. Il arrête la plupart des bactéries, mais laisse passer l’alcool, le tabac et certains microbes. Après environ neuf mois, l’utérus se contracte, le col s’ouvre, la tête sort, puis le corps, et enfin le placenta : c’est la délivrance.',
  defis: [
    defi<S>('mille', 'Mille grammes', 'Trouve le premier mois où la masse dépasse 1 kg et enregistre.', (s) => releve(s, (d) => d.poste === 'croissance' && d.mois === 7), 'Bravo : à 7 mois, le fœtus pèse 1,5 kg.', 'À 6 mois, il pèse encore 900 g.'),
    defi<S>('dangers', 'Les dangers cachés', 'Retrouve les deux substances dangereuses qui traversent, et enregistre.', (s) => releve(s, (d) => d.reponses.alcool === 'bebe' && d.reponses.tabac === 'bebe'), 'Bravo : l’alcool et la nicotine passent tous les deux.', 'Cherche parmi les huit substances.'),
    defi<S>('ordre', 'Sage-femme en herbe', 'Remets les quatre étapes dans l’ordre et enregistre.', (s) => releve(s, (d) => d.poste === 'naissance' && d.faites === 4), 'Bravo : la délivrance vient en dernier.', 'Le placenta ne sort jamais avant le bébé.'),
  ],
  limites: ['Les longueurs et les masses sont des moyennes arrondies : chaque bébé est différent.', 'Les gamètes et les embryons sont très agrandis, sans la même échelle.', 'La naissance est montrée sur un modèle ouvert, en quelques secondes ; elle dure plusieurs heures.', 'Certains bébés naissent autrement, par exemple par césarienne, une opération faite à l’hôpital.'],
  pistes: ['Pendant quel mois le fœtus grossit-il le plus ?', 'Pourquoi les règles s’arrêtent-elles après la nidation ?', 'Que se passerait-il si l’embryon se fixait dans la trompe ?', 'Enquête : quelles visites sont proposées aux femmes enceintes dans ton poste de santé ?'],
  exercices: [
    ['Courbe', 'Un fœtus pèse 45 g à 3 mois, 200 g à 4 mois, 450 g à 5 mois et 900 g à 6 mois. Pendant quel mois a-t-il pris le plus de masse ?', '200 − 45 = 155 g ; 450 − 200 = 250 g ; 900 − 450 = 450 g. C’est pendant le sixième mois.'],
    ['Suivi', 'Sur 1 000 accouchements d’une région imaginaire, on compte 24 bébés en danger sans visite prénatale et 6 avec un suivi régulier. Compare et conclus.', '24 ÷ 6 = 4 : il y a quatre fois moins de bébés en danger avec le suivi. Les visites permettent de repérer et de soigner les problèmes à temps.'],
    ['Vrai ou faux', 'Corrige les phrases fausses : a) Le bébé respire dans l’utérus avec ses poumons. b) La nidation a lieu dans l’utérus. c) Les deux sangs se mélangent.', 'a) Faux : le dioxygène lui vient du sang de la mère par le placenta et le cordon. b) Vrai. c) Faux : ils restent séparés par le placenta.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    const l = donnees(s).filter((d) => d.poste === 'croissance').sort((a, b) => a.mois - b.mois);
    const [a, b] = [l[0], l.at(-1)];
    if (a && b && a.mois !== b.mois) notes.push(`De ${fr(a.mois, 0)} à ${fr(b.mois, 0)} mois, la longueur passe de ${fr(a.longueur, 1)} à ${fr(b.longueur, 1)} cm.`);
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'mille' ? grossesseDepart({ poste: 'croissance', mois: 3 }) : d === 'dangers' ? grossesseDepart({ poste: 'echanges' }) : d === 'ordre' ? grossesseDepart({ poste: 'naissance' }) : grossesseDepart()),
});
