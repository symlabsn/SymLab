/**
 * Moteur « constructions géométriques » branché sur le Scientific Simulation Engine : lecture de
 * l'instrument posé (règle graduée, rapporteur, équerre + règle pour une distance) et relations
 * reconnues entre droites (perpendiculaires, parallèles).
 */
import type { MoteurSimulation } from '../../core/session';
import {
  LECTURE,
  VERSION_MODELE_GEOMETRIE,
  angleDroites,
  distancePointDroite,
  intersection,
  lire,
  norme,
  projete,
  type Figure,
} from './modele';

export interface Lecture {
  type: 'longueur' | 'angle' | 'distance';
  /** Objets mesurés, en toutes lettres : « [AB] », « (d) et (d1) », « A et (d) ». */
  objets: string;
  /** Valeur lue sur l'instrument (arrondie à sa graduation), null si la mesure est impossible. */
  valeur: number | null;
  unite: 'cm' | '°';
  texte: string;
  /** Pour dessiner l'instrument : sommet de l'angle, pied de la perpendiculaire… */
  repere: { x: number; y: number; x2?: number; y2?: number } | null;
}

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatGeometrie {
  lecture: Lecture | null;
  /** Paires de droites reconnues perpendiculaires ou parallèles (calcul exact). */
  relations: { a: string; b: string; type: 'perpendiculaires' | 'paralleles' }[];
  diagnostics: Diagnostic[];
}

export type MesureGeometrie = Lecture | null;

const nf = (x: number, d: number) => x.toFixed(d).replace('.', ',');

export function lireInstrument(f: Figure): Lecture | null {
  const i = f.instrument;
  if (!i) return null;
  const P = (id: string) => f.points.find((p) => p.id === id);
  const D = (id: string) => f.droites.find((d) => d.id === id);
  if (i.type === 'longueur') {
    const a = P(i.a);
    const b = P(i.b);
    if (!a || !b) return null;
    const v = lire(norme(b.x - a.x, b.y - a.y), LECTURE.regle);
    return { type: 'longueur', objets: `[${a.nom}${b.nom}]`, valeur: v, unite: 'cm', texte: `${a.nom}${b.nom} = ${nf(v, 1)} cm`, repere: { x: a.x, y: a.y, x2: b.x, y2: b.y } };
  }
  if (i.type === 'angle') {
    const d1 = D(i.d1);
    const d2 = D(i.d2);
    if (!d1 || !d2) return null;
    const s = intersection(d1, d2);
    const objets = `${d1.nom} et ${d2.nom}`;
    if (!s) return { type: 'angle', objets, valeur: null, unite: '°', texte: `${objets} ne se coupent pas : pas d’angle à mesurer.`, repere: null };
    const v = lire(angleDroites(d1, d2), LECTURE.rapporteur);
    return { type: 'angle', objets, valeur: v, unite: '°', texte: `angle entre ${objets} : ${nf(v, 0)}°`, repere: { x: s.x, y: s.y } };
  }
  if (i.type === 'angle3') {
    const a = P(i.a);
    const o = P(i.o);
    const b = P(i.b);
    if (!a || !o || !b) return null;
    const objets = `angle ${a.nom}${o.nom}${b.nom}`;
    const ua = norme(a.x - o.x, a.y - o.y);
    const ub = norme(b.x - o.x, b.y - o.y);
    if (ua < 1e-9 || ub < 1e-9) return { type: 'angle', objets, valeur: null, unite: '°', texte: `${objets} : le sommet doit être distinct des deux autres points.`, repere: null };
    const c = Math.max(-1, Math.min(1, ((a.x - o.x) * (b.x - o.x) + (a.y - o.y) * (b.y - o.y)) / (ua * ub)));
    const v = lire((Math.acos(c) * 180) / Math.PI, LECTURE.rapporteur);
    return { type: 'angle', objets, valeur: v, unite: '°', texte: `${objets} = ${nf(v, 0)}°`, repere: { x: o.x, y: o.y } };
  }
  const p = P(i.p);
  const d = D(i.d);
  if (!p || !d) return null;
  const h = projete(p, d);
  const v = lire(distancePointDroite(p, d), LECTURE.regle);
  return { type: 'distance', objets: `${p.nom} et ${d.nom}`, valeur: v, unite: 'cm', texte: `distance de ${p.nom} à ${d.nom} : ${nf(v, 1)} cm`, repere: { x: p.x, y: p.y, x2: h.x, y2: h.y } };
}

export function resoudreFigure(f: Figure): ResultatGeometrie {
  const relations: ResultatGeometrie['relations'] = [];
  for (let i = 0; i < f.droites.length; i += 1) {
    for (let j = i + 1; j < f.droites.length; j += 1) {
      const a = angleDroites(f.droites[i], f.droites[j]);
      if (Math.abs(a - 90) < 1e-6) relations.push({ a: f.droites[i].id, b: f.droites[j].id, type: 'perpendiculaires' });
      else if (a < 1e-6) relations.push({ a: f.droites[i].id, b: f.droites[j].id, type: 'paralleles' });
    }
  }
  const lecture = lireInstrument(f);
  const diagnostics: Diagnostic[] = [];
  // Une droite tracée à la règle « à l'œil » qui semble perpendiculaire : le rapporteur le révèle.
  if (lecture?.type === 'angle' && lecture.valeur !== null && f.instrument?.type === 'angle') {
    const d1 = f.droites.find((d) => d.id === (f.instrument as { d1: string }).d1);
    const d2 = f.droites.find((d) => d.id === (f.instrument as { d2: string }).d2);
    const exact = d1 && d2 ? angleDroites(d1, d2) : 0;
    if (lecture.valeur >= 85 && lecture.valeur <= 95 && Math.abs(exact - 90) > 1e-6) {
      diagnostics.push({
        code: 'presque-perpendiculaires',
        niveau: 'attention',
        message: `Le rapporteur lit ${nf(lecture.valeur, 0)}° : ${lecture.objets} ne sont pas perpendiculaires. Une droite tracée « à l’œil » ne suffit pas : utilise l’équerre.`,
        composants: [d1?.id ?? '', d2?.id ?? ''],
      });
    }
  }
  return { lecture, relations, diagnostics };
}

export const moteurGeometrie: MoteurSimulation<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'constructions-geometriques',
  version: VERSION_MODELE_GEOMETRIE,
  resoudre: (montage) => ({ montage, resultat: resoudreFigure(montage), evenements: [] }),
  mesurer: (_montage, resultat) => resultat.lecture,
  echantillon: () => ({}),
  annonce: () => '',
};
