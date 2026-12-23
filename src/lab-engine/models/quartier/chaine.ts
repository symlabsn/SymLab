/**
 * Chaîne de transmission des trois maladies (SVT 6e, L9 à L11) : étapes en boucle, barrières qui
 * coupent certaines étapes, cycle à remettre dans l'ordre. Mécanismes du cours, sans valeur chiffrée.
 */
import type { Maladie } from './modele';

export interface Etape {
  id: string;
  titre: string;
  texte: string;
}
export interface Barriere {
  id: string;
  nom: string;
  /** Étapes empêchées par cette barrière. */
  coupe: string[];
  texte: string;
}

export const ETAPES: Record<Maladie, Etape[]> = {
  paludisme: [
    { id: 'malade', titre: 'Dans le sang d’une personne malade', texte: 'Le plasmodium, un parasite formé d’une seule cellule, vit et se multiplie dans les globules rouges : la personne a de la fièvre.' },
    { id: 'pique-malade', titre: 'Un moustique pique la personne malade', texte: 'L’anophèle femelle aspire un peu de sang, et des plasmodiums avec lui.' },
    { id: 'moustique', titre: 'Dans le moustique', texte: 'Pendant une à deux semaines, les plasmodiums se multiplient dans l’estomac du moustique, puis gagnent ses glandes salivaires.' },
    { id: 'pique-sain', titre: 'Le moustique pique une personne saine', texte: 'En piquant, le moustique injecte un peu de salive, et des plasmodiums avec elle.' },
    { id: 'foie', titre: 'Dans le foie, puis le sang', texte: 'Les plasmodiums passent par le foie, puis entrent dans les globules rouges. Une à deux semaines plus tard, la personne tombe malade : la chaîne recommence.' },
  ],
  ascaridiase: [
    { id: 'intestin', titre: 'Dans l’intestin', texte: 'Le ver adulte vit dans l’intestin. La femelle pond chaque jour un très grand nombre d’œufs, trop petits pour être vus.' },
    { id: 'selles', titre: 'Les œufs sortent avec les selles', texte: 'Sans latrines, les selles laissées par terre déposent les œufs sur le sol.' },
    { id: 'sol', titre: 'Les œufs mûrissent dans le sol', texte: 'Dans un sol chaud et humide, une petite larve se forme dans l’œuf en quelques semaines : l’œuf devient infestant.' },
    { id: 'bouche', titre: 'Les œufs arrivent à la bouche', texte: 'On avale des œufs mûrs avec des mains sales ou des légumes mal lavés.' },
    { id: 'corps', titre: 'La larve voyage dans le corps', texte: 'La larve sort de l’œuf dans l’intestin, passe par le sang et les poumons, puis revient dans l’intestin où elle devient un ver adulte.' },
  ],
  cholera: [
    { id: 'malade', titre: 'Dans l’intestin d’une personne malade', texte: 'Le vibrion cholérique, une bactérie, se multiplie dans l’intestin : la personne a une forte diarrhée et perd beaucoup d’eau.' },
    { id: 'selles', titre: 'Les vibrions sortent avec les selles', texte: 'Sans latrines, les selles restent sur le sol.' },
    { id: 'eau', titre: 'L’eau est contaminée', texte: 'La pluie et les seaux sales entraînent les vibrions dans le puits ou le marigot. L’eau peut rester claire : on ne voit pas les microbes.' },
    { id: 'bouche', titre: 'Les vibrions arrivent à la bouche', texte: 'On boit l’eau contaminée, on mange avec des mains sales ou des aliments souillés.' },
    { id: 'corps', titre: 'Une nouvelle personne est malade', texte: 'En quelques heures à quelques jours, les vibrions se multiplient dans son intestin : la chaîne recommence.' },
  ],
};

export const BARRIERES: Record<Maladie, Barriere[]> = {
  paludisme: [
    { id: 'moustiquaire', nom: 'Moustiquaire imprégnée', coupe: ['pique-malade', 'pique-sain'], texte: 'Le moustique ne peut pas atteindre la personne qui dort, et l’insecticide l’éloigne ou le tue.' },
    { id: 'eaux', nom: 'Plus d’eau stagnante', coupe: ['moustique'], texte: 'Sans eau stagnante, les larves ne peuvent pas vivre : il n’y a presque plus de moustiques pour transporter le parasite.' },
    { id: 'soin', nom: 'Consulter et se soigner', coupe: ['malade'], texte: 'Le traitement donné par l’agent de santé élimine les plasmodiums du sang : le moustique ne peut plus en prendre.' },
    { id: 'vetements', nom: 'Vêtements longs le soir', coupe: ['pique-malade', 'pique-sain'], texte: 'La peau couverte est plus difficile à piquer. Cette protection est partielle : elle complète la moustiquaire.' },
  ],
  ascaridiase: [
    { id: 'latrines', nom: 'Latrines', coupe: ['selles'], texte: 'Les selles tombent dans une fosse fermée : les œufs n’arrivent plus sur le sol où l’on joue et cultive.' },
    { id: 'mains', nom: 'Mains lavées au savon', coupe: ['bouche'], texte: 'Le savon et l’eau emportent la terre et les œufs collés aux doigts, avant de manger et après les toilettes.' },
    { id: 'legumes', nom: 'Légumes bien lavés', coupe: ['bouche'], texte: 'L’eau potable emporte la terre et les œufs qui se trouvent sur les légumes et les fruits.' },
    { id: 'deparasitage', nom: 'Déparasitage', coupe: ['intestin'], texte: 'Le médicament donné par l’agent de santé élimine les vers. Il ne protège pas d’une nouvelle contamination.' },
  ],
  cholera: [
    { id: 'latrines', nom: 'Latrines', coupe: ['selles'], texte: 'Les selles restent dans une fosse fermée, loin du puits.' },
    { id: 'puits', nom: 'Puits protégé et couvert', coupe: ['eau'], texte: 'Une margelle, un couvercle et un seau propre empêchent la saleté d’entrer dans l’eau.' },
    { id: 'traitee', nom: 'Eau traitée', coupe: ['bouche'], texte: 'L’eau bouillie ou javellisée selon les consignes ne contient plus de vibrions vivants.' },
    { id: 'mains', nom: 'Mains lavées au savon', coupe: ['bouche'], texte: 'Le savon et l’eau propre éliminent les vibrions des mains, avant de manger et après les toilettes.' },
  ],
};

export interface Chaine {
  /** Rang de l'étape en cours. */
  etape: number;
  /** Étapes déjà vues, dans l'ordre de leur découverte. */
  vues: string[];
  barrieres: string[];
  /** Barrières qui ont déjà arrêté la chaîne devant l'élève. */
  arrets: string[];
  /** Nombre d'étapes remises dans l'ordre (jeu du cycle), fautes commises. */
  ordre: number;
  fautes: number;
}
export const chaineDepart = (m: Maladie): Chaine => ({ etape: 0, vues: [ETAPES[m][0].id], barrieres: [], arrets: [], ordre: 0, fautes: 0 });

/** Barrières posées qui empêchent l'étape donnée. */
export const coupures = (m: Maladie, c: Chaine, etape: number) => BARRIERES[m].filter((b) => c.barrieres.includes(b.id) && b.coupe.includes(ETAPES[m][etape].id));

/** Passe au maillon suivant, sauf si une barrière coupe le maillon où l'on est ou celui qui suit. */
export function suivre(m: Maladie, c: Chaine): { chaine: Chaine; arret: Barriere | null } {
  const n = ETAPES[m].length;
  const suivant = (c.etape + 1) % n;
  const b = [...coupures(m, c, c.etape), ...coupures(m, c, suivant)][0] ?? null;
  if (b) return { chaine: c.arrets.includes(b.id) ? c : { ...c, arrets: [...c.arrets, b.id] }, arret: b };
  const id = ETAPES[m][suivant].id;
  return { chaine: { ...c, etape: suivant, vues: c.vues.includes(id) ? c.vues : [...c.vues, id] }, arret: null };
}
export const allerEtape = (m: Maladie, c: Chaine, k: number): Chaine => {
  const id = ETAPES[m][k]?.id;
  // On ne revoit librement que les étapes déjà suivies.
  return id && c.vues.includes(id) ? { ...c, etape: k } : c;
};
export const basculerBarriere = (m: Maladie, c: Chaine, id: string): Chaine => (BARRIERES[m].some((b) => b.id === id) ? { ...c, barrieres: c.barrieres.includes(id) ? c.barrieres.filter((x) => x !== id) : [...c.barrieres, id] } : c);

/** Ordre d'affichage mélangé (fixe) des cartes du cycle. */
const MELANGE = [3, 0, 4, 2, 1];
export const cartes = (m: Maladie) => MELANGE.map((k) => ETAPES[m][k]);
/** L'élève touche les cartes dans l'ordre du cycle, à partir de la première étape. */
export function ranger(m: Maladie, c: Chaine, id: string): { chaine: Chaine; juste: boolean } {
  const juste = ETAPES[m][c.ordre]?.id === id;
  return { chaine: juste ? { ...c, ordre: c.ordre + 1 } : { ...c, fautes: c.fautes + 1 }, juste };
}

/** Organes que traversent la larve et le ver d'ascaris : maquette transparente du corps (L10). */
export const ORGANES: Record<string, { nom: string; role: string }> = {
  bouche: { nom: 'bouche', role: 'Les œufs mûrs entrent par la bouche, avec des mains sales ou un légume mal lavé.' },
  estomac: { nom: 'estomac', role: 'Les œufs avalés le traversent ; leur coque épaisse les protège.' },
  intestin: { nom: 'intestin grêle', role: 'Les larves sortent des œufs ici. Plus tard, les vers adultes y vivent et s’y nourrissent des aliments digérés.' },
  foie: { nom: 'foie', role: 'Entrée dans le sang, la larve passe par le foie, puis par le cœur.' },
  poumons: { nom: 'poumons', role: 'La larve grandit dans les poumons pendant une dizaine de jours : son passage peut faire tousser.' },
  gorge: { nom: 'gorge', role: 'La larve remonte jusqu’à la gorge. Elle est avalée une seconde fois et redescend dans l’intestin.' },
};

/** Parties de l'anophèle femelle que l'élève touche et nomme. */
export const PARTIES_ANOPHELE: Record<string, { nom: string; role: string }> = {
  trompe: { nom: 'trompe', role: 'Fine comme un cheveu, elle traverse la peau et aspire le sang.' },
  palpes: { nom: 'palpes', role: 'Aussi longs que la trompe : c’est le signe de la femelle anophèle.' },
  antennes: { nom: 'antennes', role: 'Elles sentent l’odeur et la chaleur de la peau.' },
  yeux: { nom: 'yeux', role: 'Deux gros yeux à facettes : elle voit la nuit les masses sombres.' },
  thorax: { nom: 'thorax', role: 'Il porte les ailes et les six pattes ; il contient aussi les glandes salivaires.' },
  ailes: { nom: 'ailes', role: 'Tachetées de clair et de sombre ; elles battent plusieurs centaines de fois par seconde.' },
  pattes: { nom: 'pattes', role: 'Six pattes longues et fines, comme chez tous les insectes.' },
  abdomen: { nom: 'abdomen', role: 'Il se gonfle de sang pendant la piqûre : ce sang nourrit les œufs.' },
};
