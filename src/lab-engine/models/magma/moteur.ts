/** Moteur « roches magmatiques ». */
import { definirMoteur, fr } from '../../core/atelier';
import { lame, plusGrand } from './lames';
import { DUREE_MAGMA, DUREE_SOUFRE, ECHANTILLONS, LAMES_TP, MILIEUX, ORIGINES, SORTIES, VERSION_MODELE_MAGMA, composition, dureeCristallisation, nbEchantillons, nbTextures, partChambre, rocheObtenue, sejourDit, tailleChambre, tailleSoufre, temperatureSoufre, minutes, textureObtenue, type Magma } from './modele';
import type { Texture } from './lames';

export interface ResultatMagma { temperature: number; duree: number; aiguilles: number; bienRanges: number; bonnesTextures: number; grandCristal: number; texture: Texture; nomRoche: string; phenocristaux: number; quartz: number; feldspath: number; mica: number; argile: number }
export type MesureMagma = Magma & ResultatMagma & { texte: string; valeur: string };
export const aiguillesDites = (t: number) => (t === 0 ? 'aucun cristal visible' : `aiguilles de ${fr(t, 1)} mm`);
export const moteurMagma = definirMoteur<Magma, ResultatMagma, MesureMagma>({
  id: 'magma',
  version: VERSION_MODELE_MAGMA,
  calculer(m) {
    const c = composition(m.ans);
    return { temperature: temperatureSoufre(m.milieu, m.etuve, minutes(m.milieu, m.secondes)), duree: dureeCristallisation(m.milieu, m.etuve), aiguilles: tailleSoufre(m.milieu, m.etuve), bienRanges: nbEchantillons(m), bonnesTextures: nbTextures(m), grandCristal: plusGrand(m.lame), texture: textureObtenue(m.sejour, m.sortie), nomRoche: rocheObtenue(m.origine, m.sejour, m.sortie), phenocristaux: partChambre(m.sejour) ? tailleChambre(m.sejour) : 0, quartz: c.quartz, feldspath: c.feldspath, mica: c.mica, argile: c.argile };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      soufre: () => [`Soufre refroidi : ${MILIEUX[m.milieu]}${m.milieu === 'etuve' ? ` à ${m.etuve} °C` : ''}`, m.secondes >= DUREE_SOUFRE ? aiguillesDites(r.aiguilles) : `${fr(r.temperature, 0)} °C, en cours`],
      echantillons: () => ['Échantillons bien rangés', `${r.bienRanges} sur ${ECHANTILLONS.length}`],
      lames: () => [`Textures reconnues (lame : ${LAMES_TP.includes(m.lame) ? lame(m.lame).nom : 'mystère'})`, `${r.bonnesTextures} sur ${LAMES_TP.length}, minéraux : ${m.mineraux.length} sur 3`],
      magma: () => [`Magma ${ORIGINES[m.origine]}, chambre : ${sejourDit(m.sejour)}, puis ${SORTIES[m.sortie]}`, m.avance >= DUREE_MAGMA ? `${r.nomRoche}, texture ${r.texture}` : 'refroidissement en cours'],
      alteration: () => [`${m.ans ? `Granite après ${sejourDit(m.ans)}` : 'Granite sain'}${m.lave ? ', arène lavée' : ''}`, `quartz ${fr(r.quartz, 0)} %, feldspath ${fr(r.feldspath, 0)} %, mica ${fr(r.mica, 0)} %, argile ${fr(r.argile, 0)} %`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
