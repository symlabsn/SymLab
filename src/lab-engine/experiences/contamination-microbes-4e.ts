/**
 * SVT 4e, leçon L10 « La contamination par les micro-organismes ». Atelier : microbes à classer,
 * voies d'entrée, culture selon la température, plaie infectée, protections. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { MICROBES, OBJETS, SITUATIONS, microbesDepart, population, type Issue, type Microbes } from '../models/microbes/modele';
import { moteurMicrobes, type MesureMicrobes } from '../models/microbes/moteur';

type S = { montage: Microbes; mesures: { n: number; donnees: MesureMicrobes }[]; vus: string[] };
const releve = (s: S, f: (d: MesureMicrobes) => boolean) => donnees(s).some(f);
const culture = (s: S, T: number) => releve(s, (d) => d.poste === 'culture' && d.temperature === T && d.heure >= 10);
const bout = (s: S, i: Issue, f: (d: MesureMicrobes) => boolean = () => true) => releve(s, (d) => d.poste === 'plaie' && d.temps >= 24 && d.issue === i && f(d));

export const contaminationMicrobes4e = atelier4e({
  id: 'contamination-microbes-4e',
  moteur: moteurMicrobes,
  dossier: 'microbes',
  chapitre: 'svt-4e:L10',
  titre: 'Comment les microbes nous contaminent',
  duree: 60,
  problematique: 'Une petite plaie peut rendre très malade. Comment des êtres invisibles entrent-ils dans le corps, et comment les arrêter ?',
  objectifs: ['Reconnaître les quatre groupes de microbes.', 'Trouver la porte d’entrée d’un microbe et le mode de contagion.', 'Suivre la prolifération des bactéries selon le temps et la température.', 'Distinguer septicémie et toxémie.', 'Distinguer barrière naturelle, asepsie et antisepsie.'],
  competences: ['Observer et classer', 'Lire une courbe', 'Comparer deux expériences', 'Choisir une mesure d’hygiène'],
  prerequis: ['La cellule (classe de 5e).', 'Le sang et ses globules blancs (leçon 3).'],
  materiel: [
    ['loupe-microbes', 'Montre le microbe du prélèvement choisi.'],
    ['mannequin-entrees', 'Corps transparent : la porte d’entrée s’allume.'],
    ['panneau-ist', 'Quatre infections, leurs signes et les moyens d’agir.'],
    ['boite-culture', 'Gelée nutritive où dix bactéries sont posées.'],
    ['etuve-culture', 'Garde la boîte à la température choisie.'],
    ['courbe-culture', 'Nombre de bactéries au cours du temps.'],
    ['coupe-plaie', 'Peau coupée : microbes, globules blancs, vaisseau.'],
    ['flacon-antiseptique', 'Détruit les microbes sur la plaie.'],
    ['courbe-plaie', 'Microbes et globules blancs pendant 24 heures.'],
    ['bacs-protection', 'Trois bacs pour huit moyens de protection.'],
  ],
  securite: ['En classe, ne cultive jamais de microbes dans une boîte ouverte : ils peuvent être dangereux.', 'Une plaie se lave tout de suite à l’eau et au savon. Va au poste de santé si elle est profonde ou sale.', 'Le tétanos s’évite par le vaccin : vérifie ton carnet.', 'Ne te moque jamais d’une personne malade ; une IST se soigne ou se contrôle, parles-en à un soignant.'],
  hypothese: ['Dix bactéries se posent sur une plaie. Dix heures plus tard, il y en a…', ['toujours dix', 'environ mille', 'plusieurs millions']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('loupe-microbes', 'mannequin-entrees', 'panneau-ist', 'boite-culture', 'etuve-culture', 'courbe-culture', 'coupe-plaie', 'flacon-antiseptique', 'courbe-plaie', 'bacs-protection')],
    ['classe', 'Classe les huit microbes', 'Observe chaque prélèvement, choisis son groupe et enregistre.', 'Un noyau ? Des cils ? Des boules, des bâtonnets, des pointes ?', (s) => releve(s, (d) => d.reconnus === MICROBES.length)],
    ['entree', 'Trouve la porte d’entrée', 'Réponds aux deux questions des six situations et enregistre.', 'Y a-t-il quelque chose entre le malade et la personne saine ?', (s) => releve(s, (d) => d.situations === SITUATIONS.length)],
    ['culture', 'Cultive à trois températures', 'Fais dix heures à 4 °C, à 37 °C et à 70 °C. Enregistre à chaque fin.', '37 °C est la température du corps.', (s) => [4, 37, 70].every((T) => culture(s, T))],
    ['plaie', 'Suis une plaie', 'Avec le staphylocoque, enregistre 24 heures sans soin, puis avec l’antiseptique mis dans les 4 premières heures.', 'Lance, arrête à 2 h, mets l’antiseptique, puis termine.', (s) => bout(s, 'guerison', (d) => d.germe === 'staphylocoque' && d.soin === null) && bout(s, 'guerison', (d) => d.germe === 'staphylocoque' && d.soin !== null && d.soin <= 4)],
    ['sang', 'Compare deux dangers', 'Enregistre une septicémie et une toxémie.', 'Défenses affaiblies avec le staphylocoque ; puis le tétanos sans soin.', (s) => bout(s, 'septicemie') && bout(s, 'toxemie')],
    ['protections', 'Range les protections', 'Place les huit objets dans le bon bac et enregistre.', 'Avant la contamination ou après ?', (s) => releve(s, (d) => d.proteges === OBJETS.length)],
  ],
  questions: [
    qChoix('q1', 'Quel microbe n’est pas une cellule ?', ['la levure', 'le virus', 'le bacille'], 1, 'Un virus ne se multiplie que dans une cellule vivante.'),
    qChoix('q2', 'Boire l’eau d’une mare et attraper le choléra, c’est une contagion…', ['directe', 'indirecte', 'impossible'], 1, 'L’eau est l’intermédiaire.'),
    qNombre('q3', 'À 37 °C, combien y a-t-il de bactéries après 3 heures ?', 640, 'bactéries', 'Six divisions : 10 → 20 → 40 → 80 → 160 → 320 → 640.'),
    qChoix('q4', 'Au réfrigérateur, à 4 °C, les bactéries…', ['meurent toutes', 'se multiplient vite', 'arrêtent presque de se multiplier'], 2, 'Elles restent vivantes : l’aliment réchauffé doit bouillir.'),
    qChoix('q5', 'Dans le tétanos, ce qui circule dans le sang est…', ['le microbe', 'sa toxine', 'un globule blanc'], 1, 'C’est une toxémie.'),
    qChoix('q6', 'Mettre des gants stériles avant de soigner est un geste…', ['d’asepsie', 'd’antisepsie', 'inutile'], 0, 'On empêche les microbes d’arriver.'),
  ],
  conclusion: 'Un microbe est un être vivant ou une particule trop petite pour l’œil nu. On distingue les bactéries (coques rondes, bacilles en bâtonnets), les protozoaires, les champignons microscopiques et les virus, qui ne sont pas des cellules. Certains sont utiles, d’autres pathogènes. La contamination est l’entrée d’un microbe par la peau blessée ou par une muqueuse : nez, bouche, organes génitaux. La contagion est directe, ou indirecte avec un intermédiaire comme l’eau, un objet ou un insecte. Au chaud et avec de la nourriture, les bactéries se divisent en deux toutes les 30 minutes environ : c’est la prolifération. Le froid l’arrête, la forte chaleur les tue. Les globules blancs avalent les microbes : c’est la phagocytose. S’ils sont débordés, les microbes passent dans le sang : septicémie. Si seule la toxine y passe : toxémie, comme dans le tétanos. L’asepsie empêche l’arrivée des microbes ; l’antisepsie les détruit sur la plaie.',
  defis: [
    defi<S>('milliers', 'Mille à l’heure juste', 'À 37 °C, enregistre la culture au premier moment où elle dépasse 1 000 bactéries.', (s) => releve(s, (d) => d.poste === 'culture' && d.temperature === 37 && d.bacteries === 1280), 'Bravo : 7 divisions, donc 3 h 30, et 1 280 bactéries.', 'Lance puis arrête entre 3 h 30 et 4 h.'),
    defi<S>('tard', 'Trop tard ?', 'Personne aux défenses affaiblies, staphylocoque : évite la septicémie en mettant l’antiseptique le plus tard possible, après 6 h.', (s) => bout(s, 'guerison', (d) => !d.defenses && d.germe === 'staphylocoque' && d.soin !== null && d.soin >= 6), 'Bravo. En vrai, on lave et on désinfecte tout de suite.', 'Arrête le temps vers 7 h et soigne.'),
    defi<S>('doux', 'Un jour de saison fraîche', 'Trouve une température où 10 bactéries deviennent 320 en 10 heures et enregistre.', (s) => releve(s, (d) => d.poste === 'culture' && d.bacteries === 320 && d.heure >= 10), 'Bravo : à 20 °C, une division toutes les 2 heures, soit 5 divisions.', 'Essaie des températures plus fraîches que le corps.'),
  ],
  limites: ['Les couleurs des microbes sont ajoutées ; les tailles ne sont pas à la même échelle d’un prélèvement à l’autre.', 'Dans la boîte, les bactéries ne manquent jamais de nourriture : en vrai, la culture finit par ralentir.', 'Les courbes de la plaie viennent d’un calcul simplifié, pas de mesures sur un malade.', 'Le tétanos met plusieurs jours à se déclarer : ici, tout tient en 24 heures.'],
  pistes: ['Pourquoi fait-on bouillir le lait et l’eau de mare ?', 'Pourquoi l’alcool ne remplace-t-il pas le vaccin contre le tétanos ?', 'Cherche ce que Louis Pasteur a montré avec ses ballons à col de cygne.', 'Dresse la liste des gestes d’asepsie du poste de santé de ton quartier.'],
  exercices: [
    ['Le lait oublié', 'Un bol de lait contient 50 bactéries. À 30 °C, elles se divisent toutes les heures. Combien y en a-t-il après 5 heures ?', '5 divisions : 50 → 100 → 200 → 400 → 800 → 1 600. Il y a 1 600 bactéries.'],
    ['Deux malades', 'Awa a des bactéries dans le sang. Modou a une petite plaie au pied et des muscles bloqués ; son sang ne contient pas de bactéries. Qui a une septicémie ? Qui a une toxémie ?', 'Awa a une septicémie : les microbes sont dans le sang. Modou a une toxémie, sans doute le tétanos : la toxine circule, pas le microbe.'],
    ['Au poste de santé', 'L’infirmier se lave les mains, met des gants, sort une pince de l’autoclave, puis passe une solution iodée sur la plaie. Range ces gestes.', 'Asepsie : mains lavées, gants, pince stérilisée. Antisepsie : solution iodée sur la plaie.'],
  ],
  analyse: (s) => {
    const notes: string[] = [];
    const l = donnees(s).filter((d) => d.poste === 'culture' && d.heure >= 10);
    if (l.length) notes.push(`Après 10 h : ${l.map((d) => `${fr(population(d.temperature, 10), 0)} à ${d.temperature} °C`).join(' ; ')}.`);
    return tableau(['n°', 'Situation', 'Résultat'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.valeur]), notes);
  },
  montage: (_m, d) => (d === 'milliers' || d === 'doux' ? microbesDepart({ poste: 'culture' }) : d === 'tard' ? microbesDepart({ poste: 'plaie', defenses: false }) : microbesDepart()),
});
