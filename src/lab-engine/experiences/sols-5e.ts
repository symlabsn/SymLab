/**
 * SVT 5e, leçon 9 « Les sols, diversité et importance ».
 * Atelier : observer les couches de trois sols, séparer leurs grains, composer et rouler une terre,
 * comparer l'infiltration, remplir un tableau de comparaison. Contenu original SymLab, à relire par un
 * professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { IDS_SOLS, INSTANTS_BOCAL, SOLS, TOUCHERS, solsInitiaux, tableauJuste, vusDuSol, type Sols } from '../models/sols/modele';
import type { MesureSols, ResultatSols } from '../models/sols/moteur';

type Etat = EtatSession<Sols, ResultatSols, MesureSols>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureSols => !!d);
const au = (s: Etat, p: MesureSols['poste']) => mesures(s).filter((d) => d.poste === p);
const fr = (x: number) => x.toLocaleString('fr-FR');
const pres = (a: number, b: number, e: number) => Math.abs(a - b) <= e;

export const sols5e: DefinitionExperience<Sols, ResultatSols, MesureSols> = {
  id: 'sols-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'diversite-sols',
  modele: { id: 'diversite-sols', version: '1.0.0', documentation: 'docs/lab/modeles/sols.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L9',
  chapitreTitre: 'Leçon 9 · Les sols, diversité et importance',
  chapitreUrl: '/bibliotheque/5e/svt/l9-les-sols-diversite-et-importance',
  titre: 'Trois sols du Sénégal sous la loupe',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Dans le bassin arachidier, on sème le mil. Dans les cuvettes de la vallée du fleuve, on repique le riz. Dans les Niayes, on fait pousser des salades. Qu’est-ce qui change d’un sol à l’autre ?',
  objectifs: ['Reconnaître les couches d’un sol sur une coupe.', 'Séparer les constituants minéraux d’une terre.', 'Relier le toucher d’une terre à sa part d’argile.', 'Comparer la façon dont l’eau traverse trois sols.', 'Choisir une culture adaptée à un sol.'],
  competences: ['Observer une coupe et lire une profondeur', 'Lire une épaisseur en millimètres et un volume en millilitres', 'Comparer des résultats obtenus avec la même quantité d’eau', 'Remplir un tableau de comparaison'],
  prerequis: ['Lire une règle et un récipient gradué.', 'Les pourcentages simples.'],
  materiel: [
    { equipement: 'bloc-sol', quantite: 3, role: 'Blocs de 1,50 m de profondeur : dior, hollaldé, terre des Niayes.' },
    { equipement: 'bocaux-sols', quantite: 4, role: 'Bocaux d’eau et de terre à agiter, avec une règle en millimètres.' },
    { equipement: 'cube-terre', quantite: 1, role: 'Terre très grossie et terre mouillée à rouler.' },
    { equipement: 'colonnes-sols', quantite: 4, role: 'Colonnes de 500 g de terre sèche au-dessus de béchers de 250 mL.' },
  ],
  securite: ['Ne descends jamais dans une fosse ou un puits : la terre peut s’effondrer.', 'Lave-toi les mains après avoir touché la terre.', 'Ferme bien le bocal avant de l’agiter et essuie l’eau renversée.'],
  hypothese: { question: 'Quel sol laisse passer l’eau le plus vite ?', propositions: ['le sol sableux', 'le sol argileux', 'la terre noire, riche en humus', 'les trois, à la même vitesse'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les quatre objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['bloc-sol', 'bocaux-sols', 'cube-terre', 'colonnes-sols'].every((x) => s.vus.includes(x)) },
    { id: 'profils', titre: 'Observe les couches', consigne: 'Au poste « Les profils », touche les trois couches de chaque sol. Enregistre une mesure pour chaque sol, quand ses trois couches sont vues.', aide: 'Il y a trois boutons : Sol dior, Sol hollaldé, Sol des Niayes. « Voir l’eau » et « Voir l’humus » colorent les couches.', fait: (s) => IDS_SOLS.every((id) => vusDuSol(s.montage, id) === 3 && au(s, 'profil').some((d) => d.sol === id && d.horizonsVus === 3)) },
    { id: 'bocaux', titre: 'Sépare les grains', consigne: 'Au poste « Les bocaux », agite, puis laisse reposer. Enregistre après 5 secondes, après 30 minutes et après 2 jours.', aide: '« Laisser reposer » avance d’un repère de temps à chaque fois.', fait: (s) => [1, 4, 7].every((i) => au(s, 'bocal').some((d) => d.instant === i)) },
    { id: 'toucher', titre: 'Roule la terre', consigne: 'Au poste « La texture », compose une terre qui s’effrite et enregistre. Compose ensuite une terre qui forme un anneau et enregistre.', aide: 'C’est la part d’argile qui fait tenir la terre.', fait: (s) => (['coule', 'anneau'] as const).every((t) => au(s, 'texture').some((d) => d.toucher === t)) },
    { id: 'eau', titre: 'Fais passer l’eau', consigne: 'Au poste « L’infiltration », verse l’eau. Enregistre après 10 minutes, puis après 1 heure.', aide: '« Attendre » avance dans le temps. Le tableau des mesures donne l’eau en surface, dans la terre et dans le bécher.', fait: (s) => [10, 60].every((t) => au(s, 'eau').some((d) => d.verse && d.minutes === t)) },
    { id: 'tableau', titre: 'Compare les trois sols', consigne: 'Touche « Comparer les sols », complète les douze cases, puis enregistre.', aide: 'Une case fausse devient rouge et un message te dit où regarder.', fait: (s) => tableauJuste(s.montage) && mesures(s).some((d) => d.tableauJuste) },
  ],
  questions: [
    { id: 'q1', question: 'Dans le bocal, quels grains se déposent les premiers ?', type: 'choix', options: ['les argiles', 'les limons', 'les sables'], correct: 2, explication: 'Les grains les plus gros tombent le plus vite : les sables sont au fond en quelques secondes.' },
    { id: 'q2', question: 'Après 2 jours, le dépôt total mesure 40 mm et la couche de sable 28 mm. Quel est le pourcentage de sable ?', type: 'nombre', unite: '%', tolerance: 0, attendu: () => 70, explication: '28 ÷ 40 = 0,7 : la terre contient 70 % de sable.' },
    { id: 'q3', question: 'On verse 250 mL d’eau. À la fin, 188 mL sont dans le bécher. Quel volume d’eau la terre a-t-elle gardé ?', type: 'nombre', unite: 'mL', tolerance: 0, attendu: () => 62, explication: '250 − 188 = 62 : la terre garde 62 mL. C’est peu : ce sol est sableux.' },
    { id: 'q4', question: 'Pourquoi cultive-t-on le riz sur le hollaldé ?', type: 'choix', options: ['parce que l’eau y reste longtemps en surface', 'parce que l’eau le traverse très vite', 'parce qu’il ne contient pas d’argile'], correct: 0, explication: 'L’argile laisse passer l’eau très lentement : la rizière garde son eau.' },
    { id: 'q5', question: 'Comment aider un sol dior à garder l’eau ?', type: 'choix', options: ['en lui ajoutant du sable', 'en lui ajoutant du compost', 'en brûlant les restes de récolte'], correct: 1, explication: 'Le compost apporte de l’humus, qui garde l’eau et nourrit les plantes.' },
  ],
  conclusionAttendue: 'Un sol est formé de couches. La couche de surface contient le plus d’humus et de racines. La terre contient des sables, des limons et des argiles, qui se déposent dans l’eau du plus gros au plus fin. Le sol dior est sableux : mouillé, il s’effrite, l’eau le traverse très vite et il en garde peu ; on y cultive le mil et l’arachide. Le sol hollaldé est argileux : il se modèle, se fend en séchant et laisse passer l’eau très lentement ; on y cultive le riz. La terre noire des Niayes est riche en humus : elle garde l’eau et nourrit les légumes. Ajouter du compost à un sol sableux l’aide à garder l’eau.',
  defis: [
    {
      id: 'cent-millilitres',
      titre: '100 mL dans le bécher',
      enonce: 'Compose un mélange qui laisse passer 100 mL d’eau sur les 250 mL versés, à 2 mL près. Attends la fin de l’écoulement, puis enregistre au poste « L’infiltration ».',
      reussi: (s) => (au(s, 'eau').some((d) => d.verse && d.finie.melange && pres(d.becher.melange, 100, 2)) ? { ok: true, message: 'Bravo : ta terre garde 150 mL. Argile et humus gardent l’eau, et il y a plusieurs bonnes recettes.' } : { ok: false, message: 'Il faut que ta terre garde 150 mL. Trop d’eau dans le bécher ? Ajoute de l’argile ou de l’humus. Attends que l’eau de surface ait disparu.' }),
    },
    {
      id: 'maraicher',
      titre: 'La terre du maraîcher',
      enonce: 'Compose un mélange qui garde au moins 150 mL d’eau et qui a fini de couler en 15 minutes. Enregistre-le à 15 minutes, au poste « L’infiltration ».',
      reussi: (s) => (au(s, 'eau').some((d) => d.verse && d.minutes <= 15 && d.finie.melange && d.retenue.melange >= 150) ? { ok: true, message: 'Bravo : beaucoup d’humus et peu d’argile. L’eau passe vite, mais la terre en garde assez.' } : { ok: false, message: 'L’argile garde l’eau, mais la ralentit. Quel autre constituant garde l’eau sans la bloquer ?' }),
    },
    {
      id: 'bocal-mystere',
      titre: 'Le bocal mystère',
      enonce: 'Après 2 jours, un bocal montre 20 mm de sable, 10 mm de limon et 10 mm d’argile. Retrouve cette terre avec ton mélange, puis enregistre-la au poste « Les bocaux », après 2 jours.',
      reussi: (s) => (au(s, 'bocal').some((d) => d.instant === 7 && pres(d.bocaux.melange.sable, 20, 0.1) && pres(d.bocaux.melange.argile, 10, 0.1)) ? { ok: true, message: 'Bravo : 50 % de sable, 25 % de limon et 25 % d’argile.' } : { ok: false, message: 'Le dépôt total mesure 40 mm. Quelle part du dépôt le sable occupe-t-il ? Règle ensuite l’argile de la même façon.' }),
    },
  ],
  limites: [
    'Les compositions, les couleurs et les épaisseurs des couches sont des exemples. Un même type de sol change d’un champ à l’autre.',
    'Les formules de l’infiltration sont simples : elles respectent l’ordre des sols, pas des valeurs mesurées. Un vrai hollaldé fendillé laisse d’abord entrer l’eau par ses fentes.',
    'Dans les bocaux, chaque famille de grains tombe à une seule vitesse, et les couches ont des limites nettes.',
    'Sur la terre très grossie, les limons et surtout les argiles sont dessinés bien plus gros qu’en réalité, à côté des sables.',
    'La profondeur de la nappe des Niayes change avec le lieu et la saison.',
  ],
  pistesLibres: ['Ajoute 2 %, 5 %, puis 10 % d’humus à une terre très sableuse. De combien change l’eau gardée ?', 'Quelle part d’argile faut-il au minimum pour faire un anneau ?', 'Une terre faite seulement de limon : comment se comporte-t-elle au toucher, puis sous l’eau ?', 'Avec un adulte, ramasse une poignée de terre près de chez toi, mouille-la et roule-la. Est-ce plutôt un sol sableux ou argileux ?', 'Fais l’expérience du bocal avec cette terre et attends deux jours.'],
  exercicesComplementaires: [
    { titre: 'La terre d’Aminata', enonce: 'Aminata laisse reposer un bocal pendant deux jours. Elle mesure 36 mm de sable, 9 mm de limon et 15 mm d’argile. Calcule la part de chaque constituant. Peut-elle rouler un boudin avec cette terre ?', reponse: 'Dépôt total : 36 + 9 + 15 = 60 mm. Sable : 36 ÷ 60 = 0,6, soit 60 %. Limon : 15 %. Argile : 25 %. Avec 25 % d’argile, elle peut rouler un boudin, mais il casse quand on le courbe.' },
    { titre: 'Deux arrosoirs', enonce: 'Un maraîcher verse 10 L d’eau sur une planche de sol dior et 10 L sur une planche de terre noire. Le lendemain, une seule planche est encore humide. Laquelle ? Que peut-il faire pour l’autre ?', reponse: 'La terre noire est encore humide : son humus garde l’eau. Sur le sol dior, l’eau est descendue trop bas pour les racines. Il peut y ajouter du compost, couvrir le sol de paille et arroser moins à la fois mais plus souvent.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Réglage', 'Observation', 'Mesure'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(4).fill('—')];
        if (d.poste === 'profil') return [String(m.n), 'profil', SOLS[d.sol].nom.toLowerCase(), `sol ${SOLS[d.sol].type}`, `${d.horizonsVus} couches vues sur 3`];
        if (d.poste === 'bocal') {
          const b = d.bocaux[d.echantillon];
          return [String(m.n), 'bocaux', INSTANTS_BOCAL[d.instant].nom, `eau ${b.trouble > 0.05 ? 'trouble' : 'claire'}`, `sable ${fr(b.sable)} mm, limon ${fr(b.limon)} mm, argile ${fr(b.argile)} mm`];
        }
        if (d.poste === 'texture') return [String(m.n), 'texture', `sable ${d.terre.sable} %, limon ${d.terre.limon} %, argile ${d.terre.argile} %, humus ${d.terre.humus} %`, TOUCHERS[d.toucher].nom.toLowerCase(), `peut garder ${fr(Math.round(d.retenue[d.echantillon]))} mL`];
        return [String(m.n), 'infiltration', d.verse ? `après ${d.minutes} min` : 'eau non versée', 'eau recueillie', IDS_SOLS.map((id) => `${id === 'hollalde' ? 'hollaldé' : id} ${fr(Math.round(d.becher[id]))} mL`).join(', ')];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const b = l.filter((d) => d.poste === 'bocal' && d.instant === 7).at(-1);
        if (b) t.push(`Après 2 jours, le dépôt du hollaldé contient ${fr(b.bocaux.hollalde.argile)} mm d’argile sur 40 mm, celui du dior ${fr(b.bocaux.dior.argile)} mm : le premier est argileux, le second sableux.`);
        const e = l.filter((d) => d.poste === 'eau' && d.minutes === 10).at(-1);
        if (e) t.push(`Au bout de 10 minutes, ${fr(Math.round(e.becher.dior))} mL ont traversé le dior et ${fr(Math.round(e.becher.hollalde))} mL le hollaldé, avec la même quantité d’eau versée : le sable laisse passer l’eau bien plus vite que l’argile.`);
        const a = l.filter((d) => d.poste === 'texture' && d.toucher === 'anneau').at(-1);
        if (a) t.push(`Avec ${a.terre.argile} % d’argile, la terre mouillée forme un anneau : l’argile colle les grains.`);
        return t;
      })(),
    };
  },
  montageInitial: () => solsInitiaux(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
