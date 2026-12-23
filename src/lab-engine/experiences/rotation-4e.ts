/**
 * Mathématiques 4e, chapitre G7 « Rotations et polygones réguliers ». Atelier : un bras à pochoir
 * décore la place ronde du quartier. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { rotationDepart, type Rotation } from '../models/rotation/modele';
import { moteurRotation, type MesureRotation } from '../models/rotation/moteur';

type S = { montage: Rotation; mesures: { n: number; donnees: MesureRotation }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const garde = (s: S, p: string) => donnees(s).some((d) => d.poste === p && d.juste);

export const rotation4e = atelier4e({
  id: 'rotations-polygones-4e',
  moteur: moteurRotation,
  dossier: 'rotation',
  chapitre: 'maths-4e:G7',
  titre: 'La place ronde : tourner pour décorer',
  problematique: 'De quel angle faut-il tourner le pochoir pour que le dernier motif rejoigne exactement le premier ?',
  objectifs: ['Construire l’image d’un point par une rotation : centre, angle, sens.', 'Créer un motif régulier en répétant une rotation.', 'Calculer les angles d’un polygone régulier.', 'Calculer la longueur d’un arc de cercle.'],
  competences: ['Mesurer et reporter un angle', 'Reconnaître ce qu’une rotation conserve', 'Construire un polygone régulier', 'Utiliser la proportionnalité sur le cercle'],
  prerequis: ['Cercle, rapporteur, compas (6e).', 'Symétrie centrale (5e).', 'Périmètre du cercle : 2 × π × R.'],
  materiel: [
    ['place-ronde', 'Un cercle de centre O et de rayon 4 m.'],
    ['bras-pochoir', 'Il tourne autour de O et peint toujours le même motif.'],
    ['corde-tendue', 'Elle relie deux points du bord.'],
  ],
  hypothese: ['Pour peindre 6 poissons régulièrement, on tourne à chaque fois de…', ['60°', '36°', '6°']],
  protocole: [
    ['materiel', 'Découvre la place', 'Touche la place ronde, le bras à pochoir et la corde.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('place-ronde', 'bras-pochoir', 'corde-tendue')],
    ['image', 'L’image d’un point', 'Choisis « Le poisson qui tourne ». Place M′ pour la rotation de 70° dans le sens direct, vérifie, puis fais 120° dans le sens indirect.', 'OM′ doit être égal à OM.', (s) => a(s, 'image')],
    ['rosace', 'Fermer la rosace', 'Choisis « La rosace de la place ». Trouve deux angles différents qui ferment la rosace, puis enregistre.', 'Combien de fois l’angle tient-il dans 360° ?', (s) => a(s, 'rosace') && garde(s, 'rosace')],
    ['polygone', 'Les angles du polygone', 'Choisis « Le polygone de cordes ». Calcule l’angle au centre et l’angle du polygone pour deux nombres de côtés.', 'Divise le tour complet, puis complète à 180°.', (s) => a(s, 'polygone')],
    ['compas', 'L’hexagone au compas', 'Choisis « Le rayon reporté ». Règle la corde pour revenir exactement en A.', 'Compare la longueur de la corde et le rayon de la place.', (s) => a(s, 'compas')],
    ['arc', 'La longueur d’un arc', 'Choisis « La guirlande du bord » et calcule la longueur ℓ, au centième près.', 'Le tour complet mesure 2 × π × 4.', (s) => a(s, 'arc')],
  ],
  questions: [
    qChoix('q1', 'M′ est l’image de M par une rotation de centre O. On est sûr que…', ['OM′ = OM', 'MM′ = OM', '(MM′) passe par O'], 0, 'M et M′ sont sur le même cercle de centre O.'),
    qChoix('q2', 'Le sens direct est…', ['celui des aiguilles d’une montre', 'le sens contraire des aiguilles d’une montre', 'de gauche à droite'], 1, 'Le sens indirect est celui des aiguilles d’une montre.'),
    qNombre('q3', 'Quel est l’angle au centre d’un polygone régulier à 8 côtés ?', 45, '°', '360 ÷ 8.'),
    qNombre('q4', 'Combien mesure chaque angle d’un hexagone régulier ?', 120, '°', '180 − 60.'),
    qChoix('q5', 'Une rotation de 180° est aussi…', ['une translation', 'une symétrie centrale', 'une symétrie axiale'], 1, 'Le centre de la symétrie est le centre de la rotation.'),
    qChoix('q6', 'Un arc de 90° est, par rapport au cercle entier,…', ['sa moitié', 'son quart', 'son dixième'], 1, '90 ÷ 360, c’est un quart.'),
  ],
  conclusion: 'Une rotation est donnée par un centre, un angle et un sens. L’image M′ de M vérifie OM′ = OM et l’angle MOM′ est l’angle de la rotation. Longueurs, angles et aires sont conservés : le poisson garde sa forme. En répétant une rotation de 360° ÷ n, on place n points réguliers : ce sont les sommets d’un polygone régulier, dont chaque angle mesure 180° − 360° ÷ n. L’hexagone se construit en reportant six fois le rayon. La longueur d’un arc est proportionnelle à son angle au centre : ℓ vaut π × R × α ÷ 180.',
  defis: [
    defi<S>('neuf', 'Neuf poissons', 'Trouve l’angle qui ferme une rosace de 9 poissons, peins le tour, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'neuf' && d.juste && d.n === 9), 'Bravo : 9 poissons, un tous les 40°.', 'Partage 360° en 9.'),
    defi<S>('centre', 'Le centre perdu', 'La corde [AB] a tourné jusqu’en [A′B′]. Retrouve le centre O, vérifie, puis enregistre.', (s) => garde(s, 'centre'), 'Bravo : O est à égale distance de A et A′, et de B et B′.', 'Pense aux médiatrices de [AA′] et de [BB′].'),
    defi<S>('angle140', 'Des angles de 140°', 'Quel polygone régulier a des angles de 140° ? Règle le nombre de côtés, vérifie, puis enregistre.', (s) => garde(s, 'angle140'), 'Bravo : c’est le polygone régulier à 9 côtés.', 'Cherche d’abord l’angle au centre.'),
  ],
  limites: ['La peinture sèche tout de suite et le bras tourne sans jeu.', 'Les longueurs au bord sont arrondies au centimètre.', 'Un motif trop large pourrait chevaucher son voisin : ici, l’angle minimal est de 20°.'],
  pistes: ['Dessine une rosace au compas avec 12 motifs.', 'Quels polygones réguliers permettent de paver un sol sans trou ?', 'Compte les motifs d’une jante, d’une fleur ou d’un tissu.'],
  exercices: [
    ['Rotation', 'ABC est un triangle équilatéral, nommé dans le sens direct. Quelle rotation de centre A transforme B en C ?', 'La rotation de centre A, d’angle 60°, dans le sens direct.'],
    ['Arc', 'Une roue de 30 cm de rayon tourne de 120°. Quelle longueur roule sur le sol ?', 'C’est un tiers de 2 × π × 30, soit 20 × π, environ 62,8 cm.'],
    ['Polygone', 'Un polygone régulier a un angle au centre de 24°. Combien a-t-il de côtés ? Combien mesure chacun de ses angles ?', '360 ÷ 24 = 15 côtés ; 180 − 24 = 156°.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Mesures', 'Résultat'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.juste ? 'réussi' : 'à reprendre']),
      donnees(s).some((d) => d.juste) ? ['Un motif régulier se ferme quand l’angle est contenu un nombre entier de fois dans 360°.'] : [],
    ),
  montage: (_m, d) => rotationDepart(d === 'neuf' || d === 'centre' || d === 'angle140' ? d : 'image'),
});
