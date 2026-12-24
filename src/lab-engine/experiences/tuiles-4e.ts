/**
 * Mathématiques 4e, chapitre A2 « Calcul algébrique ». Atelier : un carreleur couvre une terrasse
 * avec des carreaux x × x, x × 1 et 1 × 1. Développer, factoriser, identités remarquables ; la même
 * aire s'écrit comme un produit ou comme une somme. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { chantierDepart, type Chantier } from '../models/tuiles/modele';
import { moteurTuiles, type MesureTuiles } from '../models/tuiles/moteur';

type S = { montage: Chantier; mesures: { n: number; donnees: MesureTuiles }[]; vus: string[] };
const fait = (s: S, p: string) => s.montage.justes.includes(p);

export const tuiles4e = atelier4e({
  id: 'carreleur-algebre-4e',
  moteur: moteurTuiles,
  dossier: 'tuiles',
  chapitre: 'maths-4e:A2',
  titre: 'Le carreleur et le calcul algébrique',
  problematique: 'Une terrasse mesure x + 3 sur x + 2, mais on ne connaît pas encore x. Peut-on quand même écrire son aire, et savoir quels carreaux commander ?',
  objectifs: ['Développer un produit de deux sommes algébriques.', 'Réduire une expression en comptant les termes de même nature.', 'Utiliser les trois identités remarquables.', 'Factoriser une expression simple.', 'Vérifier une égalité en remplaçant x par un nombre.'],
  competences: ['Développer et réduire', 'Reconnaître une identité remarquable', 'Factoriser', 'Traduire un problème par une expression'],
  prerequis: ['Aire du rectangle et du carré (6e).', 'Distributivité simple (5e).', 'Calcul avec les nombres relatifs (5e).'],
  materiel: [
    ['carreau-x', 'Le grand carreau a pour côté x : son aire est x².'],
    ['lot-carreaux', 'Un lot de bandes et de petits carreaux à ranger en rectangle.'],
    ['scie-carrelage', 'Elle coupe un coin, puis on déplace la bande.'],
    ['lattes-cotes', 'Elles marquent les longueurs x et 1 sur les bords.'],
  ],
  hypothese: ['(x + 3)², c’est toujours…', ['x² + 9', 'x² + 6x + 9', 'x² + 3x + 9']],
  protocole: [
    ['materiel', 'Découvre le chantier', 'Touche le grand carreau, le lot, la scie et les lattes.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('carreau-x', 'lot-carreaux', 'scie-carrelage', 'lattes-cotes')],
    ['developper', 'Compte et écris', 'Reviens à « Développer ». La terrasse mesure x + 3 sur x + 2 : compte les trois sortes de carreaux et écris A, B et C.', 'A compte les grands carreaux, B les bandes, C les petits carreaux.', (s) => fait(s, '(x + 3)(x + 2)')],
    ['valeur', 'Change x', 'Enregistre une mesure, change la valeur de x, puis enregistre encore : compare l’aire en produit et l’aire en somme.', 'Les deux nombres doivent rester égaux, quelle que soit la valeur de x.', (s) => new Set(donnees(s).filter((d) => d.scene === 'developper').map((d) => d.x)).size >= 2],
    ['negatif', 'Un côté raccourci', 'Prends x + 4 en longueur et x − 2 en largeur. Développe : ce qui est hachuré est retiré.', 'Les bandes ajoutées et les bandes retirées se compensent en partie.', (s) => fait(s, '(x + 4)(x − 2)')],
    ['carre', 'Le carré d’une somme', 'Construis (x + 3)² et développe-le. Où sont les bandes que l’on oublie souvent ?', 'Il y a deux rangées de bandes, une de chaque côté du grand carreau.', (s) => fait(s, '(x + 3)²')],
    ['factoriser', 'Range le lot', 'Passe à « Factoriser » avec le lot x² + 7x + 12 : range les bandes à droite ou en bas pour fermer le rectangle.', 'Cherche deux nombres dont la somme est 7 et le produit 12.', (s) => s.montage.rangements.includes('7;12')],
    ['difference', 'Coupe et tourne', 'Passe à « Découper x² − n² » avec un coin de côté 3 : coupe, fais tourner la bande, puis enregistre.', 'La forme change, l’aire ne change pas.', (s) => donnees(s).some((d) => d.scene === 'difference' && d.coupe && d.n === 3)],
  ],
  questions: [
    qChoix('q1', 'Développe (x + 3)(x + 2).', ['x² + 6', 'x² + 5x + 6', '2x + 5'], 1, 'Un grand carreau, 3 + 2 = 5 bandes et 3 × 2 = 6 petits carreaux.'),
    qChoix('q2', 'Développe (x − 4)².', ['x² − 16', 'x² − 8x − 16', 'x² − 8x + 16'], 2, '(a − b)² = a² − 2ab + b² ; ici a = x et b = 4.'),
    qNombre('q3', 'Pour x = 5, combien vaut (x + 3)(x + 2) ?', 56, '', '(5 + 3)(5 + 2), c’est 8 × 7 = 56 ; avec la somme : 25 + 25 + 6 = 56.'),
    qChoix('q4', 'Factorise x² − 49.', ['(x − 7)²', '(x + 7)(x − 7)', 'x(x − 49)'], 1, '49 est le carré de 7 : a² − b² = (a + b)(a − b).'),
    qNombre('q5', 'x² + 9x + 20 = (x + 4)(x + …). Quel nombre manque ?', 5, '', '4 + 5 = 9 et 4 × 5 = 20.'),
    qChoix('q6', 'Quelle expression a pour aire deux grands carreaux et six bandes ?', ['2x(x + 3)', '2x + 6', '(2x + 6)²'], 0, '2x² + 6x : 2x est en facteur dans les deux termes, 2x(x + 3).'),
  ],
  conclusion: 'Développer, c’est transformer un produit en somme ; factoriser, c’est transformer une somme en produit. Le rectangle montre pourquoi (x + a)(x + b) = x² + (a + b)x + ab : un grand carreau, des bandes des deux côtés et un coin de petits carreaux. Dans (a + b)², les deux rangées de bandes donnent le terme 2ab, qu’il ne faut pas oublier. Un carré privé d’un coin carré se réarrange en rectangle : a² − b² = (a + b)(a − b). Une égalité vraie le reste pour toutes les valeurs de x ; une seule valeur qui ne convient pas suffit à montrer qu’elle est fausse.',
  defis: [
    defi<S>('commande', 'La commande du client', 'Un client a acheté le lot x² + 8x + 12. Range-le en rectangle complet, puis enregistre.', (s) => donnees(s).some((d) => d.scene === 'factoriser' && d.range && d.somme === 'x² + 8x + 12'), 'Bravo : (x + 2)(x + 6), car 2 + 6 = 8 et 2 × 6 = 12.', 'Cherche deux nombres dont la somme est 8 et le produit 12.'),
    defi<S>('double', 'Une grande terrasse', 'La terrasse mesure 2x + 1 sur x + 3. Construis-la, développe son aire, puis enregistre.', (s) => donnees(s).some((d) => !!d.reponse?.juste && ['(2x + 1)(x + 3)', '(x + 3)(2x + 1)'].includes(d.produit)), 'Bravo : 2x² + 7x + 3.', 'Il y a deux grands carreaux : compte les bandes de chacun, puis celle du bout.'),
    defi<S>('cour', 'La cour transformée', 'Une cour carrée de côté x est allongée de 4 d’un côté et raccourcie de 1 de l’autre. Construis-la, développe son aire, puis trouve x pour que l’aire soit 36 et enregistre.', (s) => donnees(s).some((d) => !!d.reponse?.juste && Math.abs(d.aireProduit - 36) < 1e-9 && ['(x + 4)(x − 1)', '(x − 1)(x + 4)'].includes(d.produit)), 'Bravo : (x + 4)(x − 1) = x² + 3x − 4, et pour x = 5 l’aire vaut 9 × 4 = 36.', 'Traduis d’abord : longueur x + 4, largeur x − 1. Fais ensuite varier x en surveillant l’aire.'),
  ],
  limites: ['x varie de 3 à 7 par pas de 0,5 ; termes ajoutés de −3 à 6.', 'Les lots à factoriser ont tous un seul grand carreau et des termes positifs.', 'Les joints entre les carreaux ne sont pas comptés dans les longueurs.'],
  pistes: ['Compare (x + 2)(x + 5) et (x + 5)(x + 2).', 'Trouve deux lots différents qui ont le même nombre de bandes.', 'Construis (x − 3)(x − 3) : pourquoi rend-on un coin ?'],
  exercices: [
    ['Développer', 'Développe et réduis (x + 5)(x − 2).', 'x² + 3x − 10.'],
    ['Calcul malin', 'Calcule 21² avec une identité remarquable.', '(20 + 1)² = 400 + 40 + 1 = 441.'],
    ['Factoriser', 'Factorise x² + 6x + 9.', '(x + 3)², car 6x = 2 × 3 × x et 9 = 3².'],
  ],
  analyse: (s) => tableau(['n°', 'x', 'Produit', 'Valeur', 'Somme', 'Valeur'], s.mesures.map((m) => [m.n, String(m.donnees.x).replace('.', ','), m.donnees.produit, String(m.donnees.aireProduit).replace('.', ','), m.donnees.scene !== 'developper' || m.donnees.reponse?.juste ? m.donnees.somme : '—', String(m.donnees.aireSomme).replace('.', ',')]), donnees(s).length ? ['Le produit et la somme donnent toujours la même aire : ce sont deux écritures du même nombre.', `Développements justes : ${s.montage.justes.length ? s.montage.justes.join(' ; ') : 'aucun pour l’instant'}.`] : []),
  montage: (_mode, d) => (d === 'commande' ? chantierDepart({ scene: 'factoriser', lot: 4, rangees: 0 }) : d === 'double' ? chantierDepart({ a: 0, b: 0, x: 3 }) : d === 'cour' ? chantierDepart({ a: 0, b: 0, x: 4 }) : chantierDepart()),
});
