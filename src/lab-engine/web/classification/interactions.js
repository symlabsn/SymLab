// Gestes de l'élève dans le laboratoire d'identification : poser un spécimen sur le plateau,
// allumer la loupe ou la radiographie, répondre à la clé, revenir d'une question, placer l'animal
// dans son milieu.
import * as C from '@/lab-engine/models/classification/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    poser(id) {
      const s = C.specimen(id);
      if (!s) return;
      get().voir('collection-naturaliste');
      get().modifier((c) => C.poser(c, id));
      get().ui({ selection: 'collection-naturaliste' });
    },
    couche(nom) {
      get().voir(nom === 'loupe' ? 'loupe-collection' : 'radiographie');
      get().modifier((c) => C.basculer(c, nom));
      if (nom === 'radiographie' && m().radiographie && m().courant) {
        const s = C.specimen(m().courant);
        get().annoncer('info', s.caracteres.colonne ? `${s.nom} : on voit un squelette interne avec une colonne vertébrale.` : `${s.nom} : aucun squelette interne ; le corps est soutenu par ${s.caracteres.coquille ? 'une coquille' : s.caracteres.pattesArticulees ? 'une carapace (squelette externe)' : 'rien de dur'}.`);
      }
    },
    repondre(oui) {
      if (!m().courant) {
        get().annoncer('attention', 'Pose d’abord un spécimen sur le plateau d’observation.');
        return;
      }
      get().voir('cle-determination');
      get().modifier((c) => C.repondre(c, oui));
      const id = m().courant;
      const g = C.groupeTrouve(m(), id);
      if (!g) return;
      const s = C.specimen(id);
      if (g === s.groupe) get().annoncer('succes', `${s.nom} : ${C.NOM_GROUPE[g]}. Enregistre ton identification.`);
      else {
        const e = C.premiereErreur(s, m().reponses[id]);
        get().annoncer('attention', `La clé t’a mené(e) aux ${C.NOM_GROUPE[g].toLowerCase()}, mais ce n’est pas juste : revois la question « ${C.CLE[e.noeud].question} »`);
      }
    },
    revenir() {
      get().modifier(C.revenir);
    },
    recommencerCle() {
      const id = m().courant;
      if (!id) return;
      get().modifier((c) => ({ ...c, reponses: { ...c.reponses, [id]: [] } }));
    },
    placer(milieu) {
      const id = m().courant;
      if (!id) {
        get().annoncer('attention', 'Pose d’abord un spécimen sur le plateau d’observation.');
        return;
      }
      get().voir('maquette-milieux');
      get().modifier((c) => C.placer(c, id, milieu));
      const s = C.specimen(id);
      if (C.bienPlace(m(), id)) get().annoncer('succes', `${s.nom} vit bien ici : ${C.NOM_MILIEU[milieu].toLowerCase()}.`);
      else get().annoncer('attention', `${s.nom} ne vit pas dans ce milieu. Pense à ce dont il a besoin : eau, ombre, humidité…`);
    },
  };
}
