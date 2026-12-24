/** Moteur « contamination par les micro-organismes ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ISSUES, MICROBES, OBJETS, SITUATIONS, VERSION_MODELE_MICROBES, issue, nbGroupes, nbObjets, nbSituations, plaie, population, type Issue, type Microbes } from './modele';

export interface ResultatMicrobes { reconnus: number; situations: number; proteges: number; bacteries: number; microbesPlaie: number; globules: number; toxine: number; sang: number; issue: Issue }
export type MesureMicrobes = Microbes & ResultatMicrobes & { texte: string; valeur: string };
export const moteurMicrobes = definirMoteur<Microbes, ResultatMicrobes, MesureMicrobes>({
  id: 'microbes',
  version: VERSION_MODELE_MICROBES,
  calculer: (m) => {
    const p = plaie(m.germe, m.defenses, m.soin, m.temps);
    return { reconnus: nbGroupes(m), situations: nbSituations(m), proteges: nbObjets(m), bacteries: population(m.temperature, m.heure), microbesPlaie: p.microbes, globules: p.globules, toxine: p.toxine, sang: p.sang, issue: issue(p, m.temps) };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      observer: () => ['Microbes bien classés', `${r.reconnus} sur ${MICROBES.length}`],
      entrer: () => ['Situations comprises', `${r.situations} sur ${SITUATIONS.length}`],
      culture: () => [`Culture à ${m.temperature} °C, ${fr(m.heure, 1)} h`, `${fr(r.bacteries, 0)} bactéries`],
      plaie: () => [`Plaie, ${m.germe === 'tetanos' ? 'bacille du tétanos' : 'staphylocoque'}, ${m.soin === null ? 'sans soin' : `antiseptique à ${fr(m.soin, 0)} h`}${m.defenses ? '' : ', défenses affaiblies'}, ${fr(m.temps, 0)} h`, `${fr(r.microbesPlaie, 1)} millions de microbes ; ${ISSUES[r.issue]}`],
      proteger: () => ['Protections bien classées', `${r.proteges} sur ${OBJETS.length}`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
