/**
 * Mathématiques 4e, chapitre A5 « Applications linéaires ». Atelier : la pompe (coefficient
 * positif) et le treuil d'un puits (coefficient négatif), avec un grand tableau graphique.
 * Contenu original SymLab ; les prix sont des exemples.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { lineaireDepart, type Lineaire } from '../models/lineaire/modele';
import { moteurLineaire, nombre, type MesureLineaire } from '../models/lineaire/moteur';

type S = { montage: Lineaire; mesures: { n: number; donnees: MesureLineaire }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const lineaire4e = atelier4e({
  id: 'pompe-lineaire-4e',
  moteur: moteurLineaire,
  dossier: 'lineaire',
  chapitre: 'maths-4e:A5',
  titre: 'La pompe, le puits et la droite qui passe par l’origine',
  problematique: 'Le bidon contient 10 L. Peut-on connaître le prix de 15 L sans les verser, et tracer d’un seul trait tous les prix possibles ?',
  objectifs: ['Reconnaître une application linéaire et trouver son coefficient.', 'Calculer l’image d’un nombre et retrouver un antécédent.', 'Utiliser f(x + y) = f(x) + f(y).', 'Représenter une application linéaire par une droite qui passe par l’origine.'],
  competences: ['Relever des mesures', 'Calculer un coefficient', 'Lire et tracer un graphique', 'Prévoir puis contrôler'],
  prerequis: ['Proportionnalité (5e).', 'Équations (A3).', 'Repérage dans le plan (5e).'],
  materiel: [
    ['pompe-volume', 'Elle affiche le volume versé et le prix : deux grandeurs proportionnelles.'],
    ['treuil-puits', 'À chaque tour de manivelle, le seau descend de la même hauteur.'],
    ['tableau-graphique', 'On y place les points (x ; f(x)).'],
    ['cordon-droite', 'Un cordon fixé à l’origine, que l’on tend jusqu’aux points.'],
  ],
  securite: ['Dans une vraie station : moteur arrêté, pas de flamme ni de cigarette, et jamais d’essence dans une bouteille à boire.', 'Au bord d’un puits : une margelle, un couvercle, et jamais d’enfant seul.'],
  hypothese: ['On verse deux fois plus d’essence. Le prix…', ['augmente toujours de 900 F', 'est multiplié par 2', 'est multiplié par 4']],
  protocole: [
    ['materiel', 'Découvre les appareils', 'Touche la pompe, le treuil, le tableau et le cordon.', 'Dans la boîte à matériel, ou directement dans la scène. Le treuil se choisit aussi dans les réglages.', vuTout('pompe-volume', 'treuil-puits', 'tableau-graphique', 'cordon-droite')],
    ['points', 'Note des points', 'Avec la pompe à essence, note au moins trois points de volumes différents.', 'Règle le volume, lis le prix, puis « Noter le point ».', (s) => (s.montage.poste === 'pompe' && s.montage.points.length >= 3) || a(s, 'pompe:coef')],
    ['coefficient', 'Trouve le coefficient', 'Calcule prix ÷ volume pour chaque point et écris le coefficient dans les réglages.', 'Le quotient est le même pour tous les points : c’est le prix d’un litre.', (s) => a(s, 'pompe:coef')],
    ['droite', 'Tends le cordon', 'Règle le cordon pour qu’il passe par tous les points, vérifie, puis enregistre.', 'Il part de l’origine : 0 L coûte 0 F.', (s) => donnees(s).some((d) => d.poste === 'pompe' && d.traceJuste)],
    ['image', 'Au-delà du bidon', 'Calcule le prix de 15 L, puis le volume pour 5 400 F.', 'Image : multiplie par le coefficient. Antécédent : divise par le coefficient.', (s) => a(s, 'pompe:image', 'pompe:antecedent')],
    ['somme', 'Additionne deux points', 'Note deux points, puis « Additionner 2 points ». Le nouveau point est-il sur la droite ?', 'f(x) + f(y) = f(x + y).', (s) => s.montage.points.some((p) => p.source === 'somme') || donnees(s).some((d) => d.points.some((p) => p.source === 'somme'))],
    ['puits', 'Un coefficient négatif', 'Passe au treuil du puits : trouve le coefficient, tends le cordon, vérifie et enregistre.', 'L’altitude du seau est négative sous la margelle : à chaque tour, il descend.', (s) => donnees(s).some((d) => d.poste === 'puits' && !!d.coef?.juste && d.traceJuste)],
  ],
  questions: [
    qNombre('q1', 'f est linéaire de coefficient 900. Quelle est l’image de 7 ?', 6300, '', '900 × 7 = 6 300.'),
    qNombre('q2', 'f(x) = −x/2. Quel est l’antécédent de −4 ?', 8, '', '−4 ÷ (−1/2) = 8 : il faut 8 tours pour descendre à −4 m.'),
    qChoix('q3', 'Laquelle est une application linéaire ?', ['x ↦ 900x + 500', 'x ↦ −3x', 'x ↦ x²'], 1, 'Une application linéaire est de la forme x ↦ ax, sans terme ajouté.'),
    qChoix('q4', 'La droite d’une application linéaire passe toujours par…', ['le point (1 ; 1)', 'l’origine O', 'le point (0 ; a)'], 1, 'f(0) = a × 0 = 0 : elle passe par O.'),
    qNombre('q5', 'g est linéaire, g(3) = 12 et g(5) = 20. Quelle est l’image de 8 ?', 32, '', 'g(8) = g(3) + g(5) = 12 + 20 = 32.'),
    qChoix('q6', 'Un taxi demande 500 F au départ, puis 300 F par km. Le prix est-il une application linéaire de la distance ?', ['oui', 'non'], 1, 'Pour 0 km on paie déjà 500 F : la droite ne passe pas par l’origine.'),
  ],
  conclusion: 'Une application linéaire multiplie tous les nombres par le même coefficient a : f(x) = ax. C’est la traduction d’une situation de proportionnalité. On trouve a en divisant une image par son antécédent non nul. Pour calculer une image, on multiplie par a ; pour retrouver un antécédent, on divise par a. Les images s’additionnent : f(x + y) = f(x) + f(y). Dans un repère, tous les points (x ; ax) sont sur une même droite qui passe par l’origine. Elle monte si a est positif et descend si a est négatif.',
  defis: [
    defi<S>('gazole', 'Le prix du litre est effacé', 'Avec la pompe à gazole, trouve le coefficient, le prix de 13 L et le volume pour 2 800 F, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'gazole' && !!d.coef?.juste && !!d.image?.juste && !!d.antecedent?.juste), 'Bravo : a = 700, 13 L coûtent 9 100 F et 2 800 F donnent 4 L.', 'Un seul point suffit pour trouver a : divise le prix par le volume.'),
    defi<S>('treuil', 'Le grand treuil', 'Trouve le coefficient du grand treuil, l’altitude après 20 tours et le nombre de tours pour −6 m, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'treuil' && !!d.coef?.juste && !!d.image?.juste && !!d.antecedent?.juste), 'Bravo : a = −3/4, soit −15 m après 20 tours, et 8 tours pour −6 m.', 'Après 4 tours, lis l’altitude et divise par 4.'),
    defi<S>('somme', 'Plus grand que le bidon', 'Sans calculer le coefficient, place sur le tableau un point d’abscisse supérieure à 10 L, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'pompe' && !d.coef && d.points.some((p) => p.x.n / p.x.d > 10)), 'Bravo : f(x) + f(y) = f(x + y) donne le prix d’un volume que le bidon ne peut pas contenir.', 'Note deux points et additionne-les.'),
  ],
  limites: ['Les prix du litre sont des exemples ronds, pas les prix du jour.', 'La profondeur du puits est dessinée plus petite que le treuil ; l’épaisseur de la corde sur le tambour est négligée.'],
  pistes: ['Dessine sur le même tableau la droite d’un litre plus cher : que change-t-elle ?', 'Une remise de 20 % est une application linéaire : quel est son coefficient ?', 'Cherche trois situations de proportionnalité chez toi.'],
  exercices: [
    ['Trouver a', 'h est linéaire et h(6) = −9. Trouve son coefficient et l’image de 4.', 'a = −9 ÷ 6 = −3/2 ; h(4) = −6.'],
    ['Pourcentage', 'Un prix baisse de 25 %. Par quel nombre est-il multiplié ? Que devient un prix de 8 000 F ?', 'Par 0,75 ; 8 000 × 0,75 = 6 000 F.'],
    ['Graphique', 'La droite d’une application linéaire passe par (−2 ; 5). Trouve l’image de 6.', 'a = 5 ÷ (−2) = −2,5 ; l’image de 6 est −15.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Appareil', 'Points notés', 'Coefficient', 'Droite'],
      s.mesures.map((m) => [m.n, m.donnees.poste, m.donnees.points.map((p) => `(${nombre(p.x)} ; ${nombre(p.y)})`).join(' ') || '—', m.donnees.coef ? `${nombre(m.donnees.coef.v)}${m.donnees.coef.juste ? ' ✓' : ' ✗'}` : '—', m.donnees.traceJuste ? 'juste' : '—']),
      donnees(s).some((d) => d.points.length > 1) ? ['Pour une même application linéaire, le quotient y ÷ x est le même pour tous les points.'] : [],
    ),
  montage: (_m, d) => lineaireDepart(d === 'gazole' || d === 'treuil' ? d : 'pompe'),
});
