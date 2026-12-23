// Gestes de l'élève dans le jardin expérimental : aller d'une station à l'autre, régler une boîte
// ou un bac avant de lancer, faire passer les jours (un à un ou en continu), noter le journal,
// récolter, recommencer, ouvrir une graine et en toucher les parties.
import * as G from '@/lab-engine/models/germination/modele';
import * as J from '@/lab-engine/models/germination/jardin';

const virgule = (x) => String(x).replace('.', ',');

export function creerInteractions(store) {
  const get = () => store.getState();
  const g = () => get().montage;
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  const modJardin = (fn) => get().modifier((m) => ({ ...m, jardin: fn(m.jardin) }));
  let minuterie = null;
  const station = () => extra().station ?? 'germoir';

  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
    if (extra().lecture) majExtra({ lecture: false });
  };
  const resumeBac = (n) => {
    const p = J.planteBac(g().jardin, n);
    const mesures = p.hauteur ? ` ${p.depart === 'bouture' ? 'pousse' : 'tige'} de ${virgule(p.hauteur)} cm, ${p.feuilles} feuille${p.feuilles > 1 ? 's' : ''}` : '';
    return `bac ${n} (${J.texteBac(g().jardin.bacs[n])}) : ${p.stade}${mesures ? `,${mesures}` : ''}${p.racines ? `, racines ${virgule(p.racines)} cm` : ''}`;
  };
  const aller = (s) => majExtra({ station: s, vue: (extra().vue ?? 0) + 1 });

  const api = {
    voir(id) {
      get().voir(id);
      if (id === 'bacs-vitres' || id === 'bouture-manioc' || id === 'arrosoir') {
        get().ui({ selection: id });
        aller('jardin');
      } else if (id === 'scalpel') {
        get().ui({ selection: id });
        aller('graine');
      } else {
        get().ui({ selection: id });
        aller('germoir');
      }
    },
    allerA(s) {
      if (s !== station()) arreter();
      get().ui({ selection: null });
      aller(s);
    },
    // ——— Germoir
    choisirBoite(b) {
      get().voir('boites-petri');
      majExtra({ station: 'germoir' });
      get().ui({ selection: get().selection === `boite-${b}` ? null : `boite-${b}` });
      const m = g();
      get().annoncer('info', `Boîte ${b} (${G.texteBoite(m.boites[b])}) : ${m.jour ? `${G.germees(m, b)} graines germées sur 10 au jour ${m.jour}` : 'graines semées, l’expérience n’a pas commencé'}.`);
    },
    regler(boite, r) {
      if (g().jour > 0) {
        get().annoncer('attention', 'L’expérience a commencé : « Recommencer » pour changer les conditions.');
        return;
      }
      get().voir(r.temperature ? 'refrigerateur' : 'boites-petri');
      get().modifier((x) => G.regler(x, boite, r));
    },
    avancer(n) {
      get().voir('graines-niebe');
      if (station() !== 'germoir') aller('germoir');
      if (g().jour >= G.JOURS_MAX) {
        get().annoncer('info', `L’observation du germoir dure ${G.JOURS_MAX} jours. Pour voir la plante grandir, va au jardin.`);
        return;
      }
      get().modifier((x) => G.avancer(x, n));
    },
    recommencer() {
      arreter();
      get().modifier(G.recommencer);
      get().annoncer('info', 'Nouvelles graines : règle les boîtes, puis fais passer les jours.');
    },
    // ——— Graine ouverte
    ouvrir() {
      get().voir('scalpel');
      get().modifier(G.ouvrir);
      get().ui({ selection: null });
      majExtra({ partie: null });
      if (g().grainOuverte) aller('graine');
    },
    partie(p) {
      if (!g().grainOuverte) return;
      get().modifier((x) => G.voirPartie(x, p));
      majExtra({ partie: p });
      get().annoncer('info', `${G.NOM_PARTIE[p]} : ${G.ROLE_PARTIE[p]}.`);
    },
    // ——— Jardin
    choisirBac(n) {
      get().voir('bacs-vitres');
      if (g().jardin.bacs[n].depart === 'bouture') get().voir('bouture-manioc');
      majExtra({ station: 'jardin' });
      get().ui({ selection: get().selection === `bac-${n}` ? null : `bac-${n}` });
      get().annoncer('info', `Jour ${g().jardin.jour}, ${resumeBac(n)}.`);
    },
    reglerBac(n, r) {
      if (g().jardin.jour > 0) {
        get().annoncer('attention', 'La culture a commencé : « Replanter » pour changer les conditions.');
        return;
      }
      get().voir('bacs-vitres');
      if (r.depart === 'bouture') get().voir('bouture-manioc');
      if (r.arrosage) get().voir('arrosoir');
      modJardin((j) => J.reglerBac(j, n, r));
      majExtra({ station: 'jardin' });
      get().ui({ selection: `bac-${n}` });
    },
    avancerJardin(n) {
      if (station() !== 'jardin') aller('jardin');
      const avant = g().jardin;
      if (avant.jour >= J.JOURS_JARDIN) {
        get().annoncer('info', `Jour ${J.JOURS_JARDIN} : fin de l’observation. Récolte les gousses mûres ou replante.`);
        return;
      }
      modJardin((j) => J.avancerJardin(j, n));
    },
    lancer() {
      if (minuterie) {
        arreter();
        return;
      }
      const jardin = station() === 'jardin';
      const fini = () => (jardin ? g().jardin.jour >= J.JOURS_JARDIN : g().jour >= G.JOURS_MAX);
      const resume = () =>
        jardin
          ? get().annoncer('info', `Jour ${g().jardin.jour} : ${J.BACS.map(resumeBac).join(' ; ')}.`)
          : get().annoncer('info', `Jour ${g().jour} : ${G.BOITES.map((b) => `${b} ${G.germees(g(), b)}/10`).join(', ')}.`);
      if (fini()) return;
      const reduit = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduit) {
        if (jardin) modJardin((j) => J.avancerJardin(j, J.JOURS_JARDIN));
        else get().modifier((x) => G.avancer(x, G.JOURS_MAX));
        resume();
        return;
      }
      majExtra({ lecture: true });
      minuterie = setInterval(
        () => {
          if (fini()) {
            arreter();
            resume();
            return;
          }
          if (jardin) modJardin((j) => J.avancerJardin(j, 1));
          else get().modifier((x) => G.avancer(x, 1));
        },
        jardin ? 260 : 900,
      );
    },
    arreter,
    noter() {
      if (station() !== 'jardin') aller('jardin');
      get().voir('carnet-observation');
      modJardin(J.noter);
      get().annoncer('info', `Noté dans le journal, jour ${g().jardin.jour} : ${J.BACS.map((n) => { const p = J.planteBac(g().jardin, n); return `bac ${n}, ${p.stade}${p.hauteur ? ` (${virgule(p.hauteur)} cm)` : ''}`; }).join(' ; ')}.`);
    },
    recolter() {
      const q = J.BACS.map((n) => [n, J.grainesMures(g().jardin, n)]).filter(([, x]) => x);
      if (!q.length) {
        get().annoncer('attention', 'Aucune gousse mûre : le niébé donne des gousses sèches vers le 62e jour. Une bouture de manioc, elle, ne donne pas de graines ici.');
        return;
      }
      modJardin(J.recolter);
      get().annoncer('info', `Récolte : ${q.map(([n, x]) => `bac ${n}, environ ${x} graines`).join(' ; ')}. Une seule graine en a donné beaucoup : on peut les semer à leur tour.`);
    },
    replanter() {
      arreter();
      modJardin(J.replanter);
      get().ui({ selection: null });
      aller('jardin');
      get().annoncer('info', 'Bacs vidés et replantés : choisis graine ou bouture, le sol, l’eau et la lumière.');
    },
  };
  return api;
}
