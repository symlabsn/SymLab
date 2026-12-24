/**
 * SVT 3e, leçon L5 « La fermentation, un autre moyen de se procurer de l'énergie ». Atelier : suivre des levures avec ou sans
 * air, faire lever cinq pâtes à pain, transformer du lait en yaourt, compter des levures. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { fermentationDepart, type Fermentation, type Poste } from '../models/fermentation/modele';
import { moteurFermentation, type MesureFermentation } from '../models/fermentation/moteur';

type S = { montage: Fermentation; mesures: { n: number; donnees: MesureFermentation }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const teste = (d: MesureFermentation) => d.testGlucose !== '' && d.testAlcool !== '';
const sansAir = (s: S) => notes(s, 'flacon').some((d) => d.levures === 'vivantes' && d.glucose && !d.air && d.fini && teste(d));
const temoin = (s: S) => notes(s, 'flacon').some((d) => d.levures !== 'vivantes' && d.glucose && d.t >= 2 && teste(d));
const avecAir = (s: S) => notes(s, 'flacon').some((d) => d.levures === 'vivantes' && d.glucose && d.air && d.fini && teste(d));
const pains = (s: S) => notes(s, 'pate').some((d) => d.cuit && d.t >= 45);
const yaourt = (s: S) => notes(s, 'lait').some((d) => d.seme && d.pris && d.penche);
const compte = (s: S) => notes(s, 'comptage').some((d) => d.justes === 2 && d.t >= 6);

export const fermentation3e = atelier3e({
  id: 'fermentation-3e',
  moteur: moteurFermentation,
  dossier: 'fermentation',
  chapitre: 'svt-3e:L5',
  titre: 'Au travail, les levures !',
  duree: 55,
  problematique: 'La pâte à pain gonfle, le lait devient yaourt : des êtres vivants invisibles sont à l’œuvre. Comment obtiennent-ils leur énergie quand l’air manque ?',
  objectifs: ['Montrer que les levures vivantes transforment le glucose en alcool et en gaz carbonique quand l’air manque.', 'Comparer la respiration et la fermentation.', 'Expliquer le rôle des microbes dans la pâte à pain et le yaourt.', 'Relier l’énergie libérée au nombre de levures.'],
  competences: ['Utiliser un témoin', 'Interpréter des tests', 'Compter au microscope et comparer'],
  prerequis: ['Cellule et microbes ; test à l’eau de chaux.'],
  materiel: [
    ['flacon-levures', 'Un flacon de 200 mL d’eau, avec ou sans glucose, avec ou sans levures.'],
    ['chaux-ballon', 'L’eau de chaux, qui se trouble avec le gaz carbonique, et un ballon qui recueille le gaz.'],
    ['pompe-bulles', 'Une pompe qui envoie de l’air dans le flacon.'],
    ['bandelettes-levures', 'Deux bandelettes : une pour le glucose, une pour l’alcool.'],
    ['bains-pate', 'Cinq éprouvettes de pâte à pain, de 5 à 60 °C.'],
    ['planche-pains', 'Les cinq pains obtenus, coupés en deux.'],
    ['pots-lait', 'Deux pots du même lait dans une étuve.'],
    ['sonde-lait', 'Un pH-mètre pour suivre l’acidité du lait.'],
    ['cellule-comptage', 'Un rectangle quadrillé vu au microscope, pour compter les levures.'],
  ],
  securite: ['Ne goûte jamais ce qui se trouve dans un flacon de laboratoire.', 'Laisse une sortie au gaz : un flacon bouché peut éclater.', 'Lave-toi les mains, et garde le lait au frais.'],
  hypothese: ['On enferme des levures vivantes et du glucose dans un flacon, sans air. Que vont-elles faire ?', ['mourir aussitôt, car il faut de l’air pour vivre', 'transformer le glucose et dégager un gaz', 'fabriquer de l’oxygène']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('flacon-levures', 'chaux-ballon', 'pompe-bulles', 'bandelettes-levures', 'bains-pate', 'planche-pains', 'pots-lait', 'sonde-lait', 'cellule-comptage')],
    ['sans-air', 'Des levures sans air', 'Levures vivantes, glucose, sans air. Lance l’horloge jusqu’à ce que tout le glucose soit utilisé, fais les deux tests et enregistre.', 'À 35 °C, il faut environ deux heures.', sansAir],
    ['temoin', 'Le témoin', 'Refais l’expérience avec des levures bouillies, ou sans levures. Attends deux heures, teste et enregistre.', 'Un seul facteur change : la présence de levures vivantes.', temoin],
    ['avec-air', 'Les mêmes, avec de l’air', 'Remets des levures vivantes et branche la pompe à air. Attends la fin du glucose, teste et enregistre.', 'Avec l’air, le glucose dure plus longtemps. Regarde surtout le test de l’alcool.', avecAir],
    ['pain', 'La pâte lève', 'Laisse lever les cinq pâtes au moins 45 min, puis mets-les au four. Enregistre.', 'Compare la hauteur des pâtes, puis les trous de la mie.', pains],
    ['yaourt', 'Du lait au yaourt', 'Ajoute des ferments dans le pot A seulement. Attends que le lait caille, penche les pots et enregistre.', 'Le pot B, sans ferments, est le témoin.', yaourt],
    ['compter', 'Compte les levures', 'Laisse pousser les deux cultures au moins 6 h, compte les levures de chaque rectangle et enregistre.', 'Compte rangée par rangée. Une levure et son bourgeon comptent pour une.', compte],
  ],
  questions: [
    qChoix('q1', 'La fermentation alcoolique transforme le glucose en :', ['alcool et gaz carbonique', 'eau et dioxygène', 'acide lactique et eau'], 0, 'C’est ce que montrent la bandelette verte et l’eau de chaux trouble.'),
    qChoix('q2', 'À quoi sert le flacon de levures bouillies ?', ['à aller plus vite', 'à prouver que ce sont les levures vivantes qui agissent', 'à nettoyer le flacon'], 1, 'C’est le témoin : tout est pareil, sauf que les levures sont mortes.'),
    qChoix('q3', 'Pourquoi le lait caille-t-il dans le pot A ?', ['parce qu’il sèche', 'parce que les ferments fabriquent de l’acide lactique', 'parce que l’étuve le cuit'], 1, 'L’acide lactique fait baisser le pH ; vers 4,6 les protéines du lait s’agglutinent.'),
    qNombre('q4', 'Tu comptes 40 levures dans un rectangle. Une levure comptée vaut 2 millions de levures par mL. Combien y a-t-il de millions de levures par mL ?', 80, 'millions', '40 × 2 = 80.', 0.01),
    qChoix('q5', 'Pour une même quantité de glucose, la fermentation libère :', ['plus d’énergie que la respiration', 'autant d’énergie', 'beaucoup moins d’énergie'], 2, 'Une grande partie de l’énergie du glucose reste dans l’alcool.'),
  ],
  conclusion: 'Sans air, les levures ne meurent pas : elles fermentent. La fermentation alcoolique transforme le glucose en alcool et en gaz carbonique, et libère un peu d’énergie. Avec de l’air, les levures respirent : elles utilisent du dioxygène, rejettent de l’eau et du gaz carbonique, et ne fabriquent pas d’alcool. La respiration libère environ treize fois plus d’énergie pour la même quantité de glucose, donc les levures se multiplient davantage. Dans la pâte à pain, le gaz carbonique forme les trous de la mie, et la cuisson chasse l’alcool. Dans le yaourt, ce sont des bactéries, les ferments lactiques, qui transforment le sucre du lait en acide lactique : le lait devient acide et caille. Ces microbes ont besoin d’une température douce : le froid les ralentit, une forte chaleur les tue.',
  defis: [
    defi<S>('demi-litre', 'Un demi-litre de gaz', 'Recueille au moins 0,5 L de gaz carbonique dans le ballon en moins de 2 h 30. Enregistre.', (s) => notes(s, 'flacon').some((d) => !d.air && d.co2 >= 0.5 && d.t <= 2.5), 'Bravo : tu as trouvé la température préférée des levures.', 'Trop froid, elles sont lentes ; au-dessus de 47 °C, elles meurent. Essaie entre 30 et 40 °C.'),
    defi<S>('yaourt-rapide', 'Yaourt express', 'Obtiens un yaourt en 4 h 20 au plus. Enregistre dès que le lait a caillé.', (s) => notes(s, 'lait').some((d) => d.seme && d.pris && d.t <= 4 + 1 / 3 + 0.01), 'Bravo : c’est la température d’une vraie yaourtière.', 'Les ferments lactiques aiment plus chaud que les levures. Avance l’horloge avec le curseur, par petits pas.'),
    defi<S>('triple', 'Trois fois plus', 'Trouve un moment où la culture avec air contient au moins trois fois plus de levures que l’autre. Compte les deux et enregistre.', (s) => notes(s, 'comptage').some((d) => d.justes === 2 && d.avecAir >= 3 * d.sansAir), 'Bravo : l’énergie de la respiration se voit au nombre de levures.', 'Au début, les deux cultures se ressemblent. Attends que la culture sans air manque de glucose.'),
  ],
  limites: ['Avec beaucoup de sucre, de vraies levures fermentent un peu même en présence d’air. L’atelier sépare les deux cas.', 'Le gaz carbonique dissous dans l’eau n’est pas compté.', 'La vitesse des réactions est donnée pour 35 °C avec beaucoup de levures fraîches. Elle change d’une levure à l’autre.', 'Une vraie pâte finit par retomber quand elle lève trop longtemps.'],
  pistes: ['Prépare deux boules de pâte à la maison : l’une au réfrigérateur, l’autre à l’ombre dans la cuisine. Compare après une heure.', 'Demande à un boulanger comment il règle la température et le temps de repos.', 'Compare une cuillerée de lait frais et une de lait caillé avec du papier pH.'],
  exercices: [
    ['Le ballon', 'Une bouteille contient de l’eau tiède, du sucre et de la levure. Un ballon la ferme : il gonfle. Quel gaz contient-il ? Comment le vérifier ?', 'Du gaz carbonique. On le fait passer dans de l’eau de chaux : elle se trouble.'],
    ['La levure et le réfrigérateur', 'Pourquoi une pâte à pain ne lève-t-elle presque pas au réfrigérateur ?', 'À 5 °C, les levures sont très ralenties : elles produisent très peu de gaz carbonique.'],
    ['Yaourt raté', 'Awa verse les ferments dans du lait à 80 °C. Le lait reste liquide. Pourquoi ?', 'Les ferments lactiques sont des êtres vivants : à 80 °C, ils meurent. Il faut laisser refroidir vers 43 °C.'],
  ],
  analyse: (s) => {
    const nom = { flacon: 'flacon', pate: 'pâte', lait: 'lait', comptage: 'comptage' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (sansAir(s)) c.push('Sans air : le glucose a disparu, de l’alcool et du gaz carbonique sont apparus.');
    if (temoin(s)) c.push('Témoin : sans levures vivantes, rien ne change. Ce sont bien les levures qui agissent.');
    if (avecAir(s)) c.push('Avec air : le glucose a disparu, mais il n’y a pas d’alcool. Les levures ont respiré.');
    if (pains(s)) c.push('La pâte lève le plus à 35 °C, très peu à 5 °C et pas du tout à 60 °C.');
    if (yaourt(s)) c.push('Pot A : les ferments ont acidifié le lait, qui a caillé. Pot B : rien n’a changé.');
    if (compte(s)) c.push('Avec la même quantité de glucose, les levures qui respirent sont plus nombreuses.');
    return tableau(['n°', 'Poste', 'Expérience', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'demi-litre' ? fermentationDepart('flacon', { T: 20 }) : d === 'yaourt-rapide' ? fermentationDepart('lait', { Tl: 30 }) : d === 'triple' ? fermentationDepart('comptage') : fermentationDepart((['flacon', 'pate', 'lait', 'comptage'].includes(mode as string) ? mode : 'flacon') as Poste)),
});
