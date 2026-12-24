/** Moteur « pression artérielle et maladies cardiovasculaires ». */
import { definirMoteur, fr } from '../../core/atelier';
import { DOSSIERS, HABITUDES, MALADIES, PERSONNES, SITUATIONS, VERSION_MODELE_TENSION, avisTension, debitArtere, mesureJuste, nbDossiers, retrecissement, son, tensionAge, type Avis, type Son, type Tension } from './modele';

export interface ResultatTension {
  son: Son;
  juste: boolean;
  avis: Avis | null;
  serre: number;
  debit: number;
  tension: { max: number; min: number };
  dossiers: number;
}
export type MesureTension = Tension & ResultatTension & { texte: string; valeur: string };
export const moteurTension = definirMoteur<Tension, ResultatTension, MesureTension>({
  id: 'pression-arterielle',
  version: VERSION_MODELE_TENSION,
  calculer: (m) => {
    const serre = m.caillot ? 100 : retrecissement(m.age, m.habitudes);
    return { son: son(m), juste: mesureJuste(m), avis: m.noteMax !== null && m.noteMin !== null ? avisTension(m.noteMax, m.noteMin) : null, serre, debit: debitArtere(serre), tension: tensionAge(m.age, m.habitudes), dossiers: nbDossiers(m) };
  },
  mesurer(m, r) {
    const d = DOSSIERS[m.dossier];
    const [texte, valeur] = {
      mesure: () => [`${PERSONNES[m.personne].nom[0].toUpperCase()}${PERSONNES[m.personne].nom.slice(1)}, ${SITUATIONS[m.situation].nom}`, m.noteMax !== null && m.noteMin !== null ? `${fr(m.noteMax, 1)} / ${fr(m.noteMin, 1)} cmHg` : 'mesure non terminée'],
      vaisseaux: () => ['Artère et veine', `muscle ${m.muscle ? 'au travail' : 'relâché'}, valvules ${m.valvules ? 'en bon état' : 'abîmées'}`],
      habitudes: () => [`${m.age} ans, ${m.habitudes.length ? m.habitudes.map((h) => HABITUDES[h].nom).join(', ') : 'bonnes habitudes'}`, `artère bouchée à ${fr(r.serre, 0)} %, débit ${fr(r.debit, 0)} %`],
      dossiers: () => [d.qui, m.reponses[d.id] ? MALADIES[m.reponses[d.id]].nom : 'sans réponse'],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
