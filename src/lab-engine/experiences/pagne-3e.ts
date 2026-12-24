/**
 * Mathématiques 3e, chapitre G7 « Transformations du plan ». Atelier : décorer un pagne au pochoir,
 * retrouver une transformation et remplacer deux symétries par une seule transformation.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { pagneDepart, type Mode, type Pagne } from '../models/pagne/modele';
import { moteurPagne, type MesurePagne } from '../models/pagne/moteur';

type S = { montage: Pagne; mesures: { n: number; donnees: MesurePagne }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesurePagne) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const pagne3e = atelier3e({
  id: 'pagne-pochoir-3e',
  moteur: moteurPagne,
  dossier: 'pagne',
  chapitre: 'maths-3e:G7',
  titre: 'Le pagne au pochoir',
  problematique: 'Un artisan retourne son pochoir deux fois de suite. Existe-t-il un seul mouvement qui donne directement le même dessin ?',
  objectifs: ['Reconnaître une translation, une rotation, une symétrie axiale ou centrale.', 'Trouver le vecteur, le centre, l’angle ou l’axe d’une transformation.', 'Remplacer deux symétries successives par une seule transformation.'],
  competences: ['Observer et reconnaître', 'Expérimenter et conjecturer', 'Raisonner sur une figure'],
  prerequis: ['Symétries axiale et centrale, translation, rotation (6e à 4e).', 'Vecteurs (G5) et droite des milieux.', 'Coordonnées dans un repère (G6).'],
  materiel: [
    ['pochoir', 'Il porte le motif : on le glisse, on le tourne ou on le retourne.'],
    ['toile-coton', 'Elle est quadrillée à la craie : une case mesure 15 cm.'],
    ['regles-axes', 'Elles servent d’axes de symétrie.'],
    ['broche-centre', 'Elle fixe le centre d’une rotation ou d’une symétrie centrale.'],
    ['encre-textile', 'Elle imprime le motif à travers le pochoir.'],
  ],
  securite: ['On travaille dans un lieu aéré, avec des gants et une blouse ; on ne porte jamais l’encre à la bouche.'],
  hypothese: ['On retourne le pochoir autour d’une règle, puis autour d’une seconde règle parallèle. Le motif final est…', ['simplement glissé (translation)', 'tourné d’un quart de tour', 'retourné (symétrie axiale)']],
  protocole: [
    ['materiel', 'Découvre l’atelier', 'Touche le pochoir, la toile, les règles, la broche et l’encre.', 'Dans la boîte à matériel ou dans la scène.', vuTout('pochoir', 'toile-coton', 'regles-axes', 'broche-centre', 'encre-textile')],
    ['reconnaitre', 'Glissé ou retourné ?', 'Trouve la transformation du pagne bleu, puis celle du pagne orange.', 'Un oiseau retourné regarde de l’autre côté : c’est une symétrie axiale.', (s) => a(s, 'enigme:0', 'enigme:1')],
    ['tourner', 'Trouve le centre', 'Trouve la rotation du pagne vert.', 'Le centre est à égale distance de A et de A′, sur la médiatrice de [AA′].', (s) => a(s, 'enigme:2')],
    ['paralleles', 'Deux règles parallèles', 'Applique les deux symétries, puis donne la transformation unique. Enregistre une mesure.', 'Compare la longueur AA″ et l’écart des règles.', (s) => a(s, 'paralleles') && note(s, (d) => d.mode === 'deux' && d.juste)],
    ['secants', 'Deux règles sécantes', 'Recommence avec deux règles qui se coupent.', 'Compare l’angle AIA″ et l’angle des règles.', (s) => a(s, 'secants')],
    ['perpendiculaires', 'Deux règles perpendiculaires', 'Règle l’angle sur 90°. Que devient la composée ?', 'Le double de 90° est un demi-tour.', (s) => a(s, 'perpendiculaires')],
    ['centres', 'Deux demi-tours', 'Applique la symétrie de centre P, puis celle de centre R.', 'Dans le triangle AA′A″, P et R sont des milieux.', (s) => a(s, 'centres')],
  ],
  questions: [
    qChoix('q1', 'Deux symétries d’axes parallèles, l’une après l’autre, donnent…', ['une symétrie axiale', 'une translation', 'une rotation'], 1, 'Le motif retourné deux fois retrouve son sens : il est seulement glissé.'),
    qNombre('q2', 'Deux axes parallèles sont distants de 4 cm. Quelle est la longueur de la translation, en cm ?', 8, 'cm', 'C’est le double de l’écart.'),
    qNombre('q3', 'Deux axes sécants font un angle de 35°. Quel est l’angle de la rotation, en degrés ?', 70, '°', 'C’est le double de l’angle des axes.'),
    qChoix('q4', 'Quelle transformation retourne la figure ?', ['La translation', 'La rotation', 'La symétrie axiale'], 2, 'Les trois autres transformations conservent le sens de lecture de la figure.'),
    qChoix('q5', 'Deux symétries centrales successives, de centres P puis R, donnent la translation de vecteur…', ['PR', '2 PR', '2 RP'], 1, 'Droite des milieux dans le triangle AA′A″.'),
  ],
  conclusion: 'Translation, rotation, symétrie centrale et symétrie axiale déplacent une figure sans changer ses longueurs, ses angles ni son aire ; seule la symétrie axiale la retourne. Deux retournements successifs s’annulent : on obtient une translation si les axes sont parallèles (longueur : le double de l’écart, perpendiculaire aux axes), une rotation si les axes sont sécants (centre : leur point commun, angle : le double de leur angle), donc une symétrie centrale si les axes sont perpendiculaires. Deux symétries centrales de centres P puis R donnent la translation de vecteur 2 PR.',
  defis: [
    defi<S>('biais', 'Le pagne en biais', 'Trouve la transformation du pagne « en biais ».', (s) => a(s, 'enigme:4'), 'Bravo : l’axe est incliné de 45°.', 'L’axe est la médiatrice de [AA′].'),
    defi<S>('angle150', 'Un tour sur commande', 'Avec deux règles sécantes, obtiens une rotation de 150°.', (s) => a(s, 'angle150'), 'Bravo : 75° entre les règles, 150° pour la rotation.', 'L’angle des règles est la moitié de l’angle de la rotation.'),
    defi<S>('rosace', 'La rosace fermée', 'Imprime une rosace qui se referme en un tour, avec au moins 6 oiseaux qui ne se chevauchent pas.', (s) => a(s, 'rosace') && s.montage.alpha >= 45, 'Bravo : l’angle est un diviseur de 360°.', 'Choisis un angle qui divise 360.'),
  ],
  limites: ['Le motif et l’atelier sont inventés pour l’exercice ; une vraie case mesure ce que l’artisan choisit.', 'Le pochoir est traité comme une figure plane parfaite : pas de bavure, pas de tissu qui glisse.', 'Les angles se règlent de 15° en 15° et les points de demi-case en demi-case.'],
  pistes: ['Que donnent trois symétries axiales successives ?', 'Quelles transformations laissent un pagne à carreaux inchangé ?', 'Pourquoi le centre d’une rotation est-il sur la médiatrice de [AA′] ?'],
  exercices: [
    ['Deux translations', 'On applique la translation de vecteur (3 ; 1), puis celle de vecteur (−5 ; 4). Quelle est la transformation unique ?', 'La translation de vecteur (−2 ; 5), somme des deux vecteurs.'],
    ['Ordre', 'On échange l’ordre des deux axes parallèles. Que devient la translation ?', 'Le vecteur est remplacé par son opposé : même longueur, sens contraire.'],
    ['Aire', 'Un motif a une aire de 180 cm². Quelle est l’aire de son image par une rotation de 50° ?', '180 cm² : ces transformations conservent les aires.'],
  ],
  analyse: (s) => tableau(['n°', 'Situation', 'Réglages', 'Résultat'], s.mesures.map((m) => [m.n, m.donnees.situation, m.donnees.reglages, m.donnees.resultat]), note(s, (d) => d.mode === 'deux' && d.juste) ? ['La longueur ou l’angle obtenu est toujours le double de l’écart, de la distance ou de l’angle de départ.'] : []),
  montage: (mode, d) => (d === 'biais' ? { ...pagneDepart('trouver'), enigme: 4 } : d === 'angle150' ? { ...pagneDepart('deux'), config: 'secants' as const } : pagneDepart(d === 'rosace' ? 'rosace' : ((['trouver', 'deux', 'rosace'].includes(mode as string) ? mode : 'trouver') as Mode))),
});
