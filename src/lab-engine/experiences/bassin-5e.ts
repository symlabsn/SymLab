/**
 * SVT 5e, leçon 2 « Les pollutions et leurs conséquences ». Atelier : suivre des polluants dans un
 * bassin versant, de la source à la lagune ; prélever, analyser, comparer aux limites ; protéger.
 * Les valeurs sont des exemples fixés pour l'exercice.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { ANALYSES, FUMEE_LIMITE, INFO_ANALYSE, INFO_SOURCE, INFO_STATION, SOURCES, bassinDepart, depasse, type Bassin } from '../models/bassin/modele';
import type { MesureBassin, ResultatBassin } from '../models/bassin/moteur';

type Etat = EtatSession<Bassin, ResultatBassin, MesureBassin>;
const completes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureBassin => !!d && d.completes);
const v = (d: MesureBassin, a: (typeof ANALYSES)[number]) => d.valeurs[a] ?? 0;
const sain = (d: MesureBassin) => ANALYSES.every((a) => !depasse(a, v(d, a)));

export const bassin5e: DefinitionExperience<Bassin, ResultatBassin, MesureBassin> = {
  id: 'bassin-versant-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'bassin-versant',
  modele: { id: 'bassin-versant', version: '1.0.0', documentation: 'docs/lab/modeles/bassin-versant.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L2',
  chapitreTitre: 'Leçon 2 · Les pollutions et leurs conséquences',
  chapitreUrl: '/bibliotheque/5e/svt/l2-les-pollutions-et-leurs-consequences',
  titre: 'De la source à la lagune : suivre une pollution',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Une pollution rejetée dans une rivière reste-t-elle là où on la rejette ? Qui en subit les conséquences, et comment l’éviter ?',
  objectifs: ['Suivre un polluant de sa source aux milieux qui le reçoivent.', 'Analyser une eau et comparer les résultats à des limites.', 'Relier chaque polluant à ses conséquences sur la santé et sur les êtres vivants.', 'Choisir une protection adaptée à chaque source.'],
  competences: ['Prélever et analyser', 'Comparer un résultat à une norme', 'Relier une cause et une conséquence', 'Proposer un moyen de lutte'],
  prerequis: ['Le cadre de vie (leçon 1).', 'Les chaînes alimentaires (6e).'],
  materiel: [
    { equipement: 'maquette-bassin', quantite: 1, role: 'Une rivière de 20 km, des collines à la lagune, avec quatre sources de pollution.' },
    { equipement: 'flacons-prelevement', quantite: 1, role: 'Ils servent à prélever l’eau à l’une des cinq stations.' },
    { equipement: 'mallette-analyse', quantite: 1, role: 'Cinq analyses : nitrates, microbes, dioxygène, plomb, plastiques.' },
    { equipement: 'barrieres-pollution', quantite: 1, role: 'Quatre protections : roseaux, station d’épuration, bassin et filtre, collecte.' },
  ],
  securite: ['Dans la réalité : ne touche pas une eau polluée, porte des gants et lave-toi les mains au savon.', 'Une eau claire peut être dangereuse : on ne la goûte jamais.'],
  hypothese: { question: 'Le quartier rejette ses eaux usées au km 7. Quel lieu sera touché ?', propositions: ['seulement les abords du quartier', 'l’amont, vers la source', 'tout l’aval, jusqu’à la lagune'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la maquette, les flacons, la mallette d’analyse et les protections.', aide: 'Dans la boîte à matériel ; lis la fiche de chaque objet dans les réglages.', fait: (s) => ['maquette-bassin', 'flacons-prelevement', 'mallette-analyse', 'barrieres-pollution'].every((x) => s.vus.includes(x)) },
    { id: 'temoin', titre: 'Analyse l’eau propre', consigne: 'Sans aucune source active, prélève au point de puisage. Fais les cinq analyses, donne ton avis sur chacune, puis enregistre.', aide: 'Touche « Prélever ici », puis chaque matériel de la table. Compare la valeur à la règle.', fait: (s) => completes(s).some((d) => d.actives.length === 0 && sain(d) && d.avis === 5) },
    { id: 'suivre', titre: 'Suis les eaux usées', consigne: 'En saison sèche, ouvre le rejet du quartier. Enregistre une analyse de la lagune avant l’arrivée des microbes, puis une autre après.', aide: 'La lagune est à 13 km du rejet et l’eau avance d’un kilomètre par heure. Suis les points roses.', fait: (s) => { const l = completes(s).filter((d) => d.station === 'lagune' && d.actives.includes('quartier')); return l.some((d) => v(d, 'microbes') <= 1000) && l.some((d) => v(d, 'microbes') > 1000); } },
    { id: 'pluie', titre: 'La pluie sur le champ', consigne: 'Mets seulement les engrais au champ. Compare les nitrates au point de puisage en saison sèche, puis pendant l’hivernage.', aide: 'Changer le temps ramène à l’heure 0 : laisse passer 4 heures avant de prélever.', fait: (s) => { const l = completes(s).filter((d) => d.station === 'puisage' && d.actives.includes('champ') && v(d, 'nitrates') > 5); return l.some((d) => d.temps === 'sec') && l.some((d) => d.temps === 'pluie' && v(d, 'nitrates') > 50); } },
    { id: 'plomb', titre: 'Une pollution invisible', consigne: 'Mets l’atelier de batteries en marche. Enregistre au pont une eau trop riche en plomb, et lis les fumées à l’école.', aide: 'L’eau garde sa couleur : seule l’analyse montre le plomb. Le vent souffle vers l’école.', fait: (s) => completes(s).some((d) => d.station === 'pont' && v(d, 'plomb') > 10 && d.fumees > FUMEE_LIMITE) },
    { id: 'amont', titre: 'Et en amont ?', consigne: 'Avec au moins une source active depuis 8 heures, analyse l’eau en amont, près de la source, puis enregistre.', aide: 'L’amont est du côté d’où vient l’eau : station 1.', fait: (s) => completes(s).some((d) => d.station === 'source' && d.actives.length > 0 && d.heure >= 8) },
    { id: 'proteger', titre: 'Protège la rivière', consigne: 'Laisse les quatre activités en marche, pose la bonne protection sur chacune, attends que l’eau propre arrive à la lagune et enregistre : tout doit respecter les limites.', aide: 'Il faut du temps : l’eau déjà polluée doit d’abord s’écouler. Avance jusqu’à l’heure 20 au moins.', fait: (s) => completes(s).some((d) => d.station === 'lagune' && d.actives.length === 4 && d.protegees.length === 4 && d.heure >= 20 && sain(d)) },
  ],
  questions: [
    { id: 'q1', question: 'L’eau du pont est claire, mais l’analyse trouve 60 µg/L de plomb. Que conclure ?', type: 'choix', options: ['l’eau est bonne puisqu’elle est claire', 'l’eau est dangereuse : le plomb ne se voit pas', 'l’analyse est fausse'], correct: 1, explication: 'La limite est de 10 µg/L. Beaucoup de polluants ne se voient pas : seule l’analyse les montre.' },
    { id: 'q2', question: 'En saison sèche, l’eau avance d’un kilomètre par heure. Combien d’heures faut-il aux eaux usées du km 7 pour atteindre le pont, au km 11 ?', type: 'nombre', unite: 'h', tolerance: 0, attendu: () => 4, explication: 'La distance est 11 − 7 = 4 km, donc 4 heures.' },
    { id: 'q3', question: 'Pourquoi les poissons meurent-ils près du rejet des eaux usées ?', type: 'choix', options: ['l’eau devient trop froide', 'en décomposant les déchets, des microbes consomment le dioxygène de l’eau', 'les poissons mangent les microbes'], correct: 1, explication: 'Les bactéries qui décomposent les matières organiques respirent : le dioxygène dissous baisse et les poissons étouffent.' },
    { id: 'q4', question: 'Quand il pleut fort, pourquoi les nitrates augmentent-ils dans la rivière ?', type: 'choix', options: ['la pluie contient des nitrates', 'l’eau qui ruisselle entraîne les engrais du champ', 'la rivière déborde'], correct: 1, explication: 'La pluie lave le sol. Une bande de plantes au bord de l’eau retient une grande partie des engrais.' },
    { id: 'q5', question: 'Quelle action supprime la pollution au lieu de la nettoyer ?', type: 'choix', options: ['réduire ou traiter le rejet à la source', 'ramasser les poissons morts', 'puiser l’eau plus loin'], correct: 0, explication: 'Agir à la source protège tous ceux qui vivent en aval.' },
  ],
  conclusionAttendue: 'Un polluant rejeté dans une rivière suit le courant : il touche les milieux et les personnes situés en aval, parfois loin de la source. Les nitrates font proliférer les algues, les eaux usées apportent des microbes et font manquer les poissons de dioxygène, le plomb est toxique et ne se voit pas, les plastiques s’accumulent dans la lagune ; les fumées, elles, suivent le vent. Arrêter un rejet ne nettoie pas l’eau tout de suite. Le meilleur moyen de lutte est d’agir à la source : réduire, trier, traiter, retenir.',
  defis: [
    {
      id: 'deux',
      titre: 'Deux protections',
      enonce: 'En saison sèche, avec les quatre activités en marche, rends la baignade possible dans la lagune et garde des poissons nombreux avec deux protections seulement. Attends l’heure 20 au moins.',
      reussi: (s) => (completes(s).some((d) => d.station === 'lagune' && d.temps === 'sec' && d.actives.length === 4 && d.protegees.length <= 2 && d.heure >= 20 && d.impact?.baignade && d.impact.poissons === 'nombreux') ? { ok: true, message: 'Bravo : la station d’épuration arrête les microbes et le filtre arrête le plomb.' } : { ok: false, message: 'Il faut une mesure complète de la lagune, les quatre activités en marche. Cherche quels polluants interdisent la baignade.' }),
    },
    {
      id: 'retard',
      titre: 'L’eau garde la mémoire',
      enonce: 'Montre qu’arrêter un rejet ne suffit pas tout de suite : enregistre, à la lagune, trop de microbes alors que toutes les sources sont arrêtées.',
      reussi: (s) => (completes(s).some((d) => d.station === 'lagune' && d.actives.length === 0 && v(d, 'microbes') > 1000) ? { ok: true, message: 'Bravo : l’eau polluée avant l’arrêt continue de descendre pendant 13 heures.' } : { ok: false, message: 'Ouvre le rejet du quartier, attends 16 heures, arrête-le, puis prélève à la lagune avant 13 heures.' }),
    },
    {
      id: 'enquete',
      titre: 'L’enquête du pont',
      enonce: 'Un laboratoire a trouvé au pont : nitrates normaux, microbes normaux, plomb à 24 µg/L. Retrouve la source et le temps qu’il faisait, puis enregistre la même analyse.',
      reussi: (s) => (completes(s).some((d) => d.station === 'pont' && v(d, 'plomb') === 24 && v(d, 'microbes') <= 1000 && v(d, 'nitrates') < 10) ? { ok: true, message: 'Bravo : l’atelier de batteries, pendant l’hivernage ; la pluie dilue le plomb sans le faire disparaître.' } : { ok: false, message: 'Une seule source rejette beaucoup de plomb. Essaie les deux temps et laisse l’eau arriver au pont.' }),
    },
  ],
  limites: ['Bassin versant inventé ; rejets, distances et concentrations sont des exemples plausibles, pas des mesures.', 'Les points colorés sont des traceurs ajoutés : dans la nature, nitrates, microbes et plomb ne se voient pas.', 'L’eau avance à vitesse constante et se mélange tout de suite ; une vraie rivière est plus irrégulière.', 'La boîte de Petri se lit en réalité après 24 heures à l’étuve ; ici, le résultat est immédiat.', 'Le plomb peut aussi se déposer dans la vase et passer dans les chaînes alimentaires : ce n’est pas calculé.'],
  pistesLibres: ['Que devient la lagune après deux jours de pluie, les quatre sources sans protection ?', 'Quelle protection change le plus la vie des enfants de l’école ?', 'Où placer le point de puisage du village pour avoir l’eau la plus sûre ?'],
  exercicesComplementaires: [
    { titre: 'Lire une analyse', enonce: 'Une eau contient 70 mg/L de nitrates et 6 mg/L de dioxygène. Quelles limites sont dépassées ?', reponse: 'Les nitrates dépassent 50 mg/L : l’eau n’est pas bonne à boire. Le dioxygène est supérieur à 5 mg/L : les poissons peuvent vivre.' },
    { titre: 'Polluant, pollueur', enonce: 'Dans l’atelier, qui est le pollueur et quel est le polluant pour les batteries ?', reponse: 'Le pollueur est l’atelier de batteries ; le polluant est le plomb.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Station', 'Heure', 'Temps', 'Sources actives (protégées)', ...ANALYSES.map((a) => `${INFO_ANALYSE[a].nom} (${INFO_ANALYSE[a].unite})`), 'Fumées à l’école'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), ...Array(10).fill('—')];
      return [String(m.n), INFO_STATION[d.station].nom, String(d.heure), d.temps === 'pluie' ? 'pluie' : 'sec', SOURCES.filter((x) => d.actives.includes(x)).map((x) => `${INFO_SOURCE[x].nom.toLowerCase()}${d.protegees.includes(x) ? ' (protégé)' : ''}`).join(', ') || 'aucune', ...ANALYSES.map((a) => (a in d.valeurs ? `${String(d.valeurs[a]).replace('.', ',')}${depasse(a, v(d, a)) ? ' (!)' : ''}` : '…')), `${Math.round(d.fumees)} sur 100`];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: (() => {
      const l = completes(s);
      const d = l.at(-1);
      if (!d) return [];
      const trop = ANALYSES.filter((a) => depasse(a, v(d, a))).map((a) => (a === 'dioxygene' ? 'trop peu de dioxygène' : `trop de ${INFO_ANALYSE[a].nom.toLowerCase()}`));
      const t = [`${INFO_STATION[d.station].nom}, heure ${d.heure} : ${trop.length ? trop.join(', ') : 'toutes les limites sont respectées'}.`];
      const p = l.slice(0, -1).reverse().find((x) => x.station === d.station && v(x, 'microbes') !== v(d, 'microbes'));
      if (p) t.push(`Depuis ta mesure précédente à cette station, les microbes passent de ${v(p, 'microbes').toLocaleString('fr-FR')} à ${v(d, 'microbes').toLocaleString('fr-FR')} pour 100 mL.`);
      return t;
    })(),
  }),
  montageInitial: () => bassinDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
