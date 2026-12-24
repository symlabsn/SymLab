/**
 * Mathématiques 3e, chapitre A6 « Applications affines et applications affines par intervalles ».
 * Atelier : le volume du château d'eau en fonction du temps. Situation inventée.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { chateauDepart, type Chateau } from '../models/chateau/modele';
import { moteurChateau, type MesureChateau } from '../models/chateau/moteur';

type S = { montage: Chateau; mesures: { n: number; donnees: MesureChateau }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureChateau) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const chateau3e = atelier3e({
  id: 'chateau-eau-3e',
  moteur: moteurChateau,
  dossier: 'chateau',
  chapitre: 'maths-3e:A6',
  titre: 'Le château d’eau du village',
  problematique: 'Une pompe remplit la cuve pendant que les habitants puisent. Comment prévoir le volume d’eau à chaque heure, et retrouver la règle quand on ne la connaît pas ?',
  objectifs: ['Associer une situation à une application affine x ↦ ax + b.', 'Interpréter le coefficient a et le terme constant b.', 'Déterminer une application affine à partir de deux relevés.', 'Écrire et représenter une application affine par intervalles.', 'Comparer deux tarifs.'],
  competences: ['Modéliser', 'Lire un graphique', 'Calculer', 'Interpréter'],
  prerequis: ['Applications linéaires et proportionnalité (4e).', 'Équations et inéquations du premier degré.', 'Droites dans un repère.'],
  materiel: [
    ['chateau-cuve', 'La cuve ouverte montre le volume d’eau : c’est l’image V(x).'],
    ['pompe-solaire', 'Elle fait monter l’eau : son débit augmente le coefficient.'],
    ['borne-fontaine', 'Les robinets vident la cuve : leur débit diminue le coefficient.'],
    ['tableau-volume', 'Il trace le volume en fonction du temps.'],
  ],
  hypothese: ['La pompe apporte 6 m³ par heure et les robinets en prennent 2. Sur le graphique du volume, les points seront…', ['alignés, en montant', 'alignés, en descendant', 'sur une courbe']],
  protocole: [
    ['materiel', 'Découvre l’installation', 'Touche la cuve, la pompe, la borne-fontaine et le tableau.', 'Dans la boîte à matériel ou dans la scène.', vuTout('chateau-cuve', 'pompe-solaire', 'borne-fontaine', 'tableau-volume')],
    ['image', 'Remplir : une image', 'Avec 10 m³ au départ, une pompe à 6 m³/h et des robinets à 2 m³/h, calcule V(5). Vérifie en avançant l’heure jusqu’à 5, puis enregistre.', 'a = 6 − 2 et b = 10, donc V(x) = 4x + 10.', (s) => a(s, 'image', 'monte') && note(s, (d) => d.mode === 'simple' && d.x === 5)],
    ['antecedent', 'Un antécédent', 'À quelle heure la cuve contient-elle 42 m³ ?', 'Résous 4x + 10 = 42.', (s) => a(s, 'antecedent')],
    ['descend', 'Vider : un coefficient négatif', 'Règle les robinets à un débit plus grand que la pompe et avance l’heure. Que fait la droite ?', 'Par exemple pompe 1, robinets 6, départ 50.', (s) => a(s, 'descend')],
    ['mystere', 'La cuve mystère', 'Les débits sont cachés. Fais deux relevés à des heures différentes et retrouve a et b.', 'a est la variation du volume divisée par la durée ; ensuite b = V(x) − ax.', (s) => a(s, 'deux-releves', 'droite:0')],
    ['journee', 'Une journée en trois étapes', 'Déroule la journée jusqu’à 12 h et observe la ligne brisée.', 'La pente change quand la pompe s’arrête ou redémarre.', (s) => a(s, 'journee')],
    ['morceaux', 'Une expression par intervalle', 'Trouve l’expression de V(x) sur le deuxième intervalle, puis sur le troisième.', 'Le coefficient est pompe − robinets ; b se calcule avec le volume au début de l’intervalle.', (s) => a(s, 'morceau1', 'morceau2')],
  ],
  questions: [
    qNombre('q1', 'V(x) = 4x + 10. Combien vaut V(0) ?', 10, 'm³', 'V(0) = 4 × 0 + 10 = 10 : c’est le volume de départ.'),
    qChoix('q2', 'Si la pompe et les robinets ont le même débit, l’application est…', ['constante', 'linéaire', 'croissante'], 0, 'a = 0 : le volume reste égal à b.'),
    qNombre('q3', 'Une cuve contient 44 m³ à 2 h et 32 m³ à 6 h. Quel est le coefficient a ?', -3, 'm³/h', '(32 − 44) ÷ (6 − 2) = −12 ÷ 4 = −3.'),
    qChoix('q4', 'Quand une application affine est-elle linéaire ?', ['quand a = 0', 'quand b = 0', 'jamais'], 1, 'Si b = 0, f(x) = ax : la droite passe par l’origine.'),
    qChoix('q5', 'Quand la cuve est pleine, la pompe continue mais l’eau déborde. Sur le graphique, on voit…', ['un segment horizontal', 'une droite plus raide', 'un trou'], 0, 'Le volume ne change plus : l’application est constante sur cet intervalle.'),
  ],
  conclusion: 'Le volume V(x) = ax + b dépend du temps par une application affine. Le coefficient a est la variation du volume en une heure : il est positif quand la cuve se remplit, négatif quand elle se vide. Le nombre b est le volume de départ, l’image de 0. Deux relevés suffisent pour retrouver a, puis b. Quand les débits changent au cours de la journée, chaque intervalle a sa propre expression : l’application est affine par intervalles et son graphique est une ligne brisée.',
  defis: [
    defi<S>('programme', 'Le programme du gardien', 'Règle la journée pour que la cuve ne déborde jamais, garde toujours au moins 10 m³ et finisse à 40 m³ exactement. Enregistre.', (s) => note(s, (d) => d.programme), 'Bravo : ton programme respecte les trois conditions.', 'Calcule le volume à la fin de chaque intervalle.'),
    defi<S>('tarifs', 'Deux formules pour payer l’eau', 'Formule A : 3 000 F par mois et 200 F le m³. Formule B : 500 F le m³. Pour quel volume les prix sont-ils égaux ? Réponds, puis enregistre les prix pour un volume où A est moins chère.', (s) => a(s, 'egalite') && note(s, (d) => d.prixA !== null && d.prixB !== null && d.prixA < d.prixB), 'Bravo : même prix à 10 m³ ; au-delà, la formule A est plus avantageuse.', 'Résous 200x + 3 000 = 500x.'),
    defi<S>('mysteres', 'Deux autres cuves mystères', 'Retrouve a et b pour les cuves 2 et 3.', (s) => a(s, 'droite:1', 'droite:2'), 'Bravo !', 'Choisis deux heures faciles, par exemple 0 h et 2 h.'),
  ],
  limites: ['Les débits sont constants sur chaque intervalle ; en réalité, une pompe solaire suit le soleil et la demande change à chaque instant.', 'La cuve est un cylindre : la hauteur d’eau est proportionnelle au volume.', 'Les volumes et les prix sont inventés.'],
  pistes: ['Relève un compteur d’eau ou d’électricité deux fois dans la semaine : le modèle affine convient-il ?', 'Que devient le graphique si la pompe s’arrête une heure ?', 'Compare deux forfaits de téléphone.'],
  exercices: [
    ['Image et antécédent', 'f(x) = −2x + 9. Calcule f(3) et l’antécédent de 1.', 'f(3) = 3 ; −2x + 9 = 1 donne x = 4.'],
    ['Deux points', 'Trouve l’application affine telle que f(1) = 5 et f(3) = 11.', 'a = (11 − 5) ÷ (3 − 1) = 3 et b = 5 − 3 = 2 : f(x) = 3x + 2.'],
    ['Par intervalles', 'g(x) = |x − 4|. Écris g(x) sans valeur absolue.', 'Si x ≤ 4, g(x) = −x + 4 ; si x ≥ 4, g(x) = x − 4.'],
  ],
  analyse: (s) => tableau(['n°', 'Situation', 'x', 'Valeur', 'Expression'], s.mesures.map((m) => [m.n, { simple: 'une étape', mystere: 'cuve mystère', journee: 'journée', tarifs: 'tarifs' }[m.donnees.mode] ?? '', m.donnees.mode === 'tarifs' ? `${m.donnees.x} m³` : `${fr(m.donnees.x)} h`, m.donnees.mode === 'tarifs' ? `A ${fr(m.donnees.prixA ?? 0)} F ; B ${fr(m.donnees.prixB ?? 0)} F` : `${fr(m.donnees.y)} m³`, m.donnees.expression]), s.mesures.length > 1 ? ['Compare les coefficients : que disent-ils sur la cuve ?'] : []),
  montage: (_m, d) => (d === 'programme' ? chateauDepart('journee') : d === 'tarifs' ? chateauDepart('tarifs') : d === 'mysteres' ? { ...chateauDepart('mystere'), mystere: 1 } : chateauDepart()),
});
