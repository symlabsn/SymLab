/** Moteur « géométrie dans l'espace ». */
import { definirMoteur, fr } from '../../core/atelier';
import { POSTES_E, R, VERSION_MODELE_ESPACE, angleDroites, angleMat, orthogonales, plansParalleles, rayonSection, relation, surFruit, type Espace, type PosteE, type Relation } from './modele';

export interface ResultatEspace {
  nom: string;
  relation: Relation;
  orthogonales: boolean;
  angle: number;
  plansParalleles: boolean;
  angleMat: number;
  section: number;
}
export interface MesureEspace {
  poste: PosteE;
  nom: string;
  valeurs: string;
  juste: boolean;
  texte: string;
}
export const NOM_RELATION: Record<Relation, string> = { secantes: 'sécantes', paralleles: 'parallèles', 'non-coplanaires': 'non coplanaires' };
export const moteurEspace = definirMoteur<Espace, ResultatEspace, MesureEspace>({
  id: 'geometrie-espace',
  version: VERSION_MODELE_ESPACE,
  calculer: (m) => ({
    nom: POSTES_E.find(([id]) => id === m.poste)![1],
    relation: relation(m.d1, m.d2),
    orthogonales: orthogonales(m.d1, m.d2),
    angle: angleDroites(m.d1, m.d2),
    plansParalleles: plansParalleles(m.p1, m.p2),
    angleMat: angleMat(m.ix, m.iy, m.dir),
    section: rayonSection(m.d),
  }),
  mesurer(m, r) {
    const rep = m.verdict ? (NOM_RELATION[m.verdict.choix as Relation] ?? m.verdict.choix) : 'sans réponse';
    const valeurs =
      m.poste === 'droites' || m.poste === 'orthogonale'
        ? `(${m.d1}) et (${m.d2}) : ${rep}`
        : m.poste === 'faces'
          ? `(${m.p1}) et (${m.p2}) : ${rep === 'sécantes' ? 'sécants' : rep}`
          : m.poste === 'mat'
            ? m.mesures.map((x) => `${fr(x.angle)}° vers ${x.dir}°`).join(' ; ') || 'aucun angle mesuré'
            : surFruit(m.poste)
              ? `R = ${R} cm, d = ${fr(m.d)} cm${m.coupee ? `, r = ${fr(r.section)} cm` : ''}`
              : `réponse ${rep}`;
    return { poste: m.poste, nom: r.nom, valeurs, juste: m.verdict?.juste ?? false, texte: `${r.nom} : ${valeurs}` };
  },
});
