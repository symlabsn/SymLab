/** Éléments communs aux ateliers « blocs décimaux » (Maths 6e, A1 à A3). */
import type { EtatSession } from '../core/session';
import { texteNombre, type Blocs } from '../models/blocs/modele';
import type { MesureBlocs, ResultatBlocs } from '../models/blocs/moteur';

export type EtatBlocs = EtatSession<Blocs, ResultatBlocs, MesureBlocs>;

export const mesuresBlocs = (s: EtatBlocs) => s.mesures.map((m) => m.donnees).filter((d): d is MesureBlocs => !!d);
/** Une mesure enregistrée vaut v centièmes (écrite en forme usuelle si `norm` est vrai, autrement sinon). */
export const aNote = (s: EtatBlocs, v: number, norm?: boolean) => mesuresBlocs(s).some((d) => d.centiemes === v && (norm === undefined || d.normalise === norm));

export const MATERIEL_BLOCS = [
  { equipement: 'tapis-numeration', quantite: 1, role: 'Ranger les blocs par colonne : dizaines, unités, dixièmes, centièmes.' },
  { equipement: 'blocs-base-dix', quantite: 1, role: 'Représenter un nombre décimal ; casser un bloc en dix ou grouper dix blocs.' },
];
export const etapeMaterielBlocs = { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le tapis et les blocs pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s: EtatBlocs) => ['tapis-numeration', 'blocs-base-dix'].every((x) => s.vus.includes(x)) };

export function analyseBlocs(s: EtatBlocs) {
  const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—', m.donnees ? `${m.donnees.centiemes} centième(s)` : '—']);
  const interpretation = mesuresBlocs(s)
    .filter((d) => !d.normalise)
    .map((d) => `${d.texte.split(' (')[0]} vaut ${d.centiemes} centièmes, soit ${texteNombre(d.centiemes)} : on peut l’écrire après avoir groupé les blocs.`);
  return { colonnes: ['n°', 'Blocs sur le tapis', 'Valeur'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
}
export const LIMITES_BLOCS = ['Au plus 60 blocs par colonne ; pas de millièmes.', 'Le petit cube (un centième) ne se casse pas.'];
