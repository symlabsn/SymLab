// Joue un atelier de 4e sans navigateur : les gestes du kit, la session et le protocole réels.
import { chargerKit } from '../../src/lab-engine/web/kits';
import { creerSession } from '../../src/lab-engine/core/session';
import { experienceDe } from '../../src/lab-engine/experiences';

export async function jouer(id: string) {
  const exp = experienceDe(id);
  const kit: any = await chargerKit(exp.moteur);
  const store: any = creerSession(exp, kit.moteur);
  const a: any = kit.creerInteractions(store);
  return {
    exp,
    store,
    a,
    s: () => store.getState(),
    m: () => store.getState().montage,
    r: () => store.getState().resultat,
    voirTout: () => exp.materiel.forEach((x: any) => a.voir(x.equipement)),
    mesurer: () => store.getState().enregistrerMesure().donnees,
    /** Titres des étapes du protocole pas encore faites. */
    reste: () => exp.protocole.filter((e: any) => !e.fait(store.getState())).map((e: any) => e.id),
    message: () => store.getState().annonces.at(-1)?.texte ?? '',
    defi(d: string) {
      store.getState().changerMode('defi', d);
      return () => exp.defis.find((x: any) => x.id === d).reussi(store.getState());
    },
    /** Tout ce que l'interface calcule à l'affichage, pour repérer une erreur. */
    affichage() {
      const c = { m: store.getState().montage, r: store.getState().resultat, extra: store.getState().extra, selection: null, a };
      return [kit.textes?.frise(c), kit.textes?.cartes(c).filter(Boolean), kit.textes?.outils(c).filter(Boolean).map((o: any) => (Array.isArray(o) ? o[1] : o)), exp.analyse(store.getState())];
    },
  };
}
