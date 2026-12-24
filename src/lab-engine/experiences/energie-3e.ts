/**
 * Physique-chimie 3e, chapitre P7 « Transformations d'énergie et rendement ». Atelier : une mangue qui tombe, une
 * chaîne d'énergie montée sur la table, la consommation électrique d'une maison. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { energieDepart, type Energie, type Poste } from '../models/energie/modele';
import { moteurEnergie, type MesureEnergie } from '../models/energie/moteur';

type S = { montage: Energie; mesures: { n: number; donnees: MesureEnergie }[]; vus: string[] };
const faits = (s: S) => s.mesures.map((m) => m.donnees).filter(Boolean);
const note = (s: S, f: (d: MesureEnergie) => boolean) => faits(s).some(f);
/** Deux relevés enregistrés qui vérifient ensemble une condition. */
const deux = (s: S, f: (a: MesureEnergie, b: MesureEnergie) => boolean) => faits(s).some((a) => faits(s).some((b) => a !== b && f(a, b)));

export const energie3e = atelier3e({
  id: 'energie-rendement-3e',
  moteur: moteurEnergie,
  dossier: 'energie',
  chapitre: 'pc-3e:P7',
  titre: 'La mangue, la batterie et la maison',
  duree: 60,
  problematique: 'Une énergie peut-elle disparaître ? Pourquoi deux lampes qui éclairent autant ne coûtent-elles pas le même prix ?',
  objectifs: ['Suivre l’échange entre énergie potentielle et énergie cinétique pendant une chute.', 'Nommer les transformations d’énergie dans une source, une lampe, un moteur, une résistance chauffante.', 'Calculer un rendement et repérer les pertes.', 'Calculer la consommation électrique d’une maison, en kWh et en francs.'],
  competences: ['Suivre deux grandeurs qui varient ensemble', 'Lire un diagramme de flux d’énergie', 'Comparer des appareils à service égal'],
  prerequis: ['Travail et puissance (P4).', 'Loi d’Ohm (P6).', 'Poids, P = m × g (4e, P2).'],
  materiel: [
    ['objet-chute', 'Mangue de 0,4 kg, noix de coco de 1,5 kg ou seau de sable de 10 kg.'],
    ['mat-gradue', 'Mât gradué en mètres : il donne la hauteur au-dessus du sol.'],
    ['colonnes-energie', 'Deux colonnes transparentes : énergie potentielle et énergie cinétique.'],
    ['sources-energie', 'Batterie, panneau solaire ou dynamo à manivelle : ils fournissent du 12 V.'],
    ['recepteurs-energie', 'Lampes, moteur ou résistance chauffante, tous prévus pour 12 V.'],
    ['joulemetre', 'Il affiche la puissance et l’énergie reçues par le récepteur.'],
    ['flux-energie', 'Rubans posés sur la table : leur largeur est proportionnelle à l’énergie.'],
    ['appareils-maison', 'Lampes, ventilateurs, réfrigérateur, télévision et fer à repasser.'],
    ['compteur-energie', 'Compteur électrique : il additionne les kilowattheures.'],
  ],
  securite: ['Ne te place jamais sous un objet suspendu ou sous un fruit lourd.', 'Une lampe à incandescence et une résistance chauffante brûlent : laisse-les refroidir avant de les toucher.', 'À la maison, n’ouvre jamais un compteur ni une prise : 230 V est une tension mortelle.'],
  hypothese: ['Une lampe à incandescence de 20 W et une lampe à DEL de 2,5 W éclairent autant. À ton avis, où passe la différence ?', ['la DEL crée de l’énergie', 'la lampe à incandescence transforme presque tout en chaleur', 'l’énergie de la lampe à incandescence disparaît']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('objet-chute', 'mat-gradue', 'colonnes-energie', 'sources-energie', 'recepteurs-energie', 'joulemetre', 'flux-energie', 'appareils-maison', 'compteur-energie')],
    ['haut', 'En haut du mât', 'Au poste « Laisser tomber », enregistre l’énergie de la mangue immobile en haut.', 'Ep = m × g × h, avec g = 10 N/kg.', (s) => note(s, (d) => d.poste === 'chute' && d.y === d.hauteur && !d.arrete)],
    ['chute', 'Pendant la chute', 'Arrête la mangue à deux hauteurs différentes et enregistre à chaque fois.', 'Curseur « Hauteur actuelle ». Ajoute Ep et Ec : que remarques-tu ?', (s) => deux(s, (a, b) => a.poste === 'chute' && b.poste === 'chute' && a.objet === b.objet && a.hauteur === b.hauteur && a.y !== b.y && a.y < a.hauteur && b.y < b.hauteur && !a.arrete && !b.arrete)],
    ['chaine', 'Une chaîne d’énergie', 'Au poste « Chaîne d’énergie », fais marcher la lampe à incandescence sur la batterie et enregistre.', 'Ferme l’interrupteur, puis lis la largeur des rubans.', (s) => note(s, (d) => d.poste === 'chaine' && d.marche && d.recepteur === 'incandescence')],
    ['service', 'Même lumière, moins d’énergie', 'Garde la même source et la même durée, remplace la lampe par une DEL et enregistre.', 'Compare l’énergie utile, puis l’énergie reçue.', (s) => deux(s, (a, b) => a.poste === 'chaine' && b.poste === 'chaine' && a.marche && b.marche && a.source === b.source && a.duree === b.duree && a.recepteur === 'incandescence' && b.recepteur === 'del')],
    ['joule', 'L’effet Joule', 'Fais chauffer l’eau avec la résistance pendant 10 minutes au moins et enregistre.', 'P = R × I² : lis R et I sur les cartes.', (s) => note(s, (d) => d.poste === 'chaine' && d.marche && d.recepteur === 'resistance' && d.duree >= 10)],
    ['maison', 'La maison', 'Au poste « Maison », enregistre la consommation du mois avec deux sortes de lampes.', 'Garde les mêmes heures ; change seulement les lampes.', (s) => deux(s, (a, b) => a.poste === 'maison' && b.poste === 'maison' && a.lampes !== b.lampes && a.mois !== b.mois)],
  ],
  questions: [
    qChoix('q1', 'Pendant la chute, avant le choc, l’énergie potentielle de la mangue…', ['disparaît', 'se transforme en énergie cinétique', 'reste la même'], 1, 'La hauteur diminue, la vitesse augmente : la somme Ep + Ec ne change pas.'),
    qNombre('q2', 'Une mangue de 0,4 kg est à 5 m du sol. Calcule son énergie potentielle, en joules (g = 10 N/kg).', 20, 'J', 'Ep = m × g × h = 0,4 × 10 × 5 = 20.', 0.1),
    qNombre('q3', 'Un moteur reçoit 500 J et fournit 200 J d’énergie cinétique utile. Quel est son rendement, en % ?', 40, '%', '200 ÷ 500 = 0,4, soit 40 %. Les 300 J restants chauffent le moteur.', 0.5),
    qChoix('q4', 'Dans quel appareil l’effet Joule est-il utile ?', ['le ventilateur', 'le fer à repasser', 'la télévision'], 1, 'Le fer sert à chauffer. Dans le ventilateur et la télévision, l’échauffement est une perte.'),
    qNombre('q5', 'Une télévision de 100 W marche 5 heures. Quelle énergie consomme-t-elle, en kWh ?', 0.5, 'kWh', '100 W = 0,1 kW ; 0,1 × 5 = 0,5.', 0.01),
  ],
  conclusion: 'L’énergie ne se crée pas et ne disparaît pas : elle change de forme. Pendant une chute, l’énergie potentielle Ep = m × g × h se transforme en énergie cinétique Ec = ½ × m × v² ; sans frottement, leur somme, l’énergie mécanique, reste la même jusqu’au choc. Une source, une lampe, un moteur transforment aussi l’énergie, mais une partie part toujours en chaleur : le rendement est le quotient de l’énergie utile par l’énergie reçue. Une résistance transforme toute l’énergie électrique en chaleur : c’est l’effet Joule, P = R × I². À la maison, on compte l’énergie en kilowattheures, E = P × t. À service égal, l’appareil qui a le meilleur rendement consomme le moins.',
  defis: [
    defi<S>('vitesse', 'Dix mètres par seconde', 'Choisis la hauteur de départ pour que la mangue arrive au sol à 10 m/s. Amène-la juste au niveau du sol et enregistre.', (s) => note(s, (d) => d.poste === 'chute' && !d.arrete && d.y === 0 && Math.abs(d.v - 10) < 0.05), 'Bravo : ½ × m × 10² = m × 10 × h donne h = 5 m, quelle que soit la masse.', 'Écris Ec en bas = Ep en haut : la masse se simplifie. Place ensuite la hauteur actuelle à 0 m.'),
    defi<S>('chaine-lumiere', 'Éclairer sans gaspiller', 'Monte une chaîne qui donne de la lumière avec un rendement total d’au moins 35 %. Enregistre-la en marche.', (s) => note(s, (d) => d.poste === 'chaine' && d.marche && (d.recepteur === 'del' || d.recepteur === 'incandescence') && d.rendement >= 0.35), 'Bravo : 0,9 × 0,4 = 0,36. Les rendements se multiplient le long de la chaîne.', 'Multiplie le rendement de la source par celui du récepteur.'),
    defi<S>('facture', 'Moins de 100 kWh par mois', 'Fais passer la maison sous 100 kWh par mois sans supprimer aucun appareil : chacun marche au moins un quart d’heure par jour, la télévision au moins 4 h et les lampes au moins 5 h. Enregistre.', (s) => note(s, (d) => d.poste === 'maison' && d.mois < 100 && d.heures >= 0.25 && d.tele >= 4 && d.eclairage >= 5), 'Bravo : on garde le même confort avec moins d’énergie.', 'Regarde d’abord quel appareil consomme le plus, puis change de lampes.'),
  ],
  limites: ['On prend g = 10 N/kg et on néglige les frottements de l’air pendant la chute.', 'Les rendements sont des valeurs moyennes ; ils changent avec l’appareil, son âge et son réglage.', 'Le panneau est supposé en plein soleil, à 1 000 W par m² ; un nuage divise sa puissance par cinq ou plus.', 'Le compresseur du réfrigérateur s’arrête et repart : on compte seulement ses heures de marche.', 'Le prix utilise les trois tranches du tarif domestique 2026 de la Senelec, sans la redevance ni les taxes.', 'La journée de la maison est montrée en quelques secondes.'],
  pistes: ['Relève le compteur de ta maison le matin et le soir : calcule la consommation de la journée.', 'Cherche la puissance écrite sur la plaque de trois appareils et classe-les.', 'Pourquoi la vitesse d’arrivée au sol ne dépend-elle pas de la masse ?'],
  exercices: [
    ['La noix de coco', 'Une noix de 1,5 kg tombe de 8 m. Calcule son énergie cinétique juste avant le choc (g = 10 N/kg).', 'Sans frottement, Ec en bas = Ep en haut = 1,5 × 10 × 8 = 120 J.'],
    ['La bouilloire', 'Une bouilloire reçoit 180 kJ ; l’eau en reçoit 153 kJ. Calcule le rendement.', '153 ÷ 180 = 0,85 : le rendement est de 85 %.'],
    ['Quatre lampes', 'Quatre lampes de 60 W, allumées 5 h par jour, sont remplacées par quatre DEL de 8 W. Quelle énergie économise-t-on en 30 jours ?', 'Avant : 0,24 kW × 5 h × 30 = 36 kWh. Après : 0,032 kW × 5 h × 30 = 4,8 kWh. Économie : 31,2 kWh.'],
  ],
  analyse: (s) => {
    const f = faits(s);
    const ligne = ({ n, donnees: d }: S['mesures'][number]) =>
      d.poste === 'chute'
        ? [n, d.texte.split(' : ')[0], `Ep = ${fr(d.Ep, 1)} J`, `Ec = ${fr(d.Ec, 1)} J`, d.arrete ? 'arrêt : énergie thermique' : `somme : ${fr(d.Ep + d.Ec, 1)} J`]
        : d.poste === 'chaine'
          ? [n, d.texte.split(' : ')[0], d.marche ? `reçue : ${fr(d.E)} J` : '-', d.marche ? `utile : ${fr(d.Eutile)} J` : '-', d.marche ? `rendement total : ${fr(d.rendement * 100, 1)} %` : 'circuit ouvert']
          : [n, d.texte.split(' : ')[0], `${fr(d.jour, 2)} kWh par jour`, `${fr(d.mois, 1)} kWh par mois`, `${fr(d.prix)} F CFA`];
    const conclusions: string[] = [];
    if (deux(s, (a, b) => a.poste === 'chute' && b.poste === 'chute' && a.objet === b.objet && a.hauteur === b.hauteur && a.y !== b.y && !a.arrete && !b.arrete)) conclusions.push('Pour un même objet lâché de la même hauteur, la somme Ep + Ec est la même à toutes les hauteurs.');
    if (deux(s, (a, b) => a.marche && b.marche && a.recepteur === 'incandescence' && b.recepteur === 'del' && a.duree === b.duree)) conclusions.push('Les deux lampes donnent la même énergie lumineuse, mais la DEL reçoit huit fois moins d’énergie électrique.');
    return tableau(['n°', 'Relevé', 'Première énergie', 'Deuxième énergie', 'Bilan'], f.length ? s.mesures.map(ligne) : [], conclusions);
  },
  montage: (mode, d) => (d === 'vitesse' ? energieDepart('chute', { hauteur: 8, y: 8 }) : d === 'chaine-lumiere' ? energieDepart('chaine', { source: 'panneau' }) : d === 'facture' ? energieDepart('maison') : energieDepart((['chute', 'chaine', 'maison'].includes(mode as string) ? mode : 'chute') as Poste)),
});
