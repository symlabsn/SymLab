/**
 * SVT 4e, leçon L5 « Pression artérielle et maladies cardiovasculaires ». Atelier : prise de tension,
 * artère et veine, habitudes de vie et artère du cœur, cinq dossiers fictifs. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { HABS, tensionDepart, type Tension } from '../models/tension/modele';
import { moteurTension, type MesureTension } from '../models/tension/moteur';

type S = { montage: Tension; mesures: { n: number; donnees: MesureTension }[]; vus: string[] };
const releve = (s: S, f: (d: MesureTension) => boolean) => donnees(s).some(f);

export const tension4e = atelier4e({
  id: 'pression-arterielle-4e',
  moteur: moteurTension,
  dossier: 'pression-arterielle',
  chapitre: 'svt-4e:L5',
  titre: 'La tension sous surveillance',
  duree: 60,
  problematique: 'Que veut dire « 12 / 8 » et pourquoi faut-il surveiller sa tension ?',
  objectifs: ['Définir la pression artérielle et mesurer ses deux valeurs.', 'Distinguer une variation normale d’une tension anormale.', 'Comparer une artère et une veine.', 'Reconnaître cinq troubles du cœur et des vaisseaux, et savoir les prévenir.'],
  competences: ['Suivre un protocole de mesure', 'Comparer à une norme', 'Relier une cause et un effet', 'Agir pour sa santé'],
  prerequis: ['La circulation du sang (leçon 4).', 'Lire un cadran gradué.'],
  materiel: [
    ['brassard', 'Manchon qui serre le bras.'],
    ['poire', 'Envoie de l’air dans le brassard.'],
    ['manometre', 'Affiche la pression en cmHg.'],
    ['stethoscope', 'Fait entendre le sang au pli du coude.'],
    ['loupe-artere', 'L’artère sous le brassard.'],
    ['artere-ouverte', 'Vaisseau à paroi épaisse.'],
    ['veine-ouverte', 'Vaisseau à paroi mince, avec valvules.'],
    ['artere-coeur', 'Elle nourrit le muscle du cœur.'],
    ['ecran-age', 'Artère bouchée selon l’âge.'],
    ['patient-assis', 'Cinq patients inventés.'],
    ['loupe-dossier', 'Le vaisseau du patient.'],
  ],
  securite: ['Ne serre jamais un brassard longtemps : quelques minutes au plus.', 'Douleur forte dans la poitrine, bras qui fait mal, malaise : appelle les secours tout de suite.', 'Cet atelier ne remplace pas une visite au poste de santé.'],
  hypothese: ['Quand le brassard serre très fort, au stéthoscope on entend…', ['des battements plus forts', 'rien du tout', 'un sifflement continu']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('brassard', 'poire', 'manometre', 'stethoscope', 'loupe-artere', 'artere-ouverte', 'veine-ouverte', 'artere-coeur', 'ecran-age', 'patient-assis', 'loupe-dossier')],
    ['mesure', 'Prends une tension', 'Adulte au repos : gonfle, laisse dégonfler, note la maximale puis la minimale. Enregistre.', 'Maximale : premier bruit. Minimale : le bruit disparaît.', (s) => releve(s, (d) => d.poste === 'mesure' && d.juste && d.personne === 'adulte' && d.situation === 'repos')],
    ['variation', 'Trouve une variation normale', 'Même adulte, dans une autre situation : reprends la mesure et enregistre.', 'Bouton « Autre situation ».', (s) => releve(s, (d) => d.poste === 'mesure' && d.juste && d.situation !== 'repos')],
    ['vaisseaux', 'Artère ou veine ?', 'Fais travailler le muscle, puis abîme les valvules.', 'Regarde le sang de la veine.', (s) => ['muscle', 'valvules'].every((x) => s.montage.vus.includes(x))],
    ['habitudes', 'Cinquante ans plus tard', 'Enregistre l’artère à 60 ans ou plus, avec de bonnes habitudes puis avec au moins trois risques.', 'Garde le même âge pour comparer.', (s) => releve(s, (d) => d.poste === 'habitudes' && d.age >= 60 && d.habitudes.length === 0) && releve(s, (d) => d.poste === 'habitudes' && d.age >= 60 && d.habitudes.length >= 3)],
    ['dossiers', 'Résous les cinq dossiers', 'Nomme le trouble de chaque patient et enregistre.', 'Tension, signes et loupe vont ensemble.', (s) => releve(s, (d) => d.dossiers === 5)],
  ],
  questions: [
    qChoix('q1', 'La pression artérielle est la force exercée par…', ['le cœur sur les poumons', 'le sang sur la paroi des artères', 'l’air sur la peau'], 1, 'On l’appelle aussi tension artérielle.'),
    qChoix('q2', 'La valeur maximale correspond au moment où…', ['les ventricules se contractent', 'le cœur se relâche', 'on respire'], 0, 'Le sang est poussé dans les artères : elles se gonflent.'),
    qNombre('q3', 'Une tension est de 13 / 8 cmHg. Quel est l’écart entre les deux valeurs, en cmHg ?', 5, 'cmHg', '13 − 8 = 5.'),
    qChoix('q4', 'Juste après une course, une tension de 16 / 8 est…', ['une maladie', 'une variation normale', 'une erreur de mesure'], 1, 'Elle redescend après quelques minutes de repos.'),
    qChoix('q5', 'Les valvules des veines…', ['empêchent le sang de redescendre', 'fabriquent des hématies', 'ferment les artères'], 0, 'Quand elles sont abîmées, des varices se forment.'),
    qChoix('q6', 'Pour protéger ses artères, il vaut mieux…', ['manger très salé', 'fumer peu', 'marcher, manger moins gras et moins salé, ne pas fumer'], 2, 'Même une cigarette par jour abîme les artères.'),
  ],
  conclusion: 'La pression artérielle est la force du sang sur la paroi des artères. Elle a deux valeurs : la maximale, quand les ventricules se contractent, et la minimale, quand ils se relâchent. Chez un adulte au repos, elle est proche de 12 / 8 cmHg. Elle varie normalement avec l’âge, l’effort, l’émotion et le sommeil. Trop élevée au repos, c’est l’hypertension ; trop basse, l’hypotension. Les graisses, le tabac, le sel, le surpoids et le manque d’activité épaississent et bouchent les artères : c’est l’artériosclérose. Un caillot peut fermer un vaisseau : c’est la thrombose. Si c’est une artère du cœur, une partie du muscle meurt : c’est l’infarctus. On se protège en mangeant moins gras et moins salé, en bougeant, en ne fumant pas et en faisant contrôler sa tension.',
  defis: [
    defi<S>('hyper', 'Trouve l’hypertension', 'Mesure au repos la personne dont la tension est anormale, et enregistre.', (s) => releve(s, (d) => d.poste === 'mesure' && d.juste && d.personne === 'agee' && d.situation === 'repos'), 'Bravo : 17 / 10 au repos, c’est une hypertension.', 'Gonfle bien au-dessus de la maximale, sinon tu la rates.'),
    defi<S>('age', 'Une artère jeune à 75 ans', 'Garde l’artère bouchée à moins de 25 % à 75 ans, et enregistre.', (s) => releve(s, (d) => d.poste === 'habitudes' && d.age === 75 && d.serre < 25), 'Bravo : les bonnes habitudes protègent, même si l’âge compte un peu.', 'Un risque gardé longtemps suffit à dépasser.'),
    defi<S>('dossiers', 'Médecin de garde', 'Résous les cinq dossiers et enregistre.', (s) => releve(s, (d) => d.dossiers === 5), 'Bravo : cinq sur cinq.', 'Une maladie différente par patient.'),
  ],
  limites: ['L’artère se bouche selon une loi simplifiée : elle compare des habitudes, elle ne prédit pas l’avenir d’une personne.', 'L’hérédité, le diabète et le stress jouent aussi un rôle ; ils ne sont pas réglables ici.', 'Les repères de tension sont ceux d’un adulte ; ils sont différents chez l’enfant.', 'Tous les patients sont inventés. Un médecin demande plusieurs mesures avant de conclure.'],
  pistes: ['La maximale et la minimale changent-elles autant après une course ?', 'À quel âge le danger commence-t-il avec le tabac seul ? Avec tous les risques ?', 'Pourquoi conseille-t-on de marcher pendant un long voyage ?', 'Mesure l’élève de 14 ans et compare à l’adulte.'],
  exercices: [
    ['Trois mesures', 'Au repos, on trouve trois jours de suite 16 / 10, 17 / 10 et 16,5 / 9,5 cmHg chez une personne de 50 ans. Que conclure ? Que conseiller ?', 'La tension est élevée à chaque mesure, au repos : c’est une hypertension. Il faut consulter, manger moins salé et moins gras, bouger, ne pas fumer, et prendre le traitement donné par le médecin.'],
    ['Conversion', 'Un appareil électronique affiche 118 / 76 mmHg. Donne la tension en cmHg. Est-elle normale ?', '1 cm = 10 mm. 118 ÷ 10 = 11,8 et 76 ÷ 10 = 7,6. La tension est 11,8 / 7,6 cmHg : normale.'],
    ['Relie', 'Relie chaque trouble à sa cause : infarctus, artériosclérose, thrombose ; caillot dans un vaisseau, dépôts de graisse sur la paroi, artère du cœur bouchée.', 'Infarctus : artère du cœur bouchée. Artériosclérose : dépôts de graisse sur la paroi. Thrombose : caillot dans un vaisseau.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    const j = donnees(s).filter((d) => d.poste === 'habitudes' && d.age >= 60);
    const [b, p] = [j.find((d) => !d.habitudes.length), j.find((d) => d.habitudes.length >= 3)];
    if (b && p) notes.push(`Avec de bonnes habitudes, l’artère est bouchée à ${fr(b.serre, 0)} % ; avec ${p.habitudes.length} risques, à ${fr(p.serre, 0)} %.`);
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'hyper' ? tensionDepart({ personne: 'eleve' }) : d === 'age' ? tensionDepart({ poste: 'habitudes', habitudes: [...HABS] }) : d === 'dossiers' ? tensionDepart({ poste: 'dossiers' }) : tensionDepart()),
});
