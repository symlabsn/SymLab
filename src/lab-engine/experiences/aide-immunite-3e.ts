/**
 * SVT 3e, leçon L10 « Aide à l'immunité ». Atelier : calendrier de vaccination, sérum contre vaccin après une blessure,
 * antibiogramme, traitement antibiotique jour par jour. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { LISTE_SOINS, LISTE_SOUCHES, SOUCHES, aideDepart, type Aide, type Poste } from '../models/aide/modele';
import { moteurAide, type MesureAide } from '../models/aide/moteur';

type S = { montage: Aide; mesures: { n: number; donnees: MesureAide }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);

export const aideImmunite3e = atelier3e({
  id: 'aide-immunite-3e',
  moteur: moteurAide,
  dossier: 'aide',
  chapitre: 'svt-3e:L10',
  titre: 'Vaccin, sérum ou antibiotique ?',
  duree: 65,
  problematique: 'L’organisme sait se défendre, mais parfois trop lentement. Comment l’aider, avant une maladie ou pendant, et avec quel moyen ?',
  objectifs: ['Expliquer le principe de la vaccination et l’intérêt des rappels.', 'Comparer l’action d’un sérum et celle d’un vaccin.', 'Lire un antibiogramme et choisir l’antibiotique le plus efficace.', 'Justifier qu’un traitement antibiotique se prend jusqu’au bout.'],
  competences: ['Lire et comparer des courbes', 'Mesurer un diamètre', 'Raisonner avec un témoin'],
  prerequis: ['Antigène, anticorps, réponse primaire et secondaire, mémoire (L7).'],
  materiel: [
    ['carnet-vaccins', 'Un carnet de vaccination, avec trois doses à placer.'],
    ['glaciere-vaccins', 'Une glacière, des flacons de vaccin et une seringue.'],
    ['ecran-anticorps', 'Un écran qui trace le taux d’anticorps.'],
    ['cheval-serum', 'Un cheval donneur de sérum.'],
    ['flacon-serum', 'Un flacon de sérum contre le tétanos.'],
    ['boite-antibiogramme', 'Une boîte de culture et ses six disques de papier.'],
    ['regle-zones', 'Une règle à deux curseurs, graduée en millimètres.'],
    ['pilulier-semaine', 'Un pilulier à sept cases.'],
    ['thermometre-malade', 'Un thermomètre médical.'],
  ],
  securite: ['On ne cultive jamais de microbes inconnus en classe : ici, la boîte est virtuelle.', 'Un vaccin, un sérum ou un antibiotique se prend sur l’avis d’un soignant, jamais seul.', 'Une plaie profonde ou souillée de terre se montre vite dans un poste de santé, même si elle est petite.'],
  hypothese: ['Un enfant se blesse avec un clou rouillé et n’a jamais été vacciné. Que faut-il lui donner tout de suite ?', ['un vaccin seulement', 'un sérum, qui apporte des anticorps tout prêts', 'un antibiotique contre la toxine']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('carnet-vaccins', 'glaciere-vaccins', 'ecran-anticorps', 'cheval-serum', 'flacon-serum', 'boite-antibiogramme', 'regle-zones', 'pilulier-semaine', 'thermometre-malade')],
    ['temoin', 'Observe un enfant non vacciné', 'Sans aucune dose, laisse arriver le microbe et enregistre. Combien de jours l’enfant est-il malade ?', 'C’est le témoin de toute l’expérience.', (s) => notes(s, 'vaccin').some((d) => d.contacts.some((c) => c.doses === 0))],
    ['rappels', 'Construis un calendrier de vaccins', 'Nouveau suivi : fais trois doses, puis laisse arriver le microbe après le mois 30. Enregistre.', 'Une dose, puis un mois après, puis au moins cinq mois plus tard.', (s) => notes(s, 'vaccin').some((d) => d.contacts.some((c) => c.doses === 3 && c.mois >= 30))],
    ['serum', 'Compare sérum et vaccin', 'Prépare le sérum, puis suis Malick soixante jours avec chacun des quatre soins. Enregistre.', 'Regarde deux moments : les jours 3 à 10, puis les jours 48 à 55.', (s) => notes(s, 'serum').some((d) => LISTE_SOINS.every((x) => d.soins.includes(x)))],
    ['antibiogramme', 'Réalise un antibiogramme', 'Pose les six disques, laisse 24 h à l’étuve et mesure toutes les zones d’un patient. Enregistre.', 'Le disque témoin compte aussi : il ne contient aucun antibiotique.', (s) => notes(s, 'antibiogramme').some((d) => LISTE_SOUCHES.some((x) => d.mesures[x] >= 6))],
    ['choisir', 'Choisis pour chaque patient', 'Trouve l’antibiotique le plus efficace pour Awa, Omar et Bineta. Enregistre.', 'La plus grande zone claire montre l’antibiotique le plus efficace.', (s) => notes(s, 'antibiogramme').some((d) => d.justes.length === 3)],
    ['traitement', 'Suis deux malades', 'Avec la bactérie, suis 14 jours un malade qui prend ses 7 jours, puis un autre qui arrête après 3 jours. Enregistre.', 'Regarde la fièvre, mais aussi les bactéries qui restent.', (s) => notes(s, 'traitement').some((d) => d.cures.some((c) => c.germe === 'bacterie' && c.gueri) && d.cures.some((c) => c.germe === 'bacterie' && !c.gueri && c.prises > 0 && c.prises <= 4))],
  ],
  questions: [
    qChoix('q1', 'Que contient un vaccin ?', ['des anticorps tout prêts', 'un antigène rendu inoffensif', 'un antibiotique'], 1, 'L’organisme fabrique lui-même ses anticorps et garde une mémoire.'),
    qChoix('q2', 'Pourquoi fait-on des rappels ?', ['pour remplacer un vaccin raté', 'pour renforcer la mémoire et garder assez d’anticorps', 'parce que le microbe change chaque mois'], 1, 'Après chaque rappel, le taux monte plus haut et baisse plus lentement.'),
    qChoix('q3', 'Le sérum protège :', ['tout de suite, mais peu de temps', 'lentement, mais toute la vie', 'tout de suite et toute la vie'], 0, 'Les anticorps reçus disparaissent en quelques semaines.'),
    qNombre('q4', 'Autour d’un disque, la zone claire mesure 24 mm de diamètre. Le disque de papier mesure 6 mm. Quelle est la largeur de l’anneau clair, d’un seul côté ?', 9, 'mm', '24 − 6 = 18 mm pour les deux côtés, donc 18 ÷ 2 = 9 mm.', 0.1),
    qChoix('q5', 'Un antibiotique guérit-il un rhume ?', ['oui, si on le prend assez tôt', 'non : le rhume est dû à un virus', 'oui, mais il faut doubler la dose'], 1, 'Un antibiotique agit sur les bactéries, jamais sur les virus.'),
  ],
  conclusion: 'On peut aider l’organisme de trois façons. Le vaccin contient un antigène rendu inoffensif : l’organisme fabrique ses propres anticorps et garde une mémoire. La protection est lente à venir, mais durable, surtout après des rappels : c’est un moyen de prévenir. Le sérum apporte des anticorps tout prêts : la protection est immédiate, mais elle disparaît en quelques semaines : c’est un moyen de soigner en urgence. Quand on associe les deux, on parle de sérovaccination. L’antibiotique détruit des bactéries ou bloque leur multiplication. L’antibiogramme permet de choisir le plus efficace. Il n’agit pas sur les virus, et il se prend pendant toute la durée prescrite, sinon des bactéries peu sensibles survivent et se multiplient.',
  defis: [
    defi<S>('cinq-ans', 'Protégé pendant cinq ans', 'Place les trois doses pour que l’enfant ne soit pas malade du tout si le microbe arrive après le mois 55. Enregistre.', (s) => notes(s, 'vaccin').some((d) => d.contacts.some((c) => c.mois >= 55 && c.jours === 0)), 'Bravo : une troisième dose assez éloignée laisse une protection durable.', 'La troisième dose est-elle assez loin de la deuxième ?'),
    defi<S>('sans-erreur', 'Trois patients, aucune erreur', 'Mesure les trois boîtes et choisis le bon antibiotique du premier coup pour chaque patient. Enregistre.', (s) => notes(s, 'antibiogramme').some((d) => d.justes.length === 3 && d.rates === 0), 'Bravo : à chaque bactérie son antibiotique. C’est pourquoi on ne partage pas ses médicaments.', 'Mesure les cinq zones avant de choisir.'),
    defi<S>('rhume', 'L’antibiotique et le rhume', 'Montre, avec deux suivis complets, qu’un antibiotique ne change rien à un rhume. Enregistre.', (s) => notes(s, 'traitement').some((d) => d.cures.some((c) => c.germe === 'virus' && c.prises === 0) && d.cures.some((c) => c.germe === 'virus' && c.prises === 7)), 'Bravo : même durée, avec ou sans antibiotique. Il n’agit pas sur les virus.', 'Il faut un essai avec 7 prises et un témoin sans aucune prise.'),
  ],
  limites: ['Les taux d’anticorps, le seuil de protection et les durées sont simplifiés et exprimés en unités arbitraires. Le vrai calendrier est écrit dans le carnet de santé.', 'Les antibiotiques portent des lettres, et non de vrais noms : seul un soignant peut en choisir un.', 'Un vrai laboratoire ne compare pas seulement les diamètres : chaque antibiotique a ses propres limites, et le médecin tient compte de l’organe malade et des allergies.', 'Dans le modèle, il faut les sept jours exacts pour guérir. En réalité, la durée dépend de la maladie et du médicament : on suit l’ordonnance.', 'Aujourd’hui, on utilise de plus en plus des anticorps humains à la place du sérum de cheval, mieux supportés.'],
  pistes: ['Regarde ton carnet de santé : quels vaccins as-tu reçus ? Quel est le prochain rappel ?', 'Pourquoi la variole a-t-elle disparu, mais pas la grippe ?', 'Interroge un infirmier : comment garde-t-on les vaccins au froid dans un village sans électricité ?'],
  exercices: [
    ['Vaccin ou sérum ?', 'Classe : immunité active, immunité passive, effet immédiat, effet durable, prévenir, soigner.', 'Vaccin : immunité active, effet durable, prévenir. Sérum : immunité passive, effet immédiat, soigner.'],
    ['Deux courbes', 'Après un contact avec le microbe, Penda met 14 jours à fabriquer beaucoup d’anticorps, et Ousmane 3 jours. Qui était vacciné ?', 'Ousmane : sa réponse rapide est une réponse secondaire. Le vaccin avait laissé des cellules mémoire.'],
    ['Lire un antibiogramme', 'Zones mesurées : P 6 mm, Q 22 mm, R 13 mm, S 27 mm. Quel antibiotique choisir ? Lequel n’a aucun effet ?', 'S : sa zone claire est la plus grande. P n’a aucun effet : 6 mm, c’est le diamètre du disque de papier.'],
  ],
  analyse: (s) => {
    const nom = { vaccin: 'vaccin', serum: 'sérum ou vaccin', antibiogramme: 'antibiogramme', traitement: 'traitement' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    const v = notes(s, 'vaccin').flatMap((d) => d.contacts);
    const [sans, avec] = [v.find((x) => x.doses === 0), v.filter((x) => x.doses === 3).at(-1)];
    if (sans && avec) c.push(`Sans vaccin : ${sans.jours} jours de maladie. Avec trois doses : ${avec.jours} jour${avec.jours > 1 ? 's' : ''}.`);
    const soins = notes(s, 'serum').at(-1)?.soins ?? [];
    if (LISTE_SOINS.every((x) => soins.includes(x))) c.push('Le sérum protège tout de suite, le vaccin plus tard. Seule l’association des deux protège aux deux blessures.');
    const a = notes(s, 'antibiogramme').at(-1);
    if (a?.justes.length) c.push(`Antibiotique le plus efficace : ${a.justes.map((x) => `${a.choix[x]} pour ${SOUCHES[x as keyof typeof SOUCHES].nom}`).join(', ')}.`);
    const t = notes(s, 'traitement').at(-1)?.cures ?? [];
    if (t.some((x) => x.germe === 'bacterie' && x.gueri) && t.some((x) => x.germe === 'bacterie' && !x.gueri)) c.push('Un traitement arrêté trop tôt laisse des bactéries vivantes : la maladie peut revenir.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'cinq-ans' ? aideDepart('vaccin') : d === 'sans-erreur' ? aideDepart('antibiogramme') : d === 'rhume' ? aideDepart('traitement', { germe: 'virus' }) : aideDepart((['vaccin', 'serum', 'antibiogramme', 'traitement'].includes(mode as string) ? mode : 'vaccin') as Poste)),
});
