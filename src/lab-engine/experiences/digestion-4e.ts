/**
 * SVT 4e, leçon L2 « Digestion et absorption intestinale chez l'espèce humaine ». Atelier : voyage d'un
 * repas, digestion en tubes, paroi de l'intestin grêle. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { digestionDepart, type Digestion } from '../models/digestion/modele';
import { moteurDigestion, type MesureDigestion } from '../models/digestion/moteur';

type S = { montage: Digestion; mesures: { n: number; donnees: MesureDigestion }[]; vus: string[] };
const releve = (s: S, f: (d: MesureDigestion) => boolean) => donnees(s).some(f);
const serie = (id: string) => (s: S) => releve(s, (d) => d.poste === 'tubes' && d.serie === id && d.minutes >= 30);

export const digestion4e = atelier4e({
  id: 'digestion-absorption-4e',
  moteur: moteurDigestion,
  dossier: 'digestion-absorption',
  chapitre: 'svt-4e:L2',
  titre: 'Du plat de riz au sang',
  duree: 65,
  problematique: 'Comment le riz, le poisson et l’huile du thiéboudienne deviennent-ils assez petits pour entrer dans le sang ?',
  objectifs: ['Suivre un repas dans le tube digestif.', 'Montrer l’action, la spécificité et les conditions d’action des enzymes.', 'Expliquer le rôle de la mastication et de la bile.', 'Expliquer l’importance de la surface de l’intestin grêle.'],
  competences: ['Expérimenter avec un témoin', 'Interpréter des tests', 'Calculer une surface', 'Conclure'],
  prerequis: ['Les aliments et l’appareil digestif (SVT 6e et 5e).'],
  materiel: [
    ['assiette-repas', 'Assiette de thiéboudienne.'],
    ['corps-digestif', 'Corps transparent avec son tube digestif.'],
    ['loupe-molecules', 'Montre les molécules, très grossies.'],
    ['tubes-bains', 'Tubes dans la glace, à 37 °C ou à 100 °C.'],
    ['enzymes-digestives', 'Amylase, pepsine, et bile.'],
    ['eau-iodee-digestion', 'Bleuit avec l’amidon.'],
    ['liqueur-fehling-dig', 'Rougit à chaud avec le maltose et le glucose.'],
    ['tableau-tubes', 'Rappelle le contenu et l’aspect des tubes.'],
    ['paroi-intestin', 'Paroi à grossir quatre fois.'],
    ['nutriments-paroi', 'Glucose, acides aminés et graisses qui traversent.'],
    ['dosage-sang', 'Surface et nutriments du sang.'],
  ],
  securite: ['En vrai, la liqueur de Fehling, l’acide et l’eau bouillante demandent blouse, lunettes et la présence de l’enseignant.', 'On ne goûte jamais le contenu d’un tube.'],
  hypothese: ['On met de l’amylase dans un tube d’amidon placé dans la glace. Au bout d’une heure, l’amidon…', ['est digéré comme à 37 °C', 'n’est presque pas digéré', 'devient de l’albumine']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('assiette-repas', 'corps-digestif', 'loupe-molecules', 'tubes-bains', 'enzymes-digestives', 'eau-iodee-digestion', 'liqueur-fehling-dig', 'tableau-tubes', 'paroi-intestin', 'nutriments-paroi', 'dosage-sang')],
    ['voyage', 'Accompagne le repas', 'Fais avancer le repas jusqu’à l’intestin grêle. Observe les chaînes coupées et enregistre.', 'Étape suivante, quatre fois.', (s) => releve(s, (d) => d.poste === 'voyage' && d.etape === 4)],
    ['temperature', 'Teste la température', 'Série « Température » : attends une heure, teste à l’eau iodée et à la liqueur de Fehling, enregistre.', 'Bleu-noir : amidon. Rouge brique : maltose.', (s) => releve(s, (d) => d.poste === 'tubes' && d.serie === 'temperature' && d.minutes >= 30 && d.iode && d.fehling)],
    ['specificite', 'Une enzyme pour chaque aliment', 'Série « Spécificité » : attends une heure, compare les tubes et enregistre.', 'Quel tube est le témoin ?', serie('specificite')],
    ['morceaux', 'Pourquoi mâcher', 'Série « Mastication » : attends une heure et enregistre.', 'Compare le tube 1 au tube 2.', serie('morceaux')],
    ['bile', 'Le rôle de la bile', 'Série « Rôle de la bile » : attends une heure et enregistre.', 'La bile seule digère-t-elle l’huile ?', serie('bile')],
    ['surface', 'Mesure la paroi', 'Zoome jusqu’aux microvillosités et enregistre la surface.', 'Zoome jusqu’à la dernière image.', (s) => releve(s, (d) => d.poste === 'paroi' && d.niveau === 3)],
    ['sang', 'Après le repas', 'Fais passer 30 à 60 minutes après le repas et enregistre.', 'Compare avec le sang à jeun : 0,9 g/L de glucose.', (s) => releve(s, (d) => d.poste === 'paroi' && d.apres >= 30 && d.apres <= 60)],
  ],
  questions: [
    qChoix('q1', 'La digestion transforme les grosses molécules en…', ['petites molécules, les nutriments', 'molécules encore plus grosses', 'cellules'], 0, 'C’est la simplification moléculaire.'),
    qChoix('q2', 'Dans quel tube l’amylase a-t-elle été détruite ?', ['celui à 0 °C', 'celui à 100 °C', 'celui à 37 °C'], 1, 'La forte chaleur détruit l’enzyme ; le froid la ralentit seulement.'),
    qChoix('q3', 'L’amylase digère l’amidon mais pas le blanc d’œuf. On dit que l’enzyme est…', ['acide', 'spécifique', 'fragile'], 1, 'Chaque enzyme agit sur un type d’aliment.'),
    qChoix('q4', 'La bile…', ['est une enzyme', 'disperse l’huile en fines gouttelettes', 'coupe l’amidon'], 1, 'La lipase attaque alors une plus grande surface d’huile.'),
    qNombre('q5', 'Un tube lisse a 0,33 m² de surface. Les plis la multiplient par 3, les villosités par 10. Quelle surface obtient-on ?', 9.9, 'm²', '0,33 × 3 × 10 = 9,9.', 0.1),
    qChoix('q6', 'Les nutriments passent dans le sang surtout au niveau…', ['de l’estomac', 'de l’intestin grêle', 'du gros intestin'], 1, 'Sa paroi est très grande, très fine et riche en vaisseaux.'),
  ],
  conclusion: 'La digestion coupe les grosses molécules des aliments en petites molécules, les nutriments. L’amidon donne du glucose, les protides des acides aminés, les lipides des acides gras et du glycérol. Les enzymes des sucs digestifs font ce travail : chacune est spécifique, travaille le mieux vers 37 °C, et une forte chaleur la détruit. Mâcher et disperser les graisses avec la bile augmente la surface attaquée. Eau, sels minéraux, vitamines et fibres ne sont pas découpés. Dans l’intestin grêle, plis, villosités et microvillosités offrent environ 200 m² où les nutriments passent dans le sang et la lymphe : c’est l’absorption.',
  defis: [
    defi<S>('sauver', 'Répare le tube 3', 'Série « Température », tube 3 dans la glace : change un seul réglage pour que l’amidon y soit digéré en une heure. Enregistre.', (s) => releve(s, (d) => d.poste === 'tubes' && d.serie === 'temperature' && d.minutes >= 60 && d.tubes[2].x > 0.9), 'Bravo : le froid avait seulement ralenti l’enzyme, elle repart à 37 °C.', 'Choisis le tube 3, puis son bain.'),
    defi<S>('glouton', 'Trop vite avalé', 'Montre qu’un repas avalé sans mâcher est moins bien digéré à la sortie de l’intestin grêle. Enregistre les deux cas à l’intestin grêle.', (s) => releve(s, (d) => d.poste === 'voyage' && d.etape === 4 && d.mache) && releve(s, (d) => d.poste === 'voyage' && d.etape === 4 && !d.mache), 'Bravo : mâcher multiplie la surface que les sucs peuvent toucher.', 'Une mesure bien mâchée, une mesure sans mâcher.'),
    defi<S>('maladie', 'Quand la surface manque', 'Avec des villosités aplaties, mesure le glucose du sang 45 minutes après le repas, puis fais la même mesure avec des villosités normales.', (s) => releve(s, (d) => d.poste === 'paroi' && d.apres === 45 && d.aplaties) && releve(s, (d) => d.poste === 'paroi' && d.apres === 45 && !d.aplaties), 'Bravo : sans grande surface, les nutriments restent dans l’intestin et le corps maigrit.', 'Règle 45 min avec le curseur.'),
  ],
  limites: ['Les molécules sont dessinées beaucoup trop grosses et beaucoup trop peu nombreuses ; une vraie chaîne d’amidon a des milliers de glucoses.', 'Les pourcentages coupés à chaque étape et la vitesse des enzymes sont arrondis pour l’atelier.', 'La valeur de 200 m² est celle des manuels ; des mesures récentes donnent plutôt quelques dizaines de mètres carrés. L’idée reste la même : une surface très grande.', 'Les courbes du sang sont des ordres de grandeur pour un adulte en bonne santé ; elles ne servent pas à un diagnostic.'],
  pistes: ['Suis les fibres du début à la fin : que leur arrive-t-il ?', 'Mets la pepsine sans acide : que se passe-t-il ?', 'Quelle courbe du sang monte la première, laquelle la dernière ?', 'Congèle l’amylase, puis réchauffe-la : est-elle détruite ?'],
  exercices: [
    ['Le témoin', 'Dans une expérience, le tube 1 contient du blanc d’œuf et de l’eau acidulée, sans pepsine. À quoi sert-il ?', 'C’est le témoin. S’il reste trouble, on sait que l’acide seul ne digère pas le blanc d’œuf : dans l’autre tube, c’est bien la pepsine qui agit.'],
    ['Surface', 'La surface de l’intestin est d’environ 200 m² et celle d’une salle de classe de 50 m². Combien de salles de classe cela fait-il ?', '200 : 50 = 4 salles de classe, repliées dans le ventre.'],
    ['Conseils', 'Ton petit frère a mal au ventre : il avale vite, boit peu et ne mange jamais de légumes. Donne trois conseils et explique-les.', 'Bien mâcher : les sucs agissent mieux sur de petits morceaux. Manger des légumes et des fruits : leurs fibres aident les restes à avancer. Boire assez d’eau : les selles restent molles. Si la douleur dure, il faut consulter.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    donnees(s).filter((d) => d.poste === 'tubes').slice(-3).forEach((d) => notes.push(`${d.minutes >= 1 ? fr(d.minutes, 0) : '0'} min : ${d.tubes.map((_, i) => `tube ${i + 1} ${d.aspects[i]}`).join(', ')}.`));
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'sauver' ? digestionDepart({ poste: 'tubes' }) : d === 'maladie' ? digestionDepart({ poste: 'paroi', niveau: 2 }) : digestionDepart()),
});
