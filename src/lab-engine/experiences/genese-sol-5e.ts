/**
 * SVT 5e, leçon 10 « La genèse et l'évolution des sols ».
 * Atelier : altérer une roche, suivre la décomposition des feuilles, voir un sol se former en accéléré,
 * changer un facteur à la fois, protéger un champ en pente. Contenu original SymLab, à relire par un
 * professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { AGENTS, CHAMP, HORIZONS, PRATIQUES, SACS, geneseInitiale, tableauJuste, type Genese, type IdHorizon } from '../models/genese/modele';
import type { MesureGenese, ResultatGenese } from '../models/genese/moteur';

type Etat = EtatSession<Genese, ResultatGenese, MesureGenese>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureGenese => !!d);
const au = (s: Etat, p: MesureGenese['poste']) => mesures(s).filter((d) => d.poste === p);
const fr = (x: number) => x.toLocaleString('fr-FR');
const COUCHES: IdHorizon[] = ['litiere', 'humifere', 'accumulation', 'alteree', 'mere'];

export const geneseSol5e: DefinitionExperience<Genese, ResultatGenese, MesureGenese> = {
  id: 'genese-sol-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'genese-sol',
  modele: { id: 'genese-sol', version: '1.0.0', documentation: 'docs/lab/modeles/genese-sol.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L10',
  chapitreTitre: 'Leçon 10 · La genèse et l’évolution des sols',
  chapitreUrl: '/bibliotheque/5e/svt/l10-la-genese-et-l-evolution-des-sols',
  titre: 'De la roche nue au champ de mil : 20 000 ans d’un sol',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Au bord d’une route, une tranchée montre une terre sombre, puis une terre rouge, puis des morceaux de roche. D’où vient cette terre ? Et pourquoi certains champs en pente la perdent-ils en quelques dizaines d’années ?',
  objectifs: ['Expliquer comment une roche devient sable et argile.', 'Montrer le rôle des êtres vivants dans la formation de l’humus.', 'Suivre l’apparition des horizons au cours du temps.', 'Tester l’effet de la pluie, des plantes et de la pente en changeant un seul facteur à la fois.', 'Choisir des pratiques qui gardent la terre d’un champ.'],
  competences: ['Lire une profondeur sur une coupe graduée', 'Comparer un essai à un témoin', 'Ne changer qu’un facteur à la fois', 'Calculer un pourcentage et une durée'],
  prerequis: ['Les couches et les constituants du sol (leçon 9).', 'Les pourcentages simples.'],
  materiel: [
    { equipement: 'bloc-granite', quantite: 1, role: 'Bloc de roche soumis au chaud et au froid, à la pluie, aux racines.' },
    { equipement: 'sacs-litiere', quantite: 3, role: 'Sacs de 20 g de feuilles mortes, posés sur la terre et pesés chaque semaine.' },
    { equipement: 'bloc-genese', quantite: 1, role: 'Bloc de 1,50 m suivi pendant 20 000 ans.' },
    { equipement: 'blocs-compares', quantite: 2, role: 'Un témoin et un essai, dont on règle la pluie, la végétation et la pente.' },
    { equipement: 'champ-pente', quantite: 1, role: 'Champ de mil sur une pente de 8 %, avec un piquet gradué.' },
  ],
  securite: ['Ne t’approche pas du bord d’une tranchée ou d’une carrière : la terre peut s’effondrer.', 'Lave-toi les mains après avoir touché la terre ou des feuilles en décomposition.'],
  hypothese: { question: 'Combien de temps faut-il pour former 1 cm de sol ?', propositions: ['une saison des pluies', 'une dizaine d’années', 'un à plusieurs siècles', 'un million d’années'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cinq objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['bloc-granite', 'sacs-litiere', 'bloc-genese', 'blocs-compares', 'champ-pente'].every((x) => s.vus.includes(x)) },
    { id: 'roche', titre: 'Attaque la roche', consigne: 'Au poste « La roche », choisis un seul agent, avance jusqu’à 1 000 ans et enregistre. Recommence avec les trois agents réunis.', aide: 'Les agents sont le chaud et le froid, l’eau de pluie et les racines. Un deuxième appui retire un agent.', fait: (s) => [1, 3].every((n) => au(s, 'roche').some((d) => d.agents.length === n && d.ansRoche === 1000)) },
    { id: 'litiere', titre: 'Pèse les feuilles', consigne: 'Au poste « Les feuilles », laisse la terre à 60 % d’eau, avance jusqu’à la semaine 8, compare les trois sacs, puis enregistre.', aide: 'Touche un sac pour savoir quels êtres vivants peuvent y entrer.', fait: (s) => au(s, 'litiere').some((d) => d.semaines === 8 && d.humidite === 60) },
    { id: 'temps', titre: 'Regarde le sol se former', consigne: 'Au poste « Le sol se forme », lance le film accéléré. Touche chacune des cinq couches, puis enregistre à 0, à 1 000 et à 10 000 ans.', aide: 'Cinq couches : litière, horizon humifère, horizon d’accumulation, roche mère altérée, roche mère. La couche rouge n’apparaît qu’après 1 500 ans.', fait: (s) => COUCHES.every((c) => s.montage.vus.includes(c)) && [0, 1000, 10000].every((t) => au(s, 'temps').some((d) => d.ans === t)) },
    { id: 'facteurs', titre: 'Change un seul facteur', consigne: 'Au poste « Le milieu », reste à 10 000 ans. Change un seul facteur de l’essai et enregistre. Reviens « Comme le témoin », change un autre facteur et enregistre.', aide: 'Si deux facteurs changent en même temps, on ne sait pas lequel agit.', fait: (s) => new Set(au(s, 'facteurs').filter((d) => d.ecarts.length === 1 && d.ans === 10000).map((d) => d.ecarts[0])).size >= 2 },
    { id: 'champ', titre: 'Protège le champ', consigne: 'Au poste « Le champ », avance de 50 ans sans protection et enregistre. Ajoute ensuite au moins deux pratiques, avance encore de 50 ans et enregistre.', aide: 'Changer une pratique remet le champ à l’année 0. Compare toujours la même durée.', fait: (s) => au(s, 'proteger').some((d) => d.annees === 50 && !d.pratiques.length) && au(s, 'proteger').some((d) => d.annees === 50 && d.pratiques.length >= 2) },
    { id: 'bilan', titre: 'Fais le bilan', consigne: 'Touche « Faire le bilan », réponds aux quatre questions, puis enregistre.', aide: 'En cas d’erreur, un message te dit quel essai refaire.', fait: (s) => tableauJuste(s.montage) && mesures(s).some((d) => d.tableauJuste) },
  ],
  questions: [
    { id: 'q1', question: 'Quel agent transforme certains minéraux de la roche en argile ?', type: 'choix', options: ['le chaud et le froid', 'l’eau', 'le vent'], correct: 1, explication: 'L’eau attaque lentement des minéraux du granite et les change en argile. Le chaud et le froid fendent la roche sans la transformer.' },
    { id: 'q2', question: 'Un sac contenait 20 g de feuilles. Il en reste 8 g. Quel pourcentage des feuilles a été décomposé ?', type: 'nombre', unite: '%', tolerance: 0, attendu: () => 60, explication: '20 − 8 = 12 : 12 g ont disparu, et 12 ÷ 20 = 0,6, soit 60 %.' },
    { id: 'q3', question: 'Pourquoi les feuilles changent-elles à peine sur la terre stérilisée ?', type: 'choix', options: ['la terre est trop froide', 'il n’y a aucun être vivant pour les décomposer', 'les feuilles sont trop grandes'], correct: 1, explication: 'Ce sont les animaux du sol, les champignons et les bactéries qui décomposent les feuilles.' },
    { id: 'q4', question: 'Un champ nu perd 0,3 cm de terre par an. Combien d’années faut-il pour perdre 15 cm ?', type: 'nombre', unite: 'ans', tolerance: 0, attendu: () => 50, explication: '15 ÷ 0,3 = 50 : cinquante ans suffisent.' },
    { id: 'q5', question: 'La nature refait 1 cm de sol en 2 siècles. Combien d’années lui faut-il pour refaire ces 15 cm ?', type: 'nombre', unite: 'ans', tolerance: 0, attendu: () => 3000, explication: '15 × 200 = 3 000 : la terre perdue en 50 ans demande 3 000 ans.' },
  ],
  conclusionAttendue: 'Un sol naît d’une roche. Le chaud et le froid, l’eau et les racines la fendent et la transforment en sable et en argile. Des mousses, puis des plantes s’installent. Les animaux du sol, les champignons et les bactéries décomposent leurs restes et forment l’humus. L’eau de pluie entraîne l’argile et le fer vers le bas : des horizons apparaissent. Cette formation demande des milliers d’années. Elle dépend de la pluie, des plantes, de la pente et de la durée. Sur une pente nue, l’eau emporte la terre bien plus vite qu’elle ne se forme. La paille, les cordons de pierres, les arbres et le compost la protègent.',
  defis: [
    {
      id: 'cinquante-centimetres',
      titre: 'Un sol de 50 cm',
      enonce: 'Le climat devient plus sec. Garde la pente et la végétation du témoin, et règle seulement la pluie pour obtenir 50 cm de sol, à 1 cm près, au bout de 10 000 ans. Enregistre au poste « Le milieu ».',
      reussi: (s) => (au(s, 'facteurs').some((d) => d.ans === 10000 && d.ecarts.length === 1 && d.ecarts[0] === 'pluie' && Math.abs(d.essai.epaisseur - 50) <= 1) ? { ok: true, message: 'Bravo : avec moins de pluie, la roche s’altère moins vite et le sol reste plus mince.' } : { ok: false, message: 'Le témoin reçoit 800 mm et atteint 62 cm. Faut-il plus ou moins de pluie ? Vérifie aussi que tu es bien à 10 000 ans.' }),
    },
    {
      id: 'pente-forte',
      titre: 'Sauver la pente',
      enonce: 'Sur une pente de 30 % qui reçoit 800 mm de pluie, forme un sol d’au moins 45 cm en 10 000 ans. Enregistre au poste « Le milieu ».',
      reussi: (s) => (au(s, 'facteurs').some((d) => d.ans === 10000 && d.milieu.pente === 30 && d.milieu.pluie === 800 && d.essai.epaisseur >= 45) ? { ok: true, message: 'Bravo : quand les plantes couvrent toute la pente, leurs racines retiennent la terre.' } : { ok: false, message: 'Sur une forte pente, l’eau emporte la terre. Qu’est-ce qui peut la retenir ?' }),
    },
    {
      id: 'champ-siecle',
      titre: 'Un siècle sans perdre sa terre',
      enonce: 'Choisis trois pratiques, pas une de plus. Après 100 ans, le champ doit avoir perdu moins de 5 cm de terre et contenir au moins 4 % d’humus. Enregistre au poste « Le champ ».',
      reussi: (s) => (au(s, 'proteger').some((d) => d.annees === 100 && d.pratiques.length <= 3 && d.champ.perdu < 5 && d.champ.humus >= 4) ? { ok: true, message: 'Bravo : la paille et les cordons gardent la terre, le compost garde l’humus.' } : { ok: false, message: 'Il faut à la fois freiner l’eau et remplacer l’humus. Compare l’effet de chaque pratique sur la terre perdue et sur l’humus.' }),
    },
  ],
  limites: [
    'Les vitesses de formation et d’érosion sont des exemples. Elles changent beaucoup d’un lieu, d’une roche et d’un climat à l’autre.',
    'Les 2 000 ans du bloc de granite sont accélérés : une grosse masse de roche peut résister bien plus longtemps.',
    'Le climat et la végétation restent les mêmes pendant 20 000 ans. En réalité, le climat du Sénégal a beaucoup changé.',
    'Sur les blocs, les plantes sont dessinées plus petites que nature. Sur le champ, la profondeur est agrandie.',
    'Le vent emporte aussi la terre des champs nus. Il n’est pas représenté ici.',
  ],
  pistesLibres: ['À quelle humidité les feuilles se décomposent-elles le plus vite ? Que se passe-t-il quand la terre est noyée ?', 'Sur une pente de 30 %, à partir de quelle végétation le sol commence-t-il à rester ?', 'Quelle pratique, seule, garde le plus de terre ? Et laquelle garde le plus d’humus ?', 'Dans un jardin, enterre à moitié un filet de feuilles mortes et pèse-le chaque semaine.', 'Cherche une tranchée visible depuis la route, sans t’en approcher, et dessine ses couches.'],
  exercicesComplementaires: [
    { titre: 'Les deux filets de Moussa', enonce: 'Moussa met 30 g de feuilles dans un filet à grosses mailles et 30 g dans un filet à mailles très fines. Après deux mois, il pèse 12 g dans le premier et 21 g dans le second. Calcule la part décomposée dans chaque filet et explique la différence.', reponse: 'Premier filet : 30 − 12 = 18 g décomposés, et 18 ÷ 30 = 0,6, soit 60 %. Second filet : 30 − 21 = 9 g décomposés, et 9 ÷ 30 = 0,3, soit 30 %. Les vers et les cloportes n’entrent que dans le premier filet. Ils découpent les feuilles et facilitent le travail des champignons et des bactéries.' },
    { titre: 'Le piquet d’Awa', enonce: 'Awa plante un piquet gradué dans un champ nu en pente. En 10 ans, la surface baisse de 3 cm. La couche sombre mesure 24 cm. Dans combien d’années aura-t-elle disparu, si rien ne change ? Que peut faire Awa ?', reponse: 'Le champ perd 3 ÷ 10 = 0,3 cm par an, et 24 ÷ 0,3 = 80 : la couche sombre aura disparu en 80 ans. Awa peut couvrir le sol de paille, poser des cordons de pierres en travers de la pente, garder des arbres et apporter du compost.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    const sacs = (d: MesureGenese) => SACS.map((x) => `${x.nom.toLowerCase()} ${fr(d.sacs[x.id])} g`).join(', ');
    return {
      colonnes: ['n°', 'Poste', 'Réglage', 'Durée', 'Mesure'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(4).fill('—')];
        if (d.poste === 'roche') return [String(m.n), 'roche', d.agents.map((a) => AGENTS.find((x) => x.id === a)!.nom.toLowerCase()).join(' + ') || 'aucun agent', `${fr(d.ansRoche)} ans`, `blocs ${fr(Math.round(d.roche.blocs))} %, sable ${fr(Math.round(d.roche.sable))} %, argile ${fr(Math.round(d.roche.argile))} %`];
        if (d.poste === 'litiere') return [String(m.n), 'feuilles', `terre à ${d.humidite} % d’eau`, `${d.semaines} semaines`, sacs(d)];
        if (d.poste === 'temps') return [String(m.n), 'formation', d.horizons.map((h) => HORIZONS[h].nom.toLowerCase()).join(', '), `${fr(d.ans)} ans`, `${fr(Math.round(d.temoin.epaisseur))} cm de sol`];
        if (d.poste === 'facteurs') return [String(m.n), 'milieu', `pluie ${fr(d.milieu.pluie)} mm, végétation ${d.milieu.vegetation} %, pente ${d.milieu.pente} %`, `${fr(d.ans)} ans`, `essai ${fr(Math.round(d.essai.epaisseur))} cm, témoin ${fr(Math.round(d.temoin.epaisseur))} cm`];
        return [String(m.n), 'champ', d.pratiques.map((p) => PRATIQUES.find((x) => x.id === p)!.nom.toLowerCase()).join(' + ') || 'sol nu', `${d.annees} ans`, `${fr(d.champ.perdu)} cm perdus, humus ${fr(d.champ.humus)} %`];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const f = l.filter((d) => d.poste === 'litiere' && d.semaines > 0).at(-1);
        if (f) t.push(`À la semaine ${f.semaines}, il reste ${fr(f.sacs.large)} g de feuilles là où les animaux entrent, ${fr(f.sacs.fin)} g là où seuls les microbes agissent et ${fr(f.sacs.sterile)} g sans être vivant : ce sont bien les êtres vivants qui font l’humus.`);
        const e = l.filter((d) => d.poste === 'facteurs' && d.ecarts.length === 1 && d.ans > 0).at(-1);
        if (e) t.push(`Seul un facteur a changé (${{ pluie: 'la pluie', vegetation: 'la végétation', pente: 'la pente' }[e.ecarts[0]]}) : après ${fr(e.ans)} ans, l’essai mesure ${fr(Math.round(e.essai.epaisseur))} cm et le témoin ${fr(Math.round(e.temoin.epaisseur))} cm. La différence vient de ce facteur.`);
        const c = l.filter((d) => d.poste === 'proteger' && d.pratiques.length > 0 && d.annees > 0).at(-1);
        if (c) t.push(`En ${c.annees} ans, le champ protégé perd ${fr(c.champ.perdu)} cm sur ses ${CHAMP.epaisseur} cm de sol, contre ${fr(c.champNu.perdu)} cm sans protection.`);
        return t;
      })(),
    };
  },
  montageInitial: () => geneseInitiale(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
