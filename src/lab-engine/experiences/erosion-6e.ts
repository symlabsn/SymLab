/**
 * SVT 6e, leçon L12 « Les éléments du paysage et la diversité des paysages ».
 * Atelier : quatre paysages du Sénégal en relief (relever les éléments, changer de point de vue,
 * comparer, retrouver les transformations), puis bac à érosion (roches, végétation, pluie, vent).
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { maquetteDepart, texteBande, texteCm, type Maquette } from '../models/erosion/modele';
import type { MesureErosion, ResultatErosion } from '../models/erosion/moteur';
import { CATEGORIES, LIEUX, NOM_EPOQUE, PAYSAGES, bilan, ficheComplete, nombreTransformations, transformationsTrouvees } from '../models/erosion/paysages';

type Etat = EtatSession<Maquette, ResultatErosion, MesureErosion>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureErosion => !!d);
const duBac = (s: Etat) => toutes(s).filter((d) => d.type === 'bac');
const bilans = (s: Etat) => LIEUX.map((l) => bilan(s.montage, l));
const virgule = (x: number) => String(Math.round(x * 10) / 10).replace('.', ',');

export const erosion6e: DefinitionExperience<Maquette, ResultatErosion, MesureErosion> = {
  id: 'erosion-paysage-6e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'maquette-erosion',
  modele: { id: 'maquette-erosion', version: '2.0.0', documentation: 'docs/lab/modeles/maquette-erosion.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L12',
  chapitreTitre: 'L12 · Éléments et diversité des paysages',
  chapitreUrl: '/bibliotheque/6e/svt/l12-les-elements-du-paysage-et-la-diversite-des-paysages',
  titre: 'Lire et comprendre les paysages du Sénégal',
  dureeMinutes: 55,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De quoi un paysage est-il fait, pourquoi les paysages sont-ils différents et qu’est-ce qui les transforme ?',
  objectifs: ['Relever les éléments d’un paysage : relief, eau, végétation, éléments humains.', 'Comparer deux paysages et retrouver ce qui a changé, par la nature ou par l’Homme.', 'Relier l’aspect d’un paysage aux propriétés des roches (dures, tendres, meubles).', 'Identifier l’eau et le vent comme agents d’érosion, et le rôle protecteur de la végétation.', 'Mesurer et comparer des hauteurs.'],
  competences: ['Observer et classer', 'Lire une carte', 'Comparer avec un témoin', 'Mesurer', 'Expliquer'],
  prerequis: ['Composantes de l’environnement (L1)'],
  materiel: [
    { equipement: 'diorama-paysages', quantite: 1, role: 'Quatre paysages en relief, à deux époques.' },
    { equipement: 'carte-observation', quantite: 1, role: 'Garde la trace des éléments relevés.' },
    { equipement: 'bac-erosion', quantite: 1, role: 'Bac incliné à quatre bandes de 10 cm.' },
    { equipement: 'arrosoir', quantite: 1, role: 'Fait tomber les averses.' },
    { equipement: 'ventilateur', quantite: 1, role: 'Fait souffler le vent.' },
    { equipement: 'regle-plants', quantite: 1, role: 'Mesure la hauteur des bandes (cm).' },
  ],
  securite: ['Éloigne le ventilateur de l’eau ; branche-le avec des mains sèches.', 'Lunettes : le vent projette du sable.'],
  hypothese: { question: 'Après de nombreuses averses, la bande qui sera la plus haute est…', propositions: ['celle de roche dure', 'celle d’argile', 'celle de sable nu'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche chaque élément de la boîte à matériel et lis sa fiche.', aide: 'Il y a six éléments : deux pour les paysages, quatre pour l’érosion.', fait: (s) => ['diorama-paysages', 'carte-observation', 'bac-erosion', 'arrosoir', 'ventilateur', 'regle-plants'].every((x) => s.vus.includes(x)) },
    { id: 'relever', titre: 'Relève un paysage', consigne: 'Dans « Paysages », choisis un lieu. Touche une épingle et range l’élément : relief, eau, végétation ou humain. Relève au moins 6 éléments, avec les quatre catégories.', aide: 'La liste complète est dans « Réglages ».', fait: (s) => bilans(s).some(ficheComplete) },
    { id: 'points', titre: 'Change de point de vue', consigne: 'Regarde ton paysage en hauteur, au sol, puis du ciel.', aide: 'Au sol, touche une épingle : son plan est indiqué. Du ciel, passe en 2D pour voir ta carte.', fait: (s) => s.montage.points.length >= 3 },
    { id: 'transformations', titre: 'Qu’est-ce qui a changé ?', consigne: 'Passe d’« Autrefois » à « Aujourd’hui ». Retrouve au moins 3 transformations d’un même paysage et dis qui en est surtout la cause.', aide: 'Range d’abord l’élément dans sa catégorie : la question apparaît ensuite.', fait: (s) => LIEUX.some((l) => transformationsTrouvees(s.montage, l).length >= 3) },
    { id: 'comparer', titre: 'Compare deux paysages', consigne: 'Relève un deuxième paysage, au moins 6 éléments. Va ensuite à « Comparer », choisis les deux et enregistre.', aide: 'Les deux listes de choix sont dans « Réglages », le tableau est dans « Mesures ».', fait: (s) => toutes(s).some((d) => d.type === 'comparaison' && d.bilans.every(ficheComplete)) },
    { id: 'roches', titre: 'Roches sous la pluie', consigne: 'Va à « Érosion ». Bandes sans végétation de roche dure, d’argile et de sable : fais tomber au moins 5 averses et enregistre.', aide: 'Mesure les hauteurs dans « Mesures ».', fait: (s) => duBac(s).some((d) => d.averses >= 5 && new Set(d.bandes.filter((b) => !b.vegetation).map((b) => b.roche)).size >= 2) },
    { id: 'vegetation', titre: 'La végétation protège-t-elle ?', consigne: 'Deux bandes de même roche, l’une avec végétation et l’autre sans : au moins 5 averses, puis enregistre.', aide: 'C’est le cas de C et D au départ.', fait: (s) => duBac(s).some((d) => d.averses >= 5 && d.bandes.some((a) => a.vegetation && d.bandes.some((b) => !b.vegetation && b.roche === a.roche))) },
    { id: 'vent', titre: 'Le vent', consigne: 'Recommence ; fais souffler le vent au moins 3 fois et enregistre : où va le sable ?', aide: '« Recommencer » puis « Coup de vent ».', fait: (s) => duBac(s).some((d) => d.coupsDeVent >= 3 && d.dune > 0) },
  ],
  questions: [
    { id: 'categorie', question: 'Un champ d’oignons fait partie…', type: 'choix', options: ['des éléments humains', 'de la végétation naturelle', 'du relief'], correct: 0, explication: 'Il est cultivé : c’est l’Homme qui l’a aménagé.' },
    { id: 'plans', question: 'Sur un croquis fait au sol, où dessine-t-on ce qui est le plus loin ?', type: 'choix', options: ['à l’arrière-plan', 'au premier plan', 'dans la légende'], correct: 0, explication: 'Le premier plan montre ce qui est proche, l’arrière-plan ce qui est loin.' },
    { id: 'transformation', question: 'Sur la maquette de la vallée, pourquoi le typha s’est-il étendu ?', type: 'choix', options: ['le barrage garde l’eau douce toute l’année', 'le vent a apporté du sable', 'la mer a reculé'], correct: 0, explication: 'Une construction humaine peut changer l’eau, puis la végétation : dans un paysage, tout est lié.' },
    { id: 'relief', question: 'Après les averses, quelle roche forme le relief ?', type: 'choix', options: ['la roche dure', 'l’argile', 'le sable'], correct: 0, explication: 'Elle résiste à l’érosion, comme la roche volcanique des Mamelles, à Dakar.' },
    { id: 'vegetation', question: 'Pourquoi replanter des arbres sur une pente ?', type: 'choix', options: ['pour retenir le sol contre l’érosion', 'pour faire pleuvoir'], correct: 0, explication: 'Les racines et les feuilles protègent le sol de l’eau et du vent.' },
    { id: 'dune', question: 'Quel agent d’érosion forme les dunes ?', type: 'choix', options: ['le vent', 'la pluie', 'les racines'], correct: 0, explication: 'Le vent déplace le sable et l’accumule.' },
  ],
  conclusionAttendue: 'Un paysage se décrit par son relief, son eau, sa végétation et ses éléments humains. Il change : lentement par l’érosion, plus vite par l’action de l’Homme. Les agents d’érosion (eau, vent) usent les roches et déposent ailleurs ce qu’ils emportent. Les roches dures résistent et forment les reliefs ; les roches tendres et meubles s’usent et forment les creux ; le vent accumule le sable en dunes ; la végétation protège le sol. Ces actions façonnent les paysages.',
  defis: [
    {
      id: 'enquete',
      titre: 'Enquête sur un paysage',
      enonce: 'Retrouve toutes les transformations d’un même paysage, avec leur cause principale, puis enregistre sa fiche.',
      reussi: (s) => {
        const b = toutes(s).filter((d) => d.type === 'paysage').flatMap((d) => d.bilans).find((x) => x.transformations === nombreTransformations(x.lieu));
        return b ? { ok: true, message: `Bravo : ${b.transformations} transformations retrouvées (${PAYSAGES[b.lieu].nom}).` } : { ok: false, message: 'Compare les deux époques élément par élément : certains apparaissent, d’autres grandissent ou diminuent.' };
      },
    },
    {
      id: 'relief',
      titre: 'Fabrique un relief',
      enonce: 'Après au moins 10 averses, obtiens une bande d’au moins 9 cm à côté d’une bande d’au plus 5 cm, et enregistre.',
      reussi: (s) => {
        const d = duBac(s).find((x) => x.averses >= 10 && x.bandes.some((b) => b.hauteur >= 9) && x.bandes.some((b) => b.hauteur <= 5));
        if (!d) return { ok: false, message: 'Une roche très résistante à côté d’une roche meuble sans protection.' };
        const h = [...d.bandes].sort((a, b) => b.hauteur - a.hauteur);
        return { ok: true, message: `Bravo : ${h[0].nom} (${texteBande(h[0])}) ${texteCm(h[0].hauteur)}, ${h.at(-1)!.nom} (${texteBande(h.at(-1)!)}) ${texteCm(h.at(-1)!.hauteur)}.` };
      },
    },
    {
      id: 'dune',
      titre: 'Une dune de 3 cm',
      enonce: 'Avec le vent seulement, forme une dune d’au moins 3 cm et enregistre.',
      reussi: (s) => {
        const d = duBac(s).find((x) => x.dune >= 3 && x.averses === 0);
        return d ? { ok: true, message: `Bravo : dune de ${texteCm(d.dune)} après ${d.coupsDeVent} coups de vent.` } : { ok: false, message: 'Plus de bandes de sable nu, et du vent.' };
      },
    },
  ],
  limites: ['Les quatre paysages sont stylisés : les distances et les tailles ne sont pas exactes, et « Autrefois » ne correspond pas à une année précise.', 'Une transformation a souvent plusieurs causes : l’atelier demande seulement la principale.', 'Bac à érosion : les épaisseurs enlevées par averse ou par coup de vent sont des hypothèses ; dans la nature, l’érosion d’un paysage prend des années à des millions d’années.', 'Dans le bac, les variations de température et l’action de l’Homme ne sont pas modélisées.'],
  pistesLibres: ['Quel paysage ressemble le plus au tien ? Quels éléments manquent ?', 'Pluie forte sur le sable nu : que reste-t-il ?', 'L’argile avec végétation résiste-t-elle autant que la roche dure ?'],
  exercicesComplementaires: [
    { titre: 'Dépôts', enonce: 'Où vont les matériaux enlevés par la pluie ?', reponse: 'Ils sont transportés par le ruissellement et déposés plus bas (ici dans le bassin).' },
    { titre: 'Paysage', enonce: 'Cite un relief du Sénégal formé d’une roche dure.', reponse: 'Les Mamelles de Dakar (roche volcanique).' },
    { titre: 'Croquis', enonce: 'Fais le croquis d’un paysage près de chez toi, avec trois plans et une légende à quatre couleurs.', reponse: 'Le croquis montre le premier plan en bas et l’arrière-plan en haut ; la légende sépare relief, eau, végétation et éléments humains.' },
  ],
  analyse: (s) => {
    if (s.montage.station !== 'bac') {
      const fiches = s.mesures.flatMap((m) => (m.donnees && m.donnees.type !== 'bac' ? m.donnees.bilans.map((b) => ({ n: m.n, d: m.donnees!, b })) : []));
      const dernier = fiches.at(-1);
      return {
        colonnes: ['n°', 'Paysage', 'Époque', 'Relief', 'Eau', 'Végétation', 'Humain', 'Transformations'],
        lignes: fiches.map(({ n, d, b }) => [String(n), PAYSAGES[b.lieu].court, NOM_EPOQUE[d.epoque], ...CATEGORIES.map((c) => String(b.parCategorie[c].length)), `${b.transformations} sur ${nombreTransformations(b.lieu)}`]),
        axes: { x: { nom: 'averses', unite: '' }, y: { nom: 'hauteur de la bande', unite: 'cm' } },
        series: [],
        interpretation: dernier ? CATEGORIES.map((c) => `${PAYSAGES[dernier.b.lieu].nom}, ${c === 'humain' ? 'éléments humains' : c === 'vegetation' ? 'végétation' : c} : ${dernier.b.parCategorie[c].join(', ') || 'rien de relevé'}.`) : [],
      };
    }
    const ms = duBac(s);
    const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
    for (const d of ms)
      if (d.coupsDeVent === 0)
        for (const b of d.bandes) {
          const k = `${b.nom}|${texteBande(b)}|${d.pluieForte}`;
          if (!series.has(k)) series.set(k, { nom: `${b.nom} : ${texteBande(b)}${d.pluieForte ? ' (pluie forte)' : ''}`, points: [{ x: 0, y: 10 }] });
          const sr = series.get(k)!;
          if (!sr.points.some((p) => p.x === d.averses)) sr.points.push({ x: d.averses, y: b.hauteur });
        }
    const dernier = ms.at(-1);
    return {
      colonnes: ['n°', 'Averses', 'Vent', 'A', 'B', 'C', 'D', 'Bassin', 'Dune'],
      lignes: s.mesures.filter((m) => m.donnees?.type === 'bac').map((m) => {
        const d = m.donnees!;
        return [String(m.n), String(d.averses), String(d.coupsDeVent), ...d.bandes.map((b) => virgule(b.hauteur)), virgule(d.bassin), virgule(d.dune)];
      }),
      axes: { x: { nom: 'averses', unite: '' }, y: { nom: 'hauteur de la bande', unite: 'cm' } },
      series: [...series.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.x - b.x) })),
      interpretation: dernier ? [`${dernier.bandes.map((b) => `${b.nom} (${texteBande(b)}) ${texteCm(b.hauteur)}`).join(' ; ')}.`] : [],
    };
  },
  montageInitial: () => maquetteDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
