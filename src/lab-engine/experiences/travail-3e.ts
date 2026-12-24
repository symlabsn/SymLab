/**
 * Physique-chimie 3e, chapitre P4 « Travail et puissance mécaniques ». Atelier : pousser un wagonnet de sel dans
 * plusieurs directions, tirer une charrette, remonter l'eau d'un puits. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { travailDepart, type Poste, type Travail } from '../models/travail/modele';
import { moteurTravail, type MesureTravail } from '../models/travail/moteur';

type S = { montage: Travail; mesures: { n: number; donnees: MesureTravail }[]; vus: string[] };
const faits = (s: S) => s.mesures.map((m) => m.donnees).filter((d) => d && d.lance && !d.limite);
const note = (s: S, f: (d: MesureTravail) => boolean) => faits(s).some(f);
/** Deux essais enregistrés qui vérifient ensemble une condition. */
const deux = (s: S, f: (a: MesureTravail, b: MesureTravail) => boolean) => faits(s).some((a) => faits(s).some((b) => a !== b && f(a, b)));

export const travail3e = atelier3e({
  id: 'travail-puissance-3e',
  moteur: moteurTravail,
  dossier: 'travail',
  chapitre: 'pc-3e:P4',
  titre: 'Le sel, la charrette et le puits',
  duree: 60,
  problematique: 'Une personne et une pompe remontent la même quantité d’eau du même puits. Font-elles le même travail ? Ont-elles la même puissance ?',
  objectifs: ['Reconnaître un travail moteur, un travail résistant et un travail nul.', 'Calculer le travail d’une force constante parallèle au déplacement.', 'Calculer une puissance moyenne et la relier à la vitesse.', 'Distinguer travail et puissance.'],
  competences: ['Faire varier un seul paramètre', 'Lire une distance, une durée, une force', 'Exploiter un graphique distance-durée'],
  prerequis: ['Caractéristiques d’une force (P3).', 'Poids, P = m × g (4e, P2).', 'Vitesse moyenne et proportionnalité.'],
  materiel: [
    ['wagonnet-sel', '200 kg de sel et d’acier, sur des rails presque sans frottement.'],
    ['ouvrier-pousseur', 'Il exerce une force constante, dans la direction choisie.'],
    ['bornes-distance', 'Une borne tous les mètres le long des rails.'],
    ['charrette-cheval', 'Charrette de 200 kg à pneus, tirée par un cheval.'],
    ['sacs-mil', 'Sacs de mil de 50 kg à charger.'],
    ['pistes-roulage', 'Goudron, latérite ou sable.'],
    ['puits-coupe', 'Puits en coupe : corde, poulie, seau, repères de profondeur.'],
    ['pompe-solaire', 'Pompe immergée alimentée par des panneaux solaires.'],
    ['tableau-mesures', 'Il affiche la distance, la durée et la force pendant l’essai.'],
  ],
  securite: ['Ne te place jamais devant un wagonnet ou une charrette en mouvement.', 'Ne te penche pas au-dessus d’un puits ; tiens la corde à distance de la margelle.', 'Un animal a besoin de repos, d’eau et d’une charge adaptée.'],
  hypothese: ['On remonte un seau de 20 kg du même puits, une fois lentement, une fois vite. À ton avis…', ['le travail est plus grand quand on va vite', 'le travail est le même, la puissance est plus grande quand on va vite', 'le travail et la puissance sont les mêmes']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('wagonnet-sel', 'ouvrier-pousseur', 'bornes-distance', 'charrette-cheval', 'sacs-mil', 'pistes-roulage', 'puits-coupe', 'pompe-solaire', 'tableau-mesures')],
    ['moteur', 'Pousser vers l’avant', 'Pousse le wagonnet dans le sens du déplacement, puis enregistre.', 'Bouton « Lancer l’essai ». Compare la vitesse avant et après.', (s) => note(s, (d) => d.poste === 'wagonnet' && d.sens === 'avant')],
    ['directions', 'Changer de direction', 'Enregistre un essai avec une force perpendiculaire, puis un essai avec une force en sens contraire.', 'Garde la même valeur de force et la même longueur.', (s) => note(s, (d) => d.poste === 'wagonnet' && d.sens === 'cote') && note(s, (d) => d.poste === 'wagonnet' && d.sens === 'arriere')],
    ['distance', 'Deux fois plus loin', 'Avec la charrette, enregistre deux essais identiques où seule la distance change.', 'Par exemple 100 m puis 200 m. Compare les travaux.', (s) => deux(s, (a, b) => a.poste === 'charrette' && b.poste === 'charrette' && a.F === b.F && a.vitesse === b.vitesse && a.l !== b.l)],
    ['allure', 'Au pas ou au trot', 'Même charge, même piste, même distance : change seulement l’allure du cheval et enregistre.', 'Que devient le travail ? Que devient la puissance ?', (s) => deux(s, (a, b) => a.poste === 'charrette' && b.poste === 'charrette' && a.F === b.F && a.l === b.l && a.vitesse !== b.vitesse)],
    ['puits', 'Remonter l’eau', 'Remonte un seau d’eau à la main et enregistre.', 'La force de la corde est égale au poids de l’eau.', (s) => note(s, (d) => d.poste === 'puits' && d.moyen === 'main' && d.mouvement === 'monter')],
    ['moyens', 'Main, treuil ou pompe', 'Remonte la même quantité d’eau de la même profondeur avec un autre moyen, plus vite. Enregistre.', 'Le travail change-t-il ? Et la puissance ?', (s) => deux(s, (a, b) => a.poste === 'puits' && b.poste === 'puits' && a.W === b.W && a.moyen !== b.moyen && a.P !== b.P)],
  ],
  questions: [
    qNombre('q1', 'Une force de 80 N, dans le sens du déplacement, agit sur 25 m. Calcule son travail, en joules.', 2000, 'J', 'W = F × l = 80 × 25 = 2 000.', 1),
    qChoix('q2', 'Un wagonnet roule sur des rails horizontaux. Le travail de son poids est…', ['moteur', 'résistant', 'nul'], 2, 'Le poids est vertical, perpendiculaire au déplacement horizontal : son travail est nul.'),
    qNombre('q3', 'On remonte 30 kg d’eau de 20 m en 40 s. Quelle est la puissance, en watts (g = 10 N/kg) ?', 150, 'W', 'P = 300 N ; W = 300 × 20 = 6 000 J ; 6 000 ÷ 40 = 150.', 1),
    qChoix('q4', 'Le cheval fait le même trajet avec la même charge, mais deux fois plus vite. Son travail…', ['est le même, et sa puissance double', 'double, et sa puissance est la même', 'double, et sa puissance double'], 0, 'La force et la distance n’ont pas changé, mais la durée est divisée par deux.'),
    qChoix('q5', 'Pendant qu’un seau descend au bout de la corde, le travail du poids est…', ['moteur', 'résistant', 'nul'], 0, 'Le poids a le même sens que le déplacement : son travail est moteur ; celui de la corde est résistant.'),
  ],
  conclusion: 'Une force travaille quand son point d’application se déplace. Si elle est constante et parallèle au déplacement, W = F × l, en joules. Son travail est moteur quand elle a le même sens que le déplacement, résistant quand elle a le sens contraire, et nul quand elle lui est perpendiculaire. Le travail ne dépend pas de la durée : remonter la même eau du même puits demande le même travail à la main ou avec une pompe. La puissance, elle, mesure la rapidité avec laquelle le travail est fait : P = W ÷ t, en watts. À vitesse constante, on a aussi P = F × v. La pompe est plus puissante parce qu’elle fait le même travail en moins de temps.',
  defis: [
    defi<S>('arret', 'Freiner pile', 'Arrête le wagonnet au bout de 8 m exactement, puis enregistre.', (s) => note(s, (d) => d.poste === 'wagonnet' && d.arret && Math.abs(d.l - 8) < 0.05), 'Bravo : le travail résistant de −400 J a suffi à arrêter le wagonnet.', 'Pousse en sens contraire. Si la force double, la distance d’arrêt est divisée par deux.'),
    defi<S>('endurance', 'Un travail de 60 kJ', 'Sur la latérite, fais faire au cheval un travail de 60 kJ sans dépasser 400 W. Enregistre.', (s) => note(s, (d) => d.poste === 'charrette' && d.piste === 'laterite' && Math.abs(d.W - 60000) < 1 && d.P <= 400), 'Bravo : force × distance = 60 000 J, à une allure raisonnable.', 'Choisis d’abord la force avec la charge, puis calcule la distance : 60 000 ÷ F.'),
    defi<S>('minuteur', 'Vingt secondes', 'Remonte 30 kg d’eau d’une profondeur de 20 m en 20 s, puis enregistre.', (s) => note(s, (d) => d.poste === 'puits' && d.mouvement === 'monter' && d.eau === 30 && d.profondeur === 20 && Math.abs(d.t - 20) < 0.05), 'Bravo : il faut 300 W, trop pour une personne, facile pour une machine.', 'Calcule la vitesse de montée : 20 m en 20 s. Une personne ne dépasse pas 120 W.'),
  ],
  limites: ['On prend g = 10 N/kg pour simplifier les calculs.', 'Les rails sont supposés sans frottement ; ceux d’un vrai wagonnet freinent un peu.', 'La vitesse de la charrette et du seau est constante : on ne montre ni le démarrage ni l’arrêt.', 'La masse du seau et de la corde, les frottements de la poulie et de l’eau dans le tuyau sont négligés.', 'Les limites de force et de puissance sont des ordres de grandeur pour un effort court.', 'La profondeur du puits est dessinée plus petite que la réalité, et le film des longs trajets est accéléré.'],
  pistes: ['Chronomètre-toi en montant un escalier : calcule le travail de ton poids, puis ta puissance.', 'Cherche la puissance écrite sur un ventilateur, une moto ou un moulin à mil.', 'Un cheval-vapeur vaut environ 736 W : compare avec la puissance du cheval de l’atelier.'],
  exercices: [
    ['Le frein du vélo', 'Un frein exerce 120 N, en sens contraire du mouvement, sur 5 m. Calcule le travail de cette force et donne sa nature.', '120 × 5 = 600 : la force fait un travail résistant de −600 J.'],
    ['Le moulin à mil', 'Un moulin a une puissance de 2 500 W. Quel travail fournit-il en 2 minutes ?', 'W = P × t = 2 500 × 120 = 300 000 J, soit 300 kJ.'],
    ['Le porteur', 'Un porteur marche à plat avec un sac de 25 kg sur la tête. Quel est le travail du poids du sac ?', 'Il est nul : le poids est vertical et le déplacement est horizontal. Le porteur se fatigue quand même, car ses muscles restent contractés.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Essai', 'F (N)', 'l (m)', 't (s)', 'W (J)', 'P (W)', 'Travail'],
      s.mesures.map(({ n, donnees: d }) => (!d.lance || d.limite ? [n, d.texte, fr(d.F), '-', '-', '-', '-', d.limite ? 'impossible' : 'non lancé'] : [n, d.texte.split(' : ')[0], fr(d.F), fr(d.l, 1), fr(d.t, 1), fr(d.W), fr(d.P), d.nature])),
      deux(s, (a, b) => a.W === b.W && a.W !== 0 && a.P !== b.P) ? ['Deux essais ont le même travail mais pas la même puissance : le plus rapide est le plus puissant.'] : [],
    ),
  montage: (mode, d) => (d === 'arret' ? travailDepart('wagonnet', { force: 20 }) : d === 'endurance' ? travailDepart('charrette') : d === 'minuteur' ? travailDepart('puits', { eau: 30, profondeur: 20 }) : travailDepart((['wagonnet', 'charrette', 'puits'].includes(mode as string) ? mode : 'wagonnet') as Poste)),
});
