/**
 * Mathématiques 4e, chapitre G5 « Translations et vecteurs ». Atelier : un portique du port de
 * Dakar déplace des conteneurs sans les tourner. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { translationDepart, type Translation } from '../models/translation/modele';
import { moteurTranslation, type MesureTranslation } from '../models/translation/moteur';

type S = { montage: Translation; mesures: { n: number; donnees: MesureTranslation }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const translation4e = atelier4e({
  id: 'translations-vecteurs-4e',
  moteur: moteurTranslation,
  dossier: 'translation',
  chapitre: 'maths-4e:G5',
  titre: 'Le portique du port : une flèche pour tout déplacer',
  problematique: 'Quelle consigne donner au portique pour qu’il pose le conteneur exactement à sa place, sans le tourner ?',
  objectifs: ['Décrire une translation par un vecteur : direction, sens, longueur.', 'Construire l’image d’un point et d’une figure.', 'Reconnaître des vecteurs égaux et des vecteurs opposés.', 'Additionner deux vecteurs avec la relation de Chasles et la règle du parallélogramme.'],
  competences: ['Lire et donner une consigne de déplacement', 'Construire un parallélogramme', 'Comparer des vecteurs', 'Enchaîner deux translations'],
  prerequis: ['Parallélogramme (5e).', 'Milieu d’un segment.'],
  materiel: [
    ['portique-port', 'Il soulève, déplace, puis repose le conteneur.'],
    ['conteneur-port', 'Il garde toujours la même orientation.'],
    ['fleche-vecteur', 'Elle montre la direction, le sens et la longueur.'],
    ['chariot-elevateur', 'Il enchaîne deux déplacements.'],
  ],
  hypothese: ['La flèche AB est dessinée loin du conteneur. Le portique…', ['peut quand même suivre cette flèche', 'doit d’abord placer le conteneur en A', 'ne peut pas savoir où aller']],
  protocole: [
    ['materiel', 'Découvre le terminal', 'Touche le portique, le conteneur, une flèche et le chariot.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('portique-port', 'conteneur-port', 'fleche-vecteur', 'chariot-elevateur')],
    ['grue', 'La bonne flèche', 'Choisis « Le portique du port ». Règle la flèche AB, lance le portique, recommence jusqu’à poser le conteneur à sa place, puis enregistre.', 'Compare le trajet du conteneur et la flèche AB.', (s) => a(s, 'grue') && donnees(s).some((d) => d.poste === 'grue' && d.juste)],
    ['retour', 'Le vecteur opposé', 'Choisis « Le conteneur revient » et trouve la flèche qui le ramène.', 'Même direction, même longueur, sens contraire.', (s) => a(s, 'retour')],
    ['image', 'L’image d’un triangle', 'Choisis « Le marquage au sol ». Place E′, F′ et G′, puis vérifie.', 'ABE′E doit être un parallélogramme.', (s) => a(s, 'image')],
    ['chasles', 'Deux déplacements à la suite', 'Choisis « Le chariot fait un détour ». Note deux positions différentes de B, puis enregistre.', 'Le déplacement de A à C change-t-il ?', (s) => a(s, 'chasles') && donnees(s).some((d) => d.poste === 'chasles' && d.juste)],
    ['egaux', 'Les flèches égales', 'Choisis « Les flèches égales ». Sélectionne tous les vecteurs égaux à AB, puis vérifie.', 'Direction, sens et longueur : les trois doivent être les mêmes.', (s) => a(s, 'egaux')],
  ],
  questions: [
    qChoix('q1', 'M′ est l’image de M par la translation qui transforme A en B. Le parallélogramme est…', ['ABMM′', 'ABM′M', 'AMBM′'], 1, 'Les vecteurs AB et MM′ sont égaux : ABM′M est un parallélogramme.'),
    qChoix('q2', 'Deux vecteurs de même longueur sont…', ['toujours égaux', 'égaux s’ils ont aussi la même direction et le même sens', 'toujours opposés'], 1, 'Il faut les trois : direction, sens, longueur.'),
    qChoix('q3', 'AB + BC, en vecteurs, c’est…', ['AC', 'CA', 'BC + BA'], 0, 'Relation de Chasles : on part de A, on arrive en C.'),
    qNombre('q4', 'Un segment [EF] mesure 6,5 cm. Combien mesure son image par une translation ?', 6.5, 'cm', 'Une translation conserve les longueurs.'),
    qChoix('q5', 'Les vecteurs AI et IB sont égaux. Alors I est…', ['le milieu de [AB]', 'l’image de B', 'un point quelconque de (AB)'], 0, 'Même direction, même sens, même longueur : I est au milieu.'),
    qChoix('q6', 'Le vecteur opposé à AB est…', ['BA', 'AB', 'le vecteur nul'], 0, 'Même direction, même longueur, sens contraire.'),
  ],
  conclusion: 'Une translation fait glisser tous les points dans la même direction, dans le même sens et de la même longueur : ces trois informations forment un vecteur. La flèche peut être dessinée n’importe où, elle donne toujours la même consigne. M′ est l’image de M quand ABM′M est un parallélogramme. Longueurs, angles, aires et parallélisme sont conservés : le conteneur ne tourne pas et ne se déforme pas. Enchaîner AB puis BC revient à faire AC : c’est la relation de Chasles. Le vecteur BA, opposé de AB, ramène au point de départ.',
  defis: [
    defi<S>('courant', 'La pirogue et le courant', 'Le courant pousse la pirogue. Règle la flèche du moteur pour arriver au quai, pars en mer, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'courant' && d.juste), 'Bravo : la somme des deux vecteurs mène au quai.', 'Le point D doit tomber sur le quai : ABDC est un parallélogramme.'),
    defi<S>('quatrieme', 'Le quatrième plot', 'Place D pour que ABCD soit un parallélogramme, vérifie, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'quatrieme' && d.juste), 'Bravo : les vecteurs AB et DC sont égaux.', 'Pars de C et fais le chemin contraire de AB.'),
    defi<S>('relais', 'Le relais au milieu', 'Place B pour que les vecteurs AB et BC soient égaux, note, puis enregistre.', (s) => donnees(s).some((d) => d.egaux), 'Bravo : B est le milieu de [AC].', 'Les deux flèches doivent avoir la même longueur et la même direction.'),
  ],
  limites: ['Le conteneur est vu comme une figure plane : la montée et la descente ne comptent pas.', 'Le portique est simplifié et son mouvement est accéléré.', 'En mer, le courant est supposé le même partout.'],
  pistes: ['Donne à un camarade une consigne pour déplacer une table avec un seul vecteur.', 'Cherche une translation dans un carrelage ou un tissu.', 'Que donne AB + BC + CA ?'],
  exercices: [
    ['Construire', 'Trace un triangle EFG et une flèche AB. Construis l’image de EFG par la translation de vecteur AB.', 'On construit E′, F′ et G′ tels que ABE′E, ABF′F et ABG′G soient des parallélogrammes.'],
    ['Chasles', 'Simplifie en vecteurs : RS + ST, puis MN + NP + PM.', 'RS + ST est le vecteur RT. MN + NP + PM est le vecteur nul : on revient en M.'],
    ['Parallélogramme', 'EFGH est un parallélogramme. Cite un vecteur égal à EF, puis un vecteur opposé à EF.', 'HG est égal à EF ; FE et GH sont opposés à EF.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Mesures', 'Résultat'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.juste ? 'réussi' : 'à reprendre']),
      donnees(s).some((d) => d.juste) ? ['Un vecteur se décrit par sa direction, son sens et sa longueur.'] : [],
    ),
  montage: (_m, d) => translationDepart(d === 'courant' || d === 'quatrieme' ? d : d === 'relais' ? 'chasles' : 'grue'),
});
