/**
 * SVT 5e, leçon 8 « La reproduction chez les plantes sans fleurs ».
 * Atelier : reconnaître une fougère et une mousse, disperser les spores, faire pousser un prothalle,
 * montrer le rôle de l'eau, ranger le cycle, comparer spore et graine. Contenu original SymLab, à relire
 * par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { SPORANGES, STRUCTURES, cycleComplet, fougereInitiale, tableauJuste, type Fougere } from '../models/fougere/modele';
import type { MesureFougere, ResultatFougere } from '../models/fougere/moteur';

type Etat = EtatSession<Fougere, ResultatFougere, MesureFougere>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureFougere => !!d);
const au = (s: Etat, p: MesureFougere['poste']) => mesures(s).filter((d) => d.poste === p);
const fr = (x: number) => x.toLocaleString('fr-FR');
const STADE = { spore: 'spore', filament: 'filament vert', coeur: 'jeune prothalle', mur: 'prothalle mûr', oeuf: 'cellule-œuf', jeune: 'jeune fougère', fougere: 'fougère installée' };

export const cycleFougere5e: DefinitionExperience<Fougere, ResultatFougere, MesureFougere> = {
  id: 'cycle-fougere-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'cycle-fougere',
  modele: { id: 'cycle-fougere', version: '1.0.0', documentation: 'docs/lab/modeles/fougere.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L8',
  chapitreTitre: 'Leçon 8 · La reproduction chez les plantes sans fleurs',
  chapitreUrl: '/bibliotheque/5e/svt/l8-la-reproduction-chez-les-plantes-sans-fleurs',
  titre: 'De la spore à la fougère',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Au bord d’un ruisseau, une fougère porte des frondes toute l’année, mais jamais de fleur, de fruit ni de graine. Pourtant, de jeunes fougères poussent autour d’elle. D’où viennent-elles ?',
  objectifs: ['Reconnaître les organes d’une fougère et d’une mousse.', 'Expliquer la dispersion des spores.', 'Suivre une spore jusqu’au prothalle, puis jusqu’à la jeune fougère.', 'Montrer que la fécondation a besoin d’eau.', 'Ranger le cycle et comparer une spore et une graine.'],
  competences: ['Observer et annoter une structure', 'Lire une taille sur une règle quand l’échelle change', 'Comparer un essai et un témoin', 'Ordonner les étapes d’un cycle'],
  prerequis: ['Gamètes, fécondation et cellule-œuf (leçon 6).', 'La reproduction des plantes à fleurs (leçon 7).'],
  materiel: [
    { equipement: 'fougere-bloc', quantite: 1, role: 'Fougère et mousse dans un bloc de terre coupé, avec une fronde cueillie.' },
    { equipement: 'sore-geant', quantite: 1, role: 'Sore grossi : 40 sporanges et l’humidité de l’air à régler.' },
    { equipement: 'boite-semis', quantite: 1, role: 'Une spore semée sur un sol plus ou moins humide, suivie pendant 180 jours.' },
    { equipement: 'prothalle-geant', quantite: 1, role: 'Dessous du prothalle grossi, avec un compte-gouttes.' },
    { equipement: 'roue-fougere', quantite: 1, role: 'Six maquettes à ranger dans l’ordre du cycle.' },
  ],
  securite: ['Ne va jamais seul au bord de l’eau pour chercher des fougères ou des mousses.', 'Ne respire pas les spores de près et lave-toi les mains après l’observation.', 'Cueille une seule fronde : ces plantes sont peu nombreuses dans beaucoup d’endroits du pays.', 'Ne goûte aucune partie d’une fougère : certaines espèces sont toxiques.'],
  hypothese: { question: 'Comment une fougère, qui n’a pas de fleurs, peut-elle donner de nouvelles fougères ?', propositions: ['elle fait des graines cachées sous ses frondes', 'elle libère des spores, qui germent sur un sol humide', 'elle ne se reproduit pas'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cinq objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['fougere-bloc', 'sore-geant', 'boite-semis', 'prothalle-geant', 'roue-fougere'].every((x) => s.vus.includes(x)) },
    { id: 'plante', titre: 'Observe la fougère', consigne: 'Au poste « La fougère », touche le nom des structures de la fougère et de la mousse. Retourne la fronde pour trouver les sores. Enregistre, fronde retournée.', aide: 'Il y a sept structures. Le bouton « Retourner la fronde » montre sa face cachée.', fait: (s) => STRUCTURES.every((x) => s.montage.vus.includes(x.id)) && au(s, 'plante').some((d) => d.retournee) },
    { id: 'spores', titre: 'Disperse les spores', consigne: 'Au poste « Sores et spores », enregistre une mesure en air humide, sans sporange ouvert. Sèche ensuite l’air jusqu’à ouvrir au moins 20 sporanges et enregistre.', aide: 'Les premiers sporanges s’ouvrent quand l’humidité descend sous 75 %. « Un autre sore » permet de recommencer.', fait: (s) => au(s, 'sore').some((d) => d.ouverts === 0) && au(s, 'sore').some((d) => d.ouverts >= 20) },
    { id: 'semis', titre: 'Fais germer une spore', consigne: 'Au poste « Le semis », enregistre un filament vert, un jeune prothalle et un prothalle mûr. Recommence dans un sol sec et enregistre après au moins 30 jours.', aide: 'Sol humide : filament vers le jour 18, cœur vers le jour 40, prothalle mûr au jour 60. Sol sec : moins de 30 % d’eau.', fait: (s) => ['filament', 'coeur', 'mur'].every((x) => au(s, 'prothalle').some((d) => d.stade === x)) && au(s, 'prothalle').some((d) => d.sol < 30 && d.jour >= 30 && d.stade === 'spore') },
    { id: 'eau', titre: 'Cherche le rôle de l’eau', consigne: 'Au poste « La fécondation », avec un prothalle mûr, enregistre sans eau. Ajoute ensuite des gouttes jusqu’à la fécondation et enregistre.', aide: 'Si les organes ne sont pas mûrs, touche « Aller au jour 60 ». Une seule goutte ne suffit pas.', fait: (s) => au(s, 'fecondation').some((d) => d.mature && d.gouttes === 0 && !d.feconde) && au(s, 'fecondation').some((d) => d.feconde) },
    { id: 'jeune', titre: 'Vois naître la fougère', consigne: 'Reviens au poste « Le semis » et avance dans les jours jusqu’à voir une jeune fougère. Enregistre sa hauteur.', aide: 'La première fronde sort environ 15 jours après la fécondation.', fait: (s) => au(s, 'prothalle').some((d) => d.fougere > 0) },
    { id: 'cycle', titre: 'Range le cycle', consigne: 'Au poste « Le cycle », range les six maquettes, puis complète la comparaison entre la spore et la graine. Enregistre.', aide: 'Commence par les sores de la fougère adulte. La comparaison s’affiche quand la roue est complète.', fait: (s) => cycleComplet(s.montage) && tableauJuste(s.montage) && au(s, 'cycle').some((d) => d.ordre === 6) },
  ],
  questions: [
    { id: 'q1', question: 'Où se trouvent les sores de la fougère ?', type: 'choix', options: ['au bout des racines', 'sous les frondes', 'dans les fleurs'], correct: 1, explication: 'Les sores sont de petits amas bruns, sur la face inférieure des frondes.' },
    { id: 'q2', question: 'Un sore a 25 sporanges ouverts. Chacun contenait 64 spores. Combien de spores sont libérées ?', type: 'nombre', unite: 'spores', tolerance: 0, attendu: () => 1600, explication: 'On multiplie 25 par 64 : cela fait 1 600 spores.' },
    { id: 'q3', question: 'Que donne une spore de fougère qui germe ?', type: 'choix', options: ['un prothalle', 'une fronde', 'une graine'], correct: 0, explication: 'La spore donne un filament vert, puis une petite lame en cœur : le prothalle.' },
    { id: 'q4', question: 'Pourquoi la fécondation de la fougère a-t-elle besoin d’eau ?', type: 'choix', options: ['pour gonfler les spores', 'pour que les gamètes mâles nagent jusqu’au gamète femelle', 'pour laver le prothalle'], correct: 1, explication: 'Les gamètes mâles ne peuvent que nager. Sans un film d’eau continu, ils n’atteignent pas l’organe femelle.' },
    { id: 'q5', question: 'Quelle est la différence entre une spore et une graine ?', type: 'choix', options: ['la spore contient un embryon, la graine non', 'la spore est une seule cellule, la graine contient un embryon et des réserves', 'il n’y en a pas'], correct: 1, explication: 'La spore se forme sans fécondation. La graine vient d’un ovule fécondé.' },
  ],
  conclusionAttendue: 'La fougère n’a ni fleurs, ni fruits, ni graines. Sous ses frondes, les sores contiennent des sporanges pleins de spores. Quand l’air est sec, les sporanges s’ouvrent et lancent les spores. Sur un sol humide, une spore germe et donne un filament vert, puis un prothalle en forme de cœur qui porte les organes mâles et femelles. Dans l’eau, un gamète mâle nage jusqu’au gamète femelle : c’est la fécondation. Sans eau, elle n’a pas lieu. La cellule-œuf donne une jeune fougère, et le prothalle disparaît. La jeune fougère portera à son tour des sores : le cycle recommence. Une spore est une seule cellule sans réserves ; une graine contient un embryon et des réserves.',
  defis: [
    {
      id: 'six-cent-quarante',
      titre: '640 spores',
      enonce: 'Avec un sore neuf, libère exactement 640 spores, puis enregistre au poste « Sores et spores ».',
      reussi: (s) => (au(s, 'sore').some((d) => d.spores === 640) ? { ok: true, message: 'Bravo : 10 sporanges ouverts, avec 64 spores chacun. L’air est descendu à 65 % d’humidité.' } : { ok: false, message: 'Combien de sporanges faut-il ouvrir pour avoir 640 spores ? Baisse l’air point par point. Si tu dépasses, prends un autre sore.' }),
    },
    {
      id: 'deux-centimetres',
      titre: 'Deux centimètres avant le jour 120',
      enonce: 'Obtiens une jeune fougère d’au moins 2 cm avant le jour 120, puis enregistre-la au poste « Le semis ».',
      reussi: (s) => (au(s, 'prothalle').some((d) => d.fougere >= 20 && d.jour < 120) ? { ok: true, message: 'Bravo : sol bien humide dès le début et eau dès que le prothalle est mûr.' } : { ok: false, message: 'Chaque jour compte. Quel sol fait grandir le plus vite ? Et à quel âge le prothalle peut-il être fécondé ?' }),
    },
    {
      id: 'sans-faute',
      titre: 'Le cycle sans faute',
      enonce: 'Range les six étapes du cycle sans une seule erreur, puis enregistre au poste « Le cycle ».',
      reussi: (s) => (au(s, 'cycle').some((d) => d.ordre === 6 && d.erreurs === 0) ? { ok: true, message: 'Bravo : sores, spores, germination, prothalle, fécondation, jeune fougère.' } : { ok: false, message: 'Pars de la fougère adulte et demande-toi à chaque fois : « Et ensuite ? ». « Recommencer » efface les erreurs.' }),
    },
  ],
  limites: [
    'Le nombre de sporanges, l’humidité qui les ouvre, les durées et les tailles sont des valeurs choisies pour la leçon. Elles changent d’une espèce à l’autre.',
    'La fougère de la scène est un modèle général, pas une espèce précise.',
    'Tous les organes du prothalle mûrissent ici le même jour. Souvent, les organes mâles et femelles mûrissent à des moments différents, et le gamète mâle vient d’un autre prothalle.',
    'Sur la vue très grossie, le prothalle est retourné et l’organe femelle est coupé pour voir l’intérieur.',
    'L’eau n’est pas la seule condition : la lumière, la température et l’ombre comptent aussi.',
  ],
  pistesLibres: ['Que deviennent les spores si l’air reste humide toute la semaine ?', 'Dans un sol humide à 45 %, à quel jour le prothalle est-il mûr ?', 'Un prothalle mûr sans eau : que devient-il au jour 180 ?', 'Avec un adulte, cherche des mousses sur un vieux mur ou un tronc à l’ombre pendant l’hivernage. Vois-tu des capsules ?', 'Pose une fronde mûre sur une feuille blanche, dans une pièce sans vent. Le lendemain, observe la poudre brune à la loupe.'],
  exercicesComplementaires: [
    { titre: 'Le compte des spores', enonce: 'Une fronde porte 200 sores. Chaque sore contient 40 sporanges de 64 spores. Combien de spores cette fronde peut-elle libérer ?', reponse: '40 × 64 = 2 560 spores par sore. 200 × 2 560 = 512 000 spores. Très peu donneront une fougère, car presque toutes tombent dans un endroit trop sec.' },
    { titre: 'La mousse du puits', enonce: 'La mousse pousse sur la margelle humide d’un puits, mais pas sur le mur sec de la maison, à trois mètres. Propose une explication.', reponse: 'Ses spores tombent partout, mais elles ne germent que sur un support humide. Sa fécondation demande aussi de l’eau.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Réglage', 'Observation', 'Mesure'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(4).fill('—')];
        if (d.poste === 'plante') return [String(m.n), 'fougère', d.retournee ? 'fronde retournée' : 'fronde à l’endroit', d.retournee ? 'sores visibles' : 'pas de sore visible', 'ni fleur, ni fruit'];
        if (d.poste === 'sore') return [String(m.n), 'sore', `air à ${d.air} % d’humidité`, `${d.ouverts} sporanges ouverts sur ${SPORANGES}`, `${fr(d.spores)} spores`];
        if (d.poste === 'prothalle') return [String(m.n), 'semis', `jour ${d.jour}, sol à ${d.sol} %`, STADE[d.stade], d.fougere > 0 ? `fougère de ${fr(d.fougere)} mm` : `${fr(d.prothalle)} mm de large`];
        if (d.poste === 'fecondation') return [String(m.n), 'fécondation', `${d.gouttes} goutte${d.gouttes > 1 ? 's' : ''} d’eau`, d.mature ? 'organes mûrs' : 'organes pas mûrs', d.feconde ? 'fécondation' : 'pas de fécondation'];
        return [String(m.n), 'cycle', '—', `${d.ordre} étapes rangées sur 6`, `${d.erreurs} erreur${d.erreurs > 1 ? 's' : ''}`];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const v = l.filter((d) => d.poste === 'sore').sort((a, b) => a.spores - b.spores);
        if (v.length >= 2 && v.at(-1)!.spores > v[0].spores) t.push(`Quand l’air passe à ${v.at(-1)!.air} % d’humidité, ${fr(v.at(-1)!.spores)} spores sont libérées, contre ${fr(v[0].spores)} auparavant : l’air sec ouvre les sporanges.`);
        const sec = l.find((d) => d.poste === 'prothalle' && d.sol < 30 && d.jour >= 30);
        if (sec) t.push(`Dans un sol à ${sec.sol} % d’eau, la spore n’a pas germé après ${sec.jour} jours : la germination a besoin d’un sol humide.`);
        const e = l.filter((d) => d.poste === 'fecondation' && d.mature);
        if (e.some((d) => d.feconde) && e.some((d) => !d.feconde && d.gouttes === 0)) t.push('Avec le même prothalle mûr, la fécondation a lieu avec de l’eau et n’a pas lieu sans eau.');
        return t;
      })(),
    };
  },
  montageInitial: () => fougereInitiale(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
