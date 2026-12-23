/**
 * Mathématiques 5e, géométrie plane (référentiel `maths-5e`, chapitres G1 et G3 à G8).
 * Un même atelier : la planche aimantée, où l'on déplace les sommets d'une figure qui garde sa
 * nature, et l'objet réel qui a la même forme. Contenu original SymLab, à relire par un
 * professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import * as F from '../models/figures/modele';
import type { MesureFigures, ResultatFigures } from '../models/figures/moteur';

type Etat = EtatSession<F.Planche, ResultatFigures, MesureFigures>;
type Def = DefinitionExperience<F.Planche, ResultatFigures, MesureFigures>;

const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureFigures => !!d);
const cle = (d: MesureFigures) => d.points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(';');
/** Relevés de figures différentes les unes des autres. */
const differentes = (s: Etat, garder: (d: MesureFigures) => boolean = () => true) => [...new Map(mesures(s).filter(garder).map((d) => [cle(d), d])).values()];
const pres = (a: number, b: number, e = 0.06) => Math.abs(a - b) < e;
const trouve = (s: Etat, f: (d: MesureFigures) => boolean) => mesures(s).find(f) ?? null;
const verdict = (ok: boolean, bravo: string, sinon: string) => ({ ok, message: ok ? `Bravo : ${bravo}` : sinon });
const fr = F.nf;

const MATERIEL: Record<string, string> = {
  'planche-aimantee': 'Porter la figure : on fait glisser ses sommets.',
  regle: 'Mesurer les côtés et les diagonales, au millimètre.',
  rapporteur: 'Mesurer les angles, au degré.',
  'fils-laine': 'Matérialiser les diagonales.',
  'calque-transparent': 'Faire faire un demi-tour à la figure autour de O.',
  'objet-reel': 'Retrouver la figure dans un objet de la vie courante.',
};
const etapeMateriel = (ids: string[]) => ({
  id: 'materiel',
  titre: 'Découvre le matériel',
  consigne: 'Touche chaque instrument de la boîte à matériel, puis fais glisser un aimant de la planche.',
  aide: 'Sur la planche, appuie sur un aimant et déplace le doigt ou la souris. En vue 2D, les flèches du clavier marchent aussi.',
  fait: (s: Etat) => ids.every((x) => s.vus.includes(x)),
});
const etapeAvis = (n: number) => ({
  id: 'proprietes',
  titre: 'Toujours vrai ou pas toujours ?',
  consigne: 'Dans « Réglages », juge chaque propriété. Déplace les sommets pour chercher un contre-exemple avant de répondre.',
  aide: `${n} propriétés à juger. Une seule figure où la propriété est fausse suffit pour répondre « Pas toujours ».`,
  fait: (s: Etat) => F.avisTousJustes(s.montage),
});
const etapeObjet = (titre: string, consigne: string) => ({ id: 'objet', titre, consigne, aide: 'Bouton « Objet réel » sous la scène. Reviens à la planche pour changer la forme.', fait: (s: Etat) => s.vus.includes('objet-reel') });

interface Fiche {
  id: string;
  code: string;
  nomChapitre: string;
  slug: string;
  titre: string;
  famille: F.Famille;
  materiel: string[];
  depart?: Partial<F.Planche>;
  /** Défis qui partent d'un quadrilatère libre, ou d'un autre montage. */
  departs?: Record<string, () => F.Planche>;
}
type Reste = Pick<Def, 'problematique' | 'objectifs' | 'competences' | 'prerequis' | 'hypothese' | 'protocole' | 'questions' | 'conclusionAttendue' | 'defis' | 'pistesLibres' | 'exercicesComplementaires'> & { limites?: string[] };

function atelier(f: Fiche, reste: Reste): Def {
  const depart = () => ({ ...F.plancheDepart(f.famille), ...f.depart });
  const { limites = [], ...autres } = reste;
  return {
    id: f.id,
    version: '1.0.0',
    statut: 'a-verifier-scientifiquement',
    revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
    moteur: 'figures-mobiles',
    modele: { id: 'figures-mobiles', version: F.VERSION_MODELE_FIGURES, documentation: 'docs/lab/modeles/figures-mobiles.md' },
    discipline: 'maths',
    disciplineLabel: 'Mathématiques',
    classe: '5e',
    chapitre: `maths-5e:${f.code}`,
    chapitreTitre: `${f.code} · ${f.nomChapitre}`,
    chapitreUrl: `/bibliotheque/5e/mathematiques/${f.slug}`,
    titre: f.titre,
    dureeMinutes: 45,
    modes: ['guide', 'libre', 'defi'],
    materiel: f.materiel.map((equipement) => ({ equipement, quantite: 1, role: MATERIEL[equipement] })),
    securite: [],
    ...autres,
    limites: [...limites, 'La planche mesure 22 cm sur 14 cm ; les aimants se calent tous les demi-centimètres, sauf si tu enlèves le calage.', 'Les longueurs sont lues au millimètre et les angles au degré : une mesure ne remplace pas une démonstration.', 'Les objets réels sont représentés à une échelle indiquée sous la scène.'],
    analyse: (s) => {
      const d = mesures(s);
      const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—', m.donnees ? (f.famille === 'symetrie' ? fr(m.donnees.symetrie?.oa ?? 0) : fr(m.donnees.perimetre)) : '—', m.donnees ? (f.famille === 'symetrie' ? fr(m.donnees.symetrie?.oa2 ?? 0) : fr(m.donnees.aire, 2)) : '—']);
      const interpretation: string[] = [];
      if (f.famille === 'symetrie') {
        const j = d.filter((x) => x.symetrie?.juste).length;
        if (j) interpretation.push(`${j} relevé(s) avec OA = OA′ : O est le milieu de [AA′].`);
      } else {
        const familles = [...new Set(d.map((x) => x.nature))];
        for (const g of familles) interpretation.push(`${F.NOM_FAMILLE[g]} : ${d.filter((x) => x.nature === g).length} relevé(s).`);
        if (f.famille === 'triangle' && d.length) interpretation.push(`Somme des angles lus : ${[...new Set(d.map((x) => `${fr(x.angles.reduce((a, b) => a + F.lire(b, 1), 0), 0)}°`))].join(', ')} (l’arrondi au degré peut donner 179° ou 181°).`);
      }
      return { colonnes: f.famille === 'symetrie' ? ['n°', 'Relevé', 'OA (cm)', 'OA′ (cm)'] : ['n°', 'Relevé', 'Périmètre (cm)', 'Aire (cm²)'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
    },
    montageInitial: (mode, defiId) => (mode === 'defi' && defiId && f.departs?.[defiId] ? f.departs[defiId]() : depart()),
    boite: () => ({ ajoutables: [], restrictions: [] }),
  };
}
const libre = () => ({ ...F.plancheDepart('libre'), montrer: ['longueurs', 'angles'] as F.Affichage[] });

// ——— G1 · Symétrie centrale —————————————————————————————————————————————————————————————————

const justes = (s: Etat) => mesures(s).filter((d) => d.symetrie?.juste);
export const symetrieCentrale5e = atelier(
  { id: 'symetrie-centrale-5e', code: 'G1', nomChapitre: 'Symétrie centrale', slug: 'g1-symetrie-centrale', titre: 'Le demi-tour autour d’un point', famille: 'symetrie', materiel: ['planche-aimantee', 'regle', 'calque-transparent', 'objet-reel'], departs: { 'centre-cache': () => F.plancheDepart('symetrie'), 'propre-image': () => F.choisirFigure(F.plancheDepart('symetrie'), 'quadrilatere') } },
  {
    problematique: 'Où arrive une figure quand on lui fait faire un demi-tour autour d’un point ?',
    objectifs: ['Placer le symétrique d’un point par rapport à un centre O.', 'Tracer l’image d’une figure par une symétrie centrale.', 'Vérifier ce que la symétrie conserve : longueurs, angles, aires, alignement.', 'Reconnaître une figure qui a un centre de symétrie.'],
    competences: ['Construire', 'Vérifier une conjecture par la mesure', 'Raisonner'],
    prerequis: ['Milieu d’un segment', 'Symétrie orthogonale (6e)'],
    hypothese: { question: 'Le symétrique A′ du point A par rapport à O se trouve…', propositions: ['sur la droite (OA), de l’autre côté de O, à la même distance', 'n’importe où, à la même distance de O', 'au milieu de [OA]'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'calque-transparent']),
      { id: 'placer', titre: 'Place A′', consigne: 'Fais glisser l’aimant rouge A′ pour que O soit le milieu de [AA′], puis enregistre la mesure.', aide: 'A′ devient vert quand il est bien placé. Compte les carreaux de A à O, puis autant de O à A′.', fait: (s) => justes(s).length > 0 },
      { id: 'image', titre: 'Trace l’image et joue le demi-tour', consigne: 'Touche « Tracer l’image », puis « Demi-tour » : le calque tourne autour de O. Enregistre quand il est arrivé.', aide: 'Le calque jaune porte la figure de départ. Après un demi-tour, il recouvre l’image rouge.', fait: (s) => mesures(s).some((d) => d.symetrie?.tour) },
      { id: 'deplacer', titre: 'Change le centre', consigne: 'Déplace le centre O, replace A′ et enregistre une nouvelle mesure.', aide: 'Essaie de mettre O près de la figure, ou même dessus.', fait: (s) => new Set(justes(s).map((d) => `${d.centre.x},${d.centre.y}`)).size >= 2 },
      etapeAvis(4),
      etapeObjet('Le tissu wax', 'Va voir l’objet réel : retourne le tissu avec « Demi-tour ». Que remarques-tu ?'),
    ],
    questions: [
      { id: 'oa', question: 'Dans ta première mesure réussie, combien mesure OA′ ?', type: 'nombre', unite: 'cm', tolerance: 0.02, attendu: (s) => justes(s)[0]?.symetrie?.oa ?? null, explication: 'O est le milieu de [AA′] : OA′ = OA.' },
      { id: 'angle', question: 'De quel angle le calque a-t-il tourné ?', type: 'choix', options: ['90°', '180°', '360°'], correct: 1, explication: 'Un demi-tour, c’est une rotation de 180° autour du centre.' },
      { id: 'coord', question: 'O est l’origine du repère et M a pour coordonnées (3 ; −2). Quelles sont celles de M′ ?', type: 'choix', options: ['(−3 ; 2)', '(3 ; 2)', '(−2 ; 3)'], correct: 0, explication: 'Le demi-tour autour de l’origine change les deux coordonnées en leurs opposés.' },
      { id: 'droites', question: 'Une droite et son image par une symétrie centrale sont…', type: 'choix', options: ['perpendiculaires', 'parallèles', 'sécantes en O'], correct: 1, explication: 'L’image d’une droite est une droite qui lui est parallèle.' },
    ],
    conclusionAttendue: 'Le symétrique de A par rapport à O est le point A′ tel que O est le milieu de [AA′]. Tracer l’image d’une figure revient à lui faire faire un demi-tour autour de O. La symétrie centrale conserve les longueurs, les angles, les aires et l’alignement ; un segment et son image sont parallèles.',
    defis: [
      { id: 'propre-image', titre: 'Une figure qui est sa propre image', enonce: 'Déplace les sommets du quadrilatère et le centre O pour que la figure et son image soient confondues. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => !!d.symetrie?.confondue), 'ta figure a un centre de symétrie, c’est un parallélogramme, et O est le point où ses diagonales se coupent.', 'Il faut que chaque sommet ait pour symétrique un autre sommet. Pense aux diagonales.') },
      { id: 'centre-cache', titre: 'Le centre caché', enonce: 'Sans déplacer A, trouve où placer O pour que le symétrique de A soit exactement 10 carreaux à droite et 4 carreaux plus haut que A. Place A′ et enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => !!d.symetrie?.juste && pres(d.centre.x - d.points[0].x, 5) && pres(d.centre.y - d.points[0].y, 2)), 'O est au milieu de [AA′] : 5 carreaux à droite et 2 carreaux plus haut que A.', 'Le centre est le milieu de [AA′] : à la moitié du chemin.') },
    ],
    pistesLibres: ['Que se passe-t-il quand O est un sommet de la figure ?', 'Place O à l’intérieur de la figure : la figure et son image se recouvrent-elles ?', 'Essaie le drapeau : son image est-elle retournée comme dans un miroir ?'],
    exercicesComplementaires: [
      { titre: 'Milieu', enonce: 'A′ est le symétrique de A par rapport à O et AA′ = 9 cm. Calcule OA.', reponse: 'O est le milieu de [AA′], donc OA = 9 : 2 = 4,5 cm.' },
      { titre: 'Périmètre de l’image', enonce: 'Un triangle a pour côtés 4 cm, 5 cm et 7 cm. Quel est le périmètre de son image par une symétrie centrale ?', reponse: 'Les longueurs sont conservées : 4 + 5 + 7 = 16 cm.' },
    ],
  },
);

// ——— G3 · Parallélogramme ———————————————————————————————————————————————————————————————————

export const parallelogramme5e = atelier(
  { id: 'parallelogramme-5e', code: 'G3', nomChapitre: 'Parallélogramme', slug: 'g3-parallelogramme', titre: 'Le parallélogramme, de la planche à la balançoire', famille: 'parallelogramme', materiel: ['planche-aimantee', 'regle', 'rapporteur', 'fils-laine', 'objet-reel'], departs: { 'depuis-libre': libre } },
  {
    problematique: 'Pourquoi le banc d’une balançoire reste-t-il horizontal pendant tout le mouvement ?',
    objectifs: ['Découvrir les propriétés des côtés, des angles et des diagonales du parallélogramme.', 'Distinguer une propriété toujours vraie d’un cas particulier.', 'Construire un parallélogramme à partir de données partielles.'],
    competences: ['Mesurer', 'Chercher un contre-exemple', 'Construire'],
    prerequis: ['Droites parallèles', 'Symétrie centrale (G1)', 'Mesure d’un angle'],
    hypothese: { question: 'Si on déplace un sommet en gardant un parallélogramme, qu’est-ce qui reste vrai ?', propositions: ['les côtés opposés ont la même longueur', 'les quatre côtés ont la même longueur', 'les diagonales ont la même longueur'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'rapporteur', 'fils-laine']),
      { id: 'mesurer', titre: 'Mesure ton parallélogramme', consigne: 'Affiche les longueurs, les angles et les diagonales, puis enregistre la mesure.', aide: 'Touche un côté pour poser la règle, touche un aimant pour poser le rapporteur.', fait: (s) => mesures(s).some((d) => ['longueurs', 'angles', 'diagonales'].every((a) => d.montrer.includes(a as F.Affichage))) },
      { id: 'deformer', titre: 'Déforme-le et recommence', consigne: 'Fais glisser des sommets pour obtenir deux autres parallélogrammes très différents. Enregistre chacun.', aide: 'Le sommet opposé bouge tout seul : la figure reste un parallélogramme.', fait: (s) => differentes(s, (d) => d.natures.includes('parallelogramme')).length >= 3 },
      etapeAvis(6),
      etapeObjet('La balançoire', 'Va voir la balançoire : elle a les dimensions de ta figure. Compare la longueur du banc et celle de la poutre.'),
    ],
    questions: [
      { id: 'cd', question: 'Dans ta première mesure, combien mesure le côté [CD] ?', type: 'nombre', unite: 'cm', tolerance: 0.02, attendu: (s) => mesures(s)[0]?.cotes[2] ?? null, explication: 'Les côtés opposés [AB] et [CD] ont la même longueur.' },
      { id: 'angles', question: 'Un angle d’un parallélogramme mesure 70°. Combien mesure l’angle voisin ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 110, explication: 'Deux angles voisins ont pour somme 180° : 180 − 70 = 110.' },
      { id: 'centre', question: 'Le point où les diagonales se coupent est…', type: 'choix', options: ['le centre de symétrie du parallélogramme', 'toujours à égale distance des quatre sommets', 'un sommet'], correct: 0, explication: 'C’est le milieu des deux diagonales : un demi-tour autour de ce point échange les sommets opposés.' },
      { id: 'banc', question: 'Pourquoi le banc de la balançoire reste-t-il horizontal ?', type: 'choix', options: ['parce qu’il est lourd', 'parce que ses deux cordes sont égales et que le banc a la longueur de la poutre entre les cordes', 'parce que la poutre tourne'], correct: 1, explication: 'Les côtés opposés sont égaux : c’est un parallélogramme, et le banc reste parallèle à la poutre.' },
    ],
    conclusionAttendue: 'Dans un parallélogramme, les côtés opposés sont parallèles et de même longueur, les angles opposés ont la même mesure et les diagonales se coupent en leur milieu, qui est le centre de symétrie. Les diagonales ne sont égales que si le parallélogramme est un rectangle.',
    defis: [
      { id: 'partielles', titre: 'Avec trois données', enonce: 'Construis le parallélogramme ABCD avec AB = 7 cm, AD = 5 cm et un angle A de 53° (au degré près). Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.natures.includes('parallelogramme') && pres(d.cotes[0], 7) && pres(d.cotes[3], 5) && F.lire(d.angles[0], 1) === 53), 'deux côtés voisins et l’angle entre eux suffisent pour construire le parallélogramme.', 'Vérifie AB, AD et l’angle A. Astuce : pour AD, essaie 3 carreaux dans un sens et 4 dans l’autre.') },
      { id: 'aire-30', titre: 'Une aire de 30 cm²', enonce: 'Construis un parallélogramme de 30 cm² qui n’a aucun angle droit. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.natures.includes('parallelogramme') && !d.natures.includes('rectangle') && pres(d.aire, 30, 0.05)), 'aire = base × hauteur, et la hauteur n’est pas le côté incliné.', 'L’aire est base × hauteur. Affiche « Hauteurs » et « Aire ».') },
      { id: 'depuis-libre', titre: 'Sans aide de la planche', enonce: 'Ici, les quatre sommets sont libres. Place-les pour obtenir un parallélogramme qui n’est ni un rectangle ni un losange, puis enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.famille === 'libre' && d.nature === 'parallelogramme'), 'les côtés opposés sont bien parallèles deux à deux.', 'Compare les déplacements en carreaux de A vers B et de D vers C : ils doivent être les mêmes.') },
    ],
    pistesLibres: ['Peux-tu rendre les diagonales égales ? Quelle figure obtiens-tu ?', 'Peux-tu rendre les quatre côtés égaux ?', 'Tourne la figure de 15° : que deviennent les mesures ?'],
    exercicesComplementaires: [
      { titre: 'Périmètre', enonce: 'ABCD est un parallélogramme avec AB = 8 cm et BC = 5 cm. Calcule son périmètre.', reponse: '2 × (8 + 5) = 26 cm.' },
      { titre: 'Diagonales', enonce: 'Les diagonales du parallélogramme EFGH se coupent en O, et EG = 11 cm. Calcule EO.', reponse: 'O est le milieu de [EG], donc EO = 11 : 2 = 5,5 cm.' },
    ],
  },
);

// ——— G4 · Triangles —————————————————————————————————————————————————————————————————————————

const ccc = (s: Etat, l: number[]) =>
  trouve(s, (d) => {
    const c = [...d.cotes].sort((x, y) => x - y);
    return c.length === 3 && l.every((v, i) => pres(c[i], v));
  });
export const triangles5e = atelier(
  { id: 'triangles-5e', code: 'G4', nomChapitre: 'Triangles', slug: 'g4-triangles', titre: 'Construire et explorer des triangles', famille: 'triangle', materiel: ['planche-aimantee', 'regle', 'rapporteur', 'compas', 'objet-reel'] },
  {
    problematique: 'Peut-on toujours construire un triangle avec trois données ?',
    objectifs: ['Vérifier que la somme des angles d’un triangle vaut 180°.', 'Construire un triangle avec trois longueurs, deux longueurs et un angle, ou une longueur et deux angles.', 'Reconnaître des données impossibles.', 'Tracer hauteurs, médiatrices, bissectrices et cercle circonscrit.'],
    competences: ['Construire', 'Vérifier une inégalité', 'Raisonner'],
    prerequis: ['Mesure d’un angle (G2)', 'Médiatrice et cercle (6e)'],
    hypothese: { question: 'Avec des côtés de 9 cm, 4 cm et 3 cm, on obtient…', propositions: ['un triangle', 'aucun triangle', 'deux triangles différents'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'rapporteur', 'compas']),
      { id: 'somme', titre: 'La somme des angles', consigne: 'Affiche les angles. Enregistre trois triangles de formes très différentes.', aide: 'Fais un triangle très plat, un triangle avec un angle obtus, un triangle rectangle.', fait: (s) => differentes(s, (d) => d.famille === 'triangle' && d.montrer.includes('angles')).length >= 3 },
      { id: 'construire', titre: 'Trois longueurs au compas', consigne: 'Dans « Réglages », construis un triangle avec trois longueurs. Trouve ensuite trois longueurs qui ne donnent aucun triangle.', aide: 'Regarde les deux arcs de cercle : ils doivent se couper.', fait: (s) => [true, false].every((v) => s.montage.essais.some((e) => e.type === 'ccc' && e.possible === v)) },
      { id: 'angles', titre: 'Avec un ou deux angles', consigne: 'Construis un triangle avec deux longueurs et un angle, puis un autre avec une longueur et deux angles.', aide: 'Change le type de données dans la liste de « Réglages ».', fait: (s) => (['cac', 'aca'] as const).every((t) => s.montage.essais.some((e) => e.type === t && e.possible)) },
      { id: 'cercle', titre: 'Le cercle circonscrit', consigne: 'Affiche les médiatrices et le cercle circonscrit, déplace un sommet, puis enregistre.', aide: 'Le centre du cercle est à la même distance des trois sommets.', fait: (s) => mesures(s).some((d) => d.montrer.includes('cercle') && d.montrer.includes('mediatrices')) },
      etapeAvis(5),
      etapeObjet('La charpente', 'Va voir la charpente du toit : pourquoi est-elle faite de triangles ?'),
    ],
    questions: [
      { id: 'troisieme', question: 'Deux angles d’un triangle mesurent 48° et 67°. Combien mesure le troisième ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 65, explication: '180 − 48 − 67 = 65.' },
      { id: 'inegalite', question: 'Quelles longueurs permettent de construire un triangle ?', type: 'choix', options: ['3 cm, 4 cm, 8 cm', '5 cm, 6 cm, 7 cm', '2 cm, 3 cm, 5 cm'], correct: 1, explication: 'Le plus grand côté doit être plus court que la somme des deux autres : 7 est plus petit que 5 + 6.' },
      { id: 'centre', question: 'Le centre du cercle circonscrit est le point de rencontre…', type: 'choix', options: ['des hauteurs', 'des bissectrices', 'des médiatrices'], correct: 2, explication: 'Un point de la médiatrice de [AB] est à égale distance de A et de B.' },
      { id: 'grand', question: 'Dans ton premier triangle enregistré, combien mesure le plus grand angle ?', type: 'nombre', unite: '°', tolerance: 0.02, attendu: (s) => (mesures(s)[0] ? Math.max(...mesures(s)[0].angles) : null), explication: 'Le plus grand angle est en face du plus grand côté.' },
    ],
    conclusionAttendue: 'La somme des angles d’un triangle vaut toujours 180°. On peut construire un triangle avec trois longueurs seulement si la plus grande est plus petite que la somme des deux autres, et avec deux angles seulement si leur somme est plus petite que 180°. Les trois médiatrices se coupent au centre du cercle circonscrit, les trois bissectrices au centre du cercle inscrit et les trois hauteurs à l’orthocentre.',
    defis: [
      { id: 'cinq-six-sept', titre: 'Trois longueurs imposées', enonce: 'Construis un triangle de côtés 5 cm, 6 cm et 7 cm et enregistre-le.', reussi: (s) => verdict(!!ccc(s, [5, 6, 7]), 'les deux arcs se coupent parce que 7 est plus petit que 5 + 6.', 'Utilise la construction au compas dans « Réglages ».') },
      { id: 'hypotenuse', titre: 'L’angle droit et le cercle', enonce: 'Construis un triangle rectangle dont le plus grand côté mesure 10 cm, affiche son cercle circonscrit et enregistre. Où est le centre du cercle ?', reussi: (s) => verdict(!!trouve(s, (d) => d.famille === 'triangle' && d.natures.includes('rectangle') && pres(Math.max(...d.cotes), 10) && d.montrer.includes('cercle')), 'le centre du cercle est le milieu du plus grand côté, l’hypoténuse.', 'Essaie des côtés de l’angle droit de 6 cm et 8 cm, et affiche le cercle circonscrit.') },
      { id: 'dehors', titre: 'Des hauteurs qui sortent', enonce: 'Trouve un triangle dont les hauteurs se coupent en dehors du triangle. Affiche les hauteurs et enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.famille === 'triangle' && d.montrer.includes('hauteurs') && Math.max(...d.angles) > 90.01), 'c’est le cas dès qu’un angle est obtus.', 'Agrandis un angle au-delà de 90° et garde les hauteurs affichées.') },
    ],
    pistesLibres: ['Peux-tu faire un triangle avec deux angles obtus ?', 'Que devient le cercle circonscrit quand le triangle s’aplatit ?', 'Dans un triangle équilatéral, compare hauteurs, médiatrices et bissectrices.'],
    exercicesComplementaires: [
      { titre: 'Triangle isocèle', enonce: 'Un triangle isocèle a un angle au sommet principal de 40°. Calcule les deux autres angles.', reponse: '180 − 40 = 140, puis 140 : 2 = 70°. Chaque angle à la base mesure 70°.' },
      { titre: 'Constructible ?', enonce: 'Peut-on construire un triangle de côtés 12 cm, 5 cm et 6 cm ?', reponse: 'Non : 5 + 6 = 11, et 12 est plus grand que 11.' },
    ],
    limites: ['Dans la construction au compas, seuls les arcs situés du même côté de [AB] sont tracés.'],
  },
);

// ——— G5 · Trapèze ———————————————————————————————————————————————————————————————————————————

export const trapeze5e = atelier(
  { id: 'trapeze-5e', code: 'G5', nomChapitre: 'Trapèze', slug: 'g5-trapeze', titre: 'Le trapèze et la digue de la rizière', famille: 'trapeze', materiel: ['planche-aimantee', 'regle', 'rapporteur', 'fils-laine', 'objet-reel'], departs: { 'depuis-libre': libre } },
  {
    problematique: 'Comment calculer la surface de terre visible dans la coupe d’une digue ?',
    objectifs: ['Reconnaître un trapèze, ses bases et sa hauteur.', 'Distinguer trapèze rectangle et trapèze isocèle.', 'Calculer l’aire d’un trapèze.'],
    competences: ['Mesurer', 'Calculer une aire', 'Construire selon des contraintes'],
    prerequis: ['Droites parallèles', 'Aire du rectangle et du triangle (6e)'],
    hypothese: { question: 'Dans un trapèze quelconque, qu’est-ce qui est toujours vrai ?', propositions: ['deux côtés opposés sont parallèles', 'les diagonales se coupent en leur milieu', 'les côtés non parallèles sont égaux'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'rapporteur', 'fils-laine']),
      { id: 'mesurer', titre: 'Bases, hauteur et angles', consigne: 'Affiche les longueurs, les angles et la hauteur, puis enregistre la mesure.', aide: 'Les bases sont les deux côtés parallèles [AB] et [DC].', fait: (s) => mesures(s).some((d) => ['longueurs', 'angles', 'hauteurs'].every((a) => d.montrer.includes(a as F.Affichage))) },
      { id: 'variantes', titre: 'Trapèze rectangle, trapèze isocèle', consigne: 'Choisis « Isocèle », déforme-le et enregistre. Fais de même avec « Rectangle ».', aide: 'Regarde ce qui reste égal : les côtés ? les diagonales ? un angle droit ?', fait: (s) => (['isocele', 'rectangle'] as const).every((v) => mesures(s).some((d) => d.famille === 'trapeze' && d.variante === v)) },
      { id: 'aire', titre: 'Vérifie la formule de l’aire', consigne: 'Affiche l’aire, calcule ((B + b) × h) : 2 avec tes mesures, puis enregistre.', aide: 'B est la grande base, b la petite base et h la hauteur.', fait: (s) => mesures(s).some((d) => d.montrer.includes('aire')) },
      etapeAvis(5),
      etapeObjet('La digue', 'Va voir la digue : sa coupe est ton trapèze. Repère la crête, la base et la hauteur.'),
    ],
    questions: [
      { id: 'aire', question: 'Calcule l’aire de ton premier trapèze avec « Aire » affichée.', type: 'nombre', unite: 'cm²', tolerance: 0.03, attendu: (s) => trouve(s, (d) => d.montrer.includes('aire'))?.aire ?? null, explication: 'A = ((B + b) × h) : 2.' },
      { id: 'angles', question: 'Dans le trapèze ABCD de bases [AB] et [DC], l’angle A mesure 65°. Combien mesure l’angle D ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 115, explication: 'Les deux angles le long du côté [AD] ont pour somme 180° : 180 − 65 = 115.' },
      { id: 'isocele', question: 'Dans un trapèze isocèle, les diagonales…', type: 'choix', options: ['se coupent en leur milieu', 'ont la même longueur', 'sont toujours perpendiculaires'], correct: 1, explication: 'La figure a un axe de symétrie qui échange les deux diagonales.' },
    ],
    conclusionAttendue: 'Un trapèze est un quadrilatère qui a deux côtés opposés parallèles, ses bases. La hauteur est la distance entre les bases. Son aire est ((B + b) × h) : 2. Un trapèze isocèle a deux côtés non parallèles égaux et des diagonales égales ; un trapèze rectangle a deux angles droits.',
    defis: [
      { id: 'contraintes', titre: 'Un trapèze rectangle sur mesure', enonce: 'Construis un trapèze rectangle de bases 8 cm et 5 cm et de hauteur 4 cm. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.nature === 'trapeze' && d.angles.some((a) => pres(a, 90, 1e-6)) && d.hauteur !== null && pres(d.hauteur, 4) && [d.cotes[0], d.cotes[2]].sort((x, y) => x - y).every((v, i) => pres(v, [5, 8][i]))), 'son aire est ((8 + 5) × 4) : 2 = 26 cm².', 'Choisis « Rectangle », puis règle les bases et la hauteur avec les longueurs affichées.') },
      { id: 'aire-24', titre: 'Une digue de 24 cm²', enonce: 'Trouve un trapèze isocèle, qui n’est pas un parallélogramme, dont l’aire est 24 cm². Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.nature === 'trapeze' && pres(d.diagonales[0], d.diagonales[1], 1e-6) && pres(d.aire, 24, 0.05)), 'plusieurs trapèzes conviennent : (B + b) × h doit être égal à 48.', 'Cherche deux bases et une hauteur telles que (B + b) × h = 48.') },
      { id: 'depuis-libre', titre: 'Sommets libres', enonce: 'Les quatre sommets sont libres. Fais un trapèze qui n’est pas un parallélogramme et enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.famille === 'libre' && d.nature === 'trapeze'), 'deux côtés seulement sont parallèles.', 'Il faut exactement une paire de côtés parallèles.') },
    ],
    pistesLibres: ['Que devient l’aire quand on glisse la petite base sans changer sa longueur ?', 'À quel moment le trapèze devient-il un parallélogramme ?', 'Fais une digue plus haute sans changer sa base : combien de terre en plus ?'],
    exercicesComplementaires: [
      { titre: 'Un champ', enonce: 'Un champ a la forme d’un trapèze de bases 60 m et 40 m et de hauteur 30 m. Calcule son aire.', reponse: '((60 + 40) × 30) : 2 = 1 500 m².' },
      { titre: 'Trouver la hauteur', enonce: 'Un trapèze de bases 9 cm et 5 cm a une aire de 28 cm². Calcule sa hauteur.', reponse: '(9 + 5) × h : 2 vaut 7 × h, donc h = 28 : 7 = 4 cm.' },
    ],
  },
);

// ——— G6 · Rectangle —————————————————————————————————————————————————————————————————————————

const perimetre24 = (s: Etat) => differentes(s, (d) => d.natures.includes('rectangle') && pres(d.perimetre, 24, 0.05));
export const rectangle5e = atelier(
  { id: 'rectangle-5e', code: 'G6', nomChapitre: 'Rectangle', slug: 'g6-rectangle', titre: 'Le rectangle et l’enclos à moutons', famille: 'rectangle', materiel: ['planche-aimantee', 'regle', 'rapporteur', 'fils-laine', 'objet-reel'], departs: { penche: libre } },
  {
    problematique: 'Avec la même longueur de clôture, quel enclos donne le plus de place aux moutons ?',
    objectifs: ['Connaître les propriétés du rectangle : angles, côtés, diagonales.', 'Contrôler un rectangle avec ses diagonales, comme un maçon.', 'Distinguer aire et périmètre, et optimiser une surface.'],
    competences: ['Mesurer', 'Optimiser', 'Raisonner'],
    prerequis: ['Parallélogramme (G3)', 'Aire et périmètre du rectangle'],
    hypothese: { question: 'Avec 24 cm de contour, le rectangle de plus grande aire est…', propositions: ['le plus long et le plus étroit', 'le carré', 'ils ont tous la même aire'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'rapporteur', 'fils-laine']),
      { id: 'diagonales', titre: 'Mesure les diagonales', consigne: 'Affiche les longueurs et les diagonales, change la longueur et la largeur, et enregistre deux rectangles.', aide: 'Un seul aimant suffit : le sommet opposé ne bouge pas.', fait: (s) => differentes(s, (d) => d.natures.includes('rectangle') && d.montrer.includes('diagonales')).length >= 2 },
      { id: 'perimetre', titre: 'Même contour, aires différentes', consigne: 'Enregistre trois rectangles différents de périmètre 24 cm.', aide: 'Longueur + largeur = 12 cm. Le périmètre est affiché dans « Mesures ».', fait: (s) => perimetre24(s).length >= 3 },
      etapeAvis(6),
      etapeObjet('L’enclos', 'Va voir l’enclos : comment les deux cordes montrent-elles que les coins sont droits ?'),
    ],
    questions: [
      { id: 'diag', question: 'Une diagonale d’un rectangle mesure 13 cm. Combien mesure l’autre ?', type: 'nombre', unite: 'cm', tolerance: 0, attendu: () => 13, explication: 'Les diagonales d’un rectangle ont la même longueur.' },
      { id: 'meilleur', question: 'Parmi tes rectangles de périmètre 24 cm, quelle est la plus grande aire ?', type: 'nombre', unite: 'cm²', tolerance: 0.01, attendu: (s) => (perimetre24(s).length ? Math.max(...perimetre24(s).map((d) => d.aire)) : null), explication: 'Plus la longueur et la largeur sont proches, plus l’aire est grande.' },
      { id: 'reconnaitre', question: 'Un parallélogramme est un rectangle dès que…', type: 'choix', options: ['il a un angle droit', 'il a deux côtés égaux', 'ses diagonales se coupent en leur milieu'], correct: 0, explication: 'Un seul angle droit suffit, ou des diagonales de même longueur.' },
    ],
    conclusionAttendue: 'Un rectangle est un parallélogramme qui a un angle droit : ses quatre angles sont droits et ses diagonales ont la même longueur et le même milieu. Un parallélogramme dont les diagonales sont égales est un rectangle. Des rectangles de même périmètre peuvent avoir des aires différentes ; la plus grande est celle du carré.',
    defis: [
      { id: 'cloture', titre: 'Le plus grand enclos', enonce: 'Tu as 24 cm de clôture sur la planche. Trouve le rectangle qui a la plus grande aire et enregistre-le.', reussi: (s) => verdict(perimetre24(s).some((d) => pres(d.aire, 36, 0.05)), 'le carré de 6 cm de côté a une aire de 36 cm². Aucun autre rectangle de même périmètre ne fait mieux.', 'Garde un périmètre de 24 cm et rapproche la longueur de la largeur.') },
      { id: 'diagonale-10', titre: 'Une diagonale de 10 cm', enonce: 'Trouve un rectangle dont les côtés sont des nombres entiers de centimètres et dont la diagonale mesure exactement 10 cm. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.natures.includes('rectangle') && pres(d.diagonales[0], 10, 1e-6) && d.cotes.every((c) => pres(c, Math.round(c), 1e-6))), 'le rectangle de 8 cm sur 6 cm.', 'Affiche les diagonales et essaie des longueurs voisines de 8 cm.') },
      { id: 'penche', titre: 'Un rectangle penché', enonce: 'Les sommets sont libres. Construis un rectangle dont aucun côté ne suit le quadrillage, puis enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.famille === 'libre' && d.natures.includes('rectangle') && d.points.every((p, i) => { const q = d.points[(i + 1) % 4]; return Math.abs(p.x - q.x) > 0.1 && Math.abs(p.y - q.y) > 0.1; })), 'les diagonales sont égales et se coupent en leur milieu : c’est bien un rectangle.', 'Si un côté avance de 4 carreaux à droite et 2 en haut, le suivant avance de 1 à gauche et 2 en haut, par exemple.') },
    ],
    pistesLibres: ['Double la longueur sans changer la largeur : que devient l’aire ? et le périmètre ?', 'Trouve deux rectangles de même aire et de périmètres différents.', 'Quand les diagonales d’un rectangle sont-elles perpendiculaires ?'],
    exercicesComplementaires: [
      { titre: 'Clôture', enonce: 'Un enclos rectangulaire mesure 12 m sur 7 m. Quelle longueur de grillage faut-il ?', reponse: '2 × (12 + 7) = 38 m.' },
      { titre: 'Contrôle du maçon', enonce: 'Un maçon trace un quadrilatère avec des côtés opposés égaux. Ses diagonales mesurent 5 m et 5,2 m. Les coins sont-ils droits ?', reponse: 'Non : c’est un parallélogramme, mais ses diagonales ne sont pas égales, donc ce n’est pas un rectangle.' },
    ],
  },
);

// ——— G7 · Losange ———————————————————————————————————————————————————————————————————————————

const NATURES3 = ['losange', 'rectangle', 'carre'] as const;
export const losange5e = atelier(
  { id: 'losange-5e', code: 'G7', nomChapitre: 'Losange', slug: 'g7-losange', titre: 'Le losange et le cric de voiture', famille: 'losange', materiel: ['planche-aimantee', 'regle', 'rapporteur', 'fils-laine', 'objet-reel'], departs: { distinguer: libre } },
  {
    problematique: 'Comment un cric fait-il monter une voiture quand on tourne une vis horizontale ?',
    objectifs: ['Connaître les propriétés du losange : côtés, angles, diagonales.', 'Calculer l’aire d’un losange avec ses diagonales.', 'Distinguer losange, rectangle et carré.'],
    competences: ['Mesurer', 'Observer une transformation', 'Classer des figures'],
    prerequis: ['Parallélogramme (G3)', 'Médiatrice d’un segment'],
    hypothese: { question: 'Quand une diagonale d’un losange aux côtés fixes raccourcit, l’autre…', propositions: ['raccourcit aussi', 's’allonge', 'ne change pas'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'rapporteur', 'fils-laine']),
      { id: 'mesurer', titre: 'Côtés et diagonales', consigne: 'Affiche les longueurs, les angles et les diagonales, puis enregistre deux losanges différents.', aide: 'Le petit carré au centre montre que les diagonales sont perpendiculaires.', fait: (s) => differentes(s, (d) => d.natures.includes('losange') && d.montrer.includes('diagonales')).length >= 2 },
      { id: 'cric', titre: 'Barres rigides', consigne: 'Active « Barres rigides », rapproche A de C et enregistre au moins deux positions.', aide: 'Les côtés gardent leur longueur : quand AC diminue, BD augmente.', fait: (s) => differentes(s, (d) => d.rigide).length >= 2 },
      etapeAvis(6),
      etapeObjet('Le cric', 'Va voir le cric sous le taxi. Reviens à la planche, rapproche A et C, et regarde la voiture monter.'),
    ],
    questions: [
      { id: 'perim', question: 'Un losange a un côté de 7 cm. Quel est son périmètre ?', type: 'nombre', unite: 'cm', tolerance: 0, attendu: () => 28, explication: 'Les quatre côtés sont égaux : 4 × 7 = 28.' },
      { id: 'aire', question: 'Calcule l’aire de ton premier losange avec ses diagonales.', type: 'nombre', unite: 'cm²', tolerance: 0.03, attendu: (s) => trouve(s, (d) => d.natures.includes('losange') && d.montrer.includes('diagonales'))?.aire ?? null, explication: 'A = (AC × BD) : 2.' },
      { id: 'reconnaitre', question: 'Un parallélogramme dont les diagonales sont perpendiculaires est…', type: 'choix', options: ['un rectangle', 'un losange', 'un trapèze isocèle'], correct: 1, explication: 'C’est une façon de reconnaître un losange.' },
    ],
    conclusionAttendue: 'Un losange est un quadrilatère dont les quatre côtés sont égaux. C’est un parallélogramme : ses diagonales se coupent en leur milieu, et elles sont perpendiculaires. Son aire est (D × d) : 2. Si les côtés sont fixes, une diagonale s’allonge quand l’autre raccourcit : c’est le principe du cric.',
    defis: [
      { id: 'cote-5', titre: 'Côté 5 cm, aire 24 cm²', enonce: 'Construis un losange de côté 5 cm et d’aire 24 cm². Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.natures.includes('losange') && pres(d.cotes[0], 5) && pres(d.aire, 24, 0.05)), 'ses diagonales mesurent 8 cm et 6 cm : (8 × 6) : 2 = 24.', 'Le produit des diagonales doit être 48. Affiche les diagonales et l’aire.') },
      { id: 'monter', titre: 'Lève la voiture', enonce: 'Active les barres rigides et règle le cric pour que BD mesure au moins 9 cm, sans changer la longueur des barres. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.rigide && d.diagonales[1] >= 8.95 && pres(d.cotes[0], Math.sqrt(34), 0.02)), 'AC a raccourci, BD s’est allongée, et les barres n’ont pas changé.', 'Barres rigides activées, rapproche A et C jusqu’à BD = 9 cm. Si les barres ont changé de longueur, touche « Remettre ».') },
      { id: 'distinguer', titre: 'Losange, rectangle, carré', enonce: 'Avec des sommets libres, enregistre un losange qui n’est pas un carré, un rectangle qui n’est pas un carré, et un carré.', reussi: (s) => { const manque = NATURES3.filter((n) => !mesures(s).some((d) => d.nature === n)); return verdict(!manque.length, 'le carré est à la fois un rectangle et un losange.', `Il manque encore : ${manque.map((n) => F.NOM_FAMILLE[n]).join(', ')}.`); } },
    ],
    pistesLibres: ['Pour quel angle l’aire du losange à barres rigides est-elle la plus grande ?', 'Peux-tu rendre les diagonales égales ? Quelle figure obtiens-tu ?', 'Combien d’axes de symétrie a un losange ?'],
    exercicesComplementaires: [
      { titre: 'Un cerf-volant', enonce: 'Un losange a des diagonales de 60 cm et 40 cm. Calcule son aire.', reponse: '(60 × 40) : 2 = 1 200 cm².' },
      { titre: 'Angles', enonce: 'Un angle d’un losange mesure 50°. Calcule les trois autres.', reponse: 'L’angle opposé mesure 50° et les deux voisins 180 − 50 = 130°.' },
    ],
  },
);

// ——— G8 · Carré —————————————————————————————————————————————————————————————————————————————

export const carre5e = atelier(
  { id: 'carre-5e', code: 'G8', nomChapitre: 'Carré', slug: 'g8-carre', titre: 'Le carré et le carrelage de la terrasse', famille: 'carre', materiel: ['planche-aimantee', 'regle', 'rapporteur', 'fils-laine', 'objet-reel'], departs: { 'depuis-libre': libre } },
  {
    problematique: 'Pourquoi le carré est-il à la fois un rectangle et un losange ?',
    objectifs: ['Connaître toutes les propriétés du carré.', 'Construire un carré avec une mesure imposée : côté ou diagonale.', 'Trouver ses axes et son centre de symétrie.'],
    competences: ['Construire', 'Classer des figures', 'Calculer'],
    prerequis: ['Rectangle (G6)', 'Losange (G7)'],
    hypothese: { question: 'Combien un carré a-t-il d’axes de symétrie ?', propositions: ['2', '4', 'une infinité'] },
    protocole: [
      etapeMateriel(['planche-aimantee', 'regle', 'rapporteur', 'fils-laine']),
      { id: 'mesurer', titre: 'Tout mesurer', consigne: 'Affiche les longueurs, les angles et les diagonales, puis enregistre la mesure.', aide: 'Regarde les demi-diagonales : elles sont toutes les quatre égales.', fait: (s) => mesures(s).some((d) => ['longueurs', 'angles', 'diagonales'].every((a) => d.montrer.includes(a as F.Affichage))) },
      { id: 'tourner', titre: 'Un carré penché reste un carré', consigne: 'Fais glisser un sommet pour pencher et agrandir le carré, puis enregistre deux nouveaux carrés.', aide: 'Un carré posé sur une pointe n’est pas une autre figure : mesure-le.', fait: (s) => differentes(s, (d) => d.nature === 'carre').length >= 3 },
      etapeAvis(6),
      etapeObjet('Le carrelage', 'Va voir la terrasse : les carreaux ont la taille et l’inclinaison de ton carré. Affiche les diagonales pour voir les quatre axes.'),
    ],
    questions: [
      { id: 'angle', question: 'Quel angle une diagonale du carré fait-elle avec un côté ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 45, explication: 'La diagonale est un axe de symétrie : elle partage l’angle droit en deux angles de 45°.' },
      { id: 'aire', question: 'Quelle est l’aire de ton premier carré enregistré ?', type: 'nombre', unite: 'cm²', tolerance: 0.03, attendu: (s) => mesures(s).find((d) => d.nature === 'carre')?.aire ?? null, explication: 'A = côté × côté, ou (diagonale × diagonale) : 2.' },
      { id: 'classer', question: 'Quelle phrase est vraie ?', type: 'choix', options: ['Tout rectangle est un carré.', 'Tout carré est un losange.', 'Tout losange est un carré.'], correct: 1, explication: 'Le carré a quatre côtés égaux : c’est un losange qui a en plus des angles droits.' },
    ],
    conclusionAttendue: 'Un carré est à la fois un rectangle et un losange : quatre côtés égaux, quatre angles droits, des diagonales de même longueur, perpendiculaires et de même milieu. Il a quatre axes de symétrie et un centre de symétrie. Son aire est côté × côté.',
    defis: [
      { id: 'cote-5', titre: 'Un carré de 5 cm, mais penché', enonce: 'Construis un carré de côté 5 cm dont les côtés ne suivent pas le quadrillage. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.nature === 'carre' && pres(d.cotes[0], 5) && Math.abs(d.points[0].x - d.points[1].x) > 0.1 && Math.abs(d.points[0].y - d.points[1].y) > 0.1), 'par exemple 4 carreaux dans un sens et 3 dans l’autre.', 'Fais glisser un sommet et cherche la longueur 5 cm. Le centre du carré ne bouge pas.') },
      { id: 'aire-18', titre: 'Une aire de 18 cm²', enonce: 'Construis un carré d’aire 18 cm². Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.nature === 'carre' && pres(d.aire, 18, 0.05)), 'sa diagonale mesure 6 cm : (6 × 6) : 2 = 18.', 'Le côté n’est pas un nombre entier de centimètres. Cherche plutôt la diagonale.') },
      { id: 'depuis-libre', titre: 'Quatre sommets libres', enonce: 'Construis un carré en plaçant toi-même les quatre sommets. Enregistre.', reussi: (s) => verdict(!!trouve(s, (d) => d.famille === 'libre' && d.nature === 'carre'), 'côtés égaux et angles droits : c’est un carré.', 'Vérifie les quatre longueurs et les quatre angles.') },
    ],
    pistesLibres: ['Compte les carreaux de la terrasse quand le côté double.', 'Trouve un carré dont l’aire est le double de celle d’un autre.', 'Quel est le plus grand carré qui tient sur la planche ?'],
    exercicesComplementaires: [
      { titre: 'Carrelage', enonce: 'Une pièce de 4 m sur 3 m est pavée de carreaux carrés de 50 cm de côté. Combien de carreaux faut-il ?', reponse: '8 carreaux dans la longueur et 6 dans la largeur : 8 × 6 = 48 carreaux.' },
      { titre: 'Périmètre', enonce: 'Un carré a un périmètre de 34 cm. Calcule son côté.', reponse: '34 : 4 = 8,5 cm.' },
    ],
  },
);

export const FIGURES_5E = [symetrieCentrale5e, parallelogramme5e, triangles5e, trapeze5e, rectangle5e, losange5e, carre5e];
