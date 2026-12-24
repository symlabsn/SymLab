import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_TRIGO, arrondi, cos, sin, tan, triangle, type Triangle, type Trigo } from './modele';

export interface ResultatTrigo extends Triangle {
  sin: number;
  cos: number;
  tan: number | null;
  message: string;
}
export interface MesureTrigo {
  mode: string;
  situation: string;
  angle: number;
  adjacent: number | null;
  oppose: number | null;
  hypotenuse: number | null;
  texte: string;
}
export const SITUATIONS = { echelle: 'Échelle contre le mur', planche: 'Bras de 1 m', phare: 'Phare vu de la plage', pirogue: 'Pirogue vue du phare' };
export const moteurTrigo = definirMoteur<Trigo, ResultatTrigo, MesureTrigo>({
  id: 'trigonometrie-terrain',
  version: VERSION_MODELE_TRIGO,
  calculer(m) {
    const t = triangle(m);
    const message =
      m.mode === 'echelle'
        ? m.angle < 65 ? 'Échelle trop couchée : son pied peut glisser.' : m.angle > 75 ? 'Échelle trop droite : elle peut basculer en arrière.' : 'Échelle bien placée, entre 65° et 75°.'
        : m.mode === 'planche' ? 'L’hypoténuse mesure 1 m : les côtés donnent directement le cosinus et le sinus.'
        : m.mode === 'phare' ? 'Le clinomètre mesure l’angle entre l’horizontale et la visée du sommet.' : 'Le gardien mesure l’angle entre l’horizontale et la visée de la pirogue.';
    return { ...t, sin: sin(t.angle), cos: cos(t.angle), tan: t.angle >= 89.95 ? null : tan(t.angle), message };
  },
  mesurer(m, r) {
    const su = m.mode === 'echelle' ? m.metre : m.mode === 'planche';
    const vu = (ok: boolean, v: number) => (ok ? arrondi(v, 3) : null);
    const d = {
      adjacent: vu(su || m.mode === 'phare' || m.resolues.includes(`large:${m.pirogue}`), r.adjacent),
      oppose: vu(su || m.mode === 'pirogue' || m.resolues.includes('hauteur'), r.oppose),
      hypotenuse: vu(m.mode === 'echelle' || m.mode === 'planche', r.hypotenuse),
    };
    const t = (nom: string, v: number | null) => `${nom} ${v === null ? 'à calculer' : `${fr(v, 3)} m`}`;
    return { mode: m.mode, situation: SITUATIONS[m.mode], angle: r.angle, ...d, texte: `${SITUATIONS[m.mode]} : angle ${fr(r.angle)}°, ${t('côté adjacent', d.adjacent)}, ${t('côté opposé', d.oppose)}` };
  },
});
