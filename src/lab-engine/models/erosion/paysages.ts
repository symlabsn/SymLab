/**
 * Modèle « paysages du Sénégal » (SVT 6e, L12) : quatre paysages stylisés (littoral, vallée du
 * fleuve, savane, ville), chacun à deux époques. L'élève relève les éléments (relief, eau,
 * végétation, éléments humains), change de point de vue, compare deux paysages et retrouve ce qui
 * a changé, par la nature ou par l'Homme.
 * Les positions servent à la fois aux maquettes 3D et à la carte d'observation. Les maquettes
 * rapprochent et simplifient : ce ne sont ni des cartes exactes ni des lieux précis.
 * Faits et sources : docs/curriculum/validation-log.md (à relire par un professeur de SVT).
 */
export const LIEUX = ['littoral', 'vallee', 'savane', 'ville'] as const;
export type Lieu = (typeof LIEUX)[number];
export const CATEGORIES = ['relief', 'eau', 'vegetation', 'humain'] as const;
export type Categorie = (typeof CATEGORIES)[number];
export const NOM_CATEGORIE: Record<Categorie, string> = { relief: 'Relief', eau: 'Eau', vegetation: 'Végétation', humain: 'Élément humain' };
export const EPOQUES = ['avant', 'apres'] as const;
export type Epoque = (typeof EPOQUES)[number];
export const NOM_EPOQUE: Record<Epoque, string> = { avant: 'Autrefois', apres: 'Aujourd’hui' };
export const POINTS = ['hauteur', 'sol', 'ciel'] as const;
export type PointDeVue = (typeof POINTS)[number];
export const NOM_POINT: Record<PointDeVue, string> = { hauteur: 'En hauteur', sol: 'Au sol', ciel: 'Du ciel' };
export type Cause = 'nature' | 'homme';
export const NOM_CAUSE: Record<Cause, string> = { nature: 'surtout par la nature', homme: 'surtout par l’Homme' };

export interface Element {
  id: string;
  nom: string;
  categorie: Categorie;
  /** Position sur la maquette (x vers la droite, z vers l'observateur). */
  pos: [number, number];
  /** Hauteur de l'étiquette au-dessus du niveau de l'eau. */
  haut: number;
  rayon: number;
  /** Présent aux deux époques, ou à une seule. */
  quand?: Epoque;
  info: string;
  /** Ce qui a changé entre les deux époques. */
  change?: { cause: Cause; texte: string };
}
export interface Paysage {
  id: Lieu;
  nom: string;
  court: string;
  lieu: string;
  resume: string;
  elements: Element[];
}

export const PAYSAGES: Record<Lieu, Paysage> = {
  littoral: {
    id: 'littoral',
    nom: 'Littoral et Niayes',
    court: 'Littoral',
    lieu: 'côte nord, entre Dakar et Saint-Louis',
    resume: 'Une plage, une dune poussée par le vent et, derrière elle, une cuvette humide où l’on cultive des légumes.',
    elements: [
      { id: 'ocean', nom: 'Océan', categorie: 'eau', pos: [-4.6, 0.4], haut: 0.35, rayon: 1.1, info: 'L’océan Atlantique. Ses vagues usent la côte et déplacent le sable.' },
      { id: 'plage', nom: 'Plage', categorie: 'relief', pos: [-1.35, -0.7], haut: 0.45, rayon: 0.6, info: 'Bande de sable en pente douce. Le sable est meuble : les vagues le déplacent facilement.', change: { cause: 'nature', texte: 'La plage est plus étroite : la mer a gagné du terrain. Les vagues emportent le sable ; prendre du sable pour construire aggrave ce recul.' } },
      { id: 'dune', nom: 'Dune', categorie: 'relief', pos: [0.75, 1.9], haut: 1.4, rayon: 0.75, info: 'Colline de sable construite par le vent, qui pousse les grains depuis la plage.' },
      { id: 'filaos', nom: 'Filaos', categorie: 'vegetation', pos: [0.65, -1.5], haut: 2.05, rayon: 0.9, quand: 'apres', info: 'Arbres plantés en bande le long de la côte. Leurs racines tiennent le sable.', change: { cause: 'homme', texte: 'Des filaos ont été plantés pour fixer la dune : avant, le vent la poussait vers les cultures.' } },
      { id: 'mare', nom: 'Mare de la niaye', categorie: 'eau', pos: [3.1, 1.75], haut: 0.4, rayon: 0.65, info: 'Dans la cuvette, l’eau souterraine est tout près de la surface.' },
      { id: 'palmiers', nom: 'Palmiers à huile', categorie: 'vegetation', pos: [5.0, 2.7], haut: 1.6, rayon: 0.7, info: 'Ils poussent dans la cuvette, parce que le sol y reste humide.' },
      { id: 'jardins', nom: 'Jardins maraîchers', categorie: 'humain', pos: [4.15, 0.55], haut: 0.45, rayon: 0.85, info: 'Planches de choux et d’oignons, arrosées avec l’eau de la cuvette. Une plante cultivée est un élément humain.', change: { cause: 'homme', texte: 'Les jardins sont plus grands : ils nourrissent les villes.' } },
      { id: 'village', nom: 'Village de pêcheurs', categorie: 'humain', pos: [4.0, -2.4], haut: 0.95, rayon: 1.1, info: 'Maisons construites en arrière de la dune, à l’abri du vent.', change: { cause: 'homme', texte: 'Le village s’est agrandi : maisons en dur à la place des cases.' } },
      { id: 'pirogues', nom: 'Pirogues', categorie: 'humain', pos: [-1.35, 1.4], haut: 0.55, rayon: 0.55, info: 'Bateaux en bois peints, tirés sur la plage après la pêche.' },
    ],
  },
  vallee: {
    id: 'vallee',
    nom: 'Vallée du fleuve Sénégal',
    court: 'Vallée',
    lieu: 'nord du pays, près du delta',
    resume: 'Un fleuve qui serpente dans une plaine très plate, inondée quand l’eau monte.',
    elements: [
      { id: 'fleuve', nom: 'Fleuve Sénégal', categorie: 'eau', pos: [-1.1, -0.55], haut: 0.35, rayon: 0.7, info: 'Il use ses berges, transporte de la terre et la dépose dans la plaine.' },
      { id: 'plaine', nom: 'Plaine inondable', categorie: 'relief', pos: [4.6, 2.6], haut: 0.45, rayon: 1, info: 'Terrain très plat, fait de l’argile déposée par le fleuve. L’argile retient l’eau.' },
      { id: 'butte', nom: 'Terrasse de sable', categorie: 'relief', pos: [-3.4, -3.1], haut: 1.05, rayon: 1, info: 'Terrain un peu plus haut, que la crue n’atteint pas. On l’appelle le diéri.' },
      { id: 'gonakiers', nom: 'Gonakiers', categorie: 'vegetation', pos: [2.7, -2.3], haut: 1.3, rayon: 0.95, info: 'Arbres épineux qui supportent d’avoir les pieds dans l’eau pendant la crue.', change: { cause: 'homme', texte: 'Il reste moins de gonakiers : on a coupé du bois et défriché pour cultiver.' } },
      { id: 'typha', nom: 'Typha', categorie: 'vegetation', pos: [1.35, 0.85], haut: 0.75, rayon: 0.6, quand: 'apres', info: 'Grandes herbes à épis bruns qui envahissent les rives d’eau douce et calme.', change: { cause: 'homme', texte: 'Le typha s’est étendu : le barrage garde l’eau douce toute l’année, et cette plante en profite.' } },
      { id: 'rizieres', nom: 'Rizières', categorie: 'humain', pos: [-2.7, 2.35], haut: 0.45, rayon: 1.2, quand: 'apres', info: 'Champs plats entourés de petites digues, où l’on garde une mince couche d’eau.', change: { cause: 'homme', texte: 'La plaine a été aménagée en rizières irriguées.' } },
      { id: 'canal', nom: 'Canal d’irrigation', categorie: 'humain', pos: [0.35, 2.3], haut: 0.45, rayon: 0.5, quand: 'apres', info: 'Fossé creusé par l’Homme. Il conduit l’eau du fleuve vers les champs.', change: { cause: 'homme', texte: 'Le canal a été creusé pour arroser les rizières.' } },
      { id: 'barrage', nom: 'Barrage', categorie: 'humain', pos: [4.75, 0.05], haut: 1.05, rayon: 0.8, quand: 'apres', info: 'Mur à portes construit en travers du fleuve. Celui de Diama date de 1986 : il bloque l’eau salée de la mer.', change: { cause: 'homme', texte: 'Un barrage a été construit : l’eau douce reste derrière lui.' } },
      { id: 'village', nom: 'Village', categorie: 'humain', pos: [-0.4, -3.0], haut: 0.95, rayon: 0.95, info: 'Bâti sur un terrain un peu plus haut, à l’abri des crues.' },
    ],
  },
  savane: {
    id: 'savane',
    nom: 'Savane du Ferlo',
    court: 'Savane',
    lieu: 'centre-nord du pays',
    resume: 'Une grande étendue d’herbe, avec des arbres dispersés, où passent les troupeaux.',
    elements: [
      { id: 'butte', nom: 'Butte cuirassée', categorie: 'relief', pos: [-3.8, -2.35], haut: 1.75, rayon: 1.5, info: 'Son sommet plat est une croûte dure de latérite. Elle a protégé la butte ; autour, la roche tendre a été usée.' },
      { id: 'plaine', nom: 'Plaine', categorie: 'relief', pos: [-0.9, 2.7], haut: 0.5, rayon: 1, info: 'Terrain presque plat, couvert de sable.' },
      { id: 'mare', nom: 'Mare temporaire', categorie: 'eau', pos: [2.0, 1.65], haut: 0.4, rayon: 0.95, info: 'Elle se remplit pendant la saison des pluies et sèche ensuite.' },
      { id: 'acacias', nom: 'Acacias', categorie: 'vegetation', pos: [-2.7, 0.75], haut: 1.35, rayon: 0.9, info: 'Arbres à petites feuilles et à épines : ils supportent la sécheresse.', change: { cause: 'nature', texte: 'Il y a moins d’arbres : plusieurs longues sécheresses en ont fait mourir. La coupe et les troupeaux y ajoutent leur effet.' } },
      { id: 'baobab', nom: 'Baobab', categorie: 'vegetation', pos: [0.55, -0.95], haut: 1.75, rayon: 0.6, info: 'Son énorme tronc garde de l’eau pour la saison sèche.' },
      { id: 'herbes', nom: 'Tapis d’herbes', categorie: 'vegetation', pos: [4.6, 3.0], haut: 0.5, rayon: 0.9, info: 'Vert après les pluies, jaune en saison sèche.' },
      { id: 'troupeau', nom: 'Troupeau', categorie: 'humain', pos: [0.35, 1.0], haut: 0.55, rayon: 0.75, info: 'Des moutons conduits par un berger : l’élevage est une activité humaine.' },
      { id: 'campement', nom: 'Campement', categorie: 'humain', pos: [4.6, -0.35], haut: 0.85, rayon: 0.75, info: 'Cases de paille d’une famille d’éleveurs.', change: { cause: 'homme', texte: 'Le campement s’est agrandi : depuis le forage, des familles restent toute l’année.' } },
      { id: 'forage', nom: 'Forage et château d’eau', categorie: 'humain', pos: [2.75, -2.55], haut: 1.95, rayon: 0.9, quand: 'apres', info: 'Il pompe l’eau profonde pour les familles et les troupeaux, même en saison sèche.', change: { cause: 'homme', texte: 'Un forage a été construit. Autour, le sol est nu : beaucoup d’animaux viennent y boire et piétinent l’herbe.' } },
    ],
  },
  ville: {
    id: 'ville',
    nom: 'Ville au pied des Mamelles',
    court: 'Ville',
    lieu: 'Dakar',
    resume: 'Deux collines d’origine volcanique et une falaise au bord de l’océan, entourées par la ville.',
    elements: [
      { id: 'mamelles', nom: 'Mamelles', categorie: 'relief', pos: [-0.9, -2.45], haut: 2.55, rayon: 1.5, info: 'Deux collines de roche volcanique dure : elles ont résisté à l’érosion mieux que les terrains voisins.' },
      { id: 'falaise', nom: 'Falaise', categorie: 'relief', pos: [-3.15, 1.1], haut: 1.05, rayon: 0.7, info: 'Pente très raide, au bord de la mer. La roche dure résiste, mais les vagues la rongent à la base.' },
      { id: 'ocean', nom: 'Océan', categorie: 'eau', pos: [-5.1, 0.2], haut: 0.35, rayon: 0.8, info: 'Ses vagues frappent la falaise.' },
      { id: 'arbres', nom: 'Arbres et buissons', categorie: 'vegetation', pos: [1.7, -1.35], haut: 1.35, rayon: 0.9, info: 'Baobabs, buissons et arbres d’ombrage.', change: { cause: 'homme', texte: 'Il reste moins d’arbres : la ville a pris leur place.' } },
      { id: 'phare', nom: 'Phare', categorie: 'humain', pos: [-1.75, -2.45], haut: 3.05, rayon: 0.4, info: 'Allumé en 1864 sur la plus haute des deux collines, il guide les bateaux.' },
      { id: 'maisons', nom: 'Maisons basses', categorie: 'humain', pos: [-1.35, 1.95], haut: 1.3, rayon: 0.95, info: 'Maisons d’un seul niveau, autour d’une cour.' },
      { id: 'immeubles', nom: 'Immeubles', categorie: 'humain', pos: [3.75, -1.5], haut: 2.75, rayon: 1.3, quand: 'apres', info: 'Bâtiments à plusieurs étages : beaucoup de familles sur peu de terrain.', change: { cause: 'homme', texte: 'Des immeubles ont été construits : la ville s’est étendue et a grandi en hauteur.' } },
      { id: 'route', nom: 'Route', categorie: 'humain', pos: [1.2, 1.0], haut: 0.85, rayon: 0.7, info: 'Elle relie les quartiers.', change: { cause: 'homme', texte: 'La piste de terre est devenue une route goudronnée, avec beaucoup de voitures.' } },
      { id: 'mosquee', nom: 'Mosquée', categorie: 'humain', pos: [3.6, 2.6], haut: 2.1, rayon: 0.7, info: 'Son minaret se voit de loin : c’est un bon repère pour lire le paysage.' },
    ],
  },
};

export const element = (l: Lieu, id: string) => PAYSAGES[l].elements.find((e) => e.id === id);
export const visible = (e: Element, epoque: Epoque) => !e.quand || e.quand === epoque;
export const elementsVisibles = (l: Lieu, epoque: Epoque) => PAYSAGES[l].elements.filter((e) => visible(e, epoque));

/** Plans d'un paysage vu du sol (l'observateur est au bord avant de la maquette). */
export type Plan = 'premier plan' | 'second plan' | 'arrière-plan';
export const planDe = (e: Element): Plan => (e.pos[1] > 1.35 ? 'premier plan' : e.pos[1] > -1.2 ? 'second plan' : 'arrière-plan');

export type Releves = Partial<Record<Lieu, Record<string, Categorie>>>;
export type Changements = Partial<Record<Lieu, Record<string, Cause | 'inchange'>>>;
export interface Observation {
  station: 'paysages' | 'comparer' | 'bac';
  lieu: Lieu;
  epoque: Epoque;
  point: PointDeVue;
  points: PointDeVue[];
  releves: Releves;
  changements: Changements;
  comparaison: [Lieu, Lieu];
}
export const observationDepart = (): Observation => ({ station: 'paysages', lieu: 'littoral', epoque: 'apres', point: 'hauteur', points: ['hauteur'], releves: {}, changements: {}, comparaison: ['littoral', 'savane'] });

const poser = <T,>(t: Partial<Record<Lieu, Record<string, T>>>, l: Lieu, id: string, v: T) => ({ ...t, [l]: { ...(t[l] ?? {}), [id]: v } });

export const allerStation = <T extends Observation>(o: T, station: Observation['station']): T => ({ ...o, station });
export const choisirLieu = <T extends Observation>(o: T, lieu: Lieu): T => ({ ...o, lieu });
export const choisirEpoque = <T extends Observation>(o: T, epoque: Epoque): T => ({ ...o, epoque });
export const choisirPoint = <T extends Observation>(o: T, point: PointDeVue): T => ({ ...o, point, points: o.points.includes(point) ? o.points : [...o.points, point] });
export function choisirComparaison<T extends Observation>(o: T, rang: 0 | 1, lieu: Lieu): T {
  const c: [Lieu, Lieu] = [...o.comparaison];
  // Deux paysages différents : choisir celui d'en face échange les deux.
  if (c[1 - rang] === lieu) c[1 - rang] = c[rang];
  c[rang] = lieu;
  return { ...o, comparaison: c };
}
/** L'élève range un élément dans une catégorie (juste ou non : la réponse reste modifiable). */
export function annoter<T extends Observation>(o: T, id: string, categorie: Categorie): T {
  const e = element(o.lieu, id);
  if (!e || !visible(e, o.epoque)) return o;
  return { ...o, releves: poser(o.releves, o.lieu, id, categorie) };
}
/** L'élève dit si l'élément a changé entre les deux époques, et par quelle cause surtout. */
export function jugerChangement<T extends Observation>(o: T, id: string, avis: Cause | 'inchange'): T {
  return element(o.lieu, id) ? { ...o, changements: poser(o.changements, o.lieu, id, avis) } : o;
}

export const releveJuste = (o: Observation, l: Lieu, id: string) => o.releves[l]?.[id] === element(l, id)?.categorie;
export const changementJuste = (o: Observation, l: Lieu, id: string) => o.changements[l]?.[id] === (element(l, id)?.change?.cause ?? 'inchange');
/** Transformations retrouvées dans un paysage (bonne cause). */
export const transformationsTrouvees = (o: Observation, l: Lieu) => PAYSAGES[l].elements.filter((e) => e.change && changementJuste(o, l, e.id));
export const nombreTransformations = (l: Lieu) => PAYSAGES[l].elements.filter((e) => e.change).length;

export interface BilanLieu {
  lieu: Lieu;
  total: number;
  justes: number;
  /** Éléments bien rangés, par catégorie. */
  parCategorie: Record<Categorie, string[]>;
  transformations: number;
}
export function bilan(o: Observation, l: Lieu): BilanLieu {
  const bons = PAYSAGES[l].elements.filter((e) => releveJuste(o, l, e.id));
  return {
    lieu: l,
    total: PAYSAGES[l].elements.length,
    justes: bons.length,
    parCategorie: Object.fromEntries(CATEGORIES.map((c) => [c, bons.filter((e) => e.categorie === c).map((e) => e.nom)])) as Record<Categorie, string[]>,
    transformations: transformationsTrouvees(o, l).length,
  };
}
/** Une fiche est complète quand les quatre catégories sont représentées et six éléments bien rangés. */
export const ficheComplete = (b: BilanLieu) => b.justes >= 6 && CATEGORIES.every((c) => b.parCategorie[c].length > 0);
