/**
 * SVT 5e, leçon 7 « La reproduction chez les plantes à fleurs ».
 * Atelier : démonter une fleur de flamboyant, transporter le pollen, suivre les tubes polliniques,
 * mesurer la gousse, comparer des lots de fleurs. Contenu original SymLab, à relire par un professeur
 * de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { OVULES, demontee, devenirsJustes, fleurInitiale, rolesJustes, transports, type FleurMontage, type Lot } from '../models/fleur/modele';
import type { MesureFleur, ResultatFleur } from '../models/fleur/moteur';

type Etat = EtatSession<FleurMontage, ResultatFleur, MesureFleur>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureFleur => !!d);
const au = (s: Etat, p: MesureFleur['poste']) => mesures(s).filter((d) => d.poste === p);
/** Récoltes où un seul réglage change. */
const nettes = (s: Etat, k: keyof Lot) => au(s, 'essai').filter((d) => d.recolte && d.differences.length === 1 && d.differences[0] === k);
const lot = (l: Lot) => `${l.castre ? 'sans étamines' : 'avec étamines'}, ${l.sachet ? 'sachet' : 'air libre'}, ${{ aucun: 'aucun apport', meme: 'pollen de flamboyant', autre: 'pollen de gombo' }[l.apport]}`;
const fr = (x: number) => String(x).replace('.', ',');

export const reproductionFleurs5e: DefinitionExperience<FleurMontage, ResultatFleur, MesureFleur> = {
  id: 'reproduction-fleurs-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'reproduction-fleur',
  modele: { id: 'reproduction-fleur', version: '1.0.0', documentation: 'docs/lab/modeles/fleur.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L7',
  chapitreTitre: 'Leçon 7 · La reproduction chez les plantes à fleurs',
  chapitreUrl: '/bibliotheque/5e/svt/l7-la-reproduction-chez-les-plantes-a-fleurs',
  titre: 'De la fleur à la gousse : le flamboyant',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Au début de l’hivernage, le flamboyant se couvre de fleurs rouges ; quelques mois plus tard, de longues gousses pendent aux branches. Comment une fleur devient-elle un fruit rempli de graines ?',
  objectifs: ['Reconnaître les organes d’une fleur et leur rôle.', 'Distinguer pollinisation directe et croisée.', 'Décrire le trajet du tube pollinique et la fécondation.', 'Relier l’ovaire au fruit et l’ovule à la graine.', 'Prouver par une expérience que le pollen est nécessaire.'],
  competences: ['Démonter et classer méthodiquement', 'Suivre une évolution et relever des mesures', 'Construire une expérience avec un témoin', 'Ne changer qu’un seul réglage à la fois'],
  prerequis: ['Les parties d’une plante et la germination (SVT 6e).', 'Gamètes et fécondation (leçon 6).'],
  materiel: [
    { equipement: 'fleur-demontable', quantite: 1, role: 'Fleur de flamboyant à éclater ou à démonter pièce par pièce.' },
    { equipement: 'pinceau-pollen', quantite: 1, role: 'Pinceau, trois fleurs et un souimanga pour transporter le pollen.' },
    { equipement: 'pistil-geant', quantite: 1, role: 'Pistil ouvert : grains, tubes polliniques et ovules.' },
    { equipement: 'gousse-regle', quantite: 1, role: 'La même fleur suivie pendant 40 semaines, contre une règle.' },
    { equipement: 'lots-fleurs', quantite: 2, role: 'Deux lots de dix fleurs, des sachets de gaze et un pinceau.' },
  ],
  securite: ['Ne grimpe pas à un arbre et n’arrache pas ses branches : ramasse les fleurs tombées.', 'Le pollen peut faire éternuer : ne le respire pas de près.', 'Coupe une fleur ou une gousse avec un adulte ; une gousse mûre est dure et glisse sous la lame.', 'Ne mange ni les graines ni les fleurs récoltées pour l’étude.'],
  hypothese: { question: 'Une fleur peut-elle donner un fruit si elle ne reçoit aucun pollen ?', propositions: ['oui, toute fleur devient un fruit', 'non, il faut du pollen de la même espèce', 'oui, si elle est bien arrosée'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cinq objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['fleur-demontable', 'pinceau-pollen', 'pistil-geant', 'gousse-regle', 'lots-fleurs'].every((x) => s.vus.includes(x)) },
    { id: 'demonter', titre: 'Démonte la fleur', consigne: 'Au poste « La fleur », détache les pièces de l’extérieur vers l’intérieur, ouvre l’ovaire, puis donne le rôle de chaque sorte de pièces. Enregistre.', aide: 'Une pièce se détache quand on la touche. « Détacher » enlève tout un tour.', fait: (s) => demontee(s.montage) && rolesJustes(s.montage) && s.montage.vus.includes('ovule') && au(s, 'fleur').some((d) => d.demontee) },
    { id: 'pollen', titre: 'Transporte le pollen', consigne: 'Au poste « Le pollen », réalise une pollinisation directe, une pollinisation croisée et un dépôt de pollen de gombo sur un flamboyant. Enregistre.', aide: 'Touche les étamines pour charger le pinceau, puis un stigmate. Le souimanga fait une pollinisation croisée.', fait: (s) => transports(s.montage).length === 3 && au(s, 'pollen').some((d) => d.transports.length === 3) },
    { id: 'tube', titre: 'Suis les tubes polliniques', consigne: 'Au poste « Tube pollinique », dépose au moins 20 grains de flamboyant. Enregistre avant toute fécondation, puis quand au moins 15 ovules sont fécondés. Recommence avec du pollen de gombo et enregistre après 20 h.', aide: 'Les tubes traversent d’abord les 25 mm du style : il faut une quinzaine d’heures.', fait: (s) => { const l = au(s, 'tube'); return l.some((d) => !d.etranger && d.grains >= 20 && d.heures > 2 && d.fecondes === 0) && l.some((d) => d.fecondes >= 15) && l.some((d) => d.etranger && d.grains > 0 && d.heures >= 20); } },
    { id: 'fruit', titre: 'Mesure le fruit', consigne: 'Remets du pollen de flamboyant sur le stigmate, puis va au poste « Le fruit ». Enregistre le jeune fruit, la gousse verte et la gousse mûre. Dis ensuite ce que deviennent l’ovaire, les ovules et les pétales.', aide: 'Jeune fruit : semaines 3 à 7. Gousse verte : semaines 8 à 19. Gousse mûre : à partir de la semaine 20.', fait: (s) => devenirsJustes(s.montage) && ['jeune', 'verte', 'mure'].every((x) => au(s, 'fruit').some((d) => d.stade === x)) },
    { id: 'essai', titre: 'Prouve-le', consigne: 'Au poste « Lots de fleurs », prépare deux lots sans étamines et sous sachet. Dans un seul lot, apporte du pollen de flamboyant. Attends 5 semaines et enregistre.', aide: 'Les deux lots ne doivent différer que par le pollen apporté.', fait: (s) => nettes(s, 'apport').some((d) => d.recolte!.every((l) => l.castre && l.sachet) && d.recolte!.some((l) => l.apport === 'meme') && d.recolte!.some((l) => l.apport === 'aucun')) },
  ],
  questions: [
    { id: 'q1', question: 'Quel organe produit les grains de pollen ?', type: 'choix', options: ['le stigmate', 'l’anthère', 'l’ovaire'], correct: 1, explication: 'L’anthère, portée par le filet, produit le pollen : l’étamine est l’organe mâle.' },
    { id: 'q2', question: 'Le pollen de la fleur A est déposé sur le stigmate de la fleur B, un autre flamboyant. C’est :', type: 'choix', options: ['une pollinisation directe', 'une pollinisation croisée', 'une fécondation'], correct: 1, explication: 'Le pollen vient d’une autre fleur de la même espèce. La fécondation n’a lieu que plus tard, dans l’ovule.' },
    { id: 'q3', question: 'Une gousse contient 32 graines. Combien d’ovules ont été fécondés ?', type: 'nombre', unite: 'ovules', tolerance: 0, attendu: () => 32, explication: 'Chaque graine vient d’un ovule fécondé.' },
    { id: 'q4', question: 'Pourquoi enferme-t-on les fleurs dans un sachet de gaze ?', type: 'choix', options: ['pour les garder au chaud', 'pour empêcher les animaux et le vent d’apporter du pollen', 'pour qu’elles ne perdent pas leurs pétales'], correct: 1, explication: 'Ainsi, seul l’élève décide si la fleur reçoit du pollen.' },
    { id: 'q5', question: 'Que devient l’ovaire après la fécondation ?', type: 'choix', options: ['il fane et tombe', 'il devient une graine', 'il devient le fruit'], correct: 2, explication: 'L’ovaire grandit et devient la gousse. Les ovules fécondés deviennent les graines.' },
  ],
  conclusionAttendue: 'La fleur porte les organes de la reproduction : les étamines, organes mâles, produisent le pollen ; le pistil, organe femelle, contient les ovules. La pollinisation est le transport du pollen jusqu’au stigmate d’une fleur de la même espèce. Elle est directe dans la même fleur, croisée entre deux fleurs. Le grain de pollen germe : son tube traverse le style et apporte un gamète mâle à un ovule. C’est la fécondation. L’ovaire devient alors le fruit et chaque ovule fécondé devient une graine ; les pétales et les étamines tombent. Dans l’expérience, deux lots sans étamines et sous sachet ne diffèrent que par le pollen apporté : seul le lot pollinisé donne des fruits. Le pollen est donc nécessaire.',
  defis: [
    {
      id: 'vingt-graines',
      titre: 'Une gousse de vingt graines',
      enonce: 'Obtiens une gousse mûre qui contient exactement 20 graines, puis enregistre-la au poste « Le fruit ».',
      reussi: (s) => (au(s, 'fruit').some((d) => d.graines === 20 && d.stade === 'mure') ? { ok: true, message: 'Bravo : 20 grains de pollen, 20 tubes, 20 ovules fécondés, 20 graines.' } : { ok: false, message: 'Une graine vient d’un ovule fécondé, et chaque ovule a besoin d’un grain de pollen.' }),
    },
    {
      id: 'moitie',
      titre: 'La moitié des ovules',
      enonce: 'Avec au moins 40 grains sur le stigmate, trouve la première heure où au moins la moitié des ovules sont fécondés. Enregistre à cette heure-là.',
      reussi: (s) => (au(s, 'tube').some((d) => d.grains >= OVULES && !d.etranger && d.heures === 19) ? { ok: true, message: 'Bravo : à 19 h, 24 ovules sur 40 sont fécondés ; à 18 h, ils n’étaient que 18.' } : { ok: false, message: 'La moitié de 40, c’est 20. Avance heure par heure et surveille le compteur.' }),
    },
    {
      id: 'espece',
      titre: 'Prouve que l’espèce compte',
      enonce: 'Construis une expérience qui prouve que le pollen doit venir de la même espèce. Récolte, puis enregistre.',
      reussi: (s) => (nettes(s, 'apport').some((d) => d.recolte!.every((l) => l.castre && l.sachet) && d.recolte!.some((l) => l.apport === 'meme') && d.recolte!.some((l) => l.apport === 'autre')) ? { ok: true, message: 'Bravo : tout est identique, sauf l’espèce du pollen. Seul le pollen de flamboyant donne des fruits.' } : { ok: false, message: 'Aucun autre pollen ne doit arriver : étamines enlevées et sachet dans les deux lots. Seule l’espèce du pollen apporté doit changer.' }),
    },
  ],
  limites: [
    'La vitesse des tubes, la durée de croissance de la gousse et le nombre de fruits par lot sont des valeurs choisies pour la leçon.',
    'Le pistil géant est très agrandi, et l’ovaire l’est plus que le style. Un grain de pollen réel mesure moins d’un dixième de millimètre.',
    'Le modèle montre un seul gamète mâle par tube. En réalité, le tube en apporte deux ; tu l’étudieras plus tard.',
    'Un vrai flamboyant perd beaucoup de fleurs même pollinisées, et certains arbres acceptent mal leur propre pollen.',
    'La jeune plante est montrée tout de suite après la gousse mûre ; dans la nature, la graine peut attendre longtemps avant de germer.',
  ],
  pistesLibres: ['Que se passe-t-il si 60 grains se posent sur un stigmate pour 40 ovules ?', 'Compare une fleur castrée à l’air libre et une fleur castrée sous sachet : que prouve cette expérience ?', 'De combien de centimètres la gousse grandit-elle entre la 6e et la 8e semaine ?'],
  exercicesComplementaires: [
    { titre: 'Le palmier dattier', enonce: 'Dans une palmeraie, le cultivateur secoue des fleurs mâles au-dessus des fleurs femelles. Que fait-il, et pourquoi ?', reponse: 'Il pollinise à la main : il dépose du pollen sur les stigmates. Plus de fleurs sont fécondées, donc la récolte de dattes est meilleure.' },
    { titre: 'La gousse à moitié vide', enonce: 'Une gousse de niébé a 15 places, mais seulement 9 graines. Combien d’ovules n’ont pas été fécondés ou ne se sont pas développés ?', reponse: '15 − 9 = 6 ovules.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Moment ou réglage', 'Observation', 'Mesure'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(4).fill('—')];
        if (d.poste === 'fleur') return [String(m.n), 'fleur', '—', d.demontee ? 'fleur démontée' : 'fleur entière', d.demontee ? '5 sépales, 5 pétales, 10 étamines, 1 pistil' : '—'];
        if (d.poste === 'pollen') return [String(m.n), 'pollen', '—', d.transports.length ? d.transports.map((t) => ({ directe: 'directe', croisee: 'croisée', etrangere: 'autre espèce' })[t]).join(', ') : 'aucun dépôt', `${d.transports.length} cas sur 3`];
        if (d.poste === 'tube') return [String(m.n), 'tube pollinique', `${d.heures} h, ${d.grains} grains de ${d.etranger ? 'gombo' : 'flamboyant'}`, d.fecondes ? 'fécondation' : 'pas de fécondation', `${d.fecondes} ovules sur ${OVULES}`];
        if (d.poste === 'fruit') return [String(m.n), 'fruit', `semaine ${d.semaine}`, { fleur: 'fleur ouverte', fanee: 'fleur fanée', tombee: 'fleur tombée', jeune: 'jeune fruit', verte: 'gousse verte', mure: 'gousse mûre', plantule: 'jeune plante' }[d.stade], d.graines ? `${fr(d.longueur)} cm, ${d.graines} graines` : 'pas de graine'];
        return [String(m.n), 'lots de fleurs', d.recolte ? d.recolte.map((x, i) => `lot ${i + 1} : ${lot(x)}`).join(' ; ') : 'pas encore récolté', d.differences.length === 1 ? 'un seul réglage change' : `${d.differences.length} réglages changent`, d.recolte ? `${d.recolte[0].fruits} et ${d.recolte[1].fruits} fruits pour 10 fleurs` : '—'];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const v = l.filter((d) => d.poste === 'fruit' && d.graines && ['jeune', 'verte', 'mure'].includes(d.stade)).sort((a, b) => a.semaine - b.semaine);
        if (v.length >= 2) t.push(`Entre la semaine ${v[0].semaine} et la semaine ${v.at(-1)!.semaine}, le fruit passe de ${fr(v[0].longueur)} à ${fr(v.at(-1)!.longueur)} cm.`);
        const g = l.filter((d) => d.poste === 'tube' && d.fecondes > 0).sort((a, b) => a.heures - b.heures)[0];
        if (g) t.push(`Les premiers ovules fécondés sont relevés à ${g.heures} h : le tube a dû traverser tout le style.`);
        const e = nettes(s, 'apport').at(-1);
        if (e) t.push(`Lots qui ne diffèrent que par le pollen apporté : ${e.recolte![0].fruits} et ${e.recolte![1].fruits} fruits pour 10 fleurs.`);
        return t;
      })(),
    };
  },
  montageInitial: () => fleurInitiale(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
