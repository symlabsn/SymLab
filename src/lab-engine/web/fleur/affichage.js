// Mise en mots de l'atelier « plante à fleurs ».
import { ORGANES } from '@/lab-engine/models/fleur/modele';

export const NOM_POSTE = { fleur: 'La fleur', pollen: 'Le pollen', tube: 'Le tube pollinique', fruit: 'Le fruit', essai: 'Lots de fleurs' };
export const NOM_PIECE = { sepale: 'Sépales', petale: 'Pétales', etamine: 'Étamines', pistil: 'Pistil' };
export const LES_PIECES = { sepale: 'les sépales', petale: 'les pétales', etamine: 'les étamines', pistil: 'le pistil' };
export const NOM_ROLE = { enveloppe: 'Enveloppe', male: 'Organe mâle', femelle: 'Organe femelle' };
export const NOM_FLEUR = { A: 'fleur A', B: 'fleur B', C: 'fleur de gombo' };
export const NOM_TRANSPORT = { directe: 'Pollinisation directe', croisee: 'Pollinisation croisée', etrangere: 'Pollen d’une autre espèce' };
export const TEXTE_TRANSPORT = {
  directe: 'Le pollen arrive sur le stigmate de la même fleur.',
  croisee: 'Le pollen vient d’une autre fleur de la même espèce.',
  etrangere: 'Ce pollen vient d’une autre espèce : il ne fécondera pas les ovules.',
};
export const NOM_ORIGINE = { ovaire: 'L’ovaire', ovule: 'Un ovule fécondé', petales: 'Pétales et étamines' };
export const NOM_DEVENIR = { fruit: 'le fruit (la gousse)', graine: 'une graine', tombe: 'fanent et tombent' };
export const NOM_APPORT = { aucun: 'Aucun', meme: 'De flamboyant', autre: 'De gombo' };
export const NOM_REGLAGE = { castre: 'les étamines', sachet: 'le sachet', apport: 'le pollen apporté' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
export const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
export const nomFecondes = (n) => `${n} ovule${n > 1 ? 's' : ''} fécondé${n > 1 ? 's' : ''}`;

/** Légendes affichées dans les scènes, avec leur explication. */
export const LEGENDES = {
  fleur: ORGANES,
  tube: [
    { id: 'stigmate', nom: 'Stigmate', texte: 'Il est collant : les grains de pollen y restent et y trouvent de quoi germer.' },
    { id: 'grain', nom: 'Grain de pollen', texte: 'Il contient de quoi former un tube et apporter le gamète mâle.' },
    { id: 'style', nom: 'Style', texte: 'Le tube pollinique le traverse, du stigmate jusqu’à l’ovaire. Ici, il mesure 25 mm.' },
    { id: 'tube', nom: 'Tube pollinique', texte: 'Il s’allonge et conduit le gamète mâle, qui est au bout, jusqu’à un ovule.' },
    { id: 'ovaire', nom: 'Ovaire', texte: 'Il protège les ovules. Après la fécondation, il grandit et devient le fruit.' },
    { id: 'ovule', nom: 'Ovule', texte: 'Il contient le gamète femelle. Un seul tube suffit pour le féconder.' },
    { id: 'femelle', nom: 'Gamète femelle', texte: 'Il attend dans l’ovule. Le gamète mâle s’unit à lui : c’est la fécondation, qui donne une cellule-œuf.' },
    { id: 'enveloppe', nom: 'Enveloppe de l’ovule', texte: 'Elle entoure le gamète femelle. Elle deviendra l’enveloppe de la graine.' },
    { id: 'male', nom: 'Gamète mâle', texte: 'Le tube l’apporte jusqu’à l’ovule. Le modèle n’en montre qu’un par tube.' },
  ],
  fruit: [
    { id: 'petale', nom: 'Pétales', texte: 'Après la pollinisation, ils ne servent plus : ils se dessèchent et tombent.' },
    { id: 'stigmate', nom: 'Stigmate', texte: 'Il a reçu le pollen. Il se dessèche avec le style.' },
    { id: 'pedoncule', nom: 'Pédoncule', texte: 'Il relie la fleur, puis le fruit, à l’arbre qui les nourrit.' },
    { id: 'ovaire', nom: 'Ovaire', texte: 'C’est la seule partie de la fleur qui grandit : il devient le fruit.' },
    { id: 'fruit', nom: 'Fruit : la gousse', texte: 'La paroi de l’ovaire est devenue cette gousse. Le fruit contient les graines.' },
    { id: 'ovule', nom: 'Ovules fécondés', texte: 'Ils grossissent et se remplissent de réserves.' },
    { id: 'graine', nom: 'Graine', texte: 'Un ovule fécondé a donné une graine : un embryon, des réserves et une enveloppe.' },
    { id: 'avorte', nom: 'Ovule non fécondé', texte: 'Aucun tube pollinique ne l’a atteint : il se dessèche.' },
    { id: 'plantule', nom: 'Jeune flamboyant', texte: 'L’embryon de la graine a grandi : une nouvelle plante commence sa vie.' },
  ],
};
export const legende = (poste, id) => LEGENDES[poste]?.find((l) => l.id === id);
