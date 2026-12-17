import { describe, expect, it } from 'vitest';
import { CLE, RACINE, SPECIMENS, basculer, bilan, bienClasse, bienPlace, cheminJuste, collectionDepart, estGroupe, etape, groupeTrouve, placer, poser, premiereErreur, repondre, revenir, specimen } from '../../src/lab-engine/models/classification/modele';
import { moteurClassification, resoudreClassification } from '../../src/lab-engine/models/classification/moteur';
import { collection6e } from '../../src/lab-engine/experiences/collection-6e';

const suivre = (id: string, juste = true) => {
  let c = poser(collectionDepart(), id);
  for (const r of cheminJuste(specimen(id)!)) c = repondre(c, juste ? r.oui : !r.oui);
  return c;
};

describe('modèle collection naturaliste', () => {
  it('la clé mène chaque spécimen à son groupe, un groupe par spécimen', () => {
    for (const s of SPECIMENS) expect(etape(cheminJuste(s))).toBe(s.groupe);
    expect(new Set(SPECIMENS.map((s) => s.groupe)).size).toBe(SPECIMENS.length);
  });
  it('chaque nœud de la clé mène à un nœud ou à un groupe', () => {
    for (const n of Object.values(CLE)) for (const x of [n.oui, n.non]) expect(CLE[x] || estGroupe(x)).toBeTruthy();
    expect(CLE[RACINE]).toBeTruthy();
  });
  it('répondre, revenir, classer juste ou faux', () => {
    const c = suivre('chauve-souris');
    expect(groupeTrouve(c, 'chauve-souris')).toBe('mammiferes');
    expect(bienClasse(c, 'chauve-souris')).toBe(true);
    // « Elle vole donc plumes » : on arrive ailleurs et la première erreur est repérée.
    let f = poser(collectionDepart(), 'chauve-souris');
    f = repondre(f, true); // colonne
    f = repondre(f, false); // pas de poils (faux)
    f = repondre(f, true); // plumes (faux)
    expect(groupeTrouve(f, 'chauve-souris')).toBe('oiseaux');
    expect(premiereErreur(specimen('chauve-souris')!, f.reponses['chauve-souris'])?.noeud).toBe('poils');
    expect(resoudreClassification(f).erreur).toBe('poils');
    expect(etape(revenir(f).reponses['chauve-souris'])).toBe('plumes');
    // Une fois la clé finie, une réponse de plus ne change rien.
    expect(repondre(c, true)).toEqual(c);
  });
  it('milieux, couches et bilan', () => {
    let c = suivre('tilapia');
    c = placer(c, 'tilapia', 'mare');
    expect(bienPlace(c, 'tilapia')).toBe(true);
    c = placer(c, 'tilapia', 'savane');
    expect(bienPlace(c, 'tilapia')).toBe(false);
    expect(basculer(c, 'radiographie').radiographie).toBe(true);
    expect(bilan(c)).toMatchObject({ classes: 1, justes: 1, vertebresJustes: 1, places: 1, bienPlaces: 0, total: SPECIMENS.length });
  });
  it('mesure du spécimen posé', () => {
    const c = placer(suivre('cloporte'), 'cloporte', 'sol');
    const d = moteurClassification.mesurer(c, resoudreClassification(c));
    expect(d).toMatchObject({ specimen: 'cloporte', groupe: 'crustaces', juste: true, vertebre: false, milieu: 'sol', bienPlace: true });
    expect(moteurClassification.mesurer(collectionDepart(), resoudreClassification(collectionDepart()))).toBeNull();
  });
  it('l’expérience est reliée au chapitre L2 et son matériel existe', async () => {
    const { equipement } = await import('../../src/lab-engine/equipement/catalogue');
    expect(collection6e.chapitre).toBe('svt-6e:L2');
    for (const m of collection6e.materiel) expect(equipement(m.equipement), m.equipement).toBeTruthy();
  });
});
