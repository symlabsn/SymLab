// Gestes de l'élève dans la mini-ferme : choisir les pratiques avant la saison, faire passer les
// semaines (une à une ou en continu), récolter et peser, peser les moutons, recommencer.
import * as C from '@/lab-engine/models/culture/modele';

const NOMS_EQUIPEMENT = { eau: 'goutte-a-goutte', fumure: 'compost', lumiere: 'ombriere', semence: 'semences-ameliorees' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const f = () => get().montage;
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  let minuterie = null;

  const verrouille = () => {
    if (f().semaine === 0) return false;
    get().annoncer('attention', 'La saison est commencée : les pratiques se choisissent avant le semis. « Nouvelle saison » pour en changer.');
    return true;
  };
  const resume = () => {
    const m = f();
    const parcelles = C.PARCELLES.map((p) => `${p} ${C.texteCm(C.moyenne(C.hauteurs(m, p)))}`).join(', ');
    const moutons = C.ENCLOS.map((e) => `enclos ${e} ${C.texteKg(C.moyenne(C.poids(m, e)))}`).join(', ');
    return `Semaine ${m.semaine} (${C.stade(m.semaine)}) : mil ${parcelles} ; moutons ${moutons}.`;
  };
  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
    if (extra().lecture) majExtra({ lecture: false });
  };

  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    choisirParcelle(p) {
      get().voir('parcelles-mil');
      get().voir('jalon-gradue');
      get().ui({ selection: `parcelle-${p}` });
      const m = f();
      const h = C.moyenne(C.hauteurs(m, p));
      get().annoncer('info', `Parcelle ${p} (${C.texteParcelle(m.parcelles[p])}) : ${m.semaine ? `hauteur moyenne ${C.texteCm(h)} au jalon` : 'semis pas encore fait'}.`);
    },
    choisirEnclos(e) {
      get().voir('moutons-embouche');
      get().ui({ selection: `enclos-${e}` });
      const m = f();
      get().annoncer('info', `Enclos ${e} (${C.texteEnclos(m.enclos[e])}) : 3 moutons, ${C.texteKg(C.moyenne(C.poids(m, e)))} en moyenne.`);
    },
    reglerParcelle(p, r) {
      if (verrouille()) return;
      const k = Object.keys(r)[0];
      if (k === 'eau' && r.eau === 'goutte') get().voir('goutte-a-goutte');
      else if (k === 'fumure') get().voir(r.fumure === 'engrais' ? 'engrais-microdose' : 'compost');
      else if (NOMS_EQUIPEMENT[k] && k !== 'eau') get().voir(NOMS_EQUIPEMENT[k]);
      get().modifier((m) => C.reglerParcelle(m, p, r));
      get().ui({ selection: `parcelle-${p}` });
    },
    reglerEnclos(e, r) {
      if (verrouille()) return;
      if (r.alimentation === 'ration') get().voir('ration-embouche');
      get().voir('moutons-embouche');
      get().modifier((m) => C.reglerEnclos(m, e, r));
      get().ui({ selection: `enclos-${e}` });
    },
    avancer(n = 1) {
      const m = f();
      if (m.recolte) {
        get().annoncer('info', 'Récolte faite : « Nouvelle saison » pour recommencer.');
        return;
      }
      if (m.semaine >= C.SEMAINES) {
        get().annoncer('info', 'Semaine 12 : le mil est mûr. Récolte et pèse les grains.');
        return;
      }
      get().modifier((x) => C.avancer(x, n));
      get().annoncer('info', resume());
    },
    lancer() {
      if (minuterie) return arreter();
      const m = f();
      if (m.recolte || m.semaine >= C.SEMAINES) {
        get().annoncer('info', m.recolte ? 'Récolte faite : « Nouvelle saison » pour recommencer.' : 'La saison est finie : récolte le mil.');
        return undefined;
      }
      const reduit = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduit) {
        get().modifier((x) => C.avancer(x, C.SEMAINES));
        get().annoncer('info', resume());
        return undefined;
      }
      majExtra({ lecture: true });
      minuterie = setInterval(() => {
        if (f().semaine >= C.SEMAINES || f().recolte) {
          arreter();
          get().annoncer('info', `${resume()} Le mil est mûr : récolte-le.`);
          return;
        }
        get().modifier((x) => C.avancer(x, 1));
      }, 900);
      return undefined;
    },
    arreter,
    recolter() {
      arreter();
      const m = f();
      if (m.recolte) return;
      if (m.semaine < C.SEMAINES) {
        get().annoncer('attention', `Le mil n’est pas mûr (semaine ${m.semaine}, ${C.stade(m.semaine)}) : attends la semaine 12.`);
        return;
      }
      get().voir('balance-recolte');
      get().modifier(C.recolter);
      const r = C.recolter(m);
      const t = C.PARCELLES.map((p) => {
        const kg = C.rendement(r, p);
        return `${p} ${C.texteGrammes(C.grainsParcelle(kg))} (${C.texteRendement(kg)})`;
      }).join(', ');
      majExtra({ pesee: 'A' });
      get().annoncer('info', `Récolte pesée : ${t}.`);
    },
    peserParcelle(p) {
      get().voir('balance-recolte');
      majExtra({ pesee: p });
      const m = f();
      const kg = C.rendement(m, p);
      if (kg == null) get().annoncer('info', 'Il n’y a rien à peser : récolte d’abord le mil (semaine 12).');
      else get().annoncer('info', `Parcelle ${p} : ${C.texteGrammes(C.grainsParcelle(kg))} de grains sur ${String(C.SURFACE_PARCELLE).replace('.', ',')} m², soit ${C.texteRendement(kg)}.`);
    },
    peserEnclos(e) {
      get().voir('bascule-betail');
      majExtra({ bascule: e });
      const m = f();
      const p = C.poids(m, e);
      get().annoncer('info', `Bascule, enclos ${e} : ${p.map(C.texteKg).join(' ; ')} (moyenne ${C.texteKg(C.moyenne(p))}).`);
    },
    nouvelle() {
      arreter();
      get().modifier(C.nouvelleSaison);
      majExtra({ pesee: null });
      get().annoncer('info', 'Nouvelle saison : choisis les pratiques, puis fais passer les semaines.');
    },
  };
}
