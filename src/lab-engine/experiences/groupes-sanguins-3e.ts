/**
 * SVT 3e, leçon L9 « Les groupes sanguins ». Atelier : mélanges de Landsteiner, globule rouge géant, test de groupe,
 * transfusion sur un mannequin. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { LISTE_MALADES, NUMEROS, POCHES, sanguinDepart, type Poste, type Sanguin } from '../models/groupes/modele';
import { moteurGroupes, signe, type MesureGroupes } from '../models/groupes/moteur';

type S = { montage: Sanguin; mesures: { n: number; donnees: MesureGroupes }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);

export const groupesSanguins3e = atelier3e({
  id: 'groupes-sanguins-3e',
  moteur: moteurGroupes,
  dossier: 'groupes',
  chapitre: 'svt-3e:L9',
  titre: 'Le bon sang pour le bon malade',
  duree: 60,
  problematique: 'Avant 1900, donner du sang à un blessé le sauvait parfois, et le tuait souvent. Pourquoi deux sangs humains ne se mélangent-ils pas toujours ?',
  objectifs: ['Refaire le raisonnement de Landsteiner à partir de mélanges.', 'Associer à chaque groupe ses antigènes et ses anticorps.', 'Déterminer un groupe sanguin avec des sérums tests.', 'Choisir une poche de sang compatible avec un malade.'],
  competences: ['Exploiter un tableau de résultats', 'Déduire', 'Suivre un protocole avec un témoin'],
  prerequis: ['Antigène, anticorps et agglutination (L7). La composition du sang (4e).'],
  materiel: [
    ['plaque-porcelaine', 'Une plaque de porcelaine à vingt-cinq godets.'],
    ['sangs-savants', 'Le sang de cinq savants : sérum jaune en haut, globules rouges en bas.'],
    ['microscope-laiton', 'Un microscope en laiton, comme en 1901.'],
    ['hematie-geante', 'Un globule rouge géant, dans une goutte de plasma.'],
    ['anticorps-abo', 'Des antigènes et des anticorps à ajouter ou à retirer.'],
    ['serums-tests', 'Des sérums tests anti-A, anti-B et anti-D, et de l’eau salée.'],
    ['carte-test', 'Une carte de test à quatre cases.'],
    ['poches-sang', 'Huit poches de globules rouges, une par groupe.'],
    ['mannequin-perfuse', 'Un mannequin d’entraînement, sous perfusion.'],
  ],
  securite: ['On ne prélève et on ne manipule jamais de sang en classe.', 'Une aiguille ou une lancette ne sert qu’une fois et pour une seule personne.', 'Ici, les malades sont inventés et la transfusion se fait sur un mannequin.'],
  hypothese: ['Pourquoi certains mélanges de sang forment-ils des amas ?', ['les sangs sont trop vieux', 'un anticorps d’un sang reconnaît les globules de l’autre', 'les globules sont trop nombreux']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('plaque-porcelaine', 'sangs-savants', 'microscope-laiton', 'hematie-geante', 'anticorps-abo', 'serums-tests', 'carte-test', 'poches-sang', 'mannequin-perfuse')],
    ['melanges', 'Refais les mélanges de 1901', 'Remplis au moins les lignes des sérums 1, 2 et 3. Enregistre.', 'Un amas veut dire : ce sérum reconnaît ces globules.', (s) => notes(s, 'landsteiner').some((d) => d.serums >= 3 && d.puits >= 15)],
    ['deduire', 'Trouve les groupes des savants', 'Donne un groupe à chaque savant, vérifie et enregistre. Le savant 1 est du groupe A, le savant 2 du groupe B.', 'Deux personnes du même groupe donnent partout les mêmes résultats.', (s) => notes(s, 'landsteiner').some((d) => d.nomsVus && d.nomsJustes === 5)],
    ['construire', 'Construis les quatre groupes', 'Sur le globule géant, construis A, B, AB et O avec leurs anticorps. Enregistre.', 'Un plasma ne contient jamais l’anticorps qui attaquerait ses propres globules.', (s) => notes(s, 'globule').some((d) => d.trouves.length === 4)],
    ['tester', 'Établis des cartes de groupe', 'Fais le test complet pour au moins trois malades et note leur groupe. Enregistre.', 'Un amas avec anti-A veut dire : l’antigène A est présent.', (s) => notes(s, 'test').some((d) => d.cartesJustes.length >= 3)],
    ['transfuser', 'Trouve une poche pour chacun', 'Trouve, pour chacun des quatre malades, une poche qui convient. Enregistre.', 'Regarde les anticorps du malade, puis les antigènes de la poche.', (s) => notes(s, 'transfusion').some((d) => LISTE_MALADES.every((r) => d.servis.includes(r)))],
    ['accident', 'Comprends un accident', 'Sur le mannequin, ouvre une poche incompatible et observe la loupe. Enregistre.', 'Que deviennent les globules de la poche ?', (s) => notes(s, 'transfusion').some((d) => d.essais.some((e) => e.v === 'amas'))],
  ],
  questions: [
    qChoix('q1', 'Où se trouvent les antigènes A et B ?', ['dans le plasma', 'à la surface des globules rouges', 'dans les globules blancs'], 1, 'Les anticorps, eux, sont dans le plasma.'),
    qChoix('q2', 'Que contient le plasma d’une personne du groupe O ?', ['aucun anticorps', 'des anti-A et des anti-B', 'des anti-A seulement'], 1, 'Ses globules ne portent ni A ni B : ses anticorps reconnaissent les deux.'),
    qChoix('q3', 'Le sang de X forme des amas avec l’anti-B et l’anti-D, mais pas avec l’anti-A. Son groupe est :', ['A+', 'B−', 'B+'], 2, 'Antigène B présent, antigène D présent, antigène A absent.'),
    qNombre('q4', 'Parmi les huit groupes de poches, combien conviennent à un malade du groupe A+ ?', 4, 'poches', 'O−, O+, A− et A+ : quatre groupes sans antigène B.', 0),
    qChoix('q5', 'Pourquoi une poche O− peut-elle servir en urgence pour presque tout le monde ?', ['ses globules ne portent ni A, ni B, ni D', 'elle contient plus de globules', 'elle détruit les anticorps'], 0, 'Aucun anticorps du malade ne peut reconnaître ces globules.'),
  ],
  conclusion: 'Les globules rouges portent à leur surface des antigènes. Selon la présence des antigènes A et B, on distingue quatre groupes : A, B, AB et O. Le plasma contient les anticorps des antigènes absents : anti-B chez A, anti-A chez B, aucun chez AB, les deux chez O. Quand un anticorps rencontre son antigène, les globules s’agglutinent en amas, qui bouchent les petits vaisseaux : la transfusion est incompatible. Le système rhésus ajoute l’antigène D, présent chez les rhésus positifs. Avant toute transfusion, on détermine donc le groupe du malade avec des sérums tests, puis on choisit des globules que son plasma ne reconnaît pas. C’est un exemple de spécificité : chaque anticorps ne reconnaît qu’un antigène.',
  defis: [
    defi<S>('deux-serums', 'Deux sérums suffisent', 'Nettoie la plaque, puis trouve les cinq groupes en utilisant deux sérums seulement. Enregistre.', (s) => notes(s, 'landsteiner').some((d) => d.nomsVus && d.nomsJustes === 5 && d.serums <= 2), 'Bravo : avec un anti-A et un anti-B, on trouve tous les groupes. C’est le test des hôpitaux.', 'Il te faut un sérum qui contient seulement anti-A, et un autre seulement anti-B.'),
    defi<S>('sans-accident', 'Une garde sans accident', 'Commence une nouvelle garde et sers les quatre malades avec la même sorte de poche, sans une seule erreur. Enregistre.', (s) => notes(s, 'transfusion').some((d) => d.accidents === 0 && POCHES.some((p) => LISTE_MALADES.every((r) => d.essais.some((e) => e.p === p && e.r === r)))), 'Bravo : les globules O− conviennent à tous. Ils sont rares : on les garde pour les urgences.', 'Quels globules ne portent aucun antigène ?'),
    defi<S>('receveur-universel', 'Le malade qui accepte tout', 'Trouve le malade qui peut recevoir les huit sortes de poches, et montre-le avec huit essais. Enregistre.', (s) => notes(s, 'transfusion').some((d) => LISTE_MALADES.some((r) => POCHES.every((p) => d.essais.some((e) => e.p === p && e.r === r && e.v === 'ok')))), 'Bravo : Khady, AB+, n’a aucun anticorps contre A, B ou D. On dit « receveur universel ».', 'Cherche le plasma sans anticorps.'),
  ],
  limites: ['Les globules, les antigènes et les anticorps ne sont pas à la même échelle : un globule porte environ un million d’antigènes A ou B, bien trop petits pour être vus.', 'On ne transfuse ici que des globules rouges, comme dans la plupart des hôpitaux. Pour le plasma, les règles sont inversées.', 'Un vrai hôpital fait en plus un contrôle au lit du malade et recherche d’autres anticorps. Il existe des dizaines d’autres systèmes de groupes.', 'Les vrais résultats de 1901 portaient sur plusieurs séries de personnes. Le groupe AB n’a été trouvé qu’en 1902 : il est ajouté ici pour raisonner sur les quatre groupes.'],
  pistes: ['Où peut-on donner son sang près de chez toi ? À partir de quel âge ?', 'Demande à tes parents si leur groupe est écrit sur leur carnet de santé.', 'Une personne O− peut-elle recevoir du sang O+ ? Justifie.'],
  exercices: [
    ['Vrai ou faux', 'a) AB peut recevoir des globules A. b) B peut recevoir des globules AB. c) O− peut donner à O+.', 'a) Vrai : AB n’a pas d’anticorps. b) Faux : le plasma de B contient des anti-A. c) Vrai : ses globules ne portent aucun antigène.'],
    ['Le sang d’un enfant', 'Le plasma d’un enfant n’agglutine ni les globules O+, ni les globules A−. Il agglutine les globules B+. Quel est son groupe ?', 'Son plasma contient des anti-B, mais pas d’anti-A : il est du groupe A.'],
    ['Lire une carte de test', 'Sang de Y : pas d’amas avec anti-A, pas d’amas avec anti-B, amas avec anti-D. Quel groupe ? Quelles poches peut-il recevoir ?', 'Groupe O+. Il peut recevoir seulement des globules O+ ou O−.'],
  ],
  analyse: (s) => {
    const nom = { landsteiner: 'mélanges', globule: 'globule géant', test: 'test', transfusion: 'transfusion' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (notes(s, 'landsteiner').some((d) => d.nomsVus && d.nomsJustes === NUMEROS.length)) c.push('Les mélanges montrent quatre comportements : il existe quatre groupes, A, B, AB et O.');
    if (notes(s, 'globule').some((d) => d.trouves.length === 4)) c.push('Le plasma contient l’anticorps de chaque antigène absent des globules.');
    const cartes = notes(s, 'test').filter((d) => d.cartesJustes.length).at(-1);
    if (cartes) c.push(`Groupes trouvés : ${cartes.cartesJustes.map((p) => `${p[0].toUpperCase()}${p.slice(1)} ${cartes.cartes[p].slice(0, -1)}${signe(cartes.cartes[p].slice(-1))}`).join(', ')}.`);
    const e = notes(s, 'transfusion').at(-1);
    if (e?.essais.some((x) => x.v === 'amas')) c.push('Une poche incompatible provoque des amas : les globules reçus sont agglutinés par les anticorps du malade.');
    if (e && LISTE_MALADES.every((r) => e.servis.includes(r))) c.push('On peut trouver une poche compatible pour chaque malade.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'deux-serums' ? sanguinDepart('landsteiner') : d === 'sans-accident' || d === 'receveur-universel' ? sanguinDepart('transfusion') : sanguinDepart((['landsteiner', 'globule', 'test', 'transfusion'].includes(mode as string) ? mode : 'landsteiner') as Poste)),
});
