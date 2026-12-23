// Gestes de l'élève : installer les mesures lieu par lieu, faire passer le temps (un jour, un pas
// ou en continu), ouvrir une maison, suivre et couper la chaîne de transmission, observer de près.
import * as A from '@/lab-engine/models/quartier/atelier';
import * as C from '@/lab-engine/models/quartier/chaine';
import * as Q from '@/lab-engine/models/quartier/modele';
import { NOM_GITE, TYPES_GITE } from '../svt3d/noms-gites';

/** Stations disponibles pour chaque maladie. */
export const STATIONS = { paludisme: ['quartier', 'chaine', 'atelier'], ascaridiase: ['quartier', 'chaine', 'atelier'], cholera: ['quartier', 'chaine', 'atelier'] };
const VERS = { moustiquaire: 'quartier', 'gite-larvaire': 'atelier', 'anophele-geant': 'atelier', 'loupe-sang': 'chaine', 'oeuf-ascaris': 'atelier', 'corps-transparent': 'atelier', ascaris: 'atelier', 'filtre-eau': 'atelier', 'eau-javel': 'atelier', 'microscope-eau': 'atelier', 'vibrion-geant': 'atelier' };
/** Ce que montre la caméra de la station « observation de près » pour chaque matériel. */
const REGARD = { 'anophele-geant': 'moustique', 'gite-larvaire': 'seau', 'oeuf-ascaris': 'oeuf', 'corps-transparent': 'corps', ascaris: 'vers', 'filtre-eau': 'filtre', 'eau-javel': 'javel', 'microscope-eau': 'loupe', 'vibrion-geant': 'vibrion' };
const MATERIEL = Object.fromEntries(Object.entries(REGARD).map(([m, r]) => [r, m]));
const SANS_CIBLE = { maison: null, gite: null, poste: false, puits: false };
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

export function creerInteractions(store) {
  const get = () => store.getState();
  const q = () => get().montage;
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  const dire = (texte, niveau = 'info') => get().annoncer(niveau, texte);
  const mesure = (id) => Q.MESURES[q().maladie].find((m) => m.id === id);
  const station = () => extra().station ?? 'quartier';
  let minuterie = null;

  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
    if (extra().lecture) majExtra({ lecture: false });
  };
  const verrou = () => {
    if (q().jour === 0) return false;
    dire('L’observation a commencé : « Recommencer » pour changer les mesures.', 'attention');
    return true;
  };
  const resumeQuartier = () => {
    const r = get().resultat;
    return `Jour ${r.jour} : ${r.malades} ${Q.NOM_MALADES[q().maladie]}, ${r.cas} cas depuis le début.`;
  };
  const majAtelier = (fn) => get().modifier((m) => ({ ...m, atelier: fn(m.atelier) }));
  const majChaine = (fn) => get().modifier((m) => ({ ...m, chaine: fn(m.chaine) }));
  const suite = (n, fin, resume, delai) => {
    if (minuterie) {
      arreter();
      return;
    }
    if (fin()) return;
    const reduit = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduit) {
      while (!fini(fin)) n();
      resume();
      return;
    }
    majExtra({ lecture: true });
    minuterie = setInterval(() => {
      if (fin()) {
        arreter();
        resume();
        return;
      }
      n();
    }, delai);
  };
  const fini = (f) => f();

  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      const s = VERS[id] ?? 'quartier';
      if (STATIONS[q().maladie].includes(s)) api.allerA(s, true);
      if (REGARD[id]) api.regarder(REGARD[id]);
    },
    allerA(s, garder = false) {
      arreter();
      if (!garder) get().ui({ selection: null });
      majExtra({ station: s, ...SANS_CIBLE, vue: (extra().vue ?? 0) + 1, regard: null, vueAtelier: 0, arret: null });
    },
    // ——— Quartier
    choisirOutil(id) {
      majExtra({ outil: extra().outil === id ? null : id, ...SANS_CIBLE, vue: (extra().vue ?? 0) + 1 });
      if (extra().outil) dire(`Touche ${mesure(id).unite === 'gîtes' ? 'une eau stagnante pour la vider' : mesure(id).lieux === 1 ? 'le poste de santé' : 'une maison pour l’équiper'} : ${mesure(id).nom.toLowerCase()}.`);
    },
    basculer(id) {
      if (verrou()) return;
      get().modifier((x) => Q.basculer(x, id));
      dire(Q.complete(q(), id) ? `${mesure(id).nom} : ${mesure(id).lieux === 1 ? 'c’est en place' : `les ${mesure(id).lieux} ${mesure(id).unite} sont équipés`}.`.replace('maisons sont équipés', 'maisons sont équipées').replace('gîtes sont équipés', 'gîtes sont vidés') : `${mesure(id).nom} : mesure retirée.`);
    },
    poser(id, lieu) {
      if (verrou()) return;
      get().modifier((x) => Q.poser(x, id, lieu));
      const n = q().poses[id].length;
      dire(`${mesure(id).nom} : ${n} ${mesure(id).unite} sur ${mesure(id).lieux}.`);
    },
    toucherMaison(k) {
      const o = mesure(extra().outil);
      if (o && o.unite === 'maisons') {
        api.poser(o.id, k);
        return;
      }
      const ouvrir = extra().maison !== k;
      majExtra({ ...SANS_CIBLE, maison: ouvrir ? k : null, vue: (extra().vue ?? 0) + 1 });
      if (!ouvrir) return;
      const e = get().resultat.personnes.slice(k * 5, k * 5 + 5);
      const m = e.filter((x) => x === 'malade').length;
      const la = Q.MESURES[q().maladie].filter((x) => x.unite === 'maisons' && q().poses[x.id].includes(k)).map((x) => x.court);
      dire(`Maison ${k + 1}, jour ${q().jour} : 5 habitants, ${m ? (q().maladie === 'ascaridiase' ? `${m} avec des vers` : pluriel(m, 'malade')) : 'aucun malade'}. ${la.length ? `Installé ici : ${la.join(', ')}.` : 'Aucune protection installée ici.'}`);
    },
    toucherGite(k) {
      const nom = NOM_GITE[TYPES_GITE[k]];
      if (extra().outil === 'eaux') {
        if (k > 7) dire('Cette mare est trop grande pour être vidée : elle reste un lieu de ponte.', 'attention');
        else api.poser('eaux', k);
        return;
      }
      const montrer = extra().gite !== k;
      majExtra({ ...SANS_CIBLE, gite: montrer ? k : null, vue: (extra().vue ?? 0) + 1 });
      get().voir('gite-larvaire');
      if (montrer) dire(q().poses.eaux.includes(k) ? `${nom[0].toUpperCase()}${nom.slice(1)} : il n’y a plus d’eau, les larves ne peuvent pas y vivre.` : `${nom[0].toUpperCase()}${nom.slice(1)} : l’eau y reste plusieurs jours, des larves de moustique y vivent.`);
    },
    toucherPoste() {
      const id = q().maladie === 'paludisme' ? 'soins' : q().maladie === 'ascaridiase' ? 'deparasitage' : null;
      if (id && extra().outil === id) {
        api.poser(id, 0);
        return;
      }
      majExtra({ ...SANS_CIBLE, poste: !extra().poste, vue: (extra().vue ?? 0) + 1 });
      if (extra().poste) dire({ paludisme: 'Poste de santé : en cas de fièvre, un test rapide dit si c’est le paludisme, puis l’agent donne le bon traitement.', ascaridiase: 'Poste de santé : l’agent donne le médicament qui élimine les vers.', cholera: 'Poste de santé : une forte diarrhée est une urgence. On y vient tout de suite, en buvant une solution de réhydratation.' }[q().maladie]);
    },
    toucherPuits() {
      majExtra({ ...SANS_CIBLE, puits: !extra().puits, vue: (extra().vue ?? 0) + 1 });
      if (extra().puits) dire(q().maladie === 'cholera' ? 'Puits du quartier : les eaux sales peuvent y entraîner des microbes. Une eau claire n’est pas toujours une eau potable.' : 'Puits du quartier : on y puise l’eau de tous les jours.');
    },
    basculerNuit() {
      if (station() !== 'quartier') api.allerA('quartier');
      majExtra({ nuit: !extra().nuit });
      dire(extra().nuit ? 'La nuit, les anophèles (dessinés très agrandis) quittent les eaux stagnantes et cherchent les dormeurs. Touche une maison pour voir les lits.' : 'Le jour, les anophèles se reposent à l’ombre et piquent très peu.');
    },
    avancer(n) {
      get().voir('quartier');
      if (station() !== 'quartier') api.allerA('quartier');
      if (q().jour >= Q.DUREE[q().maladie]) {
        dire(`L’observation dure ${Q.DUREE[q().maladie]} jours.`);
        return;
      }
      get().modifier((x) => Q.avancer(x, n));
    },
    lancer() {
      if (station() === 'atelier') {
        const sol = q().atelier.type === 'sol';
        suite(() => majAtelier((g) => (sol ? A.avancerSol(g, 1) : A.avancerGite(g, 1))), () => q().atelier.jour >= (sol ? A.JOURS_SOL : A.JOURS_GITE), () => (sol ? api.direSol() : api.direGite()), sol ? 420 : 1100);
      }
      else suite(() => get().modifier((x) => Q.avancer(x, 1)), () => q().jour >= Q.DUREE[q().maladie], () => dire(resumeQuartier()), 8000 / Q.DUREE[q().maladie]);
    },
    arreter,
    recommencer() {
      arreter();
      get().modifier(Q.recommencer);
      dire('Le quartier repart du jour 0 : choisis les mesures, puis fais passer le temps.');
    },
    // ——— Chaîne de transmission
    etapeSuivante() {
      if (station() !== 'chaine') api.allerA('chaine');
      const { chaine, arret } = C.suivre(q().maladie, q().chaine);
      majChaine(() => chaine);
      if (arret) {
        majExtra({ arret: arret.id, vueChaine: (extra().vueChaine ?? 0) + 1 });
        dire(`La chaîne s’arrête : ${arret.texte}`);
        return;
      }
      majExtra({ arret: null, vueChaine: (extra().vueChaine ?? 0) + 1 });
      const e = C.ETAPES[q().maladie][chaine.etape];
      if (q().maladie === 'paludisme') get().voir('loupe-sang');
      dire(`Étape ${chaine.etape + 1}, ${e.titre.toLowerCase()} : ${e.texte}`);
    },
    allerEtape(k) {
      const e = C.ETAPES[q().maladie][k];
      if (!q().chaine.vues.includes(e.id)) {
        dire('Suis d’abord la chaîne avec « Étape suivante ».', 'attention');
        return;
      }
      majChaine((c) => C.allerEtape(q().maladie, c, k));
      majExtra({ arret: null, vueChaine: (extra().vueChaine ?? 0) + 1 });
      dire(`Étape ${k + 1}, ${e.titre.toLowerCase()} : ${e.texte}`);
    },
    basculerBarriere(id) {
      majChaine((c) => C.basculerBarriere(q().maladie, c, id));
      const b = C.BARRIERES[q().maladie].find((x) => x.id === id);
      const mise = q().chaine.barrieres.includes(id);
      majExtra({ arret: null, vueChaine: (extra().vueChaine ?? 0) + 1 });
      dire(mise ? `${b.nom} : en place. Avance dans la chaîne pour voir où elle agit.` : `${b.nom} : barrière retirée.`);
    },
    ranger(id) {
      const m = q().maladie;
      const { chaine, juste } = C.ranger(m, q().chaine, id);
      majChaine(() => chaine);
      if (!juste) dire('Pas encore : que se passe-t-il juste avant ? Relis les étapes.', 'attention');
      else if (chaine.ordre === C.ETAPES[m].length) dire('Bravo, le cycle est complet : après la dernière étape, tout recommence. C’est pour cela qu’il faut le couper.');
      else dire(`Juste : étape ${chaine.ordre}.`);
    },
    // ——— Observation rapprochée : seau d'eau et anophèle
    regarder(quoi) {
      if (station() !== 'atelier') api.allerA('atelier', true);
      majExtra({ regard: quoi, vueAtelier: (extra().vueAtelier ?? 0) + 1 });
      get().voir(MATERIEL[quoi]);
    },
    direGite() {
      const g = q().atelier;
      const s = A.stadeMoustique(g.jour);
      const p = A.peuplement(g);
      if (g.eau === 'videe') dire(p.adulte ? 'Le seau est vidé, mais les adultes étaient déjà envolés : il faut vider l’eau au moins une fois par semaine.' : 'Le seau est vidé : œufs, larves et nymphes meurent sans eau.');
      else if (g.eau === 'couverte') dire(p.prisonniers ? `Jour ${g.jour} : ${p.prisonniers} adultes sont nés, mais ils restent enfermés sous le couvercle.` : g.depuis === 0 ? 'Seau couvert dès le départ : la femelle n’a pas pu y pondre.' : `Jour ${g.jour} : le seau est couvert, les ${s.nom} y vivent encore, mais les adultes ne pourront pas sortir.`);
      else dire(`Jour ${g.jour}, ${s.nom} : ${s.texte}`);
    },
    avancerGite(n) {
      if (station() !== 'atelier') api.allerA('atelier');
      majAtelier((g) => A.avancerGite(g, n));
      get().voir('gite-larvaire');
      api.direGite();
    },
    agirGite(eau) {
      if (station() !== 'atelier') api.allerA('atelier');
      majAtelier((g) => A.agirGite(g, eau));
      get().voir('gite-larvaire');
      api.direGite();
    },
    recommencerGite() {
      arreter();
      majAtelier(A.recommencerGite);
      dire('Nouvelle ponte dans un seau d’eau propre : jour 0.');
    },
    // ——— Œuf d'ascaris dans le sol
    direSol() {
      const s = q().atelier;
      const m = A.maturation(s);
      if (A.dureeMaturation(s) === Infinity) dire(s.jour ? `Jour ${s.jour} : ${s.humide ? 'en plein soleil' : 'dans un sol sec'}, l’œuf ne mûrit pas et se dessèche peu à peu.` : 'Jour 0 : l’œuf vient d’être déposé dans ce sol.');
      else dire(`Jour ${s.jour} : ${A.stadeOeuf(m)}.${m >= 1 ? ' Si on l’avale maintenant, on s’infeste.' : ''}`);
    },
    avancerSol(n) {
      if (station() !== 'atelier') api.allerA('atelier');
      majAtelier((s) => A.avancerSol(s, n));
      get().voir('oeuf-ascaris');
      api.direSol();
    },
    reglerSol(cle) {
      if (q().atelier.jour > 0) {
        dire('L’œuf est déjà dans ce sol : « Nouvel œuf » pour changer les conditions.', 'attention');
        return;
      }
      majAtelier((s) => A.reglerSol(s, { [cle]: !s[cle] }));
      const s = q().atelier;
      dire({ humide: s.humide ? 'Sol arrosé : de l’eau reste entre les grains.' : 'Sol sec : plus d’eau entre les grains.', chaud: s.chaud ? 'Sol chaud, comme en saison des pluies.' : 'Sol frais.', ombre: s.ombre ? 'Sol à l’ombre des feuilles.' : 'Sol en plein soleil.' }[cle]);
    },
    recommencerSol() {
      arreter();
      majAtelier(A.recommencerSol);
      dire('Un nouvel œuf est déposé dans le sol : jour 0. Choisis les conditions.');
    },
    // ——— Eau à traiter
    choisirSource(id) {
      majAtelier((e) => A.choisirSource(e, id));
      const x = A.qualiteEau(q().atelier);
      dire(`Échantillon d’eau du ${A.SOURCES_EAU[id].nom} : elle est ${x.claire ? 'claire' : 'trouble'}. Est-elle potable ?`);
    },
    traiterEau(t) {
      const e = q().atelier;
      if (e.traitements.includes(t)) {
        dire('Ce traitement est déjà fait sur cet échantillon.', 'attention');
        return;
      }
      majAtelier((x) => A.traiterEau(x, t));
      majExtra({ regard: null, vueAtelier: (extra().vueAtelier ?? 0) + 1 });
      get().voir({ filtre: 'filtre-eau', javel: 'eau-javel' }[t] ?? 'microscope-eau');
      const x = A.qualiteEau(q().atelier);
      dire({ filtre: `Le tissu, le sable et le gravier retiennent la terre : l’eau est ${x.claire ? 'claire' : 'plus claire'}.`, javel: 'Eau de Javel ajoutée à la dose indiquée par l’agent de santé, puis 30 minutes d’attente.', ebullition: `L’eau bout à gros bouillons.${x.claire ? '' : ' Elle reste trouble.'}` }[t] + ' Reste-t-il des vibrions ? Regarde au microscope.');
    },
    examinerEau(avis = null) {
      if (station() !== 'atelier') api.allerA('atelier');
      majAtelier((e) => A.examinerEau(e, avis));
      api.regarder('loupe');
      const e = q().atelier;
      const x = A.qualiteEau(e);
      const bon = A.potable(x);
      dire(`${avis === null ? '' : avis === bon ? 'Bien vu. ' : 'Surprise ! '}${x.vibrions ? `${x.vibrions} vibrions vivants dans ce champ : cette eau ${x.claire ? 'est claire, mais elle ' : ''}peut donner le choléra.` : `Aucun vibrion vivant.${x.claire ? ' Eau claire et sans vibrion.' : ' Mais l’eau est encore trouble : filtre-la.'}`}`, x.vibrions ? 'attention' : 'info');
    },
    partie(id) {
      majAtelier((g) => A.nommerPartie(g, id));
      majExtra({ partie: id });
      const anophele = q().maladie === 'paludisme';
      get().voir(anophele ? 'anophele-geant' : 'corps-transparent');
      const p = (anophele ? C.PARTIES_ANOPHELE : C.ORGANES)[id];
      dire(`${p.nom[0].toUpperCase()}${p.nom.slice(1)} : ${p.role}`);
    },
  };
  return api;
}
