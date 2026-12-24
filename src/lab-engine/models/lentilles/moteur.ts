import { definirMoteur, fr } from '../../core/atelier';
import { DISTANCES, LENTILLES, PATIENTS, VERSION_MODELE_LENTILLES, auFoyer, convergente, image, tache, vision, type Image, type Lentilles, type Vision } from './modele';

export interface ResultatLentilles {
  image: Image;
  tache: number;
  vision: Vision;
  message: string;
}
export interface MesureLentilles {
  poste: string;
  lentille: string;
  OA: number;
  ecran: number;
  taille: number;
  nette: boolean;
  virtuelle: boolean;
  tache: number;
  patient: string;
  verre: number;
  texte: string;
}
export const signe = (v: number) => (v > 0 ? `+${fr(v)}` : fr(v));
export const nomVerre = (v: number) => (v === 0 ? 'sans verre' : `verre de ${signe(v)} δ`);

function messageImage(m: Lentilles, i: Image) {
  if (!convergente(m)) return 'Aucune image nette sur l’écran : une lentille divergente seule ne donne pas d’image réelle d’un objet.';
  if (i.OAi === null) return 'L’objet est au foyer : la lumière ressort en faisceaux parallèles, l’écran ne reçoit qu’une tache.';
  if (!i.reelle) return 'Aucune image sur l’écran. Regarde à travers la lentille : l’image est droite et agrandie, c’est une loupe.';
  if (i.nette) return `Image nette, renversée, ${Math.abs(i.gamma! + 1) < 0.02 ? 'de même taille que l’objet' : i.gamma! < -1 ? 'plus grande que l’objet' : 'plus petite que l’objet'}.`;
  return i.e < i.OAi ? 'Image floue : la lumière n’a pas fini de se rassembler. Essaie d’éloigner l’écran.' : 'Image floue : la lumière s’est déjà rassemblée avant l’écran. Rapproche-le.';
}
export function messageVision(m: Lentilles, v: Vision) {
  const qui = m.patient === 'temoin' ? 'L’œil sans défaut' : PATIENTS[m.patient].nom;
  const vu = DISTANCES[m.vue].nom;
  if (v.ecart < 0) return `${qui} voit flou ${vu} : l’image se forme avant la rétine.`;
  if (v.ecart > 0) return `${qui} voit flou ${vu} : l’image se formerait derrière la rétine.`;
  return `${qui} voit net ${vu}${v.effort > 0 ? `, en accommodant de ${fr(v.effort)} δ` : ', sans effort'}.`;
}
export const moteurLentilles = definirMoteur<Lentilles, ResultatLentilles, MesureLentilles>({
  id: 'lentilles-minces',
  version: VERSION_MODELE_LENTILLES,
  calculer(m) {
    const i = image(m);
    const t = tache(m);
    const v = vision(m.patient, m.vue, m.verre);
    const message = m.poste === 'oeil' ? messageVision(m, v) : m.poste === 'image' ? messageImage(m, i) : !convergente(m) ? `Le faisceau s’ouvre : la tache mesure ${fr(t, 1)} cm. La lentille est divergente.` : auFoyer(m) ? `Un point très lumineux : l’écran est au foyer image F′, à ${fr(m.xe - m.xl)} cm de la lentille.` : `La tache mesure ${fr(t, 1)} cm. Cherche la position où elle devient un point.`;
    return { image: i, tache: t, vision: v, message };
  },
  mesurer(m, r) {
    const { image: i, vision: v } = r;
    const texte =
      m.poste === 'foyer'
        ? `Faisceau parallèle, ${LENTILLES[m.lentille].nom}, écran à ${fr(i.e)} cm : tache de ${fr(r.tache, 1)} cm`
        : m.poste === 'image'
          ? `${LENTILLES[m.lentille].nom}, OA = ${fr(i.OA)} cm, écran à ${fr(i.e)} cm : ${i.nette ? `image nette de ${fr(i.taille!, 1)} cm` : i.reelle ? 'image floue' : 'pas d’image sur l’écran'}`
          : `${PATIENTS[m.patient].nom}, ${DISTANCES[m.vue].nom}, ${nomVerre(m.verre)} : ${v.nette ? 'net' : 'flou'}`;
    return { poste: m.poste, lentille: m.lentille, OA: i.OA, ecran: i.e, taille: i.nette ? i.taille! : 0, nette: m.poste === 'foyer' ? auFoyer(m) : m.poste === 'image' ? i.nette : v.nette, virtuelle: m.poste === 'image' && convergente(m) && i.OAi !== null && !i.reelle, tache: r.tache, patient: m.patient, verre: m.verre, texte };
  },
});
