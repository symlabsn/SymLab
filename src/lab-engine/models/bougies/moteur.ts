import { definirMoteur, fr } from '../../core/atelier';
import { SOLIDES, VERSION_MODELE_BOUGIES, grandeurs, petit, type Bougie, type Grandeurs } from './modele';

export interface ResultatBougie extends Grandeurs {
  petitVolume: number;
  tronc: number;
  aireSection: number;
  message: string;
}
export interface MesureBougie {
  solide: string;
  base: number;
  h: number;
  volume: number;
  aireLaterale: number;
  k: number | null;
  petit: number | null;
  tronc: number | null;
  angle: number;
  texte: string;
}
export const moteurBougies = definirMoteur<Bougie, ResultatBougie, MesureBougie>({
  id: 'cone-pyramide',
  version: VERSION_MODELE_BOUGIES,
  calculer(m) {
    const g = grandeurs(m.solide, m.base, m.h);
    const p = petit(m);
    const message = {
      verser: m.versees === 3 ? 'Trois moules pointus remplissent le moule droit de même base et de même hauteur.' : `${m.versees} moule${m.versees > 1 ? 's' : ''} versé${m.versees > 1 ? 's' : ''} : le moule droit est rempli ${m.versees === 0 ? 'à 0' : `aux ${m.versees}/3`}.`,
      mesurer: `La hauteur, ${m.solide === 'cone' ? 'le rayon et la génératrice' : 'et la hauteur d’une face'} forment un triangle rectangle.`,
      patron: m.deplie ? (m.solide === 'cone' ? 'Le patron : un secteur de disque et un disque.' : `Le patron : la base et ${SOLIDES[m.solide].cotes} triangles isocèles.`) : 'Déplie la feuille qui emballe la bougie.',
      couper: m.coupee ? `La section est une réduction de la base, de rapport ${fr(m.k)}.` : 'Place le fil chaud, parallèle à la base, puis coupe.',
    }[m.mode];
    return { ...g, petitVolume: p.volume, tronc: g.volume - p.volume, aireSection: p.aireBase, message };
  },
  mesurer(m, r) {
    const s = SOLIDES[m.solide];
    const coupe = m.mode === 'couper' && m.coupee;
    return {
      solide: s.nom, base: m.base, h: m.h, volume: r.volume, aireLaterale: r.aireLaterale, angle: r.angle,
      k: coupe ? m.k : null, petit: coupe ? r.petitVolume : null, tronc: coupe ? r.tronc : null,
      texte: `${s.nom}, ${s.base} ${m.base} cm, hauteur ${fr(m.h)} cm${coupe ? `, coupe au rapport ${fr(m.k)}` : ''} : volume ${fr(r.volume, 1)} cm³`,
    };
  },
});
