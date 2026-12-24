import { definirMoteur, fr } from '../../core/atelier';
import { ENIGMES, VERSION_MODELE_PAGNE, choisie, composee, fermee, figures, reussi, type Figure, type Pagne, type Transfo, type V2 } from './modele';

export interface ResultatPagne {
  figures: Figure[];
  message: string;
}
export interface MesurePagne {
  mode: string;
  situation: string;
  reglages: string;
  resultat: string;
  juste: boolean;
  texte: string;
}
export const point = ([x, y]: V2) => `(${fr(x)} ; ${fr(y)})`;
export const decrire = (t: Transfo) =>
  t.type === 'translation' ? `translation de vecteur ${point(t.u)}` : t.type === 'rotation' ? `rotation de ${fr(Math.abs(t.angle))}° dans le sens ${t.angle < 0 ? 'des aiguilles' : 'contraire des aiguilles'}, centre ${point(t.c)}` : t.type === 'centrale' ? `symétrie de centre ${point(t.c)}` : `symétrie d’axe passant par ${point(t.c)}, incliné de ${fr(t.phi)}°`;
export const CONFIGS = { paralleles: 'Deux axes parallèles', secants: 'Deux axes sécants', centres: 'Deux symétries centrales' } as const;
export const moteurPagne = definirMoteur<Pagne, ResultatPagne, MesurePagne>({
  id: 'transformations-plan',
  version: VERSION_MODELE_PAGNE,
  calculer(m) {
    const f = figures(m);
    let message = '';
    if (m.mode === 'trouver') message = !m.essai ? 'Observe les deux oiseaux : ont-ils la même orientation ? L’un est-il retourné ?' : reussi(m) ? `Superposition parfaite : ${decrire(m.essai)}.` : 'Les oiseaux ne se superposent pas : change la nature ou les réglages.';
    if (m.mode === 'deux') message = m.etapes === 0 ? 'Applique la première symétrie, puis la seconde.' : m.etapes === 1 ? 'Première image obtenue. Applique la seconde symétrie.' : m.trouve ? `Les deux symétries se remplacent par une ${decrire(composee(m))}.` : 'Quelle transformation unique mène du premier au dernier oiseau ?';
    if (m.mode === 'rosace') message = fermee(m) ? `La rosace est fermée avec ${m.copies} oiseaux.` : `${m.copies} oiseau${m.copies > 1 ? 'x' : ''} imprimé${m.copies > 1 ? 's' : ''}, ${fr(m.alpha)}° entre deux.`;
    return { figures: f, message };
  },
  mesurer(m) {
    const l: [string, string, string, boolean] =
      m.mode === 'trouver'
        ? [ENIGMES[m.enigme].nom, decrire(choisie(m)), !m.essai ? 'pas encore essayé' : reussi(m) ? 'superposition exacte' : 'pas de superposition', reussi(m)]
        : m.mode === 'deux'
          ? [CONFIGS[m.config], m.config === 'secants' ? `angle des axes : ${fr(m.theta)}°` : `${m.config === 'centres' ? 'distance PR' : 'écart des axes'} : ${fr(m.ecart)} cases`, m.trouve ? decrire(composee(m)) : 'transformation unique à trouver', m.trouve]
          : ['Rosace', `angle : ${fr(m.alpha)}°`, `${m.copies} oiseaux${fermee(m) ? ', fermée' : ''}`, fermee(m)];
    return { mode: m.mode, situation: l[0], reglages: l[1], resultat: l[2], juste: l[3], texte: `${l[0]}. ${l[1]}. ${l[2]}` };
  },
});
