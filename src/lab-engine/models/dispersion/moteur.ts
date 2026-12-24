import { definirMoteur, fr } from '../../core/atelier';
import { LUMIERES, OBJETS, VERSION_MODELE_DISPERSION, absorbee, arcVisible, couleursVues, deviation, parait, sommetArc, spectre, type Dispersion } from './modele';

export interface ResultatDispersion {
  spectre: string[];
  deviation: number | null;
  vues: string[];
  absorbee: number;
  parait: string;
  arc: boolean;
  message: string;
}
export interface MesureDispersion {
  poste: string;
  source: string;
  filtre: string;
  i: number;
  couleurs: number;
  visee: string;
  D: number;
  objet: string;
  lumiere: string;
  vues: string;
  vitesse: number;
  parait: string;
  soleil: number;
  arc: boolean;
  texte: string;
}
export const SOURCES = { blanche: 'Lampe blanche', laser: 'Laser rouge', sodium: 'Lampe à sodium (jaune orangé)' } as const;
const liste = (t: string[]) => (t.length < 2 ? t.join('') : `${t.slice(0, -1).join(', ')} et ${t.at(-1)}`);

function message(m: Dispersion, r: Omit<ResultatDispersion, 'message'>): string {
  if (m.poste === 'prisme') {
    if (!r.spectre.length) return m.source !== 'blanche' && m.filtre !== 'aucun' ? 'Le filtre arrête toute la lumière de cette lampe.' : 'Rien sur l’écran : la lumière est entièrement réfléchie dans le prisme. Tourne-le.';
    if (r.spectre.length === 1) return `Une seule couleur : ${r.spectre[0]}. Le prisme la dévie, mais ne la décompose pas.`;
    return r.spectre.length === 7 ? 'Spectre complet : rouge, orange, jaune, vert, bleu, indigo, violet.' : `Le prisme sépare ${liste(r.spectre)}.`;
  }
  if (m.poste === 'newton') return m.vitesse === 0 ? 'Le disque porte les sept couleurs du spectre. Fais-le tourner.' : `À ${m.vitesse} tours par seconde, on voit : ${r.parait}.`;
  if (m.poste === 'objets') return `${OBJETS[m.objet].nom} sous une lumière ${LUMIERES[m.lumiere].nom} : on voit ${liste(r.vues)}.`;
  if (!m.pluie) return 'Pas d’arc-en-ciel : il manque les gouttes d’eau.';
  if (m.regard === 'soleil') return 'Face au Soleil, on ne voit pas d’arc-en-ciel. Retourne-toi.';
  return r.arc ? `Arc-en-ciel ! Son sommet est à ${fr(sommetArc(m.soleil), 0)}° au-dessus de l’horizon.` : 'Le Soleil est trop haut : l’arc serait sous l’horizon.';
}
export const moteurDispersion = definirMoteur<Dispersion, ResultatDispersion, MesureDispersion>({
  id: 'dispersion-lumiere',
  version: VERSION_MODELE_DISPERSION,
  calculer(m) {
    const r = { spectre: spectre(m), deviation: deviation(m), vues: couleursVues(m), absorbee: absorbee(m), parait: parait(m.vitesse), arc: arcVisible(m) };
    return { ...r, message: message(m, r) };
  },
  mesurer(m, r) {
    const texte = { prisme: `${SOURCES[m.source]}${m.filtre === 'aucun' ? '' : `, filtre ${m.filtre}`}, incidence ${m.i}° : ${r.spectre.length ? `${r.spectre.length} couleur${r.spectre.length > 1 ? 's' : ''}` : 'rien sur l’écran'}${r.deviation === null ? '' : ` ; ${m.visee} dévié de ${fr(r.deviation, 1)}°`}`, newton: `Disque de Newton, ${m.vitesse} tours par seconde : ${r.parait}`, objets: `${OBJETS[m.objet].nom}, lumière ${LUMIERES[m.lumiere].nom} : ${r.vues.join(', ')}`, arc: `Soleil à ${m.soleil}°, ${m.pluie ? 'pluie' : 'pas de pluie'}, ${m.regard === 'soleil' ? 'face au Soleil' : 'dos au Soleil'} : ${r.arc ? 'arc-en-ciel' : 'pas d’arc'}` }[m.poste];
    return { poste: m.poste, source: m.source, filtre: m.filtre, i: m.i, couleurs: r.spectre.length, visee: m.visee, D: r.deviation ?? 0, objet: m.objet, lumiere: m.lumiere, vues: r.vues.join(','), vitesse: m.vitesse, parait: r.parait, soleil: m.soleil, arc: r.arc, texte };
  },
});
