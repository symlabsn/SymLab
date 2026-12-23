/** Moteur « translations et vecteurs ». */
import { definirMoteur, fr } from '../../core/atelier';
import { dist, pt } from '../commun/plan';
import { POSTES_T, VERSION_MODELE_TRANSLATION, imagesJustes, reussi, second, sens, total, vecteur, type PosteT, type Translation } from './modele';

export interface ResultatTranslation {
  nom: string;
  /** Longueurs des vecteurs AB, second déplacement et somme. */
  ab: number;
  bc: number;
  ac: number;
  sens: string;
  reussi: boolean;
  images: number;
}
export interface MesureTranslation {
  poste: PosteT;
  nom: string;
  valeurs: string;
  juste: boolean;
  egaux: boolean;
  texte: string;
}
const O = pt(0, 0);
export const moteurTranslation = definirMoteur<Translation, ResultatTranslation, MesureTranslation>({
  id: 'translations-vecteurs',
  version: VERSION_MODELE_TRANSLATION,
  calculer(m) {
    const v = vecteur(m);
    return { nom: POSTES_T.find(([id]) => id === m.poste)![1], ab: dist(O, v), bc: dist(O, second(m)), ac: dist(O, total(m)), sens: sens(v), reussi: reussi(m), images: imagesJustes(m).length };
  },
  mesurer(m, r) {
    const m_ = (v: number) => `${fr(v)} m`;
    const deux = m.poste === 'chasles' || m.poste === 'courant';
    const valeurs = m.poste === 'egaux' ? `flèches choisies : ${m.choix.map((i) => i + 1).join(', ') || 'aucune'}` : m.poste === 'image' ? `${r.images} image${r.images > 1 ? 's' : ''} juste${r.images > 1 ? 's' : ''} sur 3 ; AB = ${m_(r.ab)}` : `AB = ${m_(r.ab)}, ${r.sens}${deux ? ` ; second déplacement : ${m_(r.bc)} ; total : ${m_(r.ac)}` : ''}`;
    const juste = m.poste === 'image' ? r.images === 3 : m.poste === 'egaux' || m.poste === 'quatrieme' ? (m.verdict?.juste ?? false) : m.poste === 'chasles' ? m.resolues.includes('chasles') : r.reussi;
    return { poste: m.poste, nom: r.nom, valeurs, juste, egaux: m.poste === 'chasles' && m.resolues.includes('relais') && r.ab === r.bc, texte: `${r.nom} : ${valeurs}` };
  },
});
