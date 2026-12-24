/**
 * SVT 3e, leçon L6 « Le rôle du rein dans l'excrétion urinaire et la régulation du milieu intérieur ». Atelier : suivre un
 * traceur, voyager dans un néphron, comparer plasma et urine, équilibrer l'eau du corps. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { reinDepart, type Poste, type Reinal } from '../models/rein/modele';
import { moteurRein, type MesureRein } from '../models/rein/moteur';

type S = { montage: Reinal; mesures: { n: number; donnees: MesureRein }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const suivi = (s: S, calcul: boolean) => notes(s, 'appareil').some((d) => d.calcul === calcul && d.t >= 12);
const sonde = (s: S, a: number, b: number, profil = 'sain') => notes(s, 'nephron').some((d) => d.profil === profil && d.s >= a && d.s <= b);
const soigne = (s: S) => Math.max(0, ...notes(s, 'analyse').map((d) => d.patients.length));
const eaux = (s: S) => notes(s, 'equilibre').filter((d) => d.reins === 'sains');
const compare = (s: S) => eaux(s).some((a) => eaux(s).some((b) => a.sueur === b.sueur && Math.abs(a.boisson - b.boisson) >= 1));
const panne = (s: S, reins: string) => notes(s, 'equilibre').some((d) => d.reins === reins && d.jours >= 3);

export const rein3e = atelier3e({
  id: 'rein-3e',
  moteur: moteurRein,
  dossier: 'rein',
  chapitre: 'svt-3e:L6',
  titre: 'Le rein, station d’épuration',
  duree: 55,
  problematique: 'Chaque jour, nos cellules rejettent des déchets dans le sang. Pourtant, la composition du sang change très peu. Comment les reins font-ils ce travail ?',
  objectifs: ['Nommer les organes de l’appareil urinaire et le trajet de l’urine.', 'Expliquer les deux étapes de la formation de l’urine : filtration et réabsorption.', 'Comparer la composition du plasma et celle de l’urine.', 'Montrer que les reins gardent constante la quantité d’eau du corps.'],
  competences: ['Suivre un traceur sur des images', 'Comparer des analyses', 'Raisonner sur un bilan'],
  prerequis: ['Composition du sang : cellules et plasma (4e). Circulation du sang (4e).'],
  materiel: [
    ['torse-urinaire', 'Un torse transparent avec les reins, les uretères et la vessie.'],
    ['rein-ouvert', 'Un rein géant coupé en deux, à explorer.'],
    ['traceur-urinaire', 'Une seringue de traceur, un produit que la caméra voit en vert.'],
    ['nephron-geant', 'Un néphron agrandi : le petit tube qui fabrique l’urine.'],
    ['sonde-nephron', 'Une micropipette qui prélève un peu de liquide dans le tube.'],
    ['tubes-analyse', 'Un tube de plasma et un tube d’urine pour chaque patient.'],
    ['bandelettes-urine', 'Des bandelettes qui détectent le glucose et les protéines.'],
    ['colonnes-eau', 'Des colonnes graduées : eau bue, sueur, urine.'],
    ['rein-artificiel', 'Un appareil de dialyse, qui remplace les reins malades.'],
  ],
  securite: ['On ne manipule jamais de sang ni d’urine en classe : utilise des liquides de remplacement.', 'Une bandelette ne remplace pas l’avis d’un médecin.', 'Ne te prive jamais de boire.'],
  hypothese: ['D’où vient l’urine ?', ['de l’eau bue, qui va tout droit dans la vessie', 'du sang, filtré par les reins', 'de l’intestin']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('torse-urinaire', 'rein-ouvert', 'traceur-urinaire', 'nephron-geant', 'sonde-nephron', 'tubes-analyse', 'bandelettes-urine', 'colonnes-eau', 'rein-artificiel')],
    ['trajet', 'Suis l’urine', 'Injecte le traceur et suis-le au moins 12 minutes. Range ensuite les quatre organes dans l’ordre, vérifie et enregistre.', 'Le traceur passe du sang dans le rein, puis descend.', (s) => suivi(s, false) && notes(s, 'appareil').some((d) => d.trajetJuste)],
    ['calcul', 'Un uretère bouché', 'Place un calcul dans l’uretère gauche, injecte de nouveau et attends au moins 12 minutes. Enregistre.', 'Compare les deux côtés, puis la quantité de traceur dans la vessie.', (s) => suivi(s, true)],
    ['voyage', 'Voyage dans un néphron', 'Chez une personne en bonne santé, prélève dans la capsule, au milieu du tube et à la sortie. Enregistre les trois.', 'Capsule : tout au début. Milieu : entre 30 % et 60 %. Sortie : 100 %.', (s) => sonde(s, 0, 0.02) && sonde(s, 0.3, 0.6) && sonde(s, 0.99, 1)],
    ['sucre', 'Du sucre dans l’urine', 'Choisis la personne diabétique et prélève à la sortie. Enregistre.', 'Compare le glucose et le volume d’urine avec ceux de la personne en bonne santé.', (s) => sonde(s, 0.99, 1, 'diabete')],
    ['patients', 'Analyse des patients', 'Trempe les bandelettes, lance les dosages et trouve la bonne conclusion pour au moins trois patients. Enregistre.', 'Commence par Awa : elle est en bonne santé et sert de référence.', (s) => soigne(s) >= 3],
    ['equilibre', 'L’équilibre de l’eau', 'Avec la même sueur, enregistre deux journées où la personne boit des quantités différentes. Mets ensuite les reins en panne pendant au moins trois jours et enregistre.', 'Un litre d’écart suffit. Regarde l’eau du corps, puis l’urée.', (s) => compare(s) && panne(s, 'panne')],
  ],
  questions: [
    qChoix('q1', 'L’urine est fabriquée par :', ['la vessie', 'les reins', 'les uretères'], 1, 'La vessie ne fait que la garder. Quand un uretère est bouché, elle reçoit deux fois moins de traceur.'),
    qChoix('q2', 'Pourquoi n’y a-t-il pas de glucose dans l’urine d’une personne en bonne santé ?', ['le glucose ne traverse pas le filtre', 'le tube renvoie tout le glucose dans le sang', 'le rein détruit le glucose'], 1, 'Le glucose est filtré, puis entièrement réabsorbé dans le premier tube.'),
    qNombre('q3', 'Les reins filtrent 180 L par jour et rejettent 1,5 L d’urine. Combien de litres retournent dans le sang ?', 178.5, 'L', '180 − 1,5 = 178,5.', 0.05),
    qChoix('q4', 'Le plasma contient 0,3 g/L d’urée et l’urine 20 g/L. Que fait le rein ?', ['il fabrique l’urée', 'il élimine l’urée', 'il garde l’urée'], 1, 'L’urée est un déchet fabriqué par le foie. Le rein la concentre dans l’urine.'),
    qChoix('q5', 'Il fait très chaud, tu transpires beaucoup et tu bois peu. Ton urine est :', ['abondante et claire', 'peu abondante et foncée', 'inchangée'], 1, 'Les reins gardent l’eau : la même quantité de déchets est dissoute dans moins d’eau.'),
  ],
  conclusion: 'Les reins fabriquent l’urine à partir du sang. Dans chaque néphron, le sang est d’abord filtré : l’eau, les sels, le glucose et l’urée passent dans le tube, mais pas les cellules ni les protéines. Ensuite, le tube renvoie dans le sang ce qui est utile : tout le glucose, presque toute l’eau et presque tous les sels. C’est la réabsorption. Il reste l’urine : de l’eau, des sels en trop et des déchets comme l’urée. L’urine passe ensuite dans l’uretère, la vessie et l’urètre. Les reins règlent aussi la quantité d’eau et de sels du corps : ils gardent constant le milieu intérieur. S’ils s’arrêtent, les déchets s’accumulent en quelques jours. Un rein artificiel peut alors nettoyer le sang.',
  defis: [
    defi<S>('dernier-sucre', 'Le dernier grain de sucre', 'Chez la personne en bonne santé, place la sonde à l’endroit où le glucose vient juste de disparaître. Enregistre.', (s) => notes(s, 'nephron').some((d) => d.profil === 'sain' && d.glucose === 0 && d.s <= 0.23), 'Bravo : un peu plus de la moitié du premier tube suffit pour tout reprendre.', 'Avance par petits pas dans le premier tube et surveille le glucose.'),
    defi<S>('sans-faute', 'Cinq patients sans erreur', 'Donne la bonne conclusion pour les cinq patients, sans te tromper une seule fois. Enregistre.', (s) => notes(s, 'analyse').some((d) => d.patients.length === 5 && d.rates === 0), 'Bravo : tu lis une analyse comme un biologiste.', 'Fatou sort de table. Son glucose dépasse-t-il 1,8 g/L ?'),
    defi<S>('canicule', 'Travail au soleil', 'Une ouvrière perd 3 L de sueur par jour. Combien doit-elle boire pour garder au moins 1,5 L d’urine ? Enregistre.', (s) => eaux(s).some((d) => d.sueur >= 3 && d.urine >= 1.5 && d.urine <= 2), 'Bravo : boire souvent protège les reins quand il fait chaud.', 'Règle la sueur sur 3 L, puis augmente la boisson peu à peu, sans dépasser 2 L d’urine.'),
  ],
  limites: ['Le néphron est agrandi environ 100 fois et déroulé. Un rein en contient environ un million.', 'Les volumes et les concentrations sont des moyennes pour un adulte. Ils changent d’une personne à l’autre.', 'Les patients sont inventés. Un vrai diagnostic demande plusieurs analyses et un médecin.', 'Le bilan de l’eau ne tient pas compte de la soif, qui pousse normalement à boire.'],
  pistes: ['Observe la couleur de ton urine le matin et l’après-midi : que peux-tu en déduire ?', 'Avec un filtre à café, du sable, du sel et de l’eau, imagine un modèle de la filtration. Que ne montre-t-il pas ?', 'Renseigne-toi sur les centres de dialyse de ta région.'],
  exercices: [
    ['Du sang à l’urine', 'Range : bassinet, artère rénale, uretère, néphron, vessie.', 'Artère rénale, néphron, bassinet, uretère, vessie.'],
    ['Un déchet concentré', 'Le plasma contient 0,3 g/L d’urée, l’urine 21 g/L. Combien de fois l’urée est-elle plus concentrée dans l’urine ?', '21 ÷ 0,3 = 70 fois.'],
    ['Deux journées', 'Lundi, Omar boit 1 L et son urine est foncée. Mardi, il boit 3 L et son urine est claire. Explique.', 'Les reins rejettent l’eau en trop. Mardi, la même quantité d’urée est dissoute dans plus d’eau : l’urine est plus claire.'],
  ],
  analyse: (s) => {
    const nom = { appareil: 'appareil', nephron: 'néphron', analyse: 'analyses', equilibre: 'eau' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (suivi(s, false)) c.push('Le traceur passe du sang dans les reins, puis descend jusqu’à la vessie : l’urine vient du sang.');
    if (suivi(s, true)) c.push('Uretère bouché : la vessie ne reçoit que la moitié du traceur. Ce n’est donc pas elle qui fabrique l’urine.');
    if (sonde(s, 0, 0.02) && sonde(s, 0.99, 1)) c.push('Sur 180 L filtrés, 1,5 L sort : plus de 99 % de l’eau retourne dans le sang.');
    if (sonde(s, 0.99, 1, 'diabete')) c.push('Trop de glucose dans le plasma : le tube ne peut pas tout reprendre, il en reste dans l’urine.');
    if (compare(s)) c.push('Plus on boit, plus l’urine est abondante et claire : l’eau du corps ne change pas.');
    if (panne(s, 'panne')) c.push('Sans reins, l’urée s’accumule dans le sang jour après jour.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'dernier-sucre' ? reinDepart('nephron') : d === 'sans-faute' ? reinDepart('analyse') : d === 'canicule' ? reinDepart('equilibre') : reinDepart((['appareil', 'nephron', 'analyse', 'equilibre'].includes(mode as string) ? mode : 'appareil') as Poste)),
});
