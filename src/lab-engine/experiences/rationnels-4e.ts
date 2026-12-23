/**
 * Mathématiques 4e, chapitre A1 « Nombres rationnels ». Atelier : un fleuve, deux échelles de crue
 * et un barrage. Lire un niveau en fraction de mètre, simplifier, prévoir une crue ou une décrue
 * (somme, différence, produit), comparer deux niveaux négatifs. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { egal, ecrire, type Q } from '../models/rationnels/fraction';
import { fleuveDepart, type Fleuve } from '../models/rationnels/modele';
import { moteurRationnels, type MesureRationnels } from '../models/rationnels/moteur';

type S = { montage: Fleuve; mesures: { n: number; donnees: MesureRationnels }[]; vus: string[] };
const q = (n: number, d = 1): Q => ({ n, d });
const relu = (s: S) => [s.montage.lecture, ...donnees(s).map((d) => d.lecture)].filter((l) => l?.juste);

export const rationnels4e = atelier4e({
  id: 'rationnels-fleuve-4e',
  moteur: moteurRationnels,
  dossier: 'rationnels',
  chapitre: 'maths-4e:A1',
  titre: 'Les nombres rationnels au bord du fleuve',
  duree: 55,
  problematique: 'Le niveau d’un fleuve monte et descend de quelques fractions de mètre, parfois sous le repère zéro. Comment écrire, prévoir et comparer ces niveaux sans se tromper ?',
  objectifs: ['Lire et écrire un nombre rationnel, positif ou négatif.', 'Reconnaître des écritures égales et trouver la fraction irréductible.', 'Additionner et soustraire deux rationnels.', 'Multiplier deux rationnels dans une situation de vitesse et de durée.', 'Comparer deux rationnels, même négatifs.'],
  competences: ['Placer un rationnel sur une droite graduée', 'Simplifier une fraction', 'Calculer dans ℚ', 'Comparer des rationnels'],
  prerequis: ['Fractions (5e).', 'Nombres décimaux relatifs (5e).', 'PPCM et dénominateur commun (5e).'],
  materiel: [
    ['echelle-crue', 'Deux échelles graduées de −3 m à 3 m ; tu choisis en combien de parts chaque mètre est coupé.'],
    ['pince-prevision', 'La pince rouge marque ta prévision avant que l’eau ne bouge.'],
    ['station-crue', 'Elle donne la vitesse de la crue, en mètres par jour.'],
    ['barrage-vanne', 'Il sépare l’amont de l’aval : deux niveaux à comparer.'],
  ],
  hypothese: ['L’eau est à −5/4 m. Elle monte de 1/2 m. Le nouveau niveau est…', ['sous le repère 0', 'exactement au repère 0', 'au-dessus du repère 0']],
  protocole: [
    ['materiel', 'Découvre le quai', 'Touche l’échelle de crue, la pince rouge, la station de mesure et le barrage.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('echelle-crue', 'pince-prevision', 'station-crue', 'barrage-vanne')],
    ['lire', 'Lis le niveau', 'Reviens à « Lire le niveau ». Cherche en combien de parts couper le mètre pour que l’eau tombe sur une graduation, puis écris le niveau amont.', 'Compte les parts à partir du 0. Sous le 0, le nombre est négatif.', (s) => relu(s).length > 0],
    ['simplifier', 'Une autre écriture', 'Coupe le mètre en 8 ou en 12 parts et lis le même niveau. Écris enfin la fraction la plus simple, puis enregistre une mesure.', '−10/8 et −5/4 sont le même nombre : on divise le numérateur et le dénominateur par 2.', (s) => donnees(s).some((d) => !!d.lecture?.juste && d.lecture.irreductible && [8, 12, 24].includes(d.grad))],
    ['crue', 'Prévois une crue', 'Choisis « Crue et décrue ». L’eau monte de 5/6 m : calcule le nouveau niveau, pose la pince rouge, puis laisse venir l’eau.', 'Mets les deux fractions au même dénominateur, 12 par exemple.', (s) => s.montage.crues.some((c) => c.type === 'somme' && c.delta.n > 0 && c.juste)],
    ['decrue', 'Prévois une décrue', 'Choisis une variation négative, par exemple −3/8 m, et prévois encore le niveau.', 'Ajouter −3/8, c’est descendre de 3/8.', (s) => s.montage.crues.some((c) => c.type === 'somme' && c.delta.n < 0 && c.juste)],
    ['duree', 'Une crue régulière', 'Passe à « Vitesse × durée » : 3/4 m par jour pendant 2/3 de jour. Prévois le niveau, puis laisse venir l’eau.', 'La variation est 3/4 × 2/3. Ajoute-la ensuite au niveau de départ.', (s) => s.montage.crues.some((c) => c.type === 'produit' && c.juste)],
    ['comparer', 'Amont ou aval ?', 'Passe à « Comparer » : choisis le bon signe, calcule le dénivelé amont − aval, puis enregistre.', 'Coupe le mètre pour que les deux niveaux tombent juste : ils ont alors le même dénominateur.', (s) => donnees(s).some((d) => d.poste === 'comparer' && d.signeJuste && !!d.denivele?.juste)],
  ],
  questions: [
    qChoix('q1', 'Quelle fraction est égale à −10/8 ?', ['−5/4', '−8/10', '5/4'], 0, 'On divise le numérateur et le dénominateur par 2 : −10/8 = −5/4.'),
    qChoix('q2', 'Entre −5/4 et −3/2, quel est le plus grand nombre ?', ['−5/4', '−3/2', 'ils sont égaux'], 0, 'En quarts : −5/4 et −6/4. −6 < −5, donc −3/2 < −5/4 : l’eau est plus haute à −5/4.'),
    qNombre('q3', 'Le niveau est à −5/4 m et monte de 5/6 m. Écris le résultat en douzièmes : quel est le numérateur ?', -5, '', '−15/12 + 10/12 = −5/12.'),
    qNombre('q4', 'Une crue de 3/4 m par jour dure 2/3 de jour. De combien de mètres l’eau monte-t-elle (nombre décimal) ?', 0.5, 'm', '3/4 × 2/3 = 6/12 = 1/2, soit 0,5 m.'),
    qChoix('q5', 'Soustraire −3/4, c’est la même chose que…', ['ajouter 3/4', 'ajouter −3/4', 'soustraire 3/4'], 0, 'Soustraire un nombre, c’est ajouter son opposé ; l’opposé de −3/4 est 3/4.'),
    qNombre('q6', 'Quel est le plus petit nombre de parts qui convient à la fois à 3/4 et à 2/3 ?', 12, 'parts', '12 est le plus petit multiple commun de 4 et de 3.'),
  ],
  conclusion: 'Un nombre rationnel peut s’écrire a/b, avec a et b entiers et b différent de 0. Il a une infinité d’écritures égales ; la fraction irréductible est la plus simple. Pour additionner, soustraire ou comparer, on met les fractions au même dénominateur : c’est couper le mètre en parts qui conviennent aux deux niveaux. Soustraire un rationnel, c’est ajouter son opposé. Pour multiplier, on multiplie les numérateurs entre eux et les dénominateurs entre eux. De deux nombres négatifs, le plus grand est le plus proche de zéro.',
  defis: [
    defi<S>('zero', 'Retour au repère', 'L’eau est à −7/6 m. En une seule variation, amène-la exactement au repère 0 après l’avoir prévu, puis enregistre.', (s) => donnees(s).some((d) => !!d.crue?.juste && d.crue.a.n === 0 && egal(d.crue.de, q(-7, 6))), 'Bravo : la variation est 7/6, l’opposé de −7/6.', 'La somme d’un nombre et de son opposé est 0. Prévois 0, lance l’eau, puis enregistre.'),
    {
      id: 'alerte',
      titre: 'Alerte de crue',
      enonce: 'L’eau est à −3/4 m et monte de 3/8 m par jour. L’alerte est donnée à 3/2 m. Règle la durée pour que l’eau atteigne exactement ce niveau, lance la crue, enregistre et écris la durée.',
      reponse: { label: 'Durée', unite: 'jours' },
      reussi: (s) => {
        const vu = donnees(s as unknown as S).some((d) => d.crue?.type === 'produit' && egal(d.crue.a, q(3, 2)));
        const dit = Number(String((s as unknown as { reponseDefi: string }).reponseDefi).replace(',', '.')) === 6;
        return vu && dit ? { ok: true, message: 'Bravo : il faut monter de 3/2 + 3/4 = 9/4 m, et 9/4 ÷ 3/8 = 6 jours.' } : { ok: false, message: vu ? 'L’eau est bien au niveau d’alerte. Écris la durée en jours.' : 'Calcule d’abord la hauteur à gagner, puis divise-la par la vitesse. Diviser par 3/8, c’est multiplier par 8/3.' };
      },
    },
    defi<S>('commune', 'La même règle pour deux', 'Les niveaux sont 3/8 m en amont et −5/12 m en aval. Trouve le plus petit nombre de parts où les deux tombent juste, donne le dénivelé, puis enregistre.', (s) => donnees(s).some((d) => d.grad === 24 && !!d.denivele?.juste && egal(d.niveau, q(3, 8))), 'Bravo : en 24 parts, 9/24 et −10/24 ; le dénivelé vaut 19/24 m.', 'Cherche un multiple commun de 8 et de 12, puis calcule amont − aval.'),
  ],
  limites: ['Niveaux de −3 m à 3 m ; l’eau réelle ne monte pas de façon aussi régulière.', 'Deux biefs séparés par un petit barrage inventé ; les bateaux et les personnes ne sont pas à l’échelle exacte.', 'Les échelles réelles sont graduées en centimètres : ici on choisit les parts pour travailler les fractions.'],
  pistes: ['Trouve deux variations différentes dont la somme est 0.', 'Peux-tu multiplier par une vitesse négative ? Que fait l’eau ?', 'Cherche un niveau qui ne tombe juste pour aucune graduation proposée.'],
  exercices: [
    ['Simplifier', 'Écris −18/24 sous forme irréductible.', '−3/4, en divisant par 6.'],
    ['Prévoir', 'Le niveau est à 2/3 m et baisse de 5/4 m. Où arrive-t-il ?', '8/12 − 15/12 = −7/12, soit −7/12 m.'],
    ['Partager', 'Une décrue de 9/5 m se fait en 3 jours réguliers. Quelle est la baisse par jour ?', '9/5 ÷ 3 = 3/5 m par jour.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Amont', 'Parts', 'Dernier calcul'],
      s.mesures.map((m) => {
        const d = m.donnees;
        const c = d.crue;
        return [m.n, { lire: 'lecture', crue: 'crue', duree: 'vitesse × durée', comparer: 'comparaison' }[d.poste], `${ecrire(d.niveau)} m`, d.grad, d.poste === 'comparer' ? `aval ${ecrire(d.aval)} m ; dénivelé ${d.denivele ? ecrire(d.denivele.q) : '—'}` : c ? `${ecrire(c.de)} ${c.delta.n < 0 ? '−' : '+'} ${ecrire(q(Math.abs(c.delta.n), c.delta.d))} = ${ecrire(c.a)}` : '—'];
      }),
      donnees(s).length ? [`Prévisions justes : ${s.montage.crues.filter((c) => c.juste).length} sur ${s.montage.crues.length}.`, 'Une même hauteur d’eau peut s’écrire avec plusieurs fractions : la hauteur ne change pas, seule l’écriture change.'] : [],
    ),
  montage: (_mode, defiId) =>
    defiId === 'zero' ? fleuveDepart({ poste: 'crue', amont: q(-7, 6), variation: q(1, 2) }) : defiId === 'alerte' ? fleuveDepart({ poste: 'duree', amont: q(-3, 4), vitesse: q(3, 8), duree: q(1) }) : defiId === 'commune' ? fleuveDepart({ poste: 'comparer', amont: q(3, 8), aval: q(-5, 12), grad: 4 }) : fleuveDepart(),
});
