// Mise en mots de l'atelier « cycle de la fougère ».
import { ORGANES, STRUCTURES } from '@/lab-engine/models/fougere/modele';

export const NOM_POSTE = { plante: 'La fougère', sore: 'Sores et spores', prothalle: 'Le semis', fecondation: 'La fécondation', cycle: 'Le cycle' };
export const NOM_QUI = { spore: 'Spore de fougère', graine: 'Graine de flamboyant' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
export const pl = (n, mot) => `${n.toLocaleString('fr-FR')} ${mot}${n > 1 ? 's' : ''}`;
/** Longueur en millimètres, ou en centimètres au-delà de 10 mm. */
export const longueur = (mm) => (mm >= 10 ? `${fr(mm / 10)} cm` : `${fr(mm, mm < 1 ? 2 : 1)} mm`);

/** Légendes affichées dans les scènes, avec leur explication. */
export const LEGENDES = {
  plante: STRUCTURES,
  sore: [
    { id: 'sporange', nom: 'Sporange', texte: 'Petit sac porté par un pied. Il contient ici 64 spores.' },
    { id: 'anneau', nom: 'Anneau', texte: 'Rangée de cellules épaissies. En séchant, il se redresse, ouvre le sac, puis se détend d’un coup.' },
    { id: 'spores', nom: 'Spores', texte: 'Des cellules isolées, formées sans fécondation. Le vent les emporte.' },
    { id: 'ouvert', nom: 'Sporange ouvert', texte: 'Il a lancé ses spores. Il ne se refermera plus.' },
  ],
  prothalle: [
    { id: 'spore', nom: 'Spore', texte: 'Une seule cellule, plus petite qu’un grain de sable.' },
    { id: 'filament', nom: 'Filament vert', texte: 'Les cellules sorties de la spore. Leurs grains verts leur permettent déjà de fabriquer leur nourriture.' },
    { id: 'lame', nom: 'Lame du prothalle', texte: 'Une lame en forme de cœur, faite d’une seule couche de cellules sur les bords.' },
    { id: 'echancrure', nom: 'Échancrure', texte: 'Le creux du cœur. Le prothalle grandit surtout à cet endroit.' },
    { id: 'archegone', nom: 'Organes femelles', texte: 'Les archégones, près de l’échancrure. Chacun contient un seul gamète femelle.' },
    { id: 'antheridie', nom: 'Organes mâles', texte: 'Les anthéridies, plus loin de l’échancrure. Chacune contient de nombreux gamètes mâles.' },
    { id: 'rhizoide', nom: 'Rhizoïdes', texte: 'Fins filaments qui fixent le prothalle au sol et boivent l’eau. Ce ne sont pas de vraies racines.' },
    { id: 'fronde1', nom: 'Jeune fronde', texte: 'La première feuille de la nouvelle fougère. Elle vient de la cellule-œuf.' },
    { id: 'prothalle', nom: 'Prothalle', texte: 'Il nourrit la jeune fougère au début, puis se dessèche.' },
  ],
  fecondation: ORGANES,
};
export const legende = (poste, id) => LEGENDES[poste]?.find((l) => l.id === id);
/** Légendes que la scène peut montrer dans l'état actuel. */
export const legendesVisibles = (f) => (LEGENDES[f.poste] ?? []).filter((l) => f.poste !== 'plante' || (f.retournee ? ['sore', 'fronde'].includes(l.id) : l.id !== 'sore'));
