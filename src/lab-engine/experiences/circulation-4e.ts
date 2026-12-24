/**
 * SVT 4e, leçon L4 « La circulation sanguine ». Atelier : cœur ouvert qui bat, goutte de sang à guider
 * dans le double circuit, échanges dans les capillaires, repos et effort. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { circulationDepart, type Circulation } from '../models/circulation/modele';
import { moteurCirculation, type MesureCirculation } from '../models/circulation/moteur';

type S = { montage: Circulation; mesures: { n: number; donnees: MesureCirculation }[]; vus: string[] };
const releve = (s: S, f: (d: MesureCirculation) => boolean) => donnees(s).some(f);

export const circulation4e = atelier4e({
  id: 'circulation-sang-4e',
  moteur: moteurCirculation,
  dossier: 'circulation-sang',
  chapitre: 'svt-4e:L4',
  titre: 'Voyage au cœur du sang',
  duree: 60,
  problematique: 'Pourquoi le sang passe-t-il deux fois par le cœur pour faire un seul tour du corps ?',
  objectifs: ['Nommer les quatre cavités du cœur et ses gros vaisseaux.', 'Décrire les temps d’un battement et le rôle des valvules.', 'Suivre une goutte de sang dans la petite et la grande circulation.', 'Comparer les échanges et les débits au repos et à l’effort.'],
  competences: ['Observer un organe ouvert', 'Suivre un trajet', 'Comparer des mesures', 'Calculer un débit'],
  prerequis: ['Le sang et ses cellules (leçon 3).', 'La respiration (SVT 5e).'],
  materiel: [
    ['coeur-ouvert', 'Cœur coupé de face, qui bat au ralenti.'],
    ['circuit-double', 'Cœur, poumons et trois organes reliés par des vaisseaux.'],
    ['goutte-sang', 'La goutte à guider, bleue ou rouge.'],
    ['capillaire-ouvert', 'Le plus fin des vaisseaux.'],
    ['tissu-echange', 'Muscle, poumon ou intestin.'],
    ['ecran-teneurs', 'Dioxygène, dioxyde de carbone et glucose du sang.'],
    ['tapis-course', 'Élève au repos ou à l’effort.'],
    ['colonnes-debit', 'Sang reçu par chaque organe en une minute.'],
  ],
  securite: ['En classe, on peut ouvrir un cœur de mouton : gants, plateau, ciseaux tenus par une seule personne, mains lavées, déchets jetés dans un sac fermé.', 'Pour mesurer le pouls à l’effort, arrête tout de suite en cas de douleur ou de vertige. Un élève malade du cœur ne court pas.'],
  hypothese: ['En sortant du ventricule droit, le sang va…', ['dans tout le corps', 'dans les poumons', 'dans le ventricule gauche, à travers la cloison']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les huit éléments.', 'Boîte à matériel ou scène.', vuTout('coeur-ouvert', 'circuit-double', 'goutte-sang', 'capillaire-ouvert', 'tissu-echange', 'ecran-teneurs', 'tapis-course', 'colonnes-debit')],
    ['cavites', 'Nomme les quatre cavités', 'Touche les deux oreillettes et les deux ventricules.', 'La gauche de l’image est la droite de la personne.', (s) => ['od', 'vd', 'og', 'vg'].every((p) => s.montage.parties.includes(p))],
    ['temps', 'Fige les trois temps', 'Observe la contraction des oreillettes, celle des ventricules et le repos. Regarde les valvules.', 'Bouton « Figer le temps suivant ».', (s) => s.montage.phases.length === 3],
    ['tour', 'Guide la goutte', 'Fais faire un tour complet à la goutte, puis enregistre.', 'Touche chaque fois l’endroit suivant, ou le bouton « Avancer la goutte ».', (s) => releve(s, (d) => d.poste === 'circuit' && d.tours >= 1)],
    ['echanges', 'Compare deux échanges', 'Enregistre les échanges d’un muscle à l’effort et ceux du poumon.', 'Lis ce qui entre et ce qui sort.', (s) => releve(s, (d) => d.poste === 'echanges' && d.tissu === 'muscle-effort') && releve(s, (d) => d.poste === 'echanges' && d.tissu === 'poumon')],
    ['effort', 'Du repos à l’effort', 'Prends le pouls au repos et à l’effort intense, et enregistre les deux.', 'Compte pendant 15 secondes et multiplie par 4.', (s) => ['repos', 'intense'].every((e) => s.montage.comptes.includes(e as never) && releve(s, (d) => d.poste === 'effort' && d.effort === e))],
  ],
  questions: [
    qChoix('q1', 'La paroi la plus épaisse est celle…', ['du ventricule droit', 'du ventricule gauche', 'de l’oreillette gauche'], 1, 'Il doit pousser le sang dans tout le corps.'),
    qChoix('q2', 'Les valvules servent à…', ['filtrer le sang', 'mélanger les deux sangs', 'empêcher le sang de revenir en arrière'], 2, 'Elles s’ouvrent dans un seul sens.'),
    qChoix('q3', 'L’artère pulmonaire transporte un sang…', ['pauvre en dioxygène', 'riche en dioxygène', 'sans hématies'], 0, 'Une artère part du cœur. Celle-ci va vers les poumons, où le sang se rechargera.'),
    qNombre('q4', 'À chaque battement, le cœur envoie 80 mL de sang. Il bat 70 fois par minute. Quel est son débit, en mL par minute ?', 5600, 'mL par minute', '70 × 80 = 5 600.'),
    qChoix('q5', 'Dans un muscle, le sang…', ['cède du dioxygène et du glucose', 'gagne du dioxygène', 'ne change pas'], 0, 'Et il emporte du dioxyde de carbone.'),
    qChoix('q6', 'À l’effort intense, le débit de sang du cerveau…', ['double', 'ne change pas', 'devient nul'], 1, 'Il reste à 750 mL par minute : le cerveau est toujours servi.'),
  ],
  conclusion: 'Le cœur est un muscle creux divisé en quatre cavités par une cloison et des valvules. Le côté droit reçoit le sang pauvre en dioxygène des organes et l’envoie vers les poumons : c’est la petite circulation. Le côté gauche reçoit le sang riche en dioxygène des poumons et l’envoie vers tous les organes : c’est la grande circulation. Le sang fait donc deux passages dans le cœur à chaque tour. Les valvules l’obligent à avancer dans un seul sens. Dans les capillaires, le sang cède du dioxygène et des nutriments aux cellules et reçoit leurs déchets. À l’effort, le cœur bat plus vite et envoie surtout plus de sang aux muscles.',
  defis: [
    defi<S>('parfait', 'Tour sans faute', 'Repars de l’oreillette droite et fais un tour complet sans une seule erreur. Enregistre.', (s) => releve(s, (d) => d.poste === 'circuit' && d.tours >= 1 && d.erreurs === 0), 'Bravo : dix étapes dans l’ordre.', 'Oreillette, ventricule, artère, organe, veine : le même ordre deux fois.'),
    defi<S>('fuite', 'Le souffle au cœur', 'Une valvule ferme mal. Trouve combien de sang part encore dans l’aorte à chaque battement, au repos, et enregistre.', (s) => releve(s, (d) => d.fuite && d.effort === 'repos'), 'Bravo : 56 mL au lieu de 80. Le cœur doit battre plus vite pour compenser, et il se fatigue.', 'Abîme une valvule au poste du cœur ouvert.'),
    defi<S>('partage', 'Qui reçoit moins ?', 'Trouve l’effort où les reins reçoivent seulement 300 mL par minute, et enregistre.', (s) => releve(s, (d) => d.poste === 'effort' && d.effort === 'intense'), 'Bravo : le sang est détourné vers les muscles.', 'Compare la colonne des reins aux trois efforts.'),
  ],
  limites: ['Le bleu et le rouge sont des couleurs de code : le sang pauvre en dioxygène est rouge sombre, jamais bleu.', 'Les gros vaisseaux du cœur sont un peu écartés pour rester lisibles. Seules deux des quatre veines pulmonaires sont dessinées.', 'La goutte suivie va directement de l’intestin à la veine cave ; en vrai, elle passe d’abord par le foie.', 'Débits et teneurs arrondis, pour un adulte ; ils varient selon l’âge et l’entraînement.'],
  pistes: ['Fige la contraction des ventricules : quelles valvules sont fermées ?', 'Compare l’épaisseur des deux ventricules.', 'Le cerveau reçoit-il moins de sang à l’effort ?', 'Fais courir l’élève avec une valvule abîmée : que devient le débit ?'],
  exercices: [
    ['Une journée de cœur', 'Un cœur bat 70 fois par minute et envoie 80 mL de sang à chaque battement. Combien de litres envoie-t-il en une heure ? En une journée ?', 'Par minute : 70 × 80 = 5 600 mL, c’est 5,6 L. Par heure : 5,6 × 60 = 336 L. Par jour : 336 × 24 = 8 064 L.'],
    ['Un tour du corps', 'Le corps d’un adulte contient environ 5 L de sang. Avec un débit de 5,6 L par minute, combien de temps faut-il pour que tout le sang passe dans le ventricule gauche ?', '5 ÷ 5,6 ≈ 0,89 min, soit environ 54 secondes : moins d’une minute.'],
    ['Artère ou veine ?', 'Un élève dit : « Les artères transportent toujours du sang riche en dioxygène. » Corrige-le avec un exemple.', 'C’est faux. Une artère est un vaisseau qui part du cœur. L’artère pulmonaire transporte du sang pauvre en dioxygène vers les poumons.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    const e = (['repos', 'intense'] as const).map((x) => donnees(s).find((d) => d.poste === 'effort' && d.effort === x && !d.fuite));
    if (e[0] && e[1]) notes.push(`De ${e[0].bpm} à ${e[1].bpm} battements par minute, le débit passe de ${fr(e[0].debit / 1000, 1)} à ${fr(e[1].debit / 1000, 1)} L par minute.`);
    if (releve(s, (d) => d.poste === 'echanges')) notes.push('Le muscle prend du dioxygène au sang, le poumon lui en donne.');
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'parfait' ? circulationDepart({ poste: 'circuit' }) : d === 'partage' ? circulationDepart({ poste: 'effort' }) : circulationDepart()),
});
