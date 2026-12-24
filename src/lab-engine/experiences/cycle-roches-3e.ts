/**
 * SVT 3e, leçon L14 « Le cycle des roches ». Atelier : suivre une matière dans la croûte, refaire le cycle avec des crayons
 * de cire, puis construire le schéma du cycle. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { FLECHES, cycleDepart, type Cycle, type Poste } from '../models/cycle/modele';
import { moteurCycle, type MesureCycle } from '../models/cycle/moteur';

type S = { montage: Cycle; mesures: { n: number; donnees: MesureCycle }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const a = (s: S, ...m: string[]) => m.every((x) => notes(s, 'voyage').some((d) => d.matiere === x));

export const cycleRoches3e = atelier3e({
  id: 'cycle-roches-3e',
  moteur: moteurCycle,
  dossier: 'cycle',
  chapitre: 'svt-3e:L14',
  titre: 'Le voyage d’une roche',
  duree: 55,
  problematique: 'Un grain de sable de la plage de Yoff vient d’une montagne disparue, qui venait elle-même d’un magma. Que deviendra ce grain ?',
  objectifs: ['Relier les trois familles de roches à leur mode de formation.', 'Nommer les transformations qui font passer d’une famille à l’autre.', 'Construire le schéma du cycle des roches.', 'Montrer qu’il existe plusieurs chemins.'],
  competences: ['Suivre une transformation étape par étape', 'Utiliser un modèle concret et dire ses limites', 'Construire un schéma fléché'],
  prerequis: ['Roches sédimentaires (5e), magmatiques (4e et leçon 12) et métamorphiques (leçon 13).'],
  materiel: [
    ['temoin-roche', 'La matière que tu suis pendant tout le voyage.'],
    ['paysage-cycle', 'Une tranche de croûte : volcan, montagne, rivière, mer et profondeurs.'],
    ['horloge-millions', 'Elle compte les millions d’années du voyage.'],
    ['crayons-cire', 'Des crayons de couleur en cire : ils jouent le rôle des roches.'],
    ['rape-cire', 'Elle réduit la cire en copeaux, comme l’érosion.'],
    ['presse-vis', 'Elle tasse et écrase la cire.'],
    ['bain-marie-cire', 'Il chauffe doucement la cire, de 25 à 80 °C.'],
    ['table-cycle', 'Cinq boîtes : magma, sédiments et trois familles de roches.'],
    ['cartes-cycle', 'Cinq transformations à poser sur les flèches.'],
  ],
  securite: ['Cire : chauffer au bain-marie, jamais sur une flamme.', 'La cire fondue brûle la peau : garder les mains loin du bol.', 'Râper vers la table, doigts en retrait.'],
  hypothese: ['Que devient une roche après des millions d’années ?', ['rien, une roche ne change jamais', 'elle peut devenir n’importe quelle autre roche', 'elle s’use puis disparaît']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('temoin-roche', 'paysage-cycle', 'horloge-millions', 'crayons-cire', 'rape-cire', 'presse-vis', 'bain-marie-cire', 'table-cycle', 'cartes-cycle')],
    ['magma', 'Deux façons de refroidir', 'Fais refroidir le magma en profondeur, enregistre. Repars du magma, fais-le jaillir, enregistre.', 'Le bouton « Repartir du magma » remet le voyage à zéro.', (s) => a(s, 'granite', 'basalte')],
    ['sediment', 'De la montagne à la mer', 'Transforme une roche en sédiments, enregistre, puis les sédiments en roche, enregistre.', 'La pluie n’atteint que les roches de la surface.', (s) => notes(s, 'voyage').some((d) => d.famille === 'sediment') && notes(s, 'voyage').some((d) => d.famille === 'sedimentaire')],
    ['metamorphose', 'Écrasée et chauffée', 'Entraîne une roche en profondeur pour la transformer sans la fondre. Enregistre.', 'Choisis « Pression et chaleur ».', (s) => notes(s, 'voyage').some((d) => d.famille === 'metamorphique')],
    ['tour', 'Le tour complet', 'Passe par les trois familles de roches, puis reviens au magma. Enregistre.', 'La frise du bas montre les familles déjà traversées.', (s) => notes(s, 'voyage').some((d) => d.tour)],
    ['cire', 'Le cycle dans tes mains', 'Avec la cire, fabrique une roche sédimentaire, une métamorphique et une magmatique. Enregistre chacune.', 'Râpe et presse à froid ; presse à 45 °C ; fonds à 70 °C, puis refroidis.', (s) => ['presse', 'feuillets', 'refroidie'].every((f) => notes(s, 'cire').some((d) => d.forme === f))],
    ['schema', 'Construis le schéma', 'Pose une carte sur chaque flèche, vérifie, puis enregistre au moins six flèches justes.', 'Touche une flèche, puis choisis sa carte. Une carte peut servir plusieurs fois.', (s) => notes(s, 'schema').some((d) => d.posees === FLECHES.length && d.essais > 0 && d.justes >= 6)],
  ],
  questions: [
    qChoix('q1', 'Pour passer d’une roche à des sédiments, il faut :', ['une fusion', 'une érosion', 'une forte pression'], 1, 'La pluie, le vent et les racines usent la roche ; la rivière emporte les débris.'),
    qChoix('q2', 'Une roche magmatique peut-elle devenir métamorphique sans passer par les sédiments ?', ['oui, si elle est écrasée et chauffée', 'non, jamais', 'oui, si elle fond'], 0, 'Un granite écrasé et chauffé donne un gneiss. Le cycle a des raccourcis.'),
    qNombre('q3', 'Un granite est soulevé en 30 millions d’années, érodé en 10, puis ses sables deviennent un grès en 20. Combien de millions d’années en tout ?', 60, 'millions d’années', '30 + 10 + 20 = 60.', 0.01),
    qChoix('q4', 'Dans l’expérience de la cire, que représente la cire fondue ?', ['les sédiments', 'une roche métamorphique', 'le magma'], 2, 'Elle est liquide : quand elle durcit, elle donne une « roche magmatique ».'),
    qChoix('q5', 'D’où vient l’énergie qui fait fondre les roches et bouger les plaques ?', ['de la chaleur interne de la Terre', 'du Soleil', 'du vent'], 0, 'Le Soleil fait tourner l’eau : pluie, rivières, érosion. La chaleur interne fait le reste.'),
  ],
  conclusion: 'Les trois familles de roches se transforment les unes dans les autres : c’est le cycle des roches. Le magma refroidit et donne une roche magmatique. À la surface, toute roche s’use : l’érosion, le transport et le dépôt donnent des sédiments, que le tassement et la cimentation changent en roche sédimentaire. Enfouie dans une montagne, une roche est écrasée et chauffée : elle devient métamorphique. Si elle est trop chauffée, elle fond et redonne du magma. Il n’y a pas un seul chemin : une roche peut sauter une étape ou refaire plusieurs fois la même. Ces transformations durent des millions d’années, et aucune matière ne se perd.',
  defis: [
    defi<S>('raccourci', 'Le raccourci', 'Pars du magma et obtiens une roche métamorphique sans jamais passer par des sédiments. Enregistre.', (s) => notes(s, 'voyage').some((d) => d.famille === 'metamorphique' && d.processus[0] !== undefined && !d.familles.includes('sediment')), 'Bravo : une roche magmatique écrasée et chauffée devient directement métamorphique.', 'Quelle roche obtiens-tu juste après le magma ? Peut-elle être écrasée ?'),
    defi<S>('retour', 'Sable, roche, sable', 'Enregistre des sédiments qui ont déjà été une roche sédimentaire, sans pression ni chaleur entre les deux.', (s) => notes(s, 'voyage').some((d) => { const p = d.processus; const i = p.lastIndexOf('enfouir'); return d.famille === 'sediment' && i >= 0 && p.slice(i).join() === 'enfouir,soulever,eroder'; }), 'Bravo : beaucoup de grains de sable ont déjà fait plusieurs voyages comme celui-ci.', 'Une roche sédimentaire peut aussi remonter à la surface et s’user.'),
    defi<S>('sans-faute', 'Huit sur huit', 'Vide le schéma, pose les huit cartes, puis vérifie une seule fois : tout doit être juste. Enregistre.', (s) => notes(s, 'schema').some((d) => d.essais === 1 && d.justes === FLECHES.length), 'Bravo : tu sais faire le schéma du cycle des roches.', 'Demande-toi à chaque flèche : faut-il chauffer, écraser, user ou coller ?'),
  ],
  limites: ['Les durées sont des ordres de grandeur : 1 à 30 millions d’années par étape. Les vraies durées varient beaucoup.', 'Le même magma donne ici un granite ou un basalte. En réalité, ces deux roches n’ont pas la même composition.', 'Chaque roche donne un seul type de sédiments : sable ou boue. Dans la nature, elle donne souvent les deux.', 'La cire est un modèle : elle fond à 60 °C, une roche entre 700 et 1 200 °C.'],
  pistes: ['Observe du sable à la loupe : quels minéraux reconnais-tu ? De quelle roche viennent-ils ?', 'Refais l’expérience avec des restes de crayons et de l’eau chaude, avec un adulte.', 'Que se passerait-il s’il n’y avait plus d’eau sur la Terre ?'],
  exercices: [
    ['Texte à trous', 'Les roches … viennent du refroidissement d’un … . Les roches … viennent de sédiments. Les roches … viennent d’une transformation à l’état solide.', 'Magmatiques, magma, sédimentaires, métamorphiques.'],
    ['Quel moteur ?', 'Classe selon l’énergie qui les provoque, Soleil ou chaleur interne : pluie, fusion, rivière, soulèvement d’une montagne.', 'Soleil : pluie, rivière. Chaleur interne : fusion, soulèvement.'],
    ['Une histoire vraie', 'On trouve au sol un grès dont les grains viennent d’un granite. Raconte son histoire.', 'Un magma a refroidi en profondeur : granite. Il a été soulevé et érodé. Les grains de sable se sont déposés, ont été tassés et cimentés : grès. Le grès a ensuite été soulevé à son tour.'],
  ],
  analyse: (s) => {
    const nom = { voyage: 'voyage', cire: 'cire', schema: 'schéma' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (a(s, 'granite', 'basalte')) c.push('Le même magma donne de gros cristaux s’il refroidit lentement, de minuscules cristaux s’il refroidit vite.');
    if (notes(s, 'voyage').some((d) => d.tour)) c.push('La matière est revenue à son point de départ : c’est bien un cycle.');
    if (notes(s, 'voyage').some((d) => d.famille === 'metamorphique' && !d.familles.includes('sediment'))) c.push('Une étape peut être sautée : il y a plusieurs chemins.');
    if (notes(s, 'cire').some((d) => d.forme === 'feuillets')) c.push('Presser la cire tiède donne des feuillets ; la presser froide ne change rien : il faut la pression et la chaleur.');
    return tableau(['n°', 'Poste', 'Matière', 'Histoire'], lignes, c);
  },
  montage: (mode, d) => (d === 'sans-faute' ? cycleDepart('schema') : cycleDepart((['voyage', 'cire', 'schema'].includes(mode as string) ? mode : 'voyage') as Poste)),
});
