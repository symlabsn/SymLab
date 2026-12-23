/** Moteur « échelle de crue ». */
import { definirMoteur } from '../../core/atelier';
import { difference, ecrire, enParts, surGraduation, valeur, type Q } from './fraction';
import { VERSION_MODELE_RATIONNELS, graduationUtile, niveauFutur, signeJuste, variationDe, type Fleuve, type Poste, type Signe } from './modele';

export interface ResultatRationnels {
  /** le niveau amont tombe-t-il sur une graduation ? et l'aval ? */
  amontJuste: boolean;
  avalJuste: boolean;
  variation: Q;
  futur: Q;
  denivele: Q;
  signe: Signe;
  utile: number | null;
}
export interface MesureRationnels {
  poste: Poste;
  niveau: Q;
  aval: Q;
  grad: number;
  ecritEnParts: Q | null;
  lecture: Fleuve['lecture'];
  crue: Fleuve['crues'][number] | null;
  signe: Signe | null;
  signeJuste: boolean;
  denivele: Fleuve['denivele'];
  texte: string;
}
export const moteurRationnels = definirMoteur<Fleuve, ResultatRationnels, MesureRationnels>({
  id: 'echelle-rationnels',
  version: VERSION_MODELE_RATIONNELS,
  calculer: (f) => ({
    amontJuste: surGraduation(f.amont, f.grad),
    avalJuste: surGraduation(f.aval, f.grad),
    variation: variationDe(f),
    futur: niveauFutur(f),
    denivele: difference(f.amont, f.aval),
    signe: signeJuste(f),
    utile: graduationUtile(f.amont, f.aval),
  }),
  mesurer: (f, r) => ({
    poste: f.poste,
    niveau: f.amont,
    aval: f.aval,
    grad: f.grad,
    ecritEnParts: r.amontJuste ? enParts(f.amont, f.grad) : null,
    lecture: f.lecture,
    crue: f.crues.at(-1) ?? null,
    signe: f.signe,
    signeJuste: f.signe === r.signe,
    denivele: f.denivele,
    texte: f.poste === 'comparer' ? `amont ${ecrire(f.amont)} m, aval ${ecrire(f.aval)} m, dénivelé ${f.denivele?.juste ? ecrire(r.denivele) : 'à calculer'}` : `niveau amont ${ecrire(f.amont)} m, mètre coupé en ${f.grad}`,
  }),
  echantillon: (f) => ({ niveau: valeur(f.amont) }),
});
