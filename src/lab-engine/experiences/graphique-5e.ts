/**
 * Mathématiques 5e, chapitre A6 « Représentation graphique d'un tableau de correspondance ».
 * Atelier : mesurer une plaque carrée puis un récipient qui se remplit au robinet, choisir l'unité
 * des ordonnées, placer soi-même les points, comparer les allures (alignés avec l'origine, alignés
 * sans l'origine, courbe), enfin saisir son propre tableau, le transformer en points, les déplacer
 * et les annoter. Le modèle vérifie les points des deux premières situations, il ne les place pas.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { graphiqueDepart, juste, type Grandeur, type Graphique, type Serie } from '../models/graphique/modele';
import type { MesureGraphique, ResultatGraphique } from '../models/graphique/moteur';

type Etat = EtatSession<Graphique, ResultatGraphique, MesureGraphique>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureGraphique => !!d);
const NOMS: Record<Serie, string> = { perimetre: 'Périmètre', aire: 'Aire', fut: 'Fût vide au départ', entame: 'Fût entamé', bassine: 'Bassine', libre: 'Mon tableau' };
const COTES = [1, 2, 3, 4, 5];
const traces = (g: Graphique, gr: Grandeur, xs = COTES) => xs.every((x) => g.points[gr].some((p) => p.x === x && juste(gr, p)));
const fr = (x: number) => String(x).replace('.', ',');

export const graphique5e: DefinitionExperience<Graphique, ResultatGraphique, MesureGraphique> = {
  id: 'graphique-carre-5e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'tableau-graphique',
  modele: { id: 'tableau-graphique', version: '2.0.0', documentation: 'docs/lab/modeles/tableau-graphique.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A6',
  chapitreTitre: 'A6 · Représentation graphique d’un tableau de correspondance',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a6-representation-graphique-d-un-tableau-de-correspondance',
  titre: 'Du tableau au graphique : plaque carrée, robinet et relevés',
  dureeMinutes: 55,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Quand le côté d’un carré augmente, son aire et son périmètre augmentent-ils de la même façon ? Et l’eau monte-t-elle régulièrement dans tous les récipients ? Comment le voir sur un graphique ?',
  objectifs: ['Remplir un tableau de correspondance à partir de mesures.', 'Choisir des unités adaptées sur les axes d’un repère orthogonal.', 'Placer les points d’un tableau dans un repère.', 'Reconnaître sur un graphique une situation de proportionnalité.', 'Saisir ses propres valeurs, déplacer et annoter les points obtenus.'],
  competences: ['Construire un tableau de correspondance', 'Choisir les unités d’un repère', 'Placer des points', 'Interpréter un graphique'],
  prerequis: ['Repère du plan (6e).', 'Périmètre et aire du carré (6e).', 'Proportionnalité (A4).'],
  materiel: [
    { equipement: 'plaque-carree', quantite: 1, role: 'La plaque dont on règle le côté et que l’on mesure.' },
    { equipement: 'robinet-recipients', quantite: 1, role: 'Un robinet régulier remplit un fût ou une bassine ; une règle donne la hauteur d’eau.' },
    { equipement: 'feuille-valeurs', quantite: 1, role: 'La feuille où tu écris ton propre tableau de valeurs.' },
    { equipement: 'repere-gradue', quantite: 1, role: 'Le tableau blanc où l’on pose, déplace et annote les points.' },
  ],
  securite: [],
  hypothese: { question: 'Si le côté double, l’aire…', propositions: ['double aussi', 'est multipliée par 4', 'ne change pas'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la plaque, le robinet, la feuille et le tableau blanc.', aide: 'Dans la boîte à matériel. Un objet touché t’emmène à sa place.', fait: (s) => ['plaque-carree', 'robinet-recipients', 'feuille-valeurs', 'repere-gradue'].every((x) => s.vus.includes(x)) },
    { id: 'tableau', titre: 'Remplis le tableau', consigne: 'Avec la plaque carrée, règle le côté à 1, 2, 3, 4 puis 5 cm et enregistre une mesure à chaque fois.', aide: 'Les boutons « Côté + 0,5 » changent le côté. Le tableau s’écrit en haut du tableau blanc.', fait: (s) => COTES.every((c) => toutes(s).some((d) => d.cote === c)) },
    { id: 'aire', titre: 'Le graphique de l’aire', consigne: 'Choisis la valeur d’un carreau vertical pour que 25 cm² tienne, puis place les cinq points côté → aire.', aide: 'L’axe vertical a 10 carreaux. Touche le quadrillage ou écris les coordonnées dans les réglages.', fait: (s) => traces(s.montage, 'aire') },
    { id: 'perimetre', titre: 'Le graphique du périmètre', consigne: 'Passe au graphique du périmètre et place les cinq points côté → périmètre.', aide: 'Les points de l’aire restent affichés, plus pâles.', fait: (s) => traces(s.montage, 'perimetre') },
    { id: 'comparer', titre: 'Compare', consigne: 'Enregistre une mesure avec les deux graphiques tracés et lis l’analyse.', aide: 'Les points sont-ils alignés avec l’origine ?', fait: (s) => toutes(s).some((d) => d.alignes.aire === false && d.alignes.perimetre === true) },
    { id: 'robinet', titre: 'L’eau monte', consigne: 'Au robinet, relève la hauteur d’eau minute par minute dans le fût vide, place au moins quatre points, puis fais de même avec la bassine. Enregistre.', aide: 'Un carreau vertical de 5 cm convient aux deux récipients. Un point peut glisser jusqu’à sa bonne place.', fait: (s) => toutes(s).some((d) => (['fut', 'bassine'] as const).every((r) => d.points[r].filter((p) => p.juste).length >= 4)) },
    { id: 'relation', titre: 'Ta propre relation', consigne: 'Relève deux grandeurs de la vie réelle (taille d’une plante jour après jour, température heure après heure…). Écris au moins quatre colonnes dans « Mon tableau », génère les points et annote celui qui te paraît le plus important.', aide: 'Choisis d’abord la valeur d’un carreau sur chaque axe. Touche un point pour lui écrire une note.', fait: (s) => s.montage.points.libre.length >= 4 && s.montage.points.libre.some((p) => !!p.note) },
  ],
  questions: [
    { id: 'q1', question: 'Quelle est l’aire d’un carré de côté 3 cm, en cm² ?', type: 'nombre', unite: 'cm²', tolerance: 0, attendu: () => 9, explication: '3 × 3 = 9.' },
    { id: 'q2', question: 'Quelle valeur, au minimum parmi 1, 2, 5 et 10, doit avoir un carreau vertical pour placer (5 ; 25) avec 10 carreaux ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 5, explication: '10 carreaux × 2 = 20 < 25 ; 10 × 5 = 50 ≥ 25.' },
    { id: 'q3', question: 'Quel graphique montre une situation de proportionnalité ?', type: 'choix', options: ['celui de l’aire', 'celui du périmètre', 'aucun'], correct: 1, explication: 'Les points du périmètre sont alignés avec l’origine (périmètre = 4 × côté) ; ceux de l’aire forment une courbe.' },
    { id: 'q4', question: 'Sur le graphique du périmètre, quelle ordonnée correspond à l’abscisse 4 ?', type: 'nombre', unite: 'cm', tolerance: 0, attendu: () => 16, explication: '4 × 4 = 16 cm.' },
    { id: 'q5', question: 'Dans le fût vide, l’eau monte de 5 cm par minute. Quelle hauteur atteint-elle après 6 minutes, en cm ?', type: 'nombre', unite: 'cm', tolerance: 0, attendu: () => 30, explication: '5 × 6 = 30 : la hauteur est proportionnelle à la durée.' },
    { id: 'q6', question: 'Le fût contient déjà 10 cm d’eau quand on ouvre le robinet. Comment sont les points du graphique ?', type: 'choix', options: ['alignés avec l’origine', 'alignés, mais pas avec l’origine', 'non alignés'], correct: 1, explication: 'La hauteur gagne toujours 5 cm par minute, mais elle part de 10 cm : la droite passe par (0 ; 10), pas par (0 ; 0). La hauteur n’est donc pas proportionnelle à la durée.' },
  ],
  conclusionAttendue: 'Chaque colonne d’un tableau de correspondance donne un point : la première valeur en abscisse, la seconde en ordonnée. On choisit des unités adaptées sur chaque axe (repère orthogonal) pour que tous les points tiennent. Le périmètre du carré est proportionnel à son côté : ses points sont alignés avec l’origine. L’aire ne l’est pas : quand le côté double, l’aire est multipliée par 4, et les points forment une courbe. L’eau du fût vide monte de la même hauteur chaque minute : ses points sont alignés avec l’origine. Dans la bassine qui s’élargit, elle monte de moins en moins vite.',
  defis: [
    {
      id: 'demi',
      titre: 'Un point entre deux',
      enonce: 'Sur le graphique de l’aire, place le point d’abscisse 3,5, puis enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.points.aire.some((p) => p.x === 3.5 && p.juste)) ? { ok: true, message: 'Bravo : (3,5 ; 12,25), car 3,5 × 3,5 = 12,25.' } : { ok: false, message: 'Il faut le point juste d’abscisse 3,5 sur le graphique de l’aire, enregistré.' }),
    },
    {
      id: 'six',
      titre: 'Le plus grand carré',
      enonce: 'Place le point de l’aire pour un côté de 6 cm, en choisissant une unité qui convient, puis enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.points.aire.some((p) => p.x === 6 && p.juste));
        return d ? { ok: true, message: `Bravo : (6 ; 36), avec un carreau de ${fr(d.pasY)} cm².` } : { ok: false, message: 'Il faut le point juste (6 ; …) sur le graphique de l’aire, enregistré.' };
      },
    },
    {
      id: 'entame',
      titre: 'Le fût entamé',
      enonce: 'Le fût contient déjà 10 cm d’eau. Au bout de combien de minutes l’eau atteint-elle 35 cm ? Place ce point sur le graphique du fût entamé, puis enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.points.entame.some((p) => p.x === 5 && p.y === 35)) ? { ok: true, message: 'Bravo : il manque 25 cm, et l’eau monte de 5 cm par minute, donc 5 minutes : (5 ; 35).' } : { ok: false, message: 'Il faut le point d’ordonnée 35 sur le graphique du fût entamé, enregistré. Combien de centimètres manque-t-il au départ ?' }),
    },
  ],
  limites: ['Côtés de 0,5 à 6 cm par pas de 0,5 ; relevés d’eau de 0 à 6 minutes.', 'Débit du robinet supposé constant (12 L par minute) ; hauteurs lues au demi-centimètre.', 'Relier les points est un choix : entre deux points placés, le graphique ne donne pas de valeur exacte.', 'Le tableau libre accepte sept colonnes de valeurs positives.'],
  pistesLibres: ['Place les points de l’aire pour 0,5, 1,5 et 2,5 cm.', 'Avec quel carreau vertical le graphique du périmètre est-il le plus lisible ?', 'Relie les points de la bassine : où l’eau monte-t-elle le plus vite ?'],
  exercicesComplementaires: [
    { titre: 'Choisir une unité', enonce: 'Les ordonnées d’un tableau vont de 0 à 450. Avec 10 carreaux, quelle valeur donner à un carreau ?', reponse: '50 (10 × 50 = 500 ≥ 450).' },
    { titre: 'Lire un graphique', enonce: 'Un graphique de périmètre passe par (2 ; 8). Est-ce un carré ?', reponse: 'Oui c’est compatible : 4 × 2 = 8.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Situation', 'Première grandeur', 'Seconde grandeur', 'Points justes'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—'];
      const justes = (r: Serie) => d.points[r].filter((p) => p.juste).length;
      if (d.scene === 'bassin') return [String(m.n), NOMS[d.recipient], `${d.minutes} min`, `${fr(d.hauteur)} cm`, String(justes(d.recipient))];
      if (d.scene === 'libre') return [String(m.n), 'mon tableau', '—', '—', String(d.points.libre.length)];
      return [String(m.n), 'plaque carrée', `côté ${fr(d.cote)} cm`, `${fr(d.perimetre)} cm ; ${fr(d.aire)} cm²`, `${justes('perimetre')} ; ${justes('aire')}`];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: (() => {
      const d = toutes(s).at(-1);
      if (!d) return [];
      const t = (r: Serie) => {
        const f = d.formes[r];
        if (!f) return `${NOMS[r]} : place au moins trois points justes.`;
        return `${NOMS[r]} : ${{ origine: 'les points justes sont alignés avec l’origine, c’est une situation de proportionnalité', droite: 'les points sont alignés, mais pas avec l’origine : ce n’est pas une situation de proportionnalité', courbe: 'les points ne sont pas alignés, ce n’est pas une situation de proportionnalité' }[f]}.`;
      };
      const vues = (['perimetre', 'aire', 'fut', 'entame', 'bassine', 'libre'] as Serie[]).filter((r) => d.points[r].length || r === 'perimetre' || r === 'aire');
      return vues.map(t);
    })(),
  }),
  montageInitial: () => graphiqueDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
