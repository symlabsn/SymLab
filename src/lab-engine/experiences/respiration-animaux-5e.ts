/**
 * SVT 5e, leçon 5 « La respiration chez les animaux : adaptation aux différents milieux ».
 * Atelier : suivre le dioxygène dans six animaux transparents, compter leurs mouvements
 * respiratoires, régler une surface d'échange géante, mesurer dans une enceinte fermée. Contenu
 * original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { ANIMAUX, INFO, INFO_CONTENU, INFO_SURFACE, NOM_ORGANE, ficheJuste, respirationInitiale, rythmeNote, trajetComplet, type Animal, type Respiration, type Surface } from '../models/respiration/modele';
import type { MesureRespiration, ResultatRespiration } from '../models/respiration/moteur';

type Etat = EtatSession<Respiration, ResultatRespiration, MesureRespiration>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureRespiration => !!d);
const surfaces = (s: Etat, x: Surface) => mesures(s).filter((d) => d.poste === 'surfaces' && d.surface === x);
const enceintes = (s: Etat) => mesures(s).filter((d) => d.poste === 'enceinte');
const suivis = (s: Etat, ...l: Animal[]) => l.every((a) => trajetComplet(s.montage, a) && ficheJuste(s.montage, a));
const fr = (x: number) => String(x).replace('.', ',');
/** Rythmes justes du tilapia, par température. */
const ouies = (s: Etat) => Object.keys(s.montage.comptes).filter((k) => k.startsWith('tilapia-')).map((k) => ({ t: Number(k.split('-')[1]), n: rythmeNote(s.montage, k) })).filter((x) => x.n !== null);
const normal = (d: MesureRespiration) => d.reglage.milieu === INFO_SURFACE[d.surface].milieux[0];

export const respirationAnimaux5e: DefinitionExperience<Respiration, ResultatRespiration, MesureRespiration> = {
  id: 'respiration-animaux-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'respiration-animale',
  modele: { id: 'respiration-animale', version: '1.0.0', documentation: 'docs/lab/modeles/respiration.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L5',
  chapitreTitre: 'Leçon 5 · La respiration chez les animaux',
  chapitreUrl: '/bibliotheque/5e/svt/l5-la-respiration-chez-les-animaux-adaptation-aux-differents-milieux',
  titre: 'Respirer dans l’air, dans l’eau, dans la terre',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment des animaux aussi différents qu’un enfant, un tilapia, un criquet et un ver de terre prennent-ils le dioxygène de leur milieu ?',
  objectifs: ['Suivre le trajet du dioxygène, du milieu jusqu’aux organes.', 'Identifier poumons, branchies, trachées et peau, et le milieu où ils fonctionnent.', 'Montrer par une mesure et un témoin que les animaux prennent du dioxygène et rejettent du dioxyde de carbone.', 'Expliquer ce qui rend une surface d’échange efficace.'],
  competences: ['Observer et légender un modèle anatomique', 'Compter et calculer un rythme par minute', 'Comparer une expérience à son témoin', 'Faire varier un seul facteur à la fois'],
  prerequis: ['La respiration échange du dioxygène et du dioxyde de carbone.', 'Les êtres vivants et leur milieu (SVT 6e).'],
  materiel: [
    { equipement: 'animaux-transparents', quantite: 6, role: 'Enfant, pigeon, grenouille, tilapia, criquet, ver de terre.' },
    { equipement: 'fiche-respiration', quantite: 1, role: 'Noter l’organe respiratoire de chaque animal.' },
    { equipement: 'compteur-souffle', quantite: 1, role: 'Compter les mouvements pendant 15 secondes.' },
    { equipement: 'surfaces-geantes', quantite: 4, role: 'Branchie, alvéoles, trachées et peau du ver, très agrandies.' },
    { equipement: 'enceinte-respiration', quantite: 1, role: 'Bocal ou aquarium fermé, avec son témoin, deux sondes et un indicateur.' },
  ],
  securite: ['En classe : ne laisse pas un animal enfermé longtemps, remets-le dans son milieu dès la mesure finie.', 'Ne sors pas un poisson de l’eau : la maquette suffit pour voir ce qui se passe.', 'Ne bloque pas ta respiration pour essayer. En cas d’asthme ou de malaise, ne fais pas la course.', 'L’eau de chaux est irritante : lunettes, et on n’aspire jamais dans la paille.'],
  hypothese: { question: 'Où le dioxygène entre-t-il dans le corps d’un criquet ?', propositions: ['par la bouche, puis des poumons', 'par de petits trous sur les côtés du corps', 'par les antennes'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cinq objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['animaux-transparents', 'fiche-respiration', 'compteur-souffle', 'surfaces-geantes', 'enceinte-respiration'].every((x) => s.vus.includes(x)) },
    { id: 'trois', titre: 'Suis le dioxygène', consigne: 'Pour l’enfant, le tilapia et le criquet : touche, dans l’ordre, les lieux que traverse le dioxygène. Note ensuite l’organe respiratoire sur la fiche.', aide: 'Commence par l’entrée. Certains lieux sont des pièges : lis l’explication et essaie encore.', fait: (s) => suivis(s, 'enfant', 'tilapia', 'criquet') },
    { id: 'autres', titre: 'Trois autres façons de faire', consigne: 'Fais de même pour le pigeon, la grenouille et le ver de terre.', aide: 'Le ver n’a ni poumons, ni branchies, ni trachées.', fait: (s) => suivis(s, ...ANIMAUX) },
    { id: 'rythme', titre: 'Compte les mouvements', consigne: 'Compte pendant 15 secondes les mouvements de l’enfant au repos, puis après une course. Compte ensuite ceux du tilapia dans une eau à 22 °C ou moins, puis à 32 °C ou plus.', aide: 'Touche « + 1 » à chaque mouvement. Pour le tilapia, ralentis l’image avec la commande de vitesse.', fait: (s) => ['enfant-repos', 'enfant-effort'].every((k) => rythmeNote(s.montage, k) !== null) && ouies(s).some((x) => x.t <= 22) && ouies(s).some((x) => x.t >= 32) },
    { id: 'preuve', titre: 'La preuve par la mesure', consigne: 'Au poste « Enceinte », enferme les criquets et laisse passer au moins 2 heures. Compare avec le témoin et enregistre. Recommence avec le tilapia.', aide: 'Le témoin est la même enceinte, sans animal. Regarde les deux sondes et l’indicateur.', fait: (s) => (['criquets', 'tilapia'] as const).every((c) => enceintes(s).some((d) => d.contenu === c && d.minutes >= 120)) },
    { id: 'milieu', titre: 'Chaque organe dans son milieu', consigne: 'Au poste « Surfaces d’échange », enregistre la branchie dans l’eau, puis hors de l’eau. Fais de même pour les alvéoles : dans l’air, puis remplies d’eau.', aide: 'Ne change que le milieu ; laisse les autres réglages au maximum.', fait: (s) => (['branchie', 'alveole'] as const).every((x) => surfaces(s, x).some((d) => normal(d) && d.passage >= 90) && surfaces(s, x).some((d) => !normal(d))) },
    { id: 'facteurs', titre: 'Une bonne surface d’échange', consigne: 'Choisis une surface dans son milieu normal. Enregistre trois essais où un seul réglage a changé : moins de surface, paroi plus épaisse, puis milieu moins renouvelé.', aide: '« Tout remettre » redonne les réglages normaux entre deux essais.', fait: (s) => (['branchie', 'alveole', 'trachee', 'peau'] as const).some((x) => { const l = surfaces(s, x).filter(normal).map((d) => d.reglage); return l.some((r) => r.replis <= 50 && r.epaisseur === 1 && r.courant === 100) && l.some((r) => r.replis === 100 && r.epaisseur >= 2 && r.courant === 100) && l.some((r) => r.replis === 100 && r.epaisseur === 1 && r.courant <= 50); }) },
  ],
  questions: [
    { id: 'q1', question: 'Chez quel animal le dioxygène arrive-t-il aux organes sans passer par le sang ?', type: 'choix', options: ['le tilapia', 'le criquet', 'le ver de terre'], correct: 1, explication: 'Les trachées du criquet se ramifient jusqu’aux organes : l’air y va directement.' },
    { id: 'q2', question: 'Tu comptes 7 mouvements en 15 secondes chez un pigeon. Quel est son rythme par minute ?', type: 'nombre', unite: 'mouvements par minute', tolerance: 0, attendu: () => 28, explication: '7 × 4 = 28, car une minute contient quatre fois 15 secondes.' },
    { id: 'q3', question: 'Pourquoi faut-il une enceinte témoin, sans animal ?', type: 'choix', options: ['pour montrer que ce sont bien les animaux qui changent l’air ou l’eau', 'pour garder les animaux au calme', 'pour chauffer l’enceinte'], correct: 0, explication: 'Tout est pareil sauf la présence des animaux : la différence vient donc d’eux.' },
    { id: 'q4', question: 'Pourquoi le tilapia bat-il plus vite des ouïes dans une eau chaude ?', type: 'choix', options: ['il a peur', 'l’eau chaude contient moins de dioxygène et son corps en consomme plus', 'l’eau chaude contient plus de dioxygène'], correct: 1, explication: 'Il faut faire passer plus d’eau sur les branchies pour trouver assez de dioxygène.' },
    { id: 'q5', question: 'Quelle surface laisse passer le plus de dioxygène ?', type: 'choix', options: ['petite, épaisse et sèche', 'grande, mince, humide et bien ventilée', 'grande, épaisse et immobile'], correct: 1, explication: 'Une grande surface, une paroi très mince, de l’humidité et un milieu renouvelé : c’est commun à tous les organes respiratoires.' },
  ],
  conclusionAttendue: 'Tous les animaux prennent du dioxygène dans leur milieu et rejettent du dioxyde de carbone : dans une enceinte fermée, le dioxygène baisse et le dioxyde de carbone augmente, ce qui n’arrive pas dans le témoin. Les poumons (enfant, pigeon, grenouille) et les trachées (criquet) fonctionnent dans l’air ; les branchies (tilapia) dans l’eau ; la peau humide du ver de terre prend le dioxygène de l’air du sol. Le sang transporte le dioxygène, sauf chez les insectes, où les trachées vont jusqu’aux organes. Ces surfaces d’échange se ressemblent : elles sont grandes, très minces, humides, et le milieu y est renouvelé. Hors de son milieu, un organe respiratoire ne fonctionne presque plus.',
  defis: [
    {
      id: 'aquarium',
      titre: 'Un aquarium confortable',
      enonce: 'Trouve une température où l’eau contient au moins 8 mg de dioxygène par litre et où tu comptes plus de 100 battements d’ouïes par minute. Fais le comptage, puis enregistre.',
      reussi: (s) => (mesures(s).some((d) => d.poste === 'animaux' && d.animal === 'tilapia' && d.rythme !== null && d.rythme > 100 && d.temperature >= 24 && d.temperature <= 26) ? { ok: true, message: 'Bravo : vers 25 °C, l’eau contient encore plus de 8 mg/L et le tilapia est actif.' } : { ok: false, message: 'Plus l’eau est chaude, plus les ouïes battent vite, mais moins il y a de dioxygène. Cherche entre les deux, puis compte pendant 15 secondes.' }),
    },
    {
      id: 'epais',
      titre: 'La paroi épaissie',
      enonce: 'Une maladie a rendu la paroi des alvéoles trois fois plus épaisse. Au mieux, quelle part du dioxygène passe encore dans l’air ? Règle la maquette et enregistre ce maximum.',
      reussi: (s) => (surfaces(s, 'alveole').some((d) => d.reglage.epaisseur === 3 && normal(d) && d.reglage.replis === 100 && d.reglage.courant === 100) ? { ok: true, message: 'Bravo : 33 %, même avec toutes les alvéoles ouvertes et un air bien renouvelé. L’épaisseur compte beaucoup.' } : { ok: false, message: 'Épaisseur × 3, dans l’air ; puis cherche les réglages qui laissent passer le plus de dioxygène.' }),
    },
    {
      id: 'mare',
      titre: 'La mare qui chauffe',
      enonce: 'Dans l’aquarium fermé, trouve une température où le tilapia fait descendre le dioxygène sous 5 mg/L en 1 heure et demie ou moins. Enregistre, puis pense à aérer.',
      reussi: (s) => (enceintes(s).some((d) => d.contenu === 'tilapia' && d.minutes <= 90 && d.enceinte.o2 < 5) ? { ok: true, message: 'Bravo : eau chaude, moins de dioxygène au départ et un poisson qui en consomme plus. C’est le danger des petites mares en saison chaude.' } : { ok: false, message: 'Chauffe l’eau, puis laisse passer 30 minutes à la fois en regardant la sonde.' }),
    },
  ],
  limites: [
    'Les animaux et leurs organes sont simplifiés et mis à la même taille ; le criquet et le ver sont très agrandis.',
    'Les billes bleues et grises représentent le dioxygène et le dioxyde de carbone : en vrai, ces gaz sont invisibles.',
    'Les rythmes sont des exemples pour un animal calme ; ils changent selon la taille, l’âge et la température.',
    'Le pourcentage des surfaces d’échange compare des réglages ; ce n’est pas une mesure sur un vrai organe.',
    'La grenouille respire aussi beaucoup par la peau : la part de chaque voie n’est pas calculée.',
    'Dans l’enceinte, la consommation est supposée constante.',
  ],
  pistesLibres: ['Que devient le passage quand la branchie est hors de l’eau, même avec tous les autres réglages au maximum ?', 'Combien de temps faut-il aux vers pour faire baisser le dioxygène autant que les criquets ?', 'À partir de quelle température l’eau contient-elle moins de 7 mg de dioxygène par litre ?'],
  exercicesComplementaires: [
    { titre: 'Le dauphin', enonce: 'Le dauphin vit dans l’eau mais remonte souvent à la surface. Quel organe respiratoire a-t-il ? Que lui arriverait-il s’il restait coincé sous un filet ?', reponse: 'Il a des poumons : il prend le dioxygène de l’air. Coincé sous l’eau, il ne pourrait plus respirer et mourrait.' },
    { titre: 'Dans l’air ou dans l’eau', enonce: 'À 25 °C, un litre d’air contient environ 274 mg de dioxygène et un litre d’eau environ 8,3 mg. Combien de fois plus l’air en contient-il ?', reponse: 'Environ 33 fois plus. C’est pourquoi un poisson fait passer sans arrêt de l’eau sur ses branchies.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Sujet', 'Conditions', 'Mesure', 'Témoin ou organe'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(5).fill('—')];
        if (d.poste === 'surfaces') return [String(m.n), 'surfaces', INFO_SURFACE[d.surface].nom, `${d.reglage.milieu}, surface ${d.reglage.replis} %, épaisseur × ${d.reglage.epaisseur}, renouvellement ${d.reglage.courant} %`, `${d.passage} % du maximum`, '—'];
        if (d.poste === 'enceinte') {
          const u = INFO_CONTENU[d.contenu].milieu === 'air' ? '%' : 'mg/L';
          return [String(m.n), 'enceinte', INFO_CONTENU[d.contenu].nom, `${d.minutes} min${u === '%' ? '' : `, ${d.temperature} °C`}`, `O₂ ${fr(d.enceinte.o2)} ${u} ; CO₂ ${u === '%' ? '' : '+ '}${fr(d.enceinte.co2)} ${u}`, `O₂ ${fr(d.temoin.o2)} ${u}`];
        }
        return [String(m.n), 'animaux', INFO[d.animal].nom, d.animal === 'tilapia' ? `eau à ${d.temperature} °C` : d.animal === 'enfant' ? (d.effort ? 'après une course' : 'au repos') : 'au repos', d.rythme ? `${d.rythme} mouvements par minute` : 'rythme non compté', d.organe ? NOM_ORGANE[d.organe] : 'à noter'];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const e = l.filter((d) => d.poste === 'enceinte' && d.minutes >= 60).at(-1);
        if (e) {
          const u = INFO_CONTENU[e.contenu].milieu === 'air' ? '%' : 'mg/L';
          t.push(`Avec ${INFO_CONTENU[e.contenu].nom}, le dioxygène passe à ${fr(e.enceinte.o2)} ${u} en ${e.minutes} minutes ; dans le témoin il reste à ${fr(e.temoin.o2)} ${u}.`);
        }
        const h = l.find((d) => d.poste === 'surfaces' && !normal(d));
        if (h) t.push(`${INFO_SURFACE[h.surface].nom} hors de son milieu : ${h.passage} % seulement du dioxygène maximal passe encore.`);
        return t;
      })(),
    };
  },
  montageInitial: () => respirationInitiale(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
