import { definirMoteur, fr } from '../../core/atelier';
import { ETAL, HEURES, JALON, OBJETS, VERSION_MODELE_THALES, etal, fleuve, ombre, type Thales } from './modele';

export interface Rapport {
  nom: string;
  haut: number | null;
  bas: number | null;
  valeur: number | null;
}
export interface ResultatThales {
  ok: boolean;
  rapports: Rapport[];
  message: string;
}
export interface MesureThales {
  mode: string;
  situation: string;
  ok: boolean;
  rapports: string;
  resultat: string;
  texte: string;
}
const r = (nom: string, haut: number | null, bas: number | null): Rapport => ({ nom, haut, bas, valeur: haut !== null && bas !== null && bas !== 0 ? haut / bas : null });
export const moteurThales = definirMoteur<Thales, ResultatThales, MesureThales>({
  id: 'thales-terrain',
  version: VERSION_MODELE_THALES,
  calculer(m) {
    if (m.mode === 'ombre') {
      const o = ombre(m);
      const su = m.resolues.includes(`hauteur:${m.objet}`);
      return { ok: o.aligne, rapports: [r('OM/OA', o.OM, o.OA), r('MN/AB', JALON, su ? o.AB : null)], message: o.aligne ? 'Les deux ombres finissent au même point O : (MN) // (AB).' : o.ecart > 0 ? 'L’ombre du jalon s’arrête avant celle de l’objet : éloigne le jalon de l’objet.' : 'L’ombre du jalon dépasse : rapproche le jalon de l’objet.' };
    }
    if (m.mode === 'fleuve') {
      const f = fleuve(m);
      return { ok: f.aligne, rapports: [r('OD/OB', m.od, m.ob), r('DE/AB', m.de, m.resolues.some((k) => k.startsWith('largeur:')) ? 24 : null)], message: f.aligne ? 'E, O et A sont alignés, (DE) et (AB) sont parallèles.' : f.ecart < 0 ? 'La visée passe à côté de A, au-delà : augmente DE.' : 'La visée passe à côté de A, en deçà : diminue DE.' };
    }
    const e = etal(m);
    return { ok: e.parallele, rapports: [r('OA/OB', ETAL.OA, ETAL.OB), r('OC/OE', m.oc, ETAL.OE)], message: e.parallele ? 'Les deux rapports sont égaux : le plateau est parallèle au sol.' : `Les rapports sont différents : le plateau penche de ${fr(Math.abs(e.pente))}°.` };
  },
  mesurer(m, res) {
    const situation = m.mode === 'ombre' ? `${OBJETS[m.objet].nom}, ${HEURES[m.heure].nom}` : m.mode === 'fleuve' ? `fleuve, OB = ${m.ob} m, OD = ${m.od} m` : `étal, OC = ${m.oc} cm`;
    const rapports = res.rapports.map((k) => (k.haut === null || k.bas === null ? `${k.nom} : ?` : `${k.nom} = ${fr(k.haut)}/${fr(k.bas)}`)).join(' ; ');
    const su = m.mode === 'ombre' ? m.resolues.includes(`hauteur:${m.objet}`) : m.mode === 'fleuve' ? m.resolues.some((k) => k.startsWith('largeur:')) : true;
    const resultat = m.mode === 'ombre' ? (su ? `AB = ${fr(OBJETS[m.objet].h)} m` : 'AB à calculer') : m.mode === 'fleuve' ? (su ? 'AB = 24 m' : 'AB à calculer') : res.ok ? 'plateau horizontal' : 'plateau penché';
    return { mode: m.mode, situation, ok: res.ok, rapports, resultat, texte: `${situation} : ${rapports} ; ${resultat}` };
  },
});
