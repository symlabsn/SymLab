/**
 * SVT 6e, leçon L2 « Classification et répartition des êtres vivants ».
 * Atelier : laboratoire d'identification. Dix spécimens d'une collection naturaliste ; l'élève
 * observe (loupe, radiographie), suit la clé de détermination jusqu'au groupe de chaque animal,
 * puis le place dans son milieu de vie. Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { NOM_GROUPE, NOM_MILIEU, SPECIMENS, collectionDepart, type Collection } from '../models/classification/modele';
import type { MesureClassification, ResultatClassification } from '../models/classification/moteur';

type Etat = EtatSession<Collection, ResultatClassification, MesureClassification | null>;
const donnees = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureClassification => !!d);
/** Spécimens distincts enregistrés avec un groupe juste. */
const justes = (s: Etat, vertebre?: boolean) => new Set(donnees(s).filter((d) => d.juste && (vertebre === undefined || d.vertebre === vertebre)).map((d) => d.specimen));
const placesJustes = (s: Etat) => new Set(donnees(s).filter((d) => d.bienPlace).map((d) => d.specimen));

export const collection6e: DefinitionExperience<Collection, ResultatClassification, MesureClassification | null> = {
  id: 'collection-naturaliste-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'cle-determination',
  modele: { id: 'cle-determination', version: '1.0.0', documentation: 'docs/lab/modeles/cle-determination.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L2',
  chapitreTitre: 'L2 · Classification et répartition des êtres vivants',
  chapitreUrl: '/bibliotheque/6e/svt/l2-classification-et-repartition-des-etres-vivants',
  titre: 'Le laboratoire d’identification',
  dureeMinutes: 45,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment ranger les animaux en groupes, et comment savoir à quel groupe appartient un animal qu’on ne connaît pas ?',
  objectifs: ['Observer les caractères qui servent à classer (squelette, revêtement, pattes, coquille).', 'Utiliser une clé de détermination pas à pas.', 'Relier chaque animal à son milieu de vie.'],
  competences: ['Observer avec un instrument', 'Utiliser une clé de détermination', 'Classer', 'Argumenter avec des caractères'],
  prerequis: ['Les composantes de l’environnement (L1)'],
  materiel: [
    { equipement: 'collection-naturaliste', quantite: 1, role: `${SPECIMENS.length} spécimens à identifier.` },
    { equipement: 'loupe-collection', quantite: 1, role: 'Voir les caractères visibles.' },
    { equipement: 'radiographie', quantite: 1, role: 'Voir s’il y a un squelette interne.' },
    { equipement: 'cle-determination', quantite: 1, role: 'Questions oui / non jusqu’au groupe.' },
    { equipement: 'maquette-milieux', quantite: 1, role: 'Placer chaque animal dans son milieu.' },
  ],
  securite: ['Ce sont des modèles : dans la nature, on observe les animaux sans les capturer.', 'Ne jamais toucher un scorpion ou un serpent : on observe de loin.'],
  hypothese: { question: 'Pour classer un animal, le meilleur indice est…', propositions: ['sa taille', 'sa couleur', 'des caractères comme le squelette, le revêtement du corps ou le nombre de pattes'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la collection, la loupe, la radiographie, la clé et la maquette des milieux.', aide: 'Dans la boîte à matériel.', fait: (s) => ['collection-naturaliste', 'loupe-collection', 'radiographie', 'cle-determination', 'maquette-milieux'].every((x) => s.vus.includes(x)) },
    { id: 'vertebres', titre: 'Trois vertébrés', consigne: 'Pose un spécimen, regarde sa radiographie, suis la clé jusqu’au bout puis enregistre. Fais-le pour 3 vertébrés.', aide: 'La radiographie montre la colonne vertébrale.', fait: (s) => justes(s, true).size >= 3 },
    { id: 'invertebres', titre: 'Trois invertébrés', consigne: 'Même travail pour 3 invertébrés : compte bien les pattes à la loupe.', aide: 'Pattes articulées ? Combien de paires ?', fait: (s) => justes(s, false).size >= 3 },
    { id: 'milieux', titre: 'Chacun chez soi', consigne: 'Place au moins 6 animaux dans leur milieu de vie et enregistre.', aide: 'Choisis le milieu du spécimen posé, puis enregistre.', fait: (s) => placesJustes(s).size >= 6 },
  ],
  questions: [
    { id: 'colonne', question: 'Quel caractère sépare les vertébrés des invertébrés ?', type: 'choix', options: ['la taille', 'la colonne vertébrale', 'les pattes'], correct: 1, explication: 'Les vertébrés ont un squelette interne avec une colonne vertébrale.' },
    { id: 'chauve-souris', question: 'La roussette vole. Pourquoi n’est-ce pas un oiseau ?', type: 'choix', options: ['elle est trop petite', 'son corps est couvert de poils, pas de plumes', 'elle vit la nuit'], correct: 1, explication: 'Ce sont les poils qui comptent : la roussette est un mammifère, même si elle vole.' },
    { id: 'araignee', question: 'Pourquoi l’araignée n’est-elle pas un insecte ?', type: 'choix', options: ['elle a 8 pattes', 'elle tisse une toile', 'elle est petite'], correct: 0, explication: 'Les insectes ont 6 pattes ; l’araignée en a 8 : c’est un arachnide.' },
  ],
  conclusionAttendue: 'Pour classer les animaux, on observe des caractères : la présence d’une colonne vertébrale (vertébrés / invertébrés), puis le revêtement du corps pour les vertébrés (poils, plumes, écailles, peau nue, nageoires) et les pattes ou la coquille pour les invertébrés. Une clé de détermination pose ces questions une à une. Chaque animal vit dans le milieu qui lui convient.',
  defis: [
    {
      id: 'toute-collection',
      titre: 'Toute la collection',
      enonce: `Identifie juste les ${SPECIMENS.length} spécimens avec la clé et enregistre chacun.`,
      reussi: (s) => {
        const n = justes(s).size;
        return n >= SPECIMENS.length ? { ok: true, message: `Bravo : ${n} spécimens bien identifiés.` } : { ok: false, message: `${n} sur ${SPECIMENS.length} pour l’instant. Pose chaque spécimen, finis la clé et enregistre.` };
      },
    },
    {
      id: 'sans-faute',
      titre: 'Les pièges',
      enonce: 'La roussette vole et le tilapia vit dans l’eau comme la grenouille. Identifie juste la roussette, le tilapia et la grenouille, et place-les dans leur milieu.',
      reussi: (s) => {
        const ok = ['chauve-souris', 'tilapia', 'grenouille'].every((id) => justes(s).has(id) && placesJustes(s).has(id));
        return ok ? { ok: true, message: 'Bien vu : on classe avec les caractères (poils, écailles et nageoires, peau nue), pas avec la façon de se déplacer.' } : { ok: false, message: 'Il manque un des trois animaux (groupe juste et milieu juste, puis enregistrer).' };
      },
    },
  ],
  limites: ['Clé simplifiée au programme de 6e : elle ne prévoit ni les myriapodes (mille-pattes), ni les serpents (reptiles sans pattes), ni les poissons sans écailles (silure).', 'Les spécimens sont des modèles 3D ; tailles réelles indiquées sur les étiquettes.'],
  pistesLibres: ['Suis la clé pour la roussette en répondant « plumes » parce qu’elle vole : où arrives-tu ? Qu’est-ce qui cloche ?', 'Quels animaux de la collection vivent dans le sol humide ? Qu’ont-ils en commun avec les cloportes de la boîte à choix ?'],
  exercicesComplementaires: [
    { titre: 'Le silure', enonce: 'Le silure a une colonne vertébrale, des nageoires et une peau nue sans écailles. Où la clé du labo l’envoie-t-elle ? Que faudrait-il changer ?', reponse: 'La clé l’envoie chez les amphibiens (pas d’écailles) : il faudrait poser la question des nageoires avant celle des écailles.' },
    { titre: 'Le mille-pattes', enonce: 'Un iule a des dizaines de pattes articulées. Où la clé l’envoie-t-elle ?', reponse: 'Chez les crustacés : c’est une limite de la clé, l’iule est un myriapode.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Spécimen', 'Groupe trouvé', 'Juste ?', 'Milieu', 'Juste ?'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
      return [String(m.n), d.nom, d.groupe ? NOM_GROUPE[d.groupe] : '—', d.groupe ? (d.juste ? 'oui' : 'non') : '—', d.milieu ? NOM_MILIEU[d.milieu] : '—', d.milieu ? (d.bienPlace ? 'oui' : 'non') : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: [`${justes(s, true).size} vertébré(s) et ${justes(s, false).size} invertébré(s) bien identifiés ; ${placesJustes(s).size} animal(aux) bien placé(s).`],
  }),
  montageInitial: () => collectionDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
