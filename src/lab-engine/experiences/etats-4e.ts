/**
 * Physique-chimie 4e, chapitre P1 « Introduction aux sciences physiques ». Atelier : suivre la
 * température d'un corps pur qui change d'état, puis classer huit phénomènes.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { etatsDepart, type Etats } from '../models/etats/modele';
import { NOM_PHASE, duree, moteurEtats, type MesureEtats } from '../models/etats/moteur';

type S = { montage: Etats; mesures: { n: number; donnees: MesureEtats }[]; vus: string[] };
const releve = (s: S, f: (d: MesureEtats) => boolean) => donnees(s).some(f);

export const etats4e = atelier4e({
  id: 'changements-etat-4e',
  moteur: moteurEtats,
  dossier: 'etats',
  chapitre: 'pc-4e:P1',
  titre: 'De la glace à la vapeur, et la table des phénomènes',
  problematique: 'On chauffe sans arrêt un bécher de glace. Sa température monte-t-elle sans arrêt ? Et comment savoir si une transformation est physique ou chimique ?',
  objectifs: ['Observer et nommer les changements d’état.', 'Tracer la température en fonction du temps et repérer un palier.', 'Vérifier que la masse se conserve pendant un changement d’état.', 'Distinguer un phénomène physique d’un phénomène chimique.'],
  competences: ['Suivre un protocole', 'Lire un thermomètre et une courbe', 'Formuler et tester une hypothèse', 'Justifier un classement par une preuve'],
  prerequis: ['Les trois états de l’eau.', 'Lire un graphique (5e).'],
  materiel: [
    ['plaque-chauffante', 'Elle fournit toujours la même énergie chaque seconde.'],
    ['bain-froid', 'Glace et sel : il descend à −20 °C.'],
    ['thermometre-labo', 'Il plonge dans le bécher, sans toucher le fond.'],
    ['couvercle-froid', 'La vapeur s’y refroidit et redevient liquide.'],
    ['balance-labo', 'Elle pèse l’eau recueillie sous le couvercle.'],
    ['ecran-mesure', 'Il trace la température en fonction du temps.'],
    ['table-fusion', 'Des températures de fusion connues, pour identifier un corps.'],
    ['table-phenomenes', 'Huit transformations à déclencher et à observer.'],
    ['essai-controle', 'Un second essai montre si l’on retrouve la substance de départ.'],
  ],
  securite: ['Au laboratoire : lunettes, cheveux attachés, et jamais les mains nues sur un bécher chaud.', 'La vapeur brûle : on ne se penche pas au-dessus d’un liquide qui bout.', 'Le naphtalène et la naphtaline sont toxiques : dans la réalité, seul le professeur les manipule, sous une hotte.'],
  hypothese: ['On chauffe un mélange d’eau et de glace. Tant qu’il reste de la glace, la température…', ['monte régulièrement', 'reste constante', 'descend']],
  protocole: [
    ['materiel', 'Découvre la paillasse', 'Touche les appareils, puis la table des phénomènes.', 'Neuf éléments, dans la boîte à matériel ou dans la scène.', vuTout('plaque-chauffante', 'bain-froid', 'thermometre-labo', 'couvercle-froid', 'balance-labo', 'ecran-mesure', 'table-fusion', 'table-phenomenes', 'essai-controle')],
    ['fusion', 'Fais fondre la glace', 'Chauffe la glace et enregistre une mesure pendant qu’il y a à la fois de la glace et de l’eau.', 'Avance d’une minute, puis enregistre. La fusion dure presque trois minutes.', (s) => releve(s, (d) => d.corps === 'eau' && d.phase === 'fusion' && d.mode === 'chauffe')],
    ['palier', 'Lis le premier palier', 'Écris dans les réglages la température du palier de fusion.', 'C’est la partie horizontale de la courbe.', (s) => !!s.montage.paliers.fusion?.juste || releve(s, (d) => !!d.paliers.fusion?.juste)],
    ['masse', 'La masse a-t-elle changé ?', 'Quand toute la glace a fondu, enregistre et compare la masse de liquide avec les 100 g de glace du départ.', 'Aucune eau n’est encore partie en vapeur.', (s) => releve(s, (d) => d.corps === 'eau' && d.phase === 'liquide' && d.masses.solide < 0.01 && d.masses.vapeur < 0.01)],
    ['ebullition', 'Va jusqu’à l’ébullition', 'Continue à chauffer, note la température du palier d’ébullition, puis enregistre.', 'Il faut environ sept minutes depuis le début.', (s) => releve(s, (d) => d.phase === 'ebullition' && !!d.paliers.ebullition?.juste)],
    ['liquefaction', 'Récupère la vapeur', 'Pose le couvercle froid et recueille au moins 10 g d’eau, puis enregistre.', 'La vapeur touche le couvercle, se refroidit et redevient liquide.', (s) => releve(s, (d) => d.masses.recueilli >= 10)],
    ['solidification', 'Refais de la glace', 'Plonge le bécher dans le bain froid et enregistre pendant la solidification.', 'Il faut d’abord que l’eau refroidisse jusqu’à 0 °C : avance plusieurs minutes.', (s) => releve(s, (d) => d.corps === 'eau' && d.phase === 'fusion' && d.mode === 'froid')],
    ['phenomenes', 'Classe les huit phénomènes', 'Déclenche chaque phénomène, regarde l’essai de contrôle et classe-le, puis enregistre.', 'Nouvelle substance : chimique. Même substance : physique.', (s) => releve(s, (d) => d.justes === 8)],
  ],
  questions: [
    qChoix('q1', 'Pendant la fusion de la glace, on chauffe toujours. La température…', ['monte lentement', 'reste à 0 °C', 'monte jusqu’à 100 °C'], 1, 'L’énergie reçue sert à faire fondre la glace : c’est un palier.'),
    qNombre('q2', 'On fait fondre 80 g de glace dans un récipient fermé. Quelle masse d’eau liquide obtient-on, en g ?', 80, 'g', 'La masse se conserve pendant un changement d’état.'),
    qChoix('q3', 'La buée qui se dépose sur une bouteille froide est due à :', ['une fusion', 'une liquéfaction', 'une sublimation', 'une solidification'], 1, 'La vapeur d’eau de l’air devient liquide au contact de la paroi froide.'),
    qChoix('q4', 'Quel indice prouve un phénomène chimique ?', ['La forme a changé', 'Une nouvelle substance est apparue', 'La température a changé'], 1, 'Forme et température peuvent changer sans nouvelle substance.'),
    qChoix('q5', 'Le sucre dissous dans l’eau :', ['a disparu', 'est devenu de l’eau', 'est toujours du sucre'], 2, 'On le retrouve en faisant évaporer l’eau.'),
    qNombre('q6', 'Un solide blanc fond à 69 °C. Combien de degrés faut-il lui faire gagner depuis 25 °C pour atteindre la fusion ?', 44, '°C', '69 − 25 = 44.'),
  ],
  conclusion: 'Quand on chauffe un corps pur, sa température monte, sauf pendant ses changements d’état : elle reste alors constante, c’est un palier. Pour l’eau, sous la pression atmosphérique normale, le palier de fusion est à 0 °C et le palier d’ébullition à 100 °C. En refroidissant, on repasse par les mêmes températures : liquéfaction puis solidification. La masse totale ne change pas. Un changement d’état, une dissolution ou une déformation sont des phénomènes physiques : la substance reste la même. Une combustion, la rouille ou le caillage du lait sont des phénomènes chimiques : de nouvelles substances se forment.',
  defis: [
    defi<S>('solide-x', 'Le solide mystère', 'Trouve la température de fusion du solide X, donne son nom à l’aide de la table, puis enregistre.', (s) => releve(s, (d) => d.corps === 'inconnu' && !!d.paliers.fusion?.juste && !!d.nomX?.juste), 'Bravo : le palier est à 80 °C, le solide X est du naphtalène.', 'Chauffe jusqu’au palier, lis la température et cherche-la dans la table.'),
    defi<S>('distillat', 'La moitié du bécher', 'Recueille entre 48 g et 52 g d’eau sous le couvercle froid, puis enregistre.', (s) => releve(s, (d) => d.masses.recueilli >= 48 && d.masses.recueilli <= 52), 'Bravo : l’eau évaporée est redevenue liquide, sans perte.', 'Pose le couvercle avant l’ébullition et arrête la plaque au bon moment.'),
    defi<S>('sans-erreur', 'Quatre preuves', 'Classe correctement les quatre phénomènes chimiques, avec leur essai de contrôle, puis enregistre.', (s) => releve(s, (d) => ['charbon', 'clou', 'lait', 'craie'].every((k) => d.essais[k].preuve && d.essais[k].choix === 'chimique')), 'Bravo : chaque fois, une nouvelle substance est apparue.', 'Cherche le charbon, le clou, le lait et la craie.'),
  ],
  limites: ['La plaque donne une puissance utile constante de 200 W ; les pertes vers l’air et le verre sont négligées.', 'La température est supposée la même dans tout le bécher.', 'L’ébullition a lieu à 100 °C : c’est vrai sous la pression atmosphérique normale, au niveau de la mer.', 'Les longues durées des phénomènes (rouille, naphtaline) sont accélérées.'],
  pistes: ['Pose et retire le couvercle froid pendant l’ébullition : que devient la vapeur ?', 'Compare la forme de la courbe quand on chauffe et quand on refroidit.', 'Cherche chez toi un exemple de chaque changement d’état.'],
  exercices: [
    ['Lire une courbe', 'Un corps chauffé a une température qui passe de 20 °C à 69 °C, y reste quatre minutes, puis monte à nouveau. Que se passe-t-il pendant ces quatre minutes ?', 'Le corps fond : c’est un palier de fusion à 69 °C.'],
    ['Eau et masse', 'On met 250 g d’eau au congélateur. Que deviennent sa masse et son volume ?', 'La masse reste 250 g ; le volume augmente un peu.'],
    ['Physique ou chimique ?', 'Une bougie allumée : la cire fond et la mèche brûle. Classe les deux phénomènes.', 'La fusion de la cire est physique ; la combustion est chimique.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Relevé', 'Temps', 'Température', 'État', 'Solide / liquide / recueilli'],
      s.mesures.map(({ n, donnees: d }) => (d.poste === 'chauffe' ? [n, d.corps, duree(d.t), `${fr(d.T, 1)} °C`, NOM_PHASE[d.phase], `${fr(d.masses.solide, 0)} / ${fr(d.masses.liquide, 0)} / ${fr(d.masses.recueilli, 0)} g`] : [n, 'phénomènes', '—', '—', '—', `${d.justes} / 8 bien classés`])),
      donnees(s).filter((d) => d.phase === 'fusion').length > 1 ? ['À chaque changement d’état, la température relevee est la même : c’est le palier.'] : [],
    ),
  montage: (_m, d) => (d === 'solide-x' ? etatsDepart({ corps: 'inconnu' }) : d === 'sans-erreur' ? etatsDepart({ poste: 'phenomenes' }) : etatsDepart()),
});
