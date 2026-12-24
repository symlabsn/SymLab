// SVT 4e, L1 : Les ressources naturelles et leur gestion durable. Contenu original SymLab.
import { choix, exemple, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(1, 'Les ressources naturelles et leur gestion durable', 'Prélever sans épuiser', {
  objectifs: ['Identifier et localiser des ressources naturelles.', 'Classer les ressources : renouvelables ou non, minières, énergétiques, biologiques.', 'Expliquer ce qu’est une gestion durable et proposer des actions.'],
  prerequis: ['L’environnement et les pollutions (5e, leçons 1 et 2).', 'Lire un tableau et un graphique.'],
  cours: [
    section('1. Qu’est-ce qu’une ressource naturelle ?', `Une **ressource naturelle** est une richesse que l’on trouve dans la nature et que l’être humain utilise pour vivre : se nourrir, construire, se déplacer, produire de l’énergie.

On distingue :
- les ressources **biologiques** : les forêts, les poissons, le bétail, les plantes cultivées ;
- l’**eau** et le **sol** ;
- les ressources **minières** : on extrait du sous-sol l’or, le fer, les phosphates, le zircon, le calcaire ;
- les ressources **énergétiques** : pétrole, gaz naturel, charbon, uranium, mais aussi soleil, vent, eau des barrages et bois.`),
    section('2. Les ressources du Sénégal', `Les ressources ne sont pas réparties au hasard. Elles dépendent du climat, du relief et des roches du sous-sol.

- **Phosphates** : région de Thiès (Taïba) et région de Matam.
- **Or** et **fer** : région de Kédougou, au sud-est (Sabodala, Falémé).
- **Zircon** et autres sables lourds : la côte au nord de Dakar.
- **Calcaire** pour le ciment : autour de Thiès et de Rufisque.
- **Pétrole** et **gaz naturel** : au large, sous le fond de l’océan (Sangomar, frontière avec la Mauritanie).
- **Poissons** : tout le long de la côte et dans les fleuves.
- **Soleil** : partout ; **vent** : surtout la côte nord.
- **Forêts** : surtout au sud, en Casamance.`),
    section('3. Renouvelable ou non ?', `Une ressource est **renouvelable** quand la nature la reconstitue assez vite à l’échelle d’une vie humaine : le vent, le soleil, l’eau, la forêt, les poissons.

Une ressource est **non renouvelable** quand il faut des millions d’années pour la former : pétrole, gaz, charbon, minerais. Son **stock** diminue à chaque prélèvement.

**Attention** : une ressource renouvelable peut quand même disparaître. Si l’on pêche plus de poissons qu’il n’en naît, ou si l’on coupe plus d’arbres qu’il n’en pousse, le stock baisse chaque année. On parle de **surexploitation**.`),
    section('4. La gestion durable', `La **gestion durable** consiste à utiliser une ressource pour nos besoins d’aujourd’hui, sans empêcher les générations futures de satisfaire les leurs. C’est l’idée du **développement durable**, qui tient compte à la fois de l’économie, des personnes et de l’environnement.

Quelques règles :
- prélever **moins que ce qui se reconstitue** : quotas, taille minimale des poissons, repos biologique ;
- **reboiser** après une coupe, limiter le bois de chauffe avec des foyers améliorés ou le gaz ;
- **économiser** l’eau et l’électricité, réparer, **recycler** les métaux ;
- **remplacer** peu à peu les énergies fossiles par le soleil, le vent et l’eau ;
- remettre en état le terrain après une mine.`),
  ],
  essentiel: [
    retenir('definition', 'Ressource naturelle', 'Richesse de la nature que l’être humain utilise pour satisfaire ses besoins.'),
    retenir('definition', 'Ressource renouvelable', 'Ressource que la nature reconstitue à l’échelle d’une vie humaine, à condition de ne pas en prélever trop.'),
    retenir('propriete', 'Règle de la gestion durable', 'On ne prélève pas plus vite que la ressource ne se reconstitue.'),
  ],
  visualisations: [
    tri('Renouvelable ou non ?', 'Range chaque ressource, puis lis l’explication.', [['oui', 'Renouvelable'], ['non', 'Non renouvelable']], [
      ['Le vent de la côte nord', 'oui', 'Le vent souffle toujours, même si on en capte une partie.'],
      ['L’or de Sabodala', 'non', 'Le gisement est un stock limité, formé il y a très longtemps.'],
      ['Le thiof', 'oui', 'Les poissons se reproduisent, mais seulement s’il reste assez d’adultes.'],
      ['Le pétrole de Sangomar', 'non', 'Il faut des millions d’années pour former du pétrole.'],
      ['Le bois de Casamance', 'oui', 'Les arbres repoussent en quelques dizaines d’années si on laisse la forêt se régénérer.'],
      ['Les phosphates de Taïba', 'non', 'Ces roches se sont formées au fond d’une mer ancienne.'],
      ['La lumière du Soleil', 'oui', 'Elle arrive chaque jour, quoi que l’on fasse.'],
      ['Le gaz naturel', 'non', 'Comme le pétrole, il se forme en des millions d’années.'],
    ]),
    ordre('Du poisson pêché au poisson protégé', 'Remets dans l’ordre les étapes d’une bonne gestion.', ['On compte les poissons d’une zone', 'On calcule combien de poissons naissent chaque année', 'On fixe un quota plus petit que ce nombre', 'On contrôle les pêches', 'On compte à nouveau et on corrige le quota']),
  ],
  exemples: [
    exemple('Suivre un stock de poissons', 'Un stock compte 10 000 poissons. Il en naît 2 000 par an et l’on en pêche 3 000 par an (nombres d’exemple). Que devient le stock en deux ans ?', ['Chaque année, le stock change de 2 000 − 3 000 = −1 000 poissons.', 'Après un an : 10 000 − 1 000 = 9 000 poissons.', 'Après deux ans : 9 000 − 1 000 = 8 000 poissons.'], 'Le stock baisse : la pêche est trop forte. Avec 2 000 poissons pêchés par an, il resterait stable.'),
    exemple('Durée d’un gisement', 'Une mine contient 60 tonnes d’or et l’on en extrait 5 tonnes par an (nombres d’exemple). Combien de temps peut-elle durer ?', ['On divise le stock par la quantité extraite chaque année.', '60 ÷ 5 = 12.'], 'La mine dure 12 ans. L’or ne se reforme pas : recycler les bijoux et les appareils usés prolonge la ressource.'),
  ],
  exercices: [
    choix(1, 'Laquelle de ces ressources est une ressource énergétique renouvelable ?', ['le charbon', 'le vent', 'le gaz naturel', 'l’or'], 1, 'Le **vent** fait tourner les éoliennes et ne s’épuise pas.'),
    choix(1, 'Dans quelle région du Sénégal se trouvent les principales mines d’or ?', ['Dakar', 'Saint-Louis', 'Kédougou', 'Fatick'], 2, 'L’or est exploité dans la région de **Kédougou**, au sud-est.'),
    nombre(2, 'Une réserve contient 90 millions de tonnes de phosphate. On en extrait 3 millions de tonnes par an (nombres d’exemple). En combien d’années est-elle vide ?', 30, 'ans', 'On divise la réserve par l’extraction annuelle : 90 ÷ 3 = 30.', 'La réserve dure **30 ans**.'),
    libre(2, 'Trouve l’intrus et justifie : pétrole, charbon, soleil, gaz naturel.', 'L’intrus est le **soleil** : c’est une énergie renouvelable.', 'Les trois autres sont des énergies fossiles, non renouvelables.'),
    libre(3, 'Une forêt gagne 500 arbres par an. Le village en coupe 700. Explique ce qui va se passer et propose deux solutions qui n’empêchent pas les familles de cuisiner.', 'Chaque année, la forêt perd 700 − 500 = 200 arbres : elle finira par disparaître.', 'Solutions : foyers améliorés ou gaz pour brûler moins de bois, plantation d’arbres à croissance rapide réservés au bois de chauffe.'),
  ],
  questions: [
    qr('Pourquoi interdit-on la pêche de certaines espèces pendant quelques mois ?', 'C’est le repos biologique : les poissons se reproduisent et le stock se reconstitue.'),
    qr('Pourquoi une ressource renouvelable peut-elle disparaître ?', 'Parce qu’on peut la prélever plus vite qu’elle ne se reconstitue : c’est la surexploitation.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Pêcher sans vider la mer',
    objectif: 'Trouver le plus grand prélèvement qui ne fait pas baisser un stock.',
    consignes: ['Ouvre l’atelier 3D de la leçon et place les ressources sur la carte du Sénégal.', 'Règle la pêche de thiofs et avance les années.', 'Note le stock chaque année, puis ajoute le repos biologique.', 'Compare avec le gisement, qui ne se reconstitue pas.'],
    questions: [qr('Quel prélèvement garde le stock stable ?', 'Celui qui est égal à ce que le stock gagne en un an.'), qr('Existe-t-il un tel réglage pour le gisement ?', 'Non : tout prélèvement fait baisser un stock non renouvelable.')],
  },
  fiche: {
    titre: 'TP : gérer un stock de poissons et un gisement',
    objectifs: ['Mesurer l’effet d’un prélèvement sur un stock.', 'Comparer une ressource renouvelable et une ressource non renouvelable.'],
    prerequis: ['Ressource renouvelable et non renouvelable (cours, partie 3).'],
    problematique: 'Combien peut-on prélever chaque année sans épuiser une ressource ?',
    hypotheses: ['Si l’on prélève moins que ce qui naît, le stock se maintient.', 'Un gisement s’épuise toujours, plus ou moins vite.'],
    materiel: { virtuel: ['Atelier 3D « Prélever sans épuiser » : carte du Sénégal, zone de pêche, mine, village à alimenter en énergie.'], reel: ['Une boîte et 100 graines pour jouer le stock', 'Une feuille quadrillée pour la courbe'] },
    securite: ['Avec de vraies graines : ne pas les porter à la bouche et les ramasser à la fin.'],
    protocole: ['Mettre 50 graines dans la boîte : c’est le stock de poissons.', 'À chaque tour, ajouter une graine pour cinq graines présentes : ce sont les naissances.', 'Retirer ensuite les graines pêchées : 5 par tour, puis 15 par tour dans un second essai.', 'Noter le stock pendant cinq tours et tracer les deux courbes.', 'Recommencer sans ajouter de graines : c’est le gisement.'],
    tableau: tableau('Stock à la fin de chaque tour', ['Essai', 'Tour 1', 'Tour 2', 'Tour 3', 'Tour 4', 'Tour 5'], ['Pêche faible (5)', 'Pêche forte (15)', 'Gisement (5)'], ['Pêche faible : le stock augmente un peu (55, 61…).', 'Pêche forte : le stock baisse de plus en plus vite (45, 39…).', 'Gisement : 45, 40, 35, 30, 25.']),
    observations: ['Décris la forme de chaque courbe.', 'Note le tour où le stock commence à baisser vite.'],
    questions: [qr('Pourquoi la pêche forte vide-t-elle le stock de plus en plus vite ?', 'Il reste moins d’adultes, donc il naît moins de poissons à chaque tour.'), qr('Que peut-on faire pour une ressource non renouvelable ?', 'L’économiser, la recycler et la remplacer : on ralentit l’épuisement, on ne l’évite pas.')],
    conclusion: 'Une ressource renouvelable se maintient si l’on prélève moins que ce qui se reconstitue. Une ressource non renouvelable baisse à chaque prélèvement : il faut l’économiser et la recycler.',
    criteres: ['Le tableau est complet.', 'Les courbes ont un titre et des axes nommés.', 'La conclusion compare les deux types de ressources.'],
  },
  quiz: [
    quiz('Une ressource non renouvelable :', ['ne sert à rien', 'se reforme en quelques mois', 'met des millions d’années à se former'], 2, 'À l’échelle humaine, son stock ne se reconstitue pas.'),
    quiz('Le développement durable cherche à :', ['arrêter toute activité', 'répondre à nos besoins sans pénaliser les générations futures', 'extraire le plus vite possible'], 1, 'Il concilie économie, personnes et environnement.'),
    quiz('Un repos biologique sert à :', ['laisser les poissons se reproduire', 'réparer les pirogues', 'faire monter les prix'], 0, 'Pendant ce temps, les adultes se reproduisent et les jeunes grandissent.'),
  ],
});
