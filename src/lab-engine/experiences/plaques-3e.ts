/**
 * SVT 3e, leçon L12 « La tectonique des plaques ». Atelier : superposer séismes et volcans, remonter le temps jusqu'à la
 * Pangée, faire vivre trois limites de plaques, chauffer une cuve, plisser et casser des couches. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { plaquesDepart, type Plaques, type Poste } from '../models/plaques/modele';
import { moteurPlaques, type MesurePlaques } from '../models/plaques/moteur';

type S = { montage: Plaques; mesures: { n: number; donnees: MesurePlaques }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);

export const plaques3e = atelier3e({
  id: 'plaques-3e',
  moteur: moteurPlaques,
  dossier: 'plaques',
  chapitre: 'svt-3e:L12',
  titre: 'La Terre en mouvement',
  duree: 60,
  problematique: 'Le Brésil et l’Afrique semblent s’emboîter comme deux pièces d’un puzzle. Les continents ont-ils bougé ? Et qu’est-ce qui peut déplacer un continent ?',
  objectifs: ['Superposer séismes et volcans pour trouver les limites des plaques.', 'Donner les preuves de la dérive des continents.', 'Décrire l’écartement, la subduction et la collision.', 'Expliquer le rôle de la convection, puis la formation des plis et des failles.'],
  competences: ['Superposer des informations', 'Calculer une vitesse moyenne', 'Comparer un modèle et la réalité'],
  prerequis: ['Les volcans et les séismes (4e, leçons 11 et 13).', 'Croûte, manteau, lithosphère, asthénosphère (4e, leçon 13).'],
  materiel: [
    ['globe-actif', 'Un globe en relief. Touche-le pour lire le nom d’une plaque.'],
    ['calques-globe', 'Des calques à poser sur le globe : séismes, volcans, limites.'],
    ['curseur-temps', 'Remonte le temps de 0 à 200 millions d’années.'],
    ['indices-wegener', 'Les fossiles et les roches qui ont guidé Wegener.'],
    ['bloc-plaques', 'Une tranche de la Terre, de la surface à 700 km de profondeur.'],
    ['tableau-plaques', 'L’écran donne le temps, la distance et l’état de la zone.'],
    ['cuve-convection', 'Une cuve de liquide, avec un chauffage que tu déplaces.'],
    ['plaquettes-liege', 'Deux plaquettes de liège : elles jouent le rôle des plaques.'],
    ['boite-couches', 'Une boîte transparente avec un bord mobile et trois couches de couleur.'],
  ],
  securite: ['Cuve réelle : plaque chauffante tenue par un adulte, liquide chaud loin du bord de la table.', 'Lunettes de protection pendant le chauffage.', 'Ne jamais chauffer d’huile sur une flamme nue.'],
  hypothese: ['Qu’est-ce qui fait bouger les plaques, selon toi ?', ['les vagues et les courants marins', 'la chaleur de l’intérieur de la Terre', 'la rotation de la Terre']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('globe-actif', 'calques-globe', 'curseur-temps', 'indices-wegener', 'bloc-plaques', 'tableau-plaques', 'cuve-convection', 'plaquettes-liege', 'boite-couches')],
    ['calques', 'Superpose les calques', 'Pose les séismes, puis les volcans, puis les limites des plaques. Enregistre les trois calques ensemble.', 'Fais tourner le globe : regarde le tour du Pacifique, puis l’Afrique.', (s) => notes(s, 'globe').some((d) => ['seismes', 'volcans', 'plaques'].every((c) => d.calques.includes(c)))],
    ['derive', 'Remonte le temps', 'Enregistre la distance Natal–Douala aujourd’hui, puis il y a 130 millions d’années.', 'Choisis le trajet « Natal – Douala » et déplace le curseur du temps.', (s) => notes(s, 'globe').some((d) => d.trajet === 'bresil' && d.age < 1 && d.ecart > 4500) && notes(s, 'globe').some((d) => d.trajet === 'bresil' && d.age >= 125 && d.ecart < 900)],
    ['indices', 'Les preuves de Wegener', 'Enregistre les deux fossiles et les vieilles montagnes. Où sont-ils il y a 200 millions d’années ?', 'Touche un indice, puis remonte le temps sans l’enlever.', (s) => ['mesosaurus', 'glossopteris', 'montagnes'].every((i) => notes(s, 'globe').some((d) => d.indice === i))],
    ['limites', 'Trois limites de plaques', 'Enregistre un océan ouvert par écartement, des volcans de subduction et une chaîne de montagnes.', 'Choisis la limite, lance le temps, puis arrête-le quand le relief est bien visible.', (s) => notes(s, 'limite').some((d) => d.etat === 'ocean') && notes(s, 'limite').some((d) => d.etat === 'volcans') && notes(s, 'limite').some((d) => d.etat === 'montagne')],
    ['moteur', 'Chauffe la cuve', 'Enregistre l’écart des plaquettes après au moins 20 s, avec le chauffage au centre, puis aux bords.', 'Garde la même puissance pour les deux essais.', (s) => { const l = notes(s, 'convection').filter((d) => d.secondes >= 20 && d.puissance > 0); return l.some((a) => a.chauffe === 'centre' && l.some((b) => b.chauffe === 'bords' && b.puissance === a.puissance)); }],
    ['plis', 'Plie, casse, étire', 'Enregistre des plis, des failles inverses et des failles normales.', 'Pousse ou tire la pâte, puis le sable.', (s) => { const l = notes(s, 'maquette').map((d) => d.structure); return l.some((x) => x.startsWith('plis')) && l.includes('failles-inverses') && l.includes('failles-normales'); }],
  ],
  questions: [
    qChoix('q1', 'Où se trouvent la plupart des séismes et des volcans ?', ['au bord des plaques', 'au centre des continents', 'au bord de toutes les mers'], 0, 'Les calques se superposent : les zones actives sont les limites des plaques. Dakar est au bord de la mer, mais loin d’une limite.'),
    qNombre('q2', 'Deux continents se sont écartés de 4 500 km en 150 millions d’années. Quelle est leur vitesse moyenne, en centimètres par an ?', 3, 'cm/an', '4 500 km = 450 000 000 cm ; 450 000 000 ÷ 150 000 000 = 3.', 0.05),
    qChoix('q3', 'Dans une subduction, quelle plaque plonge ?', ['la plaque océanique, plus lourde', 'la plaque continentale, plus épaisse', 'la plus petite des deux'], 0, 'La lithosphère océanique est froide et dense : elle s’enfonce sous l’autre.'),
    qChoix('q4', 'Pourquoi le mésosaurus est-il une preuve de la dérive des continents ?', ['il vivait des deux côtés d’un océan qu’il ne pouvait pas traverser', 'il était très grand', 'il vivait en haute mer'], 0, 'Le Brésil et l’Afrique étaient réunis quand il vivait.'),
    qChoix('q5', 'On étire des couches cassantes. Que voit-on ?', ['des failles normales et un fossé', 'des plis serrés', 'des failles inverses et une montagne'], 0, 'L’étirement fait descendre un bloc entre deux failles, comme dans le rift est-africain.'),
  ],
  conclusion: 'La surface de la Terre est découpée en une douzaine de plaques rigides, les plaques lithosphériques, posées sur l’asthénosphère. Elles bougent de quelques centimètres par an. Les séismes et les volcans se concentrent à leurs limites. Quand deux plaques s’écartent, un rift puis un océan s’ouvrent, et la dorsale fabrique de la croûte neuve. Quand elles se rapprochent, la plaque océanique plonge (subduction) ou deux continents se heurtent (collision) et une chaîne de montagnes se forme, avec des plis et des failles. La chaleur interne entretient de lents mouvements du manteau, la convection, liés au déplacement des plaques. Wegener avait déjà rassemblé des preuves de ce mouvement : forme des côtes, fossiles et roches semblables.',
  defis: [
    defi<S>('atlantique', 'L’âge de l’Atlantique Sud', 'Trouve depuis quand Natal et Douala se sont séparées : enregistre le plus récent moment où leur distance est encore inférieure à 1 000 km.', (s) => notes(s, 'globe').some((d) => d.trajet === 'bresil' && d.ecart < 1000 && d.age >= 112 && d.age <= 126), 'Bravo : l’océan s’ouvre il y a environ 120 à 130 millions d’années, au temps des dinosaures.', 'Pars de 200 millions d’années et avance doucement vers aujourd’hui.'),
    defi<S>('himalaya', 'Plus haut que 4 000 m', 'Fais monter une chaîne à plus de 4 000 m en 10 millions d’années au plus, et enregistre.', (s) => notes(s, 'limite').some((d) => d.limite === 'collision' && d.altitude > 4000 && d.temps <= 10), 'Bravo : il faut un rapprochement rapide. L’Inde avance encore de 4 à 5 cm par an vers l’Asie.', 'Change la vitesse de rapprochement, puis regarde l’altitude sur l’écran.'),
    defi<S>('contact', 'Contact !', 'Règle la cuve pour que les plaquettes se touchent (10 mm) en 45 s au plus, et enregistre.', (s) => notes(s, 'convection').some((d) => d.chauffe === 'bords' && d.plaquettes <= 10 && d.secondes <= 45), 'Bravo : là où le liquide redescend, les plaquettes se rencontrent. C’est l’image d’une zone de rapprochement.', 'Où faut-il chauffer pour que le liquide redescende entre les plaquettes ?'),
  ],
  limites: ['Les positions passées des continents sont simplifiées : sept blocs rigides, sans les petites plaques.', 'Les points des séismes sont tirés au hasard le long des limites réelles : ils montrent la répartition, pas une liste d’événements.', 'Dans la tranche de Terre, le relief est exagéré et le temps très accéléré.', 'La cuve est une image : le manteau est solide, et le poids de la plaque qui plonge joue aussi un grand rôle.', 'Dans la nature, plis et failles se forment souvent ensemble, en profondeur et très lentement.'],
  pistes: ['Découpe l’Amérique du Sud et l’Afrique sur une carte décalquée : jusqu’où s’emboîtent-elles ?', 'Fais une pile de trois pâtes à modeler et pousse-la entre deux livres.', 'Cherche pourquoi il existe des volcans au Cap-Vert, loin d’une limite de plaques.'],
  exercices: [
    ['Sénégal et séismes', 'Pourquoi le Sénégal connaît-il peu de séismes, alors qu’il est au bord de l’océan Atlantique ?', 'La côte n’est pas une limite de plaque. La limite la plus proche est la dorsale, au milieu de l’Atlantique.'],
    ['Âge du plancher', 'Une dorsale écarte deux plaques de 4 cm par an, soit 2 cm par an de chaque côté. Quel est l’âge du basalte situé à 200 km de l’axe ?', '2 cm par an = 20 km par million d’années ; 200 ÷ 20 = 10 millions d’années.'],
    ['Ouvrir et fermer', 'La Terre ne grossit pas. Que devient la croûte fabriquée par les dorsales ?', 'Une surface équivalente disparaît dans les zones de subduction.'],
  ],
  analyse: (s) => {
    const nom = { globe: 'globe', limite: 'limite', convection: 'cuve', maquette: 'boîte' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [a, ...b] = d.texte.split(' : '); return [n, nom[d.poste], a, b.join(' : ')]; });
    const c: string[] = [];
    if (notes(s, 'globe').some((d) => ['seismes', 'volcans', 'plaques'].every((k) => d.calques.includes(k)))) c.push('Séismes et volcans soulignent les limites des plaques.');
    const l = notes(s, 'globe').filter((d) => d.trajet === 'bresil');
    if (l.some((d) => d.age >= 120) && l.some((d) => d.age < 1)) c.push('Le Brésil et l’Afrique étaient voisins : l’océan s’est ouvert entre eux, à 3 ou 4 cm par an en moyenne.');
    if (notes(s, 'limite').some((d) => d.etat === 'volcans')) c.push('Dans une subduction, les foyers s’enfoncent avec la plaque et des volcans apparaissent.');
    if (notes(s, 'convection').some((d) => d.chauffe === 'bords' && d.secondes >= 20)) c.push('Là où le liquide chaud monte, les plaquettes s’écartent ; là où il redescend, elles se rapprochent.');
    return tableau(['n°', 'Poste', 'Essai', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'atlantique' ? plaquesDepart('globe', { age: 200, trajet: 'bresil' }) : d === 'himalaya' ? plaquesDepart('limite', { limite: 'collision', vitesse: 2 }) : d === 'contact' ? plaquesDepart('convection', { puissance: 4 }) : plaquesDepart((['globe', 'limite', 'convection', 'maquette'].includes(mode as string) ? mode : 'globe') as Poste)),
});
