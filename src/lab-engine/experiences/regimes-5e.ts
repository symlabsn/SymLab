/**
 * SVT 5e, leçon 3 « L'alimentation chez les animaux, adaptation aux différents régimes ». Atelier :
 * ouvrir la bouche de sept animaux, leur donner un aliment, suivre la bouchée, dérouler les
 * intestins, puis relier l'outil au régime. Tailles de morceaux et longueurs : ordres de grandeur.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { INFO, INFO_ALIMENT, LIGNES, NOM_MOUVEMENT, convergenceNotee, depart, lignesJustes, outilsReperes, type Aliment, type Animal, type Mouvement, type Regimes } from '../models/regimes/modele';
import type { MesureRegimes, ResultatRegimes } from '../models/regimes/moteur';

type Etat = EtatSession<Regimes, ResultatRegimes, MesureRegimes>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureRegimes => !!d);
const essai = (s: Etat, animal: Animal, aliment: Aliment, mouvement: Mouvement, coups: number) => mesures(s).some((d) => d.poste === 'bouche' && d.animal === animal && d.aliment === aliment && d.mouvement === mouvement && d.coups >= coups);
const virgule = (v: number) => String(v).replace('.', ',');

export const regimes5e: DefinitionExperience<Regimes, ResultatRegimes, MesureRegimes> = {
  id: 'regimes-alimentaires-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'regimes-alimentaires',
  modele: { id: 'regimes-alimentaires', version: '1.0.0', documentation: 'docs/lab/modeles/regimes-alimentaires.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L3',
  chapitreTitre: 'Leçon 3 · L’alimentation chez les animaux',
  chapitreUrl: '/bibliotheque/5e/svt/l3-l-alimentation-chez-les-animaux-adaptation-aux-differents-regimes',
  titre: 'De la bouche à l’intestin : à chaque régime ses outils',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Une vache pourrait-elle manger de la viande, et un lion de l’herbe ? Que faut-il dans la bouche et dans le ventre pour chaque régime ?',
  objectifs: ['Reconnaître les outils de la bouche de plusieurs animaux.', 'Relier la forme des dents et le mouvement de la mâchoire à l’aliment.', 'Suivre le trajet de l’herbe dans le tube digestif de la vache.', 'Comparer la longueur des intestins et reconnaître une convergence.'],
  competences: ['Observer et légender', 'Comparer dans des conditions égales', 'Relier une forme et une fonction', 'Compléter un tableau'],
  prerequis: ['Les régimes alimentaires (6e).', 'Vertébrés et invertébrés (6e).'],
  materiel: [
    { equipement: 'cranes-animaux', quantite: 1, role: 'La bouche de sept animaux, avec la peau ou en transparence.' },
    { equipement: 'aliments-varies', quantite: 1, role: 'Herbe, viande, graines, criquet et sang à proposer.' },
    { equipement: 'maquettes-digestives', quantite: 1, role: 'Des corps transparents où l’on suit une bouchée.' },
    { equipement: 'piste-graduee', quantite: 1, role: 'Une piste de 50 m pour dérouler les intestins.' },
    { equipement: 'tableau-adaptation', quantite: 1, role: 'Il relie régime, outil et mouvement ; il est dans les réglages.' },
  ],
  securite: ['Dans la réalité : ne mets jamais la main près de la bouche d’un animal, même familier.', 'Pour observer un vrai crâne ou un os : gants, puis mains lavées au savon.'],
  hypothese: { question: 'Donne-t-on la même longueur d’intestin à un lion et à une vache ?', propositions: ['oui, ce sont deux grands mammifères', 'celui du lion est plus long, car la viande est difficile à digérer', 'celui de la vache est bien plus long, car l’herbe est difficile à digérer'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cinq objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['cranes-animaux', 'aliments-varies', 'maquettes-digestives', 'piste-graduee', 'tableau-adaptation'].every((x) => s.vus.includes(x)) },
    { id: 'reperer', titre: 'La bouche de la vache', consigne: 'Ouvre la bouche de la vache, puis touche « Voir le crâne ». Touche les quatre « ? » : incisives, bourrelet, barre, molaires.', aide: 'Fais tourner l’animal. La barre est l’espace sans dents entre les incisives et les molaires.', fait: (s) => outilsReperes(s.montage, 'vache') },
    { id: 'herbe', titre: 'Deux façons de mâcher l’herbe', consigne: 'Donne de l’herbe à la vache. Fais 20 coups de haut en bas et enregistre, puis 20 coups de côté et enregistre.', aide: 'Un appui sur « Mâcher » vaut 10 coups. Changer de mouvement reprend une touffe entière.', fait: (s) => essai(s, 'vache', 'herbe', 'vertical', 20) && essai(s, 'vache', 'herbe', 'lateral', 20) },
    { id: 'lion', titre: 'La gueule du lion', consigne: 'Donne de la viande au lion, fais 10 coups et enregistre. Recommence avec de l’herbe et 20 coups. Essaie aussi le mouvement de côté.', aide: 'Lis la taille des morceaux et l’avis affiché dans le panneau.', fait: (s) => essai(s, 'lion', 'viande', 'vertical', 10) && essai(s, 'lion', 'herbe', 'vertical', 20) },
    { id: 'digestion', titre: 'Suis la bouchée', consigne: 'Au tube digestif, avance la bouchée jusqu’au bout chez la vache, puis chez le lion. Repère la rumination.', aide: '« Avancer la bouchée » passe à l’organe suivant.', fait: (s) => s.montage.suivis.includes('vache') && s.montage.suivis.includes('lion') },
    { id: 'piste', titre: 'Déroule les intestins', consigne: 'Sur la piste, déroule les intestins de la vache, du lion et de l’Homme, puis passe à « Corps égaux » et enregistre.', aide: 'Touche l’animal ou son bouton. Avec des corps égaux, on compare sans que la taille de l’animal gêne.', fait: (s) => mesures(s).some((d) => d.poste === 'piste' && (['vache', 'lion', 'homme'] as const).every((a) => d.intestins.some((x) => x.animal === a))) },
    { id: 'tableau', titre: 'Complète et rapproche', consigne: 'Remplis les six lignes du tableau d’adaptation, dans les réglages. Au face à face, trouve les deux convergences : une d’herbivores, une de carnivores.', aide: 'Une convergence réunit deux animaux de groupes différents qui ont le même régime.', fait: (s) => lignesJustes(s.montage) === LIGNES.length && convergenceNotee(s.montage, 'vache', 'criquet') && convergenceNotee(s.montage, 'lion', 'epervier') },
  ],
  questions: [
    { id: 'q1', question: 'Pourquoi la vache broie-t-elle mieux l’herbe en bougeant la mâchoire de côté ?', type: 'choix', options: ['elle mâche alors plus fort', 'les crêtes des molaires glissent l’une sur l’autre comme deux râpes', 'ses incisives du haut coupent l’herbe'], correct: 1, explication: 'Les molaires larges portent des crêtes dures : le mouvement de gauche à droite les fait frotter. La vache n’a pas d’incisives en haut.' },
    { id: 'q2', question: 'Sur la piste, l’intestin de la vache mesure 46 m pour un corps de 2,3 m. Combien de fois l’intestin contient-il la longueur du corps ?', type: 'nombre', unite: 'fois', tolerance: 0, attendu: () => 20, explication: '46 ÷ 2,3 = 20.' },
    { id: 'q3', question: 'Pourquoi un herbivore a-t-il un intestin très long ?', type: 'choix', options: ['l’herbe se digère lentement et difficilement', 'il est toujours plus gros qu’un carnivore', 'il mange plus vite'], correct: 0, explication: 'La cellulose de l’herbe est difficile à digérer. Un tube long laisse plus de temps ; la viande, elle, se digère facilement.' },
    { id: 'q4', question: 'Le criquet et la vache mangent de l’herbe et la broient de côté. Ce ne sont pas des animaux proches. Comment appelle-t-on cela ?', type: 'choix', options: ['une digestion', 'une convergence', 'une rumination'], correct: 1, explication: 'Des groupes différents (insecte et mammifère), le même régime, des outils qui font le même travail : c’est une convergence.' },
    { id: 'q5', question: 'La poule n’a pas de dents. Où ses graines sont-elles broyées ?', type: 'choix', options: ['dans le jabot', 'dans le gésier, avec de petits cailloux', 'dans le gros intestin'], correct: 1, explication: 'Le jabot stocke et ramollit ; le gésier, très musclé, broie avec les petits cailloux avalés.' },
  ],
  conclusionAttendue: 'Chaque régime alimentaire va avec des outils adaptés. La vache, herbivore, arrache l’herbe entre ses incisives du bas et un bourrelet, puis la broie avec ses molaires à crêtes en bougeant la mâchoire de côté ; elle rumine, et son intestin est très long. Le lion, carnivore, saisit avec ses crocs et découpe avec ses carnassières, de haut en bas ; son intestin est court. L’Homme, omnivore, a des dents peu spécialisées et un intestin moyen. Le moustique aspire avec une trompe. Quand des animaux de groupes différents ont le même régime et des outils qui se ressemblent, on parle de convergence.',
  defis: [
    {
      id: 'mauvais',
      titre: 'Le mauvais menu',
      enonce: 'Montre par une mesure que la vache n’est pas faite pour la viande : après 40 coups, les morceaux doivent encore dépasser 9 cm.',
      reussi: (s) => (mesures(s).some((d) => d.animal === 'vache' && d.aliment === 'viande' && d.coups >= 40 && (d.taille ?? 0) > 90) ? { ok: true, message: 'Bravo : des râpes glissent sur la viande sans la couper. Il faut des lames, comme les carnassières.' } : { ok: false, message: 'Donne de la viande à la vache et appuie quatre fois sur le même mouvement avant d’enregistrer.' }),
    },
    {
      id: 'graines',
      titre: 'Une bouche à tout faire',
      enonce: 'Trouve l’animal qui réduit les graines sous 1 mm et aussi la viande sous 2 cm. Enregistre les deux mesures.',
      reussi: (s) => (mesures(s).some((d) => d.animal === 'homme' && d.aliment === 'graines' && (d.taille ?? 9) < 1) && mesures(s).some((d) => d.animal === 'homme' && d.aliment === 'viande' && (d.taille ?? 99) < 20) ? { ok: true, message: 'Bravo : l’Homme, omnivore. Ses dents peu spécialisées font un peu de tout.' } : { ok: false, message: 'Cherche du côté des omnivores, et mâche au moins 30 fois.' }),
    },
    {
      id: 'court',
      titre: 'Le classement caché',
      enonce: 'Déroule les six intestins et enregistre. Puis suis la bouchée jusqu’au bout chez l’animal, à dents, dont l’intestin est le plus court par rapport au corps.',
      reussi: (s) => (mesures(s).some((d) => d.intestins.length === 6) && s.montage.suivis.includes('lion') ? { ok: true, message: 'Bravo : le lion, avec environ 4 fois la longueur du corps, contre 20 pour la vache.' } : { ok: false, message: 'Passe à « Corps égaux » : parmi la vache, le lion et l’Homme, lequel a la barre la plus courte ?' }),
    },
  ],
  limites: [
    'Longueurs d’intestin, durées et tailles de morceaux : ordres de grandeur ; elles changent d’un individu à l’autre.',
    'Les petits animaux sont agrandis pour être observés ; leur vraie taille est écrite dans les mesures.',
    'La taille des morceaux suit une règle simple : elle baisse à chaque coup jusqu’à une limite propre à chaque outil.',
    'L’intestin de la piste réunit l’intestin grêle et le gros intestin ; en vrai, il est replié dans le ventre.',
    'Une longueur d’intestin dépend aussi d’autres choses que du régime : le criquet, herbivore, a un tube court et presque droit.',
  ],
  pistesLibres: ['Que se passe-t-il quand on donne un criquet à chaque animal ?', 'Quel outil remplace les dents chez l’épervier ? Et chez la poule ?', 'Pourquoi l’Homme cuit-il souvent ses aliments ?'],
  exercicesComplementaires: [
    { titre: 'Lire une denture', enonce: 'Un crâne trouvé en brousse porte de longs crocs et des dents du fond en lames. Quel était le régime de l’animal ?', reponse: 'Carnivore : les crocs saisissent la proie, les lames (carnassières) découpent la viande.' },
    { titre: 'Un intestin mystère', enonce: 'Un animal a un corps de 1 m et un intestin de 25 m. Quel régime est le plus probable ?', reponse: 'Herbivore : l’intestin contient 25 fois la longueur du corps, comme chez le mouton ou la vache.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Poste', 'Animal', 'Aliment', 'Mouvement', 'Coups', 'Taille des morceaux (mm)', 'Intestins mesurés'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), ...Array(7).fill('—')];
      const b = d.poste === 'bouche' && d.aliment;
      return [String(m.n), { bouche: 'bouche', digestion: 'tube digestif', piste: 'piste', duo: 'face à face' }[d.poste], d.poste === 'piste' ? '—' : INFO[d.animal].nom, b ? INFO_ALIMENT[d.aliment!].nom : '—', b && d.mouvement ? NOM_MOUVEMENT[d.mouvement].toLowerCase() : '—', b ? String(d.coups) : '—', b ? (d.taille === null ? 'sans objet' : virgule(d.taille)) : '—', d.poste === 'piste' ? d.intestins.map((x) => `${INFO[x.animal].nom.toLowerCase()} ${virgule(x.intestin)} m (${virgule(x.rapport)} fois le corps)`).join(' ; ') || '—' : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: (() => {
      const l = mesures(s);
      const t: string[] = [];
      const herbe = (mv: Mouvement) => l.filter((d) => d.animal === 'vache' && d.aliment === 'herbe' && d.mouvement === mv).at(-1);
      const [v, h] = [herbe('vertical'), herbe('lateral')];
      if (v?.taille && h?.taille) t.push(`Chez la vache, l’herbe finit en morceaux de ${virgule(h.taille)} mm en mâchant de côté, contre ${virgule(v.taille)} mm de haut en bas.`);
      const p = l.filter((d) => d.poste === 'piste').at(-1)?.intestins;
      if (p && p.length > 1) {
        const o = [...p].sort((a, b) => b.rapport - a.rapport);
        t.push(`Rapporté au corps, l’intestin le plus long est celui de ${INFO[o[0].animal].article} (${virgule(o[0].rapport)} fois), le plus court celui de ${INFO[o.at(-1)!.animal].article} (${virgule(o.at(-1)!.rapport)} fois).`);
      }
      return t;
    })(),
  }),
  montageInitial: () => depart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
